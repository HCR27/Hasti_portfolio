# Hasti Dhameliya — Portfolio

Personal portfolio of **Hasti Dhameliya**, visual & UI designer (Ahmedabad, India).
An editorial, type-led site built with React + TypeScript, presenting work as strategic case studies rather than a gallery.

> **Before sharing with recruiters:** read [Content still needed](#content-still-needed). Unverified content is flagged on the site with dashed “To confirm” markers.

## Creative direction

| | |
|---|---|
| **Idea** | *Form that responds.* The identity is a variable serif (Fraunces) whose weight and softness react to the visitor — the same principle behind the case studies: systems that flex without breaking. |
| **Palette** | Paper `#f2efe8`, ink `#121110`, one signal colour — vermilion `#ff4a1c` (decorative) / `#c42e08` (text, AA). |
| **Type** | Fraunces Variable (display), Inter Tight (text), JetBrains Mono (metadata), Noto Serif Gujarati (bilingual work). All self-hosted, OFL-licensed. |
| **Grid** | 12 columns, numbered sections (§01–§10), editorial index rows, asymmetric feature chapters alternating light and ink. |
| **Motion** | GSAP + ScrollTrigger reveals, masked line reveals, clip-path image reveals, scrubbed parallax, Lenis smooth scrolling. All disabled under `prefers-reduced-motion`. |

## Site structure

| Route / section | Content |
|---|---|
| `/` Hero | Pointer-reactive variable-font name, statement, availability |
| §01 Approach | Introduction and four design principles |
| §02 Selected work | Editorial index with cursor-following previews (inline thumbnails on touch) |
| §03 Brand identity | Monsoon Market *(concept)* |
| §04 Social campaigns | Slow Scroll *(concept)* |
| §05 Advertising | Hold the Line *(concept)* |
| §06 Typography & editorial | Two Scripts, One Voice *(concept)* |
| §07 Motion & experiments | Variable Weather + live type playground |
| §08 Experience | Résumé roles, education, certification |
| §09 Capabilities | Skills and tools |
| §10 Contact | Email, profiles, validated contact form |
| `/work/:slug` | Full case study: overview, challenge, audience, strategy, research, process, execution, tools, deliverables, outcomes |

## Honesty policy

- Personal facts come only from the résumé and public GitHub profile (`src/data/profile.ts`).
- **Concept projects are labelled** in the index, on each section and with a notice on each case study. Clients are explicitly fictional. Their research sections describe an *approach*; no results are claimed.
- **Ledger** is real work (Care Physiotherapy) and states only what the résumé says.
- `outcomes` stays empty unless a result has been measured.
- Project artwork is original SVG generated in code (`src/visuals/ProjectArt.tsx`) — no stock images.

## Content still needed

Edit these, then set `SHOW_PLACEHOLDER_MARKERS = false` in `src/data/profile.ts`:

1. **Real design work.** Add real projects to `src/data/projects.ts` (`kind: 'real'`) and put image exports in `public/work/<slug>/`, then reference them in `images` (use WebP/AVIF, ~2000 px wide).
2. **Design tools** you actually use (`skills` in `profile.ts`) — Figma/Adobe/Canva are currently unconfirmed.
3. **Philosophy copy** (`principles`, intro statement) — draft text, rewrite in your own voice.
4. **LinkedIn URL** — résumé lists `in/hasti-dhameliya`; GitHub links `in/hasti-dhameliya-8468482b6`. Keep the correct one.
5. **Behance / Dribbble / Instagram** links if you have them.
6. **Ledger details** — tools, sanitised screenshots, any measured change.
7. **Contact endpoint** (optional) — see below.

## Development

```bash
npm ci
npm run dev        # http://localhost:5173
npm run lint       # oxlint (correctness + a11y)
npm run typecheck
npm run build      # outputs dist/ (+ 404.html SPA fallback)
npm run preview
```

Node 22+. Edit content in `src/data/*.ts`; components live in `src/components`, pages in `src/pages`.

## Deployment (GitHub Pages)

`.github/workflows/deploy.yml` builds and deploys on every push to `main` (or manually via *Actions → Deploy to GitHub Pages → Run workflow*).

One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
Live URL: `https://hcr27.github.io/Hasti_portfolio/`

The build sets `BASE_PATH=/<repo>/`. For Netlify, Cloudflare Pages or Vercel, build with no `BASE_PATH`; `public/_headers` supplies security headers on Netlify/Cloudflare.

### Contact form

Static-first: with no configuration, the form validates input and opens the visitor’s email app — no data touches a server.
To receive submissions directly, create a free [Formspree](https://formspree.io) form and add its URL as a **repository variable** (not a secret — it is public by design) named `VITE_CONTACT_ENDPOINT`. Only `https://formspree.io` endpoints are accepted.

## Security

- **No secrets in the frontend.** `VITE_*` variables are compiled into public JS; only the public form URL uses one. `.env*` is git-ignored.
- **CSP** with no `unsafe-inline`/`unsafe-eval`: `script-src 'self'`, `style-src 'self'`, `connect-src`/`form-action` limited to self + Formspree, `object-src 'none'`, `base-uri 'self'`. Verified: zero CSP violations in the browser console.
- **No third-party scripts, trackers, analytics or CDNs.** Fonts are self-hosted.
- **Input handling:** length limits, control/bidi-character stripping, strict email pattern (blocks header injection), honeypot + timing bot check, endpoint host allow-list, `credentials: 'omit'`. React escapes all rendered text; no `dangerouslySetInnerHTML`.
- External links use `rel="noopener noreferrer"`.
- `npm audit`: 0 vulnerabilities at time of build; CI re-runs it on every push.
- **Limitations:** GitHub Pages cannot send HTTP headers, so `frame-ancestors`, HSTS, `X-Frame-Options` and `Permissions-Policy` only apply on hosts that honour `public/_headers`. The email address is public by intent. Formspree (if enabled) is a third-party processor.

## Accessibility

Semantic landmarks and headings, skip link, visible focus styles, focus-trapped menu with Escape, focus management on route change, labelled form fields with announced errors, AA colour contrast, 44 px touch targets, keyboard-operable type playground, full `prefers-reduced-motion` support (no smooth scroll, no reveals, no pointer effects).

## Test results (Dec 2026)

- `lint`, `typecheck`, `build`: pass.
- axe-core (WCAG 2.1 AA + best practice): 0 violations on home, case studies and 404 at 1440 px and 390 px, and with reduced motion.
- Playwright interaction tests: skip link, menu open/trap/Escape/focus-return, section navigation, case-study routing, next-project, back button, deep links under `/Hasti_portfolio/`, form validation and header-injection rejection, zero console errors.
- Lighthouse (local preview): Desktop performance 99. Mobile (simulated 4× CPU) performance 85–89, LCP ≈ 1 s, CLS 0. Accessibility, Best Practices, SEO 100.

## Licences

Code & content: © Hasti Dhameliya. Fonts: SIL Open Font License (via Fontsource). Icons: Lucide (ISC). GSAP: standard no-charge licence. Lenis: MIT.
