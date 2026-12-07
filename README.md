# TaskAura

**Where Intention Meets Action**

## 1. Project Overview

TaskAura is a full-stack project and task management platform developed as part of the Module 18 MERN Full-Stack Portfolio project.

The application allows authenticated users to create and manage projects, organize tasks, update task statuses, and manage their work through a centralized interface.

The backend authentication, project management, and task management functionality have been implemented and tested. Frontend development is currently in progress, with the initial authentication flow successfully integrated with the backend.

Built using the MERN stack, TaskAura focuses on secure authentication, ownership-based authorization, and modular application architecture.

## Project Status

### Phase 1: Backend Development — Completed

The initial backend implementation is complete. This phase includes:

- User registration and login with password hashing.
- JWT authentication and protected API routes.
- Project CRUD operations with ownership protection.
- Task CRUD operations with project-based ownership protection.
- API testing using Postman, including multi-user access and ownership verification.

### Phase 2: Frontend Development — In Progress

The React frontend has been initialized, and the initial authentication foundation has been implemented.

Completed frontend work includes:

- React application setup using Vite.
- Axios configuration for backend API communication.
- React Router configuration for client-side navigation.
- Global authentication state management using React Context API.
- JWT authorization interceptor configuration.
- Login form implementation and integration with the backend.
- Successful login testing and Dashboard redirection.

Registration form implementation, protected frontend routes, and the project and task management interfaces are still in progress.

## 2. Core Features

TaskAura is being developed with the following core features.

### Backend – Implemented

- User registration.
- User login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Authentication middleware for protecting routes.
- Project creation, viewing, updating, and deletion.
- Ownership-based access control for projects.
- Task creation, viewing, updating, and deletion.
- Task status management (To Do, In Progress, Done).
- Project-based task ownership and access control.

### Frontend – Implemented

- React application setup using Vite.
- Client-side routing using React Router.
- Reusable Axios API service.
- Global authentication state using React Context API.
- JWT token storage and authorization interceptor setup.
- Login form with controlled inputs.
- Login loading and error handling.
- Successful login and Dashboard redirection.

### Planned

- Registration form and frontend integration.
- Protected frontend routes.
- Dashboard and project management interface.
- Task management interface.
- Responsive styling and UI refinements.
- Complete frontend and backend integration testing.
- Application deployment.

## 3. Backend API Endpoints

The following API endpoints have been implemented and tested.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user and receive a JWT |

### Projects

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/projects` | Create a new project |
| GET | `/api/projects` | Retrieve projects belonging to the logged-in user |
| PUT | `/api/projects/:id` | Update an owned project |
| DELETE | `/api/projects/:id` | Delete an owned project |

### Tasks

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task within an owned project |
| GET | `/api/tasks/:projectId` | Retrieve tasks belonging to an owned project |
| PUT | `/api/tasks/:id` | Update a task belonging to an owned project |
| DELETE | `/api/tasks/:id` | Delete a task belonging to an owned project |

## 4. Technology Stack

| Category | Technology | Purpose |
|---|---|---|
| Frontend | React | Building the user interface |
| Build Tool | Vite | Frontend development |
| Styling | CSS | Application styling |
| Routing | React Router | Client-side navigation |
| API Communication | Axios | Frontend-to-backend communication |
| State Management | React Context API | Global authentication state |
| Backend | Node.js | Server-side runtime |
| Backend Framework | Express.js | RESTful API development |
| Database | MongoDB | Data storage |
| ODM | Mongoose | Database modeling |
| Authentication | JWT | User authentication |
| Password Security | bcrypt | Password hashing |
| API Testing | Postman | API testing |
| Version Control | Git and GitHub | Source code management |
| Deployment | Render | Application hosting |

## 5. Project Planning and Management

TaskAura's development activities are organized and monitored using a Markdown-based project tracker maintained within the GitHub repository.

**Development Tracker:** [PROJECT_TRACKER.md](docs/PROJECT_TRACKER.md)

### Design Process

The application's interface and database structure are planned using:

- Low-fidelity wireframes.
- Mid-fidelity wireframes.
- High-fidelity interface designs.
- Database schema and relationship diagrams.

Design artifacts are maintained in the [`docs/design`](docs/design/) directory.

## 6. Project Structure

### Backend Project Structure

The backend follows a modular structure to separate database configuration, data models, request handling, and authentication logic.

```text
backend/
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   ├── projectController.js
│   └── taskController.js
├── middleware/
│   └── authMiddleware.js
├── models/
│   ├── User.js
│   ├── Project.js
│   └── Task.js
├── routes/
│   ├── authRoutes.js
│   ├── projectRoutes.js
│   └── taskRoutes.js
├── .env
├── .env.example
├── index.js
└── package.json
```

**Folder responsibilities:**

| Folder/File | Responsibility |
|---|---|
| `config/` | Database connection configuration |
| `controllers/` | Handles application logic for incoming requests |
| `middleware/` | Authentication and authorization checks |
| `models/` | Defines MongoDB document structures using Mongoose |
| `routes/` | Defines API endpoints |
| `.env` | Stores local environment variables |
| `.env.example` | Documents required environment variables |
| `index.js` | Configures and starts the Express server |
| `package.json` | Defines project dependencies and scripts |

### Frontend Project Structure

The frontend uses a component-based structure to organize application pages, authentication state, and API communication.

```text
frontend/
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   └── ProjectDetails.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .env
├── .env.example
├── package.json
└── vite.config.js
```

**Folder responsibilities:**

| Folder/File | Responsibility |
|---|---|
| `components/` | Reusable UI components |
| `context/` | Global authentication state management |
| `pages/` | Application page components |
| `services/` | API communication configuration |
| `App.jsx` | Application routing |
| `main.jsx` | React application entry point |
| `App.css` | Application-specific styling |
| `index.css` | Global styling |

*Note: The project structure will evolve as development progresses.*
