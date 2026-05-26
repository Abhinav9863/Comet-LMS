# Wope.com Structural Reference (for Comet LMS rebuild)

## Page: https://wope.com/ (Homepage)
Captured: 2026-05-22

## Navbar (Top, Sticky)
- **Left:** Logo (image, links to /)
- **Center/Right:** Nav items
  - Resources (dropdown with chevron icon)
  - Pricing (link)
  - Download (link)
  - Contact Us (link)
- **Far right:** Two CTAs side-by-side
  - Log in (ghost button)
  - Sign up (filled button, primary)
- **Adapted for Comet LMS:**
  - Left: logo-mark.png + "Comet LMS" wordmark
  - Center: Home, Features, Pricing, About, Contact
  - Right: Single CTA "Talk to us" (links to /contact)
  - No login/signup since static marketing site only

## Section 1 — Hero
- **Layout:** Full-bleed dark, centered or split layout, large floating images/icons around the central headline
- **Composition:**
  - Background visual: large alt-tagged image element (floating product mock)
  - **H1:** "New Era of SEO Research" — short, 4-5 words, bold display
  - **Paragraph:** Single sentence, ~2 lines max, supportive of headline
  - **Primary CTA:** Single button "Unlimited trial for 14 days"
  - **Secondary affordance:** "Copy to Clipboard" element (looks like a code chip)
  - **Floating icons:** 6+ small images positioned absolutely around the hero (creates depth/parallax)
- **Adapted for Comet LMS:**
  - Eyebrow tagline (small caps line above H1)
  - Bold gradient H1 (4-7 words from content brief)
  - 2-line subheadline
  - Two CTAs: primary "Talk to us" + secondary "See features"
  - Hero.png as right-side floating asset with subtle Y-oscillation
  - Animated gradient mesh blob behind

## Section 2 — Feature Triptych
- **Heading:** "Meet New-Gen Research Experience" (H2, bicolor: regular + accent split across two spans)
- **Layout:** 3 cards in a row, each card vertically stacked:
  - Multiple small images at top (icons / micro-screenshots)
  - **H4 title:** "Detailed Backlink - Profile Analysis" / "Explore Shared SEO Keywords" / "Analyze Ranked Keywords"
  - Short paragraph
- **Adapted for Comet LMS:**
  - 3-card row showcasing top features (e.g., White-label branding, Course builder, Learner analytics) per content brief
  - Each card: glassmorphism background, accent gradient border on hover, icon cluster at top, title+description below

## Section 3 — Animation Showcase / Mid-Page Demo
*Wope uses inline embedded screenshots in feature cards — for Comet LMS we'll add a dedicated "see it in action" block (dashboard mockup with annotations) before the FAQ.*

## Section 4 — FAQ
- **Layout:**
  - Left column: small "FAQ" eyebrow, H2 "Frequently asked questions", supporting paragraph "Haven't found what you're looking for? Contact us."
  - Right column: stacked accordion items
    - Each item: question (H2-styled), chevron icon, expandable answer paragraph
- **Adapted for Comet LMS:**
  - Same 2-column layout
  - Place FAQ accordion ON the Pricing page (per plan)
  - 6 Q&A pairs from content brief

## Section 5 — Final CTA
- **Layout:** Centered, with a hero illustration above
  - Image at top (alt_text_18)
  - **H2:** "Outrank Everyone. Starting Now." (assertive, action-oriented)
  - Subtext paragraph
  - Email/domain input + "Try Demo" button (inline form)
  - Trust line: "No credit card required" + "14-days free trial"
- **Adapted for Comet LMS:**
  - Centered headline + subtext
  - Single primary CTA button "Talk to us"
  - Trust microcopy ("Hear back in 24 hours" / "No credit card needed for demo")

## Section 6 — Footer
- **Top band:**
  - Logo + tagline ("Experience the next generation of SEO analytics") + main CTA
- **Link columns:**
  - **Platform:** Pricing, Partnership, Affiliate, Download, Contact Us
  - **Legals:** Terms of Services, Privacy Policy
  - **Wope for:** Agencies, Startups
- **Right block:** Address card with grid icon + "Get in touch" + physical address
- **Bottom band:**
  - Copyright "©2026 Wope. All rights reserved."
  - Social icons (Instagram, YouTube, LinkedIn, Twitter)
- **Adapted for Comet LMS:**
  - Top: logo + tagline + "Talk to us" CTA
  - Columns: Product (Features, Pricing, Demo) | Company (About, Contact, Careers placeholder) | Legal (Terms, Privacy)
  - Right: small address/contact card placeholder
  - Bottom: "© 2026 Vexorant. Comet LMS is a product of Vexorant." + 4 social icons

## Visual / Motion Notes (computed from live page)
- **Body background:** `rgb(10, 1, 24)` — extremely dark deep-purple-black (#0A0118)
- **Body text:** white `#fff`
- **Body font:** Inter V (Inter variable) — system stack fallback
- **H1 font:** Rebond Grotesque (premium display) — 72px / weight 700 / `background-clip:text` gradient fill (color is transparent, gradient does the work)
- **Buttons:** pill radius 999px, ghost/transparent fill on dark bg with light border + subtle gradient on hover
- **Hero signature:** centered headline + horizon grid lines vanishing into a violet glow, with a floating dashboard mock perspective-tilted below
- **Adapted Comet LMS tokens:**
  - `--bg`: `#0A0118` (mirror Wope's deepest purple-black)
  - `--bg-elevated`: `#11062A` (cards / nav blur surface)
  - `--accent`: `#8B5CF6` (electric violet — primary)
  - `--accent-2`: `#6366F1` (indigo — secondary)
  - `--accent-glow`: `#22D3EE` (cyan — sparingly)
  - Display font: Inter (Geist also acceptable as the closest free analog to Rebond)
  - Body font: Inter
  - H1: 64-80px clamp, weight 700, gradient text fill (white → 60% white)
  - Button radius: pill (`rounded-full`)
- **Section spacing:** Generous vertical padding between sections (~120px+)
- **Animations observed:**
  - Hero floating icons (parallax / drift)
  - Feature cards: hover lift + glow
  - On-scroll fade/slide reveals (assumed)
  - Subtle text gradient on H1
- **Component shapes:** Rounded corners (≥16px), pill-shaped buttons, glass/frosted cards
- **Console errors observed during scrape:** 2 (likely tracking/font CDN — irrelevant to structural copy)

## Adaptations Map (Wope → Comet LMS)

| Wope Section | Comet LMS Equivalent | Page |
|---|---|---|
| Hero (SEO research) | Hero (white-label LMS launch) | / |
| Feature Triptych | Feature Highlights (3-6 cards) | / |
| (implied animation block) | Animation Showcase / Dashboard preview | / |
| FAQ | FAQ accordion | /pricing |
| Final CTA "Outrank" | Final CTA strip | / |
| Footer | Footer | global |
| Pricing page (separate) | Pricing page (Growth + Enterprise) | /pricing |
| (none) | Features detailed grid | /features |
| (none) | About page | /about |
| Contact Us | Contact + Web3Forms | /contact |

## Section Order on Comet LMS Home (final)
1. Navbar (sticky, scroll-aware)
2. Hero (eyebrow, H1, sub, dual CTA, hero.png)
3. Logo strip / social proof ("Trusted by teams scaling learning at...")
4. Feature Highlights (3-card row)
5. Animation Showcase / Dashboard preview
6. Comparison or detailed feature grid (mini, 6 items)
7. Final CTA strip
8. Footer
