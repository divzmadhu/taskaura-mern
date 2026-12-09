// 1. Import React hooks
import { useEffect, useState } from 'react'

// 2. Import React Router useParams
import { useParams } from 'react-router-dom'

// 3. Import the reusable API instance
import API from '../services/api'

// 4. Create the Project Details page component
function ProjectDetails() {

    // 4.1 Retrieve the project ID from the URL
    const { projectId } = useParams()

    // 4.2 Store the project's tasks
    const [tasks, setTasks] = useState([])

    // 4.2.1 Store the new task form data
    const [taskForm, setTaskForm] = useState({
        title: '',
        description: '',
        status: 'To Do'
    })

    // 4.2.2 Track task submission status
    const [creating, setCreating] = useState(false)

    // 4.2.3 Store any task creation error
    const [createError, setCreateError] = useState('')

    // 4.2.4 Track the task currently being edited
    const [editingTaskId, setEditingTaskId] = useState(null)

    // 4.2.5 Store a task update success message
    const [successMessage, setSuccessMessage] = useState('')

    // 4.3 Track the task loading status
    const [loading, setLoading] = useState(true)

    // 4.4 Store any task-fetching error
    const [error, setError] = useState('')

    // 4.4.1 Store the task search text
    const [searchTerm, setSearchTerm] = useState('')

    // 4.4.2 Store the selected task status filter
    const [statusFilter, setStatusFilter] = useState('All')

    // 4.5 Fetch tasks belonging to the selected project
    const fetchTasks = async () => {
        try {
            // 4.5.1 Retrieve the project's tasks
            const response = await API.get(`/tasks/${projectId}`)

            // 4.5.2 Store the retrieved tasks
            setTasks(response.data)
        } catch (error) {
            // 4.5.3 Store the error message
            setError(
                error.response?.data?.message || 'Failed to load tasks.'
            )
        } finally {
            // 4.5.4 Stop the loading indicator
            setLoading(false)
        }
    }

    // 4.5.5 Handle changes to the task form
    const handleChange = (event) => {
        const { name, value } = event.target

        setTaskForm({
            ...taskForm,
            [name]: value
        })
    }

    // 4.5.6 Create a new task
    const handleSubmit = async (event) => {
        event.preventDefault()

        setCreating(true)
        setCreateError('')

        try {
            // 4.5.6.1 Send the new task to the backend
            await API.post('/tasks', {
                ...taskForm,
                projectId
            })

            // 4.5.6.2 Reset the form
            setTaskForm({
                title: '',
                description: '',
                status: 'To Do'
            })

            // 4.5.6.3 Refresh the project's tasks
            await fetchTasks()
        } catch (error) {
            setCreateError(
                error.response?.data?.message || 'Failed to create task.'
            )
        } finally {
            setCreating(false)
        }
    }
    // 4.5.7 Start editing an existing task
    const handleEdit = (task) => {
        setEditingTaskId(task._id)
        setTaskForm({
            title: task.title,
            description: task.description || '',
            status: task.status
        })
    }

    // 4.5.7.1 Cancel task editing
    const handleCancelEdit = () => {
        setEditingTaskId(null)
        setTaskForm({
            title: '',
            description: '',
            status: 'To Do'
        })
        setCreateError('')
    }

    // 4.5.8 Update an existing task
    const handleUpdate = async (event) => {
        event.preventDefault()

        // 4.5.8.0 Set the task submission status
        setCreating(true)

        // 4.5.8.0.1 Clear any previous error message
        setCreateError('')

        // 4.5.8.0.2 Clear the previous success message
        setSuccessMessage('')

        try {
            // 4.5.8.1 Send the updated task to the backend
            await API.put(`/tasks/${editingTaskId}`, taskForm)

            // 4.5.8.2 Display a success message
            setSuccessMessage('Task updated successfully!')

            // 4.5.8.3 Reset the editing state
            setEditingTaskId(null)

            // 4.5.8.4 Reset the form
            setTaskForm({
                title: '',
                description: '',
                status: 'To Do'
            })

            // 4.5.8.5 Refresh the project's tasks
            await fetchTasks()
        } catch (error) {
            setCreateError(
                error.response?.data?.message || 'Failed to update task.'
            )
        } finally {
            setCreating(false)
        }
    }

    // 4.5.9 Delete an existing task
    const handleDelete = async (taskId) => {

        // 4.5.9.1 Confirm before deleting the task
        const confirmed = window.confirm(
            'Are you sure you want to delete this task?'
        )

        if (!confirmed) {
            return
        }

        setCreating(true)
        setCreateError('')

        try {
            // 4.5.9.2 Send the delete request to the backend
            await API.delete(`/tasks/${taskId}`)

            // 4.5.9.3 Refresh the project's tasks
            await fetchTasks()
        } catch (error) {
            setCreateError(
                error.response?.data?.message || 'Failed to delete task.'
            )
        } finally {
            setCreating(false)
        }
    }

    // 4.6 Fetch tasks when the Project Details page loads
    useEffect(() => {
        fetchTasks()
    }, [projectId])

    // 4.6.1 Filter tasks by search text and selected status
    const filteredTasks = tasks.filter((task) => {
        const matchesSearch = task.title
            .toLowerCase()
            .includes(searchTerm.toLowerCase())

        const matchesStatus =
            statusFilter === 'All' || task.status === statusFilter

        return matchesSearch && matchesStatus
    })

    return (
        <div className="project-details-page">
            <h1 className="project-details-heading">Project Details</h1>
            <p className="project-details-description">
                Manage your project tasks and track your progress.
            </p>

            {/* 4.7 Display a loading message */}
            {loading && <p>Loading tasks...</p>}

            {/* 4.8 Display an error message */}
            {error && <p>{error}</p>}

            {/* 4.10 Display the task creation and editing form */}
            <h2 className="task-form-heading">
                {editingTaskId ? 'Edit Task' : 'Create a New Task'}
            </h2>

            <form
                className="task-form"
                onSubmit={editingTaskId ? handleUpdate : handleSubmit}
            >
                {/* 4.10.1 Display the task title field */}
                <div className="form-group">
                    <label htmlFor="title">Task Title</label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        value={taskForm.title}
                        onChange={handleChange}
                        required
                    />
                </div>

                {/* 4.10.2 Display the task description field */}
                <div className="form-group">
                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        name="description"
                        value={taskForm.description}
                        onChange={handleChange}
                    />
                </div>

                {/* 4.10.3 Display the task status field */}
                <div className="form-group">
                    <label htmlFor="status">Status</label>
                    <select
                        id="status"
                        name="status"
                        value={taskForm.status}
                        onChange={handleChange}
                    >
                        <option value="To Do">To Do</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Done">Done</option>
                    </select>
                </div>

                {/* 4.10.4 Display the task submit button */}
                <button
                    type="submit"
                    className="task-submit-button"
                    disabled={creating}
                >
                    {creating
                        ? (editingTaskId ? 'Updating...' : 'Creating...')
                        : (editingTaskId ? 'Update Task' : 'Create Task')}
                </button>

                {/* 4.10.5 Display the cancel editing button */}
                {editingTaskId && (
                    <button
                        type="button"
                        className="task-cancel-button"
                        onClick={handleCancelEdit}
                        disabled={creating}
                    >
                        Cancel
                    </button>
                )}
            </form>

            {/* 4.11 Display a task creation, update, or deletion error */}
            {createError && <p>{createError}</p>}

            {/* 4.12 Display a task update success message */}
            {successMessage && <p>{successMessage}</p>}

            {/* 4.9 Display the project's tasks */}
            {!loading && !error && (
                <div className="project-tasks-section">
                    <h2 className="project-tasks-heading">Project Tasks</h2>
                    {/* 4.9.1 Search tasks by title */}
                    <div className="task-filters">
                        <input
                            type="text"
                            placeholder="Search tasks..."
                            value={searchTerm}
                            onChange={(event) => setSearchTerm(event.target.value)}
                        />

                        {/* 4.9.2 Filter tasks by status */}
                        <select
                            value={statusFilter}
                            onChange={(event) => setStatusFilter(event.target.value)}
                        >
                            <option value="All">All Statuses</option>
                            <option value="To Do">To Do</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Done">Done</option>
                        </select>
                    </div>

                    {tasks.length === 0 ? (
                        <p>No tasks found for this project.</p>
                    ) : filteredTasks.length === 0 ? (
                        <p>No tasks match your search or selected status.</p>
                    ) : (
                        filteredTasks.map((task) => (
                            <div className="task-card" key={task._id}>
                                <h3>{task.title}</h3>
                                <p>{task.description}</p>
                                <p>Status: {task.status}</p>

                                {/* 4.9.3 Edit an existing task */}
                                <button onClick={() => handleEdit(task)}>
                                    Edit
                                </button>

                                {/* 4.9.4 Delete an existing task */}
                                <button
                                    type="button"
                                    onClick={() => handleDelete(task._id)}
                                    disabled={creating}
                                >
                                    Delete
                                </button>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    )
}

// 5. Export the ProjectDetails component
export default ProjectDetails