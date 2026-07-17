import { NextRequest, NextResponse } from "next/server";
import { SearchResponse } from "@/types/store";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    // Enforce the correct region_id (hard‑coded as required by the assessment)
    searchParams.set("region_id", "reg_01KM33FTNNF688M3NWH5MNMCVW");

    // Set sensible defaults for pagination
    if (!searchParams.has("limit")) {
      searchParams.set("limit", "9");
    }
    if (!searchParams.has("page")) {
      searchParams.set("page", "1");
    }

    // Sanitize numeric parameters (limit, page, price range)
    const numericKeys = ["limit", "page", "price_min", "price_max"];
    numericKeys.forEach((key) => {
      const val = searchParams.get(key);
      if (val && isNaN(Number(val))) {
        // Remove invalid numeric values
        searchParams.delete(key);
      }
    });

    // Forward any additional query parameters to Medusa unchanged
    const medusaBackendUrl =
      process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL ||
      "https://dev-api.thefinebox.com";
    const publishableKey =
      process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || "";

    const medusaUrl = `${medusaBackendUrl}/store/search?${searchParams.toString()}`;

    const response = await fetch(medusaUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "x-publishable-api-key": publishableKey,
      },
      next: { revalidate: 0 },
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: `Medusa search API error: ${response.statusText}` },
        { status: response.status, headers: { "Cache-Control": "no-store" } }
      );
    }

    const data: SearchResponse = await response.json();
    return NextResponse.json(data, {
      headers: { "Cache-Control": "s-maxage=60, stale-while-revalidate=30" },
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
