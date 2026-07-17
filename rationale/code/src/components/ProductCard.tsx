"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/store";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const variant = product.variants?.[0];
  const price = variant?.price_breakdown;
  const originalImage = variant?.thumbnail || product.thumbnail || "/placeholder.png";
  const hoverImage = variant?.hover_image || originalImage;

  const [currentImage, setCurrentImage] = useState(originalImage);

  const formatPrice = (amount: number, symbol: string) => {
    return `${symbol}${amount.toLocaleString("en-IN")}`;
  };

  // Combine variant tags + product tags, deduplicate, take top 2
  const allTags: string[] = [];
  (product.tags || []).forEach((t: any) => {
    const n = typeof t === "string" ? t : t?.name;
    if (n && !allTags.includes(n)) allTags.push(n);
  });
  (variant?.tags || []).forEach((t: any) => {
    const n = typeof t === "string" ? t : t?.name;
    if (n && !allTags.includes(n)) allTags.push(n);
  });
  const displayTags = allTags.slice(0, 2);

  const getBadgeStyle = (tagName: string): React.CSSProperties => {
    const name = tagName.toLowerCase();
    if (name.includes("new")) return { backgroundColor: "#e2f0fd", color: "#0f62fe" };
    if (name.includes("best") || name.includes("seller")) return { backgroundColor: "#fef3c7", color: "#b45309" };
    if (name.includes("sale") || name.includes("off") || name.includes("discount")) return { backgroundColor: "#fee2e2", color: "#dc2626" };
    if (name.includes("trending")) return { backgroundColor: "#f3e8ff", color: "#7c3aed" };
    return { backgroundColor: "#e5e7eb", color: "#374151" };
  };

  return (
    <div
      className="product-card h-100 border-0 bg-white"
      onMouseEnter={() => hoverImage && setCurrentImage(hoverImage)}
      onMouseLeave={() => setCurrentImage(originalImage)}
      style={{ borderRadius: "8px", overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.08)", transition: "box-shadow 0.25s ease" }}
    >
      {/* ── IMAGE AREA ── */}
      <Link href={`/products/${product.handle || product.id}`} className="position-relative overflow-hidden d-block" style={{ aspectRatio: "1/1", backgroundColor: "#f5f5f5" }}>
        {/* Tag badges — top left */}
        {displayTags.length > 0 && (
          <div className="position-absolute d-flex flex-column gap-1" style={{ top: 10, left: 10, zIndex: 2 }}>
            {displayTags.map((tagName, idx) => (
              <span
                key={idx}
                style={{
                  ...getBadgeStyle(tagName),
                  fontSize: "0.6rem",
                  fontWeight: 600,
                  padding: "2px 7px",
                  borderRadius: "3px",
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                  whiteSpace: "nowrap",
                }}
              >
                {tagName}
              </span>
            ))}
          </div>
        )}

        <Image
          src={currentImage}
          alt={product.title}
          fill
          sizes="(max-width: 576px) 100vw, (max-width: 992px) 50vw, 33vw"
          style={{ objectFit: "cover", transition: "transform 0.4s ease" }}
          priority={priority}
          loading={priority ? undefined : "lazy"}
        />
      </Link>

      {/* ── INFO AREA ── */}
      <div className="p-3">
        {/* Row 1: Prices + cart button */}
        <div className="d-flex align-items-start justify-content-between gap-2 mb-1">
          <div className="d-flex align-items-center flex-wrap gap-1" style={{ flex: 1 }}>
            {price ? (
              <>
                {/* Sale price */}
                <span style={{ fontWeight: 700, fontSize: "0.95rem", color: "#111827" }}>
                  {formatPrice(price.sale_amount, price.currency_symbol)}
                </span>
                {price.discount_percent > 0 && (
                  <>
                    {/* Original price crossed out */}
                    <span style={{ textDecoration: "line-through", fontSize: "0.78rem", color: "#9ca3af" }}>
                      {formatPrice(price.original_amount, price.currency_symbol)}
                    </span>
                    {/* Discount % badge */}
                    <span style={{ fontSize: "0.65rem", fontWeight: 700, padding: "1px 5px", borderRadius: "3px", backgroundColor: "#7c1d33", color: "#fff", whiteSpace: "nowrap" }}>
                      {price.discount_percent}% OFF
                    </span>
                  </>
                )}
              </>
            ) : (
              <span style={{ color: "#6b7280", fontSize: "0.8rem" }}>Price Unavailable</span>
            )}
          </div>

          {/* Cart icon button */}
          <button
            aria-label={`Add ${product.title} to Cart`}
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
            style={{
              flexShrink: 0,
              width: 32,
              height: 32,
              border: "1px solid #e5e7eb",
              borderRadius: "50%",
              background: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              transition: "border-color 0.2s",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M6 2L3 6V20C3 21.1 3.9 22 5 22H19C20.1 22 21 21.1 21 20V6L18 2H6Z" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M3 6H21" stroke="#374151" strokeWidth="2" />
              <path d="M16 10C16 12.21 14.21 14 12 14C9.79 14 8 12.21 8 10" stroke="#374151" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Row 2: Product Title */}
        <Link href={`/products/${product.handle || product.id}`} style={{ textDecoration: "none" }}>
          <p style={{ margin: 0, fontWeight: 600, fontSize: "0.82rem", color: "#1f2937", overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", transition: "color 0.2s" }} onMouseEnter={(e) => e.currentTarget.style.color = "#d94d5d"} onMouseLeave={(e) => e.currentTarget.style.color = "#1f2937"}>
            {product.title}
          </p>
        </Link>

        {/* Row 3: Subtitle / material */}
        {product.subtitle && (
          <p style={{ margin: "2px 0 0", fontSize: "0.72rem", color: "#6b7280", overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 1, WebkitBoxOrient: "vertical" }}>
            {product.subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
