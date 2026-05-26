# Implementation Plan — Comet LMS by Vexorant Marketing Site

## Problem Statement
Build a static marketing website for **Comet LMS by Vexorant** that mirrors the visual style, motion design, and section composition of wope.com, while presenting an LMS-focused value proposition (white-label LMS platform with feature-rich customization). The site must be deployable to Vercel as a fully static Next.js export, with a working contact/query form via Web3Forms.

## Important Constraints
- All written copy and content must be **original**. Do **not** copy text verbatim from wope.com. Use wope.com only as a structural/visual reference. Adapt all messaging to an LMS audience.
- The site is fully **static** (Next.js `output: 'export'`). No serverless functions. Web3Forms is called directly from the client.
- The user has provided 3 assets in the workspace root: `logo.png`, `imagewithoutbg.png`, `1stimage.png`. These are migrated into `/public/assets/` early in execution.

## Requirements (locked)

| # | Decision |
|---|---|
| Stack | Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion |
| Output | Static export (`output: 'export'`) — fully static, Vercel-hosted |
| Pages | Home, Features, Pricing, About, Contact |
| Pricing tiers | 2 tiers — **Growth** (all standard features) and **Enterprise** (major add-ons out of the box). Contact-driven, no public prices |
| Form backend | Web3Forms (no serverless needed, pure static-friendly) |
| Branding | LMS-friendly trustworthy palette **with** wope.com's dark/animated aesthetic; user-supplied logo |
| Brand voice | "Comet LMS by Vexorant" — white-label LMS for businesses to launch their own branded learning platform |
| Assets provided | `logo.png`, `imagewithoutbg.png`, `1stimage.png` in workspace root |
| Deployment | Vercel |

## Sub-Agent Architecture

```mermaid
flowchart TD
    A[Plan Agent — done] --> B[Scraper Sub-Agent<br/>Playwright MCP → wope.com]
    A --> C[Research Sub-Agent<br/>LMS market + content writer]
    B --> D[Build Sub-Agent<br/>Next.js implementation]
    C --> D
    D --> E[Verification Sub-Agent<br/>Playwright MCP visual + functional QA]
    E --> F[Vercel deploy prep]
```

## High-Level Design

**Visual direction:** Dark base (`#0A0B14` / deep navy) with LMS-trust accents — indigo `#6366F1`, electric violet `#8B5CF6`, soft cyan glow `#22D3EE` for highlights. Bold sans-serif display font (Inter or Geist) + a monospaced accent font for technical labels. Heavy use of Framer Motion scroll-linked animations, gradient mesh backgrounds, and hover micro-interactions matching wope.com's energy.

**Site map:**
```
/                  Home (hero w/ 1stimage, value props, feature highlights, social proof, CTA)
/features          Detailed feature grid (white-label, course builder, analytics, certifications, integrations, gamification)
/pricing           Growth vs Enterprise — feature checklists + "Talk to us" CTA → contact form
/about             Vexorant story, mission, why Comet LMS
/contact           Web3Forms-powered query form
```

**Asset reorganization:**
```
/public/assets/
  ├─ logo.png            (was logo.png — with bg)
  ├─ logo-mark.png       (was imagewithoutbg.png — transparent)
  └─ hero.png            (was 1stimage.png — homepage hero replica)
```

---

## Task Breakdown

**Task 1: Save plan.md and run discovery sub-agents (parallel)**
- Write plan as `plan.md` at repo root.
- Scraper Sub-Agent (Playwright MCP) → wope.com structural notes, screenshots, color/typography tokens → `/research/wope-scrape.md`.
- Content Research Sub-Agent → original LMS content brief (headlines, feature descriptions, pricing copy, about-page narrative) → `/research/content-brief.md`.

**Task 2: Project scaffolding + asset migration**
- Initialize Next.js 14 (App Router, TypeScript, Tailwind).
- Add Framer Motion, configure `next.config.mjs` with `output: 'export'` and `images: { unoptimized: true }`.
- Move `logo.png` → `public/assets/logo.png`, `imagewithoutbg.png` → `public/assets/logo-mark.png`, `1stimage.png` → `public/assets/hero.png`.
- Define theme tokens in `tailwind.config.ts`. Set up `app/layout.tsx` with global font, dark background, metadata.

**Task 3: Shared shell — Navbar + Footer**
- Sticky `<Navbar />` with logo mark, brand text "Comet LMS by Vexorant", nav links, CTA.
- `<Footer />` with brand block, link columns, social placeholders, copyright.
- Scroll-aware navbar (transparent at top, solid+blurred on scroll).

**Task 4: Home — Hero section**
- Eyebrow tagline, gradient headline, subheadline, primary + secondary CTAs.
- `hero.png` as right-side visual with floating animation.
- Animated gradient mesh background.

**Task 5: Home — feature highlights, social proof, animation showcase, CTA strip**
- Feature highlight cards (3–6 items), trust strip (placeholder logos), interactive showcase (LMS dashboard mockup), final CTA strip.
- IntersectionObserver-driven Framer Motion reveals.

**Task 6: Features page**
- Detailed feature grid (8–12 features) — white-labeling, course builder, SCORM/xAPI, analytics, certifications, gamification, integrations, mobile, multi-tenant, branded domains, RBAC, content library.
- Each card: icon + title + description.

**Task 7: Pricing page (Growth + Enterprise)**
- Two cards: Growth (all standard features) + Enterprise ("Everything in Growth, plus:" custom integrations, dedicated infra, SLA, priority support).
- Both CTAs route to `/contact?plan=...`. FAQ accordion below.

**Task 8: About page**
- Vexorant company narrative, mission, why Comet LMS exists.
- Values/principles cards (3–4).

**Task 9: Contact page + Web3Forms integration**
- Form: Name, Work email, Company, Plan interest (prefilled from `?plan=`), Estimated learners, Message.
- POST to Web3Forms API with `NEXT_PUBLIC_WEB3FORMS_KEY`. Success/error states, validation, honeypot.

**Task 10: Responsive polish + cross-page animation pass**
- Mobile breakpoints audit (375px → 1920px).
- Page-transition fade. Lazy-load images. Lighthouse perf audit.

**Task 11: Verification sub-agent — Playwright MCP visual + functional QA**
- Navigate every page, screenshots at desktop + mobile, link verification, form validation, console error check.
- `/research/qa-report.md` with pass/fail checklist.

**Task 12: Vercel deployment prep**
- `README.md` with setup, env vars, build, Vercel deploy instructions.
- Verify `npm run build` produces clean `/out`.

---

## Sub-agent invocation summary

| Sub-agent | When | Tools |
|---|---|---|
| Scraper | Task 1 | Playwright MCP (navigate, snapshot, screenshot) |
| Content Research | Task 1 | Web search + write |
| Build | Tasks 2–10 | File edits, shell |
| Verification | Task 11 | Playwright MCP + read |

---

## Post-Build Revisions (user feedback during QA)

1. **AI Assist is Enterprise-only.** Removed from Growth tier feature checklist, removed from home `mini-features` grid (replaced with Role-Based Access Control), and moved into Enterprise add-ons on the pricing page. On the Features page it's marked as an Enterprise add-on.
2. **Removed "Trusted by training teams scaling learning across 30+ countries" social proof strip.** Not yet legitimate content (no real customers to cite). The `<LogoStrip />` section was removed from the home page.
3. **Removed the "Origin" story section on the About page.** The 4-paragraph founder narrative was speculative/invented; About now leads directly with mission and values.
