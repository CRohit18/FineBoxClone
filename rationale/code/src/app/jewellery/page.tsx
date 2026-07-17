import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ProductListing } from "@/components/ProductListing";
import { ProductListingSkeleton } from "@/components/ProductListingSkeleton";

export const metadata: Metadata = {
  title: "Jewellery Collection | The Fine Box",
  description:
    "Browse our selection of premium, handcrafted 925 sterling silver and 18K gold vermeil rings, necklaces, earrings, and bracelets. Shop hypoallergenic designs.",
  alternates: {
    canonical: "http://localhost:3000/jewellery",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Jewellery Collection | The Fine Box",
    description: "Browse our selection of premium, handcrafted sterling silver and gold vermeil rings, necklaces, earrings, and bracelets.",
    url: "http://localhost:3000/jewellery",
    type: "website",
    images: [
      {
        url: "https://thefinebox.com/hero-jewellery.jpg",
        width: 1200,
        height: 630,
        alt: "Hypoallergenic Jewellery Collection",
      },
    ],
  },
};

export default function JewelleryPage() {
  // Structured Data Schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Jewellery Collection | The Fine Box",
    "description": "Browse our full range of hypoallergenic, nickel-safe premium gold vermeil & sterling silver jewelry.",
    "url": "http://localhost:3000/jewellery",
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
          <ProductListing title="Jewellery" isVariantTag={false} />
        </Suspense>
      </div>
    </>
  );
}
