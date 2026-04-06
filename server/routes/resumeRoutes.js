import express from "express"
import { protect } from "../middlewares/authMiddleware.js";
import { createResume, getUserResumes, getResumeById, updateResume, deleteResume } from "../controllers/resumeController.js";
import { uploadResumeImages } from "../controllers/uploadImages.js";

const resumeRouter = express.Router();

resumeRouter.post("/", protect, createResume);
resumeRouter.get("/", protect, getUserResumes);
resumeRouter.get("/:id", protect, getResumeById);
resumeRouter.put("/:id", protect, updateResume);
resumeRouter.delete("/:id", protect, deleteResume);
resumeRouter.post("/:id/upload-images", protect, uploadResumeImages);

export default resumeRouter;