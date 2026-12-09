import { Router } from "express";
import { userRouter } from "./Routes/userRouter.js";
import { paymentRouter } from "./Routes/paymentRoutes.js";

export const router = Router();

router.use('/user', userRouter);
router.use('/payment', paymentRouter);