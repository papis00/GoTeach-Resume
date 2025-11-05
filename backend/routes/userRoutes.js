import express from "express";
import { registerUser, LoginUser, getUserProfile } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const userRouter = express.Router();

userRouter.post('/register', registerUser);
userRouter.post('/login', LoginUser);

// protected routes as token will be required
userRouter.get('/profile', protect, getUserProfile)

export default userRouter;