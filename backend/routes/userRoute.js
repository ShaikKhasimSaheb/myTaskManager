import express from "express";
import {
  getCurrentUser,
  loginUser,
  registerUser,
  updatePassword,
  updateProfile
} from "../controllers/userController.js";

import authMiddleware from "../middleware/auth.js";

const userRouter = express.Router();

// PUBLIC ROUTES
userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);

// PRIVATE ROUTES
userRouter.get("/me", getCurrentUser);
userRouter.put("/profile", updateProfile);
userRouter.put("/password", updatePassword);

export default userRouter;