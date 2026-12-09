// 1. Import express Router
import { Router } from "express";

// 2. Import Task controller functions
import {
    createTask,
    getMyTasks,
    getTaskById,
    updateTask,
    deleteTask
} from "../controllers/taskController.js";

// 3. Import authentication middleware
import authMiddleware from "../middleware/authMiddleware.js";

// 4. Create a router instance
const router = Router();

// 5. Define protected Task routes

// Create a new task
router.post("/", authMiddleware, createTask);

// Retrieve all tasks belonging to a project
router.get("/:projectId", authMiddleware, getMyTasks);

// Retrieve one task by its ID
router.get("/single/:id", authMiddleware, getTaskById);

// Update an existing task
router.put("/:id", authMiddleware, updateTask);

// Delete an existing task
router.delete("/:id", authMiddleware, deleteTask);

// 6. Export the router
export default router;