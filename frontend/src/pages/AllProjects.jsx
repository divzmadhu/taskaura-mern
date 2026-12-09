// 1. Import React hooks
import { useEffect, useState } from 'react'

// 2. Import React Router Link
import { Link } from 'react-router-dom'

// 3. Import the reusable API instance
import API from '../services/api'

// 4. Create the All Projects page component
function AllProjects() {

    // 4.1 Store the user's projects
    const [projects, setProjects] = useState([])

    // 4.2 Track the project loading status
    const [loading, setLoading] = useState(true)

    // 4.3 Store any project-fetching error
    const [error, setError] = useState('')

    // 4.4 Fetch the user's projects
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

    // 4.5 Fetch projects when the page loads
    useEffect(() => {
        fetchProjects()
    }, [])

    return (
        <div className="projects-page">

            {/* 4.6 Display the page heading */}
            <h1 className="projects-heading">All Projects</h1>

            <p className="projects-description">
                Browse all your projects in one place.
            </p>

            {/* 4.7 Display the loading message */}
            {loading && <p>Loading projects...</p>}

            {/* 4.8 Display any project-fetching error */}
            {error && <p className="dashboard-error">{error}</p>}

            {/* 4.9 Display all projects */}
            {!loading && !error && (
                <div className="project-grid">

                    {projects.length === 0 ? (
                        <div className="dashboard-empty">
                            <h3>No projects yet</h3>
                            <p>
                                Your projects will appear here once they are created.
                            </p>
                        </div>
                    ) : (
                        projects.map((project) => (
                            <div className="project-card" key={project._id}>

                                <h3>{project.name}</h3>

                                {/* 4.9.1 Navigate to the selected project */}
                                <Link
                                    to={`/projects/${project._id}`}
                                    className="project-link"
                                >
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

// 5. Export the All Projects component
export default AllProjects