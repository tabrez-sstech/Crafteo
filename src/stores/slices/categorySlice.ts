import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { RootState } from "../store";
import { API_PATH } from "../../api-services/apiPath";
import { SUCCESS_CODE } from "../../utils/constants";
import { generateHeaders, makeApiCall } from "../../api-services/makeApiCall";

// Define API response interface
interface CategoryApiResponse {
  status: number;
  data: {
    data: Category[];
  };
}

// Category interface
export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parentId?: number;
  subcategories?: Category[];
  productCount: number;
  isActive: boolean;
}

// Category state interface
interface CategoryState {
  categories: Category[];
  selectedCategory: Category | null;
  loading: boolean;
  error: boolean;
  errorMessage: string;
}

// Initial state
const initialState: CategoryState = {
  categories: [],
  selectedCategory: null,
  loading: false,
  error: false,
  errorMessage: "",
};

/**
 * Async thunk to fetch all categories
 */
export const fetchAllCategories = createAsyncThunk(
  "categories/fetchAllCategories",
  async (_, { dispatch }) => {
    const response = await dispatch(
      makeApiCall({
        method: "get",
        url: API_PATH.GET_ALL_CATEGORIES,
        headers: await generateHeaders("view", "view_categories"),
      })
    );

    return response.payload;
  }
);

/**
 * Async thunk to fetch products by category
 */
export const fetchCategoryProducts = createAsyncThunk(
  "categories/fetchCategoryProducts",
  async (categoryId: number, { dispatch }) => {
    const response = await dispatch(
      makeApiCall({
        method: "get",
        url: `${API_PATH.GET_CATEGORY_PRODUCTS}/${categoryId}/products`,
        headers: await generateHeaders("view", "view_products"),
      })
    );

    return response.payload;
  }
);

/**
 * Category Slice
 */
export const categorySlice = createSlice({
  name: "categories",
  initialState,
  reducers: {
    // Set selected category
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    // Clear selected category
    clearSelectedCategory: (state) => {
      state.selectedCategory = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all categories
      .addCase(fetchAllCategories.pending, (state) => {
        state.loading = true;
        state.error = false;
      })
      .addCase(fetchAllCategories.fulfilled, (state, action) => {
        const payload = action.payload as CategoryApiResponse;
        if (
          payload !== undefined &&
          payload?.status === SUCCESS_CODE
        ) {
          state.categories = payload.data.data;
          state.loading = false;
          state.error = false;
        }
      })
      .addCase(fetchAllCategories.rejected, (state, action) => {
        state.categories = [];
        state.loading = false;
        state.error = true;
        state.errorMessage =
          action.error.message || "Failed to fetch categories";
      })
      // Fetch category products
      .addCase(fetchCategoryProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCategoryProducts.fulfilled, (state, action) => {
        const payload = action.payload as CategoryApiResponse;
        if (
          payload !== undefined &&
          payload?.status === SUCCESS_CODE
        ) {
          state.loading = false;
        }
      })
      .addCase(fetchCategoryProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = true;
        state.errorMessage =
          action.error.message || "Failed to fetch category products";
      });
  },
});

// Export actions
export const { setSelectedCategory, clearSelectedCategory } =
  categorySlice.actions;

// Export selector
export const getCategoriesData = (state: RootState) => state.categories;

// Export reducer
export default categorySlice.reducer;