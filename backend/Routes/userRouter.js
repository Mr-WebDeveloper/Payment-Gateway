import { Router } from "express";
import * as UserController from "../Controller/userController.js";

export const userRouter = Router();

userRouter.post('/user-login', UserController.userLogin);
userRouter.post('/user-register', UserController.userRegister);