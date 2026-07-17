import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ProductListing } from "@/components/ProductListing";
import { ProductListingSkeleton } from "@/components/ProductListingSkeleton";

export const metadata: Metadata = {
  title: "New Arrivals | The Fine Box",
  description:
    "Shop our newest arrivals: handcrafted 925 sterling silver and 18K gold vermeil rings, earrings, and necklaces. Nickel-safe & 1-year plating warranty.",
  alternates: {
    canonical: "http://localhost:3000/new-arrivals",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "New Arrivals | The Fine Box",
    description: "Shop our newest arrivals: handcrafted 925 sterling silver and 18K gold vermeil rings, earrings, and necklaces.",
    url: "http://localhost:3000/new-arrivals",
    type: "website",
    images: [
      {
        url: "https://thefinebox.com/hero-new-arrivals.jpg",
        width: 1200,
        height: 630,
        alt: "New Arrivals Collection",
      },
    ],
  },
};

export default function NewArrivalsPage() {
  // Structured Data Schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "New Arrivals | The Fine Box",
    "description": "Explore the latest additions of pure 925 sterling silver and 18K gold vermeil jewelry at The Fine Box.",
    "url": "http://localhost:3000/new-arrivals",
  };

  return (
    <>
      {/* Inject Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container-fluid px-3 py-3">
        <Suspense fallback={<ProductListingSkeleton />}>
          <ProductListing title="New Arrivals" isVariantTag={true} tag="new-arrival" />
        </Suspense>
      </div>
    </>
  );
}
