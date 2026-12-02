import type { Metadata } from "next";
import { Inter, Oswald, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
});

const oswald = Oswald({
    subsets: ["latin"],
    weight: ["600", "700"],
    variable: "--font-oswald",
});

const jetbrainsMono = JetBrains_Mono({
    subsets: ["latin"],
    weight: ["500", "700"],
    variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
    title: "Tech Boyz FC | Official Club Website",
    description:
        "More than a club. Official website of Tech Boyz FC — Computer Science 4th Year Football & Volleyball Club.",
};

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html
            lang="en"
            className={`${inter.variable} ${oswald.variable} ${jetbrainsMono.variable}`}
        >
        <body className="flex min-h-screen flex-col bg-white text-black antialiased">
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
        </body>
        </html>
    );
}