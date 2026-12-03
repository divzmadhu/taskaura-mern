# TaskAura – Task Management Wireframe

## Screen: Task Management

**Fidelity:** Low-fidelity  
**Purpose:** Allow users to view, create, update, and manage tasks associated with their projects.

### Wireframe

```plaintext
┌──────────────────────────────────────────────────────────┐
│ TaskAura                                  Profile | Logout│
├───────────────┬──────────────────────────────────────────┤
│               │                                          │
│  Dashboard    │  My Tasks                                │
│               │                                          │
│  My Projects  │  [ + Create New Task ]                    │
│               │                                          │
│  My Tasks     │  Filter: [All Status ▼]                   │
│               │  Project: [All Projects ▼]                │
│  Settings     │                                          │
│               │  ┌────────────────────────────────────┐  │
│               │  │ Task A                             │  │
│               │  │ Project: Project A                │  │
│               │  │ Due Date: 12/10/2026               │  │
│               │  │ Status: To Do                     │  │
│               │  │ [Edit] [Delete]                    │  │
│               │  └────────────────────────────────────┘  │
│               │                                          │
│               │  ┌────────────────────────────────────┐  │
│               │  │ Task B                             │  │
│               │  │ Project: Project B                │  │
│               │  │ Due Date: 12/15/2026               │  │
│               │  │ Status: In Progress               │  │
│               │  │ [Edit] [Delete]                    │  │
│               │  └────────────────────────────────────┘  │
│               │                                          │
│               │  ┌────────────────────────────────────┐  │
│               │  │ Task C                             │  │
│               │  │ Project: Project A                │  │
│               │  │ Due Date: 12/18/2026               │  │
│               │  │ Status: Completed                  │  │
│               │  │ [Edit] [Delete]                    │  │
│               │  └────────────────────────────────────┘  │
│               │                                          │
└───────────────┴──────────────────────────────────────────┘
```

### Main Elements

- Application header and sidebar navigation.
- Page heading: My Tasks.
- Create New Task button.
- Task filters:
  - Filter by status.
  - Filter by project.
- Task cards displaying:
  - Task name.
  - Associated project.
  - Due date.
  - Current status.
- Edit button.
- Delete button.