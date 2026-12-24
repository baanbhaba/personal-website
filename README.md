# Baan's Corner — Personal Portfolio

Personal portfolio website for **Anirbaan Haldar** (`baanbhaba`), showcasing photography, Linux/Hyprland dotfiles, GitHub projects, and interactive browser experiments.

Live site: [https://baanbhaba.dev](https://baanbhaba.dev)

---

## Tech Stack & Dependencies

- **Framework:** React 19 (`react`, `react-dom`)
- **Language:** TypeScript (`~5.8.2`)
- **Build Tool:** Vite (`^6.2.3`) with `@vitejs/plugin-react`
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations:** Motion (`motion`)
- **Icons:** Lucide React (`lucide-react`)
- **Analytics:** Vercel Analytics (`@vercel/analytics/react`)
- **Deployment / Serverless:** Vercel (`vercel.json` SPA rewrites + `/api/unsplash` serverless function)

---

## Directory Structure

```text
.
├── api/
│   └── unsplash.ts                 # Vercel serverless proxy for Unsplash user/photo stats
├── public/
│   ├── anirbaan_haldar_resume.pdf  # Downloadable résumé linked from Navbar
│   ├── cat_companion.png           # Cat companion asset
│   ├── cat_meow_306184.mp3         # Meow audio effect
│   ├── cursor.svg                  # Custom retro default cursor
│   ├── ico.png                     # Icon asset
│   ├── lofi.mp3                    # Ambient lo-fi background track
│   ├── og-banner.png               # Open Graph / Twitter social preview image
│   ├── pixel_cat.svg               # 8-bit pixel cat sprite & favicon
│   └── pointer.svg                 # Custom retro pointer cursor
├── src/
│   ├── components/
│   │   ├── AboutSection.tsx        # Interactive Linux terminal, dotfiles viewer & Snake game
│   │   ├── Footer.tsx              # Site footer with social & source links
│   │   ├── Guestbook.tsx           # Contact & social links section ("SAY NAMASTE")
│   │   ├── Hero.tsx                # Hero banner, bio badges & interactive portrait
│   │   ├── MiniArcade.tsx          # Inline Tic-Tac-Toe (vs bot / 2P) & Reflex Test
│   │   ├── Navbar.tsx              # Fixed header, lo-fi audio toggle, mute toggle & cat companion
│   │   ├── PhotoFrames.tsx         # Curated photography gallery, lightbox & live Unsplash stats
│   │   ├── PixelCatSprite.tsx      # Desktop cursor-following 8-bit pixel cat companion
│   │   ├── ProjectsPortfolio.tsx   # GitHub repositories grid with static fallback
│   │   ├── SkillsShowcase.tsx      # Categorized tech & skills matrix
│   │   └── blackme.png             # Hero portrait image
│   ├── utils/
│   │   └── soundEffects.ts         # Web Audio API chimes/pops & meow audio pool
│   ├── App.tsx                     # Root component, 404 route fallback & Vercel Analytics
│   ├── index.css                   # Tailwind v4 setup, theme colors, fonts & custom cursors
│   ├── main.tsx                    # React DOM entry point
│   ├── react-app-env.d.ts          # TypeScript ambient declarations
│   └── types.ts                    # Shared TypeScript interfaces (PhotoFrame, GuestbookMessage, Dotfile)
├── index.html                      # HTML entry point & Open Graph/Twitter meta tags
├── metadata.json                   # Project metadata
├── package.json                    # Scripts and dependencies
├── tsconfig.json                   # TypeScript compiler configuration
├── vercel.json                     # Vercel rewrite rules for SPA routing
└── vite.config.ts                  # Vite configuration & path alias (`@`)
```

---

## Architecture & Key Modules

- **Entry & Routing (`src/main.tsx`, `src/App.tsx`):** Mounts `<App />` into `#root`. Non-root paths render a terminal-themed `404` view, while `/` renders the full single-page layout with `<Analytics />` from `@vercel/analytics/react`.
- **Navigation & Companion (`src/components/Navbar.tsx`, `src/components/PixelCatSprite.tsx`):** Smooth-scrolls to page sections (`photography`, `about`, `projects`, `skills`), links to `/anirbaan_haldar_resume.pdf`, toggles ambient `/lofi.mp3` playback and global sound mute, and renders a desktop-only cursor-following pixel cat.
- **Hero (`src/components/Hero.tsx`):** Displays street-sign typography, location/timezone badges (`Hyderabad, TS, India`, `UTC+5:30`), and an interactive portrait (`blackme.png`) that plays meow sounds on click.
- **Photography (`src/components/PhotoFrames.tsx`, `api/unsplash.ts`):** Renders a curated gallery with a keyboard-navigable lightbox modal and fetches live Unsplash statistics from `/api/unsplash` (which proxies `unsplash.com/napi` endpoints with `Cache-Control` headers).
- **Terminal, Dotfiles & Arcade (`src/components/AboutSection.tsx`, `src/components/MiniArcade.tsx`):** Provides an interactive terminal (`whoami`, `fastfetch`, etc.), a dotfiles viewer (`dotfiles.conf`, `personal_projects.json`, `future_plans.md`), a canvas-based Retro Snake game, and inline Tic-Tac-Toe and Reflex Test mini-games.
- **Projects & Skills (`src/components/ProjectsPortfolio.tsx`, `src/components/SkillsShowcase.tsx`):** Fetches public repositories from `https://api.github.com/users/baanbhaba/repos?sort=updated&per_page=100` (with a static `FALLBACK_REPOS` list) and displays a 5-category skills matrix.
- **Contact & Footer (`src/components/Guestbook.tsx`, `src/components/Footer.tsx`):** Provides direct links to Email, GitHub, LinkedIn, Instagram, and Unsplash.
- **Audio (`src/utils/soundEffects.ts`):** Synthesizes soft Web Audio API tones for UI interactions and manages a pooled `<audio>` element for `/cat_meow_306184.mp3`.

---

## Setup, Development & Build

### Prerequisites
- Node.js and `npm`

### Install Dependencies
```bash
npm install
```

### Run Development Server
Starts Vite on port `3000` (`0.0.0.0`):
```bash
npm run dev
```

### Type-Check / Lint
Runs TypeScript type checking without emitting files (`tsc --noEmit`):
```bash
npm run lint
```

### Build for Production
Outputs the production bundle to `dist/`:
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Clean Build Artifacts
```bash
npm run clean
```

### Environment Variables
- `DISABLE_HMR`: Set to `'true'` to disable Vite HMR and file watching (configured in `vite.config.ts`).
