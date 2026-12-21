
import React from 'react';
import { Navigate } from 'react-router-dom';
import Notes from './Notes';

const Home = () => {

    const authToken = localStorage.getItem("auth-token");

    if (!authToken) {
        return <Navigate to="/login" replace />;
    }

    return (
        <div>
            <Notes />
        </div>
    );
};

export default Home;
