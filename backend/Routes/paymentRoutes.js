import { Router } from "express";
import * as PaymentController from '../Controller/paymentController.js'
import { authenticateUser } from "../middleware/authMiddleware.js";

export const paymentRouter = Router();

paymentRouter.post("/create-payment", authenticateUser, PaymentController.createPayment);
paymentRouter.post("/verify-payment", authenticateUser, PaymentController.verifyPayment);
paymentRouter.post("/razorpayWebHook", authenticateUser, PaymentController.razorpayWebHook);
