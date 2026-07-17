"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

const TOP_NAV = [
  { label: "New Arrival", href: "/new-arrivals" },
  { label: "Bestseller", href: "/new-arrivals?tag=best-seller" },
  { label: "Rings", href: "/jewellery/rings" },
  { label: "Earrings", href: "/jewellery/earrings" },
  { label: "Necklaces", href: "/jewellery/necklaces" },
  { label: "Bracelets", href: "/jewellery/bracelets" },
  { label: "Sets", href: "/jewellery/sets" },
  {
    label: "Collections",
    href: "/collections",
    dropdown: [
      { label: "The Winged Edit", href: "/collections/winged-edit" },
      { label: "The Morphe Edit", href: "/collections/morphe-edit" },
      { label: "Pearl Muse Classics", href: "/collections/pearl-muse-classics" },
      { label: "Fine Aura Edit", href: "/collections/fine-aura-edit" },
      { label: "Eternate", href: "/collections/eternate" },
    ]
  },
];

export function NavBar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileJewOpen, setMobileJewOpen] = useState(false);
  const [desktopJewHover, setDesktopJewHover] = useState(false);

  const isCollActive = pathname.startsWith("/collections");

  const isTabActive = (item: { href: string; label: string }) => {
    const [itemPath, itemQuery] = item.href.split("?");
    const currentCats = searchParams.getAll("category_id[]");
    const currentProductTypes = searchParams.getAll("product_type[]");

    // If on main jewellery page, check if a single matching product_type or category is selected
    if (pathname === "/jewellery") {
      const typeMap: Record<string, string> = {
        "Rings": "Ring",
        "Earrings": "Earring",
        "Necklaces": "Necklace",
        "Bracelets": "Bracelet",
        "Sets": "Set"
      };
      const catMap: Record<string, string> = {
        "Rings": "cat_01KKT3B3G7QXNYNJTX7ZXHZ5S3",
        "Necklaces": "cat_01KKT3B3G7QXNYNJTX7ZNHL5K2",
        "Bracelets": "cat_01KKT3B3G7QXNYNJTX7ZNHB5G6",
        "Sets": "cat_01KKT3B3G7QXNYNJTX7ZR7MZEP"
      };

      const hasOnlyOneFilter = (currentCats.length + currentProductTypes.length) === 1;

      if (hasOnlyOneFilter) {
        if (currentProductTypes.length === 1 && currentProductTypes[0] === typeMap[item.label]) {
          return true;
        }
        if (currentCats.length === 1 && currentCats[0] === catMap[item.label]) {
          return true;
        }
      }
    }

    if (pathname !== itemPath) return false;

    if (itemQuery) {
      const params = new URLSearchParams(itemQuery);
      const itemTag = params.get("tag");

      if (itemTag) {
        return searchParams.get("tag") === itemTag;
      }
    } else {
      if (itemPath === "/new-arrivals") {
        return !searchParams.has("tag");
      }
      if (itemPath.startsWith("/jewellery")) {
        return currentCats.length === 0 && currentProductTypes.length === 0;
      }
    }
    return true;
  };

  return (
    <nav className="navbar navbar-expand-lg bg-white sticky-top py-3 py-lg-4 px-3" style={{ zIndex: 900, borderBottom: "1px solid #f1f1f1" }}>
      <div className="container-fluid d-flex justify-content-between align-items-center">

        {/* Mobile hamburger */}
        <button
          className="navbar-toggler border-0 p-0 d-lg-none"
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M3 6H21M3 12H21M3 18H21" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        {/* Brand */}
        <Link href="/jewellery" className="navbar-brand m-0 p-0 d-flex align-items-center">
          <span className="fs-3 fw-bold text-dark logo-text" style={{ letterSpacing: "-0.02em", color: "#2d2d6d !important" }}>
            thefinebox
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="d-none d-lg-flex align-items-center justify-content-center flex-grow-1" style={{ gap: "24px" }}>
          {TOP_NAV.map((item, idx) => {
            if (!item.dropdown) {
              const isActive = isTabActive(item);
              return (
                <Link
                  key={idx}
                  href={item.href}
                  className="nav-link p-0 text-capitalize fw-normal"
                  style={{ 
                    fontSize: "0.95rem", 
                    color: isActive ? "#d94d5d" : "#374151",
                    borderBottom: isActive ? "2px solid #d94d5d" : "2px solid transparent",
                    paddingBottom: "8px !important",
                    transition: "all 0.2s"
                  }}
                >
                  {item.label}
                </Link>
              );
            }

            // Collections with dropdown
            return (
              <div
                key={idx}
                style={{ position: "relative" }}
                onMouseEnter={() => setDesktopJewHover(true)}
                onMouseLeave={() => setDesktopJewHover(false)}
              >
                <Link
                  href={item.href}
                  className={`nav-link p-0 text-capitalize fw-normal d-flex align-items-center gap-1 ${isCollActive ? 'active' : ''}`}
                  style={{ 
                    fontSize: "0.95rem", 
                    color: isCollActive ? "#d94d5d" : "#374151",
                    borderBottom: isCollActive ? "2px solid #d94d5d" : "2px solid transparent",
                    paddingBottom: "8px !important",
                    transition: "all 0.2s"
                  }}
                >
                  {item.label}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" style={{ transition: "transform 0.2s", transform: desktopJewHover ? "rotate(180deg)" : "rotate(0deg)" }}>
                    <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>

                {/* Dropdown panel */}
                {desktopJewHover && (
                  <div
                    style={{
                      position: "absolute",
                      top: "100%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      background: "#fff",
                      borderRadius: 6,
                      boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
                      padding: "8px 0",
                      minWidth: 180,
                      zIndex: 1000,
                      animation: "fadeDropdown 0.15s ease",
                    }}
                  >
                    {item.dropdown.map((sub, si) => (
                      <Link
                        key={si}
                        href={sub.href}
                        onClick={() => setDesktopJewHover(false)}
                        style={{
                          display: "block",
                          padding: "12px 18px",
                          fontSize: "0.85rem",
                          fontWeight: 400,
                          color: pathname === sub.href ? "#d94d5d" : "#4b5563",
                          textDecoration: "none",
                          borderBottom: si !== item.dropdown!.length - 1 ? "1px solid #f3f4f6" : "none",
                          transition: "background 0.15s, color 0.15s",
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = "#fafafa"; e.currentTarget.style.color = "#d94d5d"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = pathname === sub.href ? "#d94d5d" : "#4b5563"; }}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Action Icons: Profile, Search, Heart, Bag */}
        <div className="d-flex align-items-center gap-3 gap-md-4">
          <button className="btn border-0 p-0 d-none d-md-flex align-items-center hover-icon" aria-label="Profile">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M20 21C20 18.2386 16.4183 16 12 16C7.58172 16 4 18.2386 4 21" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="12" cy="7" r="4" stroke="#374151" strokeWidth="1.5" />
            </svg>
          </button>
          
          <button className="btn border-0 p-0 d-flex align-items-center hover-icon" aria-label="Search">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="7" stroke="#374151" strokeWidth="1.5" />
              <path d="M20 20L16 16" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>

          <button className="btn border-0 p-0 d-flex align-items-center hover-icon" aria-label="Wishlist">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <button className="btn border-0 p-0 d-flex align-items-center position-relative hover-icon" aria-label="Shopping bag">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M6 2L3 6V20C3 20.5304 3.21071 21.0391 3.58579 21.4142C3.96086 21.7893 4.46957 22 5 22H19C19.5304 22 20.0391 21.7893 20.4142 21.4142C20.7893 21.0391 21 20.5304 21 20V6L18 2H6Z" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M3 6H21" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M16 10C16 11.0609 15.5786 12.0783 14.8284 12.8284C14.0783 13.5786 13.0609 14 12 14C10.9391 14 9.92172 13.5786 9.17157 12.8284C8.42143 12.0783 8 11.0609 8 10" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-circle d-flex align-items-center justify-content-center" style={{ width: "16px", height: "16px", fontSize: "0.6rem", background: "#d94d5d", color: "white" }}>
              0
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
          style={{ backdropFilter: "blur(4px)", zIndex: 1050 }}
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="bg-white h-100 p-4 d-flex flex-column"
            style={{ maxWidth: "300px", width: "75vw" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="d-flex justify-content-between align-items-center mb-4">
              <span className="fs-5 fw-bold text-dark logo-text">thefinebox</span>
              <button className="btn border-0 p-0" onClick={() => setMobileMenuOpen(false)}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="M18 6L6 18M6 6L18 18" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <ul className="list-unstyled d-flex flex-column gap-1 mb-4">
              {TOP_NAV.map((item, idx) => {
                if (!item.dropdown) {
                  return (
                    <li key={idx}>
                      <Link
                        href={item.href}
                        className="text-dark text-decoration-none fw-semibold text-capitalize d-block py-2"
                        style={{ fontSize: "0.95rem" }}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                }
                return (
                  <li key={idx}>
                    <button
                      className="btn border-0 p-0 d-flex justify-content-between align-items-center w-100 text-dark fw-semibold text-capitalize py-2"
                      style={{ fontSize: "0.95rem" }}
                      onClick={() => setMobileJewOpen(!mobileJewOpen)}
                    >
                      {item.label}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{ transition: "transform 0.2s", transform: mobileJewOpen ? "rotate(180deg)" : "none" }}>
                        <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </button>
                    {mobileJewOpen && (
                      <ul className="list-unstyled ps-3 mt-1 d-flex flex-column gap-1">
                        {item.dropdown.map((sub, si) => (
                          <li key={si}>
                            <Link
                              href={sub.href}
                              className="text-decoration-none d-block py-1"
                              style={{ fontSize: "0.85rem", color: pathname === sub.href ? "#d94d5d" : "#374151" }}
                              onClick={() => { setMobileMenuOpen(false); setMobileJewOpen(false); }}
                            >
                              {sub.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}

      <style jsx global>{`
        .logo-text { font-family: 'Outfit', sans-serif; color: #201a4e; }
        .hover-icon:hover svg path,
        .hover-icon:hover svg circle { stroke: #d94d5d !important; }
        .nav-link:hover { color: #d94d5d !important; }
        @keyframes fadeDropdown {
          from { opacity: 0; transform: translateX(-50%) translateY(4px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
      `}</style>
    </nav>
  );
}
