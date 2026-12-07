// 1.1 Load environment variables from the .env file into process.env
import 'dotenv/config';
// 1.2 Import Express to create the web server and handle HTTP routes
import express from 'express';

// 1.3 Import MongoDB connection function
import connectDB from './config/db.js';

// 1.5 Import authentication routes
import authRoutes from "./routes/authRoutes.js";

// 1.6 Import Project routes
import projectRoutes from "./routes/projectRoutes.js";

// 1.7 Import Task routes
import taskRoutes from "./routes/taskRoutes.js";

// 1.4 Import CORS to allow frontend-backend communication
import cors from 'cors';



// 2.1 Create the Express application instance
const app = express();


// 2.2 Get the port number from environment variables
const port = process.env.PORT;


// 2.3 Middleware to parse incoming JSON request bodies and make the data available in req.body
app.use(express.json());

// 2.4 Enable CORS
app.use(cors());

// 2.5 Mount authentication routes
app.use("/api/auth", authRoutes);

// 2.6 Mount protected Project routes
app.use("/api/projects", projectRoutes);

// 2.7 Mount protected Task routes
app.use("/api/tasks", taskRoutes);

// 3. Define the server startup function
const startServer = async () => {
  try {
    //3.1 Connect to MongoDB before starting the server
    await connectDB();

    //3.2 Start listening for incoming HTTP requests
    app.listen(port, () => {
      console.log(`Server is running on http://localhost:${port}`);
    });
    
  } catch (error) {

    // 3.3 Handle errors if the database connection fails
    console.error("Unable to start the server", error.message);
    process.exit(1);
  }
};

// 4. Define a basic GET route to check whether the server is running
app.get("/", (req, res) => {
  res.send("TaskAura API is running.");
  console.log("TaskAura API health check successful.");
});

// 5. Start the application
startServer();