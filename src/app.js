import express from "express";
import authRoutes from "./routes/authRoutes.js";
import mongoose from "mongoose";
import dotenv from "dotenv";
import taskRoutes from "./routes/taskRoutes.js";
import cors from "cors";

dotenv.config();

const app = express();


// ✅ 1. CORS FIRST
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));


// ✅ 2. JSON middleware
app.use(express.json());


// ✅ 3. Routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);


// DB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected ✅"))
    .catch(err => console.log("DB Error:", err));


// Test route
app.get("/", (req, res) => {
    res.send("API Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});