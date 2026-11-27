# Design System Master — JM Aquino ("The Curiosity Archive")

> **Identity:** The Curiosity Archive
> **System:** Field Workbench / Systems Ledger
> **Approved Theme:** Light-Ledger Editorial
> **Baseline Reference:** Derived from `ui-ux-pro-max` research (`ui-ux-pro-max-baseline.md`), adapted to the approved Light-Ledger art direction, `frontend-design`, `component-reference-design`, and `anti-ai-slop`.

---

## 1. Design Thesis & Visual Principles

- **Core Narrative:** *"It started with curiosity. It continues with everything I have yet to discover."*
- **Voice & Tone:** Personal, observant, candid, and technically grounded. Written from JM Aquino's perspective—never corporate hype, never claiming universal mastery.
- **Visual Metaphor:** A curated digital publication paired with subtle engineering workbench precision: hairline rules, asymmetric editorial spreads, deliberate negative space, and honest visual artifacts.
- **Anti-Slop Guardrails:**
  - Zero dark-navy/slate-blue/violet glow aesthetics.
  - Zero repetitive card-inside-card boxes or uniform `rounded-2xl` wrappers.
  - Zero decorative `JM.OS //` section prefixes or arbitrary proficiency percentages.
  - Zero emojis used as UI icons.

---

## 2. Color Tokens (65 / 25 / 10 Distribution)

### Surface & Canvas Tokens (~65% Warm Ivory)

| Token | Hex | Role |
|---|---|---|
| `--color-ivory` | `#F5F2EB` | Primary page background |
| `--color-ivory-elevated` | `#FAF8F3` | Elevated editorial surface, dialogs, featured light spreads |
| `--color-ivory-recessed` | `#EAE5DA` | Secondary recessed band, tactile hardware/mobile frame |
| `--color-rule-light` | `#D4CEC0` | 1px hairline rules and structural dividers on light surfaces |

### Ink & Typography Tokens (Light Surfaces)

| Token | Hex | Contrast vs `#F5F2EB` | Role |
|---|---|---|---|
| `--color-ink` | `#171815` | ~15.8:1 (AAA) | Primary Deep Ink headlines and body text |
| `--color-ink-muted` | `#52524B` | ~6.8:1 (AA+) | Secondary prose, descriptions, supporting text |
| `--color-ink-subtle` | `#6B6A61` | ~4.6:1 (AA) | Metadata, captions, structural indices |

### Dramatic Dark Section Tokens (~25% Warm Charcoal)

| Token | Hex | Role |
|---|---|---|
| `--color-charcoal` | `#121311` | Full-bleed dark editorial bands (Journey, SolarScope, Contact/Footer) |
| `--color-charcoal-surface` | `#1C1D1A` | Elevated inset containers inside charcoal sections |
| `--color-charcoal-rule` | `#2E302B` | 1px hairline rules inside charcoal sections |
| `--color-charcoal-ink` | `#F5F2EB` | Primary text on charcoal (~15.8:1) |
| `--color-charcoal-muted` | `#B8B3A6` | Secondary text on charcoal (~8.4:1) |

### Accent & Semantic Tokens (~10% Copper + Restrained Emerald)

| Token | Hex | Role |
|---|---|---|
| `--color-copper` | `#D96B27` | Signal Copper: primary CTAs, active markers, borders, graphic highlights |
| `--color-copper-hover` | `#BF581A` | Hover state for primary copper actions |
| `--color-copper-text` | `#9E4712` | Accessible dark-copper text links on `#F5F2EB` (>5.1:1 contrast) |
| `--color-copper-on-dark` | `#EB8647` | Accessible bright-copper text/labels on `#121311` (>6.2:1 contrast) |
| `--color-emerald` | `#15803D` | Restrained Emerald: verified states, live indicators, "Used in Builds", copy success |
| `--color-emerald-on-dark` | `#4ADE80` | Verified/active indicator on `#121311` charcoal surfaces |

---

## 3. Typography System (3 Deliberate Roles)

### Font Families

- **Display (`--font-display`):** `Newsreader` (Google Fonts, optical size 6..72, weights `400`, `500`, `600`, regular + italic). Used for editorial statements, hero thesis, section headings, pull quotes, and project titles.
- **Body (`--font-sans`):** `Plus Jakarta Sans` (Google Fonts, weights `400`, `500`, `600`). Used for biography paragraphs, project descriptions, UI controls, and readable technical explanations.
- **Technical Metadata (`--font-mono`):** `JetBrains Mono` (Google Fonts, weights `400`, `500`). Used strictly for genuine engineering metadata (stack identifiers, dates, keyboard shortcuts, version/commit anchors, error strings)—never for body paragraphs or decorative section eyebrows.

### Type Scale & Measure

| Role | Fluid Size | Line Height | Tracking | Max Measure |
|---|---|---|---|---|
| Hero Display (`h1`) | `clamp(2.5rem, 1.8rem + 3.2vw, 4.75rem)` | `1.03` | `-0.028em` | `16ch` |
| Section Heading (`h2`) | `clamp(1.875rem, 1.45rem + 1.8vw, 3rem)` | `1.12` | `-0.022em` | `28ch` |
| Project / Chapter Title (`h3`) | `clamp(1.375rem, 1.15rem + 0.9vw, 1.875rem)` | `1.20` | `-0.015em` | `36ch` |
| Editorial Lead | `clamp(1.125rem, 1.05rem + 0.35vw, 1.3125rem)` | `1.55` | `-0.005em` | `58ch` |
| Body Copy | `1rem` (`16px`) | `1.65` | `0` | `65ch` |
| Technical Meta | `0.75rem–0.8125rem` (`12px–13px`) | `1.45` | `+0.01em` | — |

---

## 4. Spacing, Container Widths & Grid Rules

### Spacing Scale (8px base)
- Inline micro: `4px` / `8px` (`gap-1` / `gap-2`)
- Component internal: `16px` / `24px` (`p-4` / `p-6`)
- Editorial grid gutters: `32px` / `48px` (`gap-8` / `gap-12`)
- Varied section vertical rhythm (anti-monotony):
  - Hero: `pt-12 pb-20 lg:pt-16 lg:pb-24`
  - Narrative / Profile: `py-20 lg:py-28`
  - Dark Chronicle / Projects: `py-24 lg:py-32`
  - Compact Index / Credentials / Skills: `py-16 lg:py-24`

### Container Width Variation
- Editorial reading width: `max-w-5xl` (`1024px`) for Profile, Archive index, and Skills matrix.
- Wide workbench / showcase width: `max-w-6xl` (`1152px`) for Hero, Exploration Workbench, and Credentials.
- Full-bleed bands: `w-full` Charcoal bands (`#121311`) with inner `max-w-6xl` or `max-w-7xl` (`1280px`) spread for Journey and SolarScope.

### Radius Scale (Restrained & Hierarchical)
- Hairline structural panels & ruled rows: `0px` (`rounded-none`) or `2px` (`rounded-[2px]`)
- Buttons, inputs, small controls: `4px` (`rounded`)
- Editorial image frames & dialogs: `6px–8px` (`rounded-md` / `rounded-lg`)
- Never apply `rounded-2xl` uniformly across containers.

---

## 5. Section Layout Architecture (Anti-Monotony Sequence)

1. **Header (`sticky top-0`):** Solid `#F5F2EB/95` with `1px` `#D4CEC0` bottom rule. Wordmark (`JM Aquino`), natural section links (`Story`, `Journey`, `Domains`, `Projects`, `Credentials`, `Contact`), motion toggle, and discreet `⌘K` Quick Jump trigger.
2. **Hero (`#hero`, Warm Ivory `#F5F2EB`):** Asymmetric 12-column editorial spread (`7fr / 5fr`). Left: thesis headline (*"IT STARTED WITH AN APK ERROR."*), intro, signature quote, single primary copper CTA + quiet contact link. Right: layered hardware-to-system artifact plate (`INSTALL_FAILED_PARSE_ERROR` → shipped systems) paired with a compact `4:5` portrait inset (`/images/profile.jpg` with `JMA` fallback).
3. **About / Personal Story (`#profile`, Elevated Ivory `#FAF8F3`):** Sticky left personal dossier (portrait frame + working traits + off-screen interests as clean prose/list) + right `65ch` editorial biography in `Newsreader` lead + `Plus Jakarta Sans` body.
4. **Personal Journey (`#journey`, Full-Bleed Warm Charcoal `#121311`):** Stepped vertical chapter index on left (desktop) / horizontal chapter selector (mobile) paired with an editorial reading pane on right, preserving `01–06` chapter navigation, prev/next buttons, and `aria-live="polite"`.
5. **Technical Exploration (`#exploration`, Warm Ivory `#F5F2EB`):** Ruled master-detail workbench (`tablist` of 8 domains on left; 3-band evidence ledger on right distinguishing *Used in Actual Builds*, *Explored Hands-On*, and *Currently Learning* with project jump links—zero proficiency bars).
6. **Featured Projects (`#projects`, Varied Rhythms):**
   - *01 · Mababanaba Waters* (`#FAF8F3` full-width split spread, real site capture or verified limitation note, expandable technical dossier + architecture schematic).
   - *02 · SolarScope* (`#121311` dark charcoal telemetry spread, real site capture, trapezoidal math & Tarlac Electric Inc. callout, expandable deep-dive).
   - *03 · BaonPlan* (`#EAE5DA` recessed warm-ivory asymmetric spread with clearly labeled conceptual Android Material 3 product illustration, expandable deep-dive).
7. **More Things I've Built (`#archive`, Warm Ivory `#F5F2EB`):** Subordinate 3-row hairline-ruled editorial index for *Offline Reviewer*, *msg4u · Distance Airmail*, and *Kagura Ashen Remnant Tracker* with jump-highlight support.
8. **Education, Experience & Certifications (`#credentials`, `#FAF8F3`):** Asymmetric 2-column academic ledger (TSU, TNHS, TSU Library SA on left; Cisco Networking Academy training credentials & seminars on right).
9. **Technical Skills (`#skills`, Warm Ivory `#F5F2EB`):** Ruled 3×2 taxonomy columns without card borders or skill bars.
10. **Contact & Footer (`#contact`, Full-Bleed Warm Charcoal `#121311`):** Editorial closing statement, OJT/collaboration openness, `mailto:` + one-click Copy Email with Emerald live confirmation, verified social/project links, zero private phone/address or fabricated résumé URL.

---

## 6. Component, Interaction, Motion & Accessibility Rules

- **Hover & Focus:**
  - All interactive elements use `cursor-pointer` and crisp `:focus-visible` outline (`2px solid #D96B27`, `2px` offset).
  - Hover transitions use `color`, `background-color`, and `border-color` at `150ms cubic-bezier(0, 0, 0.2, 1)`—never `hover:scale-105` or `transition-all`.
- **Motion Budget:**
  - Subtle reveal / transition on `transform` and `opacity` only (`<= 250ms` enter, `<= 180ms` exit).
  - Both OS-level `@media (prefers-reduced-motion: reduce)` and the user's manual Motion Pause/Play control disable ambient motion cleanly.
- **Image Treatment:**
  - Real browser-captured screenshots for live web projects (`Mababanaba Waters`, `SolarScope`) when accessible; clearly labeled conceptual artwork for `BaonPlan`; graceful `JMA` monogram fallback for `/images/profile.jpg`.
- **Responsive Targets:**
  - Tested across `1440×900` (desktop), `1366×768` (laptop), `768×1024` (tablet), and `390×844` (mobile) with zero horizontal overflow and touch-friendly (`>= 40px`) hit targets.
- **Accessibility:**
  - WCAG AA minimum (`>= 4.5:1` body, `>= 3:1` large/UI) verified across both Warm Ivory and Warm Charcoal surfaces.
  - Semantic landmarks (`<header>`, `<main>`, `<nav>`, `<section>`, `<article>`, `<footer>`), skip-to-content link, proper `tablist`/`tabpanel` ARIA wiring, and dialog keyboard focus/Escape handling for the optional `⌘K` Quick Jump palette.
