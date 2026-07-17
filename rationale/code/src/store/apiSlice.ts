import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { SearchResponse } from "@/types/store";

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  endpoints: (builder) => ({
    getSearchProducts: builder.query<SearchResponse, string>({
      query: (queryString) => `/search${queryString ? `?${queryString}` : ""}`,
    }),
    getVariantTagProducts: builder.query<SearchResponse, string>({
      query: (queryString) => `/variant-tags${queryString ? `?${queryString}` : ""}`,
    }),
  }),
});

export const { useGetSearchProductsQuery, useGetVariantTagProductsQuery } = apiSlice;
