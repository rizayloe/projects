import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import Link from "next/link";
import { MessageCircleHeart } from "lucide-react";

import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700"]
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"]
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://majlysbeauty.example"),
  title: "Majlys Beauty | Luxury Beauty Center in Marrakech",
  description:
    "Luxury beauty experiences in Marrakech, from editorial makeup and bridal beauty to advanced skin rituals and candylips treatments.",
  openGraph: {
    title: "Majlys Beauty",
    description: "Luxury beauty experiences in Marrakech.",
    images: ["/media/hero-bride.jpg"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="font-sans antialiased">
        <style>{`
          :root {
            --font-serif: ${serif.style.fontFamily};
            --font-sans: ${sans.style.fontFamily};
          }
          body { font-family: var(--font-sans); }
          .font-serif { font-family: var(--font-serif); }
        `}</style>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <Link
          href="https://wa.me/212666612345"
          target="_blank"
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-3 rounded-full bg-[#1f9d62] px-5 py-3 text-sm font-medium text-white shadow-halo"
        >
          <MessageCircleHeart size={18} />
          WhatsApp
        </Link>
      </body>
    </html>
  );
}
