import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
    title: "Dental Care - Premium Services",
    description: "Experience the future of dental care.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="scroll-smooth">
            <body className={`${outfit.variable} font-sans`}>
                <Navbar />
                <main className="min-h-screen pt-20">
                    {children}
                </main>
            </body>
        </html>
    );
}
