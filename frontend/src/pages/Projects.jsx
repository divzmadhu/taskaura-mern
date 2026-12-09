// 1. Import React hooks
import { useEffect, useRef, useState } from 'react'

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

    // 4.3.5 Track the project currently being edited
    const [editingProjectId, setEditingProjectId] = useState(null)

    // 4.3.6 Store project update success and error messages
    const [updateMessage, setUpdateMessage] = useState('')
    const [updateError, setUpdateError] = useState('')

    // 4.3.8 Track project deletion feedback
    const [deleteMessage, setDeleteMessage] = useState('')
    const [deleteError, setDeleteError] = useState('')

    // 4.3.7 Reference the project form and name input
    const projectFormRef = useRef(null)
    const projectNameInputRef = useRef(null)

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

    // 4.4 Handle selecting a project for editing
    const handleEditProject = (project) => {
        // 4.4.1 Store the selected project ID
        setEditingProjectId(project._id)

        // 4.4.2 Load the existing project details into the form
        setProjectForm({
            name: project.name,
            description: project.description || ''
        })

        // 4.4.3 Open the form and clear previous messages
        setShowCreateForm(true)
        setCreateError('')
        setUpdateMessage('')
        setUpdateError('')

        // 4.4.4 Scroll to the form and focus the project name
        setTimeout(() => {
            projectFormRef.current?.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            })

            projectNameInputRef.current?.focus()
        }, 100)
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

    // 4.4.7 Handle updating an existing project
    const handleUpdateProject = async (event) => {
        event.preventDefault()

        setCreatingProject(true)
        setUpdateError('')
        setUpdateMessage('')

        try {
            // 4.4.7.1 Send updated project details to the backend
            await API.put(`/projects/${editingProjectId}`, projectForm)

            // 4.4.7.2 Reset the form
            setProjectForm({
                name: '',
                description: ''
            })

            // 4.4.7.3 Exit editing mode
            setEditingProjectId(null)
            setShowCreateForm(false)

            // 4.4.7.4 Display the success message
            setUpdateMessage('Project updated successfully!')

            // 4.4.7.5 Refresh the project list
            await fetchProjects()

        } catch (error) {
            // 4.4.7.6 Display any update error
            setUpdateError(
                error.response?.data?.message || 'Failed to update project.'
            )
        } finally {
            setCreatingProject(false)
        }
    }

    // 4.4.8 Cancel project editing
    const handleCancelEdit = () => {
        // 4.4.8.1 Clear the selected project
        setEditingProjectId(null)

        // 4.4.8.2 Reset the form
        setProjectForm({
            name: '',
            description: ''
        })

        // 4.4.8.3 Close the form
        setShowCreateForm(false)

        // 4.4.8.4 Clear messages
        setCreateError('')
        setUpdateError('')
        setUpdateMessage('')
    }

    // 4.4.9 Delete a project and its associated tasks
    const handleDeleteProject = async (projectId) => {

        // Ask for confirmation before deleting
        const confirmed = window.confirm(
            'Are you sure you want to delete this project and all its tasks?'
        )

        if (!confirmed) return

        setDeleteMessage('')
        setDeleteError('')

        try {
            // Send the delete request to the backend
            await API.delete(`/projects/${projectId}`)

            // Display success feedback
            setDeleteMessage('Project and its tasks deleted successfully!')

            // Refresh the project list
            await fetchProjects()

        } catch (error) {
            setDeleteError(
                error.response?.data?.message || 'Failed to delete project.'
            )
        }
    }

    // 4.5 Fetch projects when the page loads
    useEffect(() => {
        fetchProjects()
    }, [])

    return (
        <div className="projects-page">

            {/* 4.6 Display the page heading */}
            <h1 className="projects-heading">Manage Projects</h1>

            <p className="projects-description">
                View and manage all your projects in one place.
            </p>

            {/* 4.6.1 Display the project creation button */}
            <button
                type="button"
                className="create-project-button"
                onClick={() => {
                    if (editingProjectId) {
                        handleCancelEdit()
                        return
                    }

                    setShowCreateForm(!showCreateForm)
                    setCreateError('')
                }}
            >
                {showCreateForm
                    ? (editingProjectId ? 'Cancel Edit' : 'Cancel')
                    : '+ Create New Project'}
            </button>

            {/* 4.6.2 Display the project creation form when requested */}
            {showCreateForm && (
                <form

                    ref={projectFormRef}
                    className={`project-create-form ${editingProjectId ? 'editing-mode' : ''}`}
                    onSubmit={editingProjectId ? handleUpdateProject : handleCreateProject}
                >
                    <h2>
                        {editingProjectId ? 'Edit Project' : 'Create New Project'}
                    </h2>
                    {/* 4.6.2.1 Enter the project name */}
                    <div className="form-group">
                        <label htmlFor="project-name">Project Name</label>
                        <input
                            type="text"
                            ref={projectNameInputRef}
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
                        {creatingProject
                            ? (editingProjectId ? 'Updating...' : 'Creating...')
                            : (editingProjectId ? 'Update Project' : 'Create Project')}
                    </button>

                    {/* Display the Cancel Edit button only while editing */}
                    {editingProjectId && (
                        <button
                            type="button"
                            onClick={handleCancelEdit}
                            disabled={creatingProject}
                            className="task-cancel-button"
                        >
                            Cancel Edit
                        </button>
                    )}

                    {/* 4.6.2.4 Display any project creation error */}
                    {createError && <p>{createError}</p>}
                </form>
            )}

            {/* 4.6.3 Display project update feedback */}
            {updateMessage && (
                <p className="success-message">{updateMessage}</p>
            )}

            {updateError && (
                <p className="dashboard-error">{updateError}</p>
            )}

            {/* 4.6.4 Display project deletion feedback */}
            {deleteMessage && (
                <p className="success-message">{deleteMessage}</p>
            )}

            {deleteError && (
                <p className="dashboard-error">{deleteError}</p>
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

                                {/* 4.9.1 Display project action buttons */}
                                <div className="project-card-actions">

                                    {/* 4.9.2 Edit the selected project */}
                                    <button
                                        type="button"
                                        className="edit-project-button"
                                        onClick={() => handleEditProject(project)}
                                    >
                                        Edit Project
                                    </button>

                                    {/* 4.9.3 View the selected project */}
                                    <Link to={`/projects/${project._id}`} className="project-link">
                                        View Project
                                    </Link>

                                    {/* 4.9.4 Delete the selected project */}
                                    <button
                                        type="button"
                                        className="delete-project-button"
                                        onClick={() => handleDeleteProject(project._id)}
                                    >
                                        Delete Project
                                    </button>

                                </div>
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