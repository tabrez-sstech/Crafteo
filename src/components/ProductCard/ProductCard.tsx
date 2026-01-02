import React from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { Product } from "../../stores/slices/productSlice";
import { formatPrice, calculateDiscount } from "../../utils/helpers";
import Button from "../../base-components/Button/Button";

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  onAddToWishlist?: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onAddToWishlist,
}) => {
  const discount = calculateDiscount(product.originalPrice, product.price);

  return (
    <div className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-custom transition-all duration-300 border border-gray-100">
      {/* Image Container */}
      <Link to={`/product/${product.id}`} className="block relative">
        <div className="relative aspect-[3/4] bg-gray-100 overflow-hidden">
          {/* Image Placeholder */}
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-center p-4">
              <div>
                <div className="text-4xl mb-2">🎨</div>
                <p className="text-gray-500 text-sm font-medium">
                  UPLOAD_PRODUCT_IMAGE
                </p>
              </div>
            </div>
          )}

          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.isNew && (
              <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded">
                NEW
              </span>
            )}
            {discount > 0 && (
              <span className="bg-primary text-white text-xs font-bold px-2 py-1 rounded">
                {discount}% OFF
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              onAddToWishlist?.(product);
            }}
            className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-gray-50 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            aria-label="Add to wishlist"
          >
            <Heart className="w-4 h-4 text-gray-600 hover:text-primary transition-colors" />
          </button>
        </div>
      </Link>

      {/* Product Info */}
      <div className="p-4">
        {/* Brand/Vendor */}
        {product.brand && (
          <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1">
            {product.brand}
          </p>
        )}

        {/* Product Name */}
        <Link to={`/product/${product.id}`}>
          <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2 hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        {product.rating > 0 && (
          <div className="flex items-center gap-1 mb-2">
            <div className="flex items-center gap-1 bg-green-600 text-white text-xs font-bold px-1.5 py-0.5 rounded">
              <span>{product.rating.toFixed(1)}</span>
              <Star className="w-3 h-3 fill-current" />
            </div>
            <span className="text-xs text-gray-500">
              ({product.reviews})
            </span>
          </div>
        )}

        {/* Price */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg font-bold text-gray-900">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice > product.price && (
            <>
              <span className="text-sm text-gray-500 line-through">
                {formatPrice(product.originalPrice)}
              </span>
              <span className="text-sm font-semibold text-primary">
                ({discount}% OFF)
              </span>
            </>
          )}
        </div>

        {/* Add to Cart Button */}
        <Button
          variant="primary"
          size="sm"
          fullWidth
          onClick={() => onAddToCart?.(product)}
          className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        >
          <ShoppingBag className="w-4 h-4 mr-2" />
          Add to Bag
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;