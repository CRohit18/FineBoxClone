"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useGetSearchProductsQuery, useGetVariantTagProductsQuery } from "@/store/apiSlice";
import { FilterState, Product } from "@/types/store";
import { Breadcrumb } from "./Breadcrumb";
import { FilterSidebar } from "./FilterSidebar";
import { ProductCard } from "./ProductCard";

const cloudflareLoader = ({ src, width, quality }: { src: string; width: number; quality?: number }) => {
  const marker = "/cdn-cgi/image/";
  const idx = src.indexOf(marker);
  if (idx !== -1) {
    const optionsStart = idx + marker.length;
    const pathStart = src.indexOf("/", optionsStart);
    if (pathStart !== -1) {
      const path = src.substring(pathStart);
      return `https://media-dev.thefinebox.com/cdn-cgi/image/width=${width},quality=${quality || 95},format=auto${path}`;
    }
  }
  return src;
};

interface ProductListingProps {
  title: string;
  isVariantTag?: boolean;
  tag?: "new-arrival" | "best-seller" | "on-sale" | "trending" | "limited-stock";
  initialCategoryFilter?: string;
  initialProductType?: string;
  /** When true, removing the category chip navigates to /jewellery instead of just clearing the filter */
  redirectOnCategoryRemove?: string; // the path to redirect to e.g. "/jewellery"
}

export function ProductListing({
  title,
  isVariantTag = false,
  tag,
  initialCategoryFilter,
  initialProductType,
  redirectOnCategoryRemove,
}: ProductListingProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // ── Infinite scroll state ──
  const [currentPage, setCurrentPage] = useState(1);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [prevFiltersKey, setPrevFiltersKey] = useState("");
  // Keep stale products visible while loading a new filter set (avoids flicker)
  const [staleProducts, setStaleProducts] = useState<Product[]>([]);
  const sentinelRef = useRef<HTMLDivElement>(null);

  // ── Parse filter state from URL (page managed locally) ──
  const parseFiltersFromUrl = (): Omit<FilterState, "page"> => {
    const sort = searchParams.get("sort") || "relevance";
    const categories = searchParams.getAll("category_id[]");
    if (initialCategoryFilter && categories.length === 0) {
      categories.push(initialCategoryFilter);
    }
    const brands = searchParams.getAll("brand[]");
    const product_types = searchParams.getAll("product_type[]");
    if (initialProductType && product_types.length === 0) {
      product_types.push(initialProductType);
    }
    const price_max_str = searchParams.get("price_max");
    const price_max = price_max_str ? Number(price_max_str) : undefined;
    const in_stock = searchParams.get("in_stock") === "true" ? true : undefined;
    const discount_ranges = searchParams.getAll("discount_range[]");
    
    // Any parameter not in standardKeys is considered a dynamic option
    const standardKeys = new Set([
      "sort", "page", "limit", "category_id[]", "brand[]", "product_type[]",
      "price_max", "in_stock", "discount_range[]", "tag"
    ]);
    
    const options: Record<string, string[]> = {};
    searchParams.forEach((val, key) => {
      if (!standardKeys.has(key)) {
        if (!options[key]) options[key] = [];
        options[key].push(val);
      }
    });
    return { sort, limit: 9, categories, brands, product_types, price_max, in_stock, discount_ranges, options };
  };

  const baseFilters = parseFiltersFromUrl();
  const currentFiltersKey = JSON.stringify(baseFilters);

  // Derive effective page to prevent race conditions where old page number is sent with new filters
  const isFilterChanged = currentFiltersKey !== prevFiltersKey;
  const effectivePage = isFilterChanged ? 1 : currentPage;

  // Reset page + keep stale content visible when filters change
  useEffect(() => {
    if (isFilterChanged) {
      // Save old products as stale (shown while new data loads — no flicker)
      setStaleProducts(allProducts.length > 0 ? allProducts : staleProducts);
      setPrevFiltersKey(currentFiltersKey);
      setAllProducts([]);
      setCurrentPage(1);
      setHasMore(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentFiltersKey, isFilterChanged, allProducts, staleProducts]);

  const filters: FilterState = { ...baseFilters, page: effectivePage };

  // ── Serialize filters → API query string ──
  const serializeFiltersForApi = (state: FilterState): string => {
    const params = new URLSearchParams();
    if (isVariantTag && tag) params.append("tag", tag);
    params.append("sort", state.sort);
    params.append("page", state.page.toString());
    params.append("limit", state.limit.toString());
    state.categories.forEach((c) => params.append("category_id[]", c));
    state.brands.forEach((b) => params.append("brand[]", b));
    state.product_types.forEach((pt) => params.append("product_type[]", pt));
    if (state.price_max !== undefined) params.append("price_max", state.price_max.toString());
    if (state.in_stock) params.append("in_stock", "true");
    if (state.discount_ranges && state.discount_ranges.length > 0) {
      state.discount_ranges.forEach((range) => {
        const parts = range.split("-");
        if (parts.length === 2) {
          params.append("discount_min", parts[0]);
          params.append("discount_max", parts[1]);
        }
      });
    }
    if (state.options) {
      Object.keys(state.options).forEach((key) => {
        state.options[key].forEach((val) => params.append(key, val));
      });
    }
    return params.toString();
  };

  const apiQueryString = serializeFiltersForApi(filters);

  // RTK Query — keep previous data while fetching (avoids flicker with keepPreviousData equivalent)
  const searchResult = useGetSearchProductsQuery(apiQueryString, {
    skip: isVariantTag,
  });
  const variantResult = useGetVariantTagProductsQuery(apiQueryString, {
    skip: !isVariantTag,
  });

  const { data, isFetching, error } = isVariantTag ? variantResult : searchResult;

  // ── Accumulate products across infinite scroll pages ──
  useEffect(() => {
    const newProducts = data?.data?.products;
    if (!newProducts || isFetching) return;

    setAllProducts((prev) => {
      if (currentPage === 1) {
        return newProducts;
      }
      const existingIds = new Set(prev.map((p) => p.id));
      const fresh = newProducts.filter((p: Product) => !existingIds.has(p.id));
      return [...prev, ...fresh];
    });

    const hasNext = data?.data?.has_next_page ?? data?.data?.pagination?.has_next_page;
    setHasMore(hasNext === true);
  }, [data, isFetching, currentPage]);

  // ── IntersectionObserver for infinite scroll ──
  useEffect(() => {
    if (!sentinelRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isFetching && hasMore) {
          setCurrentPage((p) => p + 1);
        }
      },
      { rootMargin: "1200px" } // Increased rootMargin to trigger load before hitting the footer
    );
    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [isFetching, hasMore]);

  // ── URL update when filters change ──
  const handleFilterChange = (updatedFilters: FilterState) => {
    const newParams = new URLSearchParams();
    if (updatedFilters.sort && updatedFilters.sort !== "relevance")
      newParams.set("sort", updatedFilters.sort);
    updatedFilters.categories.forEach((c) => {
      if (c === initialCategoryFilter) return; // don't put the implicit filter in URL
      newParams.append("category_id[]", c);
    });
    updatedFilters.brands.forEach((b) => newParams.append("brand[]", b));
    updatedFilters.product_types.forEach((pt) => {
      if (pt === initialProductType) return;
      newParams.append("product_type[]", pt);
    });
    if (updatedFilters.price_max !== undefined)
      newParams.set("price_max", updatedFilters.price_max.toString());
    if (updatedFilters.in_stock) newParams.set("in_stock", "true");
    updatedFilters.discount_ranges?.forEach((r) => newParams.append("discount_range[]", r));
    if (updatedFilters.options) {
      Object.keys(updatedFilters.options).forEach((key) => {
        updatedFilters.options[key].forEach((val) =>
          newParams.append(key, val)
        );
      });
    }
    const query = newParams.toString();
    router.replace(`${pathname}${query ? `?${query}` : ""}`, { scroll: false });
  };

  // ── Derived data ──
  const facets = data?.data?.facets;
  const totalItems = data?.data?.total ?? data?.data?.pagination?.total ?? 0;
  // Sort options come from API response (either data.sort or data.sort_options); fall back to defaults
  const sortArray = data?.data?.sort ?? data?.data?.sort_options;
  const sortOptions: { value: string; label: string }[] =
    sortArray?.length
      ? sortArray
      : [
        { value: "relevance", label: "Relevance" },
        { value: "price_asc", label: "Price: Low to High" },
        { value: "price_desc", label: "Price: High to Low" },
        { value: "newest", label: "Newest" },
        { value: "bestseller", label: "Bestseller" },
      ];

  // Breadcrumbs logic based on screenshots
  const breadcrumbItems: { label: string; href?: string }[] = [
    { label: "Home", href: "/" }
  ];

  if (title === "Jewellery") {
    breadcrumbItems.push({ label: "Jewellery" });
  } else if (["Earrings", "Rings", "Necklaces", "Bracelets", "Sets"].includes(title)) {
    breadcrumbItems.push({ label: "Jewellery", href: "/jewellery" });
    breadcrumbItems.push({ label: title });
  } else if (title === "New Arrivals") {
    breadcrumbItems.push({ label: "New Arrivals" });
  } else {
    breadcrumbItems.push({ label: title });
  }

  // Banner styles based on screenshots
  let bannerBg = "#080e2b";
  let bannerImgUrl = "url('https://thefinebox.com/hero-earrings.jpg')"; // Pearl image for New Arrivals
  let bannerImgBlend: React.CSSProperties["mixBlendMode"] = "screen";
  let bannerImgFilter = "brightness(0.7) sepia(1) hue-rotate(180deg) saturate(3)";
  let bannerImgSize = "cover";
  let bannerImgSrc = "";

  if (title === "New Arrivals") {
    bannerImgSrc = "https://media-dev.thefinebox.com/cdn-cgi/image/width=3840,quality=95,format=auto/company-asset/section/new-arrivals-breadcrumb-banner.webp";
  } else if (title === "Jewellery") {
    bannerBg = "#a5a5a5"; // Light grey/silver
    bannerImgUrl = "url('https://thefinebox.com/hero-jewellery.png')"; // Replace with actual chain image
    bannerImgBlend = "normal";
    bannerImgFilter = "none";
    bannerImgSize = "contain";
    bannerImgSrc = "https://media-dev.thefinebox.com/cdn-cgi/image/width=3840,quality=95,format=auto/company-asset/section/jewellery-breadcrumb-banner.webp";
  } else if (["Earrings", "Rings", "Necklaces", "Bracelets", "Sets"].includes(title)) {
    bannerBg = "#a5a5a5"; // Light grey/silver
    bannerImgUrl = "url('https://thefinebox.com/hero-earrings-heart.png')"; // Replace with actual heart image or specific category image
    bannerImgBlend = "normal";
    bannerImgFilter = "none";
    bannerImgSize = "contain";
    bannerImgSrc = "https://media-dev.thefinebox.com/cdn-cgi/image/width=3840,quality=95,format=auto/product-categories-asset/01KRDCCA28M7K3FK7R99XTH0E4-Necklace_1920x251.webp";
  }

  // Products to display — use stale while loading page 1 to eliminate flicker
  const displayProducts =
    allProducts.length > 0 ? allProducts : isFetching ? staleProducts : [];
  const isInitialLoad = isFetching && allProducts.length === 0 && staleProducts.length === 0;

  // ── Filter chip builder ──
  type Chip = { label: string; onRemove: () => void };
  const buildChips = (): Chip[] => {
    const chips: Chip[] = [];

    // Categories
    filters.categories.forEach((c) => {
      const label =
        facets?.categories?.find((f: any) => f.value === c)?.label || c;
      chips.push({
        label,
        onRemove: () => {
          if (redirectOnCategoryRemove) {
            // Removing earrings filter → go back to /jewellery
            router.push(redirectOnCategoryRemove);
          } else {
            handleFilterChange({
              ...filters,
              categories: filters.categories.filter((v) => v !== c),
            });
          }
        },
      });
    });

    // Brands
    filters.brands.forEach((b) => {
      const label = facets?.brands?.find((f: any) => f.value === b)?.label || b;
      chips.push({
        label,
        onRemove: () =>
          handleFilterChange({
            ...filters,
            brands: filters.brands.filter((v) => v !== b),
          }),
      });
    });

    // Product types
    filters.product_types.forEach((pt) => {
      chips.push({
        label: pt,
        onRemove: () =>
          handleFilterChange({
            ...filters,
            product_types: filters.product_types.filter((v) => v !== pt),
          }),
      });
    });

    // Price max
    if (filters.price_max !== undefined) {
      chips.push({
        label: `Max ₹${filters.price_max.toLocaleString("en-IN")}`,
        onRemove: () => handleFilterChange({ ...filters, price_max: undefined }),
      });
    }

    // In Stock
    if (filters.in_stock) {
      chips.push({
        label: "In Stock",
        onRemove: () => handleFilterChange({ ...filters, in_stock: undefined }),
      });
    }

    // Discount ranges
    filters.discount_ranges?.forEach((range) => {
      const label =
        facets?.discount_ranges?.find((f: any) => f.value === range)?.label || range;
      chips.push({
        label,
        onRemove: () =>
          handleFilterChange({
            ...filters,
            discount_ranges: filters.discount_ranges?.filter((v) => v !== range),
          }),
      });
    });

    // Options
    if (filters.options) {
      Object.keys(filters.options).forEach((key) => {
        filters.options[key].forEach((val) => {
          chips.push({
            label: `${key}: ${val}`,
            onRemove: () => {
              const newOpts = { ...filters.options };
              newOpts[key] = newOpts[key].filter((v) => v !== val);
              if (newOpts[key].length === 0) delete newOpts[key];
              handleFilterChange({ ...filters, options: newOpts });
            },
          });
        });
      });
    }

    return chips;
  };

  const chips = buildChips();

  const clearAll = () =>
    handleFilterChange({
      sort: filters.sort,
      page: 1,
      limit: 9,
      categories: initialCategoryFilter ? [initialCategoryFilter] : [],
      brands: [],
      product_types: [],
      price_max: undefined,
      in_stock: undefined,
      discount_ranges: [],
      options: {},
    });

  // ── Skeleton card ──
  const SkeletonCard = () => (
    <div style={{ borderRadius: 8, overflow: "hidden", background: "#fff", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
      <div style={{ aspectRatio: "1/1", background: "#f3f4f6", animation: "pulse 1.5s infinite" }} />
      <div style={{ padding: "12px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <div style={{ height: 14, width: "55%", background: "#f3f4f6", borderRadius: 3, animation: "pulse 1.5s infinite" }} />
          <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#f3f4f6", animation: "pulse 1.5s infinite" }} />
        </div>
        <div style={{ height: 13, width: "85%", background: "#f3f4f6", borderRadius: 3, marginBottom: 6, animation: "pulse 1.5s infinite" }} />
        <div style={{ height: 12, width: "60%", background: "#f3f4f6", borderRadius: 3, animation: "pulse 1.5s infinite" }} />
      </div>
    </div>
  );

  return (
    <div style={{ minHeight: "100vh" }}>
      {/* ── Banner ── */}
      <div
        style={{
          background: bannerBg,
          minHeight: 160,
          borderRadius: 16,
          marginBottom: 32,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 40px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {bannerImgSrc && (
          <>
            <Image
              loader={cloudflareLoader}
              src={bannerImgSrc}
              alt={title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1920px"
              className="object-fit-cover z-index-0"
              style={{
                position: "absolute",
                height: "100%",
                width: "100%",
                inset: "0px",
                objectFit: "cover",
                color: "transparent",
              }}
            />
            {/* Dark overlay to make the white text readable */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: "rgba(0, 0, 0, 0.35)",
                zIndex: 0,
              }}
            />
          </>
        )}

        <div style={{ position: "relative", zIndex: 1 }}>
          <h1 style={{ fontSize: "2rem", fontWeight: 400, color: "#fff", margin: 0, letterSpacing: "0.02em" }}>
            {title}
          </h1>
        </div>

        {/* Dynamic Image */}
        {!bannerImgSrc && (
          <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", opacity: 0.9, pointerEvents: "none", display: "flex", justifyContent: "center", alignItems: "center", height: "140%" }}>
             <div style={{ 
               width: 400, 
               height: "100%", 
               background: `${bannerImgUrl} no-repeat center center`, 
               backgroundSize: bannerImgSize, 
               mixBlendMode: bannerImgBlend, 
               filter: bannerImgFilter 
             }}></div>
          </div>
        )}

        <div style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "center", gap: "8px", fontSize: "0.85rem", color: "#fff" }}>
          {breadcrumbItems.map((item, idx) => (
            <React.Fragment key={idx}>
              {idx > 0 && <span>&gt;</span>}
              {item.href ? (
                <Link href={item.href} style={{ color: "#fff", textDecoration: "none" }}>{item.label}</Link>
              ) : (
                <span>{item.label}</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* ── Main Layout ── */}
      <div className="row">
        {/* Sidebar */}
        <div className="col-lg-3 d-none d-lg-block pe-lg-5">
          <div style={{ position: "sticky", top: 100 }}>
            <FilterSidebar
              facets={facets}
              filters={filters}
              onFilterChange={handleFilterChange}
            />
          </div>
        </div>

        {/* Products area */}
        <div className="col-lg-9 col-12">

          {/* Toolbar */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, fontSize: "0.85rem", color: "#6b7280" }}>
            <span>
              {isInitialLoad
                ? <div style={{ height: 16, width: 140, background: "#f3f4f6", borderRadius: 4, animation: "pulse 1.5s infinite" }} />
                : <>There are <strong style={{ color: "#374151", fontWeight: 500 }}>{totalItems}</strong> results in total</>
              }
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <button
                className="d-lg-none"
                onClick={() => setMobileFilterOpen(true)}
                aria-label="Open filters"
                style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "1px solid #d1d5db", borderRadius: 6, padding: "4px 10px", fontSize: "0.85rem", cursor: "pointer", color: "#374151" }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                  <path d="M4 6H20M6 12H18M10 18H14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                Filters
              </button>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span className="d-none d-md-inline" style={{ color: "#374151" }}>Sorting</span>
                <select
                  id="sort-select"
                  value={filters.sort}
                  onChange={(e) => handleFilterChange({ ...filters, sort: e.target.value })}
                  aria-label="Sort products"
                  style={{ fontSize: "0.85rem", border: "none", background: "transparent", color: "#374151", cursor: "pointer", paddingRight: 4, outline: "none", appearance: "none" }}
                >
                  {sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" style={{ marginLeft: -4, pointerEvents: "none" }}>
                  <path d="M6 9L12 15L18 9" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>

          {/* Active filter chips */}
          {chips.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", marginBottom: 16 }}>
              {chips.map((chip, i) => (
                <span
                  key={i}
                  style={{
                    display: "inline-flex", alignItems: "center", gap: 6,
                    padding: "4px 10px", border: "1px solid #d1d5db", borderRadius: 20,
                    fontSize: "0.72rem", fontWeight: 600, color: "#374151",
                    background: "#f9fafb", textTransform: "uppercase", letterSpacing: "0.04em", whiteSpace: "nowrap",
                  }}
                >
                  {chip.label}
                  <button
                    onClick={chip.onRemove}
                    aria-label={`Remove ${chip.label} filter`}
                    style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex", alignItems: "center", color: "#9ca3af" }}
                  >
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                      <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                    </svg>
                  </button>
                </span>
              ))}
              <button
                onClick={clearAll}
                style={{
                  display: "inline-flex", alignItems: "center", gap: 5,
                  padding: "4px 12px", borderRadius: 20, fontSize: "0.72rem",
                  fontWeight: 700, background: "#7c1d33", color: "#fff",
                  border: "none", cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.04em", whiteSpace: "nowrap",
                }}
                aria-label="Remove all filters"
              >
                REMOVE ALL ×
              </button>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="alert alert-danger" role="alert">
              Failed to load products. Please check your connection.
            </div>
          )}

          {/* Product Grid */}
          <div className="row row-cols-2 row-cols-md-3 g-3 mb-3">
            {isInitialLoad
              ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="col"><SkeletonCard /></div>
              ))
              : displayProducts.map((prod, index) => (
                <div key={prod.id} className="col">
                  <ProductCard product={prod} priority={index < 4} />
                </div>
              ))
            }
          </div>

          {/* Empty state */}
          {!isFetching && displayProducts.length === 0 && !error && (
            <div style={{ textAlign: "center", padding: "60px 20px", background: "#fff", borderRadius: 8 }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" style={{ color: "#d1d5db", margin: "0 auto 12px", display: "block" }}>
                <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" />
                <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <p style={{ fontWeight: 600, fontSize: "0.95rem", color: "#374151", marginBottom: 4 }}>No Products Found</p>
              <p style={{ fontSize: "0.8rem", color: "#9ca3af", marginBottom: 16 }}>Try adjusting your filters</p>
              <button onClick={clearAll} style={{ background: "#c5a880", color: "#fff", border: "none", borderRadius: 6, padding: "8px 20px", fontSize: "0.82rem", cursor: "pointer", fontWeight: 600 }}>
                Clear All Filters
              </button>
            </div>
          )}

          {/* Infinite scroll sentinel */}
          <div ref={sentinelRef} style={{ height: 1 }} />

          {/* Infinite scroll loading skeletons */}
          {isFetching && !isInitialLoad && (
            <div className="row row-cols-2 row-cols-md-3 g-3 mb-3 mt-1">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={`scroll-skel-${i}`} className="col">
                  <SkeletonCard />
                </div>
              ))}
            </div>
          )}

          {/* End of results */}
          {!hasMore && displayProducts.length > 0 && !isFetching && (
            <div style={{ textAlign: "center", padding: "24px 0", fontSize: "0.75rem", color: "#9ca3af" }}>
              ─── You&apos;ve seen all {totalItems} items ───
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 1000, backdropFilter: "blur(3px)" }}
          onClick={() => setMobileFilterOpen(false)}
        >
          <div
            style={{ position: "absolute", top: 0, right: 0, width: "min(320px,90vw)", height: "100%", background: "#fff", overflowY: "auto", padding: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            <FilterSidebar facets={facets} filters={filters} onFilterChange={handleFilterChange} onCloseMobile={() => setMobileFilterOpen(false)} />
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.45; }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(-6px); opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}
