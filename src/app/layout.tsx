import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/siteConfig";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE_CONFIG.businessName} | ${SITE_CONFIG.tagline} — Homestyle Tiffin in Nagpur`,
  description:
    "Fresh, hygienic, 100% vegetarian homestyle tiffin service in Chinchbhuvan, Nagpur. Dal, Rice, 4 Roti, Fresh Sabzi & Salad at ₹100/-.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased selection:bg-gold-500/20 selection:text-navy-900">
        {children}
      </body>
    </html>
  );
}