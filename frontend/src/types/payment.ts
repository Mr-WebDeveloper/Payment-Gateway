export interface CreatePaymentResponse {
    status: boolean;
    message: string;
    key: string;
    orderId: string;
    amount: number;
    currency: string;
}

export interface VerifyPaymentPayload {
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
}

export interface VerifyPaymentResponse{
    status: boolean;
    message: string;
}

export interface RazorPayOptions {
    key: string;
    amount: number;
    currency: string;
    name: string;
    description: string;
    order_id: string;

    handler: (response: VerifyPaymentPayload) => void;

    prefill?: {
        name?: string;
        email?: string;
    };

    theme?: {
        color?: string
    };
}

export interface RazorpayInstance {
    open: () => void;
    on: (
        event: string,
        callback: (response: {
            error: {
                code: string;
                description: string;
            };
        }) => void
    ) => void;
}

export interface RazorPayConstructor{
    new (options: RazorPayOptions): RazorpayInstance;
}