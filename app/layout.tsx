import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Pitch Challenge — Startup Directory",
  description:
    "498 sunum, 395 uniq startup. Türkiye'nin en heyecanlı pitch etkinliklerinin arşivi.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" className={`${inter.variable} h-full`}>
      <body className="min-h-full bg-white text-gray-900">{children}</body>
    </html>
  );
}
