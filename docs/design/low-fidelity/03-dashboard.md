# TaskAura – Dashboard Wireframe

## Screen: Dashboard

**Fidelity:** Low-fidelity  
**Purpose:** Provide users with an overview of their projects, tasks, and progress.

### Wireframe

```text
┌──────────────────────────────────────────────────────────┐
│ TaskAura                           Profile | Logout      │
├───────────────┬──────────────────────────────────────────┤
│               │                                          │
│ Dashboard     │ Welcome back!                            │
│               │                                          │
│ My Projects   │ ┌──────────┐ ┌──────────┐ ┌──────────┐   │
│               │ │ Projects │ │  Tasks   │ │ Completed│   │
│ My Tasks      │ │    5     │ │    18    │ │    10    │   │
│               │ └──────────┘ └──────────┘ └──────────┘   │
│               │                                          │
│               │ My Projects             [+ New Project]  │
│               │ ┌────────────┐ ┌────────────┐            │
│               │ │ Project A  │ │ Project B  │            │
│               │ │ 8 Tasks    │ │ 5 Tasks    │            │
│               │ └────────────┘ └────────────┘            │
│               │                                          │
└───────────────┴──────────────────────────────────────────┘
```

**Interaction:** Selecting a project card navigates to the Project Details screen.
**Note:** Dashboard summary cards display dynamically calculated counts based on the logged-in user's projects and tasks.