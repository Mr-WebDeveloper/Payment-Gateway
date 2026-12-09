import { Router } from "express";
import { authenticateUser } from "../middleware/authMiddleware.js";
import * as OrderController from "../Controller/orderController.js"

export const orderRouter = Router();

orderRouter.get("/getOrders", authenticateUser, OrderController.getMyOrders);
orderRouter.get("/:id", authenticateUser, OrderController.getOrdersbyId);
orderRouter.post("/create-order", authenticateUser, OrderController.createOrder);
