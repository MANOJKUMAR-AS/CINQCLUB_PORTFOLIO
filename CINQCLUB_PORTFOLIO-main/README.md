# CINQCLUB

CINQCLUB is a creative digital studio portfolio built with React and Vite. The site introduces the studio, its people, services, selected work and contact options.

---

## Tech Stack

- **React 19** + **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (section reveals, transitions and interactive states)
- **GSAP + ScrollTrigger** (scroll-linked parallax)
- **Lucide React** (UI icons)

---

## Design System

- **Colors**
  - Burgundy: `#8F001B`
  - Cream: `#F0EBD5`
  - Charcoal: `#191919`
  - Muted Beige: `#D8D0B8`
  - White: `#FFFFFF`
- **Typography**
  - Display & Headings: `Oswald`, `Anton`, `Bebas Neue`

---

## Website Sections

1. **Opening and hero** — Animated studio introduction, clear positioning and calls to explore work or get in touch.
2. **People** — Profiles are rendered from `src/data/team.js`; update that data to change the profiles shown.
3. **Selected work** — SOLSTICE, OFFBEAT and ATLAS, with project details and deliverables.
4. **Contact and people** — A project enquiry form and member roles and contributions.
5. **Closing** — Studio logo, return-to-top and replay-introduction controls.

The contact form prepares a message that visitors can copy or open in their email app. No verified studio email address or form-submission service is configured, so visitors must add the studio's confirmed address before sending.

---

## Project Structure

```text
SAMPLE_WEBSITE/
├── public/
│   ├── image/
│   │   └── CINQCLUB_LOGO.png
│   ├── images/
│   │   └── cinqclub-logo.png
│   └── references/
│       └── CINQCLUB concept video.mp4
├── src/
│   ├── assets/
│   │   └── cinqclub-logo.png
│   ├── components/
│   │   ├── FloatingSymbols.jsx
│   │   ├── MemberPortrait.jsx
│   │   ├── Navbar.jsx
│   │   ├── SectionFooter.jsx
│   ├── data/
│   │   ├── projects.js
│   │   └── team.js
│   ├── sections/
│   │   ├── ClosingSection.jsx
│   │   ├── ContactSection.jsx
│   │   ├── HeroSection.jsx
│   │   ├── OpeningIntro.jsx
│   │   ├── ProjectsSection.jsx
│   │   └── TeamSection.jsx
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
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Updating Content

- **Team profiles**: Edit `TEAM_MEMBERS` in `src/data/team.js`.
- **Portfolio projects**: Edit `PROJECTS` in `src/data/projects.js`.
