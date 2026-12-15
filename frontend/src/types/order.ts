export interface OrderItem{
    productId:string;
    quantity: number;
    price: number;
}

export interface Order {
    _id: string;
    userId: string;
    items: OrderItem[];
    totalAmount: number;
    status: string;
    paymentStatus?: string;
    createdAt?: string;
}

export interface OrdersResponse {
    status: boolean;
    message: string;
    count: number;
    orders: Order[];
}

export interface OrderResponse {
    status: boolean;
    order: Order;
}