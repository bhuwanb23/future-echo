/* ============================================================
   Future Echo — journey smoke test
   Drives demo/experience.html through all 16 scenes in headless Chrome
   over the DevTools protocol, and fails on any console error or
   uncaught exception.

   Usage: node tools/smoke.mjs [baseUrl]
   Requires Chrome. Set CHROME env var if it lives elsewhere.
   ============================================================ */

import { spawn } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const BASE = process.argv[2] || "http://127.0.0.1:8137/experience.html";
const CHROME =
  process.env.CHROME ||
  "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PORT = 9333;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitForHttp(url, timeout = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    try {
      const response = await fetch(url);
      if (response.ok) return await response.json();
    } catch (error) {
      /* not up yet */
    }
    await sleep(200);
  }
  throw new Error("Chrome debugging endpoint did not start");
}

const profileDir = mkdtempSync(join(tmpdir(), "fe-chrome-"));
const chrome = spawn(
  CHROME,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--no-first-run",
    "--remote-debugging-port=" + PORT,
    "--user-data-dir=" + profileDir,
    "about:blank",
  ],
  { stdio: "ignore" },
);

const problems = [];
let socket = null;

try {
  await waitForHttp("http://127.0.0.1:" + PORT + "/json/version");

  const target = await (
    await fetch("http://127.0.0.1:" + PORT + "/json/new?" + encodeURIComponent(BASE), { method: "PUT" })
  ).json();

  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });

  let id = 0;
  const pending = new Map();

  socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(message.error.message));
      else resolve(message.result);
      return;
    }
    if (message.method === "Runtime.exceptionThrown") {
      const details = message.params.exceptionDetails;
      const description = details.exception?.description || details.exception?.value || details.text || "unknown";
      problems.push("exception: " + String(description).split("\n").slice(0, 4).join(" | "));
    }
    if (message.method === "Runtime.consoleAPICalled" && message.params.type === "error") {
      const text = message.params.args.map((arg) => arg.value ?? arg.description ?? "").join(" ");
      problems.push("console error: " + text);
    }
  });

  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const messageId = ++id;
      pending.set(messageId, { resolve, reject });
      socket.send(JSON.stringify({ id: messageId, method, params }));
    });

  const evaluate = async (expression) => {
    const result = await send("Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (result.exceptionDetails) {
      problems.push("eval failed: " + expression + " → " + result.exceptionDetails.text);
    }
    return result.result?.value;
  };

  const waitFor = async (expression, label, timeout = 12000) => {
    const start = Date.now();
    while (Date.now() - start < timeout) {
      if (await evaluate(expression)) return true;
      await sleep(120);
    }
    problems.push("timeout waiting for: " + label);
    return false;
  };

  const scene = () => evaluate('document.querySelector("[data-scene]")?.dataset.scene || ""');
  const click = async (selector) => evaluate('(() => { const el = document.querySelector(' + JSON.stringify(selector) + '); if (!el) return false; el.click(); return true; })()');
  const type = async (selector, value) =>
    evaluate(
      '(() => { const el = document.querySelector(' +
        JSON.stringify(selector) +
        "); if (!el) return false; el.value = " +
        JSON.stringify(value) +
        "; el.dispatchEvent(new Event('input', { bubbles: true })); return true; })()",
    );

  await send("Runtime.enable");
  await send("Page.enable");

  await waitFor('!!document.querySelector("#begin")', "intro");
  if ((await scene()) !== "intro") problems.push("expected intro, got " + (await scene()));

  await click("#begin");
  await waitFor('document.querySelector("[data-scene]").dataset.scene === "observatory"', "observatory");
  await click("#enter");

  await waitFor('!!document.querySelector("#dreamInput")', "dream input");
  await type("#dreamInput", "Build a studio where the work is mine and the people I love can join.");
  await click("#next");

  await waitFor('!!document.querySelector("#fearInput")', "fear input");
  await type("#fearInput", "I am afraid of waiting years and never finding out if I could.");
  await click("#next");

  await waitFor('document.querySelector("[data-scene]").dataset.scene === "path"', "path");
  await click('.chip[data-value="builder"]');
  await click("#continue");

  await waitFor('document.querySelector("[data-scene]").dataset.scene === "habit"', "habit");
  await click('.chip[data-value="building"]');
  await click("#continue");

  await waitFor('document.querySelector("[data-scene]").dataset.scene === "age"', "age");
  await click('.chip[data-value="25-34"]');
  await click("#continue");

  await waitFor('document.querySelector("[data-scene]").dataset.scene === "analysis"', "analysis");
  const narration = await evaluate('document.querySelector(".narration")?.textContent || ""');
  if (!narration || narration.length < 30) problems.push("analysis narration missing");
  const traits = await evaluate('document.querySelectorAll(".traits span").length');
  if (traits !== 3) problems.push("expected 3 traits, got " + traits);
  await click("#continue");

  await waitFor('document.querySelector("[data-scene]").dataset.scene === "fracture"', "fracture");
  await click("#through");

  await waitFor('document.querySelector("[data-scene]").dataset.scene === "select"', "select");
  await click('.world[data-id="brave"]');
  await click("#walk");

  await waitFor('document.querySelector("[data-scene]").dataset.scene === "waiting"', "waiting");
  await click("#continue");

  await waitFor('document.querySelector("[data-scene]").dataset.scene === "echo"', "echo");

  let guard = 0;
  while ((await scene()) === "echo" && guard < 40) {
    await sleep(400);
    await click("#echoActions button");
    guard += 1;
  }
  if (guard >= 40) problems.push("echo conversation did not finish");

  await waitFor('document.querySelector("[data-scene]").dataset.scene === "letter"', "letter");
  const paragraphs = await evaluate('document.querySelectorAll(".sheet p.body-text").length');
  if (paragraphs !== 8) problems.push("expected 8 letter paragraphs, got " + paragraphs);
  const letterWords = await evaluate('document.querySelector(".sheet")?.innerText.split(/\\s+/).filter(Boolean).length || 0');
  if (letterWords < 400) problems.push("letter is too short on screen: " + letterWords + " words");
  const signature = await evaluate('document.querySelector(".sheet .sig span:last-child")?.textContent || ""');
  if (signature !== "Your Echo") problems.push("bad signature: " + signature);
  await click("#continue");

  await waitFor('document.querySelector("[data-scene]").dataset.scene === "promise"', "promise");
  const suggestions = await evaluate('document.querySelectorAll(".suggestion").length');
  if (suggestions !== 3) problems.push("expected 3 suggestions, got " + suggestions);
  await click(".suggestion");
  await click("#savePromise");

  await waitFor('document.querySelector("[data-scene]").dataset.scene === "capsule"', "capsule");
  await click("#seal");

  await waitFor('document.querySelector("[data-scene]").dataset.scene === "ending"', "ending", 8000);
  const quote = await evaluate('document.querySelector(".quote")?.textContent || ""');
  if (!quote.includes("invitation")) problems.push("ending quote missing");

  const stored = await evaluate(
    '(() => { const raw = localStorage.getItem("future-echo.profile.v1"); if (!raw) return null; const p = JSON.parse(raw); return { state: p.capsuleDate ? "complete" : "open", promise: p.promise, visits: p.visits }; })()',
  );
  if (!stored || stored.state !== "complete" || !stored.promise) {
    problems.push("profile was not persisted correctly: " + JSON.stringify(stored));
  }

  console.log("scenes walked: intro → ending");
  console.log("persisted:", JSON.stringify(stored));

  // Stage 2.9: reloading a completed journey must land on the return visit,
  // not the ending and not the flow.
  await send("Page.reload", { ignoreCache: true });
  await waitFor('document.querySelector("[data-scene]")?.dataset.scene === "return"', "return visit", 10000);
  const visitLabel = await evaluate('document.querySelector(".eyebrow")?.textContent || ""');
  if (!visitLabel.includes("Progress")) problems.push("return visit did not advance: " + visitLabel);
  console.log("return visit:", visitLabel.trim());
} catch (error) {
  problems.push("fatal: " + error.message);
} finally {
  if (socket) socket.close();
  chrome.kill();
  await sleep(300);
  try {
    rmSync(profileDir, { recursive: true, force: true, maxRetries: 3 });
  } catch {
    /* Windows can keep a handle on the Chrome profile briefly; a leftover temp dir is harmless. */
  }
}

if (problems.length) {
  console.error("SMOKE FAILED");
  for (const problem of problems) console.error(" - " + problem);
  process.exit(1);
}

console.log("SMOKE PASSED");
