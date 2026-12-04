# Hasti Dhameliya — Portfolio

Personal portfolio of **Hasti Dhameliya**, visual & UI designer (Ahmedabad, India).
An editorial, type-led site built with React + TypeScript.

> **Before sharing with recruiters:** see [Before sharing](#before-sharing). Unfinished content is flagged on the site with dashed markers.

## Creative direction

| | |
|---|---|
| **Idea** | *Form that responds.* The identity is a variable serif (Fraunces) whose weight and softness react to the visitor. |
| **Palette** | Paper `#f2efe8`, ink `#121110`, one signal colour — vermilion `#ff4a1c` (decorative) / `#c42e08` (text, AA). |
| **Type** | Fraunces Variable (display), Inter Tight (text), JetBrains Mono (metadata), Noto Serif Gujarati. All self-hosted, OFL-licensed. |
| **Grid** | 12 columns, numbered sections (§01–§10), editorial index rows, asymmetric feature chapters alternating light and ink. |
| **Motion** | GSAP + ScrollTrigger reveals, masked line reveals, clip-path image reveals, scrubbed parallax, Lenis smooth scrolling. All disabled under `prefers-reduced-motion`. |

## Site structure

| Section | Content |
|---|---|
| Hero | Pointer-reactive variable-font name and statement |
| Approach | Introduction and four design principles |
| §02 Designs | Gallery of 8 designs with category filters and a full-size viewer |
| Experience | Résumé roles, education, certification |
| Capabilities | Skills and tools |
| Contact | Email and profile links |

## Adding your designs

1. Export each design (WebP or JPG, about 1600–2000 px on the long side) into `public/gallery/`.
2. List it in `src/data/gallery.ts`, e.g.
   `{ file: 'cafe-logo.webp', title: 'Café logo', category: 'branding', year: '2026', alt: 'Round coffee-cup logo in brown and cream' }`
3. Categories: `branding`, `social`, `advertising`, `typography`, `ui`. Filter buttons appear automatically once two categories have work.

Designs can also be SVG artwork drawn in `src/visuals/Artwork.tsx` (use `art: '<id>'` instead of `file`). If the list is empty, the Designs section and its menu link are hidden.

## Before sharing

1. Rewrite the philosophy copy (`principles` and the intro statement) in your own voice.
2. Set `SHOW_PLACEHOLDER_MARKERS = false` in `src/data/profile.ts`.

## Development

```bash
npm ci
npm run dev        # http://localhost:5173
npm run lint       # oxlint (correctness + a11y)
npm run typecheck
npm run build      # outputs dist/ (+ 404.html SPA fallback)
npm run preview
```

Node 22+. Edit content in `src/data/*.ts` (`profile.ts`, `gallery.ts`); components live in `src/components`, pages in `src/pages`.

## Deployment (GitHub Pages)

`.github/workflows/deploy.yml` builds and deploys on every push to `main` (or manually via *Actions → Deploy to GitHub Pages → Run workflow*).

One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
Live URL: `https://hcr27.github.io/Hasti_portfolio/`

The build sets `BASE_PATH=/<repo>/`. For Netlify, Cloudflare Pages or Vercel, build with no `BASE_PATH`; `public/_headers` supplies security headers on Netlify/Cloudflare.

## Security

- **No secrets in the frontend.** No API keys or environment secrets are used; `.env*` is git-ignored.
- **CSP** with no `unsafe-inline`/`unsafe-eval`: `script-src 'self'`, `style-src 'self'`, `connect-src 'self'`, `form-action 'none'`, `object-src 'none'`, `base-uri 'self'`. Verified: zero CSP violations in the browser console.
- **No third-party scripts, trackers, analytics or CDNs.** Fonts are self-hosted.
- **No data collection:** there is no form and no backend. React escapes all rendered text; no `dangerouslySetInnerHTML`.
- External links use `rel="noopener noreferrer"`.
- `npm audit`: 0 vulnerabilities at time of build; CI re-runs it on every push.
- **Limitations:** GitHub Pages cannot send HTTP headers, so `frame-ancestors`, HSTS, `X-Frame-Options` and `Permissions-Policy` only apply on hosts that honour `public/_headers`. The email address is public by intent.

## Accessibility

Semantic landmarks and headings, skip link, visible focus styles, focus-trapped menu and image viewer with Escape, focus management on route change, AA colour contrast, 44 px touch targets, keyboard-operable type playground, full `prefers-reduced-motion` support (no smooth scroll, no reveals, no pointer effects).

## Test results (Dec 2026)

- `lint`, `typecheck`, `build`: pass.
- axe-core (WCAG 2.1 AA + best practice): 0 violations on home and 404 at 1440 px and 390 px, and with reduced motion.
- Playwright interaction tests: skip link, menu open/trap/Escape/focus-return, section navigation, deep links under `/Hasti_portfolio/`, gallery filters and full-size viewer (arrow keys, Escape), zero console errors.
- Lighthouse (local preview): Desktop performance 99. Mobile (simulated 4× CPU) performance 85–89, LCP ≈ 1 s, CLS 0. Accessibility, Best Practices, SEO 100.

## Licences

Code & content: © Hasti Dhameliya. Fonts: SIL Open Font License (via Fontsource). Icons: Lucide (ISC). GSAP: standard no-charge licence. Lenis: MIT.
