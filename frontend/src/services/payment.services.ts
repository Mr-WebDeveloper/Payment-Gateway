import { CreatePaymentResponse, VerifyPaymentPayload, VerifyPaymentResponse } from "../types/payment";
import api from "../lib/axios";

export const paymentService = {

    createPayment: async (requestKey: string): Promise<CreatePaymentResponse> => {

        const { data } = await api.post<CreatePaymentResponse>(
            "/payment/create-payment",
            {},
            {
                headers: {
                    "Idempotency-Key": requestKey,
                },
            }
        );

        return data;
    },

    verifyPayment: async (payload: VerifyPaymentPayload): Promise<VerifyPaymentResponse> => {

        const { data } = await api.post<VerifyPaymentResponse>("/payment/verify-payment", payload);

        return data;
    },
}