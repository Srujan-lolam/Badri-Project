# 🚀 Quick Start Guide - Avakya.in

## Get Running in 3 Minutes

### Step 1: Install Dependencies (2 minutes)

Open PowerShell/Command Prompt in the project directory:

```bash
cd C:\Users\srujankumar_lolam\Desktop\Badri_project
npm install
```

This will install:
- React 18.3
- Framer Motion 11.3
- Tailwind CSS 3.4
- Vite 5.3
- All other dependencies (~150MB)

---

### Step 2: Start Development Server (10 seconds)

```bash
npm run dev
```

The website will automatically open at:
**http://localhost:3000**

Press `Ctrl+C` to stop the server.

---

### Step 3: Build for Production (1 minute)

```bash
npm run build
```

Output folder: `dist/`

Preview the production build:
```bash
npm run preview
```

---

## 📂 What You Have

✅ **Fully functional website** with:
- Fixed navigation with smooth scroll
- Animated hero section with CTA buttons
- About section introducing Badri
- 6 service cards with hover effects
- 6 project showcases with filters, pagination, and lightbox
- 4 testimonial carousel with auto-play
- Contact form (static) + contact info cards
- Footer with links and social icons

✅ **Dark & Bold design** with amber accents  
✅ **Framer Motion animations** throughout  
✅ **Fully responsive** (mobile-first)  
✅ **Accessible** (WCAG AA compliant)  
✅ **Production-ready** build system

---

## 🎨 Customization Quick Tips

### 1. Update Your Content

**Projects** → Open `src/components/Projects.jsx`:
- Line 6-41: Update `projectsData` array
- Replace Unsplash URLs with your own images

**Testimonials** → Open `src/components/Testimonials.jsx`:
- Line 6-37: Update `testimonials` array with real client quotes

**Contact Info** → Open `src/components/Contact.jsx`:
- Line 189-196: Update office address
- Line 214: Update email (`contact@avakya.in`)
- Line 232: Update phone number

**About Section** → Open `src/components/About.jsx`:
- Line 72-77: Update about text
- Line 52: Replace image URL

---

### 2. Change Colors

Open `tailwind.config.js`:
- Line 10-33: Update color palette
- Change `primary-500` from `#f59e0b` to your brand color

---

### 3. Update Hero

Open `src/components/Hero.jsx`:
- Line 46-48: Edit headline and tagline
- Line 73-78: Update stats (projects, clients, experience)

---

### 4. Replace Images

**Option A: Use Local Images**
1. Create `public/images/` folder
2. Add your images there
3. Update image paths in components:
   ```jsx
   src="/images/hero.jpg"  // Instead of Unsplash URL
   ```

**Option B: Use Your Own Unsplash URLs**
- Go to https://unsplash.com
- Search for "modern house" or "architecture"
- Copy image URL with `?q=80&w=2070` at the end

---

### 5. Connect Contact Form

The form is currently static. To make it send emails:

**Option 1: EmailJS (Free)**
```bash
npm install @emailjs/browser
```

**Option 2: Formspree (Free tier available)**
- Sign up at https://formspree.io
- Get your form endpoint
- Update form action in `Contact.jsx`

**Option 3: Backend API**
- Create your own backend
- Send POST request from form submit handler

---

## 🌐 Deploy to Internet (Free)

### Netlify (Easiest - Recommended)

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Go to https://app.netlify.com/drop**

3. **Drag and drop the `dist/` folder**

4. **Done!** Your site is live at `https://random-name.netlify.app`

5. **(Optional) Add custom domain**:
   - Go to Site settings → Domain management
   - Add `avakya.in` as custom domain
   - Update DNS records at your domain registrar

---

### Vercel

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel --prod
   ```

3. Follow prompts, done!

---

### GitHub Pages

1. **Push code to GitHub** (create repo first)

2. **Install gh-pages**:
   ```bash
   npm install -D gh-pages
   ```

3. **Update `package.json`**:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

4. **Deploy**:
   ```bash
   npm run deploy
   ```

5. Enable GitHub Pages in repo settings → Pages → Source: gh-pages branch

---

## 📱 Test on Mobile

### Local Network Testing

1. **Find your computer's IP address**:
   - Windows: `ipconfig` (look for IPv4)
   - Mac/Linux: `ifconfig` or `ip addr`

2. **Start dev server**: `npm run dev`

3. **On your phone's browser**, go to:
   ```
   http://YOUR_IP_ADDRESS:3000
   ```
   Example: `http://192.168.1.100:3000`

4. **Make sure phone and computer are on same WiFi**

---

## 🔧 Troubleshooting

### Issue: `npm install` fails
**Solution**: Delete `node_modules` and `package-lock.json`, then:
```bash
npm cache clean --force
npm install
```

---

### Issue: Port 3000 already in use
**Solution**: Edit `vite.config.js` line 7:
```javascript
port: 3001,  // Change to any available port
```

---

### Issue: Images not loading
**Solution**: 
1. Check Unsplash URLs are correct (copy-paste carefully)
2. Try using a different image URL
3. Add local images to `public/` folder instead

---

### Issue: Animations not working
**Solution**: 
1. Make sure `framer-motion` is installed: `npm list framer-motion`
2. Check console for errors: Press `F12` → Console tab
3. Ensure `react-intersection-observer` is installed

---

### Issue: Tailwind styles not applying
**Solution**:
1. Check `src/index.css` has Tailwind directives at top
2. Restart dev server: `Ctrl+C` then `npm run dev`
3. Clear browser cache: `Ctrl+Shift+Delete`

---

## 📊 Performance Tips

### Before Deployment

1. **Optimize images**:
   - Use https://tinypng.com to compress
   - Convert to WebP format for smaller file sizes
   - Add `loading="lazy"` to images below the fold

2. **Run Lighthouse audit**:
   - Open Chrome DevTools (`F12`)
   - Go to Lighthouse tab
   - Click "Generate report"
   - Aim for 90+ scores

3. **Minify code** (automatic with `npm run build`)

---

## 📞 Support

**Documentation**:
- `README.md` - Full documentation
- `DESIGN_OVERVIEW.md` - Design system details
- `PROJECT_STRUCTURE.md` - File-by-file breakdown

**Helpful Commands**:
- `npm run dev` - Start dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Check code quality

**Common Paths**:
- Components: `src/components/*.jsx`
- Styles: `src/index.css`
- Config: `tailwind.config.js`
- Images: Use `public/` for local images

---

## ✅ Pre-Launch Checklist

Before going live, check these:

- [ ] Update all content (projects, testimonials, about text)
- [ ] Replace placeholder images with real photos
- [ ] Update contact information (address, email, phone)
- [ ] Add real social media links in footer/contact
- [ ] Test on multiple browsers (Chrome, Firefox, Safari)
- [ ] Test on mobile devices (or use Chrome DevTools mobile view)
- [ ] Run Lighthouse audit (aim for 90+ scores)
- [ ] Add Google Analytics (optional)
- [ ] Set up contact form backend (or use static form service)
- [ ] Add favicon (replace `public/logo.svg`)
- [ ] Test all links and buttons work
- [ ] Verify smooth scroll navigation works
- [ ] Check carousel auto-plays and manual controls work
- [ ] Ensure lightbox modal opens and closes properly

---

## 🎉 You're Ready!

Your premium architecture portfolio is ready to go live.

**Next Steps**:
1. Customize the content (projects, testimonials, contact info)
2. Replace placeholder images with your real photos
3. Test everything thoroughly
4. Deploy to Netlify/Vercel
5. Share on social media!

**Good luck with Avakya.in! 🏡✨**
