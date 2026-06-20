# Bakhomios Tadres — Portfolio (React + Tailwind CSS)

A React + Tailwind rebuild of the original HTML/CSS/JS portfolio, same content
and sections, restructured into reusable components with a refreshed
"code editor" visual identity that fits a Full-Stack MERN developer.

## Stack

- React 18 + Vite
- Tailwind CSS v4 (via `@tailwindcss/vite`, no separate config file needed)
- react-icons (Font Awesome 6 set) for icons
- No external animation libraries — scroll-reveal is a ~20-line
  `IntersectionObserver` hook (`src/hooks/useScrollReveal.js`)

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

## Add your real images

Drop these files into `public/images/` (see `public/images/README.txt`):

```
profile.jpg
photo1.png  photo2.png  photo3.png  photo4.png  photo5.png
```

Until you do, every image gracefully falls back to a placeholder (initials
for the avatar, project title for cards) — nothing will look broken.

## Project structure

```
src/
  components/      reusable, single-purpose UI components
  context/          ThemeContext (dark/light mode, persisted to localStorage)
  hooks/            useScrollReveal, useScrollPosition
  data/             portfolioData.js — all content lives here, edit freely
  App.jsx           assembles the sections
  index.css         design tokens + Tailwind import
```

To change any text, project, phone number, or social link, edit
`src/data/portfolioData.js` — no need to touch component files.

## Design notes

The palette and type system are borrowed from code-editor syntax
highlighting (keyword / function / string / number accents) instead of a
single brand color, and the hero is framed as a code file — `about-me.jsx`
in a window-chrome card — since that's literally the developer's own
working environment. Section headings read like code comments
(`// 01. services`). Both dark and light themes follow the same logic,
just with different editor-style palettes.

## What changed from the original site

- Same sections (Home / Services / Projects / Contact) and same content
- Plain HTML/CSS/JS → componentized React + Tailwind
- AOS + manual DOM toggling → React state, context, and a small custom hook
- Font Awesome `<link>` → `react-icons` (tree-shaken, no extra HTTP request)
- Mobile nav, dark mode, and scroll-to-top rebuilt as accessible,
  keyboard-friendly components
- Content centralized in one data file instead of being hardcoded in markup
