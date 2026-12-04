# Design System Master File — Bữa Nhà

> **PERSISTED DESIGN SYSTEM:** Botanical Sunlight & Herbal Liquid Glass aesthetic (Organic Biophilic × Apple Liquid Glass × Culinary Bento).
> Soft Sunlit Sage-Linen Canvas (`#F3F7F3`) + Misty Sage (`#EBF2EC`) + Midnight Botanical Forest (`#0D261B`) + Fresh Herb Emerald (`#15803D`) + Pandan Sprout Highlight (`#4ADE80`) + Warm Kumquat Gold (`#D97706`).

---

**Project:** Bữa Nhà — AI Culinary & Home Cooking Assistant
**Style Direction:** Botanical Sunlight · Herbal Liquid Glass Chrome · Living Atmospheric Backdrop · Culinary Bento Showcase
**Typography:** `Playfair Display` (display/editorial headlines, Midnight Botanical Forest `#0D261B`) + `Be Vietnam Pro` (UI/body, self-hosted WOFF2)
**Core UX Goals:** Vibrant Vietnamese fresh-market botanical identity, atmospheric depth without sterile white voids, thumb-friendly floating forest dock, edge-to-edge dish photography, fast AI recipe conciliation.

---

## 1. Color System

| Role | Hex / Value | Usage | Contrast Note |
| :--- | :--- | :--- | :--- |
| **Atmospheric Canvas (`--bg`)** | `#F3F7F3` + sunlit/emerald radial glows + subtle `24px` botanical dot paper | Living background across entire viewport | Warm daylight depth |
| **Frosted Glass Card (`--glass-card`)** | `rgba(255, 255, 255, 0.80)` + `blur(14px)` | Hero glass stage, sidebars, checklists, forms | Allows green light to shine gently through |
| **Misty Sage (`--surface-muted`)** | `#EBF2EC` | Filter pills, ingredient checkboxes, subtle secondary blocks | — |
| **Midnight Botanical (`--surface-obsidian`)** | `#0D261B` | Display headlines, active nav pills, floating dock, AI concierge showcase | 15.6:1 on `#F3F7F3` |
| **Secondary Ink (`--ink-secondary`)** | `#3F574A` | Descriptions, metadata, secondary labels | 7.6:1 on `#FFFFFF` |
| **Muted Ink (`--ink-muted`)** | `#5D7366` | Eyebrows, micro-captions, placeholders | 4.8:1 on `#FFFFFF` |
| **Fresh Herb Emerald (`--accent`)** | `#15803D` | Primary CTAs, active dock gradient, editorial step numerals | 5.1:1 with `#FFFFFF` text |
| **Pandan Sprout (`--accent-vivid`)** | `#4ADE80` | Highlights, kickers, progress indicators & icons on Midnight Forest (`#0D261B`) | 10.1:1 on `#0D261B` |
| **Warm Kumquat (`--citrus`)** | `#D97706` | Warm sunlit culinary highlight tint & advisories | — |

---

## 2. Structural Architecture & Atmospheric Layering

### Sunlit Botanical Atmosphere (Zero Plain White Void)
- **Viewport Backdrop (`body`):** Multi-layered fixed pure-CSS radial gradients (morning sunlight `#FEF0C8` amber glow + fresh herb `#A7F3D0` / `#D1FAE5` mint glow) over a subtle `24px` botanical dot-matrix grain.
- **Hero Sanctuary (`.home-intro.table-hero`):** Elevated translucent frosted glass sanctuary (`rgba(255, 255, 255, 0.80)` → `rgba(234, 247, 238, 0.78)` → `rgba(254, 249, 232, 0.72)`) housing subtle clipped `.hero-atmosphere` ambient orbs and minimalist pandan/leaf linework SVG (`aria-hidden="true"`, zero `<text>` nodes).
- **Liquid Glass Chrome:**
  - **Desktop/Tablet Header (`>= 681px`):** Frosted mint-porcelain glass (`rgba(243, 247, 243, 0.82)`). Compact tablet rules at `<= 1100px` and `<= 980px` guarantee `0px` horizontal overflow down to `901px`. At `<= 680px`, `.commerce-header` reverts to `position: relative` so mobile cook checkboxes are never intercepted.
  - **Detached Forest Bottom Dock (`<= 900px`):** Floating pill dock (`rgba(13, 38, 27, 0.90)` + `blur(22px)` + soft `#4ADE80` border hairline) with `#15803D → #16A34A` emerald active tab capsule.

### Home Page Alternating Rhythm
1. **Sunlit Botanical Glass Hero:** Animated emerald-dot greeting, Midnight Forest `Playfair Display` H1, Fresh Herb Emerald pill CTA, circular dish switcher thumbnails, Spotlight photo + Pandan story bars + dark forest frosted caption overlay.
2. **Frosted Quick Moods Bar:** 4 frosted glass chips hovering cleanly into Midnight Forest `#0D261B` with `#4ADE80` icon accent.
3. **Botanical Mint Ribbon — `"Món ngon cuối tuần"` Showcase Reel:** Soft sage-tinted section band highlighting freshly shot weekend dishes.
4. **Asymmetric Craving Bento (`.crave-gallery-section`):** Open-canvas 6-slot Bento mosaic with rich Midnight Forest gradient scrims.
5. **Midnight Botanical AI Concierge Feature (`.crave-ai-strip`):** Deep gradient forest showcase card with Pandan `#4ADE80` glow, glass prompt pills & emerald hover.
6. **Featured Dishes Rail (`.home-featured`) & Random Picker Disclosure.**

---

## 3. Guardrails Enforced

- **No structural OS emojis:** Crisp Lucide SVG icons only; `.hero-botanical-art` SVG contains strictly geometric `<path>` strokes (`0` `<text>` elements).
- **WCAG AA contrast (`>= 4.5:1`):** `#15803D` on white (`5.1:1`), `#4ADE80` on `#0D261B` (`10.1:1`), `#FFFFFF` & `#0D261B` inks verified.
- **No horizontal overflow (`scrollWidth <= innerWidth`):** Verified across `360px` to `1440px` including `901px` Linux Firefox tablet breakpoint.
- **CSP-compliant styles:** Pure CSS atmospheric gradients & local `@fontsource` fonts (`0` external stylesheet/image URLs).
