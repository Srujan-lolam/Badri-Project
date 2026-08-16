# Design System Overview - Avakya.in

## Color Palette

### Primary Colors (Amber/Gold)
- **primary-500**: `#f59e0b` - Main accent color for CTAs, highlights
- **primary-400**: `#f5ae4b` - Lighter variant for gradients
- **primary-600**: `#d97706` - Darker variant for hover states

### Dark Background Colors
- **dark-950**: `#020617` - Almost black, main background
- **dark-900**: `#0f172a` - Darker navy, section backgrounds
- **dark-800**: `#1e293b` - Dark navy, card backgrounds
- **dark-700**: `#334155` - Borders, dividers
- **dark-600**: `#475569` - Muted borders

### Text Colors
- **dark-50**: `#f8fafc` - Primary text (headings)
- **dark-100**: `#f1f5f9` - Secondary text (body)
- **dark-300**: `#cbd5e1` - Tertiary text (muted)
- **dark-400**: `#94a3b8` - Quaternary text (subtle)
- **dark-500**: `#64748b` - Placeholder text

### Accent Colors
- **accent-gold**: `#f59e0b` - Amber accent
- **accent-gold-light**: `#fbbf24` - Light amber
- **accent-gold-dark**: `#d97706` - Dark amber

## Typography

### Font Families
- **Display**: Playfair Display (Google Fonts) - Used for headings, serif elegance
- **Sans**: Inter (Google Fonts) - Used for body text, clean modern

### Font Sizes
- **display-1**: `clamp(3rem, 8vw, 6rem)` - Hero headlines
- **display-2**: `clamp(2.5rem, 6vw, 4.5rem)` - Section titles
- **display-3**: `clamp(2rem, 5vw, 3.5rem)` - Subsection titles
- **xl**: `1.25rem` (20px) - Large body text
- **lg**: `1.125rem` (18px) - Medium body text
- **base**: `1rem` (16px) - Standard body text
- **sm**: `0.875rem` (14px) - Small text, captions

### Font Weights
- **300**: Light
- **400**: Regular
- **500**: Medium
- **600**: Semi-bold
- **700**: Bold
- **800**: Extra-bold

## Spacing Scale

Based on Tailwind's default scale with custom additions:
- **4**: `1rem` (16px)
- **6**: `1.5rem` (24px)
- **8**: `2rem` (32px)
- **12**: `3rem` (48px)
- **16**: `4rem` (64px)
- **18**: `4.5rem` (72px) - Custom
- **20**: `5rem` (80px)
- **24**: `6rem` (96px)
- **32**: `8rem` (128px)

### Section Padding
- **Mobile**: `py-16` (4rem / 64px)
- **Tablet**: `py-24` (6rem / 96px)
- **Desktop**: `py-32` (8rem / 128px)

## Border Radius

- **rounded**: `0.25rem` (4px)
- **rounded-md**: `0.375rem` (6px)
- **rounded-lg**: `0.5rem` (8px)
- **rounded-xl**: `0.75rem` (12px) - Cards, buttons
- **rounded-2xl**: `1rem` (16px) - Large cards, modals
- **rounded-full**: `9999px` - Circular elements, badges

## Shadows

### Standard Shadows
- **shadow-sm**: Subtle elevation
- **shadow-md**: Default cards
- **shadow-lg**: Raised cards
- **shadow-xl**: Modal overlays
- **shadow-2xl**: Highest elevation

### Glow Shadows (Custom)
- **shadow-glow-sm**: `0 0 10px rgba(245, 158, 11, 0.3)`
- **shadow-glow-md**: `0 0 20px rgba(245, 158, 11, 0.4)`
- **shadow-glow-lg**: `0 0 30px rgba(245, 158, 11, 0.5)`

## Animations

### Standard Animations
- **fade-in**: 0.6s ease-out - Simple fade
- **slide-up**: 0.6s ease-out - Slide up + fade
- **slide-down**: 0.6s ease-out - Slide down + fade
- **scale-in**: 0.4s ease-out - Scale + fade
- **shimmer**: 2s infinite - Loading shimmer effect

### Animation Delays
- **animation-delay-200**: 200ms
- **animation-delay-400**: 400ms
- **animation-delay-600**: 600ms
- **animation-delay-800**: 800ms

### Framer Motion Presets

**Container (Stagger Children)**:
```javascript
containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,  // Delay between child animations
    },
  },
}
```

**Item (Slide Up + Fade)**:
```javascript
itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
}
```

## Component Styles

### Buttons

**Primary Button** (`.btn-primary`):
- Background: `primary-500`
- Text: `dark-950`
- Padding: `px-8 py-4`
- Hover: Scale 1.05 + glow effect
- Focus: Ring `primary-500` with offset

**Secondary Button** (`.btn-secondary`):
- Background: Transparent
- Border: 2px solid `dark-100`
- Text: `dark-100`
- Hover: Fill with `dark-100`, text becomes `dark-950`
- Focus: Ring `dark-100` with offset

### Cards

**Standard Card**:
- Background: `dark-800/50` with backdrop-blur
- Border: 1px solid `dark-700`
- Border radius: `rounded-xl`
- Hover: Border becomes `primary-500/50`, translate Y -8px
- Padding: `p-8`

**Glass Card** (with more blur):
- Background: `dark-900/50`
- Backdrop filter: `backdrop-blur-md`
- Border: `border-dark-800`

### Forms

**Input Fields**:
- Background: `dark-900/80`
- Border: 1px solid `dark-700`
- Border radius: `rounded-lg`
- Padding: `px-4 py-3`
- Focus: Ring `primary-500`, remove border

**Select Dropdowns**:
- Same as input fields
- Arrow icon matches theme

**Textareas**:
- Same as input fields
- Resize: none (fixed height)

## Layout

### Container
- Max width: `1280px` (7xl)
- Padding: `px-4` (mobile), `px-6` (tablet), `px-8` (desktop)
- Centered: `mx-auto`

### Grid Systems

**2-Column (Tablet+)**:
```css
grid md:grid-cols-2 gap-12
```

**3-Column (Desktop)**:
```css
grid lg:grid-cols-3 gap-8
```

**4-Column (Desktop)**:
```css
grid lg:grid-cols-4 gap-6
```

### Breakpoints
- **sm**: 640px
- **md**: 768px
- **lg**: 1024px
- **xl**: 1280px
- **2xl**: 1536px

## Micro-interactions

### Hover Effects
- **Scale up**: `hover:scale-105` (buttons)
- **Scale subtle**: `hover:scale-[1.02]` (cards)
- **Translate Y**: `hover:-translate-y-2` (floating effect)
- **Color shift**: `hover:text-primary-500` (links)

### Focus States
- **Ring**: `focus:ring-2 focus:ring-primary-500`
- **Ring offset**: `focus:ring-offset-2 focus:ring-offset-dark-950`
- **Outline**: `focus:outline-none` (remove default)

### Transitions
- **All**: `transition-all duration-300` (default)
- **Colors**: `transition-colors duration-200` (text, backgrounds)
- **Transform**: `transition-transform duration-300` (scale, translate)

## Icons

Using Heroicons (via inline SVG):
- Stroke width: `2`
- Size: `w-5 h-5` (buttons), `w-6 h-6` (cards), `w-8 h-8` (large)
- Color: Inherits from parent

## Accessibility

### Focus Visible
- All interactive elements have visible focus states
- Focus ring uses `primary-500` for consistency

### Semantic HTML
- `<nav>`, `<main>`, `<section>`, `<footer>` used appropriately
- Headings follow hierarchy (h1 → h2 → h3)

### ARIA Labels
- All icon-only buttons have `aria-label`
- Mobile menu has `aria-expanded`
- Carousel has `aria-label` on controls

### Color Contrast
- Text on dark backgrounds meets WCAG AA
- Primary yellow (`#f59e0b`) on dark navy has 7:1 ratio (AAA)
- Light text (`#f1f5f9`) on dark backgrounds has 15:1 ratio (AAA)

## Responsive Patterns

### Mobile First
- Base styles are for mobile (< 640px)
- Use `md:` and `lg:` prefixes for larger screens

### Navigation
- Mobile: Hamburger menu with slide-down
- Desktop: Horizontal nav with inline links

### Typography
- Mobile: Smaller base sizes
- Desktop: Fluid typography with `clamp()`

### Spacing
- Mobile: Tighter spacing (`py-16`)
- Desktop: More generous spacing (`py-32`)

### Images
- Mobile: Full width, aspect ratio 16:9
- Desktop: Fixed heights with object-cover

## Performance Considerations

### Image Optimization
- Use Unsplash URLs with `?q=80&w=2070` for optimized loading
- Add `loading="lazy"` for below-fold images
- Consistent aspect ratios to prevent layout shift

### Animation Performance
- Use `transform` and `opacity` (GPU-accelerated)
- Avoid animating `width`, `height`, `top`, `left`
- Use `will-change` sparingly

### Code Splitting
- Vite automatically splits vendor chunks
- React and Framer Motion separated
- Lazy load sections if needed (future optimization)

---

**Design System Version**: 1.0.0  
**Last Updated**: 2026-08-16  
**Designer**: Premium Architecture Theme
