import React from "react";

export function Footer() {
  const footerLinks = [
    {
      title: "Categories",
      links: [
        { label: "Shop All", href: "/jewellery" },
        { label: "Rings", href: "/jewellery?product_type[]=Ring" },
        { label: "Earrings", href: "/jewellery/earrings" },
        { label: "Necklaces", href: "/jewellery?product_type[]=Necklace" },
        { label: "Bracelets", href: "/jewellery?product_type[]=Bracelet" },
        { label: "Sets", href: "/jewellery?product_type[]=Set" },
      ],
    },
    {
      title: "Collections",
      links: [
        { label: "The Winged Edit", href: "/collections/winged-edit" },
        { label: "The Morphe Edit", href: "/collections/morphe-edit" },
        { label: "Pearl Muse Classics", href: "/collections/pearl-muse-classics" },
        { label: "Fine Aura Edit", href: "/collections/fine-aura-edit" },
        { label: "Eternate", href: "/collections/eternate" },
      ],
    },
    {
      title: "Information",
      links: [
        { label: "Terms of Service", href: "#" },
        { label: "Return & Refund", href: "#" },
        { label: "Shipping", href: "#" },
        { label: "Cancellation", href: "#" },
        { label: "Privacy Policy", href: "#" },
        { label: "Payment Policy", href: "#" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Us", href: "#" },
        { label: "Contact Us", href: "#" },
        { label: "FAQ's", href: "#" },
        { label: "News & Blogs", href: "#" },
        { label: "Disclaimer", href: "#" },
        { label: "Cookie Policy", href: "#" },
      ],
    },
  ];

  return (
    <footer style={{ backgroundColor: "#212121", color: "#f8f9fa", position: "relative", overflow: "hidden", borderTopLeftRadius: "24px", borderTopRightRadius: "24px", paddingTop: "60px", paddingBottom: "24px", marginTop: "auto" }}>
      {/* Background Watermark */}
      <div style={{ position: "absolute", bottom: "-20px", left: "0", width: "100%", textAlign: "center", fontSize: "16vw", fontWeight: 800, color: "rgba(255, 255, 255, 0.03)", lineHeight: 0.8, pointerEvents: "none", zIndex: 0, whiteSpace: "nowrap" }}>
        thefinebox
      </div>

      <div className="container-fluid px-4 px-md-5" style={{ position: "relative", zIndex: 1 }}>
        <div className="row g-5 mb-5">
          {/* Brand Info */}
          <div className="col-lg-4 col-md-12">
            <h2 className="fw-bold mb-4" style={{ fontSize: "2.5rem", letterSpacing: "-0.02em" }}>
              thefinebox
            </h2>
            <p style={{ color: "#d1d5db", fontSize: "0.85rem", lineHeight: "1.7", maxWidth: "400px", marginBottom: "24px" }}>
              From quiet everyday elegance to pieces that make a statement, our jewellery is built to move with you, morning to midnight. At The Fine Box, we believe what's underneath matters just as much as what catches the eye. That's why every piece starts with 925 sterling silver and earns its glow through genuine 18K gold vermeil plating — not shortcuts, not flash. Just jewellery worth keeping.
            </p>
            
            <div className="d-flex align-items-center mb-4" style={{ color: "#d1d5db", fontSize: "0.85rem" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="me-2">
                <rect x="2" y="4" width="20" height="16" rx="2" ry="2"></rect>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
              </svg>
              info@thefinebox.com
            </div>

            {/* Social Icons */}
            <div className="d-flex gap-3">
              {['Facebook', 'Instagram', 'Twitter'].map((social, i) => (
                <a key={i} href="#" style={{ width: 32, height: 32, backgroundColor: "#db4a66", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", textDecoration: "none" }}>
                  {social === 'Facebook' && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                  )}
                  {social === 'Instagram' && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                  )}
                  {social === 'Twitter' && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {footerLinks.map((col, idx) => (
            <div key={idx} className="col-lg-2 col-md-3 col-6">
              <h5 className="text-white mb-4" style={{ fontSize: "0.95rem", fontWeight: 500 }}>
                {col.title}
              </h5>
              <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
                {col.links.map((link, lidx) => (
                  <li key={lidx}>
                    <a href={link.href} style={{ color: "#d1d5db", textDecoration: "none", fontSize: "0.85rem", transition: "color 0.2s" }} className="hover-white">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="d-flex flex-column flex-md-row align-items-center justify-content-between pt-3" style={{ borderTop: "1px solid rgba(255, 255, 255, 0.1)" }}>
          <span style={{ color: "#9ca3af", fontSize: "0.8rem" }}>
            © 2026 thefinebox All Rights Reserved
          </span>
          
          <div className="d-flex align-items-center gap-2 mt-3 mt-md-0">
            {/* Payment icons placeholder (Using text blocks for demo matching) */}
            {['VISA', 'Mastercard', 'Maestro', 'PayPal', 'GPay', 'Apple Pay', 'Amazon'].map((pay, i) => (
              <div key={i} style={{ backgroundColor: "#fff", color: "#000", padding: "2px 6px", borderRadius: "3px", fontSize: "0.6rem", fontWeight: "bold" }}>
                {pay}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Buttons */}
      <div style={{ position: "fixed", bottom: "20px", right: "20px", display: "flex", flexDirection: "column", gap: "10px", zIndex: 9999 }}>
        <button style={{ width: 44, height: 44, backgroundColor: "#2d2d6d", borderRadius: "50%", border: "none", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(0,0,0,0.15)" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
        </button>
        <button style={{ width: 44, height: 44, backgroundColor: "#2d2d6d", borderRadius: "50%", border: "none", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(0,0,0,0.15)" }}>
          {/* WhatsApp icon */}
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
        </button>
      </div>

    </footer>
  );
}
