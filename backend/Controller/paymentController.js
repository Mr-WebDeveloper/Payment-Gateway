import crypto from 'crypto';
import { Payment } from '../Model/paymentModel.js';
import { razorpay } from '../razorpay.js';
import { Key } from '../config.js';


export const createPayment = async (req, res) => {
    try {

        const requestKey = req.get("Idempotency-Key");

        if (!requestKey) {
            return res.status(400).json({ status: false, message: "Idempotency Key required" });
        }

        const userId = req.user.id;

        const existingPayment = await Payment.findOne({ requestKey });

        if (existingPayment) {

            if (existingPayment?.razorpayOrderId) {
                return res.status(200).json({
                    status: true,
                    message: "Payment order already created ",
                    key: Key.RAZORPAY_KEY_ID,
                    orderId: existingPayment.razorpayOrderId,
                    amount: existingPayment.amount,
                    currency: existingPayment.currency
                });
            }

            return res.status(200).json({ status: true, message: "Payment order is being processed. Please retry shortly." });
        }

        const amount = 50000;

        const payment = await Payment.create({
            userId,
            amount,
            currency: "INR",
            requestKey
        });

        const razorpayOrder = await razorpay.orders.create({
            amount,
            currency: "INR",
            receipt: payment?._id?.toString()
        });

        payment.razorpayOrderId = razorpayOrder.id;

        await payment.save();

        return res.status(200).json({
            status: true,
            message: "Payment order created successfully",
            key: Key.RAZORPAY_KEY_ID,
            orderId: razorpayOrder.id,
            amount: razorpayOrder.amount,
            currency: razorpayOrder.currency
        });


    } catch (error) {
        console.log("Error on createPayment: ", error);
        return res.status(500).json({ status: true, message: "Internal server error " });
    }
}

export const verifyPayment = async (req, res) => {
    try {

        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

        if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
            return res.status(400).json({
                status: false,
                message: "Payment Details required"
            });
        }

        const userId = req.user.id;

        const payment = await Payment.findOne({
            razorpayOrderId: razorpay_order_id,
            userId: userId
        });

        if (!payment) {
            return res.status(400).json({ status: false, message: "Payment Details not found " });
        }

        const generatedSignature = crypto.createHmac("sha256", Key.RAZORPAY_KEY_SECRET).update(`${razorpay_order_id}|${razorpay_payment_id}`).digest("hex");

        const expected = Buffer.from(generatedSignature, "hex");
        const received = Buffer.from(razorpay_signature, "hex");

        if (expected.length !== received.length || !crypto.timingSafeEqual(expected, received)) {
            return res.status(400).json({ status: false, message: "Invalid payment signature " });
        }

        const razorpayPayment = await razorpay.payments.fetch(razorpay_payment_id);

        if (
            razorpayPayment.order_id !== payment.razorpayOrderId ||
            razorpayPayment.amount !== payment.amount ||
            razorpayPayment.currency !== payment.currency
        ) {
            return res.status(400).json({ status: false, message: "Payment details do not match " });
        }

        if (razorpayPayment.status == "captured") {
            payment.status = "captured";
            payment.razorpayPaymentId = razorpay_payment_id;
            await payment.save();

            return res.status(200).json({ status: true, message: "Payment Successfull" });
        }

        if (razorpayPayment.status == "authorized") {
            payment.status = "authorized",
                payment.razorpayPaymentId = razorpay_payment_id;
            await payment.save();

            return res.status(200).json({ status: true, message: "Payment Details authorised waiting for capture " });
        }

        return res.status(400).json({ status: false, message: "Payment not captured " })

    } catch (error) {
        console.log("Error on verifyPayment: ", error);

        return res.status(500).json({
            status: false,
            message: "Internal server error"
        });
    }
}

export const razorpayWebHook = async (req, res) => {
    try {

        const signature = req.get("X-Razorpay-Signature");

        if (!signature || !Buffer.isBuffer(req.body)) {
            return res.status(400).json({ status: false, message: "Invalid webhook request " })
        }

        const generatedSignature = crypto.createHmac("sha256", Key.RAZORPAY_WEBHOOK_SECRET).update(req.body).digest();
        const receivedSignatire = Buffer.from(signature, "hex");

        if (generatedSignature.length !== receivedSignatire.length || !crypto.timingSafeEqual(generatedSignature, receivedSignatire)) {
            return res.status(400).json({ status: false, message: "Invalid Signature" });
        }

        const event = JSON.parse(req.body.toString("utf-8"));
        const paymentEntity = event.payload?.payment?.entity;

        if (event.event == "payment.captured" && paymentEntity) {
            await Payment.findOneAndUpdate(
                {
                    razorpayOrderId: paymentEntity.order_id,
                    amount: paymentEntity.amount,
                    currency: paymentEntity.currency
                },
                {
                    $set: {
                        status: "captured",
                        razorpayPaymentId: paymentEntity.id
                    }
                }
            );

        }

        if (event.event == "payment.failed" && paymentEntity) {
            await Payment.findOneAndUpdate(
                {
                    razorpayOrderId: paymentEntity.order_id,
                    status: { $ne: "captured" }
                },
                {
                    $set: {
                        status: "failed",
                        razorpayPaymentId: paymentEntity.id
                    }
                }
            );
        }

        return res.status(200).json({ status: true, message: "WebHook Received" });

    } catch (error) {
        console.log("Error on razorpayWebHook: ", error);
        return res.status(500).json({ status: false, message: "Internal server error" });
    }
}