import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import userRouter from "./routes/userRoutes.js";
import path from "path";
import { fileURLToPath } from "url";
import resumeRoutes from "./routes/resumeRoutes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

connectDB();

const PORT = 4000;

const app = express();

app.use(cors());
app.use(express.json());

//routes
app.use("/api/auth", userRouter);
app.use("/api/resume", resumeRoutes);

app.use("/uploads", express.static(path.join(__dirname, "uploads"), {
    setHeaders: (res, _path, stat) => {
        res.set("Access-Control-Allow-Origin", "http://localhost:5173");
    }
}));

app.get("/", (req, res) => {
    res.send("Server is running");
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
}); 