## 1. Project Overview

TaskAura is a full-stack project and task management platform developed as part of the Module 18 MERN Full-Stack Portfolio project.

The planned application will allow authenticated users to create and manage projects, organize tasks, update task statuses, and manage their work through a centralized interface. Backend authentication has been implemented and tested; project and task management functionality is currently under development.

Built using the MERN stack, TaskAura focuses on secure authentication, ownership-based authorization, and modular application architecture.

## 2. Core Features
TaskAura is being developed with the following core features:

### Implemented

- User registration.
- User login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Authentication middleware for protecting routes.
- Project creation, viewing, updating, and deletion.
- Ownership-based access control for projects.

### Planned

- Task creation, viewing, updating, and deletion.
- Task status management (To Do, In Progress, Done).
- Ownership-based access control for tasks.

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


## 4. Technology Stack

| Category | Technology | Purpose |
|---|---|---|
| Frontend | React | Building the user interface |
| Build Tool | Vite | Frontend development |
| Styling | CSS | Application styling |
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

The application's interface and database structure will be planned using:

- Low-fidelity wireframes.
- Mid-fidelity wireframes.
- High-fidelity interface designs.
- Database schema and relationship diagrams.

Design artifacts are maintained in the [`docs/design`](docs/design/) directory.

## Backend Project Structure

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

*Note: The backend structure will evolve as development progresses.*
