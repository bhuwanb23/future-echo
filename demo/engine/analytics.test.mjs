/* ============================================================
   Stage 5.9 analytics tests + Stage 5.2 scene lifecycle tests run
   separately; this file covers the event log, the KPIs and the
   privacy rule (no user text, ever).
   ============================================================ */

import test from "node:test";
import assert from "node:assert/strict";

import { createAnalytics, EVENTS, KPIS, LOG_CAP } from "./analytics.js";
import { Experience } from "./index.js";
import { createStorage } from "./profile.js";

function memoryStorage() {
  const data = new Map();
  return {
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => data.set(key, String(value)),
    removeItem: (key) => data.delete(key),
  };
}

function scope() {
  return { localStorage: memoryStorage() };
}

function runJourney(exp) {
  exp.setInput("dream", "Build a studio where the work is mine.");
  exp.setInput("fear", "I am afraid of wasted potential.");
  exp.setInput("path", "creator");
  exp.setInput("habit", "building");
  exp.setInput("ageBracket", "25-34");
  exp.analyse();
  exp.chooseFuture("brave");
  exp.startEcho();
  exp.writeLetter();
  exp.markLetterRead();
  exp.makePromise("I will publish one thing this week.");
  exp.seal(30);
  exp.complete();
}

test("the journey emits every documented event exactly once", () => {
  const exp = new Experience({ profile: undefined, storage: createStorage(scope()) });
  runJourney(exp);

  const events = exp.analytics.all();
  const names = events.map((event) => event.name);
  for (const name of Object.values(EVENTS)) {
    if (name === EVENTS.chapterCompleted) continue;
    assert.equal(names.filter((n) => n === name).length, 1, name + " should be logged once");
  }

  const chapters = events.filter((e) => e.name === EVENTS.chapterCompleted).map((e) => e.props.chapter);
  assert.equal(new Set(chapters).size, chapters.length, "each chapter completes at most once");
  assert.ok(chapters.length >= 6);
});

test("the two KPIs are derived from the log, not stored flags", () => {
  const exp = new Experience({ profile: undefined, storage: createStorage(scope()) });
  runJourney(exp);

  const summary = exp.analytics.summary();
  assert.equal(summary.kpis.reachedEcho, true);
  assert.equal(summary.kpis.promiseCreated, true);
  assert.equal(summary.lettersRead, 1);
  assert.equal(summary.capsulesCreated, 1);
  assert.equal(summary.futures.brave, 1);
  assert.ok(summary.chapters.includes("ending"));
  assert.equal(Object.values(KPIS).length, 2);
});

test("no event carries the dream, the fear or the promise text", () => {
  const exp = new Experience({ profile: undefined, storage: createStorage(scope()) });
  runJourney(exp);

  const serialised = JSON.stringify(exp.analytics.all());
  assert.equal(serialised.includes("Build a studio"), false);
  assert.equal(serialised.includes("wasted potential"), false);
  assert.equal(serialised.includes("publish one thing"), false);
});

test("events deduplicate when the same step is re-entered", () => {
  const exp = new Experience({ profile: undefined, storage: createStorage(scope()) });
  runJourney(exp);
  const before = exp.analytics.all().length;

  exp.markLetterRead();
  exp.complete();
  assert.equal(exp.analytics.all().length, before);
});

test("the log is capped and survives a blocked storage", () => {
  const analytics = createAnalytics(scope(), { cap: 3 });
  for (let i = 0; i < 6; i += 1) analytics.record(EVENTS.chapterCompleted, { chapter: "c" + i });
  assert.equal(analytics.all().length, 3);
  assert.equal(analytics.summary().chapters.length, 3);

  const blocked = createAnalytics(
    {
      get localStorage() {
        throw new Error("blocked");
      },
    },
    {},
  );
  const event = blocked.record(EVENTS.reachedEcho, {});
  assert.equal(event.name, EVENTS.reachedEcho);
  assert.equal(blocked.all().length, 1);
});

test("unknown event names are refused, not stored", () => {
  const analytics = createAnalytics(scope());
  assert.equal(analytics.record("made_up_event", { x: 1 }), null);
  assert.equal(analytics.all().length, 0);
  assert.ok(LOG_CAP >= 100);
});
