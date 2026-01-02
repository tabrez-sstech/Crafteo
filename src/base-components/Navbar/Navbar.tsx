// Navbar.tsx 
import React, { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  Menu,
  X,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import { useAppSelector, useAppDispatch } from "../../stores/hooks";
import { getCartData } from "../../stores/slices/cartSlice";
import { getWishlistData } from "../../stores/slices/wishlistSlice";
import { selectIsAuthenticated, logoutUser } from "../../stores/slices/authSlice"; 
import { NAVBAR_MENU_ITEMS, MEGA_MENU_DATA } from "../../utils/constants";
import MegaMenu from "./MegaMenu";
import clsx from "clsx";

// Type for mobile menu state
type MobileMenuState = 'closed' | 'main' | 'category' | 'subcategory';

const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<MobileMenuState>('closed');
  const [mobileMenuCategory, setMobileMenuCategory] = useState<string | null>(null);
  const [mobileMenuSubcategory, setMobileMenuSubcategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  
  const menuTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const profileDropdownRef = useRef<HTMLDivElement>(null);

  // Get state from Redux
  const cartState = useAppSelector(getCartData);
  const wishlistState = useAppSelector(getWishlistData);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery("");
    }
  };

  const handleMenuMouseEnter = (menuLabel: string) => {
    if (menuLabel === "Home") return; // Don't show mega menu for Home
    
    if (menuTimeoutRef.current) {
      clearTimeout(menuTimeoutRef.current);
    }
    setActiveMegaMenu(menuLabel);
  };

  const handleMenuMouseLeave = () => {
    menuTimeoutRef.current = setTimeout(() => {
      setActiveMegaMenu(null);
    }, 100);
  };

  const handleMegaMenuMouseEnter = () => {
    if (menuTimeoutRef.current) {
      clearTimeout(menuTimeoutRef.current);
    }
  };

  const handleMegaMenuMouseLeave = () => {
    menuTimeoutRef.current = setTimeout(() => {
      setActiveMegaMenu(null);
    }, 100);
  };

  // Mobile menu handlers
  const handleMobileMenuOpen = () => {
    setMobileMenuOpen('main');
    setMobileMenuCategory(null);
    setMobileMenuSubcategory(null);
  };

  const handleMobileMenuClose = () => {
    setMobileMenuOpen('closed');
    setMobileMenuCategory(null);
    setMobileMenuSubcategory(null);
  };

  const handleMobileCategorySelect = (categoryLabel: string) => {
    setMobileMenuCategory(categoryLabel);
    setMobileMenuOpen('category');
  };

  const handleMobileSubcategorySelect = (subcategoryTitle: string) => {
    setMobileMenuSubcategory(subcategoryTitle);
    setMobileMenuOpen('subcategory');
  };

  const handleMobileBack = () => {
    if (mobileMenuOpen === 'subcategory') {
      setMobileMenuOpen('category');
      setMobileMenuSubcategory(null);
    } else if (mobileMenuOpen === 'category') {
      setMobileMenuOpen('main');
      setMobileMenuCategory(null);
    }
  };

  // Profile dropdown handlers
  const toggleProfileDropdown = () => {
    setProfileDropdownOpen(!profileDropdownOpen);
  };

  const handleLogout = () => {
    dispatch(logoutUser()); // Changed from logout() to logoutUser()
    setProfileDropdownOpen(false);
    navigate("/login");
  };

  // Close profile dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target as Node)) {
        setProfileDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Clear timeout on unmount
  React.useEffect(() => {
    return () => {
      if (menuTimeoutRef.current) {
        clearTimeout(menuTimeoutRef.current);
      }
    };
  }, []);

  // Helper function to get mega menu data for mobile
  const getMobileMenuData = () => {
    if (!mobileMenuCategory) return null;
    return MEGA_MENU_DATA[mobileMenuCategory as keyof typeof MEGA_MENU_DATA];
  };

  // Helper function to get subcategory items
  const getSubcategoryItems = () => {
    if (!mobileMenuCategory || !mobileMenuSubcategory) return [];
    const data = getMobileMenuData();
    if (!data) return [];
    
    const section = data.sections.find(sec => sec.title === mobileMenuSubcategory);
    return section ? section.items : [];
  };

  // Convert item names to URL-friendly slugs
  const createSlug = (text: string) => {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  };

  // Handle mobile menu link click
  const handleMobileLinkClick = () => {
    setMobileMenuOpen('closed');
    setMobileMenuCategory(null);
    setMobileMenuSubcategory(null);
  };

  // Update NAVBAR_MENU_ITEMS to include Home at the beginning
  const updatedNavbarItems = [
    { label: "Home", path: "/" },
    ...NAVBAR_MENU_ITEMS
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center space-x-2 flex-shrink-0"
          >
            <div className="text-2xl md:text-3xl font-bold text-primary">
              Crafteo
            </div>           
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8 flex-1 justify-center">
            {updatedNavbarItems.map((item, index) => (
              <div
                key={index}
                className="relative"
                onMouseEnter={() => handleMenuMouseEnter(item.label)}
                onMouseLeave={handleMenuMouseLeave}
              >
                <Link
                  to={item.path}
                  className="flex items-center space-x-1 text-sm font-bold text-gray-800 hover:text-primary transition-colors duration-200 uppercase tracking-wide py-6"
                >
                  <span>{item.label}</span>
                </Link>
              </div>
            ))}
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex items-center flex-1 max-w-sm mx-4">
            <form onSubmit={handleSearch} className="w-full relative">
              <input
                type="text"
                placeholder="Search for products, brands and more"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 pl-10 bg-gray-100 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            </form>
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-4 md:space-x-6">
            {/* Search Icon - Mobile */}
            <button
              className="md:hidden p-2 text-gray-600 hover:text-primary"
              onClick={() => {
                /* Toggle mobile search */
              }}
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Profile Dropdown */}
           {/* Profile Dropdown */}
<div className="relative" ref={profileDropdownRef}>
  <button
    onClick={toggleProfileDropdown}
    className="flex flex-col items-center group"
  >
    <User className="w-5 h-5 md:w-6 md:h-6 text-gray-700 group-hover:text-primary transition-colors" />
    <span className="hidden md:block text-xs font-semibold text-gray-700 group-hover:text-primary mt-1">
      Profile
    </span>
  </button>

  {/* Profile Dropdown Menu - Myntra Style */}
  {profileDropdownOpen && (
    <div className="absolute right-0 mt-2 w-80 bg-white rounded-md shadow-xl border border-gray-200 z-50 overflow-hidden">
      <div className="p-5">
        {/* Welcome Section */}
        <div className="mb-6">
          <h3 className="text-base font-medium text-gray-900 mb-1">
            Welcome
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            To access account and manage orders
          </p>
          {isAuthenticated ? (
            <div className="space-y-3">
              <Link
                to="/profile"
                onClick={() => setProfileDropdownOpen(false)}
                className="block w-full py-2.5 text-center bg-primary text-white text-sm font-bold rounded-md hover:bg-primary-dark transition-colors"
              >
                View Profile
              </Link>
              <button
                onClick={handleLogout}
                className="block w-full py-2.5 text-center border border-primary text-primary text-sm font-bold rounded-md hover:bg-primary/5 transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <Link
                to="/login"
                onClick={() => setProfileDropdownOpen(false)}
                className="block w-full py-2.5 text-center bg-primary text-white text-sm font-bold rounded-md hover:bg-primary-dark transition-colors"
              >
                LOGIN / SIGNUP
              </Link>
              <p className="text-xs text-center text-gray-500">
                New customer?{" "}
                <Link
                  to="/signup"
                  onClick={() => setProfileDropdownOpen(false)}
                  className="text-primary font-medium hover:underline"
                >
                  Sign Up
                </Link>
              </p>
            </div>
          )}
        </div>

        {/* Two Column Layout for Authenticated Users */}
        {isAuthenticated ? (
          <>
            {/* Left Column - Orders, Wishlist, etc. */}
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                {/* Column 1 */}
                <div>
                  <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-3">
                    My Account
                  </h4>
                  <ul className="space-y-2">
                    <li>
                      <Link
                        to="/orders"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center justify-between text-sm text-gray-700 hover:text-primary py-1.5"
                      >
                        <span>Orders</span>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/wishlist"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center justify-between text-sm text-gray-700 hover:text-primary py-1.5"
                      >
                        <span>Wishlist</span>
                        <span className="inline-flex items-center">
                          <span className="text-xs bg-red-500 text-white px-1.5 py-0.5 rounded ml-2">
                            New
                          </span>
                          <ChevronRight className="w-4 h-4 text-gray-400 ml-2" />
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/gift-cards"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center justify-between text-sm text-gray-700 hover:text-primary py-1.5"
                      >
                        <span>Gift Cards</span>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/contact"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center justify-between text-sm text-gray-700 hover:text-primary py-1.5"
                      >
                        <span>Contact Us</span>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/insider"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center justify-between text-sm text-gray-700 hover:text-primary py-1.5"
                      >
                        <span>Crafteo Insider</span>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </Link>
                    </li>
                  </ul>
                </div>

                {/* Column 2 */}
                <div>
                  <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-3">
                    Myntra Credit
                  </h4>
                  <ul className="space-y-2">
                    <li>
                      <Link
                        to="/credit"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center justify-between text-sm text-gray-700 hover:text-primary py-1.5"
                      >
                        <span>Myntra Credit</span>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/coupons"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center justify-between text-sm text-gray-700 hover:text-primary py-1.5"
                      >
                        <span>Coupons</span>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/saved-cards"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center justify-between text-sm text-gray-700 hover:text-primary py-1.5"
                      >
                        <span>Saved Cards</span>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/saved-upi"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center justify-between text-sm text-gray-700 hover:text-primary py-1.5"
                      >
                        <span>Saved UPI</span>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/addresses"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center justify-between text-sm text-gray-700 hover:text-primary py-1.5"
                      >
                        <span>Saved Addresses</span>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Horizontal Divider */}
            <div className="my-6">
              <div className="border-t border-gray-200"></div>
            </div>

            {/* Bottom Section */}
            <div className="space-y-3">
              <Link
                to="/rewards"
                onClick={() => setProfileDropdownOpen(false)}
                className="flex items-center justify-between text-sm font-medium text-gray-900 hover:text-primary py-2"
              >
                <span>Rewards</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </Link>
              <Link
                to="/help-center"
                onClick={() => setProfileDropdownOpen(false)}
                className="flex items-center justify-between text-sm font-medium text-gray-900 hover:text-primary py-2"
              >
                <span>Help Center</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </Link>
              <Link
                to="/settings"
                onClick={() => setProfileDropdownOpen(false)}
                className="flex items-center justify-between text-sm font-medium text-gray-900 hover:text-primary py-2"
              >
                <span>Account Settings</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </Link>
            </div>
          </>
        ) : (
          /* For Non-Authenticated Users - Show Benefits */
          <div className="border-t border-gray-100 pt-4 mt-4">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">
              Benefits of Signing Up
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start">
                <div className="w-4 h-4 rounded-full bg-green-100 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                </div>
                <span>Access your order history</span>
              </li>
              <li className="flex items-start">
                <div className="w-4 h-4 rounded-full bg-green-100 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                </div>
                <span>Save items to your wishlist</span>
              </li>
              <li className="flex items-start">
                <div className="w-4 h-4 rounded-full bg-green-100 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                </div>
                <span>Get exclusive offers & discounts</span>
              </li>
              <li className="flex items-start">
                <div className="w-4 h-4 rounded-full bg-green-100 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                </div>
                <span>Faster checkout experience</span>
              </li>
            </ul>
          </div>
        )}
      </div>

      {/* Footer for authenticated users */}
      {isAuthenticated && (
        <div className="bg-gray-50 border-t border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div className="text-xs text-gray-600">
              <p className="font-medium text-gray-900">Crafteo Point Balance</p>
              <p className="mt-0.5">Earn points on every purchase</p>
            </div>
            <div className="bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-full">
              0 Pts
            </div>
          </div>
        </div>
      )}
    </div>
  )}
</div>

            {/* Wishlist */}
            <Link to="/wishlist" className="flex flex-col items-center group relative">
              <Heart className="w-5 h-5 md:w-6 md:h-6 text-gray-700 group-hover:text-primary transition-colors" />
              {wishlistState.totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">
                  {wishlistState.totalItems}
                </span>
              )}
              <span className="hidden md:block text-xs font-semibold text-gray-700 group-hover:text-primary mt-1">
                Wishlist
              </span>
            </Link>

            {/* Cart */}
            <Link to="/cart" className="flex flex-col items-center group relative">
              <ShoppingBag className="w-5 h-5 md:w-6 md:h-6 text-gray-700 group-hover:text-primary transition-colors" />
              {cartState.totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">
                  {cartState.totalItems}
                </span>
              )}
              <span className="hidden md:block text-xs font-semibold text-gray-700 group-hover:text-primary mt-1">
                Bag
              </span>
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden p-2 text-gray-600 hover:text-primary"
              onClick={handleMobileMenuOpen}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden pb-3">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder="Search for products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 pl-10 bg-gray-100 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          </form>
        </div>
      </div>

      {/* Mega Menu Container - Don't show for Home */}
      {activeMegaMenu && activeMegaMenu !== "Home" && (
        <div 
          className="absolute left-0 right-0 bg-white shadow-2xl border-t border-background-gray z-40"
          onMouseEnter={handleMegaMenuMouseEnter}
          onMouseLeave={handleMegaMenuMouseLeave}
        >
          {updatedNavbarItems.map((item) => (
            activeMegaMenu === item.label && item.label !== "Home" && (
              <MegaMenu
                key={item.label}
                data={MEGA_MENU_DATA[item.label as keyof typeof MEGA_MENU_DATA]}
                isVisible={true}
              />
            )
          ))}
        </div>
      )}

      {/* Mobile Menu Overlay */}
      <div
        className={clsx(
          "lg:hidden fixed inset-0 bg-black transition-opacity duration-300 z-50",
          mobileMenuOpen !== 'closed' ? "opacity-50" : "opacity-0 pointer-events-none"
        )}
        onClick={handleMobileMenuClose}
      />

      {/* Mobile Menu Panel */}
      <div
        className={clsx(
          "lg:hidden fixed top-0 left-0 h-full w-4/5 max-w-sm bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out",
          mobileMenuOpen !== 'closed' ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Mobile Menu Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            {mobileMenuOpen !== 'main' && (
              <button
                onClick={handleMobileBack}
                className="p-1 text-gray-600 hover:text-primary"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}
            <h2 className="text-lg font-bold text-gray-800">
              {mobileMenuOpen === 'main' && 'Menu'}
              {mobileMenuOpen === 'category' && mobileMenuCategory}
              {mobileMenuOpen === 'subcategory' && mobileMenuSubcategory}
            </h2>
          </div>
          <button
            onClick={handleMobileMenuClose}
            className="p-1 text-gray-600 hover:text-primary"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Main Menu Items */}
        {mobileMenuOpen === 'main' && (
          <div className="overflow-y-auto h-[calc(100vh-64px)]">
            <div className="space-y-1 p-2">
              {updatedNavbarItems.map((item, index) => {
                const hasMegaMenu = item.label !== "Home" && 
                  MEGA_MENU_DATA[item.label as keyof typeof MEGA_MENU_DATA];
                return (
                  <button
                    key={index}
                    onClick={() => {
                      if (hasMegaMenu) {
                        handleMobileCategorySelect(item.label);
                      } else {
                        navigate(item.path);
                        handleMobileMenuClose();
                      }
                    }}
                    className={clsx(
                      "flex items-center justify-between w-full p-3 text-left text-sm font-semibold text-gray-800 hover:bg-gray-50 rounded-md",
                      hasMegaMenu ? "" : "hover:text-primary"
                    )}
                  >
                    <span>{item.label}</span>
                    {hasMegaMenu && (
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Category Menu */}
        {mobileMenuOpen === 'category' && mobileMenuCategory && mobileMenuCategory !== "Home" && (
          <div className="overflow-y-auto h-[calc(100vh-64px)]">
            <div className="space-y-1 p-2">
              {/* Direct category link */}
              <Link
                to={`/${createSlug(mobileMenuCategory)}`}
                onClick={handleMobileLinkClick}
                className="flex items-center justify-between w-full p-3 text-left text-sm font-bold text-primary hover:bg-gray-50 rounded-md border-b border-gray-100"
              >
                <span>View All in {mobileMenuCategory}</span>
                <ChevronRight className="w-4 h-4" />
              </Link>

              {/* Subcategories */}
              {getMobileMenuData()?.sections.map((section, index) => (
                <button
                  key={index}
                  onClick={() => handleMobileSubcategorySelect(section.title)}
                  className="flex items-center justify-between w-full p-3 text-left text-sm font-semibold text-gray-800 hover:bg-gray-50 rounded-md"
                >
                  <span>{section.title}</span>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Subcategory Items */}
        {mobileMenuOpen === 'subcategory' && mobileMenuCategory && mobileMenuSubcategory && mobileMenuCategory !== "Home" && (
          <div className="overflow-y-auto h-[calc(100vh-64px)]">
            <div className="space-y-1 p-2">
              {/* Direct subcategory link */}
              <Link
                to={`/${createSlug(mobileMenuCategory)}/${createSlug(mobileMenuSubcategory)}`}
                onClick={handleMobileLinkClick}
                className="flex items-center justify-between w-full p-3 text-left text-sm font-bold text-primary hover:bg-gray-50 rounded-md border-b border-gray-100"
              >
                <span>View All in {mobileMenuSubcategory}</span>
                <ChevronRight className="w-4 h-4" />
              </Link>

              {/* Items list */}
              {getSubcategoryItems().map((item, index) => (
                <Link
                  key={index}
                  to={`/${createSlug(mobileMenuCategory)}/${createSlug(mobileMenuSubcategory)}/${createSlug(item)}`}
                  onClick={handleMobileLinkClick}
                  className="flex items-center w-full p-3 text-left text-sm text-gray-700 hover:bg-gray-50 hover:text-primary rounded-md"
                >
                  <span>{item}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;