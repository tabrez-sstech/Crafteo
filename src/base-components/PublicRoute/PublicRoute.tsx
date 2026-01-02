/**
 * Public Route Component
 * Redirects authenticated users away from auth pages
 */

import React from "react";
import { Navigate } from "react-router-dom";
import { useAppSelector } from "../../stores/hooks";
import { selectIsAuthenticated } from "../../stores/slices/authSlice";

interface PublicRouteProps {
  children: React.ReactNode;
  redirectTo?: string;
}

const PublicRoute: React.FC<PublicRouteProps> = ({
  children,
  redirectTo = "/",
}) => {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  // If authenticated, redirect to home or specified page
  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  // Render children if not authenticated
  return <>{children}</>;
};

export default PublicRoute;
