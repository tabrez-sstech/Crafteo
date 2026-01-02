

// API Response Codes
export const SUCCESS_CODE = 200;
export const ERROR_CODE = 400;
export const UNAUTHORIZED_CODE = 401;
export const NOT_FOUND_CODE = 404;
export const SERVER_ERROR_CODE = 500;

// Pagination
export const PAGE_LIMIT = 12; // Number of products per page
export const ITEMS_PER_PAGE_OPTIONS = [12, 24, 36, 48];

// User Roles
export const SUPER_ADMIN = "super_admin";
export const ADMIN = "admin";
export const USER = "user";
export const VENDOR = "vendor";

// Product Categories
export const CATEGORIES = [
  "Home Decor",
  "Jewelry",
  "Pottery",
  "Textiles",
  "Art",
  "Accessories",
  "Furniture",
  "Toys",
];

// Sort Options
export const SORT_OPTIONS = [
  { value: "popular", label: "Popularity" },
  { value: "newest", label: "What's New" },
  { value: "price_low", label: "Price: Low to High" },
  { value: "price_high", label: "Price: High to Low" },
  { value: "discount", label: "Better Discount" },
];

// Filter Options
export const PRICE_RANGES = [
  { min: 0, max: 500, label: "Under ₹500" },
  { min: 500, max: 1000, label: "₹500 - ₹1000" },
  { min: 1000, max: 2000, label: "₹1000 - ₹2000" },
  { min: 2000, max: 5000, label: "₹2000 - ₹5000" },
  { min: 5000, max: 999999, label: "Above ₹5000" },
];

// Account Details Types
export const ACCOUNT_BASIC_DETAILS = "basic";
export const ACCOUNT_BILLING_DETAILS = "billing";

// Local Storage Keys
export const AUTH_TOKEN_KEY = "authToken";
export const REFRESH_TOKEN_KEY = "refreshToken";
export const USER_DATA_KEY = "userData";
export const CART_KEY = "cart";
export const WISHLIST_KEY = "wishlist";

// Toast Messages
export const TOAST_MESSAGES = {
  SUCCESS: {
    ADD_TO_CART: "Product added to cart successfully!",
    REMOVE_FROM_CART: "Product removed from cart",
    ADD_TO_WISHLIST: "Added to wishlist",
    REMOVE_FROM_WISHLIST: "Removed from wishlist",
    ORDER_PLACED: "Order placed successfully!",
    PROFILE_UPDATED: "Profile updated successfully",
  },
  ERROR: {
    GENERIC: "Something went wrong. Please try again.",
    NETWORK: "Network error. Please check your connection.",
    INVALID_CREDENTIALS: "Invalid email or password",
    UNAUTHORIZED: "You don't have permission to access this.",
  },
};

// Image Placeholders
export const IMAGE_PLACEHOLDERS = {
  BANNER: "UPLOAD_BANNER_IMAGE",
  PRODUCT: "UPLOAD_PRODUCT_IMAGE",
  CATEGORY: "UPLOAD_CATEGORY_IMAGE",
  USER_AVATAR: "UPLOAD_USER_AVATAR",
  VENDOR_LOGO: "UPLOAD_VENDOR_LOGO",
};

// Breakpoints (matching Tailwind defaults)
export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  "2XL": 1536,
};

// Currency
export const CURRENCY = "₹";
export const CURRENCY_CODE = "INR";

// Navbar Menu Items - Myntra Style Mega Menu Structure
export const NAVBAR_MENU_ITEMS = [
  { label: "MEN", path: "/men", },
  { label: "WOMEN", path: "/women", },
  { label: "KIDS", path: "/kids",},
  { label: "SAND ART", path: "/sand-art" },
  { label: "HOME & LIVING", path: "/home-living", },
];

// Mega Menu Structure
export const MEGA_MENU_DATA = {
  MEN: {
    title: "MEN",
    subtitle: "Handcrafted – Ready-Made Only",
    icon: "👨",
    sections: [
      {
        title: "Accessories",
        items: [
          "Handmade Keychains (Wood, Metal, Leather)",
          "Leather Wallets",
          "Handcrafted Belts",
          "Bracelets (Beaded, Metal, Thread)",
          "Rings (Metal, Stone)",
          "Neck Chains",
          "Handcrafted Cufflinks",
          "Pocket Diaries & Notebooks",
        ],
      },
      {
        title: "Bags & Utility",
        items: [
          "Leather Sling Bags",
          "Handcrafted Travel Pouches",
          "Tool & Utility Pouches",
          "Crossbody Bags",
          "Mini Backpacks (Craft Based)",
        ],
      },
      {
        title: "Grooming & Wellness",
        items: [
          "Handmade Soap Bars",
          "Natural Oils & Balms",
          "Wooden Beard Combs",
          "Grooming Accessories (Brass/Wood)",
        ],
      },
      {
        title: "Home & Desk",
        items: [
          "Wooden Desk Organizers",
          "Pen Holders",
          "Coasters",
          "Table Decor",
          "Incense Holders",
          "Candle Stands",
        ],
      },
      {
        title: "Gifting",
        items: [
          "Gift Sets (Non-Customized)",
          "Festival Gift Packs",
          "Utility Gift Combos",
        ],
      },
    ],
  },
  WOMEN: {
    title: "WOMEN",
    subtitle: "Handcrafted – Ready-Made Only",
    icon: "👩",
    sections: [
      {
        title: "Jewelry",
        items: [
          "Silver Jewelry",
          "Oxidized Jewelry",
          "Beaded Jewelry",
          "Terracotta Jewelry",
          "Glass & Resin Jewelry",
          "Stone Jewelry Sets",
          "Bangles & Earrings",
        ],
      },
      {
        title: "Bags & Accessories",
        items: [
          "Handcrafted Handbags",
          "Potli Bags",
          "Clutches",
          "Sling Bags",
          "Pouches",
          "Coin Holders",
          "Keychains",
        ],
      },
      {
        title: "Beauty & Wellness",
        items: [
          "Handmade Soaps",
          "Herbal Care Products",
          "Aroma Candles",
          "Wooden Mirrors",
          "Storage Boxes",
        ],
      },
      {
        title: "Home Decor",
        items: [
          "Decorative Vases",
          "Candle Holders",
          "Wall Plates",
          "Brass Decor Items",
          "Diyas & Lamps",
          "Table Accents",
        ],
      },
      {
        title: "Gifting",
        items: [
          "Decorative Gift Boxes",
          "Festive Gift Hampers",
          "Ready-Made Gift Sets",
        ],
      },
    ],
  },
  KIDS: {
    title: "KIDS",
    subtitle: "Handcrafted – Ready-Made Only",
    icon: "🧒",
    sections: [
      {
        title: "Toys & Games",
        items: [
          "Wooden Toys",
          "Educational Toys",
          "Traditional Indian Toys",
          "Board Games",
          "Soft Toys (Handmade)",
          "Pull & Push Toys",
        ],
      },
      {
        title: "Art & Learning",
        items: [
          "Craft Kits",
          "Painting Sets",
          "DIY Art Boxes",
          "Wooden Puzzles",
          "Learning Boards",
        ],
      },
      {
        title: "Room Decor",
        items: [
          "Lamps",
          "Wall Hangings",
          "Decorative Storage Boxes",
          "Desk Organizers",
        ],
      },
      {
        title: "Gifting",
        items: [
          "Kids Gift Packs",
          "Festival Gift Boxes",
          "Return Gift Sets",
        ],
      },
    ],
  },
  "SAND ART": {
    title: "SAND ART",
    subtitle: "Ready-Made Only",
    icon: "🏜️",
    sections: [
      {
        title: "Decorative Art",
        items: [
          "Sand Art Bottles",
          "Sand Art Showpieces",
          "Layered Sand Jars",
          "Mini Sand Sculptures",
        ],
      },
      {
        title: "Wall Art",
        items: [
          "Framed Sand Art",
          "Texture Sand Paintings",
          "3D Sand Art Frames",
          "Mandala Sand Art",
        ],
      },
      {
        title: "Table & Utility Decor",
        items: [
          "Paperweights",
          "Table Showpieces",
          "Decorative Containers",
          "Souvenir Pieces",
        ],
      },
      {
        title: "Gift Items",
        items: [
          "Sand Art Gift Sets",
          "Festival Decor Items",
        ],
      },
    ],
  },
  "HOME & LIVING": {
    title: "HOME & LIVING",
    subtitle: "Common Collection",
    icon: "🏡",
    sections: [
      {
        title: "Decor",
        items: [
          "Wall Decor",
          "Table Decor",
          "Lighting",
          "Storage & Organizers",
          "Kitchen Decor",
        ],
      },
      {
        title: "Eco-Friendly",
        items: [
          "Bamboo Products",
          "Wooden Utilities",
          "Natural Fiber Products",
          "Reusable Decor Items",
        ],
      },
      {
        title: "Festive Collection",
        items: [
          "Diwali Decor",
          "Christmas Decor",
          "Wedding Decor",
          "Pooja Essentials",
        ],
      },
    ],
  },
};
