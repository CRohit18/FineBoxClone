import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { ReduxProvider } from "@/store/provider";
import { TopNav } from "@/components/TopNav";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.scss";

// Load Google Fonts with "swap" strategy to optimize performance and prevent CLS/render blocking
const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Fine Box | Nickel-Safe 18K Gold Vermeil Jewelry",
  description:
    "Discover affordable luxury with radical material transparency. Handcrafted 925 sterling silver jewelry plated in 18K gold vermeil. Nickel-safe & hypoallergenic.",
  metadataBase: new URL("http://localhost:3000"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <body className="d-flex flex-column min-vh-100">
        <ReduxProvider>
          <TopNav />
          <React.Suspense fallback={<div style={{ height: 76 }}></div>}>
            <NavBar />
          </React.Suspense>
          <main className="flex-shrink-0 flex-grow-1">{children}</main>
          <Footer />
        </ReduxProvider>
      </body>
    </html>
  );
}
