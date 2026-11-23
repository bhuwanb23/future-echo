/* ============================================================
   Future Echo — Stage 7 engineering execution plan
   This is the executable half of Stage 7: the repository shape, the
   sprint plan, the build order and the canonical demo path, kept as
   data so a test can prove the plan is internally consistent and that
   the canonical demo actually runs through the engine.
   ============================================================ */

import { Experience } from "../engine/index.js";
import { createStorage } from "../engine/profile.js";
import { validatePromise } from "../engine/promise.js";
import { letterWordCount, auditLetter } from "../engine/letter.js";

export const REPOSITORY = {
  name: "future-echo",
  strategy: "single Next.js application, no monorepo",
  forbidden: ["turborepo", "nx", "microservices"],
};

export const BRANCHING = ["main", "develop", "feature/*"];

export const FOLDERS = [
  "src/app",
  "src/scenes",
  "src/components",
  "src/modules",
  "src/stores",
  "src/hooks",
  "src/prompts",
  "src/audio",
  "src/motion",
  "src/shaders",
  "src/assets",
  "src/lib",
  "src/types",
];

export const SCENES = [
  "opening",
  "observatory",
  "reflection",
  "fracture",
  "waiting-room",
  "echo",
  "letter",
  "promise",
  "finale",
];

export const STORES = [
  { name: "experience", fields: ["currentScene", "progress", "motionEnabled", "audioEnabled"] },
  { name: "profile", fields: ["dream", "fear", "habit", "path", "ageRange"] },
  { name: "identity", fields: ["archetype", "fearProfile", "becomingStage"] },
  { name: "outcome", fields: ["selectedFuture", "echoResponse", "letter", "promise"] },
];

export const SCENE_CONTRACT = ["view", "motion", "audio", "actions", "transition"];

export const AI_ROUTES = ["/api/analyze", "/api/future", "/api/echo", "/api/letter", "/api/promise"];

export const MOTION_OWNERS = {
  gsap: ["chapter transitions", "fracture", "scroll choreography"],
  framerMotion: ["buttons", "cards", "text", "micro interactions"],
};

export const PROMPT_RUNTIME = ["systemPrompt", "userPrompt", "schema"];

export const CAPSULE_STORAGE = "localStorage";

export const SPRINTS = [
  { id: 1, name: "Foundation", deliverables: ["Next.js", "Tailwind", "Zustand", "Scene framework"], success: "Application runs." },
  { id: 2, name: "Observatory", deliverables: ["Hero", "Particles", "Intro"], success: "User can enter experience." },
  { id: 3, name: "Reflection", deliverables: ["Inputs", "Constellation"], success: "Profile captured." },
  { id: 4, name: "Fracture", deliverables: ["Signature moment", "Future selection"], success: "Judges say \"Wow\"." },
  { id: 5, name: "Echo", deliverables: ["Room", "Dialogue system"], success: "Emotional connection exists." },
  { id: 6, name: "Letter", deliverables: ["Personal letter generation"], success: "Users save screenshots." },
  { id: 7, name: "Promise + Capsule", deliverables: ["Ending", "Persistence"], success: "Experience complete." },
  { id: 8, name: "Polish", deliverables: ["audio", "transitions", "bug fixes", "performance"], success: "Submission quality." },
];

export const BUILD_ORDER = [
  "Framework",
  "Inputs",
  "State",
  "AI",
  "Letter",
  "Fracture",
  "Echo",
  "Polish",
];

export const DEMO_SCRIPT = {
  dream: "Build meaningful work",
  fear: "Wasted potential",
  path: "creator",
  habit: "building",
  future: "brave",
  promise: "I will talk to one potential customer",
  inputs: {
    dream: "Build a studio where the work is mine and the people I love can join.",
    fear: "I am afraid of waiting years and never finding out if I could.",
    path: "builder",
    habit: "building",
    ageBracket: "25-34",
    future: "brave",
    promise: "I will begin before I feel ready.",
  },
};

export const EXIT_CRITERIA = [
  "Repository Structure Locked",
  "Folder Structure Locked",
  "AI Architecture Locked",
  "Scene Engine Locked",
  "Motion Engine Locked",
  "State Management Locked",
  "Sprint Plan Locked",
  "Build Order Locked",
  "Demo Plan Locked",
];

function memoryStorage() {
  const data = new Map();
  return {
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => data.set(key, String(value)),
    removeItem: (key) => data.delete(key),
  };
}

export function validatePlan() {
  const errors = [];

  if (REPOSITORY.forbidden.some((item) => FOLDERS.includes(item))) errors.push("forbidden folder present");
  if (SCENES.length !== 9) errors.push("expected nine scenes");
  if (STORES.length !== 4) errors.push("expected four stores");
  if (SPRINTS.length !== 8) errors.push("expected eight sprints");
  if (BUILD_ORDER.length !== 8) errors.push("expected eight build stages");
  if (!EXIT_CRITERIA.length) errors.push("exit criteria missing");
  if (!AI_ROUTES.every((route) => route.startsWith("/api/"))) errors.push("bad route");
  if (SCENE_CONTRACT.length !== 5) errors.push("bad scene contract");

  const sprintIds = SPRINTS.map((sprint) => sprint.id);
  for (let i = 0; i < sprintIds.length; i += 1) {
    if (sprintIds[i] !== i + 1) errors.push("sprints must be numbered in order");
  }

  return errors;
}

export function runDemoScript() {
  const storage = createStorage({ localStorage: memoryStorage() });
  const exp = new Experience({ storage });
  const inputs = DEMO_SCRIPT.inputs;

  exp.setInput("dream", inputs.dream);
  exp.setInput("fear", inputs.fear);
  exp.setInput("path", inputs.path);
  exp.setInput("habit", inputs.habit);
  exp.setInput("ageBracket", inputs.ageBracket);
  exp.analyse();
  exp.chooseFuture(inputs.future);
  exp.startEcho();
  const letter = exp.writeLetter();
  exp.makePromise(inputs.promise);
  exp.seal(30);
  exp.complete();

  const identity = exp.profile.archetype;
  const promiseCheck = validatePromise(inputs.promise);

  return {
    identity: identity.label + " / " + identity.secondaryLabel,
    future: exp.profile.futureSelection,
    letterParts: letter.paragraphs.length,
    letterWords: letterWordCount(letter),
    letterAudit: auditLetter(letter),
    promiseOk: promiseCheck.ok,
    state: exp.state,
    visits: exp.profile.visits,
  };
}
