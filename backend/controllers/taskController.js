// 1. Import the Task model
import Task from "../models/Task.js";

// 2. Import the Project model
import Project from "../models/Project.js";

// 3. Import mongoose for validating ObjectId values
import mongoose from "mongoose";

// 4. Create a controller function to create a task
const createTask = async (req, res) => {

    try {
        // 5. Get task details and project ID from the request
        const { title, description, status, projectId } = req.body;

        // 6. Check whether the required fields are provided
        if (!title || !projectId) {
            return res.status(400).json({
                message: "Please provide a task title and project ID."
            });
        }

        // 7. Validate the project ID format
        if (!mongoose.Types.ObjectId.isValid(projectId)) {
            return res.status(400).json({
                message: "Invalid project ID."
            });
        }

        // 8. Check whether the logged-in user owns the project
        const project = await Project.findOne({
            _id: projectId,
            owner: req.user.id
        });

        if (!project) {
            return res.status(404).json({
                message: "Project not found."
            });
        }

        // 8.1 Check whether a task with the same title already exists in this project
        const existingTask = await Task.findOne({
            project: projectId,
            title: title.trim()
        });

        if (existingTask) {
            return res.status(409).json({
                message: "This task title is already used in this project. Please choose a different title."
            });
        }

        // 9. Create a new task
        const task = await Task.create({
            title,
            description,
            status,
            project: projectId
        });

        // 10. Send the created task as the response
        res.status(201).json(task);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }

};

// 11. Create a controller function to retrieve tasks
const getMyTasks = async (req, res) => {
    try {
        // 12. Get the project ID from the request parameters
        const { projectId } = req.params;

        // 13. Validate the project ID format
        if (!mongoose.Types.ObjectId.isValid(projectId)) {
            return res.status(400).json({
                message: "Invalid project ID."
            });
        }

        // 14. Check whether the logged-in user owns the project
        const project = await Project.findOne({
            _id: projectId,
            owner: req.user.id
        });

        if (!project) {
            return res.status(404).json({
                message: "Project not found."
            });
        }

        // 15. Retrieve all tasks belonging to the project
        const tasks = await Task.find({
            project: projectId
        });

        // 16. Send the retrieved tasks as the response
        res.status(200).json(tasks);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }

};

// 17. Create a controller function to update a task
const updateTask = async (req, res) => {

    try {

        // 18. Get the task ID and updated details from the request
        const { id } = req.params;
        const { title, description, status } = req.body;

        // 19. Validate the task ID format
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid task ID."
            });
        }

        // 20. Find the task using its ID
        const task = await Task.findById(id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found."
            });
        }

        // 21. Check whether the logged-in user owns the task's project
        const project = await Project.findOne({
            _id: task.project,
            owner: req.user.id
        });

        if (!project) {
            return res.status(404).json({
                message: "Task not found."
            });
        }

        // 21.1 Check whether another task in this project already has the same title
        if (title !== undefined) {
            const existingTask = await Task.findOne({
                project: task.project,
                title: title.trim(),
                _id: { $ne: id }
            });

            if (existingTask) {
                return res.status(409).json({
                    message: "This task title is already used in this project. Please choose a different title."
                });
            }
        }

        // 22. Update the task details
        task.title = title ?? task.title;
        task.description = description ?? task.description;
        task.status = status ?? task.status;

        // Save the updated task
        await task.save();

        // 23. Send the updated task as the response
        res.status(200).json(task);


    } catch (error) {
        res.status(500).json({ message: error.message });
    }

};

// 24. Create a controller function to delete a task
const deleteTask = async (req, res) => {

    try {

        // 25. Get the task ID from the request parameters
        const { id } = req.params;

        // 26. Validate the task ID format
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid task ID."
            });
        }

        // 27. Find the task using its ID
        const task = await Task.findById(id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found."
            });
        }

        // 28. Check whether the logged-in user owns the task's project
        const project = await Project.findOne({
            _id: task.project,
            owner: req.user.id
        });

        if (!project) {
            return res.status(404).json({
                message: "Task not found."
            });
        }

        // 29. Delete the task from the database
        await Task.findByIdAndDelete(id);

        // 30. Send a success response
        res.status(200).json({
            message: "Task deleted successfully."
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }

};

// 30.1 Create a controller function to retrieve one task
const getTaskById = async (req, res) => {

    try {
        // 30.2 Get the task ID from the request parameters
        const { id } = req.params

        // 30.3 Validate the task ID format
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid task ID."
            })
        }

        // 30.4 Find the task using its ID
        const task = await Task.findById(id)

        if (!task) {
            return res.status(404).json({
                message: "Task not found."
            })
        }

        // 30.5 Check whether the logged-in user owns the task's project
        const project = await Project.findOne({
            _id: task.project,
            owner: req.user.id
        })

        if (!project) {
            return res.status(404).json({
                message: "Task not found."
            })
        }

        // 30.6 Send the retrieved task as the response
        res.status(200).json(task)

    } catch (error) {
        res.status(500).json({ message: error.message })
    }

}

// 31. Export controller functions for use in task routes
export {
    createTask,
    getMyTasks,
    getTaskById,
    updateTask,
    deleteTask
};

