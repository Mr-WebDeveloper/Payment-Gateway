"use client"

import { OrderServices } from "@/src/services/order.services";
import { Order } from "@/src/types/order"
import Link from "next/link";
import { useEffect, useState } from "react"
import toast from "react-hot-toast";

export default function OrdersPage() {

    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchOrders = async () => {
            try {
                const response = await OrderServices.getMyOrders();

                if (response.status) {
                    setOrders(response.orders);
                }
            } catch (error) {
                console.error(error);
                toast.error("unable to fetch orders");
            } finally {
                setLoading(false);
            }
        }

        fetchOrders();
    }, [])

    if (loading) {
        return <p>Loading orders....</p>
    }

    return (
        <main>
            <div>
                <h1>My Orders</h1>
                <Link href="/products">
                    Products
                </Link>
            </div>
            {orders.length === 0 ? (
                <p> No Orders Found</p>
            ) : (
                <div>
                    {orders.map((order) => (
                        <div key={order._id}>
                            <h2>
                                Order Id: {order._id}
                            </h2>
                            <p>
                                Total Amount: {order.totalAmount}
                            </p>
                            <p>
                                Order Status: {order.status}
                            </p>
                            <p>
                                Payment Status: {order.status}
                            </p>
                            <p>
                                items: {order.items.length}
                            </p>
                            <p>
                                {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : "Date unavailable"}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </main>
    )

}