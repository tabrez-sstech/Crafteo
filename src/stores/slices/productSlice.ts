import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { RootState } from "../store";
import { API_PATH } from "../../api-services/apiPath";
import { PAGE_LIMIT } from "../../utils/constants";
import { generateHeaders, makeApiCall } from "../../api-services/makeApiCall";

// Product interface
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  discount: number;
  image: string;
  images: string[];
  category: string;
  subcategory?: string;
  brand: string;
  rating: number;
  reviews: number;
  stock: number;
  isFeatured: boolean;
  isNew: boolean;
  colors?: string[];
  sizes?: string[];
  tags?: string[];
  vendor?: {
    id: number;
    name: string;
    logo: string;
  };
  createdAt: string;
  updatedAt: string;
}

// Product state interface
interface ProductState {
  products: Product[];
  featuredProducts: Product[];
  trendingProducts: Product[];
  newArrivals: Product[];
  selectedProduct: Product | null;
  loading: boolean;
  error: boolean;
  errorMessage: string;
  limit: number;
  currentPage: number;
  totalPages: number;
  totalRecords: number;
  searchText: string;
  filters: {
    category?: string;
    priceRange?: { min: number; max: number };
    sortBy?: string;
    rating?: number;
  };
}

// Initial state
const initialState: ProductState = {
  products: [],
  featuredProducts: [],
  trendingProducts: [],
  newArrivals: [],
  selectedProduct: null,
  loading: false,
  error: false,
  errorMessage: "",
  limit: PAGE_LIMIT,
  currentPage: 1,
  totalPages: 1,
  totalRecords: 0,
  searchText: "",
  filters: {},
};

// Query params type
type QueryParams = {
  limit: number;
  page: number;
  search?: string;
  category?: string;
  sortBy?: string;
  minPrice?: number;
  maxPrice?: number;
};

/**
 * Async thunk to fetch all products
 */
export const fetchAllProducts = createAsyncThunk(
  "products/fetchAllProducts",
  async (data: any, { dispatch }) => {
    const queryParams: QueryParams = {
      limit: data.limit || PAGE_LIMIT,
      page: data.page || 1,
    };

    if (data.searchText) {
      queryParams.search = data.searchText;
    }

    if (data.category && data.category !== "all") {
      queryParams.category = data.category;
    }

    if (data.sortBy) {
      queryParams.sortBy = data.sortBy;
    }

    if (data.minPrice) {
      queryParams.minPrice = data.minPrice;
    }

    if (data.maxPrice) {
      queryParams.maxPrice = data.maxPrice;
    }

    const response = await dispatch(
      makeApiCall({
        method: "get",
        url: API_PATH.GET_ALL_PRODUCTS,
        headers: await generateHeaders("view", "view_products"),
        params: queryParams,
      })
    );

    return response.payload;
  }
);

/**
 * Async thunk to fetch single product
 */
export const fetchSingleProduct = createAsyncThunk(
  "products/fetchSingleProduct",
  async (id: number, { dispatch }) => {
    const response = await dispatch(
      makeApiCall({
        method: "get",
        url: `${API_PATH.GET_SINGLE_PRODUCT}/${id}`,
        headers: await generateHeaders("view", "view_products"),
      })
    );

    return response.payload;
  }
);

/**
 * Async thunk to fetch featured products
 */
export const fetchFeaturedProducts = createAsyncThunk(
  "products/fetchFeaturedProducts",
  async (_, { dispatch }) => {
    const response = await dispatch(
      makeApiCall({
        method: "get",
        url: API_PATH.GET_FEATURED_PRODUCTS,
        headers: await generateHeaders("view", "view_products"),
      })
    );

    return response.payload;
  }
);

/**
 * Async thunk to fetch trending products
 */
export const fetchTrendingProducts = createAsyncThunk(
  "products/fetchTrendingProducts",
  async (_, { dispatch }) => {
    const response = await dispatch(
      makeApiCall({
        method: "get",
        url: API_PATH.GET_TRENDING_PRODUCTS,
        headers: await generateHeaders("view", "view_products"),
      })
    );

    return response.payload;
  }
);

/**
 * Async thunk to fetch new arrivals
 */
export const fetchNewArrivals = createAsyncThunk(
  "products/fetchNewArrivals",
  async (_, { dispatch }) => {
    const response = await dispatch(
      makeApiCall({
        method: "get",
        url: API_PATH.GET_NEW_ARRIVALS,
        headers: await generateHeaders("view", "view_products"),
      })
    );

    return response.payload;
  }
);

/**
 * Product Slice
 */
export const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    // Set search text
    setSearchText: (state, action) => {
      state.searchText = action.payload;
    },
    // Set filters
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    // Clear filters
    clearFilters: (state) => {
      state.filters = {};
      state.searchText = "";
    },
    // Reset product state
    resetProductState: (state) => {
      state.selectedProduct = null;
      state.error = false;
      state.errorMessage = "";
    },
    // Set products manually (for temporary use)
    setProducts: (state, action) => {
      state.products = action.payload;
    },
    // Set featured products manually (for temporary use)
    setFeaturedProducts: (state, action) => {
      state.featuredProducts = action.payload;
    },
    // Set trending products manually (for temporary use)
    setTrendingProducts: (state, action) => {
      state.trendingProducts = action.payload;
    },
    // Set new arrivals manually (for temporary use)
    setNewArrivals: (state, action) => {
      state.newArrivals = action.payload;
    },
    // Set selected product manually (for temporary use)
    setSelectedProduct: (state, action) => {
      state.selectedProduct = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all products - TEMPORARILY COMMENTED
      .addCase(fetchAllProducts.pending, (state) => {
        state.loading = true;
        state.error = false;
      })
      .addCase(fetchAllProducts.fulfilled, (state, _action) => {
        // TODO: Uncomment when API integration is ready
        // const payload = action.payload as any;
        // if (
        //   payload !== undefined &&
        //   payload?.status === SUCCESS_CODE
        // ) {
        //   state.products = payload.data.data.products;
        //   state.currentPage = payload.data.data.current_page;
        //   state.limit = payload.data.data.limit;
        //   state.totalPages = payload.data.data.total_pages;
        //   state.totalRecords = payload.data.data.total_records;
        //   state.loading = false;
        //   state.error = false;
        // }
        
        // Temporary: Set loading to false
        state.loading = false;
        state.error = false;
      })
      .addCase(fetchAllProducts.rejected, (state, action) => {
        state.products = [];
        state.loading = false;
        state.error = true;
        state.errorMessage = action.error.message || "Failed to fetch products";
      })
      // Fetch single product - TEMPORARILY COMMENTED
      .addCase(fetchSingleProduct.pending, (state) => {
        state.loading = true;
        state.error = false;
      })
      .addCase(fetchSingleProduct.fulfilled, (state, _action) => {
        // TODO: Uncomment when API integration is ready
        // const payload = action.payload as any;
        // if (
        //   payload !== undefined &&
        //   payload?.status === SUCCESS_CODE
        // ) {
        //   state.selectedProduct = payload.data.data;
        //   state.loading = false;
        //   state.error = false;
        // }
        
        // Temporary: Set loading to false
        state.loading = false;
        state.error = false;
      })
      .addCase(fetchSingleProduct.rejected, (state, action) => {
        state.selectedProduct = null;
        state.loading = false;
        state.error = true;
        state.errorMessage = action.error.message || "Failed to fetch product";
      })
      // Fetch featured products - TEMPORARILY COMMENTED
      .addCase(fetchFeaturedProducts.fulfilled, (_state, _action) => {
        // TODO: Uncomment when API integration is ready
        // const payload = action.payload as any;
        // if (
        //   payload !== undefined &&
        //   payload?.status === SUCCESS_CODE
        // ) {
        //   state.featuredProducts = payload.data.data;
        // }
      })
      // Fetch trending products - TEMPORARILY COMMENTED
      .addCase(fetchTrendingProducts.fulfilled, (_state, _action) => {
        // TODO: Uncomment when API integration is ready
        // const payload = action.payload as any;
        // if (
        //   payload !== undefined &&
        //   payload?.status === SUCCESS_CODE
        // ) {
        //   state.trendingProducts = payload.data.data;
        // }
      })
      // Fetch new arrivals - TEMPORARILY COMMENTED
      .addCase(fetchNewArrivals.fulfilled, (_state, _action) => {
        // TODO: Uncomment when API integration is ready
        // const payload = action.payload as any;
        // if (
        //   payload !== undefined &&
        //   payload?.status === SUCCESS_CODE
        // ) {
        //   state.newArrivals = payload.data.data;
        // }
      });
  },
});

// Export actions
export const { 
  setSearchText, 
  setFilters, 
  clearFilters, 
  resetProductState,
  setProducts,
  setFeaturedProducts,
  setTrendingProducts,
  setNewArrivals,
  setSelectedProduct
} = productSlice.actions;

// Export selector
export const getProductsData = (state: RootState) => state.products;

// Export reducer
export default productSlice.reducer;