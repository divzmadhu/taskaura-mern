// 3.1 Import React Router Link for project navigation
import { Link } from 'react-router-dom'

// 1. Import React Context hook
import { useContext, useEffect, useState } from 'react'

// 2. Import authentication context
import { AuthContext } from '../context/AuthContext'

// 3. Import the reusable API instance
import API from '../services/api'

// 4. Create the Dashboard page component
function Dashboard() {

    // 4.1. Store the user's projects
    const [projects, setProjects] = useState([])

    // 4.2. Track the project loading status
    const [loading, setLoading] = useState(true)

    // 4.3. Store any project-fetching error
    const [error, setError] = useState('')

    // 4.4 Fetch projects belonging to the logged-in user
    const fetchProjects = async () => {

        try {
            // 4.4.1 Retrieve the user's projects
            const response = await API.get('/projects')

            // 4.4.2 Store the retrieved projects
            setProjects(response.data.projects)

        } catch (error) {

            // 4.4.3 Store the error message
            setError(
                error.response?.data?.message || 'Failed to load projects.'
            )

        } finally {

            // 4.4.4 Stop the loading indicator
            setLoading(false)
        }
    }

    // 4.5 Fetch projects when the Dashboard first loads
    useEffect(() => {
        fetchProjects()
    }, [])

    // 4.6 Access the logged-in user
    const { user, logout } = useContext(AuthContext)

    return (
        <div>
            <h1>TaskAura Dashboard</h1>

            {/* 4.7 Display the logged-in user's username */}
            <p>Welcome, {user?.username}!</p>

            {/* 4.8 Log out the current user */}
            <button onClick={logout}>Logout</button>

            {/* 4.9 Display a loading message while projects are being fetched */}
            {loading && <p>Loading projects...</p>}

            {/* 4.10 Display an error if project fetching fails */}
            {error && <p>{error}</p>}

            {/* 4.11 Display the user's projects */}
            {!loading && !error && (
                <div>
                    <h2>My Projects</h2>

                    {projects.length === 0 ? (
                        <p>No projects found. Create your first project!</p>
                    ) : (
                        projects.map((project) => (
                            <div key={project._id}>
                                <h3>{project.name}</h3>
                                <p>{project.description}</p>

                                <Link to={`/projects/${project._id}`}>
                                    View Project
                                </Link>
                            </div>
                        ))
                    )}
                </div>
            )}

        </div>
    )
}

// 5. Export the Dashboard component
export default Dashboard
