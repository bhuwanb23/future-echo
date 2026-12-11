import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));

const canonical = read("../data/canonical-content.json");
const copySystem = read("../data/copy-system.json");
const echoDialogue = read("../data/echo-dialogue.json");
const letterTemplates = read("../data/letter-templates.json");

function walkStrings(value, path = "") {
  if (typeof value === "string") return [[path, value]];
  if (Array.isArray(value)) {
    return value.flatMap((item, index) => walkStrings(item, `${path}[${index}]`));
  }
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, child]) =>
      walkStrings(child, path ? `${path}.${key}` : key),
    );
  }
  return [];
}

const rulePath = /(^|\.)(rules|voiceRules|forbidden|banned)($|\.|\[)/;

test("the canonical snapshot carries the Stage 1 contract", () => {
  assert.equal(canonical.version, "future-echo/narrative-content@1");
  assert.equal(canonical.rules.letterParts.length, 8);
  assert.equal(canonical.rules.echoTurnCount, 9);
  assert.equal(canonical.rules.echoStageOrder.length, 9);
  assert.equal(canonical.letters.signature, "Your Echo");
  assert.ok(canonical.rules.bannedWords.includes("journey"));
  assert.ok(canonical.timing.waitingDurations.forgotten > 0);
});

test("the demo's narrative fixtures already agree with the canonical bans", () => {
  const forbidden = copySystem.rules.forbidden.join(" ").toLowerCase();
  const demoVoiceRules = JSON.stringify(echoDialogue.voiceRules).toLowerCase();

  assert.ok(forbidden.includes("journey"));
  assert.ok(demoVoiceRules.includes("journey"));

  assert.ok(Object.keys(letterTemplates.variants).length > 0);
  assert.ok(copySystem.screens && Object.keys(copySystem.screens).length > 0);
});

test("no authored demo string uses a canonical banned word", () => {
  const corpus = [copySystem, echoDialogue, letterTemplates].flatMap((document) =>
    walkStrings(document),
  );

  for (const [path, value] of corpus) {
    if (rulePath.test(path)) continue;
    for (const word of canonical.rules.bannedWords) {
      assert.ok(
        !new RegExp(`\\b${word}\\b`, "i").test(value),
        `${path} uses banned word "${word}": ${value}`,
      );
    }
  }
});
