import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store";
import { API_PATH } from "../../api-services/apiPath";
import { AUTH_TOKEN_KEY, REFRESH_TOKEN_KEY, USER_DATA_KEY } from "../../utils/constants";
import { generateHeaders, makeApiCall } from "../../api-services/makeApiCall";
import secureLocalStorage from "react-secure-storage";

// Define the API response structure based on your actual API
interface LoginApiResponse {
  status: string;
  message: string;
  data: {
    access_token: string;
    refresh_token: string;
    user: {
      id: number;
      email: string;
      role: string;
      status: string;
      email_verified: boolean;
    };
  };
}

interface ApiResponse {
  status: number;
  data: LoginApiResponse;
}

interface ProfileResponse {
  status: number;
  data: {
    data: User;
  };
}

// User interface
export interface User {
  id: number;
  email: string;
  role: string;
  status: string;
  email_verified: boolean;
  name?: string;
  phone?: string;
  avatar?: string;
}

// Auth state interface
interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: boolean;
  errorMessage: string;
}

// Initial state
const initialState: AuthState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  loading: false,
  error: false,
  errorMessage: "",
};

/**
 * Async thunk for user login
 */
export const loginUser = createAsyncThunk(
  "auth/login",
  async (credentials: { email: string; password: string }, { dispatch, rejectWithValue }) => {
    try {
      const response = await dispatch(
        makeApiCall({
          method: "post",
          url: API_PATH.LOGIN,
          data: credentials,
        })
      );

      return response.payload;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: "Login failed" });
    }
  }
);

/**
 * Async thunk for refreshing access token
 */
export const refreshAccessToken = createAsyncThunk(
  "auth/refreshToken",
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState() as RootState;
      const refreshToken = state.auth.refreshToken || secureLocalStorage.getItem(REFRESH_TOKEN_KEY);

      if (!refreshToken) {
        throw new Error("No refresh token available");
      }

      const response = await fetch(`${API_PATH.REFRESH_TOKEN}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ refresh_token: refreshToken }),
      });

      if (!response.ok) {
        throw new Error("Token refresh failed");
      }

      const data = await response.json();
      return data;
    } catch (error: any) {
      return rejectWithValue(error.message || "Token refresh failed");
    }
  }
);

/**
 * Async thunk for user registration
 */
export const registerUser = createAsyncThunk(
  "auth/register",
  async (
    userData: {
      name: string;
      email: string;
      password: string;
      phone?: string;
    },
    { dispatch, rejectWithValue }
  ) => {
    try {
      const response = await dispatch(
        makeApiCall({
          method: "post",
          url: API_PATH.REGISTER,
          data: userData,
        })
      );

      return response.payload;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: "Registration failed" });
    }
  }
);

/**
 * Async thunk for user logout
 */
export const logoutUser = createAsyncThunk(
  "auth/logout",
  async (_, { dispatch }) => {
    try {
      await dispatch(
        makeApiCall({
          method: "post",
          url: API_PATH.LOGOUT,
          headers: await generateHeaders(),
        })
      );
    } catch (error) {
      // Even if API call fails, we still want to clear local auth
      console.error("Logout API error:", error);
    }
    return null;
  }
);

/**
 * Async thunk to fetch user profile
 */
export const fetchUserProfile = createAsyncThunk(
  "auth/fetchProfile",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const response = await dispatch(
        makeApiCall({
          method: "get",
          url: API_PATH.GET_PROFILE,
          headers: await generateHeaders(),
        })
      );

      return response.payload;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || { message: "Failed to fetch profile" });
    }
  }
);

/**
 * Auth Slice
 */
export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // Set user from local storage
    setUser: (state, action: PayloadAction<{ user: User; accessToken: string; refreshToken: string }>) => {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.isAuthenticated = true;
    },

    // Update access token (for token refresh)
    updateAccessToken: (state, action: PayloadAction<string>) => {
      state.accessToken = action.payload;
      secureLocalStorage.setItem(AUTH_TOKEN_KEY, action.payload);
    },

    // Clear auth state
    clearAuth: (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
      state.error = false;
      state.errorMessage = "";

      // Clear local storage
      secureLocalStorage.removeItem(AUTH_TOKEN_KEY);
      secureLocalStorage.removeItem(REFRESH_TOKEN_KEY);
      secureLocalStorage.removeItem(USER_DATA_KEY);
    },

    // Load auth from storage
    loadAuthFromStorage: (state) => {
      const accessToken = secureLocalStorage.getItem(AUTH_TOKEN_KEY) as string | null;
      const refreshToken = secureLocalStorage.getItem(REFRESH_TOKEN_KEY) as string | null;
      const userData = secureLocalStorage.getItem(USER_DATA_KEY);

      if (accessToken && refreshToken && userData) {
        try {
          const user = JSON.parse(userData as string) as User;
          state.user = user;
          state.accessToken = accessToken;
          state.refreshToken = refreshToken;
          state.isAuthenticated = true;
        } catch (error) {
          console.error("Error loading auth from storage:", error);
          state.isAuthenticated = false;
        }
      }
    },

    // Update user profile
    updateUserProfile: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };

        // Update in local storage
        secureLocalStorage.setItem(USER_DATA_KEY, JSON.stringify(state.user));
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = false;
        state.errorMessage = "";
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        const payload = action.payload as ApiResponse;
        
        if (payload?.data?.status === "success") {
          const { user, access_token, refresh_token } = payload.data.data;
          
          state.user = user;
          state.accessToken = access_token;
          state.refreshToken = refresh_token;
          state.isAuthenticated = true;
          state.loading = false;
          state.error = false;

          // Save to local storage
          secureLocalStorage.setItem(AUTH_TOKEN_KEY, access_token);
          secureLocalStorage.setItem(REFRESH_TOKEN_KEY, refresh_token);
          secureLocalStorage.setItem(USER_DATA_KEY, JSON.stringify(user));
        } else {
          state.loading = false;
          state.error = true;
          state.errorMessage = payload?.data?.message || "Login failed";
        }
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = true;
        state.errorMessage = (action.payload as any)?.message || action.error.message || "Login failed";
        state.isAuthenticated = false;
      })
      
      // Refresh Token
      .addCase(refreshAccessToken.fulfilled, (state, action) => {
        if (action.payload?.access_token) {
          state.accessToken = action.payload.access_token;
          secureLocalStorage.setItem(AUTH_TOKEN_KEY, action.payload.access_token);
        }
      })
      .addCase(refreshAccessToken.rejected, (state) => {
        // If refresh fails, clear auth and redirect to login
        state.user = null;
        state.accessToken = null;
        state.refreshToken = null;
        state.isAuthenticated = false;
        
        secureLocalStorage.removeItem(AUTH_TOKEN_KEY);
        secureLocalStorage.removeItem(REFRESH_TOKEN_KEY);
        secureLocalStorage.removeItem(USER_DATA_KEY);
      })
      
      // Register
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = false;
        state.errorMessage = "";
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        const payload = action.payload as ApiResponse;
        
        if (payload?.data?.status === "success") {
          const { user, access_token, refresh_token } = payload.data.data;
          
          state.user = user;
          state.accessToken = access_token;
          state.refreshToken = refresh_token;
          state.isAuthenticated = true;
          state.loading = false;
          state.error = false;

          // Save to local storage
          secureLocalStorage.setItem(AUTH_TOKEN_KEY, access_token);
          secureLocalStorage.setItem(REFRESH_TOKEN_KEY, refresh_token);
          secureLocalStorage.setItem(USER_DATA_KEY, JSON.stringify(user));
        } else {
          state.loading = false;
          state.error = true;
          state.errorMessage = payload?.data?.message || "Registration failed";
        }
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = true;
        state.errorMessage = (action.payload as any)?.message || action.error.message || "Registration failed";
        state.isAuthenticated = false;
      })
      
      // Logout
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.accessToken = null;
        state.refreshToken = null;
        state.isAuthenticated = false;

        // Clear local storage
        secureLocalStorage.removeItem(AUTH_TOKEN_KEY);
        secureLocalStorage.removeItem(REFRESH_TOKEN_KEY);
        secureLocalStorage.removeItem(USER_DATA_KEY);
      })
      
      // Fetch profile
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        const payload = action.payload as ProfileResponse;
        if (payload?.data?.data) {
          state.user = payload.data.data;

          // Update in local storage
          secureLocalStorage.setItem(
            USER_DATA_KEY,
            JSON.stringify(state.user)
          );
        }
      });
  },
});

// Export actions
export const { 
  setUser, 
  clearAuth, 
  loadAuthFromStorage, 
  updateUserProfile,
  updateAccessToken 
} = authSlice.actions;

// Export selectors
export const getAuthData = (state: RootState) => state.auth;
export const selectIsAuthenticated = (state: RootState) => state.auth.isAuthenticated;
export const selectCurrentUser = (state: RootState) => state.auth.user;
export const selectAccessToken = (state: RootState) => state.auth.accessToken;
export const selectRefreshToken = (state: RootState) => state.auth.refreshToken;

// Export reducer
export default authSlice.reducer;
