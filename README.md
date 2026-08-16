# Avakya.in - Modern Architecture Portfolio

A premium, interactive portfolio website for Avakya.in showcasing modern residential architecture, 3D renderings, and architectural services by Badri.

## 🎨 Design Overview

### Color Palette
- **Primary**: Dark & Bold theme with charcoal navy backgrounds (`#0f172a`, `#1e293b`)
- **Accent**: Amber/Gold highlights (`#f59e0b`) for CTAs and interactive elements
- **Text**: Light gray on dark for optimal contrast and readability

### Typography
- **Display Font**: Playfair Display (elegant serif for headings)
- **Body Font**: Inter (clean, modern sans-serif)
- **Responsive sizing**: Fluid typography using `clamp()` for scalability

### Design Principles
- Clean, premium aesthetic suitable for architecture/construction
- Strong spacing and generous whitespace
- Consistent border radius (rounded-xl, rounded-2xl)
- Subtle glow effects on primary elements
- Glass-morphism accents with backdrop blur

## 🏗️ Folder Structure

```
Badri_project/
├── public/
│   └── logo.svg (optional - add your logo here)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Fixed navigation with smooth scroll
│   │   ├── Hero.jsx             # Animated hero with CTA buttons
│   │   ├── About.jsx            # About section with reveal animations
│   │   ├── Services.jsx         # Service cards with hover interactions
│   │   ├── Projects.jsx         # Gallery with filters, pagination & lightbox
│   │   ├── Testimonials.jsx     # Animated carousel with auto-play
│   │   ├── Contact.jsx          # Contact form + address info
│   │   └── Footer.jsx           # Footer with quick links
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # React entry point
│   └── index.css                # Global styles + Tailwind
├── index.html                   # HTML entry point
├── package.json                 # Dependencies
├── vite.config.js               # Vite configuration
├── tailwind.config.js           # Tailwind configuration
├── postcss.config.js            # PostCSS configuration
├── .eslintrc.cjs                # ESLint configuration
├── .gitignore                   # Git ignore file
└── README.md                    # This file
```

## ✨ Features

### Highly Interactive UI
- **Smooth Scroll**: Navigation links scroll smoothly to sections
- **Framer Motion Animations**: Reveal animations, page transitions, hover effects
- **Carousel**: Auto-playing testimonials with manual controls and indicators
- **Pagination**: Client-side pagination for project gallery (6 per page)
- **Lightbox Modal**: Click any project to view in fullscreen with details
- **Micro-interactions**: Hover effects on cards, buttons, and links
- **Mobile Menu**: Responsive hamburger menu with slide-down animation

### Sections
1. **Hero**: Animated headline, CTA buttons, stats grid, scroll indicator
2. **About**: Introduce Badri with image, philosophy cards, and achievements
3. **Services**: 6 service cards with icons and hover effects
4. **Projects**: 6 featured projects with category filters, pagination, and lightbox
5. **Testimonials**: 4 client testimonials in an auto-playing carousel
6. **Contact**: Form (static) + contact info cards + social links
7. **Footer**: Brand, quick links, services list, contact info, social icons

### Responsive Design
- Mobile-first approach
- Breakpoints: `sm` (640px), `md` (768px), `lg` (1024px)
- Hamburger menu for mobile
- Fluid typography and spacing
- Optimized image sizes

### Accessibility
- Semantic HTML5 elements
- ARIA labels on buttons and navigation
- Keyboard navigable (Tab, Enter)
- Focus visible states
- Alt text on all images
- Good color contrast (WCAG AA)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm (or yarn/pnpm)

### Installation

1. **Navigate to project directory**:
   ```bash
   cd C:\Users\srujankumar_lolam\Desktop\Badri_project
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   - The dev server will automatically open at `http://localhost:3000`
   - Or manually visit the URL shown in the terminal

### Build for Production

1. **Create production build**:
   ```bash
   npm run build
   ```

2. **Preview production build locally**:
   ```bash
   npm run preview
   ```

   The optimized static files will be in the `dist/` folder.

## 🌐 Deployment

### Option 1: Netlify (Recommended)

1. **Install Netlify CLI** (optional):
   ```bash
   npm install -g netlify-cli
   ```

2. **Deploy**:
   - Drag-and-drop the `dist/` folder to [app.netlify.com/drop](https://app.netlify.com/drop)
   - OR use CLI: `netlify deploy --prod --dir=dist`

3. **Continuous Deployment**:
   - Connect your Git repository to Netlify
   - Build command: `npm run build`
   - Publish directory: `dist`

### Option 2: Vercel

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel --prod
   ```

   Or connect your Git repository at [vercel.com](https://vercel.com)

### Option 3: GitHub Pages

1. **Install gh-pages**:
   ```bash
   npm install -D gh-pages
   ```

2. **Add to package.json**:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. **Update vite.config.js** (add base URL):
   ```js
   export default defineConfig({
     base: '/your-repo-name/',
     // ... rest of config
   })
   ```

4. **Deploy**:
   ```bash
   npm run deploy
   ```

### Option 4: Traditional Static Hosting

1. Build the project: `npm run build`
2. Upload the entire `dist/` folder to your hosting provider via FTP/SFTP
3. Point your domain to the `dist/` folder

## 🎯 Customization Guide

### Update Content

1. **Hero Section** (`src/components/Hero.jsx`):
   - Line 46-48: Edit headline and tagline
   - Line 73-78: Update stats

2. **About Section** (`src/components/About.jsx`):
   - Line 52: Edit image URL
   - Line 72-77: Update about text
   - Line 83-103: Edit philosophy cards

3. **Services** (`src/components/Services.jsx`):
   - Line 4-54: Update service cards (title, description, icon)

4. **Projects** (`src/components/Projects.jsx`):
   - Line 6-41: Update project data (images, titles, descriptions)
   - Line 43: Edit category filters

5. **Testimonials** (`src/components/Testimonials.jsx`):
   - Line 6-37: Update testimonial data

6. **Contact** (`src/components/Contact.jsx`):
   - Line 189-196: Update office address
   - Line 214: Update email
   - Line 232: Update phone

### Change Colors

Edit `tailwind.config.js`:
- Line 10-33: Update color palette (primary, dark, accent)

### Change Fonts

Edit `index.html` (line 10-11):
- Replace Google Fonts URL
- Update `tailwind.config.js` line 36-37

### Add/Remove Sections

Edit `src/App.jsx`:
- Import new component
- Add to `<main>` tag

### Update Images

Replace placeholder Unsplash URLs with:
- Local images in `public/` folder (e.g., `/images/hero.jpg`)
- Your own Unsplash/Pexels URLs
- Optimized images from your CDN

## 📦 Technologies Used

- **React 18.3** - UI library
- **Vite 5.3** - Build tool (fast HMR)
- **Tailwind CSS 3.4** - Utility-first CSS
- **Framer Motion 11.3** - Animation library
- **React Intersection Observer** - Scroll-triggered animations
- **ESLint** - Code quality

## 🔧 Configuration Files

- `vite.config.js` - Vite build configuration
- `tailwind.config.js` - Tailwind theme customization
- `postcss.config.js` - PostCSS plugins
- `.eslintrc.cjs` - Linting rules

## 📱 Browser Support

- Chrome/Edge (last 2 versions)
- Firefox (last 2 versions)
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Android)

## ⚡ Performance Optimization

- Code splitting via Vite
- Lazy loading images (native `loading="lazy"`)
- Optimized Framer Motion animations
- Minimal dependencies (~300KB gzipped)
- Font optimization via Google Fonts

## 🐛 Troubleshooting

### Issue: `npm install` fails
- Solution: Delete `node_modules` and `package-lock.json`, then run `npm install` again

### Issue: Dev server won't start
- Solution: Check if port 3000 is in use. Change port in `vite.config.js` line 7

### Issue: Images not loading
- Solution: Verify image URLs are correct and accessible

### Issue: Animations too slow/fast
- Solution: Adjust `duration` values in component files (search for `transition`)

## 📄 License

This project is provided as-is for Avakya.in. Feel free to modify and deploy.

## 🤝 Support

For questions or issues:
- Check this README first
- Review component comments in code
- Contact the developer

---

**Built with ❤️ for Avakya.in by Badri**

*Modern Homes, Thoughtfully Built.*
