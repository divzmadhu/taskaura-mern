// 1. Import the User model
import User from "../models/User.js";

// 2. Import jsonwebtoken
import jwt from "jsonwebtoken";

// 3. Create a controller function to register a user
const registerUser = async (req, res) => {

    try {
        // 3.1 Get registration details from the incoming request
        const { username, email, password } = req.body;

        // 3.2 Check whether all required fields were provided
        if (!username || !email || !password) {
            return res.status(400).json({
                message: "Please provide username, email, and password."
            });
        }

        // 3.3 Create a new user in MongoDB
        const user = await User.create({
            username,
            email,
            password
        });

        // 3.4 Generate a JWT for the registered user
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "2h" }
        );

        // 3.5 Send the response to the client
        res.status(201).json({
            message: "User registered successfully.",
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {

        // 3.6 Handle duplicate username or email
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Username or email already exists."
            });
        }

        console.error(error.message);

        res.status(500).json({
            message: "Registration failed."
        });
    }
};

// 4. Create a controller function to log in a user
const loginUser = async (req, res) => {

    try {
        // 4.1 Get login details from the incoming request
        const { email, password } = req.body;

        // 4.2 Check whether both fields were provided
        if (!email || !password) {
            return res.status(400).json({
                message: "Please provide email and password."
            });
        }

        // 4.3 Find the user by email
        const user = await User.findOne({ email });

        // 4.4 Check whether the user exists and the password is correct
        if (!user || !(await user.isCorrectPassword(password))) {
            return res.status(401).json({
                message: "Incorrect email or password."
            });
        }

        // 4.5 Generate a JWT for the authenticated user
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "2h" }
        );

        // 4.6 Send the response to the client
        res.status(200).json({
            message: "Login successful.",
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {

        // 4.7 Handle unexpected errors
        console.error(error.message);

        res.status(500).json({
            message: "Login failed."
        });
    }

};

// 5. Export both controller functions
export { registerUser, loginUser };