# TaskAura

**Where Intention Meets Action**

## 1. Project Overview

TaskAura is a full-stack project and task management application developed as part of the Module 18 MERN Full-Stack Portfolio project.

It allows authenticated users to create and manage projects, organize tasks, update task statuses, and track their work through a centralized interface.

Built using the MERN stack, TaskAura focuses on secure authentication, ownership-based authorization, and modular application architecture.

## 2. Live Application

- **Frontend:** [TaskAura – Live Application](https://taskaura-frontend.onrender.com)
- **Backend:** [TaskAura – Backend Service](https://taskaura-mern.onrender.com)
- **Backend API Base URL:** `https://taskaura-mern.onrender.com/api`

## 3. Project Documentation

Explore the **[TaskAura Documentation Index](docs/INDEX.md)** for an organized collection of project resources, including:

- Project requirements and development tracking.
- UI/UX wireframes and design resources.
- Database schema and Entity Relationship Diagram.
- Backend API and frontend testing evidence.
- Development reflections.
- Application source code and screenshots.

The index provides direct links to the supporting project documentation without repeating its contents here.

For testing details, see the [TaskAura Testing Checklist](docs/design/TESTING_CHECKLIST.md).

## 4. Project Status

TaskAura's core development and deployment phases have been completed.

| Phase | Description | Status |
|---|---|---|
| Phase 1 | Backend Development | Completed |
| Phase 2 | Frontend Development | Completed |
| Phase 3 | Integration and Deployment | Completed |

The live application has been tested to verify the main registration, login, project management, and task management workflows.

## 5. Core Features

### Authentication and Authorization
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Protected frontend routes and backend API endpoints.
- Ownership-based access control.

### Project Management
- Create, view, update, and delete projects.
- Retrieve projects belonging to the authenticated user.

### Task Management
- Create, view, update, and delete tasks within projects.
- Manage task statuses: To Do, In Progress, and Done.
- Prevent duplicate task titles within the same project.
- Protect task operations through project ownership checks.

### Additional Features
- **Dashboard Task Search:** Search for tasks by title.
- **Task Status Filters:** Filter tasks by To Do, In Progress, and Done status.
- **Sample Demo Data:** Load sample projects and tasks to explore the application without manually creating all the data.

## 6. Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React, JavaScript, HTML, CSS |
| Build Tool | Vite |
| Routing | React Router |
| State Management | React Context API |
| API Communication | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcrypt |
| API Testing | Postman |
| Version Control | Git and GitHub |
| Deployment | Render |

## 7. Application Interfaces Overview

### Backend API

TaskAura provides RESTful API endpoints for authentication, project management, and task management.

| Feature | Base Endpoint | Operations |
|---|---|---|
| Authentication | `/api/auth` | Register and login |
| Projects | `/api/projects` | Create, retrieve, update, and delete projects |
| Tasks | `/api/tasks` | Create, retrieve, update, and delete tasks |

Protected endpoints require a valid JWT authentication token.

### Frontend Routes

The React frontend provides the following application pages:

| Page | Route | Purpose |
|---|---|---|
| Login | `/login` | Authenticate an existing user |
| Registration | `/register` | Create a new user account |
| Dashboard | `/` | View and manage projects |
| Project Details | `/projects/:projectId` | View and manage tasks within a project |

## 8. Application Architecture

TaskAura follows a modular MERN architecture, separating frontend components and services from backend routes, controllers, middleware, and database models.

```text
taskaura-mern/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   └── routes/
├── frontend/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       └── services/
├── docs/
│   ├── INDEX.md
│   └── design/
├── screenshots/
├── REFLECTION.md
└── README.md
```

For detailed implementation information, refer to the project source code and the supporting documents linked in the [Documentation Index](docs/INDEX.md).

---

**TaskAura — Where Intention Meets Action**