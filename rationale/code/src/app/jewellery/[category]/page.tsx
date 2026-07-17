import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ProductListing } from "@/components/ProductListing";
import { ProductListingSkeleton } from "@/components/ProductListingSkeleton";

const CATEGORY_MAP: Record<string, { title: string; type?: string; catId?: string; desc: string }> = {
  earrings: { 
    title: "Earrings", 
    catId: "pcat_01KM33FV4GRJY999KJPBM2J8JH", 
    desc: "Discover handcrafted 925 silver studs, hoops, drop, and vanki earrings. 18K gold plated, nickel-safe, and hypoallergenic with a 1-year plating warranty." 
  },
  rings: { 
    title: "Rings", 
    type: "Ring", 
    desc: "Discover handcrafted 925 silver rings. 18K gold plated, nickel-safe, and hypoallergenic." 
  },
  necklaces: { 
    title: "Necklaces", 
    type: "Necklace", 
    desc: "Discover handcrafted 925 silver necklaces. 18K gold plated, nickel-safe, and hypoallergenic." 
  },
  bracelets: { 
    title: "Bracelets", 
    type: "Bracelet", 
    desc: "Discover handcrafted 925 silver bracelets. 18K gold plated, nickel-safe, and hypoallergenic." 
  },
  sets: { 
    title: "Sets", 
    type: "Set", 
    desc: "Discover handcrafted 925 silver jewellery sets. 18K gold plated, nickel-safe, and hypoallergenic." 
  },
};

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const p = await params;
  const slug = p.category.toLowerCase();
  const cat = CATEGORY_MAP[slug];
  const title = cat ? cat.title : slug.charAt(0).toUpperCase() + slug.slice(1);
  const desc = cat ? cat.desc : `Explore our ${title} collection. Handcrafted 925 silver jewellery.`;
  
  return {
    title: `${title} Collection | The Fine Box`,
    description: desc,
    alternates: { canonical: `http://localhost:3000/jewellery/${slug}` },
    openGraph: {
      title: `${title} Collection | The Fine Box`,
      description: desc,
      url: `http://localhost:3000/jewellery/${slug}`,
      type: "website",
    }
  };
}

export default async function DynamicCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const p = await params;
  const slug = p.category.toLowerCase();
  const cat = CATEGORY_MAP[slug];
  
  const title = cat ? cat.title : slug.charAt(0).toUpperCase() + slug.slice(1);
  // If it's a known mapped category with a type or ID, use those. 
  // Otherwise default the initial product type to the title (e.g. "Anklets" -> "Anklets")
  const productType = cat?.type ? cat.type : (!cat?.catId ? title : undefined);
  const categoryId = cat?.catId;

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `http://localhost:3000/jewellery/${slug}#webpage`,
        "url": `http://localhost:3000/jewellery/${slug}`,
        "name": `${title} Collection | The Fine Box`,
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "http://localhost:3000/",
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Jewellery",
            "item": "http://localhost:3000/jewellery",
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": title,
            "item": `http://localhost:3000/jewellery/${slug}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />
      <div className="container-fluid px-3 py-3">
        <Suspense fallback={<ProductListingSkeleton />}>
          <ProductListing
            title={title}
            isVariantTag={false}
            initialProductType={productType}
            initialCategoryFilter={categoryId}
            redirectOnCategoryRemove="/jewellery"
          />
        </Suspense>
      </div>
    </>
  );
}
