# TaskAura – Project Requirements

## 1. Project Purpose

TaskAura is a full-stack project and task management application that helps users organize their projects, manage tasks, and track task progress in one place.

## 2. Functional Requirements

### 2.1 User Authentication
- Users can create an account.
- Users can log in using their credentials.
- Passwords are securely hashed before being stored.
- Protected features require authentication.

### 2.2 Project Management
- Authenticated users can create projects.
- Users can view their own projects.
- Users can update their own projects.
- Users can delete their own projects.
- Users cannot access or modify projects belonging to other users.

### 2.3 Task Management
- Users can create tasks within their projects.
- Users can view tasks belonging to their projects.
- Users can update their project tasks.
- Users can delete tasks belonging to their projects.
- Each task includes a title, description, and status.
- Task statuses are:
  - To Do
  - In Progress
  - Done
- Users cannot access or modify tasks belonging to another user's project.

### 2.4 Frontend
- Users can interact with TaskAura through a React interface.
- The interface supports registration and login.
- Authenticated users can manage projects and tasks.
- The interface displays task status and project information.

### 2.5 Dashboard and Task Filtering
- Users can view their projects and tasks from the dashboard.
- Users can search for tasks using the available search functionality.
- Users can filter tasks by status.
- The dashboard displays relevant project and task information.

### 2.6 Demo Data
- Users can load sample project and task data to explore the application.
- Loading sample data should not overwrite or delete existing user data.
- Repeated sample-data requests should avoid creating duplicate sample records.

## 3. Non-Functional Requirements

- **Security:** Protect user accounts and restrict access to private project data.
- **Usability:** Provide a clear and straightforward interface.
- **Maintainability:** Organize the application into reusable components and separate backend responsibilities.
- **Data Integrity:** Store project and task information with appropriate relationships.

## 4. Technology Stack

- Frontend: React and Vite
- Backend: Node.js and Express
- Database: MongoDB and Mongoose
- Authentication: JSON Web Tokens (JWT) and bcrypt
- Testing: Postman
- Version Control: Git and GitHub
- Deployment: Render

## 5. Initial Project Scope

The initial project scope focused on user authentication, project management, task management, and frontend integration.

After completing the core application, additional features and enhancements were introduced to improve TaskAura's functionality and user experience. These include dashboard search and filtering, sample demo data, and deployment of the application.