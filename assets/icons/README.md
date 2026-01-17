# Icons Folder

This folder should contain all icon files used throughout the website.

## Required Icons

### Core Value Icons

These icons appear in the "About" section to represent the four core values:

- `connection.svg` - Icon representing connection and building bridges
- `authenticity.svg` - Icon representing authenticity and truth
- `humility.svg` - Icon representing humility and openness
- `unity.svg` - Icon representing unity in diversity

### Social Media Icons

- `instagram.svg` - Instagram icon
- `facebook.svg` - Facebook icon
- `twitter.svg` - Twitter/X icon
- `youtube.svg` - YouTube icon

## Icon Guidelines

### Technical Specifications

- **Format**: SVG (Scalable Vector Graphics) preferred
- **Size**: Design at 24x24px base, scalable to any size
- **Style**: Line icons or filled icons (be consistent)
- **Stroke**: 2px stroke weight recommended
- **Color**: Icons should be monochrome (single color)
  - Will be colored via CSS using the brand colors

### Design Style

- **Minimal**: Simple, clean lines
- **Organic**: Should feel natural, not overly geometric
- **Consistent**: All icons should share the same visual style
- **Recognizable**: Clear and easy to understand at small sizes

### Brand Colors for Icons

Icons will typically use:

- Primary Dark Brown (#422B1C) - Default state
- Clay Orange (#AD4C06) - Hover/active states
- Golden Sand (#CB9F4E) - Accent use
- White (#FFFFFF) - On dark backgrounds

## Icon Resources

### Free Icon Sets (that match the brand aesthetic)

1. **Feather Icons** - Clean, minimal line icons
2. **Heroicons** - Beautiful hand-crafted SVG icons
3. **Phosphor Icons** - Flexible icon family
4. **Iconoir** - Simple and minimal icons

### Custom Icon Creation

If creating custom icons:

1. Use design tools like Figma, Adobe Illustrator, or Inkscape
2. Maintain consistent stroke width (2px)
3. Use 24x24px artboard
4. Export as optimized SVG
5. Remove unnecessary metadata

### Value Icon Concepts

**Connection Icon Ideas:**

- Interconnected circles or nodes
- Bridge symbol
- Clasped hands
- Network/web pattern

**Authenticity Icon Ideas:**

- Fingerprint or thumbprint
- Shield with checkmark
- Heart with roots
- Open book

**Humility Icon Ideas:**

- Lotus flower
- Open hands
- Bowing figure
- Growing seedling

**Unity Icon Ideas:**

- Overlapping circles (Venn diagram)
- Circle of people holding hands
- Intertwined roots
- Mandala pattern

## Usage in Code

Icons are used in the HTML like this:

```html
<img src="assets/icons/connection.svg" alt="Connection icon" />
```

And styled via CSS to change colors on hover.
