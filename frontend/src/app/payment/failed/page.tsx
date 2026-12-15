import Link from "next/link";

export default function PaymentFailedPage() {
    return (
        <main>
            <div>
                <h1>Payment Failed!</h1>
                <p>
                    Something went wrong while processing your payment.
                </p>
                <Link href="/products">
                    Back to Products
                </Link>
            </div>
        </main>
    )
}