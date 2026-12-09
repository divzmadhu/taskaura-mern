// 1. Import the Project model
import Project from "../models/Project.js";

// 1.1 Import the Task model
import Task from "../models/Task.js";

// 2. Create a controller function to create a project
const createProject = async (req, res) => {

    try {
        // 2.1 Get project details from the incoming request
        const { name, description } = req.body;

        // 2.2 Check whether the project name was provided
        if (!name) {
            return res.status(400).json({
                message: "Please provide a project name."
            });
        }

        // 2.3 Create a project and assign it to the logged-in user
        const project = await Project.create({
            name,
            description,
            owner: req.user.id
        });

        // 2.4 Send the response to the client
        res.status(201).json({
            message: "Project created successfully.",
            project
        });

    } catch (error) {

        // 2.5 Handle unexpected errors
        console.error(error.message);

        res.status(500).json({
            message: "Project creation failed."
        });
    }
};

// 3. Create a controller function to get projects belonging to the logged-in user
const getMyProjects = async (req, res) => {

    try {
        // 3.1 Find projects belonging to the authenticated user
        const projects = await Project.find({
            owner: req.user.id
        });

        // 3.2 Send the projects to the client
        res.status(200).json({
            message: "Projects retrieved successfully.",
            projects
        });

    } catch (error) {

        // 3.3 Handle unexpected errors
        console.error(error.message);

        res.status(500).json({
            message: "Failed to retrieve projects."
        });
    }
};

// 4. Create a controller function to update a project
const updateProject = async (req, res) => {

    try {
        // 4.1 Get the project ID from the URL parameter
        const { id } = req.params;

        // 4.2 Get the updated project details from the request body
        const { name, description } = req.body;

        // 4.3 Find and update a project belonging to the logged-in user
        const project = await Project.findOneAndUpdate(
            { _id: id, owner: req.user.id },
            { name, description },
           { returnDocument: "after", runValidators: true }
        );

        // 4.4 Check whether the project exists and belongs to the user
        if (!project) {
            return res.status(404).json({
                message: "Project not found."
            });
        }

        // 4.5 Send the updated project to the client
        res.status(200).json({
            message: "Project updated successfully.",
            project
        });

    } catch (error) {

        // 4.6 Handle unexpected errors
        console.error(error.message);

        res.status(500).json({
            message: "Project update failed."
        });
    }
};

// 5. Create a controller function to delete a project
const deleteProject = async (req, res) => {

    try {
        // 5.1 Get the project ID from the URL parameter
        const { id } = req.params;

        // 5.2 Find a project belonging to the logged-in user
        const project = await Project.findOne({
            _id: id,
            owner: req.user.id
        });

        // 5.3 Check whether the project exists and belongs to the logged-in user
        if (!project) {
            return res.status(404).json({
                message: "Project not found."
            });
        }

        // 5.4 Delete all tasks associated with this project
        await Task.deleteMany({ project: id });

        // 5.5 Delete the project
        await project.deleteOne();

        // 5.6 Send the response to the client
        res.status(200).json({
            message: "Project and its tasks deleted successfully."
        });

    } catch (error) {

        // 5.7 Handle unexpected errors
        console.error(error.message);

        res.status(500).json({
            message: "Project deletion failed."
        });
    }
};

// 6. Export all Project controller functions
export {
    createProject,
    getMyProjects,
    updateProject,
    deleteProject
};