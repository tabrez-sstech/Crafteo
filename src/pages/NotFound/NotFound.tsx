/**
 * Not Found Page (404)
 * Displayed when user navigates to non-existent route
 */

import React from "react";
import { Link } from "react-router-dom";
import Button from "../../base-components/Button/Button";
import { Home, Search } from "lucide-react";

const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        {/* 404 Illustration */}
        <div className="mb-8">
          <div className="text-9xl font-bold text-primary opacity-20">404</div>
          <div className="text-6xl mb-4">🎨</div>
        </div>

        {/* Error Message */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Page Not Found
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Oops! The page you're looking for doesn't exist. It might have been
          moved or deleted.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/">
            <Button size="lg" className="w-full sm:w-auto">
              <Home className="w-5 h-5 mr-2" />
              Go Home
            </Button>
          </Link>
          <Link to="/products">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              <Search className="w-5 h-5 mr-2" />
              Browse Products
            </Button>
          </Link>
        </div>

        {/* Popular Links */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-600 mb-4">
            Or explore these popular categories:
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            {["Home Decor", "Jewelry", "Pottery", "Wall Art"].map(
              (category, index) => (
                <Link
                  key={index}
                  to={`/category/${category.toLowerCase().replace(" ", "-")}`}
                  className="text-sm px-4 py-2 bg-white hover:bg-gray-50 border border-gray-200 rounded-full transition-colors"
                >
                  {category}
                </Link>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
