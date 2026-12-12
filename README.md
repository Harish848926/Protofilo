# HARISH V — Developer Portfolio (2026)

Personal portfolio for **Harish V** (Python Developer | AI Engineer | Machine Learning Enthusiast), built with React, TypeScript, Vite, Tailwind CSS, Three.js / React Three Fiber, Framer Motion, GSAP, Lenis, Lucide React, and EmailJS.

## Features

- **3D Interactive Hero**: Lightweight Three.js / React Three Fiber neural sphere and mouse-responsive particle field with adaptive DPR and reduced-motion/WebGL fallback.
- **Editorial Architecture & Glassmorphism**: High-contrast charcoal/obsidian dark mode with electric blue, violet, and cyan accents, plus full dark/light theme switching.
- **Interactive Tech Stack**: Category-filtered cards covering Programming, AI & ML, Backend, Database, Tools, and Cloud.
- **Featured Project Case Studies**: CropGuard (PlantVillage + Deep Learning + RAG + NVIDIA AI), AI Interview Simulator, and Tourism Package Booking System, each with native `<dialog>` detail views, system architecture pipelines, and shareable `#project/<id>` URL hashes.
- **Experience, Education & Credentials**: Timeline for B.Tech CSE at SA Engineering College, editable internship/hackathon slots, and certification cards (TCS, Infosys, Cisco, NxtWave, AWS, IIT Kharagpur).
- **Validated Contact Experience**: Native constraint validation (`:user-invalid` / `:user-valid`), EmailJS integration, and `mailto:` fallback.

## Local Setup

```bash
npm install
npm run dev
```

### Optional EmailJS Setup

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Add your EmailJS credentials (`VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`).
3. Customize your email, LinkedIn URL, availability status, and project links in `src/data/portfolio.ts`.

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push the repository to GitHub (`https://github.com/Harish8489`).
2. Import the repository in [Vercel](https://vercel.com/new).
3. Vercel automatically detects **Vite** (`vercel.json` is pre-configured with `npm run build` and `dist`).
4. Add your `VITE_EMAILJS_*` environment variables in **Project Settings → Environment Variables** if using EmailJS.
5. Click **Deploy**.
