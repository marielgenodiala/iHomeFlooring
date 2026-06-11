import type { Metadata } from "next";
import Script from "next/script";
import { Archivo, Hanken_Grotesk } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChatWidget } from "@/components/ui/ChatWidget";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "iHome Flooring — Premium Timber, Hybrid & Laminate Flooring · Sydney",
  description: "Sydney's flooring specialists. Supply and expert installation of timber, hybrid, laminate and bamboo floors across the North Shore and Inner West.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${hankenGrotesk.variable}`}
    >
      <head>
        <Script src="/site.js" strategy="afterInteractive" />
        <Script src="/image-slot.js" strategy="afterInteractive" />
      </head>
      <body className="bg-paper text-ink font-body antialiased flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
