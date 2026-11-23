import test from "node:test";
import assert from "node:assert/strict";

import {
  validatePlan,
  runDemoScript,
  SPRINTS,
  BUILD_ORDER,
  SCENES,
  STORES,
  EXIT_CRITERIA,
} from "./plan.js";

test("the Stage 7 plan is internally consistent", () => {
  assert.deepEqual(validatePlan(), []);
  assert.equal(SPRINTS.length, 8);
  assert.equal(BUILD_ORDER[0], "Framework");
  assert.equal(BUILD_ORDER[BUILD_ORDER.length - 1], "Polish");
  assert.equal(SCENES.includes("echo"), true);
  assert.equal(STORES.map((store) => store.name).join(","), "experience,profile,identity,outcome");
  assert.equal(EXIT_CRITERIA.length, 9);
});

test("the canonical demo path runs end to end through the engine", () => {
  const result = runDemoScript();
  assert.equal(result.state, "COMPLETE");
  assert.equal(result.future, "brave");
  assert.equal(result.letterParts, 8);
  assert.ok(result.letterWords >= 400 && result.letterWords <= 700);
  assert.deepEqual(result.letterAudit, []);
  assert.equal(result.promiseOk, true);
  assert.equal(result.visits, 1);
  assert.match(result.identity, /Builder/);
});
