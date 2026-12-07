# TaskAura – Project Reflection

## 1. Project Introduction

**Product:** TaskAura  
**Category:** Project & Task Management Platform  
**Tagline:** *Where Intention Meets Action.*

### Product Philosophy

TaskAura represents the connection between intention and action. It is built on the idea that meaningful progress begins with clear goals, organized tasks, and consistent effort.

The application aims to bring clarity to project planning, structure to task management, and visibility to individual progress.

### Project Objective

TaskAura is my Module 18 MERN Full-Stack Portfolio project that aims to help users, create and manage projects, organize tasks, track progress, and maintain a structured approach to their work. 

Through this project, I aim to bring together the concepts and practical skills developed throughout the course while gaining experience in building and connecting the different layers of a full-stack application.

---

## 2. Development Journey

This document records my development journey, including the decisions I make, implementation experiences, challenges I encounter, testing approaches, and lessons learned throughout the project.

## 3. Frontend Development

This section records my experience building the React frontend, connecting it to the backend, and implementing the initial authentication functionality.

### 3.1 Frontend Setup

I initialized the React application using Vite and configured the essential tools needed for frontend development.

- Configured Axios for communication with the backend API.
- Set up React Router for client-side navigation.
- Organized the frontend using separate folders for pages, context, and API services.

### 3.2 Authentication Implementation

I started implementing frontend authentication to connect the login process with the backend.

- Created a global authentication context using React Context API.
- Configured an Axios request interceptor to attach the JWT to API requests.
- Built the Login form and connected it to the backend login API.
- Added form input handling, loading state, and error handling.

### 3.3 Testing and Troubleshooting

During frontend testing, I encountered a connection issue between the frontend and backend.

The frontend was configured to communicate with the backend on port 5000, but the backend server was still running on port 3000.

I resolved this by updating the backend configuration to read the port number from the environment variables and restarting the server.

After resolving the issue, I successfully tested the login functionality using an existing test account and verified that the application redirected to the Dashboard after login.

### 3.4 Key Learnings

This stage helped me understand how the frontend and backend work together in a full-stack application.

I gained practical experience with React Context API for managing authentication state, Axios for API communication, and React Router for navigation.

I also learned the importance of checking environment configurations and server settings when troubleshooting communication issues between different parts of an application.