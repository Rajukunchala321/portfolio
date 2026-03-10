# Raju Kunchala – Portfolio

A modern developer portfolio built with React (Vite), GSAP, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview   # preview production build
```

## Customize

- **Resume**: Add your PDF as `public/resume-placeholder.pdf` (or update the link in `src/sections/Hero.jsx`).
- **Projects**: Edit `src/data/projects.js` (images, links, descriptions).
- **Experience**: Edit `src/data/experience.js`.
- **Contact**: Update email and social URLs in `src/sections/Contact.jsx` and `src/sections/Footer.jsx`.

## Tech stack

- React 19 + Vite 7
- Tailwind CSS v4
- GSAP (ScrollTrigger for scroll animations)
- Lucide React (icons)

## Structure

- `src/components/` – Button, Card, SectionTitle, ThemeToggle, Header, AnimatedCursor
- `src/sections/` – Hero, About, Skills, Projects, Experience, Contact, Footer
- `src/animations/` – pageLoad (hero entrance), scrollReveal (ScrollTrigger helpers)
- `src/contexts/` – ThemeContext (dark mode)
- `src/data/` – projects, experience

Dark mode is toggled in the header and persisted in `localStorage`. Smooth scrolling and an optional animated cursor (desktop only) are included.
