# React + React Bits Portfolio (`madhumankatha.github.io`)

Redesigned with **React 18 + Vite**, **Framer Motion**, **Lucide Icons**, **React Bits-style animated components** (`Aurora`, `SpotlightCard`, `ShinyText`, `BlurText`, `Magnet`, `TiltedCard` inspired by [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits)), and custom SVG **Google Developer badge images**.

## Local Setup
```bash
npm install
npm run dev
```

## Move Your Existing Assets
- Copy your profile photo to `public/images/profile.jpg`
- Copy your resume PDF to `public/assets/resume.pdf`
- Customize your badges in `src/data/resume.js` (SVG badge icons live in `public/images/badges/`)

## Deploy to GitHub Pages
Push to `main`—`.github/workflows/pages.yml` automatically builds `./dist` and deploys it to `https://madhumankatha.github.io/`.
