# Graphic Designer Portfolio

A modern, high-end portfolio site built with **Next.js (App Router)**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Theme

- **Colors:** Deep Black (#000000), Royal Purple (#6D28D9), Clean White (#FFFFFF)
- **Style:** Minimalist, bold typography, dark mode

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Sections

1. **Hero** – Headline and “About Me” intro
2. **Work Marquee** – Infinite horizontal gallery (right → left) with glassmorphism-style cards
3. **Work Categories** – Grid: Visual Identity, Social Media Design, Print Media
4. **Contact** – Form plus social links

## Replace placeholder images

Edit `src/components/WorkMarquee.tsx` and update the `PLACEHOLDER_IMAGES` array with your own image URLs. For external domains, add them in `next.config.js` under `images.remotePatterns`.
