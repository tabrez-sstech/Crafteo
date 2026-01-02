/**
 * Footer Component
 * Main footer inspired by Myntra design
 */

import React from "react";
import { Link } from "react-router-dom";
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "Online Shopping",
      links: [
        { label: "Men", path: "/men" },
        { label: "Women", path: "/women" },
        { label: "Kids", path: "/kids" },
        { label: "Sand Art", path: "/sand-art" },
        { label: "Home & Living", path: "/home-living" },
        { label: "Gift Cards", path: "/gift-cards" },
      ],
    },
    {
      title: "Customer Policies",
      links: [
        { label: "Contact Us", path: "/contact" },
        { label: "FAQ", path: "/faq" },
        { label: "T&C", path: "/terms" },
        { label: "Privacy Policy", path: "/privacy" },
        { label: "Track Orders", path: "/track-order" },
        { label: "Shipping", path: "/shipping" },
        { label: "Cancellation", path: "/cancellation" },
        { label: "Returns", path: "/returns" },
      ],
    },
    {
      title: "Useful Links",
      links: [
        { label: "Blog", path: "/blog" },
        { label: "Careers", path: "/careers" },
        { label: "Site Map", path: "/sitemap" },
        { label: "Corporate Information", path: "/corporate" },
        { label: "Whitehat", path: "/whitehat" },
      ],
    },
  ];

  return (
    <footer className="bg-background-dark text-gray-300">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Footer Sections */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="text-white font-bold text-sm uppercase tracking-wide mb-4">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      to={link.path}
                      className="text-sm hover:text-primary transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter & Contact */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wide mb-4">
              Experience Crafteo App
            </h3>
            <div className="space-y-4 mb-6">
              <button className="w-full bg-white text-gray-800 py-2 px-4 rounded-md hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2 text-sm font-semibold">
                <span>📱</span>
                <span>Get it on Google Play</span>
              </button>
              <button className="w-full bg-white text-gray-800 py-2 px-4 rounded-md hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2 text-sm font-semibold">
                <span></span>
                <span>Download on App Store</span>
              </button>
            </div>

            <h3 className="text-white font-bold text-sm uppercase tracking-wide mb-4">
              Keep in Touch
            </h3>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-700 hover:bg-primary rounded-full flex items-center justify-center transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-700 hover:bg-primary rounded-full flex items-center justify-center transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-700 hover:bg-primary rounded-full flex items-center justify-center transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-700 hover:bg-primary rounded-full flex items-center justify-center transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Popular Searches Section */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <h3 className="text-white font-bold text-sm uppercase tracking-wide mb-4">
            Popular Searches
          </h3>
          <div className="flex flex-wrap gap-2">
            {[
              "Home Decor",
              "Jewelry",
              "Pottery",
              "Textiles",
              "Wall Art",
              "Furniture",
              "Handmade Toys",
              "Candles",
              "Wooden Crafts",
              "Ceramic Items",
            ].map((search, index) => (
              <Link
                key={index}
                to={`/search?q=${search}`}
                className="text-xs px-3 py-1.5 bg-gray-700 hover:bg-gray-600 rounded-full transition-colors"
              >
                {search}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="text-sm text-center md:text-left">
              <p>© {currentYear} Crafteo. All rights reserved.</p>
              <p className="mt-1 text-gray-400">
                Made with ❤️ for handmade craft lovers
              </p>
            </div>

            {/* Payment Methods */}
            <div className="flex items-center space-x-4">
              <span className="text-sm font-semibold text-white">
                We Accept:
              </span>
              <div className="flex space-x-2">
                {["VISA", "MC", "UPI", "PayPal"].map((method, index) => (
                  <div
                    key={index}
                    className="w-12 h-8 bg-white rounded flex items-center justify-center text-xs font-bold text-gray-800"
                  >
                    {method}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="mt-6 pt-6 border-t border-gray-700 flex flex-col md:flex-row items-center justify-center space-y-3 md:space-y-0 md:space-x-8 text-sm">
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4" />
              <span>support@crafteo.com</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span>+91 1800-XXX-XXXX</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4" />
              <span>Vadodara, Gujarat, India</span>
            </div>
          </div>
        </div>
      </div>

      {/* Original Guarantee Badge */}
      <div className="bg-gray-900 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs text-gray-400">
            🎨 100% ORIGINAL guarantee for all products • 🚚 Free Shipping on
            orders above ₹1499 • 🔄 Easy 30 days return and exchange
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
