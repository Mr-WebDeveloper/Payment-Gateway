import api from "../lib/axios";
import { OrderResponse, OrdersResponse } from "../types/order";

export const OrderServices = {
    getMyOrders: async () :Promise<OrdersResponse> => {
        const {data} = await api.get<OrdersResponse>("/orders/getOrders");
        return data;
    },

    getOrderById: async (id:string): Promise<OrderResponse> => {
        const {data} = await api.get<OrderResponse>(`/orders/${id}`);
        return data;
    }
}