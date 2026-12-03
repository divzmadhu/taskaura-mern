// 1. Import Mongoose
import mongoose from "mongoose";

// 2. Create an asynchronous function to connect to MongoDB
const connectDB = async () => {
    try {
        // 2.1 Retrieve MongoDB connection string
        const uri = process.env.MONGO_URI;

        // 2.2 Check whether the connection string exists
        if (!uri) {
            throw new Error("MONGO_URI is not defined in environment variables.");
        }

        // 2.3 Attempt to connect to MongoDB
        await mongoose.connect(uri);

        // 2.4 Display success message
        console.log("MongoDB connected successfully!");

    } catch (error) {
        // 2.5 Handle connection errors
        console.error("MongoDB connection failed:", error.message);
        throw error;
    }
};

// 3. Export the connection function
export default connectDB;