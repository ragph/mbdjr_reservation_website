import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import { Toaster } from "@/components/ui/sonner";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import "./globals.css";

// Display / headings / UI labels — Satoshi (self-hosted variable font;
// not available on Google Fonts, so loaded via next/font/local).
const satoshi = localFont({
  src: "./fonts/Satoshi-Variable.woff2",
  variable: "--font-satoshi",
  display: "swap",
  weight: "300 900",
});

// Body — Inter.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MBD-JR Civil Engineering Construction — Equipment Rental & Booking",
  description:
    "Reserve heavy construction equipment from MBD-JR Civil Engineering Construction. Excavators, loaders, dump trucks, cranes and more — booked by rental period, delivered to your site.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${satoshi.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <SmoothScroll>{children}</SmoothScroll>
        <Toaster theme="light" position="top-center" richColors />
      </body>
    </html>
  );
}
