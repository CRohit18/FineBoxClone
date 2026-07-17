import React from "react";
import Link from "next/link";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="breadcrumb" className="breadcrumb-container my-3 px-3">
      <div className="container-fluid d-flex align-items-center flex-wrap gap-1">
        <Link href="/jewellery">Home</Link>
        {items.map((item, idx) => (
          <React.Fragment key={idx}>
            <span className="mx-1 text-muted" style={{ fontSize: "0.75rem" }}>&gt;</span>
            {item.href ? (
              <Link href={item.href}>{item.label}</Link>
            ) : (
              <span className="active" aria-current="page">
                {item.label}
              </span>
            )}
          </React.Fragment>
        ))}
      </div>
    </nav>
  );
}
