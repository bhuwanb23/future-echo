/* ============================================================
   FEDS conformance tests — Stage 3.1–3.4 as executable rules
   Run: cd demo && node --test system/*.test.mjs
   ============================================================ */

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

import {
  COLORS,
  INK,
  SPACING,
  NARRATIVE_SPACE,
  TYPE,
  TYPE_RULES,
  RADIUS,
  SHAPE,
  GRID,
  MOTION,
  MOTION_ALIASES,
  MOTION_HEROES,
  MOTION_STATES,
  MOTION_LAYERS,
  COMPONENTS,
  GLASS,
  PERF_BUDGET,
  HOVER_SCALE_MAX,
  AA_NORMAL,
  AA_LARGE,
  auditContrast,
  auditSpacing,
  auditType,
  auditMotion,
  auditShape,
  auditGrid,
  auditAll,
  contrastTable,
  contrastRatio,
  hexToRgb,
  blend,
  isLargeText,
  luminance,
  cssVars,
  parseCssVars,
  compareCssVars,
  render,
} from "./feds.js";

const here = dirname(fileURLToPath(import.meta.url));
const tokensCss = readFileSync(join(here, "..", "styles", "tokens.css"), "utf8");
const baseCss = readFileSync(join(here, "..", "styles", "base.css"), "utf8");
const experienceCss = readFileSync(join(here, "..", "styles", "experience.css"), "utf8");

const report = (audit) => audit.problems.join("\n");

/* ---------------- 3.2 foundations ---------------- */

test("the 8pt scale is ascending and on a 4px base", () => {
  assert.equal(auditSpacing().ok, true, report(auditSpacing()));
  assert.equal(SPACING["5xl"], 128);
});

test("story spacing honours the 128px floor and the 200–320px cinematic band", () => {
  assert.ok(NARRATIVE_SPACE.section >= 128);
  assert.ok(NARRATIVE_SPACE.cinema >= 200 && NARRATIVE_SPACE.cinemaLarge <= 320);
  assert.deepEqual([NARRATIVE_SPACE.cinema, NARRATIVE_SPACE.cinemaLarge].map((v) => v % 8), [0, 0]);
});

test("the type scale is descending and matches 3.2 exactly", () => {
  assert.equal(auditType().ok, true, report(auditType()));
  const sizes = Object.fromEntries(Object.entries(TYPE).map(([name, style]) => [name, style.size]));
  assert.deepEqual(sizes, { hero: 96, chapter: 64, scene: 40, bodyLarge: 24, body: 18, meta: 14 });
  assert.equal(TYPE.hero.weight, 600);
  assert.equal(TYPE.hero.lineHeight, 0.95);
});

test("paragraphs are capped at 60 characters and 3 narration lines", () => {
  assert.equal(TYPE_RULES.maxMeasure, 60);
  assert.equal(TYPE_RULES.narrationMaxLines, 3);
  assert.match(baseCss, /\.measure-read\s*{\s*max-width:\s*60ch/);
});

test("grid is 12 columns desktop / 4 mobile with the documented margins", () => {
  assert.equal(auditGrid().ok, true, report(auditGrid()));
  assert.equal(GRID.desktop.margin, 96);
  assert.equal(GRID.mobile.margin, 24);
});

test("panels stay inside the 20–28px radius band and nodes stay circular", () => {
  assert.equal(auditShape().ok, true, report(auditShape()));
  for (const [name, value] of Object.entries(RADIUS)) {
    if (name === "full") continue;
    assert.ok(value >= SHAPE.minPanel && value <= SHAPE.maxPanel, `${name} = ${value}`);
  }
});

test("narrative glass uses blur 18px at 8% with a 10% border", () => {
  assert.equal(GLASS.blur, 18);
  assert.equal(GLASS.opacity, 0.08);
  assert.equal(GLASS.border, 0.1);
  assert.match(tokensCss, /--glass-blur:\s*blur\(18px\)/);
});

/* ---------------- 3.2 accessibility ---------------- */

test("body and meta text reach WCAG AA on every surface", () => {
  const audit = auditContrast();
  assert.equal(audit.ok, true, report(audit));
  for (const row of contrastTable()) {
    assert.ok(row.ratio >= AA_NORMAL, `${row.ink} on ${row.surface} = ${row.ratio}`);
  }
});

test("contrast maths matches the WCAG reference values", () => {
  assert.equal(contrastRatio(hexToRgb("#ffffff"), hexToRgb("#000000")).toFixed(2), "21.00");
  assert.equal(contrastRatio(hexToRgb("#ffffff"), hexToRgb("#ffffff")).toFixed(2), "1.00");
  assert.equal(luminance(hexToRgb("#ffffff")).toFixed(4), "1.0000");
  assert.deepEqual(blend("255,255,255", 0.5, hexToRgb("#000000")), { r: 128, g: 128, b: 128 });
});

test("large-text thresholds follow the WCAG cut-offs, not vibes", () => {
  assert.equal(isLargeText(24), true);
  assert.equal(isLargeText(18), false);
  assert.equal(isLargeText(19, 700), true);
  assert.equal(isLargeText(19, 400), false);
});

test("meaning colors are legible as large text on the void", () => {
  for (const name of ["possibility", "becoming", "courage", "waiting", "warning"]) {
    const ratio = contrastRatio(hexToRgb(COLORS[name]), hexToRgb(COLORS.void));
    assert.ok(ratio >= AA_LARGE, `${name} = ${ratio.toFixed(2)}`);
  }
});

test("glows are never pure white", () => {
  for (const [name, glow] of Object.entries({ cyan: "110,231,255", violet: "192,132,252", gold: "255,209,102" })) {
    const rgb = glow.split(",").map(Number);
    assert.notDeepEqual(rgb, [255, 255, 255], `${name} glow is white`);
  }
  assert.doesNotMatch(tokensCss, /--glow-[a-z]+:\s*rgba\(255,\s*255,\s*255/);
});

/* ---------------- 3.4 motion ---------------- */

test("every motion token sits inside its documented range", () => {
  assert.equal(auditMotion().ok, true, report(auditMotion()));
  assert.deepEqual(Object.keys(MOTION), ["xs", "sm", "md", "lg", "xl"]);
});

test("3.2's four motion names map onto the five FEMS tokens", () => {
  assert.deepEqual(Object.keys(MOTION_ALIASES), ["Small", "Medium", "Large", "Epic"]);
  for (const [name, alias] of Object.entries(MOTION_ALIASES)) {
    const token = MOTION[alias.token];
    assert.ok(alias.ms >= token.min && alias.ms <= token.max, `${name} → ${alias.token}`);
  }
});

test("the five signature sequences are beats that fit their tokens", () => {
  assert.equal(MOTION_HEROES.length, 5);
  const fracture = MOTION_HEROES.find((hero) => hero.id === "fracture");
  assert.deepEqual(fracture.runtime, [12000, 18000]);
  const total = fracture.beats.reduce((sum, beat) => sum + beat.ms, 0);
  assert.ok(total >= 12000 && total <= 18000, `fracture beats total ${total}ms`);
  for (const beat of fracture.beats) {
    const token = MOTION[beat.token];
    assert.ok(beat.ms >= token.min && beat.ms <= token.max, `${beat.label} ${beat.ms}ms`);
  }
});

test("four motion states and four layers are defined, one per layer", () => {
  assert.deepEqual(Object.keys(MOTION_STATES), ["Drift", "Flow", "Fracture", "Stillness"]);
  assert.deepEqual(Object.keys(MOTION_LAYERS), ["1", "2", "3", "4"]);
  for (const state of Object.values(MOTION_STATES)) {
    assert.ok(MOTION_LAYERS[state.layer], "state points at a missing layer");
  }
});

test("performance budgets keep one canvas and bounded particles", () => {
  assert.equal(PERF_BUDGET.desktop.canvases, 1);
  assert.equal(PERF_BUDGET.mobile.canvases, 1);
  assert.ok(PERF_BUDGET.desktop.particles[0] >= 2000);
  assert.ok(PERF_BUDGET.mobile.particles[1] <= 1000);
});

test("hover never scales past 1.03", () => {
  assert.equal(HOVER_SCALE_MAX, 1.03);
  const hoverBlocks = [...baseCss.matchAll(/:hover[^{]*{([^}]*)}/g)].map((match) => match[1]);
  assert.ok(hoverBlocks.length > 0, "no hover rule found in base.css");
  for (const block of hoverBlocks) {
    for (const match of block.matchAll(/scale\(([\d.]+)\)/g)) {
      assert.ok(Number(match[1]) <= HOVER_SCALE_MAX, `hover scale(${match[1]}) exceeds 1.03`);
    }
  }
});

test("reduced motion is honoured in the base layer", () => {
  assert.match(baseCss, /prefers-reduced-motion:\s*reduce/);
});

/* ---------------- components ---------------- */

test("the six 3.2 components are specified with their constraints", () => {
  assert.equal(COMPONENTS.length, 6);
  assert.deepEqual(COMPONENTS.map((component) => component.id), ["C01", "C02", "C03", "C04", "C05", "C06"]);
  const card = COMPONENTS.find((component) => component.id === "C03");
  assert.deepEqual([card.constraints.minWidth, card.constraints.maxWidth], [320, 420]);
  const letter = COMPONENTS.find((component) => component.id === "C05");
  assert.equal(letter.constraints.maxWidth, 720);
  const promise = COMPONENTS.find((component) => component.id === "C06");
  assert.equal(promise.constraints.width, 640);
  assert.equal(promise.constraints.multiline, false);
});

test("component builders stay inside their constraints", () => {
  const small = render.chapterCard({ width: 200 });
  const large = render.chapterCard({ width: 900 });
  assert.match(small, /width:min\(320px, 100%\)/);
  assert.match(large, /width:min\(420px, 100%\)/);

  const node = render.futureNode({ size: 96 });
  assert.match(node, /width:96px/);
  assert.match(node, /border-radius:50%/);

  const promise = render.promiseInput();
  assert.match(promise, /type="text"/);
  assert.doesNotMatch(promise, /<textarea/);

  const echo = render.echoPanel();
  assert.doesNotMatch(echo, /border-radius/, "the Echo panel must not look like a chat bubble");
  assert.equal((echo.match(/<blockquote/g) || []).length, 1, "one statement visible");

  const letter = render.letter();
  assert.match(letter, /width:min\(720px, 100%\)/);
  assert.match(letter, /max-width:60ch/);
});

test("no component uses a sharp rectangle", () => {
  for (const html of [render.chapterCard(), render.letter(), render.promiseInput(), render.futureNode(), render.echoPanel()]) {
    assert.doesNotMatch(html, /border-radius:0(px)?;/);
  }
});

/* ---------------- tokens.css parity ---------------- */

test("tokens.css declares exactly the tokens feds.js defines", () => {
  const comparison = compareCssVars(tokensCss);
  assert.equal(comparison.ok, true, comparison.problems.join("\n"));
  assert.ok(comparison.checked > 25, "parity check covered too few variables");
});

test("tokens.css is the only file that declares raw palette values", () => {
  const declared = parseCssVars(tokensCss);
  assert.equal(declared["--c-possibility"], "#6ee7ff");
  const ink = tokensCss.match(/--ink-3:\s*rgba\(([^)]+)\)/);
  assert.ok(ink, "--ink-3 is missing");
  const [r, g, b, a] = ink[1].split(",").map((part) => Number(part.trim()));
  assert.deepEqual({ r, g, b, a }, { r: 170, g: 182, b: 205, a: INK.ink3.alpha });
});

/* ---------------- the whole system ---------------- */

test("auditAll passes with no problems", () => {
  const audit = auditAll();
  assert.equal(audit.ok, true, audit.problems.join("\n"));
  assert.ok(audit.checks >= 60, `only ${audit.checks} checks ran`);
});

test("the semantic palette is declared once, in tokens.css", () => {
  const semantic = [
    COLORS.void,
    COLORS.space,
    COLORS.echo,
    COLORS.possibility,
    COLORS.becoming,
    COLORS.courage,
    COLORS.waiting,
    COLORS.warning,
  ];
  for (const css of [{ name: "base.css", text: baseCss }, { name: "experience.css", text: experienceCss }]) {
    for (const hex of semantic) {
      const pattern = new RegExp(hex.replace("#", "#") + "(?![0-9a-f])", "i");
      assert.doesNotMatch(css.text, pattern, `${css.name} redeclares ${hex}; use var(--c-…)`);
    }
  }
});

test("cssVars covers colors, space, radius and motion", () => {
  const vars = cssVars();
  assert.equal(vars["--s-5xl"], "128px");
  assert.equal(vars["--m-xl"], "3200ms");
  assert.equal(vars["--s-cinema"], "200px");
  assert.equal(vars["--r-md"], "22px");
});
