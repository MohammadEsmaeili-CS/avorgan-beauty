import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Avorgan Beauty | زیبایی حرفه‌ای ناخن",
    template: "%s | Avorgan Beauty",
  },
  description:
    "فروشگاه تخصصی محصولات آرایشی و سیستم دیپ پودر آوُرگان. مانیکور حرفه‌ای در خانه بدون دستگاه UV.",
  keywords: ["دیپ پودر", "مانیکور", "ناخن", "آوُرگان", "Avorgan", "محصولات آرایشی"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}