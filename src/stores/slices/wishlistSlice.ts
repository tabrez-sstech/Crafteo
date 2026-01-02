import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store";
import { API_PATH } from "../../api-services/apiPath";
import { SUCCESS_CODE, WISHLIST_KEY } from "../../utils/constants";
import { generateHeaders, makeApiCall } from "../../api-services/makeApiCall";
import secureLocalStorage from "react-secure-storage";

// Define API response interfaces
interface WishlistApiResponse {
  status: number;
  data: {
    data: {
      items: WishlistItem[];
    };
  };
}

interface RemoveWishlistItemResponse {
  status: number;
  id?: number;
}

// Wishlist item interface
export interface WishlistItem {
  id: number;
  productId: number;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  inStock: boolean;
}

// Wishlist state interface
interface WishlistState {
  items: WishlistItem[];
  loading: boolean;
  error: boolean;
  totalItems: number;
}

// Initial state
const initialState: WishlistState = {
  items: [],
  loading: false,
  error: false,
  totalItems: 0,
};

/**
 * Async thunk to fetch wishlist
 */
export const fetchWishlist = createAsyncThunk(
  "wishlist/fetchWishlist",
  async (_, { dispatch }) => {
    const response = await dispatch(
      makeApiCall({
        method: "get",
        url: API_PATH.GET_WISHLIST,
        headers: await generateHeaders("view", "view_wishlist"),
      })
    );

    return response.payload;
  }
);

/**
 * Async thunk to add to wishlist
 */
export const addToWishlistAsync = createAsyncThunk(
  "wishlist/addToWishlist",
  async (item: Omit<WishlistItem, "id">, { dispatch }) => {
    const response = await dispatch(
      makeApiCall({
        method: "post",
        url: API_PATH.ADD_TO_WISHLIST,
        headers: await generateHeaders("add", "add_to_wishlist"),
        data: item,
      })
    );

    return response.payload;
  }
);

/**
 * Async thunk to remove from wishlist
 */
export const removeFromWishlistAsync = createAsyncThunk(
  "wishlist/removeFromWishlist",
  async (id: number, { dispatch }) => {
    const response = await dispatch(
      makeApiCall({
        method: "delete",
        url: `${API_PATH.REMOVE_FROM_WISHLIST}/${id}`,
        headers: await generateHeaders("delete", "delete_wishlist"),
      })
    );

    const payload = response.payload as RemoveWishlistItemResponse;
    return { status: payload?.status, id };
  }
);

/**
 * Wishlist Slice
 */
export const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    // Add item to wishlist (local)
    addToWishlist: (state, action: PayloadAction<WishlistItem>) => {
      const exists = state.items.find(
        (item) => item.productId === action.payload.productId
      );

      if (!exists) {
        state.items.push(action.payload);
        state.totalItems = state.items.length;

        // Save to local storage
        secureLocalStorage.setItem(WISHLIST_KEY, JSON.stringify(state.items));
      }
    },

    // Remove item from wishlist (local)
    removeFromWishlist: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      state.totalItems = state.items.length;

      // Save to local storage
      secureLocalStorage.setItem(WISHLIST_KEY, JSON.stringify(state.items));
    },

    // Clear wishlist
    clearWishlist: (state) => {
      state.items = [];
      state.totalItems = 0;

      // Clear from local storage
      secureLocalStorage.removeItem(WISHLIST_KEY);
    },

    // Load wishlist from storage
    loadWishlistFromStorage: (state) => {
      const savedWishlist = secureLocalStorage.getItem(WISHLIST_KEY);
      if (savedWishlist) {
        try {
          const items = JSON.parse(savedWishlist as string) as WishlistItem[];
          state.items = items;
          state.totalItems = items.length;
        } catch (error) {
          console.error("Error loading wishlist from storage:", error);
        }
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch wishlist
      .addCase(fetchWishlist.pending, (state) => {
        state.loading = true;
        state.error = false;
      })
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        const payload = action.payload as WishlistApiResponse;
        if (
          payload !== undefined &&
          payload?.status === SUCCESS_CODE
        ) {
          state.items = payload.data.data.items;
          state.totalItems = state.items.length;
          state.loading = false;
          state.error = false;
        }
      })
      .addCase(fetchWishlist.rejected, (state) => {
        state.loading = false;
        state.error = true;
      })
      // Add to wishlist
      .addCase(addToWishlistAsync.fulfilled, (state, action) => {
        const payload = action.payload as WishlistApiResponse;
        if (
          payload !== undefined &&
          payload?.status === SUCCESS_CODE
        ) {
          state.items = payload.data.data.items;
          state.totalItems = state.items.length;
        }
      })
      // Remove from wishlist
      .addCase(removeFromWishlistAsync.fulfilled, (state, action) => {
        if (
          action.payload !== undefined &&
          action.payload?.status === SUCCESS_CODE
        ) {
          state.items = state.items.filter(
            (item) => item.id !== action.payload.id
          );
          state.totalItems = state.items.length;
        }
      });
  },
});

// Export actions
export const {
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
  loadWishlistFromStorage,
} = wishlistSlice.actions;

// Export selector
export const getWishlistData = (state: RootState) => state.wishlist;

// Export reducer
export default wishlistSlice.reducer;