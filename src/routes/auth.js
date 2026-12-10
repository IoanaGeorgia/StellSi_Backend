import express from "express";
import {
    login,
    logout,
    register,
    getCurrentUser,
} from "../controllers/authController.js";

const authRouter = express.Router();

authRouter.post("/login", login);
authRouter.get("/logout", logout);
authRouter.post("/register", register);
authRouter.get("/me", getCurrentUser);

export default authRouter;