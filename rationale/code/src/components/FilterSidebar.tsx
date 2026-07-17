"use client";

import React, { useState } from "react";
import { Facets, FilterState } from "@/types/store";

interface FilterSidebarProps {
  facets: Facets | undefined;
  filters: FilterState;
  onFilterChange: (updatedFilters: FilterState) => void;
  onCloseMobile?: () => void;
}

export function FilterSidebar({ facets, filters, onFilterChange, onCloseMobile }: FilterSidebarProps) {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    categories: true,
    brands: true,
    price: true,
    availability: true,
    discount_ranges: true,
  });

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const handleCheckboxChange = (
    group: "categories" | "brands" | "product_types" | "discount_ranges",
    value: string,
    checked: boolean
  ) => {
    const list = [...((filters[group] as string[]) || [])];
    if (checked) {
      if (!list.includes(value)) list.push(value);
    } else {
      const idx = list.indexOf(value);
      if (idx > -1) list.splice(idx, 1);
    }

    onFilterChange({
      ...filters,
      [group]: list,
      page: 1, // reset page to 1 on filter change
    });
  };

  const handleOptionChange = (optionKey: string, value: string, checked: boolean) => {
    const optionOptions = { ...(filters.options || {}) };
    const list = [...(optionOptions[optionKey] || [])];
    
    if (checked) {
      if (!list.includes(value)) list.push(value);
    } else {
      const idx = list.indexOf(value);
      if (idx > -1) list.splice(idx, 1);
    }

    if (list.length === 0) {
      delete optionOptions[optionKey];
    } else {
      optionOptions[optionKey] = list;
    }

    onFilterChange({
      ...filters,
      options: optionOptions,
      page: 1,
    });
  };

  const handleStockChange = (checked: boolean) => {
    onFilterChange({
      ...filters,
      in_stock: checked ? true : undefined,
      page: 1,
    });
  };

  const [localPriceMax, setLocalPriceMax] = useState<number | null>(null);

  // When filters change from outside, sync the local state
  React.useEffect(() => {
    setLocalPriceMax(filters.price_max ?? null);
  }, [filters.price_max]);

  // Debounce price slider
  React.useEffect(() => {
    if (localPriceMax === null) return;
    if (localPriceMax === filters.price_max) return;

    const timer = setTimeout(() => {
      onFilterChange({
        ...filters,
        price_max: localPriceMax,
        page: 1,
      });
    }, 400);

    return () => clearTimeout(timer);
  }, [localPriceMax, filters, onFilterChange]);

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalPriceMax(Number(e.target.value));
  };

  if (!facets) return (
    <div style={{ padding: "12px 0" }}>
      {[...Array(6)].map((_, i) => (
        <div key={i} style={{ marginBottom: 16 }}>
          <div style={{ height: 14, width: "70%", background: "#f3f4f6", borderRadius: 3, marginBottom: 10 }} />
          <div style={{ height: 12, width: "55%", background: "#f3f4f6", borderRadius: 3 }} />
        </div>
      ))}
    </div>
  );

  const minPrice = facets.price_range?.min ?? 0;
  const maxPrice = facets.price_range?.max ?? 20000;
  const currentMaxPrice = filters.price_max ?? maxPrice;

  const SectionHeader = ({ id, label }: { id: string; label: string }) => (
    <button
      onClick={() => toggleSection(id)}
      aria-expanded={openSections[id]}
      style={{
        width: "100%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "none",
        border: "none",
        padding: "12px 0",
        cursor: "pointer",
        fontWeight: 600,
        fontSize: "0.95rem",
        color: "#111827",
        textTransform: "uppercase",
        letterSpacing: "0.05em",
      }}
    >
      <span>{label}</span>
      <span style={{ fontSize: "1rem", color: "#9ca3af", lineHeight: 1 }}>
        {openSections[id] ? "−" : "+"}
      </span>
    </button>
  );

  const CheckItem = ({ label, checked, onChange }: { label: string; checked: boolean; onChange: (c: boolean) => void }) => (
    <label style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer", padding: "6px 0", fontSize: "0.95rem", color: "#374151" }}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        style={{ width: 18, height: 18, accentColor: "#111827", flexShrink: 0, borderRadius: "4px", cursor: "pointer" }}
      />
      <span>{label}</span>
    </label>
  );

  return (
    <aside className="filter-sidebar" aria-label="Filters sidebar" style={{ fontFamily: "inherit", backgroundColor: "#fcfcfc", borderRadius: "16px", padding: "20px 24px", border: "1px solid #f0f0f0", boxShadow: "0 4px 20px rgba(0,0,0,0.03)" }}>
      {/* Mobile header */}
      <div className="d-flex justify-content-between align-items-center pb-3 border-bottom d-lg-none">
        <h2 style={{ fontSize: "1rem", fontWeight: 700, margin: 0 }}>Filters</h2>
        {onCloseMobile && (
          <button onClick={onCloseMobile} aria-label="Close filters" style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6L18 18" stroke="#374151" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        )}
      </div>

      <div style={{ paddingTop: 4 }}>

        {/* Categories */}
        {facets.categories && facets.categories.length > 0 && (
          <div style={{ borderBottom: "1px solid #f3f4f6" }}>
            <SectionHeader id="categories" label="Category" />
            {openSections.categories && (
              <div style={{ paddingBottom: 12 }}>
                {facets.categories.map((cat) => (
                  <CheckItem
                    key={cat.value}
                    label={cat.label}
                    checked={filters.categories?.includes(cat.value) || false}
                    onChange={(c) => handleCheckboxChange("categories", cat.value, c)}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Price Range */}
        {facets.price_range && (
          <div style={{ borderBottom: "1px solid #f3f4f6" }}>
            <SectionHeader id="price" label="Price" />
            {openSections.price && (
              <div style={{ paddingBottom: 16 }}>
                <input
                  type="range"
                  className="range-slider"
                  min={minPrice}
                  max={maxPrice}
                  value={localPriceMax ?? currentMaxPrice}
                  onChange={handlePriceChange}
                  aria-label="Price maximum"
                  style={{ width: "100%" }}
                />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.72rem", color: "#6b7280", marginTop: 4 }}>
                  <span>₹{minPrice.toLocaleString()}</span>
                  <span>₹{(localPriceMax ?? currentMaxPrice).toLocaleString()}</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Availability */}
        {facets.availability && (
          <div style={{ borderBottom: "1px solid #f3f4f6" }}>
            <SectionHeader id="availability" label="Availability" />
            {openSections.availability && (
              <div style={{ paddingBottom: 12 }}>
                <CheckItem
                  label={`In Stock (${facets.availability.in_stock?.count || 0})`}
                  checked={filters.in_stock === true}
                  onChange={handleStockChange}
                />
              </div>
            )}
          </div>
        )}

        {/* Discount Ranges */}
        {facets.discount_ranges && facets.discount_ranges.length > 0 && (
          <div style={{ borderBottom: "1px solid #f3f4f6" }}>
            <SectionHeader id="discount_ranges" label="Discount Range" />
            {openSections.discount_ranges && (
              <div style={{ paddingBottom: 12 }}>
                {facets.discount_ranges.map((range) => (
                  <CheckItem
                    key={range.value}
                    label={range.label}
                    checked={filters.discount_ranges?.includes(range.value) || false}
                    onChange={(c) => handleCheckboxChange("discount_ranges", range.value, c)}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Brands */}
        {facets.brands && facets.brands.length > 0 && (
          <div style={{ borderBottom: "1px solid #f3f4f6" }}>
            <SectionHeader id="brands" label="Brands" />
            {openSections.brands && (
              <div style={{ paddingBottom: 12 }}>
                {facets.brands.map((brand) => (
                  <CheckItem
                    key={brand.value}
                    label={brand.label}
                    checked={filters.brands?.includes(brand.value) || false}
                    onChange={(c) => handleCheckboxChange("brands", brand.value, c)}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Dynamic Option Facets — top-level keys in facets object (Metal, Size, Gold Purity, etc.) */}
        {(() => {
          const KNOWN_KEYS = new Set(["categories", "brands", "product_types", "availability", "discount_ranges", "price_range"]);
          const dynamicKeys = Object.keys(facets).filter((k) => !KNOWN_KEYS.has(k) && Array.isArray(facets[k]) && facets[k].length > 0);
          return dynamicKeys.map((optKey) => {
            const list = facets[optKey] as import("@/types/store").FacetOption[];
            const sectionId = `opt-${optKey.toLowerCase().replace(/\s+/g, "-")}`;
            const isOpen = openSections[sectionId] !== false;
            return (
              <div key={optKey} style={{ borderBottom: "1px solid #f3f4f6" }}>
                <SectionHeader id={sectionId} label={optKey} />
                {isOpen && (
                  <div style={{ paddingBottom: 12 }}>
                    {list.map((item: any) => (
                      <CheckItem
                        key={item.value}
                        label={item.label}
                        checked={filters.options?.[optKey]?.includes(item.value) || false}
                        onChange={(c) => handleOptionChange(optKey, item.value, c)}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          });
        })()}
      </div>
    </aside>
  );
}
