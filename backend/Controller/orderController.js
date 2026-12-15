import { Order } from "../Model/orderModel.js";

export const createOrder = async (req, res) => {
    try {

    } catch (error) {
        console.log("Error on createOrder:", error);
        return res.status(500).json({ status: false, message: "Internal server error " });
    }
}

export const getMyOrders = async (req, res) => {
    try {

        const userId = req.user.id;

        const orders = await Order.find({ userId }).sort({ createdAt: -1 });

        return res.status(200).json({ status: true, message: "orders list", count: orders.length, orders })

    } catch (error) {
        console.log("Error on getMyOrders: ", error);
        return res.status(500).json({ status: false, message: "Internal server error" });
    }
};

export const getOrdersbyId = async (req, res) => {
    try {
        const userId = req.user.id;

        const orderId = req.params.id;

        const order = await Order.findById({ _id: orderId, userId  });

        if(!order){
            return res.staus(400).json({status:false, message: "Order Not found"});
        }

        return res.status(200).json({status:true, order });

    } catch (error) {
        console.log("Error on getOrdersbyId: ", error);
        return res.status(500).json({ stauts: false, message: "Internal server error " });
    }
}