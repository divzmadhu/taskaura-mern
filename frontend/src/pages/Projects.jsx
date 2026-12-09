// 1. Import React hooks
import { useEffect, useState } from 'react'

// 2. Import React Router Link
import { Link } from 'react-router-dom'

// 3. Import the reusable API instance
import API from '../services/api'

// 4. Create the Projects page component
function Projects() {

    // 4.1 Store the user's projects
    const [projects, setProjects] = useState([])

    // 4.2 Track the project loading status
    const [loading, setLoading] = useState(true)

    // 4.3 Store any project-fetching error
    const [error, setError] = useState('')

    // 4.3.1 Track whether the project creation form is visible
    const [showCreateForm, setShowCreateForm] = useState(false)

    // 4.3.2 Store the new project form data
    const [projectForm, setProjectForm] = useState({
        name: '',
        description: ''
    })

    // 4.3.3 Track project creation status
    const [creatingProject, setCreatingProject] = useState(false)

    // 4.3.4 Store any project creation error
    const [createError, setCreateError] = useState('')

    // 4.4 Fetch the user's projects
    const fetchProjects = async () => {
        try {
            // 4.4.1 Retrieve the user's projects from the backend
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

    // 4.4.5 Handle changes to the project form
    const handleProjectChange = (event) => {
        const { name, value } = event.target

        setProjectForm({
            ...projectForm,
            [name]: value
        })
    }

    // 4.4.6 Create a new project
    const handleCreateProject = async (event) => {
        event.preventDefault()

        setCreatingProject(true)
        setCreateError('')

        try {
            // 4.4.6.1 Send the new project to the backend
            await API.post('/projects', projectForm)

            // 4.4.6.2 Reset the project form
            setProjectForm({
                name: '',
                description: ''
            })

            // 4.4.6.3 Close the creation form
            setShowCreateForm(false)

            // 4.4.6.4 Refresh the project list
            await fetchProjects()
        } catch (error) {
            setCreateError(
                error.response?.data?.message || 'Failed to create project.'
            )
        } finally {
            setCreatingProject(false)
        }
    }

    // 4.5 Fetch projects when the page loads
    useEffect(() => {
        fetchProjects()
    }, [])

    return (
        <div className="projects-page">

            {/* 4.6 Display the page heading */}
            <h1 className="projects-heading">My Projects</h1>

            <p className="projects-description">
                View and manage all your projects in one place.
            </p>

            {/* 4.6.1 Display the project creation button */}
            <button
                type="button"
                className="create-project-button"
                onClick={() => {
                    setShowCreateForm(!showCreateForm)
                    setCreateError('')
                }}
            >
                {showCreateForm ? 'Cancel' : '+ Create New Project'}
            </button>

            {/* 4.6.2 Display the project creation form when requested */}
            {showCreateForm && (
                <form
                    className="project-create-form"
                    onSubmit={handleCreateProject}
                >
                    {/* 4.6.2.1 Enter the project name */}
                    <div className="form-group">
                        <label htmlFor="project-name">Project Name</label>
                        <input
                            type="text"
                            id="project-name"
                            name="name"
                            value={projectForm.name}
                            onChange={handleProjectChange}
                            required
                        />
                    </div>

                    {/* 4.6.2.2 Enter the project description */}
                    <div className="form-group">
                        <label htmlFor="project-description">
                            Project Description
                        </label>
                        <textarea
                            id="project-description"
                            name="description"
                            value={projectForm.description}
                            onChange={handleProjectChange}
                        />
                    </div>

                    {/* 4.6.2.3 Submit the new project */}
                    <button
                        type="submit"
                        disabled={creatingProject}
                    >
                        {creatingProject ? 'Creating...' : 'Create Project'}
                    </button>

                    {/* 4.6.2.4 Display any project creation error */}
                    {createError && <p>{createError}</p>}
                </form>
            )}

            {/* 4.7 Display the loading message */}
            {loading && <p>Loading projects...</p>}

            {/* 4.8 Display any project-fetching error */}
            {error && <p className="dashboard-error">{error}</p>}

            {/* 4.9 Display the user's projects */}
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
                                <p>{project.description}</p>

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

// 5. Export the Projects component
export default Projects