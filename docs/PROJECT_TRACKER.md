# TaskAura – Development Tracker


## 1. Task Status

| Status | Meaning |
|---|---|
| BACKLOG | Identified but not yet scheduled |
| TO DO | Ready to begin |
| IN PROGRESS | Currently being implemented |
| TESTING | Awaiting verification |
| COMPLETED | Finished and verified |
| BLOCKED | Waiting for an issue to be resolved |
| NOT STARTED |	Planned but not yet begun |

## 2. Development Tasks

| ID | Phase | Task | Priority | Status |
|---|---|---|---|---|
| T001 | Setup | Initialize project repository | High | COMPLETED |
| T002 | Setup | Configure project folders and environment examples | High | COMPLETED |
| T003 | Setup | Connect local repository to GitHub | High | COMPLETED |
| T004 | Documentation | Prepare initial project documentation | High | COMPLETED |
| T005 | Planning | Finalize application requirements | High | COMPLETED |
| T006 | Planning | Create low-fidelity wireframes | High | COMPLETED |
| T007 | Planning | Plan application navigation and interactions | High | IN PROGRESS |
| T008 | Database | Design User schema | High | COMPLETED |
| T009 | Database | Design Project schema | High | COMPLETED |
| T010 | Database | Design Task schema | High | COMPLETED |
| T011 | Database | Define database relationships | High | COMPLETED |
| T012 | Authentication | Implement JWT authentication middleware | High | COMPLETED |
| T013 | Authentication | Implement user registration and login | High | COMPLETED |
| T014 | Authentication | Test registration and login with multiple users | High | COMPLETED |
| T015 | Backend Development | Implement Project CRUD controllers | High | COMPLETED |
| T016 | Backend Development | Configure protected Project API routes | High | COMPLETED |
| T017 | Backend Testing | Test Project CRUD operations and ownership authorization | High | COMPLETED |
| T018 | Backend Development | Implement Task CRUD controllers | High | COMPLETED |
| T019 | Backend Development | Configure protected Task API routes | High | COMPLETED |
| T020 | Backend Testing | Test Task CRUD operations and ownership authorization | High | COMPLETED |
| T021 | Frontend Development | Initialize React frontend using Vite                            | High     | COMPLETED |
| T022 | Frontend Development | Install Axios and React Router dependencies                     | High     | COMPLETED |
| T023 | Frontend Development | Configure Axios API service and frontend environment variables  | High     | COMPLETED |
| T024 | Authentication | Implement global authentication context using React Context API | High | COMPLETED |
| T025 | Frontend Development | Configure JWT authorization interceptor for API requests | High | TESTING |
| T026 | Frontend Development | Connect AuthProvider to the React application | High | COMPLETED |
| T027 | Frontend Development | Configure and verify client-side routing | High | COMPLETED |
| T028 | Authentication | Build Login and Registration forms and integrate authentication APIs | High | COMPLETED |
| T029 | Authentication | Implement protected frontend routes | High | COMPLETED |
| T030 | Frontend Development | Build Dashboard and project management interface | High | IN PROGRESS |
| T031 | Frontend Development | Build task management interface | High | COMPLETED |
| T032 | Frontend Development | Implement frontend validation and error handling | Medium | IN PROGRESS |
| T033 | Frontend Development | Implement responsive styling and UI refinements | Medium | TO DO |
| T034 | Integration | Connect and verify frontend functionality with backend APIs | High | TO DO |
| T035 | Deployment | Deploy TaskAura and verify production functionality | High | TO DO |
| T036 | Backend Development | Implement project-scoped duplicate-title validation for task creation and updates | Medium | COMPLETED |
| T037 | Frontend Development | Implement dashboard search and status filters | Medium | COMPLETED |
| T038 | Frontend Development | Implement sample demo data functionality | Medium | COMPLETED |


Additional tasks will be added when new work is identified.

## 3. Milestone Overview

| Milestone | Phase | Status |
|---|---|---|
| M01 | Project Setup | COMPLETED |
| M02 | Planning and Wireframes | IN PROGRESS |
| M03 | Database Design | COMPLETED |
| M04 | Backend Development | COMPLETED |
| M05 | Frontend Development | COMPLETED |
| M06 | Integration | NOT STARTED |
| M07 | Testing | COMPLETED |
| M08 | Deployment | COMPLETED |
| M09 | Final Submission | NOT STARTED |

## 4. Active Issues

| Issue ID | Task ID | Issue | Status |
|---|---|---|---|
| — | — | No active issues recorded | — |

## 5. Progress Log

| Date | Task ID | Update |
|---|---|---|
| 2026-12-03 | T001–T003 | Completed initial repository setup and project configuration |
| 2026-12-03 | T008–T010 | Completed User, Project, and Task schema designs |
| 2026-12-03 | — | Added database schema documentation and Entity Relationship Diagram (ERD) |
| 2026-12-04 | T005 | Documented TaskAura's project requirements and initial scope |
| 2026-12-04 | T012 | Implemented JWT authentication middleware |
| 2026-12-04 | T013 | Implemented user registration and login functionality |
| 2026-12-04 | T014 | Successfully tested registration and login using Student A and Student B |
| 2026-12-04 | — | Integrated authentication controllers, routes, and server configuration |
| 2026-12-04 | T015–T016 | Implemented Project CRUD controllers and configured protected API routes |
| 2026-12-04 | T017 | Successfully tested Project CRUD operations using Postman and verified project ownership and access restrictions with Student A and Student B |
| 2026-12-04 | T018 | Implemented Task CRUD controllers for creating, retrieving, updating, and deleting tasks |
| 2026-12-04 | T019 | Configured protected Task API routes and integrated them into the Express application |
| 2026-12-04 | T020 | Successfully tested Task CRUD operations using Postman and verified project-based task ownership and access restrictions with Student A and Student B |
| 2026-12-04 | — | Completed Phase 1: Initial backend development, including authentication, project management, task management, and API testing |
| 2026-12-04 | T006–T007 | Reviewed and refined the seven low-fidelity wireframes; navigation flow planning remains in progress |
| 2026-12-06 | T021    | Initialized the React frontend using Vite and established the initial frontend folder structure           |
| 2026-12-06 | T022    | Installed Axios for API communication and React Router for client-side navigation                        |
| 2026-12-06 | T023    | Created a reusable Axios API service and configured the frontend API base URL using environment variables |
| 2026-12-06 | T024 | Implemented a global authentication context using React Context API to manage user authentication state, registration, login, and logout |
| 2026-12-06 | T025 | Configured an Axios request interceptor to automatically attach JWT tokens to authenticated API requests |
| 2026-12-06 | T026 | Connected AuthProvider to the React application to make authentication state and functions available throughout the frontend |
| 2026-12-06 | T027 | Configured and verified client-side routing for Login, Registration, Dashboard, and Project Details pages, including the home-page redirect; successfully completed the Vite production build |
| 2026-12-07 | T028 | Implemented the Login form with controlled inputs, loading state, error handling, and integration with the authentication context |
| 2026-12-07 | T028 | Successfully tested frontend login using Student A and verified successful authentication and redirection to the Dashboard |
| 2026-12-07 | — | Updated backend port configuration to read the port number from environment variables, resolving a frontend-to-backend connection issue |
| 2026-12-07 | T028 | Successfully tested user registration, displayed the registration success message, and verified frontend login using Student A |
| 2026-12-07 | T029 | Created reusable `ProtectedRoute.jsx` and protected Dashboard and Project Details routes; tested unauthenticated Dashboard access and confirmed redirection to Login |
| 2026-12-07 | T029 | Implemented and tested protected Dashboard and Project Details routes, verifying authenticated access, session persistence after refresh, and redirection to Login when unauthenticated |
| 2026-12-07 | T030 | Implemented the initial Dashboard with the logged-in user's username and Logout button; tested authenticated Dashboard display, logout, and redirection to Login |
| 2026-12-07 | T030 | Connected the Dashboard to the protected GET /api/projects endpoint and displayed the logged-in user's projects; implemented loading, error, and empty-state handling and verified Student A's project appears in the browser |
| 2026-12-07 | T031 | Implemented Project Details task fetching and display, including loading, error, and empty states; verified project navigation and the empty state in the browser |
| 2026-12-07 | T031 | Implemented and tested frontend task creation, display, editing, and deletion for individual projects |
| 2026-12-09 | M07 | Completed application testing and verification |



## 6. Major Milestone Activity Log

| Date | Milestone | Key Activities Completed | Outcome |
|---|---|---|---|
| 2026-12-02 | Project Setup | Created repository, established folder structure, and prepared initial project documentation | Completed |
| 2026-12-03 | Requirements Planning | Defined TaskAura's purpose, initial scope, functional requirements, and technology stack | Completed |
| 2026-12-03 | Low-Fidelity Design | Planned and documented seven application screens | Completed |
| 2026-12-03 | Database Design | Designed User, Project, and Task schemas; documented relationships and created ERD | Completed |
| 2026-12-04 | Authentication | Implemented JWT middleware, user registration, login, and multi-user authentication testing | Completed |
| 2026-12-04 | Project Management | Implemented Project CRUD controllers and protected routes; tested CRUD operations and ownership restrictions | Completed |
| 2026-12-04 | Task Management | Implemented Task CRUD controllers, configured protected routes, and tested task operations and project-based ownership restrictions | Completed |
| 2026-12-04 | Backend Development – Phase 1 | Completed initial backend implementation, including authentication, project management, task management, and API testing | Completed |
| 2026-12-03 | Low-Fidelity Design | Planned and documented seven application screens | Completed |
| 2026-12-04 | Low-Fidelity Design Refinement | Reviewed and refined all seven application wireframes for consistency, clarity, and alignment with project requirements | Completed |
| 2026-12-06 | Frontend Development – Initial Setup | Initialized the React application using Vite, installed frontend dependencies, established the initial folder structure, and configured the Axios API service | In Progress |
| 2026-12-06 | Frontend Development – Routing and Authentication Foundation | Implemented the authentication context, configured JWT authorization, connected AuthProvider, established client-side routes, verified navigation, and completed a successful production build | In Progress |
| 2026-12-07 | Frontend Authentication – Login | Implemented the Login form, connected it to the backend authentication API, resolved a backend port configuration issue, and verified successful login and Dashboard redirection | In Progress |
