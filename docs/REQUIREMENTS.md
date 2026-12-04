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
- Users can update their own project tasks.
- Users can delete tasks belonging to their projects.
- Each task includes a title, description, and status.
- Task statuses are:
  - To Do
  - In Progress
  - Done
- Users cannot access or modify tasks belonging to another user's project.

### 2.4 Frontend
- Users can interact with TaskAura through a React interface.
- The interface will support registration and login.
- Authenticated users will be able to manage projects and tasks.
- The interface will display task status and project information.

## 3. Non-Functional Requirements

- **Security:** Protect user accounts and restrict access to private project data.
- **Usability:** Provide a clear and straightforward interface.
- **Maintainability:** Organize the application into reusable components and separate backend responsibilities.
- **Data integrity:** Store project and task information with appropriate relationships.

## 4. Technology Stack

- Frontend: React and Vite
- Backend: Node.js and Express
- Database: MongoDB and Mongoose
- Authentication: JSON Web Tokens (JWT) and bcrypt
- Testing: Postman
- Version control: Git and GitHub

## 5. Initial Project Scope

I plan to develop the initial version of TaskAura with a focus on user authentication, project management, task management, and frontend integration.

After completing the core application, I plan to explore and implement additional features and enhancements to improve TaskAura's functionality and user experience.