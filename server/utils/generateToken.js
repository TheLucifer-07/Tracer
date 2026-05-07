import jwt from "jsonwebtoken";

const generateToken = (userId) =>
  jwt.sign({ userId }, process.env.JWT_SECRET || "tracer-dev-secret", {
    expiresIn: "7d",
  });

export default generateToken;
