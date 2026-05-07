import express from "express";
import {
  createLog,
  deleteLog,
  getLogs,
  updateLog,
} from "../controllers/logController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createLog);
router.get("/", protect, getLogs);
router.patch("/:id", protect, updateLog);
router.delete("/:id", protect, deleteLog);

export default router;
