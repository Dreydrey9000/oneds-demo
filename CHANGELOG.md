# Changelog

All notable changes to oneds-demo.

## [2026-05-13]

### Added
- Initial scaffold via `create-next-app@latest` — Next.js 16 + App Router + Tailwind v4 + TypeScript + Turbopack. Defaults match Drey's stack preferences.
- `app/theme-provider.tsx` — client-side ThemeProvider with light/dark toggle, localStorage persistence, prefers-color-scheme fallback. (Security hook blocked the inline FOUC-prevention script; client-side provider accepts a brief flash trade.)
- `app/theme-toggle.tsx` — sun/moon icon button wired to the provider.
- `app/globals.css` — full design token system: CSS Variables for background/surface/foreground/border/accent/state colors, light + dark themes, kit-card/kit-input/kit-btn primitives. Inter typeface wired via `--font-inter`.
- `app/layout.tsx` — Inter from next/font/google, ThemeProvider wrap, suppressHydrationWarning to avoid theme-attr mismatch warnings.
- `app/page.tsx` — index page with 4 tile cards linking to the demo screens.
- `app/sign-in/page.tsx` — email + password + social (Google/GitHub) sign-in screen. Matches the kit's centered-card pattern.
- `app/components/app-shell.tsx` — shared shell with 240px sidebar (workspace logo, primary nav, user pill at bottom) + 56px top bar (page title, search/notif/theme actions). Active route highlighted via usePathname.
- `app/dashboard/page.tsx` — headline screen. 4 metric cards with sparklines, segmented period toggle (7d/30d/90d), SVG area chart with gradient fill, recent activity feed.
- `app/users/page.tsx` — data-dense table with filter chips (All/Active/Invited/Suspended), search input, avatar + name + email cell pattern, role/status/last-active columns, row-action kebab menu, pagination footer. 12 mock users.
- `app/settings/page.tsx` — Profile + Notifications + Danger zone sections. Custom toggle switch component (no shadcn dep). Danger zone has red-tinted border.
- README.md rewritten to reflect actual project purpose (the default create-next-app boilerplate was replaced).

### Why
Lane 1 of the One Design System demo work — proves the kit's flat-modern aesthetic translates to a working Next.js + Tailwind v4 codebase before applying patterns to recon-tool (Lane 2) or G3AC (later).

### Build status
`npm run build` green. All 5 routes (`/`, `/sign-in`, `/dashboard`, `/users`, `/settings`) prerender as static. Zero TypeScript errors.
