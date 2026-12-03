# Design System Master File — Bữa Nhà

> **PERSISTED DESIGN SYSTEM:** Editorial Liquid Glass & Culinary Bento aesthetic (Mob Kitchen × Kitchen Stories × Apple Liquid Glass).
> Pure Luminous Porcelain (`#FFFFFF`) + Warm Stone (`#F6F5F2`) + Editorial Obsidian (`#141210`) + Flame Vermilion (`#D43F17` / `#E84C22`) + Herb Emerald (`#059669`).

---

**Project:** Bữa Nhà — AI Culinary & Home Cooking Assistant
**Style Direction:** Editorial Minimalism · Apple Liquid Glass Chrome · Culinary Bento Showcase
**Typography:** `Playfair Display` (display/editorial headlines, Obsidian `#141210`) + `Be Vietnam Pro` (UI/body, self-hosted WOFF2)
**Core UX Goals:** Mobile-first thumb-friendly bottom dock, high visual appetite via edge-to-edge dish photography, zero box-in-box clutter, clean step-by-step cook mode, fast AI recipe conciliation.

---

## 1. Color System

| Role | Hex | Usage | Contrast Note |
| :--- | :--- | :--- | :--- |
| **Canvas (`--bg`)** | `#FFFFFF` | Primary viewport canvas across all pages | — |
| **Warm Stone (`--surface-muted`)** | `#F6F5F2` | Filter pills, ingredient checkboxes, subtle secondary blocks | — |
| **Editorial Obsidian (`--surface-obsidian`)** | `#141210` | All `h1`/`h2`/`h3` headlines, dark AI concierge showcase, floating bottom dock | 18.8:1 on `#FFFFFF` |
| **Secondary Ink (`--ink-secondary`)** | `#544E48` | Descriptions, metadata, secondary labels | 8.1:1 on `#FFFFFF` |
| **Muted Ink (`--ink-muted`)** | `#766F68` | Eyebrows, micro-captions, placeholders | 4.9:1 on `#FFFFFF` |
| **Flame Vermilion (`--accent`)** | `#D43F17` | Primary CTAs, active dock pill, editorial step numerals | 4.65:1 with `#FFFFFF` text |
| **Vivid Vermilion (`--accent-vivid`)** | `#E84C22` | Glow highlights, icons & accents on Obsidian (`#141210`) surfaces | 4.8:1 on `#141210` |
| **Herb Emerald (`--emerald`)** | `#059669` | Live indicators, eat-clean badges, completed ingredient states (strictly accents) | — |

---

## 2. Structural Architecture & Patterns

### Zero Box-in-Box Principle
- **Home Hero:** Lives directly on open `#FFFFFF` canvas paired with a frameless, full-bleed `4:3` rounded (`28px`) Spotlight photograph, Instagram-story progress indicators, circular dish switcher thumbnails, and a dark translucent Liquid Glass caption overlay (`.supper-dish-note`).
- **RecipeCard:** Frameless `18px`-rounded edge-to-edge food photography (`.recipe-art`) with a floating frosted tag pill and circular save heart button (`40px` touch area). Clean `nowrap` metadata strip and crisp bold Obsidian dish title directly beneath — zero outer border frame or repetitive `"Xem công thức ->"` link clutter.
- **Liquid Glass Chrome:**
  - **Desktop/Tablet Header (`>= 681px`):** Frosted translucent `rgba(255, 255, 255, 0.82)` bar with subtle bottom hairline. At `<= 680px`, `.commerce-header` reverts to `position: relative` so sticky mobile headers never intercept interactive checkboxes.
  - **Detached Obsidian Bottom Dock (`<= 900px`):** Floating pill dock (`rgba(20, 18, 16, 0.90)` + `backdrop-filter: blur(20px)`), offset cleanly above bottom safe area, with `#D43F17` active tab capsule.

### Home Page Editorial Flow
1. **Open-Canvas Spotlight Hero:** Warm greeting, Obsidian `Playfair Display` H1 (`clamp(36px, 4.4vw, 54px)`), Flame Vermilion pill CTA, circular-thumbnail dish switcher pills, full-bleed Spotlight photo + story bars + Liquid Glass overlay caption.
2. **Quick Moods Bar:** 4 tactile Warm Stone chips that invert to Obsidian on hover/focus.
3. **Món Ngon Cuối Tuần Showcase Reel (`.weekend-reel-section`):** Horizontal showcase of freshly shot weekend hero dishes (`Sườn xào chua ngọt`, `Nem rán Hà Nội`, `Bún chả nướng`, `Vịt om sấu`, `Bò lúc lắc ớt chuông`, `Gà nướng mật ong`).
4. **Asymmetric Craving Bento (`.crave-gallery-section`):** 6-slot weighted bento grid on desktop (`>= 681px`) & smooth snap carousel on mobile.
5. **Dark Obsidian AI Concierge Feature (`.crave-ai-strip`):** High-contrast `#141210` showcase block with glassmorphic prompt pills & Flame Vermilion primary link.
6. **Featured Dishes Rail (`.home-featured`) & Random Picker Disclosure.**

---

## 3. Anti-Patterns Enforced

- **No structural OS emojis (`🏠`, `⏱️`, `✨`):** Use crisp Lucide SVG icons (`13px`–`20px`) consistently.
- **No dated forest-green serif page titles:** Keep all `h1`–`h3` in deep Obsidian `#141210` for editorial clarity.
- **No horizontal overflow (`scrollWidth <= innerWidth`):** Verified across `360px` to `1440px`, with compact header sizing at `901px–1100px`.
- **No motion interference:** `@media (prefers-reduced-motion: reduce)` immediately zeros transitions (`.table-dish`, `.table-dish-center`, scroll reveals).
- **CSP-compliant fonts:** All `@font-face` declarations point strictly to self-hosted `.woff2` files.
