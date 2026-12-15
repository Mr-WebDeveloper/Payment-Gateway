import { Router } from "express";
import * as ProductController from '../Controller/productController.js'
import { authenticateUser } from "../middleware/authMiddleware.js";

export const productRouter = Router();

productRouter.get("/get-products", authenticateUser, ProductController.getProducts);
productRouter.get("/get-products/:id", authenticateUser, ProductController.getProductById);
productRouter.post("/create-product", authenticateUser, ProductController.createProduct);
productRouter.delete("/delete/:id", authenticateUser, ProductController.deleteProduct);

