# CINQCLUB

**Many Minds. One Goal.**

Responsive studio portfolio for **CINQCLUB**, built with React 19, Vite 6, Tailwind CSS v4, Framer Motion, and GSAP ScrollTrigger.

---

## Tech Stack

- **React 19** + **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (floating pill `clip-path` inversion, spring card physics, reveals, modal & drawer animations)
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

## Sections & Interactions

1. **Opening Intro (`src/sections/OpeningIntro.jsx`)** — Five-pillar reveal, `{ CINQCLUB }` logo mark, slogan, typed init line, burgundy wipe transition, `skip_intro()`, and `Escape` key skip. Skipped automatically on deep links and reduced-motion preferences.
2. **Floating Magnetic Pill Navbar (`src/components/Navbar.jsx`)** — Theme-adaptive pill navigation with spring capsule glide, `clip-path` text inversion, subtle hover magnetism, keyboard arrows (`ArrowLeft`/`ArrowRight`/`Home`/`End`), integrated `ScrollProgress` bar, and mobile drawer.
3. **Hero (`src/sections/HeroSection.jsx`)** — Editorial split layout with masked headline reveals, honest studio capability strip, and pointer-tilting 3D burgundy star mark with radial glare spotlight.
4. **Services (`src/sections/ServicesSection.jsx` & `ServiceDetailSection.jsx`)** — Interactive **3D fanned tactile card stack** (click side cards to rotate, center card to stack/fan, pointer tilt & Z-depth parallax, glare sweep) plus a sliding pill **`Card Deck` / `Index View`** switcher, routing to `#services/<id>` with deliverables, previous/next navigation, and pre-filled service request CTA.
5. **Projects (`src/sections/ProjectsSection.jsx`)** — Draggable layered catalogue card with sliding pill **`Preview` / `Specs` / `Finish`** tabs (palette finish swatches), plus accessible specification modal (`Escape` to close, scroll lock).
6. **Feedback (`src/sections/FeedbackSection.jsx`)** — Verified review display (no fictional testimonials) paired with an interactive star-rating `mailto:` feedback form.
7. **Contact (`src/sections/ContactSection.jsx`)** — Direct contact details, optional social links, and validated `mailto:` enquiry form.
8. **Closing (`src/sections/ClosingSection.jsx`)** — Interactive logo flipping into a scannable QR code (clean root URL without hash), `return_to_top()`, `replay_intro()`, and copyright strip.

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
│   │   ├── FloatingSymbols.jsx
│   │   ├── Navbar.jsx
│   │   ├── ScrollProgress.jsx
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
