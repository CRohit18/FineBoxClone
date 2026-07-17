import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    // Always enforce the correct region_id
    searchParams.set("region_id", "reg_01KM33FTNNF688M3NWH5MNMCVW");
    
    // Set default limit if not provided
    if (!searchParams.has("limit")) {
      searchParams.set("limit", "9");
    }
    
    const medusaBackendUrl = process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || "https://dev-api.thefinebox.com";
    const publishableKey = process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || "";
    
    const medusaUrl = `${medusaBackendUrl}/store/variant-tags?${searchParams.toString()}`;
    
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
        { error: `Medusa variant-tags API error: ${response.statusText}` },
        { status: response.status }
      );
    }
    
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
