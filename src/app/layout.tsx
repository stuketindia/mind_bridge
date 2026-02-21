import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-body",
    display: "swap",
});

const outfit = Outfit({
    subsets: ["latin"],
    variable: "--font-heading",
    display: "swap",
});

export const metadata: Metadata = {
    title: "MindBridge — Affordable Mental Health Support for Students",
    description:
        "Connect with verified mental health professionals through private video sessions at student-friendly prices. Your journey to mental wellness starts here.",
    keywords: [
        "mental health",
        "counseling",
        "therapy",
        "students",
        "affordable",
        "India",
        "online therapy",
        "video counseling",
    ],
    openGraph: {
        title: "MindBridge — Affordable Mental Health Support for Students",
        description:
            "Connect with verified mental health professionals through private video sessions at student-friendly prices.",
        type: "website",
        locale: "en_IN",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
            <body className="min-h-screen flex flex-col">
                <Navbar />
                <main className="flex-1">{children}</main>
                <Footer />
            </body>
        </html>
    );
}
