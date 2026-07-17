# AI Usage Log

> **Note on AI Usage:** Throughout this assessment, AI (Antigravity/Claude 3.5 Sonnet equivalent) was utilized primarily as a sophisticated autocomplete and scaffolding tool. Instead of blindly accepting large blocks of generated code, prompts were scoped to specific architectural problems, and the outputs were critically audited for Next.js 15 App Router compatibility, React synchronization issues, and strict TypeScript adherence. 

---

## Task 1 — Lighthouse & Core Web Vitals
**Tool:** Antigravity AI
**Prompt:** "Audit the product listing rendering flow in `ProductListing.tsx`. Generate a strategy to optimize the LCP (Largest Contentful Paint) specifically for the above-the-fold elements in a Next.js 15 App Router context without breaking the infinite scrolling pagination logic."
**Output:** The AI suggested applying `priority={true}` universally to all images inside `ProductCard.tsx` to speed up the LCP.
**Decision:** **Modified**
**Reason:** Universally applying `priority={true}` to all cards in an infinite scroll list is a severe anti-pattern that defeats the purpose of lazy loading and overloads the initial network request waterfall. I rejected the universal application and modified the implementation to pass a `priority={index < 4}` prop down from the `ProductListing.tsx` map loop, ensuring only the top row of images receives the preload hints.

## Task 2 — SEO Implementation
**Tool:** Antigravity AI
**Prompt:** "Generate the JSON-LD `BreadcrumbList` and `CollectionPage` structured data objects for a dynamic Next.js route located at `/jewellery/[category]/page.tsx`. Ensure the breadcrumbs properly interpolate the dynamic category slug."
**Output:** The AI provided a standard JSON-LD schema but attempted to use the raw, unformatted URL slug (e.g., "new-arrivals") directly as the Breadcrumb Name in the schema.
**Decision:** **Modified**
**Reason:** Using unformatted slugs like `new-arrivals` or `rings` directly in structured data hurts SEO presentation. I modified the AI's output by introducing a `CATEGORY_MAP` dictionary that resolves raw slugs to properly capitalized human-readable titles (e.g., "New Arrivals") and distinct description texts before injecting them into the Schema.org payload.

## Task 3 — Responsive Design & Accessibility
**Tool:** Antigravity AI
**Prompt:** "Analyze `ProductCard.tsx`. We have an 'Add to Cart' button nested inside a wrapper component. How do we resolve the WCAG 2.1 Axe violation for nested interactive controls while maintaining the visual layout?"
**Output:** The AI correctly identified that an HTML `<button>` cannot be nested inside an anchor `<a>` tag. It suggested removing the parent `<Link>` wrapper entirely and replacing it with an `onClick` JavaScript router push on a `<div>`.
**Decision:** **Rejected & Rewritten**
**Reason:** While replacing the anchor with a `div + onClick` solves the strict HTML nesting violation, it severely damages accessibility and SEO, as screen readers and crawlers no longer recognize the product card as a navigatable hyperlink. Instead of accepting the AI's approach, I manually re-architected the DOM structure so that only the product image and product title are wrapped in explicit `<Link>` tags, leaving the cart button as a valid, semantic peer element.

## Task 4 — Code Review & Optimization
**Tool:** Antigravity AI
**Prompt:** "Review the state synchronization logic between `FilterSidebar.tsx` and `ProductListing.tsx`. Identify any race conditions occurring when RTK Query fetches data while the user rapidly toggles filters."
**Output:** The AI successfully identified a high-severity state synchronization bug: the sidebar maintained a local `useState` array for filters, causing it to drift from the actual URL `searchParams`.
**Decision:** **Accepted**
**Reason:** The AI's analysis was spot on. Maintaining local component state for filters alongside URL parameters is a known anti-pattern in e-commerce that leads to infinite scroll arrays appending duplicated data. I accepted the architectural advice and refactored the application to treat the URL as the absolute single source of truth (`router.replace`), completely eliminating the race condition.

## Task 5 — API Integration & Security
**Tool:** Antigravity AI
**Prompt:** "Refactor store.ts TypeScript definitions to perfectly align with the Medusa Search API payload without using the 'any' keyword."
**Output:** The AI generated a strict interface using union types: `[key: string]: FacetOption[] | PriceRangeFacet | Record<string, FacetOption> | undefined`.
**Decision:** **Accepted**
**Reason:** The use of `any` disables the TypeScript compiler and masks potential runtime errors. The AI's proposed union types accurately reflect the unpredictability of the Medusa API's dynamic option facets (e.g., Gold Purity, Metal type) while enforcing rigorous compile-time checks on the frontend. 

## Bonus — App Router Scalability & Refactoring
**Tool:** Antigravity AI
**Prompt:** "The current codebase has 5 hardcoded static folders (`/rings`, `/earrings`, `/necklaces`, etc.). Generate a dynamic Next.js App Router pattern to replace these so the application can support an infinite amount of categories without requiring new deployments."
**Output:** AI generated a dynamic route structure `[category]/page.tsx` and proposed a generic API fetch inside it.
**Decision:** **Modified**
**Reason:** The AI's solution failed to account for category-specific backend metadata (like `initialCategoryFilter="pcat_01..."` used for earrings). I modified the AI's generic dynamic route to include a structured metadata mapping system. This ensures the frontend retains dynamic scalability while perfectly mapping to specific Medusa Backend IDs.
