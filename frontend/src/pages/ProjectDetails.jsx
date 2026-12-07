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

    // 4.3 Track the task loading status
    const [loading, setLoading] = useState(true)

    // 4.4 Store any task-fetching error
    const [error, setError] = useState('')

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

    // 4.6 Fetch tasks when the Project Details page loads
    useEffect(() => {
        fetchTasks()
    }, [projectId])

    return (
        <div>
            <h1>Project Details</h1>

            {/* 4.7 Display a loading message */}
            {loading && <p>Loading tasks...</p>}

            {/* 4.8 Display an error message */}
            {error && <p>{error}</p>}

            {/* 4.9 Display the project's tasks */}
            {!loading && !error && (
                <div>
                    <h2>Project Tasks</h2>

                    {tasks.length === 0 ? (
                        <p>No tasks found for this project.</p>
                    ) : (
                        tasks.map((task) => (
                            <div key={task._id}>
                                <h3>{task.title}</h3>
                                <p>{task.description}</p>
                                <p>Status: {task.status}</p>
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