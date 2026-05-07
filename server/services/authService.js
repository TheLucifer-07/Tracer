import User from "../models/User.js";
import { buildAuthResponse } from "../utils/authResponse.js";
import { validateLoginInput, validateSignupInput } from "../utils/authValidation.js";

const createServiceError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

export const registerUser = async (payload) => {
  const { name, email, password } = validateSignupInput(payload);

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw createServiceError("An account with this email already exists.", 409);
  }

  const user = await User.create({
    name,
    email,
    password,
  });

  return buildAuthResponse(user);
};

export const loginUser = async (payload) => {
  const { email, password } = validateLoginInput(payload);

  const user = await User.findOne({ email });

  if (!user || !(await user.matchPassword(password))) {
    throw createServiceError("Invalid email or password.", 401);
  }

  return buildAuthResponse(user);
};
