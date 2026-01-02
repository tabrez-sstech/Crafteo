/**
 * JWT Token Utilities
 * Helper functions for JWT token management
 */

import secureLocalStorage from "react-secure-storage";
import { AUTH_TOKEN_KEY, REFRESH_TOKEN_KEY } from "../utils/constants";

/**
 * Decode JWT token payload
 * @param token - JWT token string
 * @returns Decoded payload or null
 */
export const decodeToken = (token: string): any | null => {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error("Error decoding token:", error);
    return null;
  }
};

/**
 * Check if token is expired
 * @param token - JWT token string
 * @returns true if expired, false otherwise
 */
export const isTokenExpired = (token: string): boolean => {
  const decoded = decodeToken(token);
  if (!decoded || !decoded.exp) {
    return true;
  }

  // exp is in seconds, Date.now() is in milliseconds
  const currentTime = Date.now() / 1000;
  return decoded.exp < currentTime;
};

/**
 * Get time until token expires (in seconds)
 * @param token - JWT token string
 * @returns Seconds until expiry, or 0 if expired/invalid
 */
export const getTokenExpiryTime = (token: string): number => {
  const decoded = decodeToken(token);
  if (!decoded || !decoded.exp) {
    return 0;
  }

  const currentTime = Date.now() / 1000;
  const timeUntilExpiry = decoded.exp - currentTime;
  return Math.max(0, timeUntilExpiry);
};

/**
 * Check if token needs refresh (expires within 5 minutes)
 * @param token - JWT token string
 * @returns true if needs refresh, false otherwise
 */
export const shouldRefreshToken = (token: string): boolean => {
  const timeUntilExpiry = getTokenExpiryTime(token);
  // Refresh if expiring within 5 minutes (300 seconds)
  return timeUntilExpiry > 0 && timeUntilExpiry < 300;
};

/**
 * Get stored access token
 * @returns Access token or null
 */
export const getStoredAccessToken = (): string | null => {
  return secureLocalStorage.getItem(AUTH_TOKEN_KEY) as string | null;
};

/**
 * Get stored refresh token
 * @returns Refresh token or null
 */
export const getStoredRefreshToken = (): string | null => {
  return secureLocalStorage.getItem(REFRESH_TOKEN_KEY) as string | null;
};

/**
 * Clear all authentication tokens
 */
export const clearTokens = (): void => {
  secureLocalStorage.removeItem(AUTH_TOKEN_KEY);
  secureLocalStorage.removeItem(REFRESH_TOKEN_KEY);
  secureLocalStorage.removeItem("userData");
};

/**
 * Store tokens in secure storage
 * @param accessToken - Access token
 * @param refreshToken - Refresh token
 */
export const storeTokens = (accessToken: string, refreshToken: string): void => {
  secureLocalStorage.setItem(AUTH_TOKEN_KEY, accessToken);
  secureLocalStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
};

/**
 * Get user info from token
 * @param token - JWT token string
 * @returns User info object or null
 */
export const getUserFromToken = (token: string): any | null => {
  const decoded = decodeToken(token);
  if (!decoded) {
    return null;
  }

  return {
    id: decoded.id,
    role: decoded.role,
    email: decoded.email,
  };
};
