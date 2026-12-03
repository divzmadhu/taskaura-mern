# TaskAura – Project Details Wireframe

## Screen: Project Details

**Fidelity:** Low-fidelity  
**Purpose:** Allow users to view an individual project's information, monitor its progress, and access its associated tasks.

### Wireframe

```plaintext
┌──────────────────────────────────────────────────────────┐
│ TaskAura                                  Profile | Logout│
├───────────────┬──────────────────────────────────────────┤
│               │                                          │
│  Dashboard    │  My Projects > Project A                  │
│               │                                          │
│  My Projects  │  Project A                                │
│               │  Description of Project A                 │
│  My Tasks     │                                          │
│               │  [Edit Project]  [Delete Project]         │
│  Settings     │                                          │
│               │  Project Progress                         │
│               │  ┌────────────────────────────────────┐  │
│               │  │ Total Tasks: 8                     │  │
│               │  │ Completed: 5                       │  │
│               │  │ Pending: 3                          │  │
│               │  └────────────────────────────────────┘  │
│               │                                          │
│               │  Project Tasks                            │
│               │  [ + Add Task ]                           │
│               │                                          │
│               │  ┌────────────────────────────────────┐  │
│               │  │ Task A                             │  │
│               │  │ Status: In Progress               │  │
│               │  │ [View Task]                        │  │
│               │  └────────────────────────────────────┘  │
│               │                                          │
│               │  ┌────────────────────────────────────┐  │
│               │  │ Task B                             │  │
│               │  │ Status: Completed                  │  │
│               │  │ [View Task]                        │  │
│               │  └────────────────────────────────────┘  │
│               │                                          │
└───────────────┴──────────────────────────────────────────┘
```

### Main Elements

- Application header and sidebar navigation.
- Breadcrumb navigation showing the current project.
- Project name and description.
- Edit Project button.
- Delete Project button.
- Project progress summary:
  - Total tasks.
  - Completed tasks.
  - Pending tasks.
- Project Tasks section.
- Add Task button.
- Task cards displaying task names and statuses.
- View Task button for accessing individual task information.