# TaskAura – Project Details Wireframe

## Screen: Project Details

**Fidelity:** Low-fidelity  
**Purpose:** Allow users to view an individual project's information, monitor its progress, and access its associated tasks.

### Wireframe

```plaintext
┌──────────────────────────────────────────────────────────┐
│ TaskAura                                 Profile | Logout│
├───────────────┬──────────────────────────────────────────┤
│               │                                          │
│  Dashboard    │  My Projects > Project A                 │
│               │                                          │
│  My Projects  │  Project A                               │
│               │  Description of Project A                │
│  My Tasks     │                                          │
│               │  [Edit Project]  [Delete Project]        │
│               │                                          │
│               │  Project Progress                        │
│               │  ┌────────────────────────────────────┐  │
│               │  │ Total Tasks: 8                     │  │
│               │  │ Completed: 5                       │  │
│               │  │ Not Completed: 3                   │  │
│               │  └────────────────────────────────────┘  │
│               │                                          │
│               │  Project Tasks                           │
│               │  [ + Create Task ]                       │
│               │                                          │
│               │  ┌────────────────────────────────────┐  │
│               │  │ Task A                             │  │
│               │  │ Status: In Progress                │  │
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

**Interactions:**
- Edit Project allows users to update project information.
- Delete Project allows users to delete their project.
- Add Task opens the task creation form.
- Selecting a task allows users to view and manage its details.
- Task cards display the task title and current status.