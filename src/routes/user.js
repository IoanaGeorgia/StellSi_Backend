import express from "express";
import {
    getUserHistory,
    deleteUserAccount,
    editUserAccount,
} from "../controllers/userController.js";

const userRouter = express.Router();

userRouter.get("/history", getUserHistory);
userRouter.get("/delete", deleteUserAccount);
userRouter.post("/edit", editUserAccount);

export default userRouter;