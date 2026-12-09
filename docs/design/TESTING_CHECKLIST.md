
# TaskAura – Testing Checklist

This document tracks backend API testing using Postman and frontend functionality testing through the browser.

The purpose is to verify that individual backend endpoints work correctly and that the frontend and backend communicate successfully.

## 1. Postman – Backend API Testing

**Backend Base URL:** `http://localhost:5000`

For protected endpoints, include a valid JWT Bearer Token in the Authorization tab.

| No. | Feature | Method | Endpoint | Expected Result | Screenshot |
|---|---|---|---|---|---|
| 1 | User Registration | POST | `/api/auth/register` | User registered successfully (201) | `01-postman-user-registration.png` |
| 2 | User Login | POST | `/api/auth/login` | Authentication token returned (200) | `02-postman-user-login.png` |
| 3 | Retrieve Projects | GET | `/api/projects` | Logged-in user's projects retrieved (200) | `03-postman-get-projects.png` |
| 4 | Create Project | POST | `/api/projects` | Project created successfully (201) | `04-postman-create-project.png` |
| 5 | Retrieve One Project | GET | `/api/projects/:id` | Selected project retrieved | `05-postman-get-single-project.png` |
| 6 | Update Project | PUT | `/api/projects/:id` | Project updated successfully | `06-postman-update-project.png` |
| 7 | Delete Project | DELETE | `/api/projects/:id` | Project deleted successfully | `07-postman-delete-project.png` |
| 8 | Create Task | POST | `/api/tasks` | Task created successfully (201) | `08-postman-create-task.png` |
| 9 | Retrieve All Tasks | GET | `/api/tasks/:projectId` | All tasks belonging to the selected project retrieved | `09-postman-get-all-tasks.png` |
| 10 | Retrieve One Task | GET | `/api/tasks/single/:id` | Selected task retrieved | `10-postman-get-single-task.png` |
| 11 | Update Task | PUT | `/api/tasks/:id` | Task updated successfully | `11-postman-update-task.png` |
| 12 | Delete Task | DELETE | `/api/tasks/:id` | Task deleted successfully | `12-postman-delete-task.png` |

### 1.1 Authentication and Authorization Testing

| No. | Test Scenario | Expected Result | Screenshot |
|---|---|---|---|
| 13 | Access protected endpoint without a token | 401 Unauthorized | `13-postman-unauthorized-access.png` |
| 14 | Access protected endpoint with an invalid token | 401 Unauthorized | `14-postman-invalid-token.png` |
| 15 | Student B attempts to access Student A's project | 404 Not Found | `15-postman-project-ownership.png` |
| 16 | Student B attempts to delete Student A's task | 404 Not Found | `16-postman-task-ownership.png` |
| 17 | Register using an existing email address | 409 Conflict, if returned by the controller | `17-postman-duplicate-registration.png` |

**Note:** Actual status codes and response messages should be recorded based on the backend implementation.

---

## 2. Webpage – Frontend Testing

**Frontend Base URL:** `http://localhost:5173`

| No. | Feature | Webpage URL | What to Verify | Screenshot |
|---|---|---|---|---|
| 1 | Login Page | `/login` | Logo, branding, email and password fields, and login button | `01-web-login-page.png` |
| 2 | Registration Page | `/register` | Registration form and branding | `02-web-register-page.png` |
| 3 | Successful Registration | `/register` | Registration success message | `03-web-registration-success.png` |
| 4 | Dashboard | `/dashboard` | Welcome section and Recent Projects preview (up to 3 projects) | `04-web-dashboard.png` |
| 5 | Navigation Bar | `/dashboard` | Logo, Dashboard, My Projects, username, and Logout | `05-web-navigation-bar.png` |
| 6 | All Projects | `/all-projects` | All projects displayed with View Project links | `06-web-all-projects.png` |
| 7 | Manage Projects | `/projects` | Create, edit, and delete projects | `07-web-manage-projects.png` |
| 8 | Project Creation | `/projects` | Project creation form and success feedback | `08-web-create-project.png` |
| 9 | Project Editing | `/projects` | Edit form, update feedback, and refreshed project details | `09-web-edit-project.png` |
| 10 | Project Deletion | `/projects` | Confirmation and successful deletion | `10-web-delete-project.png` |
| 11 | Project Details | `/projects/:projectId` | Selected project's task list is displayed | `11-web-project-details.png` |
| 12 | Empty Task List | `/projects/:projectId` | Appropriate message when no tasks exist | `12-web-empty-task-list.png` |
| 13 | Task Creation | `/projects/:projectId` | Task creation form, success feedback, and new task display | `13-web-create-task.png` |
| 14 | Task Display | `/projects/:projectId` | Task title, description, and status | `14-web-task-list.png` |
| 15 | Task Search | `/projects/:projectId` | Search tasks by title | `15-web-task-search.png` |
| 16 | Task Status Filter | `/projects/:projectId` | Filter tasks by status | `16-web-task-status-filter.png` |
| 17 | Task Editing | `/projects/:projectId` | Existing task can be edited | `17-web-edit-task.png` |
| 18 | Task Deletion | `/projects/:projectId` | Confirmation and successful deletion | `18-web-delete-task.png` |
| 19 | Sample Demo Data | `/dashboard` | Load sample data and verify projects and tasks appear | `19-web-sample-data.png` |
| 20 | Logout | Any protected page | User is logged out and redirected appropriately | `20-web-logout.png` |
**Note:** The separate Create/Edit Task page is planned frontend work. Its routes and screenshots will be added after implementation.

---

## 3. Screenshot Folder Structure

Store testing screenshots under the following directory:

```text
docs/
└── screenshots/
    ├── postman/
    │   ├── 01-postman-user-registration.png
    │   ├── 02-postman-user-login.png
    │   ├── 03-postman-get-projects.png
    │   └── ...
    │
    └── webpage/
        ├── 01-web-login-page.png
        ├── 02-web-register-page.png
        ├── 03-web-registration-success.png
        └── ...
```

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

Testing is completed.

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

