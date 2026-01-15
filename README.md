# Vino Portfolio

Modern single-page portfolio built with React, Vite, and styled-components. The layout features hero, about, projects, and contact sections with a responsive design system and accessible focus handling.

## Getting Started

```powershell
npm install
npm run dev
```

The development server boots on `http://localhost:5173/` by default. Press `Ctrl+C` in the terminal to stop it.

## Available Scripts

- `npm run dev` – start the Vite dev server with HMR
- `npm run build` – create an optimized production build in `dist/`
- `npm run preview` – preview the production build locally
- `npm run lint` – lint the project with ESLint

## Customization Notes

- Update the project data in `src/App.jsx` for hero content, about blurbs, and the project grid.
- Replace the placeholder `socialLinks` URLs with your real profiles and update button labels as needed.
- Adjust color tokens and typography inside `src/GlobalStyles.js` for custom branding.

## Deployment

Any static hosting provider that serves the `dist/` folder (e.g. Netlify, Vercel, GitHub Pages) will work. Run `npm run build` prior to uploading the output.
