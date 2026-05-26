# Comet LMS by Vexorant — Marketing Website

Static marketing site for **Comet LMS by Vexorant**, a white-label learning management system. Built with Next.js 14 (App Router) and exported as a fully static site for Vercel.

> Visual design inspired structurally by [wope.com](https://wope.com/) — adapted for an LMS audience with original copy, brand identity, and feature taxonomy.

---

## Stack

- **Next.js 14** (App Router) with `output: 'export'` for fully-static deployment
- **TypeScript** in strict mode
- **Tailwind CSS** with custom theme tokens (`bg #0A0118`, accent `#8B5CF6`, indigo `#6366F1`, cyan `#22D3EE`)
- **Framer Motion** for scroll-linked reveals, hover micro-interactions, and the FAQ accordion
- **Lucide React** for icons
- **Web3Forms** for the contact form (no backend needed — pure client POST)

---

## Local development

```bash
npm install
cp .env.example .env.local   # fill in NEXT_PUBLIC_WEB3FORMS_KEY
npm run dev                   # http://localhost:3000
```

The dev server hot-reloads. The contact form falls back to a "submitted" success state in dev when the Web3Forms key is missing — useful for UI testing without sending real emails.

---

## Project structure

```
.
├── app/
│   ├── layout.tsx              # root layout — fonts, metadata, navbar+footer
│   ├── page.tsx                # /  (home)
│   ├── globals.css             # Tailwind directives + design tokens
│   ├── about/
│   │   ├── page.tsx            # metadata wrapper (Server Component)
│   │   └── about-content.tsx   # hero, mission, values, why-comet (Client)
│   ├── contact/                # Web3Forms-powered form
│   ├── features/               # 12-card feature grid
│   └── pricing/                # Growth + Enterprise tiers + FAQ accordion
├── components/
│   ├── navbar.tsx              # sticky scroll-aware, mobile hamburger
│   ├── footer.tsx              # 4-column link grid + socials
│   ├── sections/               # home-page sections
│   │   ├── hero.tsx            # headline, dual CTA, hero image, grid floor
│   │   ├── feature-highlights.tsx   # 6 glass cards
│   │   ├── showcase.tsx        # animated dashboard mockup
│   │   ├── mini-features.tsx   # 6 secondary capability cards
│   │   └── final-cta.tsx       # closing strip with primary CTA
│   └── ui/
│       ├── button.tsx          # Button + ButtonLink (primary/ghost/subtle)
│       └── section-heading.tsx # eyebrow + gradient title pattern
├── public/assets/              # logo.png, logo-mark.png, hero.png
├── research/                   # wope.com scrape, content brief, screenshots
├── plan.md                     # implementation plan (executed via Kiro)
├── tailwind.config.ts
├── next.config.mjs
└── package.json
```

---

## Build & static export

```bash
npm run build
```

This produces an **`/out`** directory containing the fully static site (HTML/CSS/JS, no server runtime needed). Routes generated:

```
/            ← home
/about/
/contact/
/features/
/pricing/
/404.html
```

To preview the production build locally:

```bash
python3 -m http.server 4321 --directory out
# then open http://localhost:4321/
```

> Note: avoid SPA-mode static servers (e.g., `serve -s`) — they fall back unknown routes to `/index.html` which masks routing bugs. A standard static server is correct because Next.js generates `<route>/index.html` per page.

---

## Environment variables

Single env var, used only by the contact form:

| Variable | Purpose | Required |
|---|---|---|
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Web3Forms access key — get one free at [web3forms.com](https://web3forms.com/) | Production |

Without the key, the form still validates and shows the success state, but no email is sent (a dev-mode fallback). On Vercel, add it under **Project Settings → Environment Variables**.

---

## Deploying to Vercel

The site is configured as a static export — Vercel auto-detects Next.js, runs `npm run build`, and serves the resulting `/out` directory.

**One-time setup:**

1. Push this repository to GitHub / GitLab / Bitbucket.
2. In [vercel.com](https://vercel.com/), click **Add New → Project** and import the repo.
3. Vercel detects the Next.js framework automatically. Leave build settings at defaults:
   - Build command: `npm run build`
   - Output directory: `out` (Vercel auto-detects from `output: 'export'`)
   - Install command: `npm install`
4. Add the env var: **Settings → Environment Variables**
   - `NEXT_PUBLIC_WEB3FORMS_KEY` = `<your access key>`
   - Apply to **Production**, **Preview**, and **Development**.
5. Click **Deploy**.

Subsequent commits to the main branch deploy automatically. PRs get preview URLs.

**Custom domain:** under **Project → Settings → Domains**, add `cometlms.vexorant.com` (or wherever you point the brand) and follow the DNS instructions.

---

## Form integration details

The contact form posts directly to `https://api.web3forms.com/submit` from the client. Submission flow:

1. User fills name / email / company / plan / learner-count / message.
2. JavaScript intercepts the submit event and validates required fields.
3. A `FormData` payload is built including the `access_key`, a hidden `subject` line, and the optional message.
4. A honeypot `botcheck` field silently drops bot submissions.
5. On success → animated checkmark + "We've received your request" panel.
6. On error → inline alert with the API message and a fallback `mailto:hello@vexorant.com` link below the form.

Plan dropdown supports prefill via query parameter:
- `/contact/?plan=growth` → preselects "Growth"
- `/contact/?plan=enterprise` → preselects "Enterprise"

The Pricing page CTAs route here automatically.

---

## Design notes

- **Color palette** mirrors wope.com's deep purple-black base (`#0A0118`) but adds LMS-trust accents (indigo + cyan). Headlines use a `linear-gradient` text fill (`white → 60% white`) for the muted-ascent look; accent words use a 3-stop violet→indigo→cyan gradient with subtle animation.
- **Typography:** Inter (variable) for body and display. Wope.com uses the paid Rebond Grotesque — Inter is the closest free analog for the same energy.
- **Hero signature:** the wope.com horizon-grid + violet glow effect is reproduced via a perspective-rotated CSS background-grid plus a radial-gradient glow at the vanishing point.
- **Glass cards** use a layered linear-gradient + 1px border + backdrop-blur for the wope.com feature-card aesthetic; on hover the border picks up a subtle violet tint.
- **Animations** are scroll-linked via Framer Motion's `whileInView` (fires once per element) and run on a shared `[0.22, 1, 0.36, 1]` cubic-bezier easing for cohesion.

---

## Editing the site

| Change | File |
|---|---|
| Hero headline / CTAs | `components/sections/hero.tsx` |
| Home feature cards | `components/sections/feature-highlights.tsx` |
| Pricing tier features | `app/pricing/pricing-content.tsx` (constants at top) |
| FAQ Q&A | `app/pricing/pricing-content.tsx` (`FAQS` array) |
| Features grid | `app/features/features-content.tsx` |
| About copy / values | `app/about/about-content.tsx` |
| Contact form fields | `app/contact/contact-content.tsx` |
| Navbar / Footer links | `components/navbar.tsx` and `components/footer.tsx` |
| Theme colors | `tailwind.config.ts` |

The Pricing tier definitions are simple arrays of strings — adding/removing a feature requires no other changes.

---

## License

Proprietary. © 2026 Vexorant. Comet LMS is a product of Vexorant.
