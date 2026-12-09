import { Router } from "express";
import * as ProductController from '../Controller/productController.js'
import { authenticateUser } from "../middleware/authMiddleware.js";

export const productRouter = Router();

productRouter.get("/get-porducts", authenticateUser, ProductController.getProducts);
productRouter.get("/get-porducts/:id", authenticateUser, ProductController.getProductById);
productRouter.post("/create-porduct", authenticateUser, ProductController.createProduct);
productRouter.delete("/delete/:id", authenticateUser, ProductController.deleteProduct);

