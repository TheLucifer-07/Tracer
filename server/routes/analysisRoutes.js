import express from "express";
import { getAnalysis } from "../controllers/analysisController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getAnalysis);

export default router;
