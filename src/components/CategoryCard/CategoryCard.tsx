import React from "react";
import { Link } from "react-router-dom";

interface CategoryCardProps {
  name: string;
  image: string;
  link: string;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ name, image, link }) => {
  return (
    <Link
      to={link}
      className="group relative block overflow-hidden rounded-xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
    >
      {/* Image Container - BIGGER */}
      <div className="relative h-64 sm:h-72 md:h-80 lg:h-96 overflow-hidden bg-gray-100">
        {/* Image with fallback */}
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => {            
            const target = e.target as HTMLImageElement;
            target.src = "/assets/images/placeholder.jpg";
          }}
        />
        
        {/* Gradient Overlay for Better Text Visibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-70 transition-opacity duration-300"></div>
      </div>

      {/* Category Name with Paper-Like Label - SAME FONT SIZE */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <div className="bg-white/95 backdrop-blur-sm rounded-md px-4 py-3 shadow-lg border-2 border-primary/20 transform transition-all duration-300 group-hover:border-primary/40">
          <h3 className="font-bold text-gray-900 text-center text-sm sm:text-base leading-tight">
            {name}
          </h3>
          
          {/* Decorative Corner Accent */}
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full opacity-80"></div>
          <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-secondary rounded-full opacity-80"></div>
        </div>
      </div>

      {/* Hover indicator */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/30 rounded-xl transition-all duration-300 pointer-events-none"></div>
    </Link>
  );
};

export default CategoryCard;