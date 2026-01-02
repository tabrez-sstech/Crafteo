import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../../base-components/Button/Button";
import clsx from "clsx";

interface BannerSlide {
  id: number;
  title: string;
  subtitle: string;
  cta: string;
  ctaLink: string;
  image: string;
  bgColor: string;
}

const Banner: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [imageErrors, setImageErrors] = useState<Record<number, boolean>>({});

  // Banner data with actual images
  const banners: BannerSlide[] = [
    {
      id: 1,
      title: "Handcrafted Home Decor",
      subtitle: "Unique pieces for your unique space",
      cta: "Shop Now",
      ctaLink: "/category/home-decor",
      image: "/assets/images/banners/Handcrafted Home Decor.jpg",
      bgColor: "bg-gradient-to-r from-pink-100 to-purple-100",
    },
    {
      id: 2,
      title: "Artisan Jewelry Collection",
      subtitle: "Handmade with love and care",
      cta: "Explore",
      ctaLink: "/category/jewellery",
      image: "/assets/images/banners/Artisan Jewelry Collection.jpg",
      bgColor: "bg-gradient-to-r from-blue-100 to-indigo-100",
    },
    {
      id: 3,
      title: "Traditional Pottery",
      subtitle: "Timeless craftsmanship",
      cta: "Discover",
      ctaLink: "/category/pottery",
      image: "/assets/images/banners/Traditional Pottery.jpg",
      bgColor: "bg-gradient-to-r from-yellow-100 to-orange-100",
    },
  ];

  // Auto-advance slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [banners.length]);

  const handleImageError = (id: number) => {
    console.error(`Failed to load banner image for ID: ${id}`);
    setImageErrors((prev) => ({ ...prev, [id]: true }));
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  };

  // Test image loading on component mount
  useEffect(() => {
    banners.forEach((banner) => {
      const img = new Image();
      img.src = banner.image;
      img.onload = () => console.log(`Image loaded: ${banner.title}`);
      img.onerror = () => {
        console.error(`Image failed to load: ${banner.title}`, banner.image);
        handleImageError(banner.id);
      };
    });
  }, []);

  return (
    <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden">
      {/* Slides */}
      {banners.map((banner, index) => (
        <div
          key={banner.id}
          className={clsx(
            "absolute inset-0 transition-opacity duration-1000 ease-in-out",
            index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
          )}
        >
          <div className={clsx("w-full h-full", banner.bgColor)}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center h-full py-12">
                {/* Text Content */}
                <div className="text-center lg:text-left space-y-6">
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                    {banner.title}
                  </h1>
                  <p className="text-lg md:text-xl text-gray-700 max-w-lg mx-auto lg:mx-0">
                    {banner.subtitle}
                  </p>
                  <div>
                    <Link to={banner.ctaLink}>
                      <Button size="lg" className="shadow-lg hover:scale-105 transition-transform">
                        {banner.cta}
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Image Container */}
                <div className="flex items-center justify-center">
                  <div className="w-full max-w-md lg:max-w-lg aspect-square rounded-2xl shadow-2xl overflow-hidden relative bg-gray-100">
                    {imageErrors[banner.id] ? (
                      // Fallback when image fails to load
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-gray-200 to-gray-300 p-8">
                        <div className="text-6xl mb-4">💎</div>
                        <p className="text-gray-700 font-medium text-lg text-center">
                          {banner.title}
                        </p>
                        <p className="text-sm text-gray-600 mt-2 text-center">
                          Image not available
                        </p>
                      </div>
                    ) : (
                      // Actual image
                      <img
                        src={banner.image}
                        alt={banner.title}
                        className="w-full h-full object-cover"
                        onError={() => handleImageError(banner.id)}
                        loading="eager"
                      />
                    )}
                    {/* Gradient overlay for better text visibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/80 hover:bg-white p-2 md:p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-gray-800" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/80 hover:bg-white p-2 md:p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-gray-800" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={clsx(
              "w-3 h-3 rounded-full transition-all duration-300",
              index === currentSlide
                ? "bg-primary w-8"
                : "bg-white/60 hover:bg-white"
            )}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Banner;