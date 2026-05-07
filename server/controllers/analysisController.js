import Log from "../models/Log.js";
import { generateGeminiInsights } from "../services/geminiInsightService.js";
import { buildBaseAnalysis } from "../utils/analysisHelpers.js";

export const getAnalysis = async (req, res) => {
  try {
    const logs = await Log.find({ user: req.user._id }).sort({ createdAt: -1 });
    const baseAnalysis = buildBaseAnalysis(logs);
    const aiInsights = await generateGeminiInsights(baseAnalysis);

    return res.status(200).json({
      success: true,
      data: {
        ...baseAnalysis,
        aiInsights,
      },
    });
  } catch {
    return res.status(500).json({
      success: false,
      message: "Failed to generate analysis.",
    });
  }
};
