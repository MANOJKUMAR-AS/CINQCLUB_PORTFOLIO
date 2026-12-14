# CINQCLUB

**Five Minds. One Execution.**

Production frontend implementation of the **CINQCLUB** creative studio website, built from the 64-second concept video (`public/references/CINQCLUB concept video.mp4`) and official brand mark (`public/image/CINQCLUB_LOGO.png`).

---

## Tech Stack

- **React 19** + **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (section reveals, transitions, typing & interactive states)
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
  - Code & Terminal UI: `JetBrains Mono`

---

## Website Sections

1. **Opening (`src/sections/OpeningIntro.jsx`)** — Staggered five-pillar reveal, `{ CINQCLUB }` logo mark, `"FIVE MINDS. ONE EXECUTION."`, typed `const club = new Collective(5);`, and burgundy wipe transition (with `skip_intro()`).
2. **Hero (`src/sections/HeroSection.jsx`)** — Split cream/burgundy layout with `"We turn ideas => into digital ( ) experiences. ;"`, `while (curious) { design(); build(); ship(); }`, `RUN PROJECT` CTA, and animated `{ * }` + floating syntax symbols.
3. **Team — The Loop (`src/sections/TeamSection.jsx`)** — `THE LOOP` intro, five sequential alternating Cream/Burgundy/Charcoal member profiles (`01`–`05`) with geometric SVG portraits, and the interactive `team.length === 5` summary grid.
4. **Services — Conditional Logic (`src/sections/ServicesSection.jsx`)** — Diagonal `IF` / `ELSE?` split, five conditional service blocks (`Web Experiences`, `UI / UX Design`, `Product Design`, `AI / ML Solutions`, `Motion & Interaction`) with animated visuals, interactive boolean toggles, marquee strips, and the `return services;` stack.
5. **Projects — Functions (`src/sections/ProjectsSection.jsx`)** — `run( work )` intro with **SOLSTICE**, **OFFBEAT**, and **ATLAS** showcase compositions plus an interactive project specification modal (`inspect()`, `prev()`, `next()`).
6. **Contact — Input / Output (`src/sections/ContactSection.jsx`)** — `cinqclub — say_hello.sh` terminal with animated boot sequence, interactive enquiry form (`name`, `email`, `project_requirements`), and the `"LET'S BUILD SOMETHING."` CTA banner.
7. **Closing (`src/sections/ClosingSection.jsx`)** — Cream grid finale with geometric burgundy framing bars, official logo, `"FIVE MINDS. ONE EXECUTION."`, `git commit -m "begin."`, and `return_to_top()` / `replay_intro()` actions.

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
│   │   └── TypedLine.jsx
│   ├── data/
│   │   ├── projects.js
│   │   ├── services.js
│   │   └── team.js
│   ├── sections/
│   │   ├── ClosingSection.jsx
│   │   ├── ContactSection.jsx
│   │   ├── HeroSection.jsx
│   │   ├── OpeningIntro.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── ServicesSection.jsx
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
- **Services & conditionals**: Edit `SERVICES` in `src/data/services.js`.
- **Portfolio projects**: Edit `PROJECTS` in `src/data/projects.js`.
