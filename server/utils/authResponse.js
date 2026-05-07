import generateToken from "./generateToken.js";

export const sanitizeUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

export const buildAuthResponse = (user) => ({
  user: sanitizeUser(user),
  token: generateToken(user._id),
});
