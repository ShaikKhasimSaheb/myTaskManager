import jwt from "jsonwebtoken";
import User from "../models/usermodel.js"; // match exact filename

const JWT_SECRET = process.env.JWT_SECRET || "mySuperSecretKey123";

export default async function authMiddleware(req, res, next) {
  // GRAB THE BEARER TOKEN FROM AUTHORIZATION HEADER
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ success: false, message: "Not authorized, token missing" });
  }

  const token = authHeader.split(" ")[1];

  // VERIFY And Attach user Object
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(payload.id).select("-password"); // ✅ use imported User

    if (!user) {
      return res.status(401).json({ success: false, message: "User not found" });
    }

    req.user = user;
    next();
  } catch (err) {
    console.log("JWT verification failed", err);
    return res
      .status(401)
      .json({ success: false, message: "Token invalid or expired" });
  }
}