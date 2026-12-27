# CINQCLUB

**Many Minds. One Goal.**

Responsive portfolio website for **CINQCLUB**, built with React 19, Vite 6, Tailwind CSS v4, Framer Motion, and GSAP ScrollTrigger.

---

## Tech Stack

- **React 19** + **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (reveals, transitions, modal & drawer animations)
- **GSAP + ScrollTrigger** (desktop scroll parallax)
- **Lucide React** (icons)
- **qrcode.react** (interactive footer QR code)

---

## Design System

- **Colors**
  - Burgundy: `#8F001B`
  - Deep Burgundy: `#7B0314`
  - Cream: `#F0EBD5`
  - Charcoal: `#191919`
  - Muted Beige: `#D8D0B8`
  - Gold Accent: `#D8C96A`
  - White: `#FFFFFF`
- **Typography**
  - Display & Headings: `Oswald`, `Anton`, `Bebas Neue`
  - Code & UI Labels: `JetBrains Mono`

---

## Sections

1. **Opening Intro (`src/sections/OpeningIntro.jsx`)** — Animated five-pillar reveal, `{ CINQCLUB }` logo mark, slogan, typed init line, burgundy wipe transition, `skip_intro()`, and `Escape` key skip. Skipped automatically on deep links and reduced-motion preferences.
2. **Hero (`src/sections/HeroSection.jsx`)** — Fluid split cream/burgundy layout with headline, code tagline, `RUN PROJECT` and `VIEW SERVICES` CTAs, and framed rotating brand mark.
3. **Services (`src/sections/ServicesSection.jsx` & `ServiceDetailSection.jsx`)** — Editorial index for **Web Development**, **SEO Analysis & Marketing**, **Editing**, and **Designing**, each routing to `#services/<id>` with deliverables, previous/next navigation, and a pre-filled service request action.
4. **Projects (`src/sections/ProjectsSection.jsx`)** — Selected work showcase with responsive preview frame and accessible specification modal (`Escape` to close, scroll lock, technologies, and deliverables).
5. **Feedback (`src/sections/FeedbackSection.jsx`)** — Verified review display (no fictional testimonials) paired with an interactive star-rating `mailto:` feedback form.
6. **Contact (`src/sections/ContactSection.jsx`)** — Direct contact details, optional social links, and validated `mailto:` enquiry form.
7. **Closing (`src/sections/ClosingSection.jsx`)** — Interactive logo that flips into a scannable QR code (clean root URL without hash), `return_to_top()`, `replay_intro()`, and copyright strip.

---

## Responsive & Cross-Device Support

- **Phones (`320px–639px`)**: Fluid `clamp()` typography, safe-area inset padding for notches, `100svh` / `100dvh` viewport units, 44px+ touch targets, and animated mobile navigation drawer.
- **Tablets & Mobile Desktop Mode (`640px–1023px`)**: Adaptive grids and horizontal navigation tuned to avoid wrapping or clipping at ~980px desktop-mode viewports; custom pen cursors scoped to fine pointers only (`@media (hover: hover) and (pointer: fine)`).
- **Laptops & Large Desktops (`1024px–2560px+`)**: Dual-track seamless marquee, balanced max-width containers, and desktop-only GSAP parallax.

---

## Project Structure

```text
CINQCLUB_PORTFOLIO/
├── public/
│   ├── image/
│   │   └── CINQCLUB_LOGO.png
│   ├── images/
│   │   └── cinqclub-logo.png
│   └── references/
│       └── CINQCLUB concept video.mp4
├── src/
│   ├── components/
│   │   ├── BrandMarquee.jsx
│   │   ├── FloatingSymbols.jsx
│   │   ├── Navbar.jsx
│   │   ├── SectionFooter.jsx
│   │   └── TypedLine.jsx
│   ├── data/
│   │   ├── contact.js
│   │   ├── feedback.js
│   │   ├── projects.js
│   │   └── services.js
│   ├── sections/
│   │   ├── ClosingSection.jsx
│   │   ├── ContactSection.jsx
│   │   ├── FeedbackSection.jsx
│   │   ├── HeroSection.jsx
│   │   ├── OpeningIntro.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── ServiceDetailSection.jsx
│   │   └── ServicesSection.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## Getting Started

```bash
npm install
npm run dev
npm run build
npm run preview
```

---

## Updating Content

- **Services**: Edit `SERVICES` in `src/data/services.js`.
- **Projects**: Edit `PROJECTS` in `src/data/projects.js`.
- **Reviews**: Edit `REVIEWS` in `src/data/feedback.js`.
- **Contact & socials**: Edit `CONTACT` in `src/data/contact.js`.
