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

## 4. Project and Task Management

This stage focused on implementing project and task management functionality, connecting the frontend with the backend, and ensuring that users can manage their own projects and tasks.

### 4.1 Project Management

I implemented the backend functionality for creating, retrieving, updating, and deleting projects.

- Connected projects to their respective owners using user references.
- Implemented ownership checks to ensure users can access and manage only their own projects.
- Created frontend functionality to display user projects and navigate to individual project details.

### 4.2 Task Management

After implementing project management, I worked on adding task management functionality within individual projects.

- Created the Task model with fields for title, description, status, and project reference.
- Implemented backend operations for creating, retrieving, updating, and deleting tasks.
- Connected tasks to their respective projects.
- Built the frontend interface to create, display, edit, and delete tasks.
- Added task status options: To Do, In Progress, and Done.

### 4.3 Validation and Error Handling

During testing, I identified the need to prevent users from creating multiple tasks with the same title within a project.

I implemented duplicate-title validation in both the task creation and update operations.

- Added backend checks to identify existing task titles within the same project.
- Used appropriate error responses when duplicate titles were submitted.
- Connected the backend error messages to the frontend so users could understand why an operation was unsuccessful.
- Added a success notification after a task is updated successfully.

### 4.4 Testing and Verification

I tested the task management functionality using both Postman and the browser.

The testing included:

- Creating and retrieving tasks.
- Updating tasks with unique titles.
- Attempting to create tasks with duplicate titles.
- Attempting to update tasks using titles already assigned to other tasks in the same project.
- Verifying that duplicate-title error messages were displayed correctly on the frontend.
- Confirming that successful task updates displayed a confirmation message.

These tests helped me verify that the frontend and backend were communicating correctly and that the validation logic worked as expected.

### 4.5 Key Learnings

This stage helped me better understand how related data models work together in a MERN application.

I gained practical experience implementing CRUD operations, establishing relationships between users, projects, and tasks, and applying ownership checks in backend controllers.

I also learned that validation should not rely entirely on the frontend. Backend validation is important for maintaining data consistency, even when requests are submitted through tools such as Postman.

Another important learning was the value of providing clear feedback to users after successful or unsuccessful operations.

## 5. Frontend Completion

After completing the main backend functionality, I focused on building the remaining frontend features and connecting them to the backend APIs.

### 5.1 Dashboard and Project Interface

I developed the Dashboard to display the projects belonging to the logged-in user.

- Connected the Dashboard to the projects API.
- Implemented functionality to create, view, edit, and delete projects.
- Added navigation from the Dashboard to individual project details.
- Used the authentication context to maintain the logged-in user's state.

### 5.2 Task Interface

I completed the task management interface within the Project Details page.

- Displayed tasks associated with the selected project.
- Added functionality to create, edit, and delete tasks.
- Included task status options to help users track progress.
- Connected frontend actions to the corresponding backend endpoints.

### 5.3 Authentication and Navigation

I completed the authentication flow and protected application pages.

- Implemented registration and login pages.
- Stored the authentication token in local storage.
- Configured Axios to attach the JWT to protected API

### 5.4 Dashboard Search and Filtering

After implementing the main project and task management functionality, I worked on improving the Dashboard experience.

- Added search functionality to help users find tasks.
- Implemented status filtering to organize tasks based on their progress.
- Improved the dashboard experience by making project and task information easier to navigate.

This helped me understand how frontend filtering and search functionality can improve the usability of an application.

### 5.5 Sample Demo Data

I added an optional sample data feature to help users explore TaskAura with example projects and tasks.

- Implemented functionality to load sample project and task data.
- Provided sample records with different task statuses.
- Added user-facing information explaining how sample data works.

This feature helped me understand how sample data can make an application easier to explore and demonstrate.

### 5.6 Deployment

After developing the main application features, I deployed the TaskAura frontend and backend using Render.

- Deployed the backend service.
- Deployed the React frontend.
- Configured the production environment.
- Verified that both services were successfully deployed.

This stage gave me practical experience moving a full-stack application from local development to a hosted environment.

### 5.7 Key Learnings

Throughout the development of TaskAura, I gained experience working across the different layers of a MERN application.

I became more comfortable connecting frontend components to backend APIs, managing authentication state, handling errors, and working with related MongoDB models.

I also learned that building an application involves more than implementing individual features. Testing, debugging, deployment, and documentation are equally important parts of the development process.

## 6. Future Enhancements

Although the main TaskAura functionality has been implemented, there are opportunities to improve the user experience further.

- **Project Details Interface:** Replace the always-visible task creation form with a compact "+ Create New Task" button that opens a form only when needed, using a modal or collapsible section.
- **Dashboard Improvements:** Continue refining the dashboard layout and filtering experience.
- **Testing:** Complete additional verification of search, filters, sample data behavior, and multi-user data isolation.