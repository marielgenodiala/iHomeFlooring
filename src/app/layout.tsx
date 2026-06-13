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
  title: "Flooring Installation Services in Sydney Australia – iHome Flooring",
  description:
    "Expert flooring installation services across Sydney, Australia. iHome Flooring offers timber, hybrid, laminate, and bamboo floors with stylish designs, sanding, and polishing services.",
  icons: {
    icon: "/assets/favicon.svg",
  },
  openGraph: {
    title: "Flooring Installation Services in Sydney Australia – iHome Flooring",
    description:
      "Expert flooring installation services across Sydney, Australia. iHome Flooring offers timber, hybrid, laminate, and bamboo floors with stylish designs, sanding, and polishing services.",
    images: [
      {
        url: "/assets/meta-image.png",
        width: 1200,
        height: 630,
        alt: "iHome Flooring – Sydney Flooring Installation Services",
      },
    ],
    type: "website",
    locale: "en_AU",
  },
  twitter: {
    card: "summary_large_image",
    title: "Flooring Installation Services in Sydney Australia – iHome Flooring",
    description:
      "Expert flooring installation services across Sydney, Australia. iHome Flooring offers timber, hybrid, laminate, and bamboo floors with stylish designs, sanding, and polishing services.",
    images: ["/assets/meta-image.png"],
  },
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
        {/* Preload hero — it's a CSS background so Next.js won't auto-optimize it */}
        <link rel="preload" as="image" href="/assets/design/hero.jpg" fetchPriority="high" />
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
