# Notes — Open Threads & Pending Decisions

Running log of decisions made, open questions, and deferred work. Update as things resolve.

---

## Paused mid-conversation

### BG / TEXT chip internal alignment
**Status:** investigated, fix proposed, user paused to handle GitHub migration before applying.

Current `.copy-chip` (inside theme cards) uses `grid-template-columns: auto 1fr auto` — so the label column (col 1) auto-sizes to content. "BG" (~16px) and "TEXT" (~32px) are different widths, which causes the hex digits to start at different x-positions in the BG vs TEXT chip *within the same card*. Hex+icon spacing also varies because col 2 is `1fr`.

**Proposed fix** (not yet applied):
```css
.copy-chip {
  grid-template-columns: 40px auto auto;
  justify-content: start;
}
```
- 40px fixed label column fits "TEXT" comfortably
- Removes `1fr` slack → hex+icon group together with one consistent 8px gap
- Empty space accumulates on the right side of each chip (equal in both halves, since chip widths are equal)

User was also offered the alternative of "label left, slack middle, hex+icon anchored right." Not chosen yet.

**Next step:** confirm which variant to apply, then edit `layout.css`.

---

## Pending external inputs

### Logo min-size & clear-space values
**Status:** using sensible defaults; user is checking with their brand team.

Defaults applied on the page:
- Full lockup minimum 32px tall
- Mark minimum 24px tall
- Clear space = 1× the mark's height on all sides

When the brand team confirms (or corrects), update the usage-rules list in `index.html` under `.section--logos`.

### Font licensing
**Status:** user asked their coworker who acquired the licenses; awaiting confirmation that redistribution is allowed.

Current assumption: yes, fonts can be redistributed via direct download on the page. The font download buttons are wired up. If the answer comes back **no**, we replace the download buttons with a simple foundry credit line ("Tiempos by Klim Type Foundry · Graphik by Commercial Type") and remove the download flow.

### Imagery curation
**Status:** illustrations and stock photography exist locally (or in Box originally); not yet sorted into the page. User noted "a loooot of files."

Current state: dashed-border placeholders in the image section. Next step in a future session: curate a representative subset (a handful of editorial photos, a handful of illustrations, plus at least one B&W portrait to anchor the portrait-policy note) and replace the placeholders.

---

## Deferred technical work

### Font downloads as a single zip
**Status:** punted. Currently each font-family download triggers sequential per-file downloads (with a 200ms stagger to avoid browser parallel-download throttling). Functional but rough.

Better long-term: include [JSZip](https://stuk.github.io/jszip/) (small client lib, ~95KB minified) and bundle each family's weights into a single `.zip` download. Localized; no server needed.

### Distribution / hosting
**Status:** TBD. User plans to consult their SVP of Engineering.

Considerations:
- Page is intended for Jackson Spalding only — needs basic access control, not full public hosting
- GitHub Pages doesn't natively support password protection
- Reasonable options: (a) private repo + Cloudflare Pages with Access, (b) Netlify with site password, (c) signed/expiring S3 link

### Print / PDF output tuning
**Status:** basic print stylesheet exists in `layout.css` (`@media print`). Hides interactive elements (`.download-btn`, `.toast`, `.section__hint`), inverts the logo section for paper (black ink instead of black bg), avoids page breaks inside sections.

Not yet tuned for a specific page count or paper size. When the user is ready to ship a real PDF version, this will need iteration — likely page-size rules, font-size adjustments, possibly hiding the compact primitive palette (since the theme cards carry the showcase weight).

---

## Decisions locked in (for reference, no action)

- **Three-tier token architecture:** primitives → semantic → layout. Matches Figma file structure where possible. Don't reference raw primitives from layout CSS.
- **Naming style:** match Figma variable paths exactly (`--color-bg-global-primary`, not `--bg-surface-default`).
- **CSS file layout:** four files — primitives, semantic, typography, layout. JSON token files dropped; CSS is the source of truth for code.
- **Web font format:** .otf served directly via `@font-face` for both rendering and download. Skipped .woff2 conversion (not worth the build step for a one-pager).
- **Font weights wired into the page:** 7 weights actually used in the type styles (Tiempos Headline Light, Tiempos Text Regular, Graphik Regular/Italic, Graphik Medium, Graphik SemiBold/Italic). The download flow ships *all* weights per family so JS designers have the full set in their own tools, but the page only loads the 7 it renders.
- **Responsive type:** `clamp()` between Mobile (390px viewport) and Desktop (1440px) values. No numeric size labels under specimens — sample text resizes responsively as it would on a real site.
- **Color section structure:** themes are the showcase (top), primitives are a compact reference strip (bottom). User explicitly said pairings — "you can use this text on this bg" — are what's actually usable to JS, not raw ramps.
- **Hover state on copy chips:** subtle `--color-grey-000` (#EDEDED) fill, no color inversion. Verified WCAG AA contrast (~5.4:1 for the small "BG"/"TEXT" labels at 60% black opacity).
- **Sub-pixel rendering fix on theme cards:** `overflow: hidden` on `.theme-card` so child backgrounds can't paint over the card's border at non-integer pixel widths.
- **Logo section uses `--color-bg-global-inverse` (black) for the section background.** One "architecturally bold color block" moment for the page — restraint was the call for a first pass. Could swap to a brand color (deep blue, forest green) if a more vivid statement is wanted.
- **`technology` and `large-stores` themes share the same hex (#E8EBF8 / blue/000).** Confirmed intentional.
- **Copy distribution:** hybrid — short hero intro at the top + the rest of the design-system rationale distributed contextually next to each visual section. References list (CBRE, IEA, WGSN, etc.) was cut as too inside-baseball for a one-pager. "Credibility cues" sentence about retailer logos and direct quotes was cut.
- **Council member portraits:** B&W is mandatory. Note documented in the image section. Both aesthetic and practical (inconsistent color grading from executive headshots).
- **"What to avoid" callout placement:** inline at the bottom of the image section.

---

## Memory file note

Earlier memory files for this project live at:
```
~/.claude/projects/-Users-annagracerobinson-Library-CloudStorage-Box-Box-IfThen-Client---Project-Documentation-Coca-Cola-2026-CCRRC-4366-26-CCRRC-Retainer-Creative-Support-claude-working-folder/memory/
```

Those are tied to the **Box folder path**. After moving the repo to `~/Projects/ccrrc-design-system/` (or wherever), Claude Code will not auto-pick them up in a new session. CLAUDE.md (the file next to this one) is the portable replacement.

If you ever want to migrate the memory files: copy their contents into the new project's memory directory after the first session starts in the new location.
