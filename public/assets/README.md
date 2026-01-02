# Assets Folder

## 📁 Directory Structure

```
assets/
├── images/
│   ├── banners/          # Banner images for homepage
│   ├── products/         # Product images
│   ├── categories/       # Category images
│   └── logos/           # Logo files
```

## 🖼️ Image Guidelines

### Banner Images
- **Size**: 1920x600px (desktop), 768x400px (tablet), 375x300px (mobile)
- **Format**: JPG or PNG
- **Max Size**: 500KB per image
- **Location**: `/assets/images/banners/`

### Product Images
- **Size**: 600x800px (3:4 aspect ratio)
- **Format**: JPG or PNG
- **Max Size**: 200KB per image
- **Location**: `/assets/images/products/`

### Category Images
- **Size**: 400x400px (square)
- **Format**: PNG with transparency
- **Max Size**: 100KB per image
- **Location**: `/assets/images/categories/`

### Logos
- **Size**: Multiple sizes (192x192, 512x512)
- **Format**: PNG
- **Location**: `/assets/images/logos/`

## 📝 How to Use

1. Place your images in the appropriate folders
2. Update the image paths in your components:

```typescript
// Example in Banner.tsx
image: "/assets/images/banners/banner1.jpg"

// Example in ProductCard.tsx
image: "/assets/images/products/product1.jpg"
```

## 🎨 Recommended Tools

- **Image Optimization**: TinyPNG, ImageOptim
- **Image Editing**: Figma, Canva, Photoshop
- **Placeholder Images**: Unsplash, Pexels

## 💡 Tips

- Always optimize images before uploading
- Use descriptive filenames (e.g., `handmade-pottery-vase.jpg`)
- Keep backup copies of original high-res images
- Use WebP format for better performance when possible
