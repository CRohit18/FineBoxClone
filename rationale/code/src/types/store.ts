export interface Tag {
  id: string;
  name: string;
}

export interface OptionValue {
  id: string;
  value: string;
  option_id: string;
  option: {
    id: string;
    title: string;
    product_id: string;
  };
}

export interface PriceBreakdown {
  original_amount: number;
  sale_amount: number;
  currency_code: string;
  currency_symbol: string;
  discount_percent: number;
  applied_promotion_ids?: string[];
  promotion_label?: string;
  price_list_type: string;
}

export interface Variant {
  id: string;
  title: string;
  in_stock: boolean;
  thumbnail: string | null;
  hover_image: string | null;
  options: OptionValue[];
  price_breakdown: PriceBreakdown;
  tags?: Tag[];
}

export interface Product {
  id: string;
  title: string;
  subtitle: string | null;
  handle: string;
  thumbnail: string | null;
  type: string | null;
  tags: Tag[];
  variants: Variant[];
  max_qty_per_product: number;
}

export interface FacetOption {
  value: string;
  label: string;
  count?: number;
  applied_filter: boolean;
  disabled?: boolean;
  input_type: "checkbox";
}

export interface PriceRangeFacet {
  min: number;
  max: number;
  currency_code: string;
  currency_symbol: string;
  input_type: "range";
}

export interface Facets {
  categories?: FacetOption[];
  brands?: FacetOption[];
  product_types?: FacetOption[];
  availability?: {
    in_stock: FacetOption;
    out_of_stock: FacetOption;
  };
  discount_ranges?: FacetOption[];
  price_range?: PriceRangeFacet;
  [key: string]: FacetOption[] | PriceRangeFacet | Record<string, FacetOption> | undefined; // for dynamic options (e.g. Metal, Size, Plating)
}

export interface SortOption {
  value: string;
  label: string;
  applied: boolean;
}

export interface Pagination {
  total: number;
  limit: number;
  page: number;
  offset: number;
  total_pages: number;
  has_next_page: boolean;
  has_prev_page: boolean;
  next_page: number | null;
  prev_page: number | null;
}

export interface SearchResponse {
  status: string;
  code: number;
  message: string;
  data: {
    products: Product[];
    facets: Facets;
    sort?: SortOption[];
    sort_options?: SortOption[];
    pagination?: Pagination;
    total?: number;
    limit?: number;
    page?: number;
    offset?: number;
    total_pages?: number;
    has_next_page?: boolean;
    has_prev_page?: boolean;
    next_page?: number | null;
    prev_page?: number | null;
  };
  meta?: {
    duration_ms: number;
  };
}

export interface FilterState {
  sort: string;
  page: number;
  limit: number;
  categories: string[];
  brands: string[];
  product_types: string[];
  price_min?: number;
  price_max?: number;
  in_stock?: boolean;
  discount_min?: number;
  discount_max?: number;
  discount_ranges?: string[];
  options: Record<string, string[]>;
}
