# TaskAura – Project List Wireframe

## Screen: Project List

**Fidelity:** Low-fidelity  
**Purpose:** Allow users to view, organize, and access all their projects.

### Wireframe

```plaintext
┌──────────────────────────────────────────────────────────┐
│ TaskAura                                  Profile | Logout│
├───────────────┬──────────────────────────────────────────┤
│               │                                          │
│  Dashboard    │  My Projects                              │
│               │                                          │
│  My Projects  │  [ + Create New Project ]                 │
│               │                                          │
│  My Tasks     │  Search Projects: [______________]        │
│               │                                          │
│  Settings     │  Filter: [All Projects ▼]                 │
│               │                                          │
│               │  ┌────────────────────────────────────┐  │
│               │  │ Project A                          │  │
│               │  │ Description of Project A           │  │
│               │  │ Tasks: 8 | Completed: 5             │  │
│               │  │ [View Details]                      │  │
│               │  └────────────────────────────────────┘  │
│               │                                          │
│               │  ┌────────────────────────────────────┐  │
│               │  │ Project B                          │  │
│               │  │ Description of Project B           │  │
│               │  │ Tasks: 6 | Completed: 2             │  │
│               │  │ [View Details]                      │  │
│               │  └────────────────────────────────────┘  │
│               │                                          │
└───────────────┴──────────────────────────────────────────┘
```

### Main Elements

- Application header with profile and logout options.
- Sidebar navigation.
- Page heading: My Projects.
- Create New Project button.
- Search field for finding projects.
- Project filter.
- Project cards displaying:
  - Project name.
  - Short description.
  - Total task count.
  - Completed task count.
  - View Details button.