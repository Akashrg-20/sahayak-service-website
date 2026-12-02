# Sahayak Services: Pre-Launch Website

Interactive, frontend-only pre-launch website for **Sahayak Services**, an initiative by **ACubeX**.
Built with React, Vite, React Router, GSAP (ScrollTrigger), Framer Motion, Lucide React and plain CSS.

This site is for exploration only. It has **no forms, no sign-ups and no data collection**, and no backend.

## Quick start

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build into dist/
npm run preview   # serve the build at http://localhost:4173
```

Requires Node.js 18+.

## Routes

| URL | Page |
|---|---|
| `/` | Home: hero, problem, quiz, about, services overview, comparison, launch teaser |
| `/about` | About ACubeX and Sahayak (placeholders where official info is pending) |
| `/services` | Interactive service explorer (`/services?category=<id>` opens a category) |
| `/coming-soon` | Minimal launch announcement |
| anything else | Branded 404 |

Refresh works on every route: `vercel.json` and `public/_redirects` rewrite all paths to `index.html`.

## Editing content

| File | Controls |
|---|---|
| `src/config/site.js` | Brand name, logos, navigation, copyright line |
| `src/data/content.js` | Hero, problem, about, comparison and About page copy |
| `src/data/services.js` | Service categories and items |
| `src/data/quiz.js` | Quiz questions, feedback and results |
| `src/styles/global.css` | Colour tokens (`--green`, `--white`) and base styles |

## Content awaiting ACubeX confirmation

Search the code for `TODO(ACubeX)`:

- [ ] Service categories and descriptions (`src/data/services.js`): confirm with the team before publishing
- [ ] ACubeX description, Sahayak description, vision, mission and reasons for development (`src/data/content.js`, `/about`): written from the project brief, confirm final wording
- [ ] Problem statements, comparison wording and quiz scenarios (draft wording)
- [ ] Launch date (currently "Launch date to be announced.")

## Assets

`public/sahayak-logo.png` and `public/acubex-logo.png` are processed from the supplied logos (background removed, cropped).
`public/favicon.png` is the Sahayak mark on white. Replace with official vector versions when available.
The supplied Sahayak logo contains orange accents; it is used unmodified, and the site UI itself uses only `#23472A` and white.

## Structure

```
public/        logos, favicon, _redirects
src/
  components/  Navbar, Footer, PageTransition, Accordion, Icon
  sections/    Hero, Problem, Quiz, AboutSahayak, ServicesOverview, Comparison, ComingSoonTeaser
  pages/       Home, About, Services, ComingSoon, NotFound
  config/ data/ hooks/ styles/
```

GSAP drives the hero sequence and scroll reveals; Framer Motion drives page transitions, the quiz, mobile menu and service panels.
All motion is disabled or minimised when the visitor prefers reduced motion.
