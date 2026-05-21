# CCRRC Design System — One-Pager

This repo is a single-page HTML/CSS/JS reference guide of the CCRRC brand system, built for the partner agency that produces CCRRC's marketing assets. Read this before making changes.

## What this is

A self-contained one-pager that documents the CCRRC visual language: color (full palette + approved bg/text theme pairings), typography (3 families + named type styles), logos (2 lockups + 1 shared mark), and image style. End users can:
- Click any hex code to copy it
- Download font files per family
- Download logo files (SVG + PNG, black + white)

The page is also designed to print/export cleanly to PDF — the original ask was a PDF, with HTML as an extension.

## Audience

**Jackson Spalding** ("JS") — the partner agency that handles CCRRC's LinkedIn social-media content strategy. IfThen owns the website and brand system; JS produces marketing assets. The two need to look like one brand to end users. This page is JS's reference so their assets stay aligned with the brand IfThen designed.

JS is **not the design system's author**. They're a consumer. Copy should explain *intent*, not internal jargon. Defaults should make doing the right thing the easy path.

## Client context

CCRRC = Coca-Cola Retailing Research Council. A research institution funded by Coca-Cola but not influenced by it. C-suite retail executives convene as a council, identify a research question, publish a long-form report every ~2 years. There are two councils that share this design system:

- **CCRRC** (large-store council) — Kroger, Publix, Walmart, supermarkets
- **NACS CCRRC** (convenience-store council) — 7-Eleven, Sheetz, Pilot, c-stores

The shared brand system serves both. NACS wants a distinct identity, so the two councils have separate wordmark lockups but share a single mark.

Primary client contact: **Marvin Vines**. Two-year relationship. Casual rapport, locks in for serious work. Tone of client-facing artifacts: professional but warm, not corporate-stiff.

## Visual direction

**Editorial-institutional.** The brand reaches for the gravitas of an industry journal — CBRE, IEA, WGSN, World Peace Foundation, The Future Laboratory, Harvard Business Review — not the polish of a corporate website or the flatness of a SaaS marketing page. The emotional north star is "taken-seriously and warmly confident — the kind of organization a retail VP would forward to their team without hedging."

**Hard constraints:**
- **No** gradients
- **No** decorative shadows
- **No** rounded SaaS chrome (sharp corners only)
- **No** dark/purple defaults (the AI tendency — actively avoid)
- **No** aspirational lifestyle imagery
- **No** logos in brand color (always solid black or white)
- **No** color headshots (always B&W — see Image Style section)

**The most distinctive brand move:** color is used as **architectural blocks**, not accent. CCRRC commits to saturated color *blocks* that claim entire sections as their own. The cream/off-white ground (`#F6F4F1`) lets those blocks assert themselves without competition.

## File structure

```
ccrrc-design-system/
  index.html                  ← the page
  CLAUDE.md                   ← this file
  NOTES.md                    ← open threads + pending decisions
  .gitignore

  styles/
    primitives.css            ← raw color tokens (--color-{ramp}-{step})
    semantic.css              ← semantic aliases (bg-global-*, bg-theme-*, text-*)
    typography.css            ← @font-face + .type-* classes
    layout.css                ← layout, components, print rules

  scripts/
    main.js                   ← swatch/theme rendering, copy, downloads

  assets/
    fonts/
      Graphik/                ← 22 .otf weights
      Tiempos Headline/       ← 14 .otf weights
      Tiempos Text/           ← 8 .otf weights
    logos/
      svg/                    ← CCRRC + NACS CCRRC, full lockup + shared mark
      png/                    ← same set, PNG fallback
    imagery/                  ← TBD — not yet curated

  context/                    ← source-of-truth Figma exports (don't edit)
    01Primitives.tokens.json
    02 Breakpoints/
      Desktop.tokens.json
      Tablet.tokens.json
      Mobile.tokens.json
```

## Architecture rules

The token system is **three-tier**: primitives → semantic → layout. Each layer references only the layer above it.

1. **`primitives.css`** holds raw values: `--color-blue-400: #3647EB`. No semantic meaning. These map 1:1 to Figma's "01 Primitives" variable collection.
2. **`semantic.css`** aliases primitives to roles: `--color-bg-theme-technology: var(--color-blue-000)`. Naming matches Figma variable paths (`color/bg/theme/*`, `color/text/heading-*`).
3. **`typography.css`** declares `@font-face` rules and `.type-*` classes that use the typography tokens.
4. **`layout.css`** consumes only semantic + typography tokens. **Never reference a raw primitive from `layout.css`** — go through the semantic layer.

Mirror Figma file structure where possible so a token in the CSS can be traced to its Figma source in one hop.

## Type system

3 families:
- **Tiempos Headline** (display serif) — Light/300 — H1, H2, H3
- **Tiempos Text** (sub-head serif) — Regular/400 — H4, H5, Quote, Big Number, Callout
- **Graphik** (sans-serif) — Regular/400, Regular Italic, Medium/500, SemiBold/600, SemiBold Italic — body, caption, UI

Responsive sizing via `clamp()` between mobile (390px viewport) and desktop (1440px) — body and caption stay fixed. The full breakpoint token set lives in `context/02 Breakpoints/`.

## Color system

8 ramps + accessibility variants in `primitives.css`. 3 groups of approved themes in `semantic.css`:

- **Light themes** (13) — black text on light bgs
- **Inverse themes** (13) — white text on dark bgs
- **Topic & channel themes** (6) — black text on soft tints assigned to specific research topics or retail channels

The page's color section shows **themes first** as the showcase (because pairings are what JS actually needs to use), then the primitive ramps below as a compact reference strip.

The `bg/global/primary` token has a mode-aware value in Figma (white in light mode, black in dark mode). We flattened that — `--color-bg-global-primary` is white, `--color-bg-global-inverse` is black. No light/dark mode system; just enumerated palettes.

## Image style

Two-track image language:
- **Editorial photography** — full-bleed retail interiors, on-the-ground store moments
- **Flat geometric illustration** — bottles, fruit, layered silhouettes

These two visual modes coexist. Photography grounds the research in real stores; illustration keeps the system from feeling stuffy.

**Council member portraits are the exception:** always B&W. This is partly aesthetic but mostly practical — executive headshots arrive with wildly inconsistent color grading, and forcing grayscale is the only way to make a grid of portraits hold together as one brand. Any marketing asset that uses council member headshots converts them to B&W.

## Working style

- **Ask before assuming.** The user has been clear that they want clarification questions before code, especially on visual decisions.
- **Don't take Figma screenshots via `get_screenshot`.** The user said it gums up their session context. Use `get_design_context` with `excludeScreenshot: true` and `get_variable_defs` for inspections.
- **Naming matches Figma paths.** Don't invent role-based names (`bg-surface-primary`) when Figma uses `bg/global/primary`.
- **Editorial restraint over visual maximalism.** When in doubt, less. Sharp corners, generous whitespace, type doing the heavy lifting.
- **WCAG AA contrast is a constraint, not a nice-to-have.** Any hover/disabled/secondary state should be checked. Math the ratios; don't guess.
- **Source of truth lives in `context/` Figma exports + the CSS files.** If a value drifts between them, fix it; don't create a third version.

## Build status (snapshot at handoff to GitHub)

**Done:**
- Color: primitives + semantic + theme cards + compact primitive palette
- Typography: @font-face declarations, 13 type classes, 3 type-family cards with download buttons
- Logos: 12 files, full lockup + mark grid, usage rules grid
- Hero + section intros: all copy approved by user
- Print stylesheet: basic — hides interactive elements, inverts logos for paper

**Pending (see NOTES.md):**
- Imagery curation (illustrations + stock photography exist; not yet sorted into the page)
- Logo min-size + clear-space values (using sensible defaults; brand team may revise)
- Font licensing confirmation (assumed redistributable; awaiting confirmation)
- BG/TEXT chip internal alignment in theme cards (paused mid-conversation — see NOTES.md)
- Font downloads as a single zip (currently sequential per-file; would need JSZip)
- Distribution / hosting strategy (likely GitHub Pages w/ Cloudflare Access, pending consult with SVP of Eng)
