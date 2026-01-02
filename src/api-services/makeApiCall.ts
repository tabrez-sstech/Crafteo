import axios, { AxiosRequestConfig, AxiosResponse, Method } from "axios";
import { createAsyncThunk } from "@reduxjs/toolkit";
import secureLocalStorage from "react-secure-storage";
// import { toast } from "react-toastify";
import { BASE_URL } from "./apiPath";
import { AUTH_TOKEN_KEY, REFRESH_TOKEN_KEY, UNAUTHORIZED_CODE } from "../utils/constants";

// API Request Configuration Interface
interface ApiCallConfig {
  method: Method;
  url: string;
  data?: any;
  params?: any;
  headers?: Record<string, any>;
}

/**
 * Generate authentication headers
 * @param action - Action type (e.g., 'view', 'add', 'edit', 'delete')
 * @param permission - Permission name
 * @returns Headers object with authentication token
 */
export const generateHeaders = async (
  action?: string,
  permission?: string
): Promise<Record<string, string>> => {
  const token = secureLocalStorage.getItem(AUTH_TOKEN_KEY) as string | null;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  // Add custom headers for permissions if needed
  if (action && permission) {
    headers["X-Action"] = action;
    headers["X-Permission"] = permission;
  }

  return headers;
};

/**
 * Create axios instance with default config
 */
const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 30000, // 30 seconds
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Request interceptor - Add auth token to every request
 */
axiosInstance.interceptors.request.use(
  (config) => {
    const token = secureLocalStorage.getItem(AUTH_TOKEN_KEY) as string | null;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Response interceptor - Handle common errors
 */
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error) => {
    if (error.response) {
      const { status, data } = error.response;

      // Handle unauthorized access
      if (status === UNAUTHORIZED_CODE) {
        // Clear local storage
        secureLocalStorage.removeItem(AUTH_TOKEN_KEY);
        secureLocalStorage.removeItem(REFRESH_TOKEN_KEY);
        secureLocalStorage.removeItem("userData");

        // Redirect to login
        window.location.href = "/login";
        // toast.error("Session expired. Please login again.");
      }

      // Handle other errors
      if (data?.message) {
        // toast.error(data.message);
      }
    } else if (error.request) {
      // Network error - Temporarily commented to prevent popups on reload
      // toast.error("Network error. Please check your connection.");
    } else {
      // toast.error("Something went wrong. Please try again.");
    }

    return Promise.reject(error);
  }
);

/**
 * Make API Call
 * Generic function to make API calls with Redux Toolkit
 * @param config - API call configuration
 * @returns Promise with API response
 */
export const makeApiCall = createAsyncThunk(
  "api/makeApiCall",
  async (config: ApiCallConfig, { rejectWithValue }) => {
    try {
      const axiosConfig: AxiosRequestConfig = {
        method: config.method,
        url: config.url,
        data: config.data,
        params: config.params,
        headers: config.headers || {},
      };

      const response: AxiosResponse = await axiosInstance(axiosConfig);

      return {
        status: response.status,
        data: response.data,
      };
    } catch (error: any) {
      // Return error response
      return rejectWithValue({
        status: error.response?.status || 500,
        message: error.response?.data?.message || "An error occurred",
        data: error.response?.data,
      });
    }
  }
);

/**
 * Simple API call without Redux
 * @param config - API call configuration
 * @returns Promise with API response
 */
export const simpleApiCall = async (
  config: ApiCallConfig
): Promise<AxiosResponse> => {
  try {
    const axiosConfig: AxiosRequestConfig = {
      method: config.method,
      url: config.url,
      data: config.data,
      params: config.params,
      headers: config.headers || {},
    };

    const response = await axiosInstance(axiosConfig);
    return response;
  } catch (error) {
    throw error;
  }
};

/**
 * Upload file with progress
 * @param url - Upload URL
 * @param file - File to upload
 * @param onProgress - Progress callback
 * @returns Promise with upload response
 */
export const uploadFile = async (
  url: string,
  file: File,
  onProgress?: (progress: number) => void
): Promise<AxiosResponse> => {
  const formData = new FormData();
  formData.append("file", file);

  const token = secureLocalStorage.getItem(AUTH_TOKEN_KEY) as string | null;

  try {
    const response = await axios.post(url, formData, {
      baseURL: BASE_URL,
      headers: {
        "Content-Type": "multipart/form-data",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      onUploadProgress: (progressEvent) => {
        if (onProgress && progressEvent.total) {
          const progress = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          onProgress(progress);
        }
      },
    });

    return response;
  } catch (error) {
    throw error;
  }
};

export default axiosInstance;