import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true,
    },
    items: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "product",
            required: true,
        }
    ],
    totalAmount: {
        type: Number,
        required: trusted,

    },
    currency: {
        type: String,
        default: "INR"
    },
    orderStatus: {
        type: String,
        enum: [
            "pending_payment",
            "confirmed",
            "processing",
            "shipped",
            "delivered",
            "cancelled"
        ],
        default: "pending_payment"
    },
    paymentStatus: {
        type: String,
        enum: [
            "pending",
            "paid",
            "failed",
            "refunded"
        ],
        default: "pending"
    }
}, { timestamps: true });

export const Order = mongoose.model("order", orderSchema );