
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from "react-router-dom";

const Navbar = () => {

    const location = useLocation();
    const navigate = useNavigate();

    const [isLoggedIn, setIsLoggedIn] = useState(
        localStorage.getItem("auth-token") !== null
    );

    const handleLogout = () => {
        localStorage.removeItem("auth-token");
        setIsLoggedIn(false);
        navigate("/login");
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow">
            <div className="container">

                <Link className="navbar-brand fw-bold fs-4" to="/">
                    <i className="fa-solid fa-book-open me-2"></i>
                    iNotebook
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent"
                    aria-controls="navbarSupportedContent"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div
                    className="collapse navbar-collapse"
                    id="navbarSupportedContent"
                >

                    <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4">

                        <li className="nav-item">
                            <Link
                                className={`nav-link mx-2 ${
                                    location.pathname === "/" ? "active fw-bold" : ""
                                }`}
                                to="/"
                            >
                                <i className="fa-solid fa-house me-1"></i>
                                Home
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link
                                className={`nav-link mx-2 ${
                                    location.pathname === "/about" ? "active fw-bold" : ""
                                }`}
                                to="/about"
                            >
                                <i className="fa-solid fa-circle-info me-1"></i>
                                About
                            </Link>
                        </li>

                    </ul>

                    <div className="d-flex gap-2 pb-2 pb-lg-0">

                        {!isLoggedIn && (
                            <>
                                <Link
                                    className="btn btn-outline-light px-4 rounded-pill"
                                    to="/login"
                                >
                                    Login
                                </Link>

                                <Link
                                    className="btn btn-primary px-4 rounded-pill"
                                    to="/signup"
                                >
                                    Signup
                                </Link>
                            </>
                        )}

                        {isLoggedIn && (
                            <button
                                className="btn btn-outline-light px-4 rounded-pill"
                                onClick={handleLogout}
                            >
                                <i className="fa-solid fa-right-from-bracket me-2"></i>
                                Logout
                            </button>
                        )}

                    </div>

                </div>
            </div>
        </nav>
    );
};

export default Navbar;
