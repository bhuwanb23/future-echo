/* ============================================================
   Future Echo — Screen Registry (Stage 4.1 / 4.2)
   The 17 screens of the experience, as data.

   Source: docs/05-design/stage-4-ux-screen-design/4.1, 4.2.
   Reconciliation decisions live in 4.4 (contradictions resolved).

   `journey` is the scene id in demo/scripts/experience-ui.js.
   `frame` is a file in demo/frames/, or null with a frameNote.
   `insetOf` marks a composition that lives inside another screen;
   it is not a navigation step and never appears in SCREEN_ORDER.
   ============================================================ */

export const FRAMES = {
  desktop: { width: 1440, height: 1024 },
  laptop: { width: 1280, height: 900 },
  tablet: { width: 834, height: 1194 },
  mobile: { width: 390, height: 844 },
};

/** 4.2 global layer hierarchy: background → transitions. */
export const LAYERS = [
  { index: 0, name: "Background" },
  { index: 1, name: "Particle System" },
  { index: 2, name: "Narrative Environment" },
  { index: 3, name: "Interactive Elements" },
  { index: 4, name: "Typography" },
  { index: 5, name: "Transitions" },
];

/** 4.2 Design QA checklist, as five named tests. */
export const QA_TESTS = [
  { id: "narrative", label: "Narrative", question: "Can the story be understood without instructions?" },
  { id: "screenshot", label: "Screenshot", question: "Would a judge screenshot this?" },
  { id: "emotional", label: "Emotional", question: "Does the screen reinforce its intended feeling?" },
  { id: "memorability", label: "Memorability", question: "Will the user remember it tomorrow?" },
  { id: "uniqueness", label: "Uniqueness", question: "Could this exist in a SaaS dashboard? If yes, redesign." },
];

const pass = () => ({ narrative: true, screenshot: true, emotional: true, memorability: true, uniqueness: true });

export const SCREENS = [
  {
    id: "S00",
    title: "Entry Portal",
    chapter: "Opening",
    journey: "intro",
    frame: "s00",
    goal: "Create mystery",
    purpose: "One sentence in darkness. Nothing to learn, nothing to click except beginning.",
    inputs: [],
    outputs: [],
    components: [],
    states: ["initial"],
    personalization: "none",
    typography: ["bodyLarge"],
    screenshot: null,
    priority: 3,
    qa: pass(),
    responsive: "Identical on mobile; the sentence wraps to three lines.",
    notes: "No components by design (4.1).",
  },
  {
    id: "S01",
    title: "Observatory Hero",
    chapter: "Ch1 · Observatory",
    journey: "observatory",
    frame: "s01",
    goal: "Create wonder",
    purpose: "The universe before it knows you. The promise of the whole experience in one frame.",
    inputs: [],
    outputs: [],
    components: ["Display type", "CTA", "Starfield"],
    states: ["entering", "idle"],
    personalization: "none",
    typography: ["hero", "bodyLarge"],
    screenshot: 1,
    priority: 5,
    qa: pass(),
    responsive: "Particles reduced by 70%; depth field removed; hero copy unchanged.",
  },
  {
    id: "S02",
    title: "Dream Input",
    chapter: "Ch2 · Reflection",
    journey: "dream",
    frame: "s02",
    goal: "Establish aspiration",
    purpose: "The first thing the user says. One line, held in glass, with a star above it.",
    inputs: ["dream"],
    outputs: ["dream"],
    components: ["C01", "Input"],
    states: ["empty", "typing", "valid", "error"],
    personalization: "low",
    typography: ["scene", "bodyLarge"],
    screenshot: null,
    priority: 4,
    qa: pass(),
    responsive: "Input goes full width; the star sits above the question, not the field.",
    notes: "Validation: 10–200 characters.",
  },
  {
    id: "S03",
    title: "Fear Input",
    chapter: "Ch2 · Reflection",
    journey: "fear",
    frame: "s03",
    goal: "Find tension",
    purpose: "The dream star stays visible while a second, denser star appears. The shape of the fear.",
    inputs: ["fear"],
    outputs: ["fear"],
    components: ["C01", "Input"],
    states: ["empty", "typing", "valid", "error"],
    personalization: "low",
    typography: ["scene", "bodyLarge"],
    screenshot: null,
    priority: 4,
    qa: pass(),
    responsive: "Fear star scales to 56px below the field.",
    notes: "Validation: 10–200 characters.",
  },
  {
    id: "S04",
    title: "Path Selection",
    chapter: "Ch2 · Reflection",
    journey: "path",
    frame: "s04",
    goal: "Contextualise life stage",
    purpose: "Five roads, one tap. Reads as narrative, not as a form control.",
    inputs: ["path"],
    outputs: ["path"],
    components: ["Chip"],
    states: ["default", "hover", "selected"],
    personalization: "medium",
    typography: ["scene", "body"],
    screenshot: null,
    priority: 3,
    qa: pass(),
    responsive: "Chips full width, 56px tall, stacked.",
    notes: "Chip radius is 20px, not the 18px 4.2 specifies — see 4.4.",
  },
  {
    id: "S05",
    title: "Habit Selection",
    chapter: "Ch2 · Reflection",
    journey: "habit",
    frame: "s05",
    goal: "Identify the becoming vector",
    purpose: "What the user repeats, which is what the experience believes about them.",
    inputs: ["habit"],
    outputs: ["habit"],
    components: ["Chip"],
    states: ["default", "hover", "selected"],
    personalization: "medium",
    typography: ["scene", "body"],
    screenshot: null,
    priority: 3,
    qa: pass(),
    responsive: "Chips full width, 56px tall, stacked.",
  },
  {
    id: "S04A",
    title: "Age Bracket",
    chapter: "Ch2 · Reflection",
    journey: "age",
    frame: null,
    frameNote: "Added by Stage 2.2 after the 4.1 frame set was drawn. The journey implements it; no frame exists yet.",
    goal: "Tune the voice",
    purpose: "The smallest screen in the build: four options, no typing, explicitly not a score.",
    inputs: ["ageBracket"],
    outputs: ["ageBracket"],
    components: ["Chip"],
    states: ["default", "hover", "selected"],
    personalization: "medium",
    typography: ["scene", "body"],
    screenshot: null,
    priority: 2,
    qa: pass(),
    responsive: "Chips full width, stacked.",
    notes: "Copy states it is never shown and never scored.",
  },
  {
    id: "S06",
    title: "Constellation Build",
    chapter: "Ch2.5 · The Weight You Carry",
    journey: "analysis",
    frame: "s06",
    goal: "Self-recognition",
    purpose: "The invisible self made visible: four stars, four links, one narration line.",
    inputs: [],
    outputs: ["archetype", "fearProfile", "becomingProfile"],
    components: ["C01", "C02"],
    states: ["assembling", "assembled"],
    personalization: "full",
    typography: ["scene", "bodyLarge"],
    screenshot: null,
    priority: 5,
    qa: pass(),
    responsive: "Constellation zone 88vw; narration below, 540px max.",
    notes: "Assembly runtime 8–12s (3.4). Duration 30–60s total including reading (4.1).",
  },
  {
    id: "S07",
    title: "The Fracture",
    chapter: "Ch3 · The Fracture",
    journey: "fracture",
    frame: "s07",
    goal: "Visual spectacle",
    purpose: "The constellation breaks into three universes. The signature frame of the project.",
    inputs: [],
    outputs: [],
    components: ["Canvas", "Narration"],
    states: ["stable", "vibrating", "collapsing", "torn", "opening"],
    personalization: "none",
    typography: ["bodyLarge"],
    screenshot: 2,
    priority: 5,
    qa: pass(),
    responsive: "Three universes become a horizontal sequence; no split-screen.",
    notes: "No UI, no buttons, no chrome. Beats total 14.3s (see 3.5).",
  },
  {
    id: "S08",
    title: "Three Futures",
    chapter: "Ch3 · The Fracture",
    journey: "select",
    frame: "s08",
    goal: "Future selection",
    purpose: "Familiar, Brave, Waiting. Worlds, not cards; the choice the rest of the story depends on.",
    inputs: [],
    outputs: ["futureSelection"],
    components: ["World surface", "C02"],
    states: ["default", "hover", "chosen", "rejected"],
    personalization: "medium",
    typography: ["scene", "body"],
    screenshot: null,
    priority: 5,
    qa: pass(),
    responsive: "Carousel with snap; one world per viewport.",
    notes: "Each world 360px wide, 32px apart, 540px tall on desktop.",
  },
  {
    id: "S09",
    title: "Lost Futures",
    chapter: "Ch4 · The Lost Futures",
    journey: "waiting",
    frame: "s09",
    goal: "Reflection",
    purpose: "The future not chosen, receding. Motion becomes absence rather than decoration.",
    inputs: [],
    outputs: [],
    components: ["Starfield", "Narration"],
    states: ["arriving", "still"],
    personalization: "low",
    typography: ["bodyLarge"],
    screenshot: 3,
    priority: 4,
    qa: pass(),
    responsive: "Distance rule kept; particle count halved.",
    notes: "The Forgotten Future never comes closer than 30% and is never centred.",
  },
  {
    id: "S10",
    title: "Echo Chamber",
    chapter: "Ch5 · The Echo",
    journey: "echo",
    frame: "s10",
    goal: "Emotional climax",
    purpose: "The first room. Window, chair, silhouette, one statement at a time.",
    inputs: [],
    outputs: ["echoDialogue"],
    components: ["C04", "Shared Constellation"],
    states: ["loading", "listening", "speaking", "reflecting"],
    personalization: "very high",
    typography: ["bodyLarge", "meta"],
    screenshot: 4,
    priority: 5,
    qa: pass(),
    responsive: "Stacked: window, echo, dialogue. No side-by-side chairs.",
    notes: "Dialogue zone 680px, no bubbles, no avatar, no typing indicator.",
  },
  {
    id: "S10A",
    title: "Shared Constellation",
    chapter: "Ch5 · The Echo",
    journey: null,
    insetOf: "S10",
    frame: null,
    frameNote: "An intra-screen composition, not a navigable screen; drawn as part of S10.",
    goal: "Visualise shared identity",
    purpose: "The user's constellation, 80% opacity, floating between the two chairs.",
    inputs: [],
    outputs: [],
    components: ["C01", "C02"],
    states: ["dim", "lit"],
    personalization: "full",
    typography: [],
    screenshot: null,
    priority: 3,
    qa: pass(),
    responsive: "Hides below 767px; the dialogue carries the identity instead.",
    notes: "4.2 calls it S10A but 4.1's inventory has no such screen — see 4.4.",
  },
  {
    id: "S11",
    title: "Letter Experience",
    chapter: "Ch6 · The Letter",
    journey: "letter",
    frame: "s11",
    goal: "Meaning",
    purpose: "Everything else disappears. Paper, ink, handwriting, one letter worth keeping.",
    inputs: [],
    outputs: ["letter"],
    components: ["C05"],
    states: ["sealed", "unfolding", "read", "saved"],
    personalization: "maximum",
    typography: ["bodyLarge", "meta"],
    screenshot: 5,
    priority: 5,
    qa: pass(),
    responsive: "Full-screen reading mode; no environment behind the paper.",
    notes: "720px, radius 24px, 60ch measure. Body is 24px, not the 22px 4.2 specifies — see 4.4.",
  },
  {
    id: "S12",
    title: "Promise System",
    chapter: "Ch7 · The Promise",
    journey: "promise",
    frame: "s12",
    goal: "Action",
    purpose: "One sentence the user writes themselves. Typing lights the constellation.",
    inputs: ["promise"],
    outputs: ["promise"],
    components: ["C06", "C02"],
    states: ["empty", "typing", "valid", "sealed"],
    personalization: "high",
    typography: ["scene", "bodyLarge"],
    screenshot: null,
    priority: 4,
    qa: pass(),
    responsive: "Input full width; constellation 260px below.",
    notes: "640px input, 8–120 characters, three suggestions.",
  },
  {
    id: "S13",
    title: "Time Capsule",
    chapter: "Ch7 · The Promise",
    journey: "capsule",
    frame: "s13",
    goal: "Long-term engagement",
    purpose: "Choose when the Echo returns, then watch the promise become a permanent star.",
    inputs: ["capsuleDate"],
    outputs: ["capsuleDate"],
    components: ["Capsule", "C01"],
    states: ["default", "chosen", "sealing", "launched"],
    personalization: "medium",
    typography: ["scene", "body"],
    screenshot: null,
    priority: 4,
    qa: pass(),
    responsive: "Capsule 220px; date options stack.",
    notes: "30 / 90 / 365 days only.",
  },
  {
    id: "S14",
    title: "Final Observatory",
    chapter: "Ending",
    journey: "ending",
    frame: "s14",
    goal: "Hope",
    purpose: "The sky again, with one new star. Nothing left to do except leave and come back.",
    inputs: [],
    outputs: [],
    components: ["Starfield", "Display type"],
    states: ["arriving", "restored"],
    personalization: "low",
    typography: ["scene", "bodyLarge"],
    screenshot: null,
    priority: 4,
    qa: pass(),
    responsive: "Quote at 32px, buttons stacked.",
    notes: "Closing line 48px on desktop; the quote never uses an exclamation mark.",
  },
];

export const navigable = () => SCREENS.filter((screen) => !screen.insetOf);
export const insets = () => SCREENS.filter((screen) => screen.insetOf);
export const byId = (id) => SCREENS.find((screen) => screen.id === id) || null;

/** 4.2 screenshot priority: the five frames the project is judged on. */
export const DEMO_SHOTS = [1, 2, 3, 4, 5].map((rank) => {
  const screen = SCREENS.find((item) => item.screenshot === rank);
  return { rank, id: screen.id, title: screen.title, frame: screen.frame };
});

/* ---------------- audits ---------------- */

export function auditInventory() {
  const problems = [];
  const ids = new Set();

  for (const screen of SCREENS) {
    if (ids.has(screen.id)) problems.push("duplicate screen id: " + screen.id);
    ids.add(screen.id);
    for (const field of ["title", "chapter", "goal", "purpose", "personalization", "responsive"]) {
      if (!screen[field]) problems.push(`${screen.id} has no ${field}`);
    }
    if (!Array.isArray(screen.states) || screen.states.length === 0) problems.push(screen.id + " has no states");
    if (!screen.qa || Object.keys(screen.qa).length !== QA_TESTS.length) problems.push(screen.id + " has not passed all five QA tests");
    for (const test of QA_TESTS) {
      if (screen.qa?.[test.id] !== true) problems.push(`${screen.id} fails the ${test.label} test`);
    }
    if (screen.frame === null && !screen.frameNote) problems.push(screen.id + " has no frame and no explanation");
  }

  const nav = navigable();
  const expected = ["S00", "S01", "S02", "S03", "S04", "S05", "S04A", "S06", "S07", "S08", "S09", "S10", "S11", "S12", "S13", "S14"];
  if (nav.map((screen) => screen.id).join(",") !== expected.join(",")) {
    problems.push("navigable order is " + nav.map((screen) => screen.id).join(","));
  }
  if (insets().length !== 1 || insets()[0].id !== "S10A") problems.push("S10A is not the only inset");
  return problems;
}

/** Screens whose typography is not on the FEDS scale. */
export function auditTypography(scale) {
  const problems = [];
  for (const screen of SCREENS) {
    for (const step of screen.typography) {
      if (!scale.includes(step)) problems.push(`${screen.id} uses unknown type step: ${step}`);
    }
  }
  return problems;
}

/** Primitives that are not one of the six narrative components (3.2). */
export const PRIMITIVES = [
  "Display type",
  "Narration",
  "Canvas",
  "Starfield",
  "Input",
  "Chip",
  "CTA",
  "Capsule",
  "Shared Constellation",
  "World surface",
];

/** Component references must be FEDS components or declared primitives. */
export function auditComponents(fedsIds, primitives) {
  const problems = [];
  for (const screen of SCREENS) {
    for (const component of screen.components) {
      if (!fedsIds.includes(component) && !primitives.includes(component)) {
        problems.push(`${screen.id} references unknown component: ${component}`);
      }
    }
  }
  return problems;
}
