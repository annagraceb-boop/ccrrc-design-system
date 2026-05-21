/* CCRRC Design System One-Pager · interactive layer
 * - Renders color themes (approved bg+text pairings) — the showcase
 * - Renders primitive color ramps — compact reference strip
 * - Click any [data-hex] element to copy its hex with toast feedback
 * - Font download buttons trigger per-family file batches
 */

const THEMES = [
  {
    group: "Light themes",
    description: "Black text on light backgrounds. Use across the bulk of editorial layouts and content cards.",
    themes: [
      { name: "bg-primary",   bg: "#FFFFFF", text: "#000000", note: "Default site ground" },
      { name: "bg-secondary", bg: "#F6F4F1", text: "#000000", note: "Cream / off-white ground" },
      { name: "Blue 100",     bg: "#BBC3EB", text: "#000000" },
      { name: "Blue 050",     bg: "#D2D7F1", text: "#000000" },
      { name: "Green 200",    bg: "#50D691", text: "#000000" },
      { name: "Green 050",    bg: "#93E6B4", text: "#000000" },
      { name: "Grey 050",     bg: "#DCDCDC", text: "#000000" },
      { name: "Yellow 400",   bg: "#FFE52B", text: "#000000" },
      { name: "Yellow 300",   bg: "#FCEC77", text: "#000000" },
      { name: "Yellow 200",   bg: "#FCF08F", text: "#000000" },
      { name: "Orange 100",   bg: "#FFC688", text: "#000000" },
      { name: "Orange 050",   bg: "#F6E6DA", text: "#000000" },
      { name: "Pink 050",     bg: "#F7E0E3", text: "#000000" },
    ],
  },
  {
    group: "Inverse themes",
    description: "White text on dark backgrounds. Use for impact sections, footers, and quote moments.",
    themes: [
      { name: "bg-inverse",   bg: "#000000", text: "#FFFFFF", note: "Inverse site ground" },
      { name: "Grey 500",     bg: "#141416", text: "#FFFFFF" },
      { name: "Grey 400",     bg: "#545757", text: "#FFFFFF" },
      { name: "Blue 600",     bg: "#1B2475", text: "#FFFFFF" },
      { name: "Blue 500",     bg: "#2936B0", text: "#FFFFFF" },
      { name: "Blue 400",     bg: "#3647EB", text: "#FFFFFF" },
      { name: "Blue · A11y",  bg: "#4F5FEE", text: "#FFFFFF" },
      { name: "Olive 400",    bg: "#7A7354", text: "#FFFFFF" },
      { name: "Green 600",    bg: "#004F2E", text: "#FFFFFF" },
      { name: "Green · A11y", bg: "#008347", text: "#FFFFFF" },
      { name: "Pink 500",     bg: "#A73A56", text: "#FFFFFF" },
      { name: "Pink 600",     bg: "#6D2635", text: "#FFFFFF" },
      { name: "Red 500",      bg: "#A6261C", text: "#FFFFFF" },
    ],
  },
  {
    group: "Topic & channel themes",
    description: "Soft tints assigned to specific research topics and retail channels. Always paired with black text.",
    themes: [
      { name: "People & culture",   bg: "#FDF5B3", text: "#000000", note: "Topic" },
      { name: "Shopper insights",   bg: "#FAF0E9", text: "#000000", note: "Topic" },
      { name: "Technology",         bg: "#E8EBF8", text: "#000000", note: "Topic" },
      { name: "Sustainability",     bg: "#E8F8ED", text: "#000000", note: "Topic" },
      { name: "Large stores",       bg: "#E8EBF8", text: "#000000", note: "Channel" },
      { name: "Convenience stores", bg: "#FCEEF2", text: "#000000", note: "Channel" },
    ],
  },
];

const COLOR_RAMPS = [
  { name: "Grey",   swatches: [
    { name: "000",  hex: "#EDEDED" }, { name: "050",  hex: "#DCDCDC" },
    { name: "100",  hex: "#BEBEBE" }, { name: "200",  hex: "#A4A6A8" },
    { name: "300",  hex: "#818387" }, { name: "400",  hex: "#545757" },
    { name: "500",  hex: "#141416" }, { name: "600",  hex: "#000000" },
    { name: "white", hex: "#FFFFFF" }, { name: "a11y", hex: "#727575" },
  ]},
  { name: "Blue",   swatches: [
    { name: "000",  hex: "#E8EBF8" }, { name: "050",  hex: "#D2D7F1" },
    { name: "100",  hex: "#BBC3EB" }, { name: "200",  hex: "#A2AFE9" },
    { name: "300",  hex: "#717ACF" }, { name: "400",  hex: "#3647EB" },
    { name: "500",  hex: "#2936B0" }, { name: "600",  hex: "#1B2475" },
    { name: "a11y", hex: "#4F5FEE" },
  ]},
  { name: "Green",  swatches: [
    { name: "000",  hex: "#E8F8ED" }, { name: "050",  hex: "#93E6B4" },
    { name: "100",  hex: "#70E0A3" }, { name: "200",  hex: "#50D691" },
    { name: "300",  hex: "#00A95C" }, { name: "400",  hex: "#19975D" },
    { name: "500",  hex: "#397E58" }, { name: "600",  hex: "#004F2E" },
    { name: "a11y", hex: "#008347" },
  ]},
  { name: "Yellow", swatches: [
    { name: "000",  hex: "#FFFCEC" }, { name: "050",  hex: "#FEFAD8" },
    { name: "100",  hex: "#FDF5B3" }, { name: "200",  hex: "#FCF08F" },
    { name: "300",  hex: "#FCEC77" }, { name: "400",  hex: "#FFE52B" },
    { name: "500",  hex: "#B49F29" }, { name: "600",  hex: "#645A00" },
  ]},
  { name: "Orange", swatches: [
    { name: "000",  hex: "#FAF0E9" }, { name: "050",  hex: "#F6E6DA" },
    { name: "100",  hex: "#FFC688" }, { name: "200",  hex: "#FFB575" },
    { name: "300",  hex: "#FF9955" }, { name: "400",  hex: "#FF883E" },
    { name: "500",  hex: "#B25C2E" }, { name: "600",  hex: "#783D21" },
  ]},
  { name: "Red",    swatches: [
    { name: "000",  hex: "#FCEEF2" }, { name: "050",  hex: "#FFB8CA" },
    { name: "100",  hex: "#FF8DA3" }, { name: "200",  hex: "#FC6E83" },
    { name: "300",  hex: "#F15006" }, { name: "400",  hex: "#D2515E" },
    { name: "500",  hex: "#A6261C" }, { name: "600",  hex: "#701A12" },
  ]},
  { name: "Pink",   swatches: [
    { name: "000",  hex: "#FBF0F1" }, { name: "050",  hex: "#F7E0E3" },
    { name: "100",  hex: "#F9BFC6" }, { name: "200",  hex: "#F598AA" },
    { name: "300",  hex: "#E6708C" }, { name: "400",  hex: "#EF3F6B" },
    { name: "500",  hex: "#A73A56" }, { name: "600",  hex: "#6D2635" },
  ]},
  { name: "Olive",  swatches: [
    { name: "000",  hex: "#F1EFEA" }, { name: "050",  hex: "#C7C0AA" },
    { name: "100",  hex: "#AFA189" }, { name: "200",  hex: "#A29681" },
    { name: "300",  hex: "#968C79" }, { name: "400",  hex: "#7A7354" },
    { name: "500",  hex: "#524D38" }, { name: "600",  hex: "#29261C" },
    { name: "bg",   hex: "#F6F4F1" },
  ]},
  { name: "Accessibility variants", swatches: [
    { name: "Red",    hex: "#D83C00" },
    { name: "Orange", hex: "#DF6547" },
  ]},
];

const FONT_FILES = {
  "tiempos-headline": [
    "TiemposHeadline-Black.otf", "TiemposHeadline-BlackItalic.otf",
    "TiemposHeadline-Bold.otf", "TiemposHeadline-BoldItalic.otf",
    "TiemposHeadline-Light.otf", "TiemposHeadline-LightItalic.otf",
    "TiemposHeadline-Medium.otf", "TiemposHeadline-MediumItalic.otf",
    "TiemposHeadline-Regular.otf", "TiemposHeadline-RegularItalic.otf",
    "TiemposHeadline-Semibold.otf", "TiemposHeadline-SemiboldItalic.otf",
  ],
  "tiempos-text": [
    "TiemposText-Bold.otf", "TiemposText-BoldItalic.otf",
    "TiemposText-Medium.otf", "TiemposText-MediumItalic.otf",
    "TiemposText-Regular.otf", "TiemposText-RegularItalic.otf",
    "TiemposText-Semibold.otf", "TiemposText-SemiboldItalic.otf",
  ],
  "graphik": [
    "Graphik-Black.otf", "Graphik-BlackItalic.otf",
    "Graphik-Bold.otf", "Graphik-BoldItalic.otf",
    "Graphik-Extralight.otf", "Graphik-ExtralightItalic.otf",
    "Graphik-Light.otf", "Graphik-LightItalic.otf",
    "Graphik-Medium.otf", "Graphik-MediumItalic.otf",
    "Graphik-Regular.otf", "Graphik-RegularItalic.otf",
    "Graphik-Semibold.otf", "Graphik-SemiboldItalic.otf",
    "Graphik-Super.otf", "Graphik-SuperItalic.otf",
    "Graphik-Thin.otf", "Graphik-ThinItalic.otf",
  ],
};

const FONT_FOLDER_BY_KEY = {
  "tiempos-headline": "Tiempos Headline",
  "tiempos-text":     "Tiempos Text",
  "graphik":          "Graphik",
};


/* ─── Reusable copy icon ───────────────────────────────────────────── */

const COPY_ICON_SVG = `
<svg class="copy-icon" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
  <rect x="5" y="3" width="8" height="9.5" rx="0.5"/>
  <path d="M3.5 5.5v7c0 .55.45 1 1 1h6.5"/>
</svg>`.trim();


/* ─── Render themes (showcase) ─────────────────────────────────────── */

function renderThemes() {
  const root = document.getElementById("theme-groups");
  if (!root) return;

  for (const group of THEMES) {
    const groupEl = document.createElement("div");
    groupEl.className = "theme-group";

    const head = document.createElement("div");
    head.className = "theme-group__head";
    head.innerHTML = `
      <h3 class="type-h5 theme-group__title">${group.group}</h3>
      <p class="type-body theme-group__desc">${group.description}</p>
    `;
    groupEl.appendChild(head);

    const grid = document.createElement("div");
    grid.className = "theme-grid";

    for (const theme of group.themes) {
      const card = document.createElement("article");
      card.className = "theme-card";

      // Sample area: theme bg + text color, with a serif "Aa" sample
      const sample = document.createElement("div");
      sample.className = "theme-card__sample";
      sample.style.background = theme.bg;
      sample.style.color = theme.text;
      sample.innerHTML = `
        <p class="theme-card__sample-headline">Aa</p>
        <div class="theme-card__sample-meta">
          <p class="theme-card__name">${theme.name}</p>
          ${theme.note ? `<p class="theme-card__note">${theme.note}</p>` : ""}
        </div>
      `;
      card.appendChild(sample);

      // Copy chips: bg + text hexes
      const chips = document.createElement("div");
      chips.className = "theme-card__chips";
      chips.innerHTML = `
        <button class="copy-chip" type="button" data-hex="${theme.bg}" aria-label="Copy background hex ${theme.bg}">
          <span class="copy-chip__label">BG</span>
          <span class="copy-chip__hex">${theme.bg}</span>
          ${COPY_ICON_SVG}
        </button>
        <button class="copy-chip" type="button" data-hex="${theme.text}" aria-label="Copy text hex ${theme.text}">
          <span class="copy-chip__label">TEXT</span>
          <span class="copy-chip__hex">${theme.text}</span>
          ${COPY_ICON_SVG}
        </button>
      `;
      card.appendChild(chips);

      grid.appendChild(card);
    }

    groupEl.appendChild(grid);
    root.appendChild(groupEl);
  }
}


/* ─── Render primitive palette (compact reference) ─────────────────── */

function renderPrimitives() {
  const root = document.getElementById("primitive-ramps");
  if (!root) return;

  for (const ramp of COLOR_RAMPS) {
    const rampEl = document.createElement("div");
    rampEl.className = "primitive-ramp";

    const label = document.createElement("p");
    label.className = "type-caption primitive-ramp__label";
    label.textContent = ramp.name;
    rampEl.appendChild(label);

    const row = document.createElement("div");
    row.className = "primitive-ramp__row";

    for (const swatch of ramp.swatches) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "primitive-chip";
      btn.dataset.hex = swatch.hex;
      btn.setAttribute("aria-label", `Copy ${ramp.name} ${swatch.name} hex ${swatch.hex}`);
      btn.title = `${swatch.hex} · click to copy`;
      btn.innerHTML = `
        <span class="primitive-chip__color" style="background:${swatch.hex}"></span>
        <span class="primitive-chip__step">${swatch.name}</span>
        <span class="primitive-chip__hex">${swatch.hex}</span>
        ${COPY_ICON_SVG}
      `;
      row.appendChild(btn);
    }

    rampEl.appendChild(row);
    root.appendChild(rampEl);
  }
}


/* ─── Copy-to-clipboard (delegated) ────────────────────────────────── */

const toast = document.getElementById("toast");
let toastTimeoutId = null;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  toast.setAttribute("data-visible", "true");
  clearTimeout(toastTimeoutId);
  toastTimeoutId = setTimeout(() => {
    toast.removeAttribute("data-visible");
    setTimeout(() => { toast.hidden = true; }, 200);
  }, 1500);
}

async function copyHex(hex) {
  try {
    await navigator.clipboard.writeText(hex);
    showToast(`${hex} copied`);
  } catch {
    // Fallback for file:// origins or older browsers without clipboard permission
    const tmp = document.createElement("textarea");
    tmp.value = hex;
    document.body.appendChild(tmp);
    tmp.select();
    try {
      document.execCommand("copy");
      showToast(`${hex} copied`);
    } catch {
      showToast("Copy failed");
    }
    document.body.removeChild(tmp);
  }
}

function bindCopyClicks() {
  document.addEventListener("click", (e) => {
    const target = e.target.closest("[data-hex]");
    if (!target) return;
    copyHex(target.dataset.hex);
  });
}


/* ─── Font downloads ───────────────────────────────────────────────── */

function bindFontDownloads() {
  document.querySelectorAll('[data-download="fonts"]').forEach((btn) => {
    btn.addEventListener("click", () => {
      const family = btn.dataset.family;
      const files = FONT_FILES[family];
      const folder = FONT_FOLDER_BY_KEY[family];
      if (!files || !folder) return;

      // Sequential per-file downloads. A real zip would need server support
      // or a client lib like JSZip — punted for now.
      files.forEach((file, i) => {
        setTimeout(() => {
          const a = document.createElement("a");
          a.href = `assets/fonts/${folder}/${file}`;
          a.download = file;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        }, i * 200);
      });

      showToast(`Downloading ${files.length} ${folder} files…`);
    });
  });
}


/* ─── Init ─────────────────────────────────────────────────────────── */

document.addEventListener("DOMContentLoaded", () => {
  renderThemes();
  renderPrimitives();
  bindCopyClicks();
  bindFontDownloads();
});
