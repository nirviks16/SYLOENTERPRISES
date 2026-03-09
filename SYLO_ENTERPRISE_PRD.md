# SYLO ENTERPRISE — Corporate Website PRD
**Version 1.0 | Founder & CEO: Nirvik Sharma**
**Products: Fruitful Habit Tracker · StudioSync**

---

## 1. Project Overview

SYLO ENTERPRISE is a software company founded by Nirvik Sharma, building consumer and B2B mobile/web products. This PRD defines requirements for the official corporate website — a dark, moody, professional marketing site that showcases the company, its two products, and its founder.

**Core Objectives:**
- Establish SYLO ENTERPRISE as a credible, premium software brand
- Drive app downloads and waitlist signups for both products
- Serve as a professional hub for press, investors, and potential partners
- Be fully responsive and performant on mobile devices

---

## 2. Tech Stack & Constraints

| Concern | Choice |
|---|---|
| Framework | Next.js 14 (App Router) — or plain HTML/CSS/JS if deploying as static |
| Styling | Tailwind CSS — custom dark theme tokens defined in tailwind.config |
| Animations | Framer Motion (React) or GSAP for scroll-triggered + parallax effects |
| Parallax | Custom scroll listener OR `react-scroll-parallax` library |
| Fonts | Google Fonts — Bebas Neue (display/hero), Cormorant Garamond (body/italic accents), Space Mono (labels/metadata) |
| Icons | Lucide React or custom SVGs — no heavy icon bundles |
| Deployment | Vercel (recommended) — static export supported |
| Analytics | Plausible or Vercel Analytics — privacy-first, no cookies |
| Images | Next/Image with WebP, or `<img>` with lazy loading |
| Mobile | Mobile-first responsive; all breakpoints must be tested |

---

## 3. Design System

### Color Palette (CSS Variables)

```css
--color-black:      #05060A;   /* page background */
--color-dark:       #0A0C12;   /* section backgrounds */
--color-surface:    #0F1118;   /* card backgrounds */
--color-border:     rgba(255,255,255,0.06); /* subtle dividers */
--color-gold:       #C9A84C;   /* primary accent, CTAs, highlights */
--color-gold-dim:   #8A6D2C;   /* secondary gold, borders */
--color-gold-glow:  rgba(201,168,76,0.15); /* glow effects */
--color-white:      #F0EDE8;   /* primary text (warm white) */
--color-muted:      #6B6E7A;   /* secondary text, labels */
--color-blue-deep:  #1E3A5F;   /* accent orbs, hover states */
```

### Typography

| Font | Usage |
|---|---|
| Bebas Neue | Hero titles, section headers, nav logo — large tracking, all-caps feel |
| Cormorant Garamond | Body text, subtitles, descriptions — elegant serif, light weight |
| Space Mono | Labels, metadata, button text, nav links — monospace, letter-spaced |

### Visual Effects

- **Grain/noise overlay** — SVG filter on `body::before`, opacity 0.03–0.05
- **Radial gradient mesh** — backgrounds on hero and key sections
- **Dot/line grid pattern** — masked to radial gradient, gold tint ~3% opacity
- **Blurred radial orbs** — `filter: blur(80px)` ambient lighting in backgrounds
- **Custom cursor** — 8px gold dot + 32px ghost ring, desktop only (`pointer: fine`)
- **Glassmorphism cards** — `backdrop-filter: blur(20px)`, semi-transparent gold borders

---

## 4. Pages & Sections

### 4.1 Navigation (Fixed)

| Element | Spec |
|---|---|
| Logo | `SYLO<gold>ENTERPRISE</gold>` — Bebas Neue, links to `#hero` |
| Links | Products · About · Founder · Contact |
| CTA Button | "Get in Touch" — gold outlined, fills solid on hover |
| Scroll behavior | After 50px scroll: dark glass background + `border-bottom` |
| Mobile | Hamburger → full-screen overlay nav, large Bebas Neue links, animated open/close |

---

### 4.2 Hero Section

Full-viewport height. Parallax depth layering (back to front):

| Layer | Content | Parallax Speed |
|---|---|---|
| 0 (deepest) | Radial gradient — dark blue-black | static |
| 1 | Animated dot/line grid | 0.2× scroll |
| 2 | Two large blurred orbs (blue-deep left, gold-glow right) | 0.4× scroll |
| 3 | Hero text content | 0.8× scroll |

**Hero Copy:**

| Element | Content |
|---|---|
| Eyebrow | `"BUILDING THE FUTURE OF SOFTWARE"` — Space Mono, gold, wide letter-spacing |
| Main Title | `"SYLO"` — Bebas Neue, `clamp(5rem, 14vw, 12rem)`, white |
| Title Line 2 | `"ENTERPRISE"` — same size, color: gold |
| Subtitle | `"Crafting products that matter, for people who demand more."` — Cormorant Garamond italic, muted |
| Primary CTA | `"Explore Products"` — gold fill button |
| Secondary CTA | `"Meet the Founder"` — ghost/outline button |
| Scroll indicator | Animated chevron or line at bottom of hero |

**Entrance animations** — staggered fade-up on load:
- Eyebrow: `animation-delay: 0.3s`
- Title: `0.5s`
- Subtitle: `0.7s`
- Buttons: `0.9s`

---

### 4.3 Products Section

Two product cards side-by-side on desktop, stacked on mobile. Glassmorphism cards with hover lift + gold border glow.

**Fruitful Habit Tracker:**

| Element | Content |
|---|---|
| Label | `"iOS APP"` — Space Mono, gold |
| Name | `"Fruitful"` — Bebas Neue, large |
| Tagline | `"Build habits. Build yourself."` |
| Description | `"A beautifully designed habit tracking app with glassmorphism UI, streak tracking, and smart reminders. Your daily rituals, elevated."` |
| Price | `"$3.99 / month"` |
| CTA | `"Download on App Store"` — links to App Store listing |
| Visual | App screenshot or phone mockup with gradient glow — parallax on scroll |

**StudioSync:**

| Element | Content |
|---|---|
| Label | `"COMING SOON"` — Space Mono, gold, pulsing badge |
| Name | `"StudioSync"` — Bebas Neue, large |
| Tagline | `"Your studio. Fully in sync."` |
| Description | `"A booking and business management platform built for independent beauty professionals. Say goodbye to Instagram DMs. Hello to seamless scheduling."` |
| CTA | `"Join the Waitlist"` — links to waitlist form |
| Visual | Abstract UI preview or mockup with coming-soon overlay |

---

### 4.4 About / Company Section

Split layout: left side has company manifesto text, right side has a large decorative element (grid pattern or abstract geometric visual).

| Element | Content |
|---|---|
| Section Title | `"BUILT WITH PURPOSE"` |
| Body | 2–3 paragraphs on SYLO ENTERPRISE's mission: building polished, user-first software that solves real problems |
| Stats Row | 3 stats: `"2 Products"` · `"iOS & Web"` · `"Built by Nirvik Sharma"` — large number + label |
| Animation | Stats count up on scroll into view (Intersection Observer) |

---

### 4.5 Founder Section

Editorial layout — large name, role, short bio, social links.

| Element | Content |
|---|---|
| Name | `"Nirvik Sharma"` — Bebas Neue, very large, overlapping a decorative background element |
| Role | `"Founder & CEO, SYLO ENTERPRISE"` — Space Mono, gold |
| Bio | 2–3 sentences: software engineer, app developer, educator. Building tools that matter. |
| Tags | PSM1 Certified · React Native · iOS · Full-Stack |
| Links | LinkedIn, GitHub — subtle icon links |
| Photo | Circular or rectangular photo with gold border — if unavailable, use abstract geometric placeholder |

---

### 4.6 Contact / CTA Section

| Element | Content |
|---|---|
| Headline | `"LET'S BUILD SOMETHING."` — Bebas Neue, oversized |
| Subtext | `"Have a question, partnership idea, or press inquiry? Reach out."` |
| Email CTA | Large mailto link styled as gold button or oversized text link |
| Form (optional) | Minimal: Name · Email · Message — Space Mono inputs, gold focus borders |
| Social links | GitHub · LinkedIn · Twitter/X — icon row |

---

### 4.7 Footer

| Zone | Content |
|---|---|
| Left | SYLO ENTERPRISE © 2025 — Nirvik Sharma |
| Center | Fruitful · StudioSync |
| Right | Privacy Policy · Terms of Service (placeholder links) |
| Style | Minimal, dark, Space Mono — thin gold `border-top` |

---

## 5. Animations & Interactions

### Scroll-Triggered
- Sections **fade-up** into view — Intersection Observer, `threshold: 0.15`
- Product cards **slide in** from left and right respectively
- Stats **count up** when scrolled into view
- Section titles: word-by-word or character reveal

### Parallax
- Hero background layers move at different scroll speeds (0.2×, 0.4×, 0.8×)
- Product mockup images: subtle vertical parallax on scroll (±30px range)
- Background orbs: slow parallax drift

### Hover States
- Product cards: `translateY(-8px)` + gold box-shadow glow
- Buttons: shimmer sweep via `::before` pseudo-element `translateX`
- Nav links: gold underline expands left-to-right
- Custom cursor ring scales up over interactive elements (`transform: scale(2)`)

### Page Load
- Staggered hero entrance (see Section 4.2)
- Nav fades in from top after `0.2s`
- No loading screen — keep first contentful paint fast

---

## 6. Mobile Requirements

- **Mobile-first CSS** — base styles target mobile, desktop overrides via `min-width`
- **Breakpoints:** `sm: 640px` · `md: 768px` · `lg: 1024px` · `xl: 1280px`
- Custom cursor **disabled** on touch devices (`@media (pointer: coarse)`)
- Parallax **reduced or disabled** on mobile; always respect `prefers-reduced-motion`
- Hero title scales with `clamp()` — minimum readable size on 320px screens
- Product cards **stack vertically** on mobile, full-width
- Hamburger menu replaces desktop nav at `< 768px`
- Touch targets minimum **44×44px**
- Zero horizontal overflow at any viewport width
- **Test viewports:** iPhone SE (375px) · iPhone 14 Pro (393px) · iPad (768px) · iPad Pro (1024px)

---

## 7. Performance & SEO

| Target | Requirement |
|---|---|
| Lighthouse | Performance > 90 · Accessibility > 95 · Best Practices > 95 · SEO > 95 |
| Images | WebP, lazy loading, explicit `width` and `height` attributes |
| Fonts | `display=swap`, `<link rel="preconnect">` in `<head>` |
| Animations | CSS `transform` and `opacity` only — no layout-triggering properties |
| Reduced Motion | All animations inside `@media (prefers-reduced-motion: no-preference)` |
| Meta tags | OG image, Twitter Card, `<meta description>`, keywords |
| Favicon | SVG favicon + `apple-touch-icon` |
| HTTPS | Enforced via Vercel or hosting provider |

---

## 8. Content & Copy Guidelines

- **Tone:** Confident, premium, minimal — avoid clichés like "disrupt" or "revolutionary"
- Product names always title-cased: **Fruitful**, **StudioSync**
- Company name: **SYLO ENTERPRISE** (all caps) or **Sylo Enterprise** (sentence case)
- Gold accent text used sparingly — product labels, key metrics, founder title, CTAs only
- Placeholder copy acceptable for sections pending final copy from founder
- App Store link for Fruitful: replace `#` placeholder with real URL before launch
- StudioSync waitlist: link to Tally.so, Typeform, or embedded minimal form

---

## 9. Recommended File Structure (Next.js)

```
sylo-enterprise/
  app/
    layout.tsx          ← Root layout (fonts, metadata, cursor)
    page.tsx            ← Home page (all sections assembled)
    globals.css         ← CSS variables, base styles, noise overlay
  components/
    Nav.tsx
    Hero.tsx
    Products.tsx
    About.tsx
    Founder.tsx
    Contact.tsx
    Footer.tsx
    ui/
      Button.tsx
      ProductCard.tsx
      AnimatedStat.tsx
      Cursor.tsx
      ParallaxWrapper.tsx
  public/
    images/             ← App screenshots, mockups, founder photo
  tailwind.config.ts    ← Custom theme tokens matching CSS variables
```

---

## 10. Deliverables Checklist

- [ ] Fully responsive single-page website (or multi-page with shared layout)
- [ ] All 7 sections implemented: Nav, Hero, Products, About, Founder, Contact, Footer
- [ ] Parallax effects on desktop, gracefully degraded on mobile
- [ ] Scroll-triggered animations on all major sections
- [ ] Custom cursor on desktop only
- [ ] Hamburger overlay mobile nav
- [ ] Fruitful App Store CTA (placeholder URL ok)
- [ ] StudioSync waitlist CTA wired
- [ ] SEO meta tags and OG image
- [ ] Lighthouse score > 90 across all metrics
- [ ] README with local setup instructions

---

*SYLO ENTERPRISE · PRD v1.0 · Prepared for Claude Code*
