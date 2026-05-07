import { loginUser, registerUser } from "../services/authService.js";

export const signup = async (req, res) => {
  try {
    const auth = await registerUser(req.body);

    return res.status(201).json({
      success: true,
      message: "Account created successfully.",
      data: auth,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to create account.",
    });
  }
};

export const login = async (req, res) => {
  try {
    const auth = await loginUser(req.body);

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      data: auth,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to log in.",
    });
  }
};
