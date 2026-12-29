# Abhishek Kumar Gupta — Developer Portfolio

A clean, single-theme Next.js (App Router + TypeScript) portfolio built with a Royal Cobalt & Slate Blueprint aesthetic for zero-config deployment on Vercel.

## Project Structure

- `src/data/portfolio.ts` — Single source of truth for profile details, PaperBill Core Systems ledger, work highlights, AI Bill Scanner steps, experience, education, skills, personal projects, and contact links.
- `src/components/` — Modular React components (`Navbar`, `Hero`, `AboutSection`, `WorkSection`, `ScannerSection`, `ExperienceSection`, `EducationSection`, `SkillsSection`, `ProjectsSection`, `ContactSection`, `Footer`, `Icon`, `Artwork`, `SectionHeader`).
- `src/app/` — Next.js App Router layout (`Archivo` & `DM Mono` Google Fonts) and theme tokens (`globals.css`).

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Check

```bash
npm run typecheck
npm run build
```

## Deploy to Vercel (Free)

1. Initialize Git and push this folder to a GitHub repository when ready.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Keep the default **Next.js** framework preset (`npm run build`) and click **Deploy**.
