# Sambhav Architects Nashik

A premium, Apple.com-style cinematic website for Sambhav Architects Nashik — a luxury architecture and interior design firm. The site features scroll-driven 3D animations, GSAP ScrollTrigger parallax effects, animated number counters, and an editorial dark luxury aesthetic.

## Run & Operate

- `pnpm --filter @workspace/sambhav-architects run dev` — run the website (port 21527)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, Framer Motion, GSAP + ScrollTrigger
- Fonts: Cormorant Garamond (serif headings) + Inter (sans body)
- Animation: GSAP ScrollTrigger (hero pin/zoom), framer-motion (scroll reveals, counters, carousel)
- Icons: Lucide React, custom SVG architectural icons
- API: Express 5 (health check only — site is fully static/presentation)

## Where things live

- Main website: `artifacts/sambhav-architects/`
- Section components: `artifacts/sambhav-architects/src/components/sections/`
- Layout (Navbar, Footer): `artifacts/sambhav-architects/src/components/layout/`
- Generated images (AI): `artifacts/sambhav-architects/src/assets/`
- Theme + CSS tokens: `artifacts/sambhav-architects/src/index.css`
- API server: `artifacts/api-server/`

## Architecture decisions

- Presentation-first: no backend routes needed — all content is static/hardcoded.
- GSAP for scroll-driven pin animation (hero section) because framer-motion's scroll API doesn't support true viewport pinning.
- Framer-motion AnimatePresence for portfolio category filter transitions.
- CSS custom properties for the full luxury dark color palette (matte black, sand beige, muted gold).
- Images generated via AI and stored locally as PNG assets (no CDN dependency).

## Product

A luxury architecture firm marketing site with:
- Cinematic Apple.com-style scroll-pinned hero with image zoom
- Portfolio with category filters and 3D card tilt hover
- Process timeline with scroll-animated SVG drawing
- Animated number counters (100+ Projects, 4.9★, Since 2019)
- 3D mouse-parallax About and CTA sections
- Auto-scrolling testimonial carousel
- Contact form + floating WhatsApp button
- Sticky glassmorphism navbar + minimal footer

## User preferences

- Maximum animation quality — rival Apple.com, Kengo Kuma, BIG studio websites
- Dark luxury aesthetic: matte black (#0F0F0F), sand beige (#D6C3A5), muted gold (#B89B72)
- Cormorant Garamond for headings, Inter for body
- No emojis in UI
- All images AI-generated (no placeholder services)

## Gotchas

- GSAP must be installed separately (`pnpm add gsap --filter @workspace/sambhav-architects`) — it's not in the workspace catalog.
- Google Fonts @import must be the VERY FIRST line in index.css (before @import "tailwindcss").
- The `@assets` alias in vite.config.ts points to `attached_assets/` (project root), while `@/assets/` points to `src/assets/` (generated images).

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
