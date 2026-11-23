/* ============================================================
   Stage 4 conformance tests — the screen registry and production
   manifest, checked against the frames, the journey and FEDS.
   Run: cd demo && node --test screens/*.test.mjs
   ============================================================ */

import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

import {
  FRAMES,
  LAYERS,
  QA_TESTS,
  SCREENS,
  DEMO_SHOTS,
  PRIMITIVES,
  navigable,
  insets,
  byId,
  auditInventory,
  auditTypography,
  auditComponents,
} from "./specs.js";

import {
  STREAMS,
  FIGMA_PAGES,
  ASSETS,
  COMPONENT_INVENTORY,
  COMPONENT_TOTAL_RANGE,
  BUILD_ORDER,
  CRITICAL_PATH,
  RISKS,
  MILESTONES,
  MOBILE_RULES,
  auditAssets,
  auditBuildOrder,
  auditInventory as auditComponentInventory,
  auditPlan,
} from "./manifest.js";

import { SCREEN_ORDER } from "../engine/experience.js";
import { TYPE, COMPONENTS as FEDS_COMPONENTS } from "../system/feds.js";
import { createProfile } from "../engine/profile.js";

const here = dirname(fileURLToPath(import.meta.url));
const framesDir = join(here, "..", "frames");
const uiSource = readFileSync(join(here, "..", "scripts", "experience-ui.js"), "utf8");
const journeyScenes = [...uiSource.matchAll(/\{\s*id:\s*"([a-z]+)",\s*chapter:/g)].map((match) => match[1]);

/* ---------------- inventory ---------------- */

test("the screen inventory is internally consistent", () => {
  assert.deepEqual(auditInventory(), []);
  assert.equal(SCREENS.length, 17);
  assert.equal(navigable().length, 16);
  assert.equal(insets().length, 1);
});

test("navigable order matches the engine's SCREEN_ORDER exactly", () => {
  assert.deepEqual(navigable().map((screen) => screen.id), SCREEN_ORDER);
});

test("S04A sits after the habit screen, not between path and habit", () => {
  // 4.1 numbers habit S05; the age screen was added later as S04A.
  // Narrative order wins, so the suffix cannot be used as a sort key.
  const order = SCREEN_ORDER.join(",");
  assert.ok(order.indexOf("S05") < order.indexOf("S04A"), order);
  const journeyOrder = journeyScenes.join(",");
  assert.ok(journeyOrder.indexOf("habit") < journeyOrder.indexOf("age"), journeyOrder);
});

test("the inset screen is an inset, not a navigation step", () => {
  const inset = byId("S10A");
  assert.equal(inset.insetOf, "S10");
  assert.equal(inset.journey, null);
  assert.ok(!SCREEN_ORDER.includes("S10A"));
});

/* ---------------- mapping to what exists ---------------- */

test("every claimed frame file exists", () => {
  for (const screen of SCREENS) {
    if (screen.frame === null) {
      assert.ok(screen.frameNote, screen.id + " has no frame and no explanation");
      continue;
    }
    const file = join(framesDir, screen.frame + ".html");
    assert.ok(existsSync(file), `${screen.id} points at a missing frame: ${screen.frame}.html`);
  }
});

test("every navigable screen maps to a scene the journey renders", () => {
  for (const screen of navigable()) {
    assert.ok(journeyScenes.includes(screen.journey), `${screen.id} → journey "${screen.journey}" does not exist`);
  }
  // and the journey renders nothing the registry does not know about
  const known = new Set(navigable().map((screen) => screen.journey));
  for (const scene of journeyScenes) {
    if (scene === "return") continue; // Stage 2.9 return visit, not a Stage 4 screen
    assert.ok(known.has(scene), `journey scene "${scene}" is not in the screen registry`);
  }
});

test("every input and output is a real profile field", () => {
  const profile = createProfile();
  const keys = new Set(Object.keys(profile));
  for (const screen of SCREENS) {
    for (const key of [...screen.inputs, ...screen.outputs]) {
      assert.ok(keys.has(key), `${screen.id} uses unknown profile key "${key}"`);
    }
  }
});

/* ---------------- conformance to Stage 3 ---------------- */

test("every screen's typography is on the FEDS scale", () => {
  assert.deepEqual(auditTypography(Object.keys(TYPE)), []);
});

test("every screen's components exist in FEDS or as a declared primitive", () => {
  assert.deepEqual(auditComponents(FEDS_COMPONENTS.map((component) => component.id), PRIMITIVES), []);
});

test("frame sizes match 4.2 exactly", () => {
  assert.deepEqual(FRAMES.desktop, { width: 1440, height: 1024 });
  assert.deepEqual(FRAMES.laptop, { width: 1280, height: 900 });
  assert.deepEqual(FRAMES.tablet, { width: 834, height: 1194 });
  assert.deepEqual(FRAMES.mobile, { width: 390, height: 844 });
});

test("the six-layer hierarchy is complete and ordered", () => {
  assert.deepEqual(LAYERS.map((layer) => layer.index), [0, 1, 2, 3, 4, 5]);
  assert.deepEqual(LAYERS.map((layer) => layer.name), [
    "Background",
    "Particle System",
    "Narrative Environment",
    "Interactive Elements",
    "Typography",
    "Transitions",
  ]);
});

test("all five QA tests are defined and every screen passes them", () => {
  assert.equal(QA_TESTS.length, 5);
  for (const screen of SCREENS) {
    for (const qa of QA_TESTS) {
      assert.equal(screen.qa[qa.id], true, `${screen.id} fails ${qa.label}`);
    }
  }
});

test("the five Devpost frames map to real frames in screenshot order", () => {
  assert.equal(DEMO_SHOTS.length, 5);
  assert.deepEqual(DEMO_SHOTS.map((shot) => shot.rank), [1, 2, 3, 4, 5]);
  assert.deepEqual(
    DEMO_SHOTS.map((shot) => shot.id),
    ["S01", "S07", "S09", "S10", "S11"],
  );
  for (const shot of DEMO_SHOTS) {
    assert.ok(existsSync(join(framesDir, shot.frame + ".html")), `missing frame for shot ${shot.rank}`);
  }
});

test("every ★★★★★ screen is one the demo actually screenshots", () => {
  const top = SCREENS.filter((screen) => screen.priority === 5).map((screen) => screen.id);
  assert.deepEqual(top, ["S01", "S06", "S07", "S08", "S10", "S11"]);
  for (const id of ["S01", "S07", "S10", "S11"]) {
    assert.ok(DEMO_SHOTS.some((shot) => shot.id === id), id + " is priority 5 but not a Devpost frame");
  }
});

/* ---------------- production manifest ---------------- */

test("every asset is categorised, statused and points at something when built", () => {
  assert.deepEqual(auditAssets(), []);
  assert.equal(ASSETS.filter((asset) => asset.category === "A").length, 6);
  assert.equal(ASSETS.filter((asset) => asset.category === "B").length, 7);
  assert.equal(ASSETS.filter((asset) => asset.category === "C").length, 6);
  assert.equal(ASSETS.filter((asset) => asset.category === "D").length, 8);
});

test("asset paths that claim to exist really exist", () => {
  for (const asset of ASSETS) {
    if (asset.status === "not-built" || !asset.where) continue;
    assert.ok(existsSync(join(here, "..", asset.where)), `${asset.id} points at missing ${asset.where}`);
  }
});

test("motion assets reference real screens", () => {
  const ids = new Set(SCREENS.map((screen) => screen.id));
  for (const asset of ASSETS.filter((item) => item.screens)) {
    for (const screen of asset.screens) {
      assert.ok(ids.has(screen), `${asset.id} references unknown screen ${screen}`);
    }
  }
});

test("the build order schedules every navigable screen exactly once", () => {
  assert.deepEqual(auditBuildOrder(navigable().map((screen) => screen.id)), []);
});

test("the component inventory lands inside the documented 50–60 range", () => {
  assert.deepEqual(auditComponentInventory(), []);
  const total = COMPONENT_INVENTORY.reduce((sum, bucket) => sum + bucket.count, 0);
  assert.ok(total >= COMPONENT_TOTAL_RANGE[0] && total <= COMPONENT_TOTAL_RANGE[1], String(total));
});

test("streams, risks, milestones, critical path and Figma pages are complete", () => {
  assert.deepEqual(auditPlan(), []);
  assert.equal(STREAMS.length, 5);
  assert.equal(FIGMA_PAGES.length, 6);
  assert.equal(CRITICAL_PATH.length, 6);
  assert.equal(RISKS.length, 5);
  assert.equal(MILESTONES.length, 5);
});

test("every milestone names screens that exist", () => {
  const ids = new Set(SCREENS.map((screen) => screen.id));
  for (const milestone of MILESTONES) {
    for (const screen of milestone.screens) {
      assert.ok(ids.has(screen), `${milestone.name} references unknown screen ${screen}`);
    }
  }
});

test("mobile rules keep, compress and remove the documented things", () => {
  assert.deepEqual(
    MOBILE_RULES.map((rule) => Object.keys(rule)[0]),
    ["keep", "compress", "remove"],
  );
  assert.ok(MOBILE_RULES[0].keep.includes("Echo"));
  assert.ok(MOBILE_RULES[2].remove.includes("Heavy parallax"));
});

/* ---------------- cross-stage ---------------- */

test("every screen with a screenshot is one a judge could actually see", () => {
  for (const screen of SCREENS.filter((item) => item.screenshot)) {
    assert.ok(screen.frame, `${screen.id} is a Devpost frame but has no frame file`);
  }
});

test("the registry covers every AI trigger screen", () => {
  const outputs = new Set(SCREENS.flatMap((screen) => screen.outputs));
  for (const output of ["archetype", "echoDialogue", "letter", "promise", "capsuleDate", "futureSelection"]) {
    assert.ok(outputs.has(output), `no screen produces ${output}`);
  }
});
