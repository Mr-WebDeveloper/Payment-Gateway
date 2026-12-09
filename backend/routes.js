import { Router } from "express";
import { userRouter } from "./Routes/userRouter.js";
import { paymentRouter } from "./Routes/paymentRoutes.js";
import { productRouter } from "./Routes/productRoutes.js";

export const router = Router();

router.use('/user', userRouter);
router.use('/payment', paymentRouter);
router.use('/product', productRouter);