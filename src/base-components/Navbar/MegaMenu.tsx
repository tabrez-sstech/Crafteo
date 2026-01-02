// MegaMenu.tsx - NO CHANGES NEEDED (keeps desktop functionality)
import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

interface MenuItem {
  title: string;
  items: string[];
}

interface MegaMenuSection {
  title: string;
  subtitle: string;
  icon: string;
  sections: MenuItem[];
}

interface MegaMenuProps {
  data: MegaMenuSection;
  isVisible: boolean;
}

const MegaMenu: React.FC<MegaMenuProps> = ({ data, isVisible }) => {
  if (!isVisible || !data) return null;

  // Convert item names to URL-friendly slugs
  const createSlug = (text: string) => {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-6 pb-4 border-b border-background-gray">
        <div className="flex items-center space-x-3">
          <div>
            <h2 className="text-2xl font-bold text-primary uppercase tracking-wide">
              {data.title}
            </h2>
            <p className="text-sm text-gray-500 mt-1">{data.subtitle}</p>
          </div>
        </div>
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
        {data.sections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="space-y-3">
            {/* Section Title */}
            <h3 className="text-sm font-bold text-secondary uppercase tracking-wider mb-3 pb-2 border-b-2 border-secondary">
              {section.title}
            </h3>

            {/* Section Items */}
            <ul className="space-y-2">
              {section.items.map((item, itemIndex) => (
                <li key={itemIndex}>
                  <Link
                    to={`/${createSlug(data.title)}/${createSlug(section.title)}/${createSlug(item)}`}
                    className="group flex items-start text-sm text-gray-700 hover:text-primary transition-colors duration-200"
                  >
                    <ChevronRight className="w-3 h-3 mt-0.5 mr-1 text-gray-400 group-hover:text-primary flex-shrink-0 transition-colors" />
                    <span className="leading-tight">{item}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom Banner */}
      <div className="mt-8 pt-6 border-t border-background-gray">
        <div className="flex items-center justify-center space-x-8 text-xs text-gray-500">
          <div className="flex items-center space-x-2">
            <span className="text-secondary font-bold">✓</span>
            <span>100% Handcrafted</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-secondary font-bold">✓</span>
            <span>Authentic Artisan Products</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-secondary font-bold">✓</span>
            <span>Support Local Craftsmen</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MegaMenu;