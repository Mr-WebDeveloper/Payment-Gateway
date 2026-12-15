import Link from "next/link";

export default function PaymentSuccessPage() {
    return (
        <main>
            <div>
                <h1>
                    Payment Successfull
                </h1>
                <p>
                    Your payment has been verified successfully.
                </p>
                <div>
                    <Link href="/products">
                        Continue Shopping
                    </Link>
                    <Link href="/order">
                        My Orders
                    </Link>
                </div>
            </div>
        </main>
    );
}