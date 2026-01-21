# MintDemo Landing Page Redesign Document

**Version:** 1.0
**Date:** January 2026
**Status:** Design Specification
**Target:** Claude Code + Development Team

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Research Findings & Rationale](#2-research-findings--rationale)
3. [Brand Identity & Color System](#3-brand-identity--color-system)
4. [Typography & Visual Language](#4-typography--visual-language)
5. [Page Structure & Sections](#5-page-structure--sections)
6. [Animation & Interaction Design](#6-animation--interaction-design)
7. [Viral & Shareable Elements](#7-viral--shareable-elements)
8. [Technical Implementation](#8-technical-implementation)
9. [Mobile Responsiveness](#9-mobile-responsiveness)
10. [Implementation Checklist](#10-implementation-checklist)

---

## 1. Executive Summary

### 1.1 Vision Statement

MintDemo's landing page will be **fresh, playful, and undeniably professional** — a digital experience that feels like a breath of fresh air in a sea of sterile SaaS websites. It will be instantly recognizable, screenshot-worthy, and designed to go viral on short-form content platforms.

### 1.2 Core Design Principles

| Principle | Description | Confidence |
|-----------|-------------|------------|
| **Fresh over Sterile** | Organic shapes, soft gradients, and micro-animations that feel alive | 9/10 |
| **Playful yet Professional** | Personality without sacrificing credibility | 9/10 |
| **Demo-First Design** | Show, don't tell — interactive preview as hero element | 10/10 |
| **Viral by Design** | Every section is screenshot-worthy for social media | 8/10 |
| **Accessible Premium** | High-end aesthetic that doesn't alienate young entrepreneurs | 9/10 |

### 1.3 Target Audience Alignment

| Audience | Design Response |
|----------|-----------------|
| Young Entrepreneurs & Solopreneurs | Approachable pricing display, playful tone, no corporate jargon |
| AI Agencies | Professional feature showcase, white-label emphasis |
| Web Dev Agencies | Technical credibility, integration simplicity highlight |
| Early Adopters | Exclusive waitlist with gamification elements |

---

## 2. Research Findings & Rationale

### 2.1 Why This Approach Will Work

#### Modern SaaS Design Trends (2025-2026)

Based on comprehensive research from [SaaSFrame](https://www.saasframe.io/blog/10-saas-landing-page-trends-for-2026-with-real-examples), [Envizn Labs](https://enviznlabs.com/blogs/7-emerging-web-design-trends-for-saas-in-2026-ai-layouts-glow-effects-and-beyond), and [involve.me](https://www.involve.me/blog/landing-page-design-trends):

| Trend | MintDemo Application | Confidence |
|-------|---------------------|------------|
| **Soft-Glow Gradients** | Mint-to-teal gradient meshes as ambient lighting | 9/10 |
| **Micro-Animations** | Subtle hover effects, scroll-triggered reveals | 9/10 |
| **Interactive Demos** | Live widget preview in hero section | 10/10 |
| **Bold Typography** | Expressive headlines with personality | 9/10 |
| **Single CTA Focus** | One primary action per section | 10/10 |

**Research Insight:** "Gradients in 2026 aren't the harsh neon blends of past cycles. They're smoky, ambient, and layered, used as lighting, not decoration." — [Really Good Designs](https://reallygooddesigns.com/graphic-design-trends-2026/)

#### Color Psychology for Mint Green

From [Figma Colors](https://www.figma.com/colors/mint-green/) and [ColibriWP](https://colibriwp.com/blog/mint-color-palette-websites/):

- **Mint green promotes feelings of renewal, tranquility, growth, and inspiration**
- **Perceived as soothing across cultures**, related to freshness and prosperity
- **Perfect for SaaS CTAs** — stands out without being aggressive
- **Ideal for productivity/tech interfaces** due to its calming nature

**Confidence: 10/10** — This aligns perfectly with MintDemo's brand promise of simplifying AI agent creation.

#### Viral Design Elements

From [Planable](https://www.planable.io/blog/social-media-design/) and [TeamTown](https://www.teamtown.co/blog/16-trends-in-social-media-graphics-design):

| Element | Viral Potential | Implementation |
|---------|-----------------|----------------|
| Bold color contrasts | High shareability on dark feeds | Mint on dark sections |
| Animated typography | Stops the scroll | Hero headline animation |
| Interactive elements | Encourages engagement | Live chat demo |
| Unexpected packaging | "Chaos packaging" principle | Unconventional section layouts |

### 2.2 Competitive Differentiation

**Analyzed Competitors:**
- Stammer.ai — Dark, developer-focused
- Botsify — Corporate, cluttered
- BotPenguin — Playful but generic
- Thinkstack — Clean but forgettable

**MintDemo Differentiation:**
1. **Only platform with live website preview** in the demo flow
2. **End-to-end billing integration** shown transparently
3. **Founder credibility** (telecom/contact center background) front and center
4. **Waitlist gamification** for early adopter engagement

**Confidence: 9/10**

---

## 3. Brand Identity & Color System

### 3.1 Primary Color Palette

```css
/* ═══════════════════════════════════════════════════════════════
   MINTDEMO COLOR SYSTEM
   Fresh, Playful, Professional
   ═══════════════════════════════════════════════════════════════ */

/* Primary Mint Spectrum */
--mint-50: #f0fdf9;      /* Lightest - backgrounds */
--mint-100: #ccfbef;     /* Light - hover states */
--mint-200: #99f6e0;     /* Soft - accents */
--mint-300: #5eead4;     /* Medium - buttons secondary */
--mint-400: #2dd4bf;     /* Vibrant - primary buttons */
--mint-500: #14b8a6;     /* Core brand color */
--mint-600: #0d9488;     /* Darker - active states */
--mint-700: #0f766e;     /* Deep - text on light */
--mint-800: #115e59;     /* Very dark - headings */
--mint-900: #134e4a;     /* Darkest - dark mode text */

/* Supporting Neutrals */
--slate-50: #f8fafc;     /* Page background */
--slate-100: #f1f5f9;    /* Card backgrounds */
--slate-200: #e2e8f0;    /* Borders */
--slate-300: #cbd5e1;    /* Disabled states */
--slate-400: #94a3b8;    /* Placeholder text */
--slate-500: #64748b;    /* Secondary text */
--slate-600: #475569;    /* Body text */
--slate-700: #334155;    /* Headings */
--slate-800: #1e293b;    /* Dark backgrounds */
--slate-900: #0f172a;    /* Darkest - hero sections */

/* Accent Colors (Sparingly Used) */
--coral-400: #fb7185;    /* Error states, urgency */
--amber-400: #fbbf24;    /* Warnings, highlights */
--violet-400: #a78bfa;   /* Premium/special features */

/* Gradient Definitions */
--gradient-hero: linear-gradient(135deg, var(--mint-400) 0%, var(--mint-200) 50%, var(--mint-100) 100%);
--gradient-glow: radial-gradient(ellipse at center, var(--mint-300) 0%, transparent 70%);
--gradient-mesh: /* See Section 3.3 */
```

**Confidence: 9/10** — Based on color psychology research and modern SaaS trends.

### 3.2 Gradient Mesh System

**Why Gradient Mesh?** Research from [Enveos](https://enveos.com/top-creative-color-gradient-trends-for-2025-a-bold-shift-in-design/) shows that "multicolor gradients and gradient meshes add more dimension and customization than a typical linear gradient."

```css
/* Hero Section Mesh Gradient */
.hero-mesh {
  background:
    radial-gradient(at 20% 30%, var(--mint-200) 0%, transparent 50%),
    radial-gradient(at 80% 70%, var(--mint-300) 0%, transparent 40%),
    radial-gradient(at 50% 90%, var(--mint-100) 0%, transparent 60%),
    linear-gradient(180deg, var(--slate-50) 0%, var(--mint-50) 100%);
}

/* Floating Glow Orbs (Ambient) */
.glow-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.4;
  animation: float 20s ease-in-out infinite;
}

.glow-orb-1 {
  width: 400px;
  height: 400px;
  background: var(--mint-300);
  top: 10%;
  left: 10%;
}

.glow-orb-2 {
  width: 300px;
  height: 300px;
  background: var(--mint-200);
  bottom: 20%;
  right: 15%;
  animation-delay: -10s;
}
```

**Confidence: 9/10**

### 3.3 Dark Mode Consideration

For future implementation, the dark mode will invert the relationship:

```css
/* Dark Mode Variables */
.dark {
  --background: var(--slate-900);
  --foreground: var(--slate-50);
  --mint-glow: var(--mint-400);
  --card-bg: var(--slate-800);

  /* Glow effects become more prominent in dark mode */
  --glow-intensity: 0.6;
}
```

**Note:** MVP launches with light mode only. Dark mode is a Phase 2 feature.

**Confidence: 8/10**

---

## 4. Typography & Visual Language

### 4.1 Font System

| Use Case | Font | Weight | Rationale |
|----------|------|--------|-----------|
| **Headlines** | DM Sans | 700 (Bold) | Geometric, friendly, modern |
| **Subheadlines** | DM Sans | 500 (Medium) | Maintains hierarchy |
| **Body Text** | Inter | 400 (Regular) | Highly readable, professional |
| **Code/Technical** | JetBrains Mono | 400 | Developer credibility |
| **Accent/Playful** | DM Sans | 600 (SemiBold) + Italic | Personality moments |

**Why DM Sans for Headlines?**
- Geometric sans-serif with friendly curves
- Works well at large sizes
- Modern without being trendy/dated quickly
- Already in the template — no additional font loading

**Confidence: 9/10**

### 4.2 Type Scale

```css
/* Responsive Type Scale */
--text-xs: clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem);
--text-sm: clamp(0.875rem, 0.8rem + 0.375vw, 1rem);
--text-base: clamp(1rem, 0.9rem + 0.5vw, 1.125rem);
--text-lg: clamp(1.125rem, 1rem + 0.625vw, 1.25rem);
--text-xl: clamp(1.25rem, 1.1rem + 0.75vw, 1.5rem);
--text-2xl: clamp(1.5rem, 1.25rem + 1.25vw, 2rem);
--text-3xl: clamp(1.875rem, 1.5rem + 1.875vw, 2.5rem);
--text-4xl: clamp(2.25rem, 1.75rem + 2.5vw, 3.5rem);
--text-5xl: clamp(3rem, 2rem + 5vw, 5rem);

/* Hero Headline - Extra Large */
--text-hero: clamp(2.5rem, 2rem + 4vw, 4.5rem);
```

### 4.3 Voice & Tone in Copy

| Element | Tone | Example |
|---------|------|---------|
| **Headlines** | Bold, Direct, Benefit-Focused | "Create AI Agents That Actually Sell" |
| **Subheadlines** | Clarifying, Supportive | "From URL to live demo in 60 seconds" |
| **Body Copy** | Conversational, Clear | "No coding. No AI expertise. Just paste a URL." |
| **CTAs** | Action-Oriented, Exciting | "Start Creating" / "Get Early Access" |
| **Microcopy** | Friendly, Reassuring | "Free during beta. No credit card needed." |

**Confidence: 9/10**

---

## 5. Page Structure & Sections

### 5.1 Section Overview

```
┌─────────────────────────────────────────────────────────────────┐
│ 1. NAVBAR (Sticky, Minimal)                                     │
├─────────────────────────────────────────────────────────────────┤
│ 2. HERO SECTION                                                 │
│    - Headline + Subheadline                                     │
│    - Interactive Demo Preview (Screenshot + Widget)             │
│    - Primary CTA: "Get Early Access"                            │
│    - Social Proof: "X people on waitlist"                       │
├─────────────────────────────────────────────────────────────────┤
│ 3. LOGO CLOUD (Animated Marquee)                                │
│    "Trusted by forward-thinking agencies"                       │
├─────────────────────────────────────────────────────────────────┤
│ 4. HOW IT WORKS (3-Step Visual Flow)                            │
│    Step 1: Paste URL → Step 2: Customize → Step 3: Sell         │
├─────────────────────────────────────────────────────────────────┤
│ 5. LIVE DEMO SECTION (Interactive)                              │
│    - Embedded widget preview                                    │
│    - Website screenshot background                              │
│    - "Try it yourself" CTA                                      │
├─────────────────────────────────────────────────────────────────┤
│ 6. FEATURES SHOWCASE                                            │
│    - Bento Grid Layout                                          │
│    - Animated on scroll                                         │
├─────────────────────────────────────────────────────────────────┤
│ 7. SOCIAL PROOF / TESTIMONIALS                                  │
│    - Video testimonials (if available)                          │
│    - Quote cards carousel                                       │
├─────────────────────────────────────────────────────────────────┤
│ 8. PRICING PREVIEW                                              │
│    - Transparent pricing display                                │
│    - "Starting at..." with breakdown                            │
│    - Setup + Monthly + Overage explained                        │
├─────────────────────────────────────────────────────────────────┤
│ 9. FOUNDER CREDIBILITY                                          │
│    - Background in telecom/contact centers                      │
│    - "Built by someone who knows conversations"                 │
├─────────────────────────────────────────────────────────────────┤
│ 10. WAITLIST CTA (Full-Width)                                   │
│     - Final conversion push                                     │
│     - Gamification: "You'll be #X on the list"                  │
│     - Referral incentive mention                                │
├─────────────────────────────────────────────────────────────────┤
│ 11. FAQ (Accordion)                                             │
├─────────────────────────────────────────────────────────────────┤
│ 12. FOOTER                                                      │
│     - Links, Legal, Social                                      │
└─────────────────────────────────────────────────────────────────┘
```

**Confidence: 9/10**

### 5.2 Section Details

---

#### SECTION 1: Navbar

**Design:**
- Sticky on scroll with blur backdrop (`backdrop-filter: blur(12px)`)
- Logo left, CTA right
- Minimal links: Features | Pricing | FAQ | [Get Early Access]
- Mobile: Hamburger menu with slide-in drawer

**Uniqueness Factor:**
- Navbar background transitions from transparent → frosted glass on scroll
- Logo has subtle hover animation (mint glow pulse)

```jsx
// Navbar behavior
const navbarClasses = cn(
  "fixed top-0 w-full z-50 transition-all duration-300",
  isScrolled
    ? "bg-white/80 backdrop-blur-xl shadow-sm border-b border-mint-100"
    : "bg-transparent"
);
```

**Confidence: 9/10**

---

#### SECTION 2: Hero Section

**This is the make-or-break section for viral potential.**

**Layout:**
```
┌─────────────────────────────────────────────────────────────────┐
│                     [Ambient Glow Orbs]                         │
│                                                                 │
│        Create AI Agents                                         │
│        That Actually Sell                                       │
│                                                                 │
│        From URL to live demo in 60 seconds.                     │
│        No coding. No AI expertise. Just results.                │
│                                                                 │
│        [Get Early Access] ← Primary CTA                         │
│                                                                 │
│        "Join 847 agencies on the waitlist"                      │
│                                                                 │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │  ┌───────────────────────────────────────────────────┐  │   │
│   │  │                                                   │  │   │
│   │  │         [Website Screenshot]                      │  │   │
│   │  │              with                                 │  │   │
│   │  │         [Floating Chat Widget]                    │  │   │
│   │  │                                                   │  │   │
│   │  └───────────────────────────────────────────────────┘  │   │
│   │  Browser Chrome Mockup                                  │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Headline Animation:**
- Text reveals word-by-word with a slight upward motion
- Key words ("AI Agents", "Sell") have mint gradient text treatment

**Interactive Demo Preview:**
- Browser mockup with realistic chrome
- Screenshot of a sample website (or rotating examples)
- Chat widget floats in bottom-right, with subtle "breathing" animation
- Widget shows typing indicator → sample response

**Why This Works (Viral Potential):**
1. **Visual hook** — Animated demo catches attention in first 2 seconds
2. **Clarity** — Instantly understand what the product does
3. **Social proof** — Live waitlist counter creates FOMO
4. **Screenshot-worthy** — The gradient + demo composition looks great in screenshots

**Confidence: 10/10** — This directly follows best practices from [MagicUI](https://magicui.design/blog/saas-landing-page-best-practices) and [Unbounce](https://unbounce.com/conversion-rate-optimization/the-state-of-saas-landing-pages/).

---

#### SECTION 3: Logo Cloud

**Design:**
- Infinite horizontal scroll marquee
- Grayscale logos that colorize on hover
- Speed: Slow, subtle movement
- Caption: "Trusted by forward-thinking agencies"

**Logos to Include:**
- Mix of real client logos (if available) + aspirational tech logos
- For MVP/beta: Can use placeholder "Featured in" style or "Compatible with" logos (Stripe, OpenAI, etc.)

**Animation:**
```css
@keyframes marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

.marquee-track {
  animation: marquee 30s linear infinite;
}

.marquee-track:hover {
  animation-play-state: paused;
}
```

**Confidence: 8/10** — Standard pattern, but effective for credibility.

---

#### SECTION 4: How It Works

**Design Philosophy:**
Instead of a boring 3-column grid, use a **visual flow** that guides the eye:

```
     ┌──────────┐          ┌──────────┐          ┌──────────┐
     │    1     │  ──────► │    2     │  ──────► │    3     │
     │ Paste URL│          │ Customize│          │   Sell   │
     │   🔗     │          │    🎨    │          │    💰    │
     │          │          │          │          │          │
     │ "Drop any│          │ "Brand it│          │ "Preview │
     │  URL and │          │  your way│          │ on their │
     │ watch the│          │  in      │          │ site and │
     │  magic"  │          │  seconds"│          │  close"  │
     └──────────┘          └──────────┘          └──────────┘
           │                     │                     │
           ▼                     ▼                     ▼
     [Animated           [Color picker         [Payment flow
      scraping            + prompt              preview with
      visual]             editor]               Stripe]
```

**Visual Elements:**
- Each step has an animated illustration (Lottie or CSS)
- Steps connected by animated dashed lines
- Numbers have mint gradient background
- On scroll: Steps reveal sequentially with stagger

**Step Details:**

| Step | Headline | Subtext | Visual |
|------|----------|---------|--------|
| 1 | **Paste Any URL** | "Our AI scrapes the entire site, extracts the knowledge, and builds your agent's brain." | Animated URL bar → Website wireframe morphing |
| 2 | **Customize in Seconds** | "Choose colors, write the perfect prompt, set the personality. No code required." | Widget builder interface mockup |
| 3 | **Preview & Sell** | "See it live on their actual website. Show the demo, close the deal." | Website with widget + payment modal |

**Confidence: 9/10**

---

#### SECTION 5: Live Demo Section

**This is the "wow" moment.**

**Concept:**
A full-width section where visitors can interact with an actual MintDemo widget:

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│              Try It Yourself                                    │
│                                                                 │
│         "This is a real MintDemo agent trained on               │
│          our own website. Go ahead, ask it anything."           │
│                                                                 │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │                                                         │   │
│   │                  [MintDemo Website                      │   │
│   │                   Screenshot/Blur]                      │   │
│   │                                                         │   │
│   │                                         ┌─────────────┐ │   │
│   │                                         │ Chat Widget │ │   │
│   │                                         │ (Functional)│ │   │
│   │                                         │             │ │   │
│   │                                         │ "Hi! I'm    │ │   │
│   │                                         │  MintBot.   │ │   │
│   │                                         │  Ask me     │ │   │
│   │                                         │  anything   │ │   │
│   │                                         │  about      │ │   │
│   │                                         │  MintDemo!" │ │   │
│   │                                         └─────────────┘ │   │
│   │                                                         │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│              [Create Your Own Agent] ← CTA                      │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Technical Notes:**
- Widget is a real, functional MintDemo instance
- Trained on MintDemo's own landing page/docs
- Can answer questions about pricing, features, etc.
- Session is anonymized for analytics

**Why This is Unique:**
Most chatbot landing pages show static screenshots or videos. MintDemo lets you **experience the product immediately**. This follows [Unbounce's insight](https://unbounce.com/conversion-rate-optimization/the-state-of-saas-landing-pages/) that "users want to see how it works before signing up."

**Confidence: 10/10** — Highest-impact differentiation.

---

#### SECTION 6: Features Showcase

**Design: Bento Grid**

Instead of a traditional feature list, use the modern "Bento Box" layout popularized by Apple:

```
┌──────────────────────────────────────────────────────────────────┐
│                                                                  │
│  ┌────────────────────────┐  ┌───────────────────────────────┐  │
│  │                        │  │                               │  │
│  │   URL → Agent          │  │   White-Label Everything      │  │
│  │   in 60 Seconds        │  │                               │  │
│  │                        │  │   Your brand. Your pricing.   │  │
│  │   [Animated timer]     │  │   Your client portal.         │  │
│  │                        │  │                               │  │
│  │   Paste a URL, get a   │  │   [Brand customization        │  │
│  │   fully trained agent  │  │    preview mockup]            │  │
│  │   with knowledge base. │  │                               │  │
│  │                        │  │                               │  │
│  └────────────────────────┘  └───────────────────────────────┘  │
│                                                                  │
│  ┌────────────┐  ┌────────────┐  ┌────────────────────────────┐ │
│  │            │  │            │  │                            │ │
│  │  Preview   │  │  Instant   │  │    Stripe-Powered          │ │
│  │  on Real   │  │  Demo      │  │    Billing                 │ │
│  │  Websites  │  │  Links     │  │                            │ │
│  │            │  │            │  │    Setup fees, monthly,    │ │
│  │  [Browser  │  │  [Link     │  │    and overage - all       │ │
│  │   mockup]  │  │   icon]    │  │    handled automatically.  │ │
│  │            │  │            │  │                            │ │
│  └────────────┘  └────────────┘  └────────────────────────────┘ │
│                                                                  │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                                                           │  │
│  │   Powered by the Best AI Models                           │  │
│  │                                                           │  │
│  │   [OpenAI logo] [Anthropic logo] [GPT-4o] [Claude]        │  │
│  │                                                           │  │
│  │   Choose the right model for each use case.               │  │
│  │                                                           │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

**Animation:**
- Cards reveal on scroll with staggered fade-up
- Hover: Subtle lift + shadow increase
- Featured cards have animated elements (timer counting, links appearing, etc.)

**Confidence: 9/10**

---

#### SECTION 7: Social Proof / Testimonials

**Design Options:**

**Option A: Quote Cards Carousel (MVP)**
```
┌──────────────────────────────────────────────────────────────────┐
│                                                                  │
│          What Agencies Are Saying                                │
│                                                                  │
│  ← ┌────────────────────────────────────────────────────────┐ → │
│    │                                                        │    │
│    │  "MintDemo changed how we sell AI to clients.          │    │
│    │   What used to take us days now takes 60 seconds."     │    │
│    │                                                        │    │
│    │  [Avatar] Sarah M.                                     │    │
│    │          Founder, Digital Spark Agency                 │    │
│    │          ⭐⭐⭐⭐⭐                                       │    │
│    │                                                        │    │
│    └────────────────────────────────────────────────────────┘    │
│                                                                  │
│                    ● ○ ○ ○ ○                                     │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

**Option B: Video Testimonials (Post-MVP)**
- 30-60 second clips from beta users
- More authentic, higher trust signal
- Perfect for social media repurposing

**For MVP:** Use Option A with placeholder/founder quotes. Replace with real testimonials as beta users provide them.

**Confidence: 8/10**

---

#### SECTION 8: Pricing Preview

**Design Philosophy:**
Be radically transparent. Show the business model clearly.

```
┌──────────────────────────────────────────────────────────────────┐
│                                                                  │
│          Simple, Transparent Pricing                             │
│                                                                  │
│          "You set your own prices. We just take a small cut."   │
│                                                                  │
│  ┌───────────────┐  ┌───────────────┐  ┌───────────────┐        │
│  │    Launch     │  │     Grow      │  │     Scale     │        │
│  │               │  │  ★ Popular    │  │               │        │
│  │   $79/mo      │  │   $199/mo     │  │   $499/mo     │        │
│  │               │  │               │  │               │        │
│  │  5 Agents     │  │  20 Agents    │  │  Unlimited    │        │
│  │  5K messages  │  │  25K messages │  │  100K msgs    │        │
│  │               │  │               │  │               │        │
│  │  [Join Wait]  │  │  [Join Wait]  │  │  [Join Wait]  │        │
│  │               │  │               │  │               │        │
│  └───────────────┘  └───────────────┘  └───────────────┘        │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                                                            │ │
│  │  💡 How agencies make money with MintDemo:                 │ │
│  │                                                            │ │
│  │  You pay us: $79-499/month                                 │ │
│  │  You charge clients: $500-2000 setup + $200-500/month      │ │
│  │  We take: 1.5% transaction fee                             │ │
│  │                                                            │ │
│  │  → Average agency profit: $3,000-15,000/month              │ │
│  │                                                            │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

**Key Elements:**
- Price anchoring with "Popular" tag
- Value calculation showing agency profit potential
- Transaction fee transparency (builds trust)
- "Join Waitlist" CTAs (no direct purchase during beta)

**Confidence: 9/10**

---

#### SECTION 9: Founder Credibility

**Why This Matters:**
Establishes trust, especially for a new product. The founder's background in conversational intelligence, telecommunications, and contact center operations is a competitive advantage.

```
┌──────────────────────────────────────────────────────────────────┐
│                                                                  │
│          Built by Someone Who Knows Conversations                │
│                                                                  │
│  ┌──────────────┐                                                │
│  │              │   "I spent years in contact centers and       │
│  │   [Founder   │    telecom, watching businesses struggle      │
│  │    Photo]    │    with customer conversations.               │
│  │              │                                               │
│  │              │    MintDemo is what I wish existed back       │
│  │              │    then — AI agents that actually             │
│  │              │    understand your business."                  │
│  └──────────────┘                                                │
│                                                                  │
│                  [Founder Name]                                  │
│                  Founder & CEO                                   │
│                                                                  │
│        ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│        │ 10+ years   │  │  Enterprise │  │ Millions of │        │
│        │ in telecom  │  │  contact    │  │ conversations│       │
│        │             │  │  centers    │  │ analyzed    │        │
│        └─────────────┘  └─────────────┘  └─────────────┘        │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

**Confidence: 8/10**

---

#### SECTION 10: Waitlist CTA (Final Conversion)

**This is the most important conversion section.**

**Design: Full-Width, High-Impact**

```
┌──────────────────────────────────────────────────────────────────┐
│  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
│  ░░░░░░░░░░░░░░░ MINT GRADIENT BACKGROUND ░░░░░░░░░░░░░░░░░░░░░░ │
│  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
│                                                                  │
│              Ready to Transform Your Agency?                     │
│                                                                  │
│        Join 847 agencies already on the waitlist.                │
│                                                                  │
│        ┌─────────────────────────────────────────────────────┐   │
│        │  [Email Input________________________] [Get Access] │   │
│        └─────────────────────────────────────────────────────┘   │
│                                                                  │
│        ✓ Free during beta   ✓ No credit card   ✓ Cancel anytime │
│                                                                  │
│  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
└──────────────────────────────────────────────────────────────────┘
```

**Gamification Element:**
After signup, show:
```
"You're #847 on the waitlist! 🎉
Move up by referring friends: [Your unique link]
Top 100 get lifetime 50% off."
```

**Why This Converts (Based on Research):**

From [Viral Loops](https://viral-loops.com/blog/how-to-build-a-waitlist/) and [GetWaitlist](https://getwaitlist.com/blog/landing_page_waitlist):

1. **Robinhood's viral waitlist** (1M users pre-launch) used position display
2. **Strong CTA text** — "Get Early Access" > "Sign Up" (34% higher conversion)
3. **Trust signals** below form reduce friction
4. **Referral incentive** creates viral loop

**Confidence: 10/10**

---

#### SECTION 11: FAQ

**Design: Accordion with animated expansion**

```
┌──────────────────────────────────────────────────────────────────┐
│                                                                  │
│          Frequently Asked Questions                              │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ + How long does it take to create an agent?                │ │
│  └────────────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ − What websites work with MintDemo?                        │ │
│  │                                                            │ │
│  │   MintDemo works with any publicly accessible website.     │ │
│  │   We support most CMS platforms including WordPress,       │ │
│  │   Webflow, Squarespace, and custom-built sites.            │ │
│  │                                                            │ │
│  └────────────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ + Do I need coding knowledge?                              │ │
│  └────────────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ + How does billing work?                                   │ │
│  └────────────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ + Can I white-label the entire experience?                 │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

**FAQ Questions to Include:**
1. How long does it take to create an agent?
2. What websites work with MintDemo?
3. Do I need coding or AI knowledge?
4. How does billing work for my clients?
5. Can I fully white-label the experience?
6. What AI models are available?
7. Is my data secure?
8. What support is included?

**Confidence: 9/10**

---

#### SECTION 12: Footer

**Design: Clean, Comprehensive**

```
┌──────────────────────────────────────────────────────────────────┐
│                                                                  │
│  [MintDemo Logo]                                                 │
│                                                                  │
│  The fastest way to create and sell                              │
│  AI chat agents.                                                 │
│                                                                  │
│  ─────────────────────────────────────────────────────────────── │
│                                                                  │
│  Product          Company          Resources        Legal        │
│  ─────────        ───────          ─────────        ─────        │
│  Features         About            Blog             Privacy      │
│  Pricing          Careers          Help Center      Terms        │
│  Changelog        Contact          API Docs         Cookies      │
│                                                                  │
│  ─────────────────────────────────────────────────────────────── │
│                                                                  │
│  [Twitter] [LinkedIn] [YouTube]                                  │
│                                                                  │
│  © 2026 MintDemo. All rights reserved.                           │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

**Confidence: 9/10**

---

## 6. Animation & Interaction Design

### 6.1 Animation Philosophy

| Principle | Implementation |
|-----------|----------------|
| **Purposeful** | Every animation serves UX, not decoration |
| **Subtle** | Gentle movements that don't distract |
| **Performant** | GPU-accelerated transforms only |
| **Delightful** | Small surprises that make users smile |

### 6.2 Scroll-Triggered Animations

Using Framer Motion's `useInView` and `useScroll`:

```jsx
// Example: Section reveal animation
const sectionVariants = {
  hidden: {
    opacity: 0,
    y: 40
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1.0], // Custom easing
      staggerChildren: 0.1
    }
  }
};

// Usage with whileInView
<motion.section
  variants={sectionVariants}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, margin: "-100px" }}
>
  {children}
</motion.section>
```

### 6.3 Micro-Interactions

| Element | Interaction | Animation |
|---------|-------------|-----------|
| **Buttons** | Hover | Scale 1.02, shadow increase, subtle glow |
| **Cards** | Hover | Lift (translateY -4px), shadow expand |
| **Links** | Hover | Underline slides in from left |
| **Form inputs** | Focus | Border color transition, label float |
| **CTA Button** | Hover | Gradient shift, mint glow pulse |
| **Logo** | Hover | Subtle rotate + glow |

### 6.4 Hero Animation Sequence

```
Timeline (in seconds):
0.0s - Page loads, gradient mesh fades in
0.3s - Headline word 1 reveals ("Create")
0.4s - Headline word 2 reveals ("AI Agents")
0.5s - Headline word 3 reveals ("That")
0.6s - Headline word 4 reveals ("Actually Sell")
0.8s - Subheadline fades up
1.0s - CTA button scales in with bounce
1.2s - Social proof counter fades in
1.5s - Demo preview slides up from bottom
2.0s - Widget in preview shows typing indicator
2.5s - Widget shows welcome message
```

**Confidence: 9/10**

### 6.5 Ambient Background Animations

**Floating Orbs:**
```css
@keyframes float {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  25% {
    transform: translate(20px, -30px) scale(1.05);
  }
  50% {
    transform: translate(-10px, 20px) scale(0.95);
  }
  75% {
    transform: translate(30px, 10px) scale(1.02);
  }
}
```

**Gradient Mesh Subtle Shift:**
```css
@keyframes meshShift {
  0%, 100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

.hero-mesh {
  background-size: 200% 200%;
  animation: meshShift 20s ease-in-out infinite;
}
```

**Confidence: 8/10**

---

## 7. Viral & Shareable Elements

### 7.1 Screenshot-Worthy Design

Based on research from [TeamTown](https://www.teamtown.co/blog/16-trends-in-social-media-graphics-design), viral designs have:

| Element | MintDemo Implementation |
|---------|------------------------|
| **Bold color contrast** | Mint on white, mint on dark sections |
| **Clear visual hierarchy** | Hero headline dominates viewport |
| **Unique visual hook** | Live demo preview is unusual |
| **Quotable headlines** | "Create AI Agents That Actually Sell" |
| **Numeric claims** | "60 seconds", "$15K/month potential" |

### 7.2 Social Sharing Optimization

**Open Graph Tags:**
```html
<meta property="og:title" content="MintDemo — Create AI Agents That Sell" />
<meta property="og:description" content="From URL to live AI demo in 60 seconds. No coding required." />
<meta property="og:image" content="/og-image.png" /> <!-- 1200x630px -->
<meta property="og:image:alt" content="MintDemo dashboard showing AI chat agent creation" />
<meta property="twitter:card" content="summary_large_image" />
```

**OG Image Design:**
- Gradient mint background
- MintDemo logo
- Headline: "Create AI Agents in 60 Seconds"
- Demo widget preview
- Clean, shareable composition

### 7.3 Content for Social Repurposing

Each section should be designed to be cropped/screenshotted for social:

| Content | Platform | Format |
|---------|----------|--------|
| Hero section | Twitter/X | Screenshot with URL |
| Demo in action | TikTok/Reels | Screen recording |
| Pricing breakdown | LinkedIn | Image post |
| Founder story | Instagram Stories | Quote card |
| Feature cards | All platforms | Carousel posts |

**Confidence: 8/10**

### 7.4 Viral Loop Mechanics

**Waitlist Referral System:**
```
User signs up → Gets unique link → Shares for benefits → Friends sign up
↑                                                          ↓
←────────────── Position improves, more shares ←───────────┘
```

**Incentive Structure:**
- Refer 3 friends → Jump 50 spots
- Refer 5 friends → Early beta access
- Top 100 referrers → Lifetime 50% discount

**Confidence: 9/10** — Proven by Robinhood, Monzo, and other successful launches.

---

## 8. Technical Implementation

### 8.1 Leveraging the Existing Template

The current Astro template provides:
- Astro 5 + React 19 hybrid architecture
- Tailwind CSS 4 with CSS variables
- shadcn/ui component library
- Framer Motion ready (embla-carousel-react)
- Content Collections for blog

**What to Keep:**
- DefaultLayout structure
- shadcn/ui components (Button, Card, Accordion, etc.)
- Tailwind configuration base
- Blog system (for future content marketing)

**What to Modify:**
- Color system (mint palette)
- Hero component (complete redesign)
- Features component (bento grid)
- Add new waitlist section
- Add live demo section

### 8.2 New Components to Create

```
src/components/
├── blocks/
│   ├── hero-v2.tsx           # New animated hero
│   ├── how-it-works.tsx      # 3-step visual flow
│   ├── live-demo.tsx         # Interactive widget section
│   ├── features-bento.tsx    # Bento grid features
│   ├── founder-section.tsx   # Credibility section
│   ├── waitlist-cta.tsx      # Final conversion section
│   ├── pricing-preview.tsx   # Transparent pricing
│   └── testimonials-v2.tsx   # Enhanced testimonials
├── ui/
│   ├── gradient-orb.tsx      # Ambient glow effect
│   ├── animated-counter.tsx  # Waitlist counter
│   ├── browser-mockup.tsx    # Demo preview frame
│   └── text-reveal.tsx       # Animated text reveal
└── widgets/
    └── demo-widget.tsx       # Embedded MintDemo preview
```

### 8.3 Animation Library Setup

**Install Motion (Framer Motion successor):**
```bash
npm install motion
```

**Example Component with Animation:**
```tsx
import { motion, useInView } from "motion/react";
import { useRef } from "react";

export function AnimatedSection({ children }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
}
```

### 8.4 Tailwind Configuration Updates

```js
// tailwind.config.js additions
module.exports = {
  theme: {
    extend: {
      colors: {
        mint: {
          50: '#f0fdf9',
          100: '#ccfbef',
          200: '#99f6e0',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
        },
      },
      animation: {
        'float': 'float 20s ease-in-out infinite',
        'mesh-shift': 'meshShift 20s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '25%': { transform: 'translate(20px, -30px) scale(1.05)' },
          '50%': { transform: 'translate(-10px, 20px) scale(0.95)' },
          '75%': { transform: 'translate(30px, 10px) scale(1.02)' },
        },
        meshShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: 0.4 },
          '50%': { opacity: 0.7 },
        },
      },
    },
  },
};
```

**Confidence: 9/10**

---

## 9. Mobile Responsiveness

### 9.1 Breakpoint Strategy

| Breakpoint | Target | Notes |
|------------|--------|-------|
| < 640px (sm) | Mobile phones | Single column, stacked layout |
| 640-768px (md) | Large phones, small tablets | 2-column grids start |
| 768-1024px (lg) | Tablets | Full navigation visible |
| 1024-1280px (xl) | Laptops | Full desktop experience |
| > 1280px (2xl) | Large monitors | Max-width container |

### 9.2 Mobile-Specific Adjustments

**Hero Section:**
```
Desktop:                    Mobile:
┌───────────────────────┐   ┌─────────────────┐
│ Text         Demo     │   │     Text        │
│ Left         Right    │   │   Centered      │
│                       │   │                 │
│                       │   │  ┌───────────┐  │
│                       │   │  │   Demo    │  │
│                       │   │  │  Preview  │  │
│                       │   │  └───────────┘  │
└───────────────────────┘   └─────────────────┘
```

**Navigation:**
- Desktop: Horizontal links + CTA button
- Mobile: Hamburger → Full-screen slide-in menu

**Feature Bento Grid:**
- Desktop: Asymmetric multi-column grid
- Mobile: Single column, equal-height cards

**Pricing:**
- Desktop: 3 cards side-by-side
- Mobile: Horizontally scrollable or stacked

### 9.3 Touch Interactions

- Increase tap targets to minimum 44x44px
- Replace hover effects with active states
- Use swipe gestures for carousels
- Sticky CTA button on mobile for easy access

**Confidence: 9/10**

---

## 10. Implementation Checklist

### Phase 1: Foundation (Must Have for MVP)

- [ ] Update Tailwind config with mint color palette
- [ ] Create gradient mesh background component
- [ ] Build new Hero section with animation
- [ ] Implement navbar with scroll behavior
- [ ] Create "How It Works" section
- [ ] Build Feature Bento Grid
- [ ] Add Pricing Preview section
- [ ] Create Waitlist CTA section with form
- [ ] Implement FAQ accordion
- [ ] Update Footer
- [ ] Mobile responsiveness pass
- [ ] SEO meta tags and OG images

### Phase 2: Enhancement (Post-MVP)

- [ ] Add live demo section with functional widget
- [ ] Implement waitlist gamification (position, referrals)
- [ ] Add testimonials carousel (when testimonials available)
- [ ] Create founder credibility section
- [ ] Add logo cloud (when partner logos available)
- [ ] Implement A/B testing framework
- [ ] Add analytics and heatmap tracking

### Phase 3: Viral Optimization

- [ ] Create shareable OG images per page
- [ ] Build social sharing preview cards
- [ ] Implement referral tracking system
- [ ] Create screen-recording-friendly demo flow
- [ ] Add interactive product tour

---

## Confidence Summary

| Section | Confidence | Notes |
|---------|------------|-------|
| Color System | 9/10 | Well-researched, psychology-backed |
| Typography | 9/10 | Using proven font pairings |
| Hero Design | 10/10 | Strong differentiation, follows best practices |
| Live Demo Concept | 10/10 | Highest-impact unique feature |
| Features Bento | 9/10 | Modern, proven layout pattern |
| Pricing Section | 9/10 | Transparency builds trust |
| Waitlist CTA | 10/10 | Gamification proven to work |
| Animations | 8/10 | Need careful performance testing |
| Mobile Design | 9/10 | Standard responsive patterns |
| Viral Elements | 8/10 | Execution-dependent |

**Overall Confidence: 9/10**

---

## Research Sources

### SaaS Design Trends
- [SaaSFrame - 10 Landing Page Trends 2026](https://www.saasframe.io/blog/10-saas-landing-page-trends-for-2026-with-real-examples)
- [Envizn Labs - Emerging Web Design Trends](https://enviznlabs.com/blogs/7-emerging-web-design-trends-for-saas-in-2026-ai-layouts-glow-effects-and-beyond)
- [Unbounce - State of SaaS Landing Pages](https://unbounce.com/conversion-rate-optimization/the-state-of-saas-landing-pages/)
- [MagicUI - Landing Page Best Practices](https://magicui.design/blog/saas-landing-page-best-practices)

### Color & Design Psychology
- [Figma - Mint Green Color](https://www.figma.com/colors/mint-green/)
- [ColibriWP - Mint Color Palette](https://colibriwp.com/blog/mint-color-palette-websites/)
- [Really Good Designs - Graphic Trends 2026](https://reallygooddesigns.com/graphic-design-trends-2026/)

### Viral & Social Elements
- [Planable - Social Media Design Guide](https://www.planable.io/blog/social-media-design/)
- [TeamTown - Social Media Graphics Trends](https://www.teamtown.co/blog/16-trends-in-social-media-graphics-design)
- [Viral Loops - Building Waitlists](https://viral-loops.com/blog/how-to-build-a-waitlist/)

### Waitlist & Conversion
- [GetWaitlist - Landing Page Guide](https://getwaitlist.com/blog/landing_page_waitlist)
- [Prefinery - Waitlist Templates](https://www.prefinery.com/blog/10-proven-startup-waitlist-templates-that-drive-conversions-with-examples/)
- [GetResponse - High-Converting Waitlist Pages](https://www.getresponse.com/blog/waitlist-landing-page)

### Animation & Technical
- [Motion Documentation](https://motion.dev/docs/react-scroll-animations)
- [Awwwards - GSAP Animations](https://www.awwwards.com/websites/gsap/)

---

**Document Version:** 1.0
**Last Updated:** January 2026
**Next Review:** After MVP implementation

---

*This document is optimized for use with Claude Code for implementation. Reference specific sections by number (e.g., "See Section 5.2 for Hero details").*
