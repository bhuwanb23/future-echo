/* ============================================================
   Stage 5.2 / 7.3 — scene lifecycle contract
   Order: previous.exit → next.preload → mount → next.enter
   A superseded show() must never mount.
   ============================================================ */

import test from "node:test";
import assert from "node:assert/strict";

import { createView, createSceneEngine } from "./scene-engine.js";

function recorder() {
  const calls = [];
  return { calls, log: (name) => calls.push(name) };
}

test("lifecycle order is exit → preload → mount → enter", async () => {
  const { calls, log } = recorder();
  const views = {
    a: () =>
      createView({
        html: "a",
        preload: () => log("a.preload"),
        enter: () => log("a.enter"),
        exit: () => log("a.exit"),
      }),
    b: () =>
      createView({
        html: "b",
        preload: async () => log("b.preload"),
        enter: () => log("b.enter"),
        exit: () => log("b.exit"),
      }),
  };

  const engine = createSceneEngine({ views, mount: (view) => log("mount:" + view.html) });
  await engine.show("a");
  await engine.show("b");

  assert.deepEqual(calls, [
    "a.preload",
    "mount:a",
    "a.enter",
    "a.exit",
    "b.preload",
    "mount:b",
    "b.enter",
  ]);
  assert.equal(engine.id, "b");
});

test("an async preload blocks the mount until it settles", async () => {
  let release;
  const gate = new Promise((resolve) => {
    release = resolve;
  });
  const mounted = [];

  const engine = createSceneEngine({
    views: { slow: () => createView({ html: "slow", preload: () => gate }) },
    mount: (view) => mounted.push(view.html),
  });

  const pending = engine.show("slow");
  await new Promise((resolve) => setTimeout(resolve, 10));
  assert.deepEqual(mounted, []);

  release();
  await pending;
  assert.deepEqual(mounted, ["slow"]);
});

test("a superseded show never mounts, and its exit is not called", async () => {
  const exited = [];
  const mounted = [];
  const views = {
    slow: () =>
      createView({
        html: "slow",
        preload: () => new Promise((resolve) => setTimeout(resolve, 30)),
        exit: () => exited.push("slow"),
      }),
    fast: () => createView({ html: "fast", exit: () => exited.push("fast") }),
  };

  const engine = createSceneEngine({
    views,
    mount: (view) => mounted.push(view.html),
  });

  const first = engine.show("slow");
  const second = engine.show("fast");
  await Promise.all([first, second]);

  assert.deepEqual(mounted, ["fast"]);
  assert.equal(engine.id, "fast");
  assert.ok(!exited.includes("slow"));
});

test("an unknown scene throws before the live scene is torn down", async () => {
  const { calls, log } = recorder();
  const engine = createSceneEngine({
    views: { a: () => createView({ html: "a", exit: () => log("a.exit") }) },
    mount: () => log("mount"),
  });

  await engine.show("a");
  await assert.rejects(() => engine.show("nope"), /Unknown scene/);
  assert.equal(engine.id, "a");
  assert.deepEqual(calls, ["mount"]);
});

test("history records scenes in order and destroy exits the live one", async () => {
  const { calls, log } = recorder();
  const engine = createSceneEngine({
    views: {
      a: () => createView({ html: "a", exit: () => log("a.exit") }),
      b: () => createView({ html: "b", exit: () => log("b.exit") }),
    },
    mount: () => {},
  });

  await engine.show("a");
  await engine.show("b");
  await engine.destroy();

  assert.deepEqual(engine.history(), ["a", "b"]);
  assert.equal(engine.id, null);
  assert.deepEqual(calls, ["a.exit", "b.exit"]);
});

test("a scene with no hooks still mounts, and views are rebuilt per show", async () => {
  let built = 0;
  const engine = createSceneEngine({
    views: { plain: () => (built += 1, createView({ html: "plain" })) },
    mount: () => {},
  });

  await engine.show("plain");
  await engine.show("plain");
  assert.equal(built, 2);
});
