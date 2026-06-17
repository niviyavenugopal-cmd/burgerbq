# 🔥 Blaze Burger — Premium Restaurant Landing Page

A high-end burger restaurant landing page built with **React + TypeScript + Vite**.

## Tech Stack

- **React 18** + **TypeScript**
- **Vite 5** (lightning-fast dev server)
- **Pure CSS** (no Tailwind dependency, zero config needed)
- **Google Fonts** – Oswald, Inter, Playfair Display

## Features

- 🍔 Detailed SVG burger with 5 visible layers (bun, vegetables, chicken patty, cheese, lettuce/tomato)
- 🌿 Decorative raw vegetable illustrations (tomato, onion, lettuce, cheese, pickle)
- 🔴 Neon **BURGER** sign with per-letter LED flicker animation
- 🏠 Tiled kitchen background with warm cinematic lighting
- 💨 Steam/smoke particle effect rising from the burger
- 🥊 Floating burger animation
- 🛒 Full ordering panel: burger selector, quantity control, delivery toggle, price breakdown
- 📱 Fully responsive (desktop → mobile)
- 🌑 Dark theme with orange/gold food palette
- ✨ Glassmorphism cards, glow buttons, hover animations

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open http://localhost:5173
```

## Build for Production

```bash
npm run build
npm run preview   # preview the production build locally
```

## Project Structure

```
src/
├── components/
│   ├── BackgroundEffects.tsx   # Kitchen wall, neon sign, light blobs
│   ├── BackgroundEffects.css
│   ├── Navbar.tsx              # Fixed top nav with mobile drawer
│   ├── Navbar.css
│   ├── HeroSection.tsx         # Layout shell connecting panels
│   ├── HeroSection.css
│   ├── BurgerShowcase.tsx      # SVG burger + steam + veg decor
│   ├── BurgerShowcase.css
│   ├── OrderPanel.tsx          # Full ordering UI (left panel)
│   ├── OrderPanel.css
│   ├── Footer.tsx
│   └── Footer.css
├── styles/
│   ├── global.css              # Reset, CSS variables, scrollbar
│   └── app.css
├── App.tsx
└── main.tsx
```

## Design Notes

- CSS custom properties (variables) for the full palette – edit in `global.css`
- All animations respect `prefers-reduced-motion`
- ARIA labels on interactive controls for accessibility
