# One Design System 3.4 — Demo

Live reference implementation of the [One Design System](https://www.spline.one/one) Figma kit, rebuilt as a Next.js app.

## What this is

The Figma file is gated to Spline's team and not purchased. Instead, the marketing page's 58 screen mockups were scraped to `~/My Apps/ui-libraries/one-design-system-3.4/` and this demo reverse-engineers the aesthetic into code.

## Stack

- Next.js 16 (App Router, Turbopack)
- Tailwind CSS v4 (CSS Variables for theme tokens)
- Inter typeface (per kit spec)
- 4pt grid spacing scale
- Zero runtime deps beyond React + Next

## Pages

| Route | What it demos |
|---|---|
| `/` | Index — links to the 4 screens, theme toggle |
| `/sign-in` | Email + password with social options |
| `/dashboard` | Sidebar shell + 4 metric cards + area chart + activity feed |
| `/users` | Data-dense table with filter chips, status badges, pagination |
| `/settings` | Form sections with toggles and a danger zone |

## Run locally

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Why this exists

Reference implementation for the website-builder-council — proves the One DS aesthetic translates to a working Next.js + Tailwind v4 codebase. Reusable starter for any future flat-modern project (recon-tool, G3AC, etc.).
