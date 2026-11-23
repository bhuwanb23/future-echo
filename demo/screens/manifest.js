/* ============================================================
   Future Echo — Production Manifest (Stage 4.3)
   Streams, Figma pages, assets, components, build order, critical
   path, risks and milestones — as data, so the plan can be checked
   against what actually exists in this repository.

   `built` means: present and verifiable in demo/. `partial` means:
   a stand-in exists that is not production quality. `not-built`
   means: intentionally absent from the demo.
   ============================================================ */

export const STREAMS = [
  { id: "A", name: "Narrative", status: "complete", priority: "locked", deliverables: ["Narrative Bible", "Character Bible", "Story Arc Bible", "Dialogue System", "Letter System", "Copy System"] },
  { id: "B", name: "Design", status: "complete", priority: "critical", deliverables: ["Figma", "Components", "Layouts", "Design Tokens", "Motion Specs"] },
  { id: "C", name: "AI", status: "complete", priority: "critical", deliverables: ["Archetype Engine", "Fear Engine", "Echo Engine", "Letter Engine"] },
  { id: "D", name: "Engineering", status: "partial", priority: "critical", deliverables: ["Frontend", "Animation Engine", "Data Layer", "Storage", "AI Integration"] },
  { id: "E", name: "Demo Production", status: "not-started", priority: "later", deliverables: ["Devpost Assets", "Video", "Screenshots", "Judge Storyline"] },
];

export const FIGMA_PAGES = [
  { id: "P01", name: "Foundation", sections: ["Colors", "Spacing", "Typography", "Motion Tokens"] },
  { id: "P02", name: "Components", sections: ["Buttons", "Future Nodes", "Dialogue Panels", "Inputs", "Glass Surfaces", "Future Worlds"] },
  { id: "P03", name: "Desktop Screens", sections: ["S00–S14"] },
  { id: "P04", name: "Mobile Screens", sections: ["S00–S14 mobile"] },
  { id: "P05", name: "Motion Frames", sections: ["Animation keyframes"] },
  { id: "P06", name: "Final Presentation", sections: ["Judge showcase screens"] },
];

export const ASSETS = [
  /* A — visual */
  { id: "A01", category: "A", name: "Observatory Starfield", type: "generated", need: "1 hero + 3 backups", ownership: "Art", status: "built", where: "scripts/starfield.js", note: "Procedural canvas starfield with depth, drift and twinkle." },
  { id: "A02", category: "A", name: "Future Streams", type: "generated", need: "3 — Familiar, Brave, Waiting", ownership: "Art", status: "partial", where: "styles/experience.css", note: "Three CSS world surfaces; no volumetric streams yet." },
  { id: "A03", category: "A", name: "Constellation Nodes", type: "custom UI", need: "4 node types — Dream, Fear, Habit, Path", ownership: "Art", status: "built", where: "system/feds.js", note: "C01 Future Node, sized 48–96px." },
  { id: "A04", category: "A", name: "Fracture Light System", type: "motion asset", need: "1 premium implementation", ownership: "Motion", status: "partial", where: "styles/experience.css", note: "CSS light bands stand in for the 3D depth field." },
  { id: "A05", category: "A", name: "Echo Chamber", type: "environment", need: "3 versions — Warm studio, Library, Minimal", ownership: "Art", status: "partial", where: "styles/experience.css", note: "One version built; the other two need user testing." },
  { id: "A06", category: "A", name: "Letter Material", type: "UI texture", need: "2 variants — Modern, Timeless", ownership: "Art", status: "partial", where: "system/feds.js", note: "One paper treatment; texture is a gradient, not a scan." },

  /* B — audio */
  { id: "B01", category: "B", name: "Observatory Ambience", type: "audio", need: "5–10 min loop", ownership: "Sound", status: "not-built", where: null, note: "The demo is deliberately silent." },
  { id: "B02", category: "B", name: "Reflection Ambience", type: "audio", need: "2–3 min", ownership: "Sound", status: "not-built", where: null, note: null },
  { id: "B03", category: "B", name: "Fracture Impact", type: "audio", need: "5–10 s", ownership: "Sound", status: "not-built", where: null, note: null },
  { id: "B04", category: "B", name: "Waiting Room Ambience", type: "audio", need: "2–3 min", ownership: "Sound", status: "not-built", where: null, note: null },
  { id: "B05", category: "B", name: "Echo Theme", type: "audio", need: "3–4 min", ownership: "Sound", status: "not-built", where: null, note: "Most important audio asset." },
  { id: "B06", category: "B", name: "Letter Theme", type: "audio", need: "2–3 min", ownership: "Sound", status: "not-built", where: null, note: null },
  { id: "B07", category: "B", name: "Ending Theme", type: "audio", need: "1–2 min", ownership: "Sound", status: "not-built", where: null, note: null },

  /* C — AI */
  { id: "C01", category: "C", name: "Archetype Prompt", type: "prompt", need: "Prompt Library v1", ownership: "AI", status: "built", where: "engine/identity.js" },
  { id: "C02", category: "C", name: "Fear Analysis Prompt", type: "prompt", need: "Prompt Library v1", ownership: "AI", status: "built", where: "engine/identity.js" },
  { id: "C03", category: "C", name: "Becoming Engine Prompt", type: "prompt", need: "Prompt Library v1", ownership: "AI", status: "built", where: "engine/identity.js" },
  { id: "C04", category: "C", name: "Echo Prompt", type: "prompt", need: "Prompt Library v1", ownership: "AI", status: "built", where: "engine/echo.js", note: "Authored copy + fallback, not a live model call." },
  { id: "C05", category: "C", name: "Letter Prompt", type: "prompt", need: "Prompt Library v1", ownership: "AI", status: "built", where: "engine/letter.js", note: "Same: deterministic assembly from the content library." },
  { id: "C06", category: "C", name: "Promise Suggestion Prompt", type: "prompt", need: "Prompt Library v1", ownership: "AI", status: "built", where: "engine/promise.js" },

  /* D — motion */
  { id: "D01", category: "D", name: "Observatory Scene", type: "motion", need: "1", ownership: "Motion", status: "built", where: "scripts/starfield.js", screens: ["S01", "S14"] },
  { id: "D02", category: "D", name: "Constellation Build", type: "motion", need: "1", ownership: "Motion", status: "built", where: "styles/experience.css", screens: ["S06"] },
  { id: "D03", category: "D", name: "Fracture Sequence", type: "motion", need: "1", ownership: "Motion", status: "partial", where: "styles/experience.css", screens: ["S07"], note: "8 beats represented in CSS; not the full 3D depth field." },
  { id: "D04", category: "D", name: "Waiting Room Fade", type: "motion", need: "1", ownership: "Motion", status: "built", where: "styles/experience.css", screens: ["S09"] },
  { id: "D05", category: "D", name: "Echo Reveal", type: "motion", need: "1", ownership: "Motion", status: "partial", where: "styles/experience.css", screens: ["S10"], note: "Room arrives, but the silhouette is a block-out." },
  { id: "D06", category: "D", name: "Letter Unfold", type: "motion", need: "1", ownership: "Motion", status: "built", where: "styles/experience.css", screens: ["S11"] },
  { id: "D07", category: "D", name: "Promise Star Birth", type: "motion", need: "1", ownership: "Motion", status: "built", where: "styles/experience.css", screens: ["S12"] },
  { id: "D08", category: "D", name: "Capsule Launch", type: "motion", need: "1", ownership: "Motion", status: "built", where: "styles/experience.css", screens: ["S13"] },
];

export const COMPONENT_INVENTORY = [
  { bucket: "Foundation", count: 20, examples: ["colour", "type", "space", "radius", "glow", "grid", "elevation", "icon"] },
  { bucket: "Form", count: 8, examples: ["button", "ghost button", "chip", "text input", "promise input", "date option", "counter", "error text"] },
  { bucket: "Narrative", count: 15, examples: ["future node", "constellation link", "chapter card", "echo panel", "letter", "shared constellation", "capsule", "narration", "eyebrow"] },
  { bucket: "Motion", count: 10, examples: ["starfield", "drift", "assembly", "fracture", "fade", "unfold", "ignite", "launch", "pulse", "turn"] },
];

export const COMPONENT_TOTAL_RANGE = [50, 60];

export const BUILD_ORDER = [
  { phase: "A", name: "Experience Foundation", deliverable: "Skeleton app", screens: [], note: "Next.js, Tailwind, layout, routing, Zustand." },
  { phase: "B", name: "Visual Foundation", deliverable: "Screens S00–S02", screens: ["S00", "S01", "S02"] },
  { phase: "C", name: "Identity System", deliverable: "Screens S03–S06", screens: ["S03", "S04", "S05", "S04A", "S06"] },
  { phase: "D", name: "Signature Moment", deliverable: "Screens S07–S08", screens: ["S07", "S08"] },
  { phase: "E", name: "Narrative Core", deliverable: "Screens S09–S10", screens: ["S09", "S10"] },
  { phase: "F", name: "AI Layer", deliverable: "Personalization", screens: [] },
  { phase: "G", name: "Completion", deliverable: "Complete flow", screens: ["S11", "S12", "S13", "S14"] },
];

export const CRITICAL_PATH = [
  { step: 1, name: "Art direction", blocks: "everything visual" },
  { step: 2, name: "Visual assets", blocks: "S01, S07, S10" },
  { step: 3, name: "Fracture build", blocks: "S07, S08" },
  { step: 4, name: "Echo chamber", blocks: "S10, S11" },
  { step: 5, name: "Letter engine", blocks: "S11, S12" },
  { step: 6, name: "Final integration", blocks: "release" },
];

export const RISKS = [
  { risk: "Fracture animation", severity: "high", mitigation: "Prototype first; eight beats, each inside a motion token (3.5).", demoStatus: "partial" },
  { risk: "Echo feeling generic", severity: "high", mitigation: "Use the narrative asset library; no bubbles, no avatar, no typing indicator.", demoStatus: "mitigated" },
  { risk: "Performance", severity: "medium", mitigation: "Single canvas per viewport; 500–1000 particles on mobile.", demoStatus: "mitigated" },
  { risk: "Letter quality", severity: "medium", mitigation: "Hybrid template + AI; deterministic fallback is the demo path.", demoStatus: "mitigated" },
  { risk: "Forms, storage, routing", severity: "low", mitigation: "Plain validation, localStorage, linear flow.", demoStatus: "mitigated" },
];

export const MILESTONES = [
  { id: 1, name: "Beautiful Observatory", success: "This looks impressive.", screens: ["S00", "S01", "S02"] },
  { id: 2, name: "Fracture working", success: "Whoa.", screens: ["S07", "S08"] },
  { id: 3, name: "Echo chamber working", success: "That's emotional.", screens: ["S09", "S10"] },
  { id: 4, name: "Letter engine working", success: "I'd save that.", screens: ["S11", "S12"] },
  { id: 5, name: "Complete flow", success: "I want to finish it.", screens: ["S13", "S14"] },
];

export const MOBILE_RULES = [
  { keep: ["Story", "Echo", "Letter", "Promise"], change: "Nothing is removed." },
  { compress: ["Particle density", "Scene lengths", "Constellation complexity"], change: "Halve counts, shorten holds." },
  { remove: ["Heavy parallax", "Deep camera travel", "Excessive shaders"], change: "Fade replaces travel." },
];

/* ---------------- audits ---------------- */

export function auditAssets() {
  const problems = [];
  const seen = new Set();
  for (const asset of ASSETS) {
    if (seen.has(asset.id)) problems.push("duplicate asset id: " + asset.id);
    seen.add(asset.id);
    if (!["A", "B", "C", "D"].includes(asset.category)) problems.push(asset.id + " has an unknown category");
    if (!["built", "partial", "not-built"].includes(asset.status)) problems.push(asset.id + " has an unknown status");
    if (asset.status !== "not-built" && !asset.where) problems.push(asset.id + " claims to be built but points at nothing");
  }
  for (const category of ["A", "B", "C", "D"]) {
    if (!ASSETS.some((asset) => asset.category === category)) problems.push("no assets in category " + category);
  }
  return problems;
}

export function auditBuildOrder(navigableIds) {
  const problems = [];
  const covered = [];
  for (const phase of BUILD_ORDER) {
    for (const screen of phase.screens) covered.push(screen);
  }
  for (const screen of navigableIds) {
    const hits = covered.filter((id) => id === screen).length;
    if (hits === 0) problems.push("build order never schedules " + screen);
    if (hits > 1) problems.push("build order schedules " + screen + " twice");
  }
  for (const screen of covered) {
    if (!navigableIds.includes(screen)) problems.push("build order schedules an unknown screen: " + screen);
  }
  return problems;
}

export function auditInventory() {
  const total = COMPONENT_INVENTORY.reduce((sum, bucket) => sum + bucket.count, 0);
  const problems = [];
  if (total < COMPONENT_TOTAL_RANGE[0] || total > COMPONENT_TOTAL_RANGE[1]) {
    problems.push(`component inventory totals ${total}, outside ${COMPONENT_TOTAL_RANGE.join("–")}`);
  }
  for (const bucket of COMPONENT_INVENTORY) {
    if (bucket.examples.length > bucket.count) {
      problems.push(`${bucket.bucket} lists more examples than its count`);
    }
  }
  return problems;
}

export function auditPlan() {
  const problems = [];
  for (const stream of STREAMS) {
    if (!stream.deliverables.length) problems.push("stream " + stream.id + " has no deliverables");
    if (!stream.status) problems.push("stream " + stream.id + " has no status");
  }
  for (const risk of RISKS) {
    if (!risk.mitigation) problems.push("risk with no mitigation: " + risk.risk);
    if (!["high", "medium", "low"].includes(risk.severity)) problems.push("risk with unknown severity: " + risk.risk);
  }
  for (const milestone of MILESTONES) {
    if (!milestone.screens.length) problems.push("milestone with no screens: " + milestone.name);
    if (!milestone.success) problems.push("milestone with no success test: " + milestone.name);
  }
  if (CRITICAL_PATH.length !== 6) problems.push("critical path is not the documented six tasks");
  if (FIGMA_PAGES.length !== 6) problems.push("Figma architecture is not the documented six pages");
  return problems;
}
