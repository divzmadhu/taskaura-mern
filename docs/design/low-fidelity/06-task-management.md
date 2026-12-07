# TaskAura – Task Management Wireframe

## Screen: Task Management

**Fidelity:** Low-fidelity  
**Purpose:** Allow users to view, create, update, and manage tasks associated with their projects.

### Wireframe

```plaintext
┌──────────────────────────────────────────────────────────┐
│ TaskAura                                 Profile | Logout│
├───────────────┬──────────────────────────────────────────┤
│               │                                          │
│  Dashboard    │  My Tasks                                │
│               │                                          │
│  My Projects  │  [ + Create Task ]                       │
│               │                                          │
│  My Tasks     │  Filter*: [All Status v]                 │
│               │  Project*: [All Projects v]              │
│               │                                          │
│               │  ┌────────────────────────────────────┐  │
│               │  │ Task A                             │  │
│               │  │ Project: Project A                 │  │
│               │  │ Due Date*: 12/10/2026              │  │
│               │  │ Status: To Do                      │  │
│               │  │ [Edit] [Delete]                    │  │
│               │  └────────────────────────────────────┘  │
│               │                                          │
│               │  ┌────────────────────────────────────┐  │
│               │  │ Task B                             │  │
│               │  │ Project: Project B                 │  │
│               │  │ Due Date*: 12/15/2026              │  │
│               │  │ Status: In Progress                │  │
│               │  │ [Edit] [Delete]                    │  │
│               │  └────────────────────────────────────┘  │
│               │                                          │
│               │  ┌────────────────────────────────────┐  │
│               │  │ Task C                             │  │
│               │  │ Project: Project A                 │  │
│               │  │ Due Date*: 12/18/2026              │  │
│               │  │ Status: Done                       │  │
│               │  │ [Edit] [Delete]                    │  │
│               │  └────────────────────────────────────┘  │
│               │                                          │
└───────────────┴──────────────────────────────────────────┘
```


*These features are planned future enhancements and are not included in the initial version of TaskAura.*

**Interactions:**
- Create New Task opens the task creation form.
- Users can select a project when creating a task.
- Edit allows users to update task information.
- Delete allows users to delete a task.
- Task cards display the associated project and current status.

### Future Enhancements
- Add filtering by task status.
- Add filtering by project.
- Add due dates to tasks.

