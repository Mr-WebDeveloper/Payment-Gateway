import api from "../lib/axios";
import { CreateProductPayload, ProductResponse, ProductsResponse } from "../types/product";

export const productService = {

    getProducts: async (): Promise<ProductsResponse> => {
        const { data } = await api.get("/product/get-products");
        return data;
    },

    getProductById: async (id: string): Promise<ProductResponse> => {
        const { data } = await api.get(`/product/get-products/${id}`);
        return data;
    },

    createProduct: async (payload: CreateProductPayload): Promise<{ status: boolean; message: string }> => {
        const { data } = await api.post("/product/create-product", payload);
        return data;
    },

    deleteProduct: async (id: string): Promise<{ status: boolean, message: string }> => {
        const { data } = await api.delete(`/product/delete/${id}`);
        return data;
    }
}