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

    // 4.3.1 Track the demo data creation status
    const [creatingDemo, setCreatingDemo] = useState(false)

    // 4.3.2 Store demo data success or error messages
    const [demoMessage, setDemoMessage] = useState('')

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

    // 4.5 Create sample projects and tasks for demonstration
    const createDemoData = async () => {

        try {
            // 4.5.1 Start the demo data creation process
            setCreatingDemo(true)
            setDemoMessage('')

            // 4.5.2 Define the sample projects and their tasks
            const sampleProjects = [
                {
                    name: 'Website Redesign',
                    description: 'Plan and develop a redesigned company website.',
                    tasks: [
                        { title: 'Design homepage', status: 'Done' },
                        { title: 'Create navigation menu', status: 'Done' },
                        { title: 'Build login page', status: 'In Progress' },
                        { title: 'Develop dashboard', status: 'In Progress' },
                        { title: 'Test responsive layout', status: 'To Do' },
                        { title: 'Review website accessibility', status: 'To Do' },
                    ],
                },
                {
                    name: 'Customer Onboarding Portal',
                    description: 'Develop a portal to improve the customer onboarding experience.',
                    tasks: [
                        { title: 'Create registration form', status: 'Done' },
                        { title: 'Design welcome page', status: 'In Progress' },
                        { title: 'Implement email verification', status: 'In Progress' },
                        { title: 'Build user profile', status: 'To Do' },
                        { title: 'Add onboarding checklist', status: 'To Do' },
                        { title: 'Test registration workflow', status: 'To Do' },
                    ],
                },
            ]

            // 4.5.3 Retrieve the user's existing projects
            const projectResponse = await API.get('/projects')
            const existingProjects = projectResponse.data.projects

            // 4.5.3.1 Check whether sample projects already exist
            const sampleDataExists = sampleProjects.some((sampleProject) =>
                existingProjects.some(
                    (project) => project.name === sampleProject.name
                )
            )

            // 4.5.3.2 Ask for confirmation before loading sample data again
            if (sampleDataExists) {
                const confirmed = window.confirm(
                    'Sample data already exists. Would you like to load it again? Any missing sample projects or tasks will be added. Existing data will not be overwritten or deleted.'
                )

                if (!confirmed) {
                    return
                }
            }

            // 4.5.4 Create missing projects and their tasks
            for (const sampleProject of sampleProjects) {

                // Check whether the sample project already exists
                let project = existingProjects.find(
                    (item) => item.name === sampleProject.name
                )

                // Create the project if it does not exist
                if (!project) {
                    const response = await API.post('/projects', {
                        name: sampleProject.name,
                        description: sampleProject.description,
                    })

                    project = response.data.project
                }

                // Retrieve tasks already belonging to this project
                const taskResponse = await API.get(`/tasks/${project._id}`)
                const existingTasks = taskResponse.data

                // Store existing task titles to prevent duplicates
                const existingTaskTitles = existingTasks.map(
                    (task) => task.title
                )

                // Create only the tasks that are missing
                for (const sampleTask of sampleProject.tasks) {

                    if (!existingTaskTitles.includes(sampleTask.title)) {
                        await API.post('/tasks', {
                            title: sampleTask.title,
                            description: `Sample task: ${sampleTask.title}`,
                            status: sampleTask.status,
                            projectId: project._id,
                        })
                    }
                }
            }

            // 4.5.5 Refresh the project list
            const updatedResponse = await API.get('/projects')
            setProjects(updatedResponse.data.projects)

            // 4.5.6 Display a success message
            setDemoMessage('Sample projects and tasks are ready!')

        } catch (error) {

            // 4.5.7 Display an error message if creation fails
            setDemoMessage(
                error.response?.data?.message || 'Failed to create sample data.'
            )

        } finally {

            // 4.5.8 Stop the creation process
            setCreatingDemo(false)
        }
    }

    // 4.6 Fetch projects when the Dashboard first loads
    useEffect(() => {
        fetchProjects()
    }, [])

    // 4.6.1 Get the three most recently updated projects
    const recentProjects = [...projects]
        .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
        .slice(0, 3)


    return (
        <div className="dashboard-page">

            {/* 4.7 Dashboard welcome section */}
            <section className="dashboard-welcome">
                <h1>Welcome to TaskAura!</h1>
                <p>Organize your work, manage your projects, and make progress every day.</p>
            </section>

            {/* 4.8 Optional sample data section */}
            <section className="demo-data-section">
                <h2>Explore TaskAura</h2>
                <p>
                    Want to see TaskAura with example projects and tasks?
                    Load sample data to explore the features.
                </p>

                <button
                    className="demo-data-button"
                    onClick={createDemoData}
                    disabled={creatingDemo}
                >
                    {creatingDemo ? 'Creating Sample Data...' : 'Load Sample Data'}
                </button>

                {/* 4.8.1 Display demo data success or error message */}
                {demoMessage && (
                    <p className="dashboard-message">{demoMessage}</p>
                )}
            </section>

            {/* 4.9 Display project loading status */}
            {loading && <p className="dashboard-message">Loading projects...</p>}

            {/* 4.10 Display project fetching errors */}
            {error && <p className="dashboard-error">{error}</p>}

            {/* 4.11 Display the user's projects */}
            {!loading && !error && (
                <section className="dashboard-projects">

                    <div className="dashboard-section-header">
                        <h2>Recent Projects</h2>
                        <Link to="/all-projects" className="project-link">
                            View All Projects
                        </Link>
                    </div>

                    {projects.length === 0 ? (
                        <div className="dashboard-empty">
                            <h3>No projects yet</h3>
                            <p>Create your first project and start organizing your work!</p>
                        </div>
                    ) : (
                        <div className="project-grid">
                            {recentProjects.map((project) => (
                                <div className="project-card" key={project._id}>
                                    <h3>{project.name}</h3>                                 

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
