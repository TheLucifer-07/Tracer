import mongoose from "mongoose";

const logSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  action: {
    type: String,
    required: true,
    trim: true,
  },
  plannedTime: String,
  actualTime: String,

  status: {
    type: String,
    enum: ["pending", "completed", "failed"],
    default: "pending",
  },

  reason: String,
}, {
  timestamps: true,
});

const Log = mongoose.model("Log", logSchema);

export default Log;
