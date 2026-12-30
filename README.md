<div align="center">

<img src="./public/assets/itsa-logo.png" alt="ITSA SLRTCE Logo" width="110" />

# ITSA — SLRTCE

**Information Technology Student Association · Shree L. R. Tiwari College of Engineering**

*MAKE IT HAPPEN.*

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=111827)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![React Router](https://img.shields.io/badge/React%20Router-7-CA4245?style=flat-square&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![Three.js](https://img.shields.io/badge/Three.js-0.186-000000?style=flat-square&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-14-0055FF?style=flat-square&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![oxlint](https://img.shields.io/badge/Lint-oxlint-111827?style=flat-square)](https://oxc.rs/)

[Quick Start](#quick-start) · [Pages](#pages) · [Updating Content](#updating-content) · [Project Structure](#project-structure) · [Deployment & Security](#deployment--security)

</div>

---

## Overview

Official website for the **Information Technology Student Association (ITSA)** at **SLRTCE**, built as a fast client-side React + Vite single-page application. It showcases department initiatives, event archives, a filterable photo gallery, faculty and student leadership, and the annual **Meta Summit** flagship convention.

- **No backend required** — all content lives in structured files under `src/data/`.
- **Single-source-of-truth assets** — drop event photos or team portraits into their folders and they wire up automatically.
- **Accessible & responsive** — keyboard navigation, reduced-motion support, focus management, and mobile-ready layouts.

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the local dev server (http://localhost:3000)
npm run dev
```

Build and preview the production bundle:

```bash
npm run build     # Builds into dist/
npm run preview   # Serves dist/ locally
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite dev server on port `3000` |
| `npm run build` | Compile and bundle the production site into `dist/` |
| `npm run preview` | Preview the built `dist/` bundle locally |
| `npm run lint` | Run `oxlint` across the codebase |
| `npx tsx --test src/utils/*.test.js` | Run unit tests for gallery and URL safety helpers |

---

## Pages

| Route | What's Inside |
| :--- | :--- |
| **`/`** | Interactive landing hero (`LetterGlitch` + `TechText`), *MAKE IT HAPPEN.* banner, initiatives carousel, community preview, Meta Summit ticket, and footer |
| **`/about`** | Department overview, mission & values, batch archive, and interactive timeline |
| **`/events`** | Hero slideshow, filterable past events archive with multi-photo detail modal, and upcoming schedule |
| **`/gallery`** | Responsive photo grid (`PhotoGrid`) with category filters and fullscreen lightbox |
| **`/team`** | Faculty Advisors and Core Student Committee flip cards |
| **`/meta-summit`** | Dedicated flagship Meta Summit convention page with its own theme and footer |

---

## Tech Stack

- **UI & Routing:** React 19, React Router 7
- **Build Tooling:** Vite 8, `oxlint`
- **Motion & Graphics:** Framer Motion, GSAP, Three.js
- **Icons:** Lucide React
- **Tests:** Node.js `node:test` runner via `tsx`

---

## Updating Content

| What you want to change | Where to edit |
| :--- | :--- |
| Association info, email, socials, logo paths | `src/data/siteConfig.js` |
| Logos & campus banner | `public/assets/` (`itsa-logo.png`, `slrtce-logo.png`, `slrtce-banner.png`) |
| Faculty advisors & student committee | `src/data/teamData.js` + drop portraits in `src/assets/team/` *(set `photoFile: null` to show the framed SLRTCE crest)* |
| Home initiatives carousel | `src/data/initiativesData.js` + drop images in `src/assets/initiatives/` |
| Events & gallery photos | `src/data/events.js` + drop photos in `src/assets/events/<folder>/` *(new event images appear in `/gallery` automatically)* |
| Meta Summit page content | `src/data/metaSummit.js` *(styling isolated in `src/components/meta/`)* |

> **Tip:** See `CONTENT_GUIDE.md` for step-by-step instructions on adding events and photos.

---

## Project Structure

<details>
<summary><strong>Click to expand folder tree</strong></summary>

```text
├── public/
│   ├── _headers                 # Security response headers for static hosts
│   └── assets/                  # Shared logos and banner (single source of truth)
├── src/
│   ├── assets/                  # Event, initiative, Meta Summit, and team photos
│   ├── components/
│   │   ├── about/               # About hero, mission, batch archive, timeline
│   │   ├── common/              # ErrorBoundary (hides raw details in production)
│   │   ├── events/              # Event cards & empty upcoming state
│   │   ├── gallery/             # Responsive PhotoGrid and portal lightbox
│   │   ├── home/                # Hero, LetterGlitch, banner, committees, ticket
│   │   ├── layout/              # Navbar, Footer, ScrollToTop
│   │   ├── meta/                # Isolated Meta Summit components and styles
│   │   └── ui/                  # TechText & ConcaveCarousel
│   ├── data/                    # Site, event, team, about, initiatives, Meta Summit data
│   ├── pages/                   # Route-level page views
│   ├── styles/                  # Global stylesheet and design tokens
│   └── utils/                   # Gallery helpers, URL safety validation, unit tests
├── index.html
├── package.json
└── vite.config.js
```

</details>

---

## Deployment & Security

This is a static SPA — deploy the built **`dist/`** folder to Netlify, Cloudflare Pages, Vercel, or any static host (with SPA fallback routing to `index.html`).

Built-in safeguards:

- **URL validation** — `src/utils/urlSafety.js` restricts external, event registration, and committee social links to `https:`, `http:`, `mailto:`, or single-slash internal paths, and pairs external tabs with `rel="noopener noreferrer"`.
- **Safe error boundaries** — `src/components/common/ErrorBoundary.jsx` hides raw error details and console logs outside local development.
- **Referrer & HTTP headers** — `index.html` sets `strict-origin-when-cross-origin`, and `public/_headers` configures `Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Strict-Transport-Security` for hosts that read `_headers` (mirror those headers in your host settings if using another platform).

---

<div align="center">

**Department of Information Technology · SLRTCE**  
Kanakia Park, Mira Road (East), Thane, Maharashtra 401107 · [itsa@slrtce.in](mailto:itsa@slrtce.in)

</div>