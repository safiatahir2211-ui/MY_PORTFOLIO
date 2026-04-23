# Public Assets Folder

This folder contains static assets for your portfolio website.

## Images to Add

Place your images here with these recommended names:

### Profile Image
- **`profile.jpg`** or **`profile.png`**
  - Your professional photo
  - Recommended size: 500x500px (square)
  - Format: JPG or PNG
  - Keep file size under 500KB for fast loading

### Project Images
- **`project1.jpg`** - First project screenshot
- **`project2.jpg`** - Second project screenshot
- **`project3.jpg`** - Third project screenshot
- **`project4.jpg`** - Fourth project screenshot
  - Recommended size: 1200x800px (landscape)
  - Format: JPG or PNG
  - Keep each file under 1MB

### Optional Images
- **`favicon.ico`** - Browser tab icon (16x16px or 32x32px)
- **`apple-touch-icon.png`** - iOS home screen icon (180x180px)
- **`og-image.jpg`** - Social media preview image (1200x630px)

## Image Optimization Tips

1. **Compress images** before adding them:
   - Use tools like TinyPNG, Squoosh, or ImageOptim
   - Aim for good quality at smallest file size

2. **Use appropriate formats**:
   - JPG for photos and complex images
   - PNG for graphics with transparency
   - WebP for best compression (optional)

3. **Resize images** to recommended dimensions:
   - Don't use images larger than needed
   - Next.js will optimize them further

## Current Structure

```
public/
├── images/
│   ├── profile.jpg      (Add your photo here)
│   ├── project1.jpg     (Add project screenshots)
│   ├── project2.jpg
│   ├── project3.jpg
│   └── project4.jpg
├── favicon.ico          (Add browser icon)
├── apple-touch-icon.png (Optional)
└── og-image.jpg         (Optional - for social sharing)
```

## If You Don't Have Images Yet

Don't worry! The portfolio will work with placeholder images. You can:
1. Use temporary images from:
   - Unsplash.com (free stock photos)
   - Pexels.com (free stock photos)
   - Or create simple graphics

2. Replace them later with your actual photos/screenshots

## Notes

- All files in the `public/` folder are accessible at the root URL
- Example: `public/images/profile.jpg` → `/images/profile.jpg`
- Next.js automatically optimizes images for better performance
- Keep filenames lowercase and use hyphens instead of spaces

---

**Quick Tip**: Start with just a profile photo and add project images later as you complete projects!
