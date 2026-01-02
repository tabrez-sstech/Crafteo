/**
 * Main App Component
 * Handles routing and app-level configuration
 */

import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { store } from "./stores/store";
import { useAppDispatch } from "./stores/hooks";
import { loadAuthFromStorage } from "./stores/slices/authSlice";
import { loadCartFromStorage } from "./stores/slices/cartSlice";
import { loadWishlistFromStorage } from "./stores/slices/wishlistSlice";

// Layout Components
import Layout from "./base-components/Layout/Layout";
import ProtectedRoute from "./base-components/ProtectedRoute/ProtectedRoute";
import PublicRoute from "./base-components/PublicRoute/PublicRoute";

// Pages
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Signup from "./pages/Signup/Signup";
import ForgotPassword from "./pages/ForgotPassword/ForgotPassword";
import ResetPassword from "./pages/ResetPassword/ResetPassword";
import NotFound from "./pages/NotFound/NotFound";

/**
 * App Content Component
 * Loads initial data from storage
 */
const AppContent: React.FC = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // Load persisted data from local storage on app start
    dispatch(loadAuthFromStorage());
    dispatch(loadCartFromStorage());
    dispatch(loadWishlistFromStorage());
  }, [dispatch]);

  return (
    <>
      <Routes>
        {/* Public Routes WITH Layout (Navbar + Footer) */}
        <Route
          path="/"
          element={
            <Layout>
              <Home />
            </Layout>
          }
        />

        {/* Auth Routes WITHOUT Layout - Only accessible when NOT logged in */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />
        <Route
          path="/signup"
          element={
            <PublicRoute>
              <Signup />
            </PublicRoute>
          }
        />
        <Route
          path="/forgot-password"
          element={
            <PublicRoute>
              <ForgotPassword />
            </PublicRoute>
          }
        />
        <Route
          path="/reset-password"
          element={
            <PublicRoute>
              <ResetPassword />
            </PublicRoute>
          }
        />

        {/* Protected Routes WITH Layout - Only accessible when logged in */}
        <Route
          path="/profile"
          element={
            <Layout>
              <ProtectedRoute>
                <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12">
                  <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-900">Profile Page</h1>
                    <p className="text-gray-600 mt-2">Protected - Only accessible when logged in</p>
                  </div>
                </div>
              </ProtectedRoute>
            </Layout>
          }
        />
        <Route
          path="/cart"
          element={
            <Layout>
              <ProtectedRoute>
                <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12">
                  <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-900">Cart Page</h1>
                    <p className="text-gray-600 mt-2">Protected - Only accessible when logged in</p>
                  </div>
                </div>
              </ProtectedRoute>
            </Layout>
          }
        />
        <Route
          path="/wishlist"
          element={
            <Layout>
              <ProtectedRoute>
                <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12">
                  <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-900">Wishlist Page</h1>
                    <p className="text-gray-600 mt-2">Protected - Only accessible when logged in</p>
                  </div>
                </div>
              </ProtectedRoute>
            </Layout>
          }
        />
        <Route
          path="/orders"
          element={
            <Layout>
              <ProtectedRoute>
                <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12">
                  <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-900">Orders Page</h1>
                    <p className="text-gray-600 mt-2">Protected - Only accessible when logged in</p>
                  </div>
                </div>
              </ProtectedRoute>
            </Layout>
          }
        />

        {/* 404 Not Found WITH Layout */}
        <Route
          path="*"
          element={
            <Layout>
              <NotFound />
            </Layout>
          }
        />
      </Routes>

      {/* Toast Notifications */}
      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  );
};

/**
 * Main App Component
 * Wraps everything with Redux Provider and Router
 */
const App: React.FC = () => {
  return (
    <Provider store={store}>
      <Router>
        <AppContent />
      </Router>
    </Provider>
  );
};

export default App;
