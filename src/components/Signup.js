import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import noteContext from "../context/notes/noteContext";

const Signup = () => {

    const context = useContext(noteContext);
    const { showAlert } = context;

    const navigate = useNavigate();

    const [credentials, setCredentials] = useState({
        name: "",
        email: "",
        password: "",
        cpassword: ""
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (credentials.password !== credentials.cpassword) {
            showAlert("Passwords do not match", "danger");
            return;
        }

        if (credentials.password.length < 8) {
            showAlert("Password must be at least 8 characters", "danger");
            return;
        }

        const response = await fetch(
            "http://localhost:5000/api/auth/createuser",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: credentials.name,
                    email: credentials.email,
                    password: credentials.password
                })
            }
        );

        const json = await response.json();

        console.log("Signup Response:", json);

        if (json.success) {

            localStorage.setItem("auth-token", json.authToken);

            showAlert("Account created successfully", "success");

            window.location.href = "/";

        }

        if (json.errors) {

            console.log(
                "Errors:",
                JSON.stringify(json.errors)
            );

            showAlert(
                "Please enter valid details",
                "danger"
            );
        }
    };

    const onChange = (e) => {

        setCredentials({
            ...credentials,
            [e.target.name]: e.target.value
        });

    };

    return (
        <div className="container">

            <h2 className="my-3">
                Create an account to use iNotebook
            </h2>

            <form onSubmit={handleSubmit}>

                <div className="mb-3">

                    <label
                        htmlFor="name"
                        className="form-label"
                    >
                        Name
                    </label>

                    <input
                        type="text"
                        className="form-control"
                        id="name"
                        name="name"
                        value={credentials.name}
                        onChange={onChange}
                        autoComplete="name"
                    />

                </div>


                <div className="mb-3">

                    <label
                        htmlFor="email"
                        className="form-label"
                    >
                        Email address
                    </label>

                    <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        value={credentials.email}
                        onChange={onChange}
                        autoComplete="email"
                    />

                </div>


                <div className="mb-3">

                    <label
                        htmlFor="password"
                        className="form-label"
                    >
                        Password
                    </label>

                    <input
                        type="password"
                        className="form-control"
                        id="password"
                        name="password"
                        value={credentials.password}
                        onChange={onChange}
                        autoComplete="new-password"
                    />

                </div>


                <div className="mb-3">

                    <label
                        htmlFor="cpassword"
                        className="form-label"
                    >
                        Confirm Password
                    </label>

                    <input
                        type="password"
                        className="form-control"
                        id="cpassword"
                        name="cpassword"
                        value={credentials.cpassword}
                        onChange={onChange}
                        autoComplete="new-password"
                    />

                </div>


                <button
                    type="submit"
                    className="btn btn-primary"
                >
                    Sign Up
                </button>

            </form>

        </div>
    );
};

export default Signup;