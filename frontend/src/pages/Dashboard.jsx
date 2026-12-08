// 3.1 Import React Router Link for project navigation
import { Link } from 'react-router-dom'

// 2. Import React hooks
import { useEffect, useState } from 'react'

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


    return (
        <div className="dashboard-page">

            {/* 4.6 Dashboard welcome section */}
            <section className="dashboard-welcome">
                <h1>Welcome to TaskAura!</h1>
                <p>Organize your work, manage your projects, and make progress every day.</p>
            </section>

            {/* 4.7 Display project loading status */}
            {loading && <p className="dashboard-message">Loading projects...</p>}

            {/* 4.8 Display project fetching errors */}
            {error && <p className="dashboard-error">{error}</p>}

            {/* 4.9 Display the user's projects */}
            {!loading && !error && (
                <section className="dashboard-projects">

                    <div className="dashboard-section-header">
                        <h2>My Projects</h2>
                    </div>

                    {projects.length === 0 ? (
                        <div className="dashboard-empty">
                            <h3>No projects yet</h3>
                            <p>Create your first project and start organizing your work!</p>
                        </div>
                    ) : (
                        <div className="project-grid">
                            {projects.map((project) => (
                                <div className="project-card" key={project._id}>
                                    <h3>{project.name}</h3>
                                    <p>{project.description}</p>

                                    <Link
                                        to={`/projects/${project._id}`}
                                        className="project-link"
                                    >
                                        View Project
                                    </Link>
                                </div>
                            ))}
                        </div>
                    )}

                </section>
            )}

        </div>
    )
}

// 5. Export the Dashboard component
export default Dashboard
