/**
 * API Path Configuration
 * All API endpoints used in the application
 */

// Base URL - Update this with your actual API base URL
export const BASE_URL =
  process.env.REACT_APP_API_BASE_URL || "http://192.168.1.4:3001/api";

/**
 * API Endpoints
 */
export const API_PATH = {
  // Authentication
  LOGIN: "/auth/login",
  REGISTER: "/auth/register",
  LOGOUT: "/auth/logout",
  REFRESH_TOKEN: "/auth/refresh-token",
  FORGOT_PASSWORD: "/auth/forgot-password",
  RESET_PASSWORD: "/auth/reset-password",

  // Products
  GET_ALL_PRODUCTS: "/products",
  GET_SINGLE_PRODUCT: "/products",
  GET_FEATURED_PRODUCTS: "/products/featured",
  GET_TRENDING_PRODUCTS: "/products/trending",
  GET_NEW_ARRIVALS: "/products/new-arrivals",
  SEARCH_PRODUCTS: "/products/search",

  // Categories
  GET_ALL_CATEGORIES: "/categories",
  GET_CATEGORY_PRODUCTS: "/categories",

  // Cart
  GET_CART: "/cart",
  ADD_TO_CART: "/cart/add",
  UPDATE_CART_ITEM: "/cart/update",
  REMOVE_FROM_CART: "/cart/remove",
  CLEAR_CART: "/cart/clear",

  // Wishlist
  GET_WISHLIST: "/wishlist",
  ADD_TO_WISHLIST: "/wishlist/add",
  REMOVE_FROM_WISHLIST: "/wishlist/remove",

  // Orders
  CREATE_ORDER: "/orders",
  GET_ALL_ORDERS: "/orders",
  GET_SINGLE_ORDER: "/orders",
  CANCEL_ORDER: "/orders/cancel",

  // User Profile
  GET_PROFILE: "/user/profile",
  UPDATE_PROFILE: "/user/profile",
  CHANGE_PASSWORD: "/user/change-password",
  GET_ADDRESSES: "/user/addresses",
  ADD_ADDRESS: "/user/addresses",
  UPDATE_ADDRESS: "/user/addresses",
  DELETE_ADDRESS: "/user/addresses",

  // Reviews
  GET_PRODUCT_REVIEWS: "/reviews",
  ADD_REVIEW: "/reviews",
  UPDATE_REVIEW: "/reviews",
  DELETE_REVIEW: "/reviews",

  // Banners
  GET_BANNERS: "/banners",

  // Vendors
  GET_ALL_VENDORS: "/vendors",
  GET_VENDOR_DETAILS: "/vendors",
  GET_VENDOR_PRODUCTS: "/vendors",

  // Search & Filter
  FILTER_PRODUCTS: "/products/filter",
  GET_FILTERS: "/filters",

  // Payment
  CREATE_PAYMENT: "/payment/create",
  VERIFY_PAYMENT: "/payment/verify",

  // Newsletter
  SUBSCRIBE_NEWSLETTER: "/newsletter/subscribe",
};

/**
 * Get full API URL
 * @param endpoint - API endpoint
 * @returns Full API URL
 */
export const getApiUrl = (endpoint: string): string => {
  return `${BASE_URL}${endpoint}`;
};
