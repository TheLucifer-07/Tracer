import { sanitizeUser } from "../utils/authResponse.js";

export const getProfile = async (req, res) => {
  return res.status(200).json({
    success: true,
    data: sanitizeUser(req.user),
  });
};
