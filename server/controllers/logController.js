import Log from "../models/Log.js";

// CREATE LOG
export const createLog = async (req, res) => {
  try {
    const { action, plannedTime, actualTime, status, reason } = req.body;

    if (!action?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Action is required.",
      });
    }

    const log = await Log.create({
      user: req.user._id,
      action: action.trim(),
      plannedTime: plannedTime || "",
      actualTime: actualTime || "",
      status: status || "pending",
      reason: reason || "",
    });

    res.status(201).json({
      success: true,
      data: log,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET ALL LOGS
export const getLogs = async (req, res) => {
  try {
    const logs = await Log.find({ user: req.user._id }).sort({ createdAt: -1 });

    res.json({
      success: true,
      data: logs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE LOG
export const updateLog = async (req, res) => {
  try {
    const { id } = req.params;
    const { action, plannedTime, status, actualTime, reason } = req.body;

    const updates = {};

    if (typeof action === "string") {
      if (!action.trim()) {
        return res.status(400).json({
          success: false,
          message: "Action is required.",
        });
      }

      updates.action = action.trim();
    }

    if (typeof plannedTime === "string") {
      updates.plannedTime = plannedTime.trim();
    }

    if (typeof status === "string") {
      updates.status = status;
    }

    if (typeof actualTime === "string") {
      updates.actualTime = actualTime.trim();
    }

    if (typeof reason === "string") {
      updates.reason = reason.trim();
    }

    const log = await Log.findOneAndUpdate(
      { _id: id, user: req.user._id },
      updates,
      { returnDocument: "after" }
    );

    if (!log) {
      return res.status(404).json({
        success: false,
        message: "Log not found.",
      });
    }

    res.json({
      success: true,
      data: log,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteLog = async (req, res) => {
  try {
    const { id } = req.params;

    const log = await Log.findOneAndDelete({
      _id: id,
      user: req.user._id,
    });

    if (!log) {
      return res.status(404).json({
        success: false,
        message: "Log not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Log deleted successfully.",
      data: { _id: id },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
