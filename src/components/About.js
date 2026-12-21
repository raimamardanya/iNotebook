
import React from 'react';

const About = () => {
  return (
    <div className="container my-4">

      {/* Project Introduction */}
      <div className="text-center mb-5">
        <h1 className="mb-3">About iNotebook</h1>
        <p className="lead">
          Your personal and secure digital notebook.
        </p>
        <p>
          iNotebook is a full-stack web application that helps
          users create, manage, update and delete their personal
          notes securely from one place.
        </p>
      </div>

      {/* Project Description */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h3 className="card-title">About the Project</h3>
          <p className="card-text">
            iNotebook provides a simple platform for managing
            personal notes. Users can create an account, log in
            securely and manage their notes anytime.
            Each user can access their own notes after authentication.
        </p>
        </div>
      </div>

      {/* Key Features */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h3 className="card-title">Key Features</h3>
          <ul>
            <li>User Registration and Login</li>
            <li>Secure JWT-based Authentication</li>
            <li>Create New Notes</li>
            <li>Edit and Delete Existing Notes</li>
            <li>User-specific Notes Management</li>
            <li>Persistent Data Storage</li>
          </ul>
        </div>
      </div>

      {/* Technologies */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h3 className="card-title">Technologies Used</h3>
          <ul>
            <li>React.js - Frontend Development</li>
            <li>Node.js - Backend Runtime Environment</li>
            <li>Express.js - REST API Development</li>
            <li>MongoDB - Database</li>
            <li>Mongoose - Database Management</li>
            <li>JWT - User Authentication</li>
            <li>bcryptjs - Password Hashing</li>
          </ul>
        </div>
      </div>

      {/* Project Objective */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h3 className="card-title">Project Objective</h3>
          <p className="card-text">
            The main objective of iNotebook is to provide a
            simple, reliable and secure platform where users
            can organize and manage their personal notes easily.
          </p>
        </div>
      </div>

    </div>
  );
};

export default About;
