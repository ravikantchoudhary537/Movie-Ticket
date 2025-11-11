import { login, signup } from "../controller/user.js";
import express from "express";
const userRouter= express.Router();


userRouter.post('/signup',signup);
userRouter.post('/login',login);

export default userRouter;