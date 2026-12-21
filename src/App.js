
import React, { useContext } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Alert from "./components/Alert";

import {
    BrowserRouter as Router,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import NoteState from "./context/notes/NoteState";
import noteContext from "./context/notes/noteContext";

// Protect private routes
const PrivateRoute = ({ children }) => {
    const token = localStorage.getItem("auth-token");

    return token ? children : <Navigate to="/login" replace />;
};

function AppContent() {
    const context = useContext(noteContext);
    const { alert } = context;

    return (
        <Router>
            <Navbar />

            <Alert message={alert ? alert.msg : ""} />

            <div className="container">
                <Routes>

                    <Route
                        path="/"
                        element={
                            <PrivateRoute>
                                <Home />
                            </PrivateRoute>
                        }
                    />

                    <Route path="/about" element={<About />} />

                    <Route path="/login" element={<Login />} />

                    <Route path="/signup" element={<Signup />} />

                </Routes>
            </div>
        </Router>
    );
}

function App() {
    return (
        <NoteState>
            <AppContent />
        </NoteState>
    );
}

export default App;
