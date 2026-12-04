// 1. Import Router from Express
import { Router } from "express";

// 2. Import authentication controller functions
import { registerUser, loginUser } from "../controllers/authController.js";

// 3. Create a router instance
const router = Router();

// 4. Define the registration route
router.post("/register", registerUser);

// 5. Define the login route
router.post("/login", loginUser);

// 6. Export the router
export default router;