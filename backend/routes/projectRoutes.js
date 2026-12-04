// 1. Import express Router
import { Router } from "express";

// 2. Import Project controller functions
import {
    createProject,
    getMyProjects,
    updateProject,
    deleteProject
} from "../controllers/projectController.js";

// 3. Import authentication middleware
import authMiddleware from "../middleware/authMiddleware.js";

// 4. Create a router instance
const router = Router();

// 5. Define protected Project routes

// 5.1 Create a new project
router.post("/", authMiddleware, createProject);

// 5.2 Get all projects belonging to the logged-in user
router.get("/", authMiddleware, getMyProjects);

// 5.3 Update a project by ID
router.put("/:id", authMiddleware, updateProject);

// 5.4 Delete a project by ID
router.delete("/:id", authMiddleware, deleteProject);

// 6. Export the router
export default router;