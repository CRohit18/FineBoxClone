# FineBoxClone

An optimized, premium e-commerce product discovery and listing application built using **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Redux Toolkit (RTK Query)**, and **Bootstrap 5 / Sass**. 

This repository showcases best practices in frontend performance, responsive design, search engine optimization (SEO), accessibility (WCAG 2.1), and robust state management.

---

## 🚀 Key Engineering Highlights

### 1. Performance & Core Web Vitals Optimization
* **LCP (Largest Contentful Paint) Fix**: Above-the-fold images inside the product listing grid were originally lazy-loaded, degrading performance. The app now detects the first row of products (indices 0 to 3) and applies the `priority` property to Next.js `<Image>`, generating preloading hints to download images in parallel with the HTML.
* **CLS (Cumulative Layout Shift) Prevention**: Configured explicit image dimensions and layouts with custom loading skeletons to ensure grid layouts remain stable while assets load.
* **Dart Sass Silencing**: Configured `silenceDeprecations: ["legacy-js-api", "import"]` inside `next.config.mjs` to keep Webpack builds clean and fast.

### 2. Advanced SEO & Schema Markup
* **Dynamic Metadata**: Fully dynamic `<title>`, `<meta name="description">`, and Open Graph properties compiled via a `CATEGORY_MAP` resolving raw slugs into customer-ready titles.
* **Structured Data (JSON-LD)**: Schema.org `@graph` integration containing validated `CollectionPage` and `BreadcrumbList` specifications injected directly into server components.
* **Canonical URL Rules**: Applied absolute canonical links pointing to standard clean paths (e.g., `/jewellery/earrings`), preventing Google search engines from penalizing the site for duplicate content due to query parameters (`?sort=...`, `?price_min=...`).

### 3. Responsive & Accessible (a11y) Design
* **Adaptive Columns**: The page scales dynamically across breakpoints: mobile view collapses categories into a side drawer and displays a 2-column card grid, while desktop view shows a permanent left sidebar for filtering alongside a 3-column grid.
* **Nested Interactive Controls Violation Fixed**: Re-engineered `ProductCard` components to resolve a critical Axe accessibility warning where the card `Link` wrapper nested an "Add to Cart" `<button>`, breaking screen reader behaviors. They now occupy valid peer relationships in the DOM.
* **Color Contrast & ARIA Labels**: Fixed contrast violations on fallback prices by updating color tags to compliant shades (`#6b7280`), and added descriptive `aria-label` properties to input controls.

### 4. Robust State Synchronization
* **URL Search Params as Single Source of Truth**: Removed redundant local React states inside filters that created race conditions. Filter changes trigger a `router.replace` updating search parameters in the URL, resetting pagination to `page=1` automatically to avoid data duplication during infinite scroll fetching.
* **Observer Cleanups**: Attached an explicit `.disconnect()` cleanup to the infinite-scroll `IntersectionObserver` to prevent memory leaks on component unmount.
* **Scalable Dynamic Routing**: Replaced rigid, static folders with Next.js dynamic routing (`/jewellery/[category]`) utilizing a metadata dictionary mapping to Medusa backend ID slugs dynamically.

### 5. Secure Backend API Proxy
* **Token Shielding**: Created Next.js API Routes in `src/app/api/search/route.ts` and `src/app/api/variant-tags/route.ts` to act as a secure backend proxy, forwarding search and filtering queries to the private Medusa API while keeping the publishable API key safely on the server side.
* **Strict Type Safety**: Fully typed models, removing `any` annotations and mapping Medusa payloads to strict TypeScript interfaces.

---

## 📂 Directory Structure

The core application code is located inside the [rationale/code](file:///c:/Projects/FineBoxClone/rationale/code) folder:

```text
rationale/code/
├── public/                # Static public assets (logos, icons)
└── src/
    ├── app/               # Next.js App Router folders
    │   ├── api/           # API routes (search and variant-tags proxies)
    │   ├── jewellery/     # Dynamic catalog pages (/jewellery/[category])
    │   ├── new-arrivals/  # New arrivals category route page
    │   ├── globals.scss   # Global SCSS stylesheets & variables
    │   ├── layout.tsx     # Root Layout, font loading, global styling
    │   └── page.tsx       # Landing page entry point redirect
    ├── components/        # Shared components (NavBar, FilterSidebar, ProductCard, ProductListing, etc.)
    ├── store/             # Redux Toolkit store, provider, RTK Query API slices
    └── types/             # Strict TypeScript definitions for state and API payloads
```

---

## 🛠️ Getting Started

To run the application locally, follow these steps:

### Prerequisites
- **Node.js**: `v18.x` or higher (compatible with React 19 / Next.js 15)
- **NPM** or **Yarn**

### Installation
1. Navigate to the code directory:
   ```bash
   cd rationale/code
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Copy `.env.example` to `.env.local` (or configure it on your hosting environment):
   ```bash
   cp .env.example .env.local
   ```
   Ensure the variables point to the target backend:
   ```env
   NEXT_PUBLIC_MEDUSA_BACKEND_URL=https://dev-api.thefinebox.com
   NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY=pk_689b299f119f87bf5ff5512af0a999921f60f74dbfe4df405689281bcb3848ac
   ```

### Running the App
* **Development Server**: Run `npm run dev` to start a local server at `http://localhost:3000`.
* **Production Build**: Run `npm run build` to generate the production-ready bundle.
* **Production Start**: Run `npm run start` to serve the compiled application.
