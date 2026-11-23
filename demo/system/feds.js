/* ============================================================
   Future Echo Design System — FEDS v1.0 as code
   Source: docs/05-design/stage-3-visual-design-system/3.1 – 3.4

   Every number in Stage 3 lives here exactly once. The CSS in
   ../styles/tokens.css is checked against this file by
   system.test.mjs, the spec page renders from it, and the six
   components are built with inline styles from the same tokens.

   No DOM, no browser APIs: this module runs in Node and in the page.
   ============================================================ */

/* ---------------- color ---------------- */

export const COLORS = {
  void: "#05070d",
  space: "#0b1020",
  echo: "#161a24",
  echoWarm: "#241c18",
  possibility: "#6ee7ff",
  becoming: "#c084fc",
  courage: "#ffd166",
  waiting: "#6b7280",
  warning: "#ff7a7a",
};

/** Text colors are alpha over the surface, as the CSS defines them. */
export const INK = {
  ink1: { rgb: "238,244,255", alpha: 0.95, use: "primary text" },
  ink2: { rgb: "203,214,233", alpha: 0.68, use: "body, secondary" },
  ink3: { rgb: "170,182,205", alpha: 0.72, use: "meta, eyebrows, placeholders" },
};

export const GLOWS = {
  cyan: { rgb: "110,231,255", alpha: 0.34 },
  violet: { rgb: "192,132,252", alpha: 0.3 },
  gold: { rgb: "255,209,102", alpha: 0.35 },
  warm: { rgb: "255,214,170", alpha: 0.28 },
};

export const GLASS = { blur: 18, opacity: 0.08, border: 0.1 };

/* ---------------- space ---------------- */

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  "2xl": 48,
  "3xl": 64,
  "4xl": 96,
  "5xl": 128,
};

/**
 * 3.2 sets two rules the token scale alone cannot express:
 * a 128px floor between story sections, and 200–320px at chapter
 * transitions. Both are multiples of 8, so they stay on the scale.
 */
export const NARRATIVE_SPACE = { section: 128, cinema: 200, cinemaLarge: 320 };

/* ---------------- type ---------------- */

export const TYPE = {
  hero: { size: 96, weight: 600, lineHeight: 0.95, font: "display", maxWords: 12 },
  chapter: { size: 64, weight: 600, lineHeight: 1.02, font: "display", maxWords: 12 },
  scene: { size: 40, weight: 500, lineHeight: 1.15, font: "display", maxWords: 12 },
  bodyLarge: { size: 24, weight: 400, lineHeight: 1.55, font: "body", maxWords: 12 },
  body: { size: 18, weight: 400, lineHeight: 1.6, font: "body", maxWords: 12 },
  meta: { size: 14, weight: 400, lineHeight: 1.5, font: "body", maxWords: 12 },
};

export const TYPE_RULES = { maxMeasure: 60, narrationMaxLines: 3, minBody: 18 };

export const FONTS = {
  display: '"Clash Display", "Sora", "Segoe UI", system-ui, sans-serif',
  body: '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif',
  serif: '"Instrument Serif", Georgia, "Times New Roman", serif',
  hand: '"Caveat", "Segoe Script", cursive',
};

/* ---------------- shape ---------------- */

export const RADIUS = { sm: 20, md: 22, lg: 24, xl: 28, full: 999 };
export const SHAPE = { minPanel: 20, maxPanel: 28, node: "50%" };

/* ---------------- grid ---------------- */

export const GRID = {
  desktop: { columns: 12, margin: 96, gutter: 24, max: 1440, min: 1280, maxViewport: 1920 },
  tablet: { min: 768, max: 1279 },
  mobile: { columns: 4, margin: 24, gutter: 16, min: 360, max: 767 },
};

/* ---------------- motion ---------------- */

/**
 * 3.4 defines five engineering tokens as ranges. `value` is the point
 * inside the range the build uses; 3.2's four names map onto it.
 */
export const MOTION = {
  xs: { min: 150, max: 200, value: 200, use: "hover, focus, press", state: "User" },
  sm: { min: 300, max: 500, value: 400, use: "selection, chip state", state: "User" },
  md: { min: 700, max: 1200, value: 900, use: "scene entrance, narrative beats", state: "Narrative" },
  lg: { min: 1500, max: 2500, value: 1600, use: "chapter transition", state: "Narrative" },
  xl: { min: 3000, max: 8000, value: 3200, use: "Fracture, Echo arrival, letter reveal", state: "Narrative" },
};

/** 3.2's four-step vocabulary, mapped onto the five FEMS tokens. */
export const MOTION_ALIASES = {
  Small: { token: "xs", ms: 200 },
  Medium: { token: "sm", ms: 400 },
  Large: { token: "md", ms: 900 },
  Epic: { token: "xl", ms: 3200 },
};

export const EASES = {
  out: "cubic-bezier(0.16, 1, 0.3, 1)",
  inOut: "cubic-bezier(0.65, 0, 0.35, 1)",
  cinema: "cubic-bezier(0.7, 0, 0.2, 1)",
};

/** 3.4 four emotional motion states. */
export const MOTION_STATES = {
  Drift: { meaning: "Possibility", emotion: "Wonder", layer: 1 },
  Flow: { meaning: "Becoming", emotion: "Momentum", layer: 2 },
  Fracture: { meaning: "Choice", emotion: "Awe", layer: 3 },
  Stillness: { meaning: "Reflection", emotion: "Humanity", layer: 4 },
};

export const MOTION_LAYERS = {
  1: { name: "Cosmic", velocity: "very slow", active: "always" },
  2: { name: "Identity", velocity: "slow, reactive", active: "after inputs" },
  3: { name: "Narrative", velocity: "medium to epic", active: "chapter changes" },
  4: { name: "User", velocity: "fast", active: "on interaction" },
};

/**
 * The signature sequences run longer than any single token. A hero is a
 * composition of beats, and each beat must fit a token; the sum must land
 * inside the runtime 3.4 documents for that moment.
 */
export const MOTION_HEROES = [
  {
    id: "fracture",
    title: "The Fracture",
    runtime: [12000, 18000],
    judge: "Whoa.",
    beats: [
      { label: "micro-vibrations", ms: 900, token: "md" },
      { label: "light rises", ms: 1600, token: "lg" },
      { label: "lines break", ms: 400, token: "sm" },
      { label: "collapse inward", ms: 1600, token: "lg" },
      { label: "silence", ms: 2500, token: "lg" },
      { label: "singularity", ms: 900, token: "md" },
      { label: "universe tears", ms: 3200, token: "xl" },
      { label: "three futures emerge", ms: 3200, token: "xl" },
    ],
  },
  {
    id: "forgotten-future",
    title: "Forgotten Future emerging",
    runtime: [1500, 2500],
    judge: "That's emotional.",
    beats: [{ label: "emerges from distance", ms: 1600, token: "lg" }],
  },
  {
    id: "echo-turn",
    title: "The Echo turn",
    runtime: [10000, 15000],
    judge: "That felt human.",
    beats: [
      { label: "single glow", ms: 1600, token: "lg" },
      { label: "silhouette", ms: 1600, token: "lg" },
      { label: "window", ms: 1600, token: "lg" },
      { label: "chair", ms: 900, token: "md" },
      { label: "echo visible", ms: 1600, token: "lg" },
      { label: "turns", ms: 2500, token: "lg" },
      { label: "eye line", ms: 900, token: "md" },
      { label: "first words", ms: 900, token: "md" },
    ],
  },
  {
    id: "letter",
    title: "The letter unfolding",
    runtime: [8000, 10000],
    judge: "I want to read this.",
    beats: [
      { label: "cosmos freezes", ms: 1600, token: "lg" },
      { label: "fragment forms", ms: 900, token: "md" },
      { label: "fragment unfolds", ms: 1600, token: "lg" },
      { label: "particles emerge", ms: 1600, token: "lg" },
      { label: "ink appears", ms: 2500, token: "lg" },
      { label: "first sentence", ms: 1600, token: "lg" },
    ],
  },
  {
    id: "promise",
    title: "Promise becoming a star",
    runtime: [6000, 8000],
    judge: "I created that.",
    beats: [
      { label: "words become light", ms: 900, token: "md" },
      { label: "light becomes connections", ms: 1600, token: "lg" },
      { label: "connections become star", ms: 1600, token: "lg" },
      { label: "star ignites", ms: 2500, token: "lg" },
    ],
  },
];

export const PERF_BUDGET = {
  desktop: { fps: 60, particles: [2000, 4000], canvases: 1 },
  mobile: { fps: [45, 60], particles: [500, 1000], canvases: 1 },
};

/** 3.2: hover may never scale past 1.03. */
export const HOVER_SCALE_MAX = 1.03;

/* ---------------- 3.2 six components ---------------- */

export const COMPONENTS = [
  {
    id: "C01",
    name: "Future Node",
    rule: "Diameter 48–96px, varies by importance; circular",
    constraints: { minDiameter: 48, maxDiameter: 96, radius: "50%" },
    states: ["default", "hover", "active", "chosen", "fading"],
  },
  {
    id: "C02",
    name: "Constellation Link",
    rule: "1–2px, never thicker; animated flow",
    constraints: { minThickness: 1, maxThickness: 2 },
    states: ["default", "flowing", "breaking", "broken"],
  },
  {
    id: "C03",
    name: "Chapter Card",
    rule: "320–420px; used sparingly, never a dashboard grid",
    constraints: { minWidth: 320, maxWidth: 420 },
    states: ["default", "hover", "chosen"],
  },
  {
    id: "C04",
    name: "Echo Dialogue Panel",
    rule: "One statement visible; no bubbles, no avatar, no chrome",
    constraints: { maxStatements: 1, bubbles: 0 },
    states: ["speaking", "listening"],
  },
  {
    id: "C05",
    name: "Letter",
    rule: "720px max width, full width on mobile; paper, ink, particle fade",
    constraints: { maxWidth: 720, mobile: "100%" },
    states: ["sealed", "unfolding", "read"],
  },
  {
    id: "C06",
    name: "Promise Input",
    rule: "640px, single sentence, not a textarea; words illuminate the constellation",
    constraints: { width: 640, multiline: false },
    states: ["empty", "typing", "valid", "sealed"],
  },
];

/* ---------------- color maths ---------------- */

export function hexToRgb(hex) {
  const value = String(hex).replace("#", "");
  const full = value.length === 3 ? value.split("").map((c) => c + c).join("") : value;
  const int = Number.parseInt(full, 16);
  return { r: (int >> 16) & 255, g: (int >> 8) & 255, b: int & 255 };
}

export function rgbString(rgb, alpha = 1) {
  return alpha >= 1 ? `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` : `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
}

function channel(value) {
  const srgb = value / 255;
  return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
}

export function luminance({ r, g, b }) {
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/** Alpha-composite an ink over an opaque surface. */
export function blend(inkRgb, alpha, surfaceRgb) {
  const parse = (value) =>
    typeof value === "string" ? { r: 0, g: 0, b: 0, ...Object.fromEntries(value.split(",").map((part, index) => [["r", "g", "b"][index], Number(part.trim())])) } : value;
  const ink = parse(inkRgb);
  return {
    r: Math.round(alpha * ink.r + (1 - alpha) * surfaceRgb.r),
    g: Math.round(alpha * ink.g + (1 - alpha) * surfaceRgb.g),
    b: Math.round(alpha * ink.b + (1 - alpha) * surfaceRgb.b),
  };
}

export function contrastRatio(a, b) {
  const l1 = luminance(a);
  const l2 = luminance(b);
  const [light, dark] = l1 >= l2 ? [l1, l2] : [l2, l1];
  return (light + 0.05) / (dark + 0.05);
}

export const AA_NORMAL = 4.5;
export const AA_LARGE = 3;

/** Large text is ≥24px, or ≥18.66px bold — 3.2 sets 18px body, so it is not large. */
export function isLargeText(px, weight = 400) {
  return px >= 24 || (px >= 18.66 && weight >= 700);
}

/* ---------------- audits ---------------- */

const ok = () => ({ ok: true, problems: [], checks: 0 });

export function auditContrast() {
  const result = ok();
  const surfaces = { void: COLORS.void, space: COLORS.space, echo: COLORS.echo };

  for (const [surfaceName, surfaceHex] of Object.entries(surfaces)) {
    const surface = hexToRgb(surfaceHex);
    for (const [inkName, ink] of Object.entries(INK)) {
      const text = blend(ink.rgb, ink.alpha, surface);
      const ratio = contrastRatio(text, surface);
      result.checks += 1;
      if (ratio < AA_NORMAL) {
        result.ok = false;
        result.problems.push(`${inkName} on ${surfaceName}: ${ratio.toFixed(2)}:1, needs ${AA_NORMAL}:1`);
      }
    }
  }

  // Meaning colors carry text on buttons and tags: check them as text too.
  for (const name of ["possibility", "becoming", "courage", "waiting", "warning"]) {
    const ratio = contrastRatio(hexToRgb(COLORS[name]), hexToRgb(COLORS.void));
    result.checks += 1;
    if (ratio < AA_LARGE) {
      result.ok = false;
      result.problems.push(`${name} on void: ${ratio.toFixed(2)}:1, needs ${AA_LARGE}:1 for large text`);
    }
  }

  return result;
}

export function contrastTable() {
  const surfaces = { void: COLORS.void, space: COLORS.space, echo: COLORS.echo };
  const rows = [];
  for (const [surfaceName, surfaceHex] of Object.entries(surfaces)) {
    const surface = hexToRgb(surfaceHex);
    for (const [inkName, ink] of Object.entries(INK)) {
      const ratio = contrastRatio(blend(ink.rgb, ink.alpha, surface), surface);
      rows.push({
        ink: inkName,
        surface: surfaceName,
        ratio: Number(ratio.toFixed(2)),
        pass: ratio >= AA_NORMAL,
        hex: `#${[blend(ink.rgb, ink.alpha, surface)].map((c) => [c.r, c.g, c.b].map((v) => v.toString(16).padStart(2, "0")).join("")).join("")}`,
      });
    }
  }
  return rows;
}

export function auditSpacing() {
  const result = ok();
  for (const [name, value] of Object.entries(SPACING)) {
    result.checks += 1;
    if (value % 4 !== 0) {
      result.ok = false;
      result.problems.push(`space ${name} = ${value}px is off the 4px base`);
    }
  }
  const values = Object.values(SPACING);
  for (let index = 1; index < values.length; index += 1) {
    result.checks += 1;
    if (values[index] <= values[index - 1]) {
      result.ok = false;
      result.problems.push(`space scale is not ascending at ${values[index]}px`);
    }
  }
  result.checks += 1;
  if (Math.max(...values) < NARRATIVE_SPACE.section) {
    result.ok = false;
    result.problems.push("no spacing token reaches the 128px section floor");
  }
  for (const [name, value] of Object.entries(NARRATIVE_SPACE)) {
    result.checks += 1;
    if (value % 8 !== 0) {
      result.ok = false;
      result.problems.push(`narrative space ${name} = ${value}px is off the 8pt scale`);
    }
  }
  result.checks += 1;
  if (NARRATIVE_SPACE.cinema < 200 || NARRATIVE_SPACE.cinemaLarge > 320) {
    result.ok = false;
    result.problems.push("cinematic spacing left the documented 200–320px band");
  }
  return result;
}

export function auditType() {
  const result = ok();
  const sizes = Object.values(TYPE).map((style) => style.size);
  for (const [name, style] of Object.entries(TYPE)) {
    result.checks += 1;
    if (!(style.size > 0)) {
      result.ok = false;
      result.problems.push(`${name} has no size`);
    }
    result.checks += 1;
    if (style.maxWords > 12) {
      result.ok = false;
      result.problems.push(`${name} allows more than 12 words in a heading`);
    }
  }
  for (let index = 1; index < sizes.length; index += 1) {
    result.checks += 1;
    if (sizes[index] >= sizes[index - 1]) {
      result.ok = false;
      result.problems.push(`type scale is not descending at ${sizes[index]}px`);
    }
  }
  result.checks += 1;
  if (TYPE.body.size < TYPE_RULES.minBody) {
    result.ok = false;
    result.problems.push("body text is below 18px");
  }
  result.checks += 1;
  if (TYPE_RULES.maxMeasure > 60) {
    result.ok = false;
    result.problems.push("paragraph measure exceeds 60 characters");
  }
  return result;
}

export function auditMotion() {
  const result = ok();
  for (const [name, token] of Object.entries(MOTION)) {
    result.checks += 1;
    if (token.value < token.min || token.value > token.max) {
      result.ok = false;
      result.problems.push(`motion ${name} = ${token.value}ms is outside ${token.min}–${token.max}ms`);
    }
  }
  for (const [name, alias] of Object.entries(MOTION_ALIASES)) {
    const token = MOTION[alias.token];
    result.checks += 1;
    if (!token) {
      result.ok = false;
      result.problems.push(`3.2 motion "${name}" points at a token that does not exist`);
      continue;
    }
    if (alias.ms < token.min || alias.ms > token.max) {
      result.ok = false;
      result.problems.push(`3.2 motion "${name}" (${alias.ms}ms) does not fit token ${alias.token}`);
    }
  }
  for (const hero of MOTION_HEROES) {
    let total = 0;
    for (const beat of hero.beats) {
      const token = MOTION[beat.token];
      total += beat.ms;
      result.checks += 1;
      if (!token || beat.ms < token.min || beat.ms > token.max) {
        result.ok = false;
        result.problems.push(`hero "${hero.id}" beat "${beat.label}" ${beat.ms}ms does not fit token ${beat.token}`);
      }
    }
    result.checks += 1;
    if (total < hero.runtime[0] || total > hero.runtime[1]) {
      result.ok = false;
      result.problems.push(`hero "${hero.id}" beats total ${total}ms, documented ${hero.runtime.join("–")}ms`);
    }
  }
  return result;
}

export function auditShape() {
  const result = ok();
  for (const [name, value] of Object.entries(RADIUS)) {
    result.checks += 1;
    if (name !== "full" && (value < SHAPE.minPanel || value > SHAPE.maxPanel)) {
      result.ok = false;
      result.problems.push(`radius ${name} = ${value}px is outside the 20–28px panel band`);
    }
  }
  for (const component of COMPONENTS) {
    const c = component.constraints;
    if (c.minDiameter !== undefined) {
      result.checks += 1;
      if (c.minDiameter < 48 || c.maxDiameter > 96 || c.radius !== "50%") {
        result.ok = false;
        result.problems.push(`${component.id} node outside 48–96px or not circular`);
      }
    }
    if (c.maxThickness !== undefined) {
      result.checks += 1;
      if (c.minThickness < 1 || c.maxThickness > 2) {
        result.ok = false;
        result.problems.push(`${component.id} link thicker than 2px`);
      }
    }
  }
  return result;
}

export function auditGrid() {
  const result = ok();
  result.checks += 1;
  if (GRID.desktop.columns !== 12 || GRID.mobile.columns !== 4) {
    result.ok = false;
    result.problems.push("grid is not 12 desktop / 4 mobile");
  }
  result.checks += 1;
  if (GRID.desktop.margin !== 96 || GRID.desktop.gutter !== 24) {
    result.ok = false;
    result.problems.push("desktop margins/gutters drifted from 96/24");
  }
  result.checks += 1;
  if (GRID.mobile.margin !== 24 || GRID.mobile.gutter !== 16) {
    result.ok = false;
    result.problems.push("mobile margins/gutters drifted from 24/16");
  }
  result.checks += 1;
  if (PERF_BUDGET.desktop.canvases !== 1 || PERF_BUDGET.mobile.canvases !== 1) {
    result.ok = false;
    result.problems.push("more than one canvas per viewport");
  }
  return result;
}

export function auditAll() {
  const audits = {
    contrast: auditContrast(),
    spacing: auditSpacing(),
    type: auditType(),
    motion: auditMotion(),
    shape: auditShape(),
    grid: auditGrid(),
  };
  const problems = Object.entries(audits).flatMap(([name, audit]) => audit.problems.map((problem) => `[${name}] ${problem}`));
  return {
    ok: problems.length === 0,
    problems,
    checks: Object.values(audits).reduce((sum, audit) => sum + audit.checks, 0),
    audits,
  };
}

/* ---------------- component builders ---------------- */

const px = (value) => `${value}px`;

/**
 * The six components, built from the tokens above. Used by the spec page
 * and by anything that needs a component outside the journey's own CSS.
 */
export const render = {
  futureNode({ size = 72, color = "possibility", state = "default", label = "Dream" } = {}) {
    const tint = COLORS[color] || COLORS.possibility;
    const chosen = state === "chosen";
    const fading = state === "fading";
    const hover = state === "hover";
    const active = state === "active";
    const opacity = fading ? 0.28 : 1;
    const glow = chosen || active ? 0.55 : hover ? 0.42 : 0.24;
    return `<span class="feds-node" data-state="${state}" title="${label}" style="
      display:inline-grid;place-items:center;width:${px(size)};height:${px(size)};
      border-radius:50%;opacity:${opacity};
      background:radial-gradient(circle at 42% 38%, #fff 0%, ${tint} 34%, transparent 72%);
      box-shadow:0 0 ${px(chosen ? 64 : 44)} rgba(${hexToRgb(tint).r},${hexToRgb(tint).g},${hexToRgb(tint).b},${glow});
      transition:all ${MOTION.xs.value}ms ${EASES.out};
      ${chosen ? `outline:1px solid rgba(${hexToRgb(tint).r},${hexToRgb(tint).g},${hexToRgb(tint).b},0.5);outline-offset:6px;` : ""}
    "></span>`;
  },

  constellationLink({ width = 240, state = "default" } = {}) {
    const thickness = state === "breaking" || state === "broken" ? 1 : 1.5;
    const color = state === "broken" ? COLORS.waiting : COLORS.possibility;
    const dashed = state === "broken" ? "dashed" : "solid";
    return `<span class="feds-link" data-state="${state}" aria-hidden="true" style="
      display:inline-block;width:${px(width)};height:${px(Math.max(2, thickness))};
      border-top:${px(Math.ceil(thickness))} ${dashed} rgba(${hexToRgb(color).r},${hexToRgb(color).g},${hexToRgb(color).b},${state === "broken" ? 0.22 : 0.6});
      box-shadow:0 0 ${px(thickness * 8)} rgba(${hexToRgb(color).r},${hexToRgb(color).g},${hexToRgb(color).b},0.3);
      ${state === "flowing" ? "animation:feds-flow 6s linear infinite;" : ""}
    "></span>`;
  },

  chapterCard({ title = "The Familiar", meta = "Future 01", state = "default", width = 360 } = {}) {
    const clamped = Math.min(420, Math.max(320, width));
    const hover = state === "hover";
    const chosen = state === "chosen";
    return `<article class="feds-card" data-state="${state}" style="
      width:min(${px(clamped)}, 100%);padding:${px(SPACING.lg)};
      border-radius:${px(RADIUS.xl)};border:1px solid rgba(255,255,255,${chosen ? 0.22 : 0.1});
      background:rgba(255,255,255,${hover || chosen ? 0.1 : GLASS.opacity});
      -webkit-backdrop-filter:blur(${GLASS.blur}px);backdrop-filter:blur(${GLASS.blur}px);
      box-shadow:${chosen ? `0 0 56px ${`rgba(110,231,255,0.2)`}` : "none"};
      transition:all ${MOTION.sm.value}ms ${EASES.out};
    ">
      <p style="margin:0;font:400 ${TYPE.meta.size}px/1.5 ${FONTS.body};letter-spacing:.16em;text-transform:uppercase;color:rgba(170,182,205,${INK.ink3.alpha})">${meta}</p>
      <h3 style="margin:${px(SPACING.sm)} 0 0;font:500 ${TYPE.scene.size}px/1.15 ${FONTS.display};letter-spacing:-.02em;color:rgba(238,244,255,${INK.ink1.alpha})">${title}</h3>
      <div style="margin-top:${px(SPACING.lg)}">${render.constellationLink({ width: clamped - SPACING.lg * 2 })}</div>
    </article>`;
  },

  echoPanel({ line = "I've been waiting for you.", state = "speaking" } = {}) {
    return `<figure class="feds-echo" data-state="${state}" style="
      margin:0;max-width:${px(640)};padding:${px(SPACING.xl)} 0;border:0;background:none;
    ">
      <blockquote style="margin:0;font:400 ${TYPE.bodyLarge.size}px/1.5 ${FONTS.serif};color:rgba(238,244,255,${INK.ink1.alpha});text-wrap:pretty">
        ${line}
      </blockquote>
      <figcaption style="margin-top:${px(SPACING.md)};font:400 ${TYPE.meta.size}px/1.5 ${FONTS.body};letter-spacing:.16em;text-transform:uppercase;color:rgba(170,182,205,${INK.ink3.alpha})">
        ${state === "speaking" ? "The Echo" : "Listening"}
      </figcaption>
    </figure>`;
  },

  letter({ state = "read" } = {}) {
    return `<article class="feds-letter" data-state="${state}" style="
      width:min(720px, 100%);padding:${px(SPACING["3xl"])} ${px(SPACING["2xl"])};
      border-radius:${px(RADIUS.sm)};border:1px solid rgba(255,255,255,${GLASS.border});
      background:linear-gradient(180deg, rgba(255,255,255,.09), rgba(255,255,255,.05));
      -webkit-backdrop-filter:blur(${GLASS.blur}px);backdrop-filter:blur(${GLASS.blur}px);
      color:rgba(238,244,255,${INK.ink1.alpha});
    ">
      <p style="margin:0 0 ${px(SPACING.md)};font:400 ${TYPE.meta.size}px/1.5 ${FONTS.body};letter-spacing:.2em;text-transform:uppercase;color:rgba(170,182,205,${INK.ink3.alpha})">A letter from your Echo</p>
      <p style="margin:0 0 ${px(SPACING.md)};font:400 ${TYPE.bodyLarge.size}px/1.55 ${FONTS.serif};max-width:60ch">
        I remember exactly where you were.
      </p>
      <p style="margin:0;font:400 ${TYPE.body.size}px/1.7 ${FONTS.serif};max-width:60ch">
        You told me what you were afraid of, and then you kept going anyway.
      </p>
      <p style="margin:${px(SPACING.xl)} 0 0;font:400 ${TYPE.bodyLarge.size}px/1 ${FONTS.hand};color:${COLORS.courage}">Your Echo</p>
    </article>`;
  },

  promiseInput({ value = "", state = "empty" } = {}) {
    const valid = state === "valid" || state === "sealed";
    return `<div class="feds-promise" data-state="${state}" style="width:min(640px, 100%);">
      <label for="feds-promise-input" style="display:block;margin-bottom:${px(SPACING.sm)};font:400 ${TYPE.meta.size}px/1.5 ${FONTS.body};letter-spacing:.16em;text-transform:uppercase;color:rgba(170,182,205,${INK.ink3.alpha})">The promise</label>
      <input id="feds-promise-input" type="text" value="${value}" placeholder="I will…" ${state === "sealed" ? "disabled" : ""} style="
        width:100%;height:72px;padding:0 ${px(SPACING.lg)};border-radius:${px(RADIUS.md)};
        border:1px solid rgba(255,255,255,${valid ? 0.28 : 0.12});
        background:rgba(255,255,255,.055);font:400 ${TYPE.bodyLarge.size}px/1 ${FONTS.body};
        color:rgba(238,244,255,${INK.ink1.alpha});outline:none;
        box-shadow:${valid ? "0 0 48px rgba(110,231,255,.18)" : "none"};
        transition:all ${MOTION.xs.value}ms ${EASES.out};
      " />
    </div>`;
  },
};

/* ---------------- CSS parity ---------------- */

/** The CSS variables tokens.css must declare, derived from the tokens above. */
export function cssVars() {
  const vars = {};
  vars["--c-void"] = COLORS.void;
  vars["--c-space"] = COLORS.space;
  vars["--c-echo"] = COLORS.echo;
  vars["--c-echo-warm"] = COLORS.echoWarm;
  vars["--c-possibility"] = COLORS.possibility;
  vars["--c-becoming"] = COLORS.becoming;
  vars["--c-courage"] = COLORS.courage;
  vars["--c-waiting"] = COLORS.waiting;
  vars["--c-warning"] = COLORS.warning;

  for (const [name, value] of Object.entries(SPACING)) vars[`--s-${name}`] = px(value);
  for (const [name, value] of Object.entries(RADIUS)) {
    if (name !== "full") vars[`--r-${name}`] = px(value);
  }
  for (const [name, token] of Object.entries(MOTION)) vars[`--m-${name}`] = `${token.value}ms`;
  vars["--s-cinema"] = px(NARRATIVE_SPACE.cinema);
  vars["--s-cinema-lg"] = px(NARRATIVE_SPACE.cinemaLarge);
  return vars;
}

/** Parse `--name: value;` declarations out of a CSS string. */
export function parseCssVars(css) {
  const found = {};
  const pattern = /(--[a-z0-9-]+)\s*:\s*([^;]+);/gi;
  let match = pattern.exec(css);
  while (match) {
    found[match[1]] = match[2].trim();
    match = pattern.exec(css);
  }
  return found;
}

export function compareCssVars(css) {
  const declared = parseCssVars(css);
  const expected = cssVars();
  const problems = [];
  for (const [name, value] of Object.entries(expected)) {
    if (!(name in declared)) problems.push(`tokens.css is missing ${name} (expected ${value})`);
    else if (declared[name].toLowerCase() !== String(value).toLowerCase()) {
      problems.push(`tokens.css ${name} = ${declared[name]}, feds.js says ${value}`);
    }
  }
  return { ok: problems.length === 0, problems, checked: Object.keys(expected).length };
}
