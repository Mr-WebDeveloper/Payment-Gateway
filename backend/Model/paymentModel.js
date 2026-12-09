import mongoose, { mongo } from "mongoose";

const paymentSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    currency: {
        type: String,
        default: "INR"
    },
    status: {
        type: String,
        enum: [
            "created",
            "authorized",
            "captured",
            "failed"
        ],
        default: "created",
    },
    razorpayOrderId: {
        type: String,
        unique: true,
        sparse: true
    },
    razorpayPaymentId: {
        type: String,
        unique: true,
        sparse: true
    },
    requestKey: {
        type: String,
        required: true,
        unique: true
    }
},{ timestamps: true });

export const Payment = mongoose.model("payment", paymentSchema);