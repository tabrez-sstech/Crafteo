/**
 * Protected Route Component
 * Restricts access to authenticated users only with JWT token validation
 */

import React, { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../../stores/hooks";
import { 
  selectIsAuthenticated, 
  selectAccessToken,
  clearAuth,
  refreshAccessToken 
} from "../../stores/slices/authSlice";
import { isTokenExpired, shouldRefreshToken } from "../../utils/tokenUtils";
import Loader from "../Loader/Loader";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const accessToken = useAppSelector(selectAccessToken);
  const location = useLocation();
  const dispatch = useAppDispatch();
  const [isValidating, setIsValidating] = useState(true);

  useEffect(() => {
    const validateToken = async () => {
      if (!isAuthenticated || !accessToken) {
        setIsValidating(false);
        return;
      }

      // Check if access token is expired
      if (isTokenExpired(accessToken)) {
        console.log("Access token expired, attempting refresh...");
        
        try {
          // Try to refresh the token
          const result = await dispatch(refreshAccessToken());
          
          if (refreshAccessToken.rejected.match(result)) {
            // Refresh failed, clear auth and redirect to login
            console.log("Token refresh failed, clearing auth");
            dispatch(clearAuth());
          }
        } catch (error) {
          console.error("Error refreshing token:", error);
          dispatch(clearAuth());
        }
      } else if (shouldRefreshToken(accessToken)) {
        // Token is about to expire, refresh it proactively
        console.log("Token expiring soon, refreshing proactively...");
        dispatch(refreshAccessToken());
      }

      setIsValidating(false);
    };

    validateToken();
  }, [isAuthenticated, accessToken, dispatch]);

  // Show loader while validating token
  if (isValidating) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader size="lg" />
      </div>
    );
  }

  // Redirect to login if not authenticated
  // Save the location they were trying to access
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Render children if authenticated and token is valid
  return <>{children}</>;
};

export default ProtectedRoute;
