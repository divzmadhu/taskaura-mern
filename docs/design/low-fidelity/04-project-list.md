# TaskAura – Project List Wireframe

## Screen: Project List

**Fidelity:** Low-fidelity  
**Purpose:** Allow users to view, organize, and access all their projects.

### Wireframe

```plaintext
┌──────────────────────────────────────────────────────────┐
│ TaskAura                                 Profile | Logout│
├───────────────┬──────────────────────────────────────────┤
│               │                                          │
│  Dashboard    │  My Projects                             │
│               │                                          │
│  My Projects  │  [ + Create New Project ]                │
│               │                                          │
│  My Tasks     │                                          │
│               │    Search Projects*: [_____]             │
│               │    Filter*: [All Projects v]             │
│               │                                          │
│               │  ┌────────────────────────────────────┐  │
│               │  │ Project A                          │  │
│               │  │ Description of Project A           │  │
│               │  │ Tasks: 8 | Completed: 5            │  │
│               │  │ [View Details]                     │  │
│               │  └────────────────────────────────────┘  │
│               │                                          │
│               │  ┌────────────────────────────────────┐  │
│               │  │ Project B                          │  │
│               │  │ Description of Project B           │  │
│               │  │ Tasks: 6 | Completed: 2            │  │
│               │  │ [View Details]                     │  │
│               │  └────────────────────────────────────┘  │
│               │                                          │
└───────────────┴──────────────────────────────────────────┘
```

**Interactions:**
- Selecting View Details opens the Project Details screen.
- Users can create new projects using the Create New Project button.
- Project cards display information belonging to the logged-in user.

### Future Enhancements
- *Add a search feature to find projects by name.
- *Add filtering options to organize projects based on selected criteria.