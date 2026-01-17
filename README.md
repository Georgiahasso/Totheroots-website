# To The Roots - Website

> "The Roots That Bind Us"

A website dedicated to reconnecting people with their essential humanity through conversations, shared experiences, and visual storytelling.

## 📋 Table of Contents

- [Overview](#overview)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Adding Your Assets](#adding-your-assets)
- [Brand Guidelines](#brand-guidelines)
- [Customization](#customization)
- [Deployment](#deployment)
- [Support](#support)

## 🌱 Overview

**To The Roots** is a website that fosters deeper understanding, empathy, and unity. The site features:

- **Hero Section**: Compelling introduction to the mission
- **About Section**: Core values and philosophy
- **Stories Section**: Video stories of human connection
- **Connect Section**: Form for visitors to share their stories
- **Contact Section**: Ways to get in touch

## 📁 Project Structure

```
Totheroots website/
├── index.html              # Main HTML file
├── styles.css              # All styling
├── script.js               # JavaScript functionality
├── brand-config.js         # Brand configuration
├── README.md              # This file
│
├── assets/                # Media assets folder
│   ├── images/           # Photos and images
│   ├── videos/           # Video files
│   ├── logos/            # Logo variations
│   └── icons/            # SVG icons
│
└── [legacy files]         # Old files (can be deleted)
    ├── brand guide
    └── claude code
```

## 🚀 Getting Started

### Step 1: Open the Website

1. Navigate to the project folder
2. Double-click `index.html` to open in your browser
3. Or use a local development server:

   ```bash
   # Using Python 3
   python3 -m http.server 8000

   # Using Node.js (if you have http-server installed)
   npx http-server
   ```

### Step 2: Add Your Assets

The website is ready to use, but you'll need to add your media files:

1. **Images**: Add to `assets/images/` folder

   - `hero-background.jpg` - Main hero image
   - `roots-illustration.jpg` - About section image
   - `story1.jpg`, `story2.jpg`, `story3.jpg` - Story thumbnails
   - `connection.jpg` - Connect section image

2. **Videos**: Add to `assets/videos/` folder

   - `story1.mp4`, `story2.mp4`, `story3.mp4` - Story videos

3. **Logos**: Add to `assets/logos/` folder

   - `logo.png` - Main logo (transparent PNG)

4. **Icons**: Add to `assets/icons/` folder
   - `connection.svg`, `authenticity.svg`, `humility.svg`, `unity.svg`
   - `instagram.svg`, `facebook.svg`, `twitter.svg`, `youtube.svg`

📖 **Check the README.md file in each assets subfolder for detailed requirements!**

## 🎨 Brand Guidelines

### Colors

The website uses these brand colors (already implemented in CSS):

- **Primary Dark Brown**: `#422B1C` - Grounding and stability
- **Earthy Olive**: `#6C6520` - Wisdom and connection to nature
- **Clay Orange**: `#AD4C06` - Creativity and warmth
- **Golden Sand**: `#CB9F4E` - Light, harmony, and openness

### Typography

- **Headings**: Crimson Text (serif) - Elegant and readable
- **Body**: Montserrat (sans-serif) - Clean and modern

### Visual Style

- Natural, authentic imagery
- Warm lighting and earthy tones
- Real moments over staged photos
- Human connection at the center

## ⚙️ Customization

### Updating Content

#### 1. Change Text Content

Edit `index.html` to update:

- Mission statement
- Core values descriptions
- Story titles and descriptions
- Contact information

#### 2. Modify Colors

Edit `styles.css` - change CSS variables at the top:

```css
:root {
  --primary-dark-brown: #422b1c;
  --earthy-olive: #6c6520;
  --clay-orange: #ad4c06;
  --golden-sand: #cb9f4e;
}
```

#### 3. Add Functionality

Edit `script.js` to:

- Connect form to your email service
- Add analytics tracking
- Implement custom features

### Form Integration

The contact form is ready but needs backend integration. Options:

1. **Formspree** (Easy)

   ```html
   <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST"></form>
   ```

2. **Netlify Forms** (If hosting on Netlify)

   ```html
   <form name="contact" method="POST" data-netlify="true"></form>
   ```

3. **Custom Backend** (Advanced)
   - Update `script.js` to POST to your API endpoint
   - See commented example in the form submission handler

## 🚢 Deployment

### Option 1: Netlify (Recommended)

1. Create account at [netlify.com](https://netlify.com)
2. Drag and drop your project folder
3. Done! Your site is live

### Option 2: GitHub Pages

1. Create a GitHub repository
2. Push your code
3. Enable GitHub Pages in settings
4. Your site will be at `username.github.io/repo-name`

### Option 3: Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow prompts

### Before Deployment Checklist

- [ ] Add all images, videos, logos, and icons
- [ ] Update contact information
- [ ] Configure form submission
- [ ] Test on mobile devices
- [ ] Optimize images (compress for faster loading)
- [ ] Add your domain name (optional)

## 📱 Mobile Responsive

The website is fully responsive and includes:

- Mobile navigation menu
- Responsive grid layouts
- Touch-friendly buttons
- Optimized images for different screen sizes

## 🛠️ Features

### Implemented

- ✅ Responsive navigation with mobile menu
- ✅ Smooth scrolling
- ✅ Video modal for story videos
- ✅ Contact form (needs backend integration)
- ✅ Scroll animations
- ✅ Parallax hero effect
- ✅ Social media links

### Optional Enhancements (commented out in script.js)

- Scroll progress indicator
- Dynamic brand configuration loading

To enable, uncomment the relevant code in `script.js`.

## 📞 Support

### Quick Troubleshooting

**Images not showing?**

- Check file names match exactly (case-sensitive)
- Ensure files are in correct folders
- Check image file formats (JPG, PNG, SVG)

**Videos not playing?**

- Use MP4 format (H.264 codec)
- Check file size (large files may be slow)
- Ensure correct file paths

**Mobile menu not working?**

- Clear browser cache
- Check JavaScript console for errors
- Ensure script.js is loaded

### File Cleanup

You can safely delete these old files:

- `brand guide`
- `claude code`

They were replaced by the organized structure.

## 🎯 Next Steps

1. **Add Your Content**

   - Gather images, videos, and logos
   - Follow the guidelines in each assets folder

2. **Customize**

   - Update text to match your voice
   - Adjust colors if needed
   - Add your stories

3. **Test**

   - Check on different devices
   - Test all links and forms
   - Verify video playback

4. **Launch**
   - Choose hosting platform
   - Deploy your site
   - Share with the world!

## 📄 License

This website template is created for "To The Roots" brand. Customize and use as needed for your project.

---

**Built with ❤️ for fostering human connection**

_"When we know ourselves deeply, we can better see the human threads in others — realising that we're all part of the same tapestry."_
