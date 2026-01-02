import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store";
import { API_PATH } from "../../api-services/apiPath";
import { SUCCESS_CODE } from "../../utils/constants";
import { generateHeaders, makeApiCall } from "../../api-services/makeApiCall";
import secureLocalStorage from "react-secure-storage";
import { CART_KEY } from "../../utils/constants";

// Define API response interfaces
interface CartApiResponse {
  status: number;
  data: {
    data: {
      items: CartItem[];
    };
  };
}

interface RemoveCartItemResponse {
  status: number;
  id?: number;
}

// Cart item interface
export interface CartItem {
  id: number;
  productId: number;
  name: string;
  price: number;
  originalPrice: number;
  quantity: number;
  image: string;
  size?: string;
  color?: string;
  maxStock: number;
}

// Cart state interface
interface CartState {
  items: CartItem[];
  loading: boolean;
  error: boolean;
  totalItems: number;
  totalPrice: number;
  discount: number;
  finalPrice: number;
}

// Initial state
const initialState: CartState = {
  items: [],
  loading: false,
  error: false,
  totalItems: 0,
  totalPrice: 0,
  discount: 0,
  finalPrice: 0,
};

/**
 * Calculate cart totals
 */
const calculateTotals = (items: CartItem[]) => {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const originalTotal = items.reduce(
    (sum, item) => sum + item.originalPrice * item.quantity,
    0
  );
  const discount = originalTotal - totalPrice;
  const finalPrice = totalPrice;

  return { totalItems, totalPrice, discount, finalPrice };
};

/**
 * Async thunk to fetch cart from server
 */
export const fetchCart = createAsyncThunk(
  "cart/fetchCart",
  async (_, { dispatch }) => {
    const response = await dispatch(
      makeApiCall({
        method: "get",
        url: API_PATH.GET_CART,
        headers: await generateHeaders("view", "view_cart"),
      })
    );

    return response.payload;
  }
);

/**
 * Async thunk to add item to cart
 */
export const addToCartAsync = createAsyncThunk(
  "cart/addToCart",
  async (item: Omit<CartItem, "id">, { dispatch }) => {
    const response = await dispatch(
      makeApiCall({
        method: "post",
        url: API_PATH.ADD_TO_CART,
        headers: await generateHeaders("add", "add_to_cart"),
        data: item,
      })
    );

    return response.payload;
  }
);

/**
 * Async thunk to update cart item
 */
export const updateCartItemAsync = createAsyncThunk(
  "cart/updateCartItem",
  async (
    { id, quantity }: { id: number; quantity: number },
    { dispatch }
  ) => {
    const response = await dispatch(
      makeApiCall({
        method: "put",
        url: API_PATH.UPDATE_CART_ITEM,
        headers: await generateHeaders("edit", "edit_cart"),
        data: { id, quantity },
      })
    );

    return response.payload;
  }
);

/**
 * Async thunk to remove item from cart
 */
export const removeFromCartAsync = createAsyncThunk(
  "cart/removeFromCart",
  async (id: number, { dispatch }) => {
    const response = await dispatch(
      makeApiCall({
        method: "delete",
        url: `${API_PATH.REMOVE_FROM_CART}/${id}`,
        headers: await generateHeaders("delete", "delete_cart"),
      })
    );

    const payload = response.payload as RemoveCartItemResponse;
    return { status: payload?.status, id };
  }
);

/**
 * Cart Slice
 */
export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // Add item to cart (local)
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const existingItem = state.items.find(
        (item) => item.productId === action.payload.productId
      );

      if (existingItem) {
        // Update quantity if item exists
        if (existingItem.quantity < existingItem.maxStock) {
          existingItem.quantity += action.payload.quantity;
        }
      } else {
        // Add new item
        state.items.push(action.payload);
      }

      // Recalculate totals
      const totals = calculateTotals(state.items);
      Object.assign(state, totals);

      // Save to local storage
      secureLocalStorage.setItem(CART_KEY, JSON.stringify(state.items));
    },

    // Update item quantity (local)
    updateCartItem: (
      state,
      action: PayloadAction<{ id: number; quantity: number }>
    ) => {
      const item = state.items.find((item) => item.id === action.payload.id);
      if (item) {
        item.quantity = Math.min(action.payload.quantity, item.maxStock);
      }

      // Recalculate totals
      const totals = calculateTotals(state.items);
      Object.assign(state, totals);

      // Save to local storage
      secureLocalStorage.setItem(CART_KEY, JSON.stringify(state.items));
    },

    // Remove item from cart (local)
    removeFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);

      // Recalculate totals
      const totals = calculateTotals(state.items);
      Object.assign(state, totals);

      // Save to local storage
      secureLocalStorage.setItem(CART_KEY, JSON.stringify(state.items));
    },

    // Clear entire cart
    clearCart: (state) => {
      state.items = [];
      state.totalItems = 0;
      state.totalPrice = 0;
      state.discount = 0;
      state.finalPrice = 0;

      // Clear from local storage
      secureLocalStorage.removeItem(CART_KEY);
    },

    // Load cart from local storage
    loadCartFromStorage: (state) => {
      const savedCart = secureLocalStorage.getItem(CART_KEY);
      if (savedCart) {
        try {
          const items = JSON.parse(savedCart as string) as CartItem[];
          state.items = items;

          // Recalculate totals
          const totals = calculateTotals(items);
          Object.assign(state, totals);
        } catch (error) {
          console.error("Error loading cart from storage:", error);
        }
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch cart
      .addCase(fetchCart.pending, (state) => {
        state.loading = true;
        state.error = false;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        const payload = action.payload as CartApiResponse;
        if (
          payload !== undefined &&
          payload?.status === SUCCESS_CODE
        ) {
          state.items = payload.data.data.items;

          // Recalculate totals
          const totals = calculateTotals(state.items);
          Object.assign(state, totals);

          state.loading = false;
          state.error = false;
        }
      })
      .addCase(fetchCart.rejected, (state) => {
        state.loading = false;
        state.error = true;
      })
      // Add to cart
      .addCase(addToCartAsync.fulfilled, (state, action) => {
        const payload = action.payload as CartApiResponse;
        if (
          payload !== undefined &&
          payload?.status === SUCCESS_CODE
        ) {
          // Refresh cart after successful add
          state.items = payload.data.data.items;
          const totals = calculateTotals(state.items);
          Object.assign(state, totals);
        }
      })
      // Update cart item
      .addCase(updateCartItemAsync.fulfilled, (state, action) => {
        const payload = action.payload as CartApiResponse;
        if (
          payload !== undefined &&
          payload?.status === SUCCESS_CODE
        ) {
          state.items = payload.data.data.items;
          const totals = calculateTotals(state.items);
          Object.assign(state, totals);
        }
      })
      // Remove from cart
      .addCase(removeFromCartAsync.fulfilled, (state, action) => {
        if (
          action.payload !== undefined &&
          action.payload?.status === SUCCESS_CODE
        ) {
          state.items = state.items.filter(
            (item) => item.id !== action.payload.id
          );
          const totals = calculateTotals(state.items);
          Object.assign(state, totals);
        }
      });
  },
});

// Export actions
export const {
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
  loadCartFromStorage,
} = cartSlice.actions;

// Export selector
export const getCartData = (state: RootState) => state.cart;

// Export reducer
export default cartSlice.reducer;