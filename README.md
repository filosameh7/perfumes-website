# Maison Noir — Luxury Perfume Brand Website

A premium, fully responsive luxury perfume brand website built with React + Vite + Tailwind CSS + Framer Motion.

## ✦ Tech Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3** — custom luxury design tokens
- **Framer Motion 11** — premium animations & transitions
- **React Router DOM 6** — routing ready
- **Lucide React** — clean icons

## ✦ Features

- 🌙 Full luxury dark theme with Black & Gold palette
- ✨ Glassmorphism cards and effects
- 🎞 Smooth page loader with brand reveal animation
- 📱 Fully responsive (Mobile / Tablet / Desktop)
- 🌀 Scroll-reveal animations on every section
- 🎠 Interactive testimonials carousel
- 🧭 Sticky navbar with mobile slide-out menu
- 🖼 SVG perfume bottle illustration (Hero section)
- 🛍 Product filtering by category (Men / Women / Unisex)
- 📋 Contact form with WhatsApp, Instagram, Facebook
- 🔢 Film grain texture overlay for premium feel
- ↑ Scroll-to-top button
- 🔡 Google Fonts: Cinzel + Cormorant Garamond + Jost

## ✦ Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## ✦ Project Structure

```
maison-noir/
├── src/
│   ├── components/
│   │   ├── Navbar/
│   │   │   └── Navbar.jsx        # Sticky luxury navbar + mobile menu
│   │   ├── Hero/
│   │   │   └── Hero.jsx          # Full-screen hero + SVG bottle
│   │   ├── Products/
│   │   │   └── Products.jsx      # Product grid with category filters
│   │   ├── About/
│   │   │   └── About.jsx         # Brand story section
│   │   ├── Features/
│   │   │   └── Features.jsx      # 6-feature grid + promo banner
│   │   ├── Testimonials/
│   │   │   └── Testimonials.jsx  # Testimonials carousel
│   │   ├── Contact/
│   │   │   └── Contact.jsx       # Contact form + social links
│   │   ├── Footer/
│   │   │   └── Footer.jsx        # Full footer with links
│   │   └── Loader.jsx            # Initial loading animation
│   ├── data/
│   │   └── products.js           # All dummy data (products, testimonials, features)
│   ├── hooks/
│   │   └── useScrollReveal.js    # Custom scroll animation hook
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css                 # Global styles + design system
├── index.html
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## ✦ Customization

### Colors
All brand colors are defined in `tailwind.config.js` under `colors.gold` and `colors.noir`, and as CSS variables in `index.css`.

### Products
Edit `src/data/products.js` to update product names, prices, descriptions, and notes.

### Contact
Update the WhatsApp number in `src/components/Contact/Contact.jsx` and social links in both Contact and Footer components.

### Fonts
Fonts are loaded via Google Fonts in `index.html`. Change them in both `index.html` and `tailwind.config.js → theme.fontFamily`.

## ✦ Design System

| Token | Value |
|-------|-------|
| Primary Gold | `#C9A84C` |
| Gold Light | `#E8C97A` |
| Gold Dark | `#8B6914` |
| Background | `#0a0a0a` |
| Surface | `#111111` |
| Display Font | Cormorant Garamond |
| Accent Font | Cinzel |
| Body Font | Jost |
