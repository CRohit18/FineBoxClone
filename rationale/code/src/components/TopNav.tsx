import React from "react";

export function TopNav() {
  return (
    <div className="text-white py-2 px-4 d-none d-md-block" style={{ backgroundColor: "#1e1e1e", fontSize: "0.75rem", letterSpacing: "0.02em", margin: "0px 25px", borderRadius: "0px 0px 30px 30px" }}>
      <div className="container-fluid d-flex justify-content-between align-items-center">
        <div>
          <span style={{ fontWeight: 500 }}>Free Shipping on All Orders</span>
        </div>
        <div className="d-flex align-items-center gap-3">
          <a href="#" className="text-white text-decoration-none hover-gold" style={{ fontWeight: 500 }}>FAQ's</a>
          <span className="text-white opacity-50">|</span>
          <a href="#" className="text-white text-decoration-none hover-gold" style={{ fontWeight: 500 }}>About Us</a>
          <span className="text-white opacity-50">|</span>
          <a href="#" className="text-white text-decoration-none hover-gold" style={{ fontWeight: 500 }}>The Fine Guide</a>
          <span className="text-white opacity-50">|</span>
          <div className="d-flex align-items-center gap-2 cursor-pointer bg-white text-dark rounded px-2 py-1" style={{ fontSize: "0.7rem", fontWeight: 600 }}>
            <svg width="16" height="12" viewBox="0 0 9 6" fill="none">
              <path d="M0 0H9V2H0V0Z" fill="#FF9933" />
              <path d="M0 2H9V4H0V2Z" fill="#FFFFFF" />
              <path d="M0 4H9V6H0V4Z" fill="#138808" />
              <circle cx="4.5" cy="3" r="0.8" fill="#000080" />
            </svg>
            India (INR)
            <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
              <path d="M1 1.5L4 4.5L7 1.5" stroke="#1f2937" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
