# TaskAura – Testing Checklist

This document tracks backend API testing using Postman and frontend functionality testing through the browser.

The purpose is to verify that individual backend endpoints work correctly and that the frontend and backend communicate successfully.

## 1. Postman – Backend API Testing

**Backend Base URL:** `http://localhost:5000`

For protected endpoints, include a valid JWT Bearer Token in the Authorization tab.

| No. | Feature | Method | Endpoint | Expected Result | Screenshot |
|---|---|---|---|---|---|
| 1 | User Registration | POST | `/api/auth/register` | User registered successfully (201) | [03-user-registration-success.png](../../screenshots/03-user-registration-success.png) |
| 2 | User Login | POST | `/api/auth/login` | Authentication token returned (200) | [04-user-login-success.png](../../screenshots/04-user-login-success.png) |
| 3 | Retrieve Projects | GET | `/api/projects` | Logged-in user's projects retrieved (200) | [06-get-projects-student-a.png](../../screenshots/06-get-projects-student-a.png) |
| 4 | Create Project | POST | `/api/projects` | Project created successfully (201) | [05-create-project-student-a.png](../../screenshots/05-create-project-student-a.png) |
| 5 | Retrieve One Project | GET | `/api/projects/:id` | Selected project retrieved | In Progress – Screenshot needed |
| 6 | Update Project | PUT | `/api/projects/:id` | Project updated successfully | [10-update-own-project-student-a.png](../../screenshots/10-update-own-project-student-a.png) |
| 7 | Delete Project | DELETE | `/api/projects/:id` | Project deleted successfully | [11-delete-own-project-student-a.png](../../screenshots/11-delete-own-project-student-a.png) |
| 8 | Create Task | POST | `/api/tasks` | Task created successfully (201) | [14-create-task-student-a.png](../../screenshots/14-create-task-student-a.png) |
| 9 | Retrieve All Tasks | GET | `/api/tasks/:projectId` | All tasks belonging to the selected project retrieved | [15-get-tasks-student-a.png](../../screenshots/15-get-tasks-student-a.png) |
| 10 | Retrieve One Task | GET | `/api/tasks/single/:id` | Selected task retrieved | In Progress – Screenshot needed |
| 11 | Update Task | PUT | `/api/tasks/:id` | Task updated successfully | [18-update-task-student-a.png](../../screenshots/18-update-task-student-a.png) |
| 12 | Delete Task | DELETE | `/api/tasks/:id` | Task deleted successfully | [21-delete-task-student-a.png](../../screenshots/21-delete-task-student-a.png) |

### 1.1 Authentication and Authorization Testing

| No. | Test Scenario | Expected Result | Screenshot |
|---|---|---|---|
| 13 | Access protected endpoint without a token | 401 Unauthorized | In Progress – Screenshot needed |
| 14 | Access protected endpoint with an invalid token | 401 Unauthorized | In Progress – Screenshot needed |
| 15 | Student B attempts to access Student A's project | 404 Not Found | In Progress – Screenshot needed |
| 16 | Student B attempts to delete Student A's task | 404 Not Found | In Progress – Screenshot needed |
| 17 | Register using an existing email address | 409 Conflict, if returned by the controller | In Progress – Screenshot needed |

**Note:** Actual status codes and response messages should be recorded based on the backend implementation.

---

## 2. Webpage – Frontend Testing

**Frontend Base URL:** `http://localhost:5173`

| No. | Feature | Webpage URL | What to Verify | Screenshot |
|---|---|---|---|---|
| 1 | Login Page | `/login` | Logo, branding, email and password fields, and login button | In Progress – Screenshot needed |
| 2 | Registration Page | `/register` | Registration form and branding | In Progress – Screenshot needed |
| 3 | Successful Registration | `/register` | Registration success message | [25-registration-success-message.png](../../screenshots/25-registration-success-message.png) |
| 4 | Dashboard | `/dashboard` | Welcome section and Recent Projects preview (up to 3 projects) | [26-dashboard-authenticated-user.png](../../screenshots/26-dashboard-authenticated-user.png) |
| 5 | Navigation Bar | `/dashboard` | Logo, Dashboard, My Projects, username, and Logout | [29-live-dashboard-after-login.png](../../screenshots/29-live-dashboard-after-login.png) |
| 6 | All Projects | `/all-projects` | All projects displayed with View Project links | In Progress – Screenshot needed |
| 7 | Manage Projects | `/projects` | Create, edit, and delete projects | In Progress – Screenshot needed |
| 8 | Project Creation | `/projects` | Project creation form and success feedback | [34-project-and-task-creation-success.png](../../screenshots/34-project-and-task-creation-success.png) |
| 9 | Project Editing | `/projects` | Edit form, update feedback, and refreshed project details | In Progress – Screenshot needed |
| 10 | Project Deletion | `/projects` | Confirmation and successful deletion | In Progress – Screenshot needed |
| 11 | Project Details | `/projects/:projectId` | Selected project's task list is displayed | [30-live-task-created.png](../../screenshots/30-live-task-created.png) |
| 12 | Empty Task List | `/projects/:projectId` | Appropriate message when no tasks exist | In Progress – Screenshot needed |
| 13 | Task Creation | `/projects/:projectId` | Task creation form, success feedback, and new task display | [30-live-task-created.png](../../screenshots/30-live-task-created.png) |
| 14 | Task Display | `/projects/:projectId` | Task title, description, and status | [30-live-task-created.png](../../screenshots/30-live-task-created.png) |
| 15 | Task Search | `/projects/:projectId` | Search tasks by title | In Progress – Screenshot needed |
| 16 | Task Status Filter | `/projects/:projectId` | Filter tasks by status | [35-task-status-filter.png](../../screenshots/35-task-status-filter.png) |
| 17 | Task Editing | `/projects/:projectId` | Existing task can be edited | In Progress – Screenshot needed |
| 18 | Task Deletion | `/projects/:projectId` | Confirmation and successful deletion | In Progress – Screenshot needed |
| 19 | Sample Demo Data | `/dashboard` | Load sample data and verify projects and tasks appear | [33-sample-data-confirmation-dialog.png](../../screenshots/33-sample-data-confirmation-dialog.png) |
| 20 | Logout | Any protected page | User is logged out and redirected appropriately | [27-logout-redirect-login.png](../../screenshots/27-logout-redirect-login.png) |

**Note:** The separate Create/Edit Task page is planned frontend work. Its routes and screenshots will be added after implementation.

---

## 3. Screenshot Folder Structure

All testing screenshots are currently stored directly in the project's root `screenshots/` folder.

```text
taskaura-mern/
├── screenshots/
│   ├── 01-backend-server-running.png
│   ├── 02-backend-health-check.png
│   ├── 03-user-registration-success.png
│   ├── 04-user-login-success.png
│   ├── ...
│   ├── 35-task-status-filter.png
│   ├── 36-backend-render-deployment.png
│   ├── 37-backend-render-events.png
│   ├── 38-frontend-render-events.png
│   └── database-schema-erd.png
│
└── docs/
    └── design/
        └── TESTING_CHECKLIST.md
```

Screenshot links in this document use relative paths:

`../../screenshots/filename.png`

---

## 4. Screenshot Guidelines

### Postman Screenshots

Capture the following details whenever applicable:

- HTTP request method.
- Complete API request URL.
- HTTP response status code.
- Response body.
- Relevant error messages for negative testing.

**Security:** Do not expose actual JWT tokens, passwords, or other sensitive information in screenshots.

### Webpage Screenshots

Capture:

- The complete relevant application page.
- Visible success or error messages.
- Relevant task or project information.
- Navigation elements when applicable.

Avoid including personal or sensitive information.

---

## 5. Testing Sequence

1. Complete authentication API testing.
2. Complete project CRUD API testing.
3. Complete task CRUD API testing.
4. Complete authentication and ownership authorization tests.
5. Test registration and login through the browser.
6. Test Dashboard, All Projects, and Manage Projects pages.
7. Test project creation, editing, and deletion.
8. Test Project Details and task creation, editing, and deletion.
9. Test task search, status filters, and combined filtering.
10. Test sample demo data loading, including repeated loads.
11. Test logout and protected-route behavior.
12. Perform responsive layout and final end-to-end testing.

---

## 6. Testing Progress

Core backend and frontend functionality has been tested. Some additional verification, regression testing, and final end-to-end testing remain pending.

| Testing Category | Status |
|---|---|
| Authentication API Testing | Verified |
| Project API Testing | Needs retesting (project deletion and task cleanup) |
| Task API Testing | Verified |
| Authorization Testing | Verified |
| Login and Registration – Frontend | Needs verification |
| Dashboard and Navigation – Frontend | Needs verification |
| All Projects and Manage Projects – Frontend | Needs verification |
| Project Creation – Frontend | Verified |
| Project Editing – Frontend | Needs verification |
| Project Deletion – Frontend | Needs verification |
| Project Details – Frontend | Needs verification |
| Task Creation – Frontend | Verified |
| Task Editing and Deletion – Frontend | Needs verification |
| Task Search and Status Filters – Frontend | Verified |
| Sample Demo Data – Frontend | Needs verification |
| Responsive Layout | Needs verification |
| Final End-to-End Testing | Pending |

**Testing principle:** Postman verifies that the backend API endpoints work independently. Browser testing verifies that the frontend and backend communicate correctly to provide the complete TaskAura user experience.