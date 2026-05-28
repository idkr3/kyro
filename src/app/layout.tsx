import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KYRO | Engineered for Performance",
  description: "KYRO CR01 Series - Premium pickleball paddles built for control, made to dominate. T700 Raw Carbon, ProSpin Texture, USA Approved.",
  keywords: ["KYRO", "pickleball", "paddle", "CR01", "carbon fiber", "tournament legal"],
};

export const viewport: Viewport = {
  themeColor: "#3d4a3a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased bg-background`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
