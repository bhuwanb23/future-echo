/* ============================================================
   Stage 4 QA board smoke test
   Loads demo/screens/index.html in headless Chrome and fails on any
   console error, uncaught exception, non-conformant verdict or
   missing section.
   ============================================================ */

import { spawn } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const BASE = process.argv[2] || "http://127.0.0.1:8137/screens/index.html";
const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PORT = 9336;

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

const profileDir = mkdtempSync(join(tmpdir(), "fe-screens-"));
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

  await waitFor('!!document.querySelector("#verdictBody .badge")', "verdict");

  const verdict = await evaluate('document.querySelector("#verdictBody .badge")?.textContent.trim() || ""');
  if (verdict !== "Conformant") problems.push("verdict is: " + verdict);

  const counts = await evaluate(`(() => ({
    rows: document.querySelectorAll("#inventoryBody tr").length,
    cards: document.querySelectorAll("#screenGrid .screen").length,
    flow: document.querySelectorAll("#flowLine span:not(.arrow)").length,
    streams: document.querySelectorAll("#streams .card").length,
    buckets: document.querySelectorAll("#buckets .bucket").length,
    phases: document.querySelectorAll("#buildOrder .phase").length,
    risks: document.querySelectorAll("#riskBody tr").length,
    assetGroups: document.querySelectorAll("#assetGroups .card").length,
    assets: document.querySelectorAll("#assetGroups tbody tr").length,
    milestones: document.querySelectorAll("#milestones > div").length,
    mobile: document.querySelectorAll("#mobileRules .card").length,
  }))()`);

  const expected = { rows: 17, cards: 17, flow: 16, streams: 5, buckets: 4, phases: 7, risks: 5, assetGroups: 4, assets: 27, milestones: 5, mobile: 3 };
  for (const [key, value] of Object.entries(expected)) {
    if (counts?.[key] !== value) problems.push(`${key}: expected ${value}, got ${counts?.[key]}`);
  }

  const brokenFrames = await evaluate(`(() => {
    const links = [...document.querySelectorAll('#inventoryBody a[href*="frames/"]')];
    return links.length;
  })()`);
  // 16 navigable screens, 15 frames: S04A has no frame yet (documented in 4.4).
  if (brokenFrames !== 15) problems.push("expected 15 frame links, got " + brokenFrames);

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
  console.error("SCREENS SMOKE FAILED");
  for (const problem of problems) console.error(" - " + problem);
  process.exit(1);
}

console.log("SCREENS SMOKE PASSED");
