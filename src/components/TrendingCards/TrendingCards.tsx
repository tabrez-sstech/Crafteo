import React from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

interface TrendingCardProps {
  title: string;
  brand: string;
  description: string;
  image: string;
  originalPrice: number;
  discountPrice: number;
  discountPercentage: number;
  rating: number;
  reviews: number;
  sizes?: string[];
  isNew?: boolean;
  isAd?: boolean;
  delay?: number;
}

const TrendingCards: React.FC = () => {
  const trendingItems = [
    {
      title: "Handmade Sand Art Collection",
      brand: "CRAFTER'S DEN",
      description: "Coastal-inspired sand art masterpiece",
      image: "/assets/images/Trending/Trending 1.jpg",
      originalPrice: 1899,
      discountPrice: 721,
      discountPercentage: 62,
      rating: 4.4,
      reviews: 240,
      sizes: ["S", "M", "L", "XL"],
      isNew: true,
      isAd: true,
    },
    {
      title: "Premium Quilling Art Frame",
      brand: "PAPER CRAFT",
      description: "Intricate paper quilling wall art",
      image: "/assets/images/Trending/Trending 2.jpg",
      originalPrice: 1299,
      discountPrice: 359,
      discountPercentage: 72,
      rating: 4.7,
      reviews: 17500,
      sizes: ["One Size"],
      isNew: false,
      isAd: false,
    },
    {
      title: "Artisan Home Decor Set",
      brand: "HOME HAVEN",
      description: "Handcrafted home decoration items",
      image: "/assets/images/Trending/Trending 3.jpg",
      originalPrice: 649,
      discountPrice: 616,
      discountPercentage: 5,
      rating: 4.3,
      reviews: 89,
      sizes: ["Set of 3"],
      isNew: true,
      isAd: false,
    },
    {
      title: "Handcrafted Silver Jewellery",
      brand: "SILVER LININGS",
      description: "Traditional silver necklace set",
      image: "/assets/images/Trending/Trending 4.jpg",
      originalPrice: 2499,
      discountPrice: 1199,
      discountPercentage: 52,
      rating: 4.6,
      reviews: 3400,
      sizes: ["Adjustable"],
      isNew: false,
      isAd: true,
    },
    {
      title: "Creative Gift Hamper",
      brand: "GIFT GALORE",
      description: "Premium handmade gift collection",
      image: "/assets/images/Trending/Trending 5.jpg",
      originalPrice: 1799,
      discountPrice: 899,
      discountPercentage: 50,
      rating: 4.5,
      reviews: 1200,
      sizes: ["Standard", "Premium"],
      isNew: true,
      isAd: false,
    },
    {
      title: "Artistic Wooden Toys",
      brand: "TOY CRAFT",
      description: "Eco-friendly handmade wooden toys",
      image: "/assets/images/Trending/Trending 6.jpg",
      originalPrice: 999,
      discountPrice: 499,
      discountPercentage: 50,
      rating: 4.8,
      reviews: 890,
      sizes: ["Small", "Medium", "Large"],
      isNew: false,
      isAd: true,
    },
  ];

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">          
          <Link 
            to="/products?sort=trending" 
            className="text-primary font-medium text-sm hover:underline"
          >
            View All →
          </Link>
        </div>

        {/* Trending Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 md:gap-6">
          {trendingItems.map((item, index) => (
            <TrendingCard key={index} {...item} delay={index * 100} />
          ))}
        </div>
      </div>
    </div>
  );
};

const TrendingCard: React.FC<TrendingCardProps> = ({
  title,
  brand,
  description,
  image,
  originalPrice,
  discountPrice,
  discountPercentage,
  rating,
  reviews,
  sizes = [],
  isNew = false,
  isAd = false,
  delay = 0,
}) => {
  // Format reviews count
  const formatReviews = (count: number) => {
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}k`;
    }
    return count.toString();
  };

  return (
    <div 
      className="group relative bg-white rounded-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden">
        {/* Badges */}
        <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
          {isAd && (
            <span className="bg-black text-white text-xs font-bold px-2 py-1 rounded">
              AD
            </span>
          )}
          {isNew && (
            <span className="bg-green-600 text-white text-xs font-bold px-2 py-1 rounded">
              NEW
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button className="absolute top-2 right-2 z-10 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-50 transition-colors">
          <Heart className="w-4 h-4 text-gray-600" />
        </button>

        {/* Image */}
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            console.error(`Failed to load image: ${image}`);
            // Fallback color based on index
            const fallbackColors = [
              'bg-blue-100', 'bg-green-100', 'bg-purple-100', 
              'bg-pink-100', 'bg-yellow-100', 'bg-indigo-100'
            ];
            const colorIndex = parseInt(image.match(/\d/)?.[0] || '0') - 1;
            (e.target as HTMLElement).classList.add(fallbackColors[colorIndex] || 'bg-gray-100');
            (e.target as HTMLElement).classList.add('flex', 'items-center', 'justify-center');
            
            // Add text fallback
            const textDiv = document.createElement('div');
            textDiv.className = 'text-gray-400 text-sm font-medium';
            textDiv.textContent = brand;
            (e.target as HTMLElement).parentNode?.appendChild(textDiv);
            (e.target as HTMLElement).style.display = 'none';
          }}
        />
      </div>

      {/* Product Details */}
      <div className="p-3">
        {/* Brand */}
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs font-semibold text-gray-900 uppercase tracking-wide">
            {brand}
          </span>
          {isAd && (
            <span className="text-[10px] text-gray-500">Sponsored</span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-sm font-medium text-gray-900 mb-1 line-clamp-1">
          {title}
        </h3>

        {/* Description */}
        <p className="text-xs text-gray-600 mb-2 line-clamp-1">
          {description}
        </p>

        {/* Sizes */}
        {sizes.length > 0 && (
          <div className="mb-2">
            <p className="text-xs text-gray-500 mb-1">Sizes: {sizes.join(', ')}</p>
          </div>
        )}

        {/* Price Section */}
        <div className="mb-2">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-gray-900">
              Rs. {discountPrice.toLocaleString()}
            </span>
            <span className="text-sm text-gray-500 line-through">
              Rs. {originalPrice.toLocaleString()}
            </span>
            <span className="text-xs font-bold text-green-600">
              ({discountPercentage}% OFF)
            </span>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-2">
          <div className="flex items-center bg-blue-50 px-1.5 py-0.5 rounded">
            <span className="text-xs font-bold text-gray-900 mr-1">
              {rating.toFixed(1)}
            </span>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-3 h-3 ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
          </div>
          <span className="text-xs text-gray-500">
            ({formatReviews(reviews)})
          </span>
        </div>

        {/* Add to Cart Button */}
        <button className="w-full bg-primary hover:bg-primary-dark text-white text-sm font-medium py-2 rounded-md transition-colors duration-200">
          ADD TO CART
        </button>
      </div>

      {/* Hover overlay for quick view */}
      <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </div>
  );
};

export default TrendingCards;