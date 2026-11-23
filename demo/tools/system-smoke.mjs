/* ============================================================
   FEDS spec page smoke test
   Loads demo/system/index.html in headless Chrome and fails on any
   console error, uncaught exception, failing conformance verdict or
   missing component section.

   Usage: node tools/system-smoke.mjs [baseUrl]
   ============================================================ */

import { spawn } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const BASE = process.argv[2] || "http://127.0.0.1:8137/system/index.html";
const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PORT = 9335;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitForHttp(url, timeout = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    try {
      const response = await fetch(url);
      if (response.ok) return await response.json();
    } catch {
      /* not up yet */
    }
    await sleep(200);
  }
  throw new Error("Chrome debugging endpoint did not start");
}

const profileDir = mkdtempSync(join(tmpdir(), "fe-feds-"));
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
  await waitForHttp(`http://127.0.0.1:${PORT}/json/version`);

  const target = await (
    await fetch(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent(BASE)}`, { method: "PUT" })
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
      problems.push("exception: " + (details.exception?.description || details.text));
    }
    if (message.method === "Runtime.consoleAPICalled" && message.params.type === "error") {
      problems.push("console error: " + message.params.args.map((arg) => arg.value ?? arg.description ?? "").join(" "));
    }
  });

  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const messageId = ++id;
      pending.set(messageId, { resolve, reject });
      socket.send(JSON.stringify({ id: messageId, method, params }));
    });

  const evaluate = async (expression) => {
    const result = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    if (result.exceptionDetails) problems.push("eval failed: " + result.exceptionDetails.text);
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

  await send("Runtime.enable");
  await send("Page.enable");

  await waitFor('!!document.querySelector("#verdict .badge")', "conformance verdict");

  const verdict = await evaluate('document.querySelector("#verdict .badge")?.textContent.trim() || ""');
  if (verdict !== "Conformant") problems.push("conformance verdict is: " + verdict);

  const checksText = await evaluate('document.querySelector("#verdict .muted")?.textContent || ""');
  if (!/\d+ checks/.test(checksText)) problems.push("check count missing: " + checksText);

  const counts = await evaluate(`(() => ({
    components: document.querySelectorAll("#componentList .comp").length,
    swatches: document.querySelectorAll(".swatch").length,
    contrastRows: document.querySelectorAll("#contrastBody tr").length,
    motionRows: document.querySelectorAll("#motionTokens .track").length,
    heroes: document.querySelectorAll("#heroes .comp").length,
    specimens: document.querySelectorAll(".specimen").length,
    spaces: document.querySelectorAll(".space-row").length,
  }))()`);

  const expected = { components: 6, swatches: 8, contrastRows: 9, motionRows: 5, heroes: 5, specimens: 6, spaces: 9 };
  for (const [key, value] of Object.entries(expected)) {
    if (counts?.[key] !== value) problems.push(`${key}: expected ${value}, got ${counts?.[key]}`);
  }

  const failingRows = await evaluate('document.querySelectorAll("#contrastBody td.fail").length');
  if (failingRows !== 0) problems.push(failingRows + " contrast rows fail AA");

  const echoBubbles = await evaluate('document.querySelectorAll("#componentList .feds-echo").length');
  if (echoBubbles !== 1) problems.push("Echo panel missing from component list");

  console.log("verdict:", verdict);
  console.log("counts:", JSON.stringify(counts));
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
  console.error("SYSTEM SMOKE FAILED");
  for (const problem of problems) console.error(" - " + problem);
  process.exit(1);
}

console.log("SYSTEM SMOKE PASSED");
