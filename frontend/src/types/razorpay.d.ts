import type { RazorPayConstructor } from "./payment";

declare global {
    interface window{
        Razorpay: RazorPayConstructor;
    }
}

export {};