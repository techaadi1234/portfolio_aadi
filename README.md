# Aditya Raj — Developer Portfolio

Personal portfolio website for **Aditya Raj** (B.Tech CSE, IIIT Bhagalpur), built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

The site pairs an ultra-clean, single-screen editorial landing page (`/`) with an interactive, windowed developer desk (`/desk`), global `⌘K` navigation, Web Audio UI feedback, and direct access to a downloadable resume PDF (`/resume.pdf`).

---

## Key Features

### 1. Editorial Landing View (`/`)
- **Text-Only Spotlight Hover:** Hovering over any intro line, heading, or project row highlights that text in pure white (or black in light mode) while dimming surrounding copy—keeping inline link pills, milestone badges, contribution dots, and preview cards crisp.
- **Selected Builds & Quick-Inspect Modal:** Click any featured build (`Agentic Honey-Pot API`, `KHATA-VERSE`, `ChandraAlignn`) or preview card to inspect stack tags, highlights, and repo/live links in place or open it directly inside `/desk`.
- **Milestones (`out in the open`):** Custom squircle emblems for hackathons (`India AI Impact Buildathon Finalist · Top 2%`, `SIH 2026 Top 16`), competitive programming (`LeetCode 1540`, `CodeChef 2-Star`, `Codolio 600+`), and campus leadership (`Design Lead · Sports Board`), with zero-shift floating hover tooltips.
- **GitHub Activity Matrix (`a little, every day`):** 53-week circular dot-matrix built from `src/data/github-activity.json` (`265` contributions), featuring per-day hover readouts and `✳` markers on repository launch dates.
- **Tilted Visual Gallery:** Continuous masked vertical marquee on desktop (and a pauseable horizontal carousel on mobile) with `1.65:1` interactive project preview cards.

### 2. Interactive Desk Workspace (`/desk`)
- **3-Column Bento Layout (`0.9fr : 1.85fr : 0.85fr`):**
  - **Skills:** Category-filtered skill matrix (`Languages`, `Web`, `Databases & Tools`, `AI/ML & GenAI`).
  - **Profile:** Rotating role taglines, IIIT Bhagalpur academic chip, availability badge, and live ticking IST clock.
  - **Desk:** Interactive cursor-reactive `DotFieldCanvas`, quick-tool rail, stat strip, `2×2` app launchers, and a 12-month contributions heatmap.
  - **Links, Projects & Notes:** Quick-launch widgets leading to searchable/filterable **Projects** (Grid/List toggle + detail modal), two-pane **Experience**, **Achievements**, and **Notes**.
- **Floating App Dock & Slim Menu Bar:** Quick switching across views, sound mute/unmute, theme switching, and `⌘K` search.

### 3. Global Polish
- **Synthesized Web Audio Feedback (`src/lib/sound.ts`):** Runtime-generated hover ticks and click/open/toggle sounds using the Web Audio API (rate-limited, with a mute toggle persisted in `localStorage`).
- **Dual Themes:** **Matte Ink** (`#000000`) and **Warm Paper** (`#faf9f6`) persisted via `ThemeProvider`.
- **Command Palette (`⌘K` / `Ctrl+K`):** Jump to any section, toggle theme/sound, copy email, or open `/resume.pdf`.
- **Resume Support:** Direct PDF at `public/resume.pdf` (`/resume.pdf`) plus a printable ATS sheet at `/resume`.

---

## Tech Stack

- **Framework:** Next.js 15 (`output: "export"`, `trailingSlash: true`)
- **UI & Styling:** React 19, TypeScript, Tailwind CSS v4, Lucide React
- **Audio & Canvas:** Native Web Audio API (`AudioContext`) & HTML5 `<canvas>`

---

## Project Structure

```text
portfolio/
├── public/
│   ├── avatar.jpg              # Monochrome motion-blur portrait
│   ├── icon.svg                # Site icon
│   └── resume.pdf              # Uploaded resume PDF
├── src/
│   ├── app/
│   │   ├── desk/page.tsx       # /desk route (Suspense-wrapped DeskView)
│   │   ├── resume/page.tsx     # /resume printable ATS view
│   │   ├── globals.css         # Theme tokens, spotlight hover CSS & marquee animations
│   │   ├── layout.tsx          # Root layout with ThemeProvider, SoundProvider & CommandPalette
│   │   ├── not-found.tsx       # Static 404 page
│   │   └── page.tsx            # / landing route
│   ├── components/
│   │   ├── CommandPalette.tsx  # Global ⌘K / Ctrl+K quick switcher
│   │   ├── DeskView.tsx        # Windowed /desk workspace & sub-views
│   │   ├── DotFieldCanvas.tsx  # Cursor-reactive canvas grid inside Desk
│   │   ├── LandingView.tsx     # Editorial / view
│   │   ├── ProjectPreviewCard.tsx # 1.65:1 visual cards for marquee & project grid
│   │   ├── SoundProvider.tsx   # Document-wide hover/click sound delegation
│   │   └── ThemeProvider.tsx   # Matte Ink / Warm Paper theme state
│   ├── data/
│   │   ├── github-activity.json # 365-day GitHub contributions snapshot
│   │   └── portfolio.ts        # Single source of truth for profile, projects, skills & notes
│   └── lib/
│       └── sound.ts            # Web Audio API sound synthesizer
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Typecheck and build static export (outputs to ./out)
npx tsc --noEmit && npm run build

# 4. Preview the static export locally
python3 -m http.server 3000 -d out
```

Open `http://localhost:3000` in your browser.

---

## Customization

All personal content lives in a few files:
- **`src/data/portfolio.ts`:** Update `profile`, `projects`, `milestones`, `experiences`, `detailedSkills`, and `notes`.
- **`src/data/github-activity.json`:** Replace with an updated GitHub contributions JSON snapshot to refresh the heatmap.
- **`public/avatar.jpg` & `public/resume.pdf`:** Swap in an updated portrait or resume PDF anytime.

---

## Deployment

Because `next.config.ts` is configured with `output: "export"`, `npm run build` produces a pure static bundle in `out/` that deploys cleanly to **Vercel**, **GitHub Pages**, **Cloudflare Pages**, or **Netlify** with zero server runtime required.

---

## Credits

Layout rhythm, dual-view architecture, and Web Audio micro-interaction concepts were inspired by [Somilg11/portfolio](https://github.com/Somilg11/portfolio), customized and rebuilt for Aditya Raj (IIIT Bhagalpur).
