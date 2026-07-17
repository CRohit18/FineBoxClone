import React from "react";

export function ProductListingSkeleton() {
  return (
    <div className="container-fluid px-3 py-3" style={{ opacity: 0.7, animation: "pulse 2s infinite", minHeight: "100vh" }}>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.7; }
          50% { opacity: 0.4; }
        }
      `}</style>
      {/* Banner Skeleton */}
      <div
        style={{
          background: "#e5e7eb",
          minHeight: 160,
          borderRadius: 16,
          marginBottom: 32,
        }}
      ></div>

      <div className="row">
        {/* Sidebar Skeleton */}
        <div className="col-lg-3 d-none d-lg-block pe-lg-5">
          <div style={{ height: 400, background: "#f3f4f6", borderRadius: 16 }}></div>
        </div>

        {/* Grid Skeleton */}
        <div className="col-lg-9 col-12">
          {/* Toolbar Skeleton */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div style={{ width: 200, height: 24, background: "#f3f4f6", borderRadius: 4 }}></div>
            <div style={{ width: 150, height: 24, background: "#f3f4f6", borderRadius: 4 }}></div>
          </div>
          
          <div className="row g-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="col-6 col-md-4">
                <div style={{ paddingBottom: "120%", background: "#f3f4f6", borderRadius: 8, marginBottom: 12 }}></div>
                <div style={{ width: "80%", height: 16, background: "#f3f4f6", borderRadius: 4, marginBottom: 8 }}></div>
                <div style={{ width: "40%", height: 16, background: "#f3f4f6", borderRadius: 4 }}></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
