"use client";

import { paymentService } from "@/src/services/payment.services";
import { RazorPayOptions } from "@/src/types/payment";
import { useRouter } from "next/navigation";
import Script from "next/script";
import { useState } from "react";
import toast from 'react-hot-toast';

export default function CheckoutButton() {

    const router = useRouter();

    const [loading, setLoading] = useState(false);
    const [scriptLoaded, setScriptLoaded] = useState(false);

    const handlePayment = async () => {
        try {

            if (!scriptLoaded) {
                toast.error("Razorypay is not loading");
            }

            setLoading(true);

            const requestKey = crypto.randomUUID();

            const paymentOrder = await paymentService.createPayment(requestKey);

            if (!paymentOrder.status) {
                throw new Error(paymentOrder.message);
            }

            const options: RazorPayOptions = {
                key: paymentOrder.key,
                amount: paymentOrder.amount,
                currency: paymentOrder.currency,
                name: "My E-Commerce Strore",
                description: "Product Payment",
                order_id: paymentOrder.orderId,
                theme: {
                    color: "#2563eb",
                },

                handler: async (response) => {
                    try {

                        const verification = await paymentService.verifyPayment(response);

                        if (verification.status) {
                            if (verification.message == "Payment Successfull") {
                                toast.success("Payment Successfull!");
                                router.push("/payment/success");
                            } else {
                                toast("Payment authorized waiting for capture");
                            }
                        } else {
                            toast.error(verification.message || "Payment verification failed");
                            router.push("/payment/failed");
                        }

                    } catch (error) {
                        console.error("Payment verification error");
                        toast.error("Payment verification failed");
                        router.push("payment/failed");
                    } finally {
                        setLoading(false);
                    }
                },

            };

            const razorPay = new window.Razorpay(options);

            razorPay.on("payment.failed", (response) => {
                console.error("Razorpay payment failed", response.error);
                toast.error(response.error.description || "Payment Failure");
                setLoading(false);
            });

            razorPay.open();

        } catch (error) {
            console.error("Payment Error: ", error);

            const message = error instanceof Error ? error.message : "Unable to initiate payment";

            toast.error(message);
            setLoading(false);

        }
    };

    return (
        <>
            <Script
                src="https://checkout.razorpay.com/v1/checkout.js"
                strategy="afterInteractive"
                onLoad={() => setScriptLoaded(true)}
                onError={() => {
                    toast.error("Unable to load RazorPay");
                }}
            />

            <button
                type="button"
                onClick={handlePayment}
                disabled={loading || !scriptLoaded}
            >
                {
                    loading ? "Processing..." : "Pay Now"
                }
            </button>

        </>
    );


}