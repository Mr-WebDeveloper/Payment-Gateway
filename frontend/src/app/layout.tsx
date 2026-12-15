import { Metadata } from "next";
import Providers from "./providers";

export const metadata: Metadata = {
    title: "Razorpay Payment Demo",
    description: "Razorpay test mode payment integration",
};

export default function RootLayout(
    { children }: Readonly<{
        children: React.ReactNode;
    }>
) {
    return (
        <html lang="en">
            <body>
                <Providers>
                    {children}
                </Providers>
            </body>
        </html>
    )
}