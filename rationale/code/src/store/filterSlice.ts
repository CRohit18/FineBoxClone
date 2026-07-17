import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from './store';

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
  options: Record<string, string[]>;
}

const initialState: FilterState = {
  sort: '',
  page: 1,
  limit: 9,
  categories: [],
  brands: [],
  product_types: [],
  options: {},
};

export const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    setSort(state, action: PayloadAction<string>) {
      state.sort = action.payload;
    },
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    },
    setLimit(state, action: PayloadAction<number>) {
      state.limit = action.payload;
    },
    toggleCategory(state, action: PayloadAction<string>) {
      if (state.categories.includes(action.payload)) {
        state.categories = state.categories.filter((c) => c !== action.payload);
      } else {
        state.categories.push(action.payload);
      }
    },
    toggleBrand(state, action: PayloadAction<string>) {
      if (state.brands.includes(action.payload)) {
        state.brands = state.brands.filter((b) => b !== action.payload);
      } else {
        state.brands.push(action.payload);
      }
    },
    setPriceRange(state, action: PayloadAction<{ min?: number; max?: number }>) {
      state.price_min = action.payload.min;
      state.price_max = action.payload.max;
    },
    setOption(state, action: PayloadAction<{ key: string; values: string[] }>) {
      state.options[action.payload.key] = action.payload.values;
    },
    resetFilters(state) {
      state.sort = '';
      state.page = 1;
      state.limit = 9;
      state.categories = [];
      state.brands = [];
      state.product_types = [];
      state.price_min = undefined;
      state.price_max = undefined;
      state.in_stock = undefined;
      state.discount_min = undefined;
      state.discount_max = undefined;
      state.options = {};
    },
  },
});

export const {
  setSort,
  setPage,
  setLimit,
  toggleCategory,
  toggleBrand,
  setPriceRange,
  setOption,
  resetFilters,
} = filterSlice.actions;

export const selectFilter = (state: RootState) => state.filter;

export default filterSlice.reducer;
