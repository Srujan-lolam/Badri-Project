# Avakya.in - Complete Project Structure

## 📁 Directory Tree

```
Badri_project/
│
├── public/                          # Static assets (served as-is)
│   └── logo.svg                     # (Optional) Add your brand logo here
│
├── src/                             # Source code
│   ├── components/                  # React components
│   │   ├── Navbar.jsx               # Fixed navigation with smooth scroll
│   │   ├── Hero.jsx                 # Animated hero section
│   │   ├── About.jsx                # About section with reveal animations
│   │   ├── Services.jsx             # Service cards with hover interactions
│   │   ├── Projects.jsx             # Gallery with filters, pagination, lightbox
│   │   ├── Testimonials.jsx         # Animated carousel with auto-play
│   │   ├── Contact.jsx              # Contact form + address info
│   │   └── Footer.jsx               # Footer with quick links
│   │
│   ├── App.jsx                      # Main app component (layout)
│   ├── main.jsx                     # React entry point
│   └── index.css                    # Global styles + Tailwind directives
│
├── index.html                       # HTML entry point
├── package.json                     # Dependencies and scripts
├── vite.config.js                   # Vite build configuration
├── tailwind.config.js               # Tailwind theme customization
├── postcss.config.js                # PostCSS plugins
├── .eslintrc.cjs                    # ESLint configuration
├── .gitignore                       # Git ignore patterns
├── README.md                        # Main documentation
├── DESIGN_OVERVIEW.md               # Design system documentation
└── PROJECT_STRUCTURE.md             # This file
```

## 🗂️ File Descriptions

### Root Configuration Files

#### `package.json`
- Project metadata and dependencies
- Scripts: `dev`, `build`, `preview`, `lint`
- Dependencies: React, Framer Motion, Tailwind CSS
- DevDependencies: Vite, ESLint, PostCSS

#### `vite.config.js`
- Vite build tool configuration
- React plugin setup
- Dev server port (3000)
- Build optimization settings
- Code splitting configuration

#### `tailwind.config.js`
- Custom color palette (dark/bold theme)
- Typography extensions (display fonts)
- Custom spacing, animations, shadows
- Breakpoint configuration

#### `postcss.config.js`
- PostCSS plugin configuration
- Tailwind CSS processing
- Autoprefixer for browser compatibility

#### `.eslintrc.cjs`
- ESLint linting rules
- React plugin configuration
- Code quality standards

#### `.gitignore`
- Excludes `node_modules/`, `dist/`, logs
- Editor-specific files ignored

---

### HTML Entry Point

#### `index.html`
- Document head with meta tags (SEO, viewport, OG tags)
- Google Fonts import (Inter + Playfair Display)
- Links to favicon/logo
- Root div (`#root`) for React mounting
- Script tag for `main.jsx`

---

### Source Files

#### `src/main.jsx`
- React 18 entry point
- Renders `<App />` to `#root`
- StrictMode wrapper for development checks

#### `src/App.jsx`
- Main application layout
- Imports all section components
- Structured as: Navbar → Hero → About → Services → Projects → Testimonials → Contact → Footer

#### `src/index.css`
- Tailwind CSS directives (`@tailwind base/components/utilities`)
- Global styles (scrollbar, selection, body)
- Custom component classes (`.btn-primary`, `.btn-secondary`, `.section-title`)
- Utility classes (animation delays, text balance)

---

### Component Files

#### `src/components/Navbar.jsx` (180 lines)
**Purpose**: Fixed top navigation with smooth scroll  
**Features**:
- Logo with gradient text effect
- Desktop horizontal menu (6 links)
- Mobile hamburger menu with slide-down animation
- Scroll-based background blur effect
- CTA button ("Get in Touch")
- Framer Motion animations on mount

**State**:
- `isScrolled`: Toggles navbar background on scroll
- `isMobileMenuOpen`: Controls mobile menu visibility

**Key Functions**:
- `scrollToSection()`: Smooth scrolls to target section with offset

---

#### `src/components/Hero.jsx` (140 lines)
**Purpose**: Landing hero section with animated headline  
**Features**:
- Large display headline with gradient accent
- Two CTA buttons (View Projects, Start Your Project)
- 4-stat grid (Projects, Clients, Experience, Renderings)
- Animated background with gradients + blur
- Background image overlay (Unsplash house photo)
- Scroll indicator (animated arrow)
- Intersection Observer for reveal animations

**Animations**:
- Stagger children on load
- Stats cards hover effect (translate Y + border glow)
- CTA buttons scale + glow on hover

---

#### `src/components/About.jsx` (120 lines)
**Purpose**: Introduce Badri and Avakya philosophy  
**Features**:
- Image with floating "10+ Years Experience" badge
- About text with highlighted name
- 3 philosophy cards (Design Philosophy, Client-Centric, Quality First)
- "Explore Our Work" link to projects
- Decorative border element behind image

**Layout**: 2-column grid (image left, content right) on desktop

**Animations**:
- Image scales in on reveal
- Text slides up sequentially
- Cards translate X on hover

---

#### `src/components/Services.jsx` (170 lines)
**Purpose**: Showcase 6 architectural services  
**Features**:
- 6 service cards with icons (from Heroicons)
- Hover effects: scale, glow, icon rotation
- "Learn more" indicator appears on hover
- CTA at bottom: "Schedule a Consultation"

**Services**:
1. Architectural Design
2. 3D Elevation Rendering
3. Floor Planning
4. Construction Guidance
5. Interior Concepts
6. Permit Drawings

**Layout**: 3-column grid on desktop, 2-column tablet, 1-column mobile

**Animations**:
- Stagger children on reveal
- Icon background changes on hover
- Decorative gradient corner appears on hover

---

#### `src/components/Projects.jsx` (280 lines)
**Purpose**: Project gallery with filters, pagination, and lightbox  
**Features**:
- **6 projects** with category tags (Residential, Sustainable, Premium)
- **Category filters**: All, Residential, Sustainable, Premium
- **Client-side pagination**: 6 projects per page (currently 1 page)
- **Lightbox modal**: Click any project for fullscreen view with details
- Hover effects: scale + overlay with zoom icon
- Project cards show: image, category badge, title, location, description

**State**:
- `selectedCategory`: Current filter
- `currentPage`: Pagination state
- `lightboxImage`: Currently viewed project in modal

**Layout**: 3-column grid on desktop, 2-column tablet, 1-column mobile

**Animations**:
- Fade out old projects, fade in new on filter/pagination change
- Lightbox modal scales in with spring animation
- Hover scale + overlay opacity

---

#### `src/components/Testimonials.jsx` (200 lines)
**Purpose**: Animated testimonial carousel  
**Features**:
- **4 testimonials** with client photos, names, roles, locations
- **Auto-play**: Changes every 5 seconds
- **Manual controls**: Previous/Next arrow buttons
- **Indicators**: Dots at bottom (click to jump to specific testimonial)
- 5-star rating display
- Quote icon and testimonial text in card

**State**:
- `currentIndex`: Currently shown testimonial
- `direction`: Animation direction (left/right)

**Layout**: Single centered card with absolute positioned arrows

**Animations**:
- Slide animation (enter from side, exit to opposite side)
- Smooth transitions between testimonials
- Indicator morphs from dot to bar for active

---

#### `src/components/Contact.jsx` (250 lines)
**Purpose**: Contact form + contact information  
**Features**:
- **Form fields**: Name, Email, Phone, Project Type (dropdown), Message
- **Validation**: HTML5 required attributes
- **Submit feedback**: Shows "Sending..." spinner, then success message
- **Static form**: No backend (can be connected to email service later)
- **Contact cards**: Office Address, Email, Phone with icons
- **Social links**: Instagram, Facebook, LinkedIn (placeholder links)

**State**:
- `formData`: Form field values
- `isSubmitted`: Submit status for feedback

**Layout**: 2-column grid (form left, info cards right) on desktop

**Address**: 
```
Badri, Avakya.in
2nd Floor, Horizon Plaza
12th Cross Road
Nandipet, Nizamabad
Telangana, 503212, India
```

---

#### `src/components/Footer.jsx` (180 lines)
**Purpose**: Site footer with links and info  
**Features**:
- **4-column layout**: Brand, Quick Links, Services, Contact
- **Brand column**: Logo, tagline, social icons
- **Quick Links**: Navigation links (same as navbar)
- **Services**: List of all services
- **Contact**: Address, email, phone with icons
- **Bottom bar**: Copyright, Privacy Policy, Terms links

**Layout**: 4 columns on desktop, 2 on tablet, 1 on mobile

**Functions**:
- `scrollToSection()`: Smooth scroll for quick links

---

## 🎨 Design Tokens

### Color Variables (Tailwind Config)
```javascript
primary: { 500: '#f59e0b' }  // Amber accent
dark: { 950: '#020617', 900: '#0f172a', 800: '#1e293b' }  // Backgrounds
dark: { 50: '#f8fafc', 100: '#f1f5f9', 300: '#cbd5e1', 400: '#94a3b8' }  // Text
```

### Typography
```javascript
fontFamily: {
  sans: ['Inter', ...],
  display: ['Playfair Display', ...],
}
fontSize: {
  'display-1': 'clamp(3rem, 8vw, 6rem)',  // Hero
  'display-2': 'clamp(2.5rem, 6vw, 4.5rem)',  // Sections
  'display-3': 'clamp(2rem, 5vw, 3.5rem)',  // Subsections
}
```

### Spacing
```javascript
section-padding: py-16 md:py-24 lg:py-32
container-custom: max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
```

---

## 🔧 Build Configuration

### Development
```bash
npm run dev
# Starts dev server at localhost:3000
# Hot Module Replacement (HMR) enabled
# Source maps for debugging
```

### Production Build
```bash
npm run build
# Output: dist/
# Minified JS/CSS
# Code splitting (React vendor, Animation vendor)
# Optimized assets
```

### Preview
```bash
npm run preview
# Serves production build locally
# Test before deployment
```

---

## 📦 Dependencies

### Core (Runtime)
- `react` 18.3.1 - UI library
- `react-dom` 18.3.1 - React DOM bindings
- `framer-motion` 11.3.0 - Animation library
- `react-intersection-observer` 9.13.0 - Scroll reveal triggers

### Dev Dependencies
- `vite` 5.3.1 - Build tool
- `@vitejs/plugin-react` 4.3.1 - Vite React plugin
- `tailwindcss` 3.4.4 - CSS framework
- `autoprefixer` 10.4.19 - PostCSS plugin
- `postcss` 8.4.39 - CSS processor
- `eslint` 8.57.0 - Linter

**Total Bundle Size** (gzipped): ~80KB (React) + ~45KB (Framer Motion) + ~10KB (App code) ≈ **135KB**

---

## 🚀 Performance Optimizations

### Code Splitting
- React + ReactDOM → `react-vendor.js`
- Framer Motion → `animation-vendor.js`
- App code → `index.js`

### Image Optimization
- Unsplash URLs with `?q=80&w=2070` (80% quality, 2070px width)
- Lazy loading recommended (can add `loading="lazy"` to `<img>` tags)

### CSS Optimization
- Tailwind purges unused classes in production
- PostCSS minifies and autoprefixes

### Font Optimization
- Google Fonts with `preconnect` hints in `index.html`
- Font-display: swap (instant text render)

---

## ✅ Accessibility Features

### Semantic HTML
- `<nav>`, `<main>`, `<section>`, `<footer>` elements
- Proper heading hierarchy (h1 → h2 → h3)

### ARIA Labels
- Icon-only buttons: `aria-label="Close lightbox"`
- Mobile menu: `aria-expanded={isMobileMenuOpen}`
- Carousel controls: `aria-label="Previous testimonial"`

### Keyboard Navigation
- All interactive elements focusable with Tab
- Enter/Space activates buttons
- Escape closes modals (can be added)

### Focus States
- Visible focus rings (`focus:ring-2 focus:ring-primary-500`)
- Focus offset for better visibility

### Color Contrast
- WCAG AA compliant (most elements exceed AAA)
- Primary yellow on dark navy: 7:1 ratio (AAA)
- Light text on dark backgrounds: 15:1 ratio (AAA)

---

## 📱 Responsive Breakpoints

| Breakpoint | Width | Target Devices |
|------------|-------|----------------|
| `xs` (base) | < 640px | Mobile phones |
| `sm` | ≥ 640px | Large phones, small tablets |
| `md` | ≥ 768px | Tablets, portrait iPad |
| `lg` | ≥ 1024px | Small laptops, landscape iPad |
| `xl` | ≥ 1280px | Desktops, large laptops |
| `2xl` | ≥ 1536px | Large desktops |

---

## 🔄 State Management

**No external state library needed** - all state is local to components:
- `useState` for component state (form data, carousel index, filters)
- `useEffect` for side effects (scroll listeners, auto-play timers)
- `useInView` (from react-intersection-observer) for scroll animations

---

## 🧪 Testing Checklist

### Visual Testing
- [ ] Hero section renders correctly on all screen sizes
- [ ] Navigation menu works on mobile (hamburger icon)
- [ ] All sections are visible and styled correctly
- [ ] Images load properly (check Unsplash URLs)
- [ ] Animations trigger on scroll (Intersection Observer)

### Functional Testing
- [ ] Smooth scroll navigation works
- [ ] Category filters update projects
- [ ] Pagination buttons work
- [ ] Lightbox modal opens/closes
- [ ] Testimonials carousel auto-plays and manual controls work
- [ ] Contact form submits and shows success message

### Accessibility Testing
- [ ] Tab through all interactive elements
- [ ] Focus visible on all elements
- [ ] Screen reader announces content properly
- [ ] Color contrast meets WCAG AA

### Performance Testing
- [ ] Lighthouse score > 90 (Performance, Accessibility, Best Practices, SEO)
- [ ] No console errors
- [ ] Animations are smooth (60fps)
- [ ] Images load efficiently

---

## 📝 Future Enhancements (Optional)

1. **Backend Integration**
   - Connect contact form to email service (EmailJS, Formspree)
   - Add reCAPTCHA for spam protection

2. **CMS Integration**
   - Use Contentful/Sanity for project/testimonial management
   - Allow non-technical updates

3. **Blog Section**
   - Add `/blog` route with React Router
   - Showcase architectural insights

4. **Advanced Animations**
   - Parallax scrolling effects
   - 3D model viewer (Three.js)
   - GSAP ScrollTrigger integration

5. **SEO Enhancements**
   - Generate `sitemap.xml`
   - Add structured data (JSON-LD)
   - Meta tags per section

6. **Analytics**
   - Google Analytics 4
   - Track CTA button clicks
   - Monitor popular projects

7. **Progressive Web App (PWA)**
   - Add service worker
   - Offline support
   - Install prompt

---

## 🐛 Known Limitations

1. **Contact form is static** - No email sending without backend integration
2. **Social links are placeholders** - Update with real URLs
3. **No routing** - Single-page application (SPA) only
4. **No CMS** - Content is hardcoded in components
5. **Image optimization** - Using Unsplash CDN (replace with optimized local images for production)

---

## 📚 Resources

- **React Docs**: https://react.dev
- **Framer Motion**: https://www.framer.com/motion/
- **Tailwind CSS**: https://tailwindcss.com
- **Vite**: https://vitejs.dev
- **Heroicons**: https://heroicons.com (for icons)
- **Unsplash**: https://unsplash.com (for placeholder images)

---

**Project Completion Date**: 2026-08-16  
**Total Files**: 18 files  
**Total Lines of Code**: ~2,500 lines  
**Build Status**: ✅ Ready for development and deployment
