# TaskAura – Database Schema Design

## 1. Database Overview

TaskAura uses MongoDB as its database and Mongoose as its Object Data Modeling (ODM) library.

The database consists of three primary collections:

- **User:** Stores registered user account information.
- **Project:** Stores projects created and managed by users.
- **Task:** Stores tasks associated with individual projects.

The collections are connected through ObjectId references to establish relationships and support ownership-based access control.

## 2. User Schema

The User collection stores account information for registered TaskAura users.

| Field | Data Type | Description |
|---|---|---|
| _id | ObjectId | Unique identifier |
| username | String | User's display name |
| email | String | Unique email address |
| password | String | Hashed password |

### Validation and Security

- Username and email are required and unique.
- Leading and trailing whitespace is removed.
- Email must follow a valid email format.
- Password must contain at least eight characters.
- Passwords are hashed using bcrypt before saving.

## 3. Project Schema

The Project collection stores projects created by registered users.

| Field | Data Type | Description |
|---|---|---|
| _id | ObjectId | Unique identifier |
| name | String | Project name |
| description | String | Project description |
| owner | ObjectId | Reference to the User who owns the project |
| createdAt | Date | Project creation date |
| updatedAt | Date | Last modification date |

### Design Considerations

- Each project belongs to one user.
- A user can create multiple projects.
- Only the project owner can update or delete their project.
- Mongoose timestamps will maintain creation and modification dates.

## 4. Task Schema

The Task collection stores individual tasks associated with projects.

| Field | Data Type | Description |
|---|---|---|
| _id | ObjectId | Unique identifier |
| title | String | Task title |
| description | String | Task details |
| status | String | Current task status |
| project | ObjectId | Reference to the associated Project |
| createdAt | Date | Task creation date |
| updatedAt | Date | Last modification date |

### Task Status Values

| Status | Description |
|---|---|
| To Do | Task has not been started |
| In Progress | Task is currently being worked on |
| Done | Task has been completed |

### Design Considerations

- Each task belongs to one project.
- A project can contain multiple tasks.
- Users can manage tasks only within projects they own.
- Mongoose timestamps will maintain creation and modification dates.

## 5. Database Relationships

TaskAura uses ObjectId references to establish relationships between collections.

### Relationship Details

**User → Project**

- One user can own multiple projects.
- Each project belongs to one user.
- The `owner` field in the Project schema references the User collection.

**Project → Task**

- One project can contain multiple tasks.
- Each task belongs to one project.
- The `project` field in the Task schema references the Project collection.

## 6. Entity Relationship Diagram (ERD)

The following diagram illustrates the relationships between the three MongoDB collections.

```mermaid
erDiagram
    USER ||--o{ PROJECT : owns
    PROJECT ||--o{ TASK : contains

    USER {
        ObjectId _id
        String username
        String email
        String password
    }

    PROJECT {
        ObjectId _id
        String name
        String description
        ObjectId owner
    }

    TASK {
        ObjectId _id
        String title
        String description
        String status
        ObjectId project
    }
```

![TaskAura Entity Relationship Diagram](database-schema-erd.png)

### Relationship Explanation

- One User can own multiple Projects.
- Each Project belongs to one User.
- One Project can contain multiple Tasks.
- Each Task belongs to one Project.

**Note:** This is a logical representation of the MongoDB collections and their Mongoose ObjectId references.

## 7. Ownership and Data Access

TaskAura uses ownership-based authorization to protect user data.

- Users can view and manage only their own projects.
- Users cannot update or delete projects belonging to other users.
- Tasks must be associated with an existing project.
- Users can manage tasks only within projects they own.
- Protected API routes will use JWT authentication and authorization middleware.

## 8. Design Notes

This document represents the initial database design for TaskAura.

The User schema has been implemented. The Project and Task schemas are proposed designs and will be confirmed during implementation. The document will be updated if the database structure changes.