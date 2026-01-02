import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../stores/hooks";
import {
  fetchFeaturedProducts,
  fetchTrendingProducts,
  fetchNewArrivals,
  getProductsData,
} from "../../stores/slices/productSlice";
import { addToCart } from "../../stores/slices/cartSlice";
import { addToWishlist } from "../../stores/slices/wishlistSlice";
import Banner from "../../components/Banner/Banner";
import ProductCard from "../../components/ProductCard/ProductCard";
import CategoryCard from "../../components/CategoryCard/CategoryCard";
import Loader from "../../base-components/Loader/Loader";
import Button from "../../base-components/Button/Button";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { ArrowRight, TrendingUp, Sparkles } from "lucide-react";
import TrendingCards from "../../components/TrendingCards/TrendingCards";

const Home: React.FC = () => {
  const dispatch = useAppDispatch();
  const productsState = useAppSelector(getProductsData);

  useEffect(() => {
    dispatch(fetchFeaturedProducts());
    dispatch(fetchTrendingProducts());
    dispatch(fetchNewArrivals());
  }, [dispatch]);

  const handleAddToCart = (product: any) => {
    dispatch(
      addToCart({
        id: Date.now(),
        productId: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        quantity: 1,
        image: product.image,
        maxStock: product.stock,
      })
    );
    toast.success("Product added to cart!");
  };

  const handleAddToWishlist = (product: any) => {
    dispatch(
      addToWishlist({
        id: Date.now(),
        productId: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image,
        inStock: product.stock > 0,
      })
    );
    toast.success("Product added to wishlist!");
  };

  // Category cards data with correct image paths
  const categories = [
    {
      name: "Toys",
      link: "/category/toys",
      image: "/assets/images/categories/Toys.jpg",
    },
    {
      name: "Sand Art Creations",
      link: "/category/sand-art",
      image: "/assets/images/categories/Sand Art Creations.jpg",
    },
    {
      name: "Quelling",
      link: "/category/quelling",
      image: "/assets/images/categories/Quelling.jpg",
    },
    {
      name: "Home & Living Decor",
      link: "/category/home-decor",
      image: "/assets/images/categories/Home & Living Decor.jpg",
    },
    {
      name: "Gifting Collections",
      link: "/category/gifts",
      image: "/assets/images/categories/Gifting Collections.jpg",
    },
    {
      name: "Jewellery",
      link: "/category/jewellery",
      image: "/assets/images/categories/jewellery.jpg",
    },
  ];

  return (
    <div className="min-h-screen bg-background-gray">
      {/* Banner Section */}
      <Banner />

      {/* Categories Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Shop by Category
            </h2>
          </div>

          {/* Responsive grid for categories */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {categories.map((category, index) => (
              <CategoryCard
                key={index}
                name={category.name}
                image={category.image}
                link={category.link}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      {/* Trending Now Section - Updated with photocopy style */}
      <section className="py-12 bg-gradient-to-b from-white to-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Trending Now
            </h2>
          </div>
          <Link to="/products?sort=trending" className="w-full sm:w-auto">
            <Button variant="outline" size="sm" className="w-full sm:w-auto">
              View All
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>

          {/* Trending Cards Component */}
          <TrendingCards />

          {/* Original trending products below */}
          {productsState.loading ? (
            <div className="flex justify-center py-12">
              <Loader size="lg" />
            </div>
          ) : productsState.trendingProducts.length > 0 ? (
            <>
              <h3 className="text-xl font-bold text-gray-900 mt-12 mb-6 text-center">
                Top Trending Products
              </h3>
              <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {productsState.trendingProducts.slice(0, 8).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                    onAddToWishlist={handleAddToWishlist}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="bg-slate-300"></div>
          )}
        </div>
      </section>

      {/* Trending Now Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-primary" />
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                  Trending Now
                </h2>
                <p className="text-gray-600 mt-1 text-sm sm:text-base">
                  Most loved by our community
                </p>
              </div>
            </div>
            <Link to="/products?sort=trending" className="w-full sm:w-auto">
              <Button variant="outline" size="sm" className="w-full sm:w-auto">
                View All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

          {productsState.loading ? (
            <div className="flex justify-center py-12">
              <Loader size="lg" />
            </div>
          ) : productsState.trendingProducts.length > 0 ? (
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {productsState.trendingProducts.slice(0, 8).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  onAddToWishlist={handleAddToWishlist}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                No trending products available at the moment
              </p>
            </div>
          )}
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
            <div className="flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-primary" />
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                  New Arrivals
                </h2>
                <p className="text-gray-600 mt-1 text-sm sm:text-base">
                  Fresh from our artisans
                </p>
              </div>
            </div>
            <Link to="/products?sort=newest" className="w-full sm:w-auto">
              <Button variant="outline" size="sm" className="w-full sm:w-auto">
                View All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

          {productsState.loading ? (
            <div className="flex justify-center py-12">
              <Loader size="lg" />
            </div>
          ) : productsState.newArrivals.length > 0 ? (
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {productsState.newArrivals.slice(0, 8).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  onAddToWishlist={handleAddToWishlist}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                No new arrivals available at the moment
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-gradient-to-r from-primary/10 to-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-12">
            Why Shop With Crafteo?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-5xl mb-4">✨</div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                100% Handmade
              </h3>
              <p className="text-gray-600 text-sm sm:text-base">
                Every product is crafted with love by skilled artisans
              </p>
            </div>

            <div className="text-center p-6">
              <div className="text-5xl mb-4">🌍</div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                Support Local Artisans
              </h3>
              <p className="text-gray-600 text-sm sm:text-base">
                Your purchase directly supports independent craftspeople
              </p>
            </div>

            <div className="text-center p-6">
              <div className="text-5xl mb-4">🎁</div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                Unique & Original
              </h3>
              <p className="text-gray-600 text-sm sm:text-base">
                Find one-of-a-kind pieces you won't see anywhere else
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
