/* ============================================================
   Future Echo — Journey UI
   A thin renderer over the Stage 2 engine. No product logic lives here:
   every decision (what is legal, what is generated, what is stored) is
   delegated to ../engine/index.js.
   ============================================================ */

import { Experience } from "../engine/index.js";
import { createSceneEngine } from "./scene-engine.js";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const stage = document.getElementById("stage");
const barFill = document.getElementById("barFill");
const barTrack = document.getElementById("barTrack");
const chapterLabel = document.getElementById("chapterLabel");
const devpanel = document.getElementById("devpanel");
const devToggle = document.getElementById("devToggle");

const exp = new Experience();

/* ---------------- steps ---------------- */

const STEPS = [
  { id: "intro", chapter: "Intro" },
  { id: "observatory", chapter: "Observatory" },
  { id: "dream", chapter: "Reflection · 1 of 5" },
  { id: "fear", chapter: "Reflection · 2 of 5" },
  { id: "path", chapter: "Reflection · 3 of 5" },
  { id: "habit", chapter: "Reflection · 4 of 5" },
  { id: "age", chapter: "Reflection · 5 of 5" },
  { id: "analysis", chapter: "The Weight You Carry" },
  { id: "fracture", chapter: "The Fracture" },
  { id: "select", chapter: "Future Selection" },
  { id: "waiting", chapter: "Lost Futures" },
  { id: "echo", chapter: "The Echo" },
  { id: "letter", chapter: "The Letter" },
  { id: "promise", chapter: "The Promise" },
  { id: "capsule", chapter: "The Time Capsule" },
  { id: "ending", chapter: "Ending" },
  { id: "return", chapter: "Welcome back" },
];

const esc = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (character) => {
    const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return entities[character];
  });

function chrome(stepId) {
  const index = Math.max(0, STEPS.findIndex((step) => step.id === stepId));
  const meta = STEPS[index];
  const percent = STEPS.length > 1 ? Math.round((index / (STEPS.length - 1)) * 100) : 0;

  chapterLabel.textContent = meta.chapter;
  barFill.style.transform = "scaleX(" + percent / 100 + ")";
  barTrack.setAttribute("aria-valuenow", String(percent));
  document.title = meta.chapter + " — Future Echo";

  if (devpanel.classList.contains("open")) renderDev();
}

let keyCleanup = null;

let echoStop = null;

// 5.2 / 7.3 — scenes own their lifecycle; the engine owns the ordering.
// Built lazily because `views` is declared below this point.
let sceneEngine = null;

function getSceneEngine() {
  if (!sceneEngine) {
    sceneEngine = createSceneEngine({
      views,
      mount(view, stepId) {
        if (keyCleanup) {
          keyCleanup();
          keyCleanup = null;
        }

        stage.innerHTML = view.html;
        window.FutureEchoStars?.scan(stage);
        chrome(stepId);

        if (view.mount) view.mount();

        const focusTarget = stage.querySelector("[data-focus]");
        if (focusTarget) focusTarget.focus({ preventScroll: true });
        window.scrollTo(0, 0);
      },
    });
  }
  return sceneEngine;
}

function render(stepId) {
  return getSceneEngine()
    .show(stepId)
    .catch((error) => {
      console.error("Scene failed:", stepId, error);
    });
}

/* ---------------- views ---------------- */

const views = {
  intro() {
    return {
      html: `
        <section class="scene" data-scene="intro" style="background:#000">
          <div class="scene-inner">
            <p class="display" style="font-size:clamp(20px,2.2vw,30px);font-weight:500;line-height:1.4;max-width:820px;color:rgba(226,235,250,.62)">
              Every future begins as a possibility.
            </p>
            <div class="actions">
              <button class="btn" id="begin" data-focus>Begin</button>
            </div>
          </div>
        </section>`,
      mount() {
        document.getElementById("begin").addEventListener("click", () => render("observatory"));
      },
    };
  },

  observatory() {
    return {
      html: `
        <section class="scene" data-scene="observatory">
          <canvas class="starfield" data-starfield data-count="1000" data-speed="0.1" data-hue="cyan"></canvas>
          <div class="scene-inner">
            <p class="eyebrow">The Observatory of Futures</p>
            <h1 class="display" style="max-width:720px" tabindex="-1" data-focus>Meet the person<br />you're becoming.</h1>
            <p class="body-lg" style="max-width:620px">
              Every future begins as a possibility. Most possibilities disappear without anyone noticing.
            </p>
            <div class="actions">
              <button class="btn" id="enter">Enter Observatory</button>
              <span class="eyebrow">≈ 4 minutes</span>
            </div>
          </div>
        </section>`,
      mount() {
        document.getElementById("enter").addEventListener("click", () => render("dream"));
      },
    };
  },

  dream() {
    const value = exp.profile.dream;
    return {
      html: `
        <section class="scene" data-scene="dream">
          <canvas class="starfield" data-starfield data-count="320" data-speed="0.06" data-hue="cyan" data-dim="0.8"></canvas>
          <div class="scene-inner">
            <div class="dream-orb" aria-hidden="true" style="width:80px;height:80px;border-radius:50%;background:radial-gradient(circle at 50% 45%,#e9fdff,#6ee7ff 40%,rgba(110,231,255,.12) 70%,transparent 72%);box-shadow:0 0 70px var(--glow-cyan)"></div>
            <h1 class="h2 q" tabindex="-1" data-focus>What future calls to you?</h1>
            <p class="sub">Say it the way you'd say it to yourself.</p>
            <form class="field" id="form">
              <label for="dreamInput">Dream</label>
              <input class="input" id="dreamInput" type="text" maxlength="200" autocomplete="off"
                placeholder="A studio where the work is mine." value="${esc(value)}" />
              <p class="counter" id="counter"></p>
              <div class="actions">
                <button class="btn" id="next" type="submit">Continue</button>
              </div>
            </form>
          </div>
        </section>`,
      mount() {
        const input = document.getElementById("dreamInput");
        const counter = document.getElementById("counter");
        const next = document.getElementById("next");

        const sync = () => {
          const length = input.value.trim().length;
          counter.textContent = length + " / 200";
          counter.classList.toggle("warn", length > 0 && length < 10);
          const ok = length >= 10;
          next.disabled = !ok;
          next.setAttribute("aria-disabled", String(!ok));
        };

        input.addEventListener("input", sync);
        document.getElementById("form").addEventListener("submit", (event) => {
          event.preventDefault();
          exp.setInput("dream", input.value.trim());
          render("fear");
        });
        sync();
        input.focus();
      },
    };
  },

  fear() {
    return {
      html: `
        <section class="scene" data-scene="fear">
          <canvas class="starfield" data-starfield data-count="280" data-speed="0.05" data-hue="cyan" data-dim="0.7"></canvas>
          <div class="scene-inner">
            <p class="eyebrow">Dream · held</p>
            <p class="sub" style="max-width:560px;color:var(--ink-2)">“${esc(exp.profile.dream)}”</p>
            <h1 class="h2 q" tabindex="-1" data-focus>What are you most afraid of becoming?</h1>
            <p class="sub">Fear is not the opposite of a dream. It's its shape.</p>
            <form class="field" id="form">
              <label for="fearInput">Fear</label>
              <input class="input" id="fearInput" type="text" maxlength="200" autocomplete="off"
                placeholder="Someone who never tried." value="${esc(exp.profile.fear)}" />
              <p class="counter" id="counter"></p>
              <div class="actions">
                <button class="btn" id="next" type="submit">Continue</button>
              </div>
            </form>
          </div>
        </section>`,
      mount() {
        const input = document.getElementById("fearInput");
        const counter = document.getElementById("counter");
        const next = document.getElementById("next");

        const sync = () => {
          const length = input.value.trim().length;
          counter.textContent = length + " / 200";
          counter.classList.toggle("warn", length > 0 && length < 10);
          const ok = length >= 10;
          next.disabled = !ok;
          next.setAttribute("aria-disabled", String(!ok));
        };

        input.addEventListener("input", sync);
        document.getElementById("form").addEventListener("submit", (event) => {
          event.preventDefault();
          exp.setInput("fear", input.value.trim());
          render("path");
        });
        sync();
        input.focus();
      },
    };
  },

  path: () => choiceStep({
    step: "path",
    key: "path",
    eyebrow: "Identity · 3 of 5",
    title: "Which road are you<br />walking today?",
    sub: "It changes what the future thinks you already carry.",
    options: [
      ["student", "Student"],
      ["professional", "Professional"],
      ["builder", "Builder"],
      ["creator", "Creator"],
      ["explorer", "Explorer"],
    ],
    next: "habit",
    cta: "Continue",
  }),

  habit: () => choiceStep({
    step: "habit",
    key: "habit",
    eyebrow: "Identity · 4 of 5",
    title: "What do you practice<br />most often?",
    sub: "You become what you repeat.",
    options: [
      ["building", "Building"],
      ["learning", "Learning"],
      ["reflecting", "Reflecting"],
      ["connecting", "Connecting"],
      ["avoiding", "Avoiding"],
    ],
    next: "age",
    cta: "Continue",
  }),

  age: () => choiceStep({
    step: "age",
    key: "ageBracket",
    eyebrow: "Identity · 5 of 5",
    title: "Where are you<br />in time?",
    sub: "Only used to tune the voice. Never shown, never scored.",
    options: [
      ["18-24", "18–24"],
      ["25-34", "25–34"],
      ["35-49", "35–49"],
      ["50+", "50+"],
    ],
    next: "analysis",
    cta: "See my constellation",
  }),

  analysis() {
    if (!exp.profile.archetype) exp.analyse();
    const identity = exp.profile.archetype;
    const narration = exp.narration();

    return {
      html: `
        <section class="scene" data-scene="analysis">
          <canvas class="starfield" data-starfield data-count="420" data-speed="0.05" data-hue="cyan" data-dim="0.7"></canvas>
          <div class="scene-inner">
            <p class="eyebrow">Identity becoming visible</p>

            <svg class="constellation" viewBox="0 0 800 620" role="img" aria-label="Your constellation">
              <defs>
                <radialGradient id="jDream" cx="50%" cy="45%" r="55%">
                  <stop offset="0%" stop-color="#e9fdff" /><stop offset="45%" stop-color="#6ee7ff" />
                  <stop offset="100%" stop-color="#6ee7ff" stop-opacity="0" />
                </radialGradient>
                <radialGradient id="jFear" cx="50%" cy="48%" r="55%">
                  <stop offset="0%" stop-color="#7c88ab" /><stop offset="55%" stop-color="#3a4464" />
                  <stop offset="100%" stop-color="#3a4464" stop-opacity="0" />
                </radialGradient>
                <radialGradient id="jHabit" cx="50%" cy="48%" r="55%">
                  <stop offset="0%" stop-color="#dcc4ff" /><stop offset="50%" stop-color="#c084fc" />
                  <stop offset="100%" stop-color="#c084fc" stop-opacity="0" />
                </radialGradient>
                <radialGradient id="jPath" cx="50%" cy="48%" r="55%">
                  <stop offset="0%" stop-color="#fff0c9" /><stop offset="50%" stop-color="#ffd166" />
                  <stop offset="100%" stop-color="#ffd166" stop-opacity="0" />
                </radialGradient>
                <linearGradient id="jLink" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#6ee7ff" stop-opacity="0.7" />
                  <stop offset="100%" stop-color="#c084fc" stop-opacity="0.5" />
                </linearGradient>
              </defs>
              <g stroke="url(#jLink)" stroke-width="1.4" fill="none">
                <path d="M400 150 L230 330" /><path d="M400 150 L570 330" />
                <path d="M230 330 L400 520" /><path d="M570 330 L400 520" />
              </g>
              <circle cx="400" cy="140" r="86" fill="url(#jDream)" opacity=".32" />
              <circle cx="400" cy="140" r="20" fill="url(#jDream)" />
              <circle cx="215" cy="330" r="66" fill="url(#jFear)" opacity=".28" />
              <circle cx="215" cy="330" r="15" fill="url(#jFear)" />
              <circle cx="585" cy="330" r="66" fill="url(#jHabit)" opacity=".28" />
              <circle cx="585" cy="330" r="15" fill="url(#jHabit)" />
              <circle cx="400" cy="530" r="78" fill="url(#jPath)" opacity=".26" />
              <circle cx="400" cy="530" r="17" fill="url(#jPath)" />
              <g fill="#cbd6e9" fill-opacity=".55" font-family="Inter, system-ui, sans-serif" font-size="13" letter-spacing="3" text-anchor="middle">
                <text x="400" y="200">DREAM</text>
                <text x="215" y="384">FEAR</text>
                <text x="585" y="384">HABIT</text>
                <text x="400" y="594">PATH</text>
              </g>
            </svg>

            <p class="narration" tabindex="-1" data-focus>${esc(narration)}</p>

            <div class="traits">
              <span>${esc(identity.label)}</span>
              <span>${esc(identity.fear.theme)}</span>
              <span>${esc(identity.stage.name)}</span>
            </div>

            <p class="sub">Nothing here is a score. It is the shape your answers made when they were put next to each other.</p>

            <div class="actions">
              <button class="btn" id="continue">Open the fracture</button>
            </div>
          </div>
        </section>`,
      mount() {
        document.getElementById("continue").addEventListener("click", () => render("fracture"));
      },
    };
  },

  fracture() {
    return {
      html: `
        <section class="scene" data-scene="fracture" style="padding:0">
          <div class="crack-stage">
            <div class="crack-band a"><span>Familiar</span></div>
            <div class="crack-line one"></div>
            <div class="crack-band b"><span>Brave</span></div>
            <div class="crack-line two"></div>
            <div class="crack-band c"><span>Waiting</span></div>
          </div>
          <div class="fracture-next">
            <button class="btn btn--gold" id="through">Step through</button>
          </div>
        </section>`,
      mount() {
        document.getElementById("through").addEventListener("click", () => render("select"));
      },
    };
  },

  select() {
    const identity = exp.profile.archetype;
    const futures = exp.futures();
    const cards = futures
      .map(
        (future) => `
        <button class="world u-${future.id}" type="button" aria-pressed="false" data-id="${future.id}">
          <span class="tag">${esc(future.tag)}</span>
          <h2>${esc(future.title)}</h2>
          <p>${esc(future.body)}</p>
        </button>`,
      )
      .join("");

    return {
      html: `
        <section class="scene" data-scene="select">
          <canvas class="starfield" data-starfield data-count="240" data-speed="0.04" data-hue="cyan" data-dim="0.5"></canvas>
          <div class="scene-inner" style="max-width:1080px">
            <p class="eyebrow">Three futures survived</p>
            <h1 class="h2" tabindex="-1" data-focus>They are all still true.</h1>
            <p class="sub">${esc(identity.label)}. ${esc(identity.fear.translation)} This is the choice the rest of the experience is built on.</p>
            <div class="worlds" id="worlds">${cards}</div>
            <div class="actions">
              <button class="btn btn--gold" id="walk" disabled>Walk this road</button>
            </div>
          </div>
        </section>`,
      mount() {
        const worlds = document.getElementById("worlds");
        const buttons = worlds.querySelectorAll(".world");
        const walk = document.getElementById("walk");
        let chosen = "";

        buttons.forEach((button) => {
          button.addEventListener("click", () => {
            chosen = button.dataset.id;
            buttons.forEach((other) => other.setAttribute("aria-pressed", "false"));
            button.setAttribute("aria-pressed", "true");
            worlds.classList.add("has-selection");
            walk.disabled = false;
          });
        });

        walk.addEventListener("click", () => {
          if (!chosen) return;
          exp.chooseFuture(chosen);
          render("waiting");
        });
      },
    };
  },

  waiting() {
    const future = exp.future();
    return {
      html: `
        <section class="scene" data-scene="waiting">
          <canvas class="starfield" data-starfield data-count="480" data-speed="0.02" data-hue="gray" data-fade="true" data-dim="0.5"></canvas>
          <div class="scene-inner">
            <div class="waiting" aria-hidden="true">
              <span class="hope"></span>
              <span class="silhouette"></span>
            </div>
            <p class="eyebrow">Chapter 4 · The Waiting Room</p>
            <h1 class="h2 q" tabindex="-1" data-focus>Most futures don't end.<br />They go unnoticed.</h1>
            <p class="body-lg" style="max-width:540px;color:rgba(170,182,205,.6)">
              You chose <strong style="color:var(--ink-1);font-weight:500">${esc(future.name)}</strong>. Every choice leaves the others
              standing somewhere, still lit, still yours.
            </p>
            <div class="actions">
              <button class="btn btn--gold" id="continue">Follow the light</button>
            </div>
          </div>
        </section>`,
      mount() {
        document.getElementById("continue").addEventListener("click", () => render("echo"));
      },
    };
  },

  echo() {
    const plan = exp.startEcho();
    return {
      html: `
        <section class="scene" data-scene="echo" style="background:radial-gradient(65% 70% at 50% 32%,#2b211c,#1b1512 45%,#0d0b0a 100%)">
          <div class="scene-inner" style="max-width:820px">
            <div class="echo-room">
              <div class="echo-window" aria-hidden="true">
                <canvas data-starfield data-count="360" data-speed="0.02" data-hue="warm" data-dim="0.7"></canvas>
              </div>
              <div class="echo-turn">
                <span class="echo-speaker" id="speaker">Echo</span>
                <p class="echo-line" id="line" aria-live="polite" tabindex="-1" data-focus></p>
              </div>
              <div class="echo-progress" id="dots" aria-hidden="true"></div>
              <div class="actions" id="echoActions"></div>
            </div>
          </div>
        </section>`,
      mount() {
        echoStop = runConversation(plan.turns);
      },
      // Stop the typewriter when the scene is left: no timer writes into a dead DOM.
      exit() {
        if (echoStop) echoStop();
        echoStop = null;
      },
    };
  },

  letter() {
    const letter = exp.profile.letter || exp.writeLetter();
    const paragraphs = letter.paragraphs
      .map((paragraph) => `<p class="body-text">${esc(paragraph)}</p>`)
      .join("");

    return {
      html: `
        <section class="scene" data-scene="letter" style="background:radial-gradient(70% 60% at 50% 40%,#1a1410,#0a0807 70%,#05070d 100%)">
          <div class="scene-inner">
            <article class="sheet">
              <p class="date">${esc(letter.date)}</p>
              <p class="salutation">${esc(letter.salutation)}</p>
              ${paragraphs}
              <p class="hand">${esc(letter.handwritten)}</p>
              <div class="sig"><span>From</span><span>${esc(letter.signature)}</span></div>
            </article>
            <div class="actions">
              <button class="btn btn--gold" id="continue" data-focus>Make your promise</button>
              <button class="btn btn--ghost" id="save" type="button">Save the letter</button>
            </div>
          </div>
        </section>`,
      mount() {
        document.getElementById("continue").addEventListener("click", () => {
          exp.markLetterRead();
          render("promise");
        });
        document.getElementById("save").addEventListener("click", () => {
          const blob = new Blob([toPlainLetter(letter)], { type: "text/plain" });
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = "future-echo-letter.txt";
          link.click();
          URL.revokeObjectURL(url);
        });
      },
    };
  },

  promise() {
    const suggestions = exp.suggestPromises();
    return {
      html: `
        <section class="scene" data-scene="promise">
          <canvas class="starfield" data-starfield data-count="480" data-speed="0.05" data-hue="cyan" data-dim="0.7"></canvas>
          <div class="scene-inner">
            <p class="eyebrow">Chapter 7 · The Promise</p>
            <h1 class="h2 q" tabindex="-1" data-focus>What promise will you make<br />to the future you chose?</h1>
            <p class="sub">Not a goal. One action that makes this future slightly more likely.</p>

            <form class="promise-box" id="form">
              <div class="suggestions" id="suggestions">
                ${suggestions.map((text) => `<button class="suggestion" type="button" data-text="${esc(text)}">${esc(text)}</button>`).join("")}
              </div>
              <input class="input" id="promiseInput" type="text" maxlength="120" autocomplete="off"
                placeholder="I will begin before I feel ready." value="${esc(exp.profile.promise)}" />
              <p class="counter" id="counter">0 / 120</p>
              <div class="actions">
                <button class="btn" type="submit" id="savePromise">Make the promise</button>
              </div>
            </form>
          </div>
        </section>`,
      mount() {
        const input = document.getElementById("promiseInput");
        const counter = document.getElementById("counter");
        const submit = document.getElementById("savePromise");

        const sync = () => {
          const length = input.value.trim().length;
          counter.textContent = length + " / 120";
          const ok = length >= 8;
          submit.disabled = !ok;
        };

        document.querySelectorAll(".suggestion").forEach((button) => {
          button.addEventListener("click", () => {
            input.value = button.dataset.text;
            input.focus();
            sync();
          });
        });

        input.addEventListener("input", sync);
        document.getElementById("form").addEventListener("submit", (event) => {
          event.preventDefault();
          exp.makePromise(input.value.trim());
          render("capsule");
        });
        sync();
        input.focus();
      },
    };
  },

  capsule() {
    return {
      html: `
        <section class="scene" data-scene="capsule">
          <canvas class="starfield" data-starfield data-count="560" data-speed="0.05" data-hue="cyan" data-dim="0.75"></canvas>
          <div class="scene-inner">
            <p class="eyebrow">Chapter 7 · The Time Capsule</p>

            <div class="orb" id="orb" aria-hidden="true">
              <span class="shell"></span>
              <span class="ring"></span>
              <span class="core"></span>
            </div>

            <h1 class="h2 q" tabindex="-1" data-focus>When should your Echo return?</h1>
            <p class="sub">Not a reminder. An arrival.</p>

            <div class="dates" role="group" aria-label="Return date">
              <button class="date" type="button" aria-pressed="true" data-days="30">30 Days</button>
              <button class="date" type="button" aria-pressed="false" data-days="90">90 Days</button>
              <button class="date" type="button" aria-pressed="false" data-days="365">1 Year</button>
            </div>

            <div class="actions">
              <button class="btn" id="seal">Seal it</button>
            </div>
          </div>
        </section>`,
      mount() {
        const dates = document.querySelectorAll(".date");
        let days = 30;

        dates.forEach((button) => {
          button.addEventListener("click", () => {
            days = Number(button.dataset.days);
            dates.forEach((other) => other.setAttribute("aria-pressed", "false"));
            button.setAttribute("aria-pressed", "true");
          });
        });

        document.getElementById("seal").addEventListener("click", (event) => {
          exp.seal(days);
          const orb = document.getElementById("orb");
          const button = event.currentTarget;
          button.disabled = true;
          orb.classList.add("launching");
          setTimeout(() => render("ending"), reduceMotion ? 200 : 2000);
        });
      },
    };
  },

  ending() {
    if (!exp.profile.completedAt) {
      try {
        exp.complete();
      } catch (error) {
        console.warn("Completion blocked:", error.code);
      }
    }

    const promise = exp.profile.promise;
    return {
      html: `
        <section class="scene" data-scene="ending" style="align-items:end;padding-bottom:var(--s-4xl)">
          <canvas class="starfield" data-starfield data-count="1300" data-speed="0.07" data-hue="cyan"></canvas>
          <span class="ending-star" aria-hidden="true"></span>
          <div class="scene-inner">
            <p class="eyebrow">The Observatory · Restored</p>
            <p class="quote" tabindex="-1" data-focus>
              This future is not a prediction.<br />It is an <em>invitation</em>.
            </p>
            <p class="body-lg" style="max-width:560px">
              ${promise ? "“" + esc(promise) + "” is now a star in this sky." : "One promise is now a star in this sky."}
              It will keep moving whether or not you look at it — that is what makes it real.
            </p>
            <div class="actions">
              <button class="btn" id="again">Begin again</button>
              <a class="btn btn--ghost" href="../index.html">See you soon</a>
            </div>
            <p class="eyebrow" style="margin-top:var(--s-md)">Visit ${esc(exp.profile.visits)} · Potential</p>
          </div>
        </section>`,
      mount() {
        document.getElementById("again").addEventListener("click", () => {
          exp.reset();
          render("intro");
        });
      },
    };
  },

  /* Stage 2.9: a completed journey never replays the flow. It returns to one
     question, chosen by visit number, and the sealed promise. */
  return() {
    const visit = exp.returnVisit();
    const promise = exp.profile.promise;
    const days = visit.daysUntilCapsule;
    const timing = days === null
      ? "Your capsule is sealed."
      : days > 0
        ? `${days} day${days === 1 ? "" : "s"} until your capsule opens.`
        : "Your capsule is ready to open.";

    return {
      html: `
        <section class="scene" data-scene="return">
          <canvas class="starfield" data-starfield data-count="700" data-speed="0.05" data-hue="cyan" data-dim="0.75"></canvas>
          <div class="scene-inner">
            <p class="eyebrow">Visit ${esc(visit.visit)} · ${esc(visit.name)}</p>
            <h1 class="h2 q" tabindex="-1" data-focus>${esc(visit.question)}</h1>
            <p class="sub">“${esc(promise)}”<br />${esc(timing)}</p>
            <div class="actions">
              <button class="btn" id="ending">Read the ending</button>
              <button class="btn btn--ghost" id="again">Begin again</button>
            </div>
          </div>
        </section>`,
      mount() {
        document.getElementById("ending").addEventListener("click", () => render("ending"));
        document.getElementById("again").addEventListener("click", () => {
          exp.reset();
          render("intro");
        });
      },
    };
  },
};

/* ---------------- choice step factory ---------------- */

function choiceStep({ step, key, eyebrow, title, sub, options, next, cta }) {
  const current = exp.profile[key];
  const chips = options
    .map(
      ([value, label]) => `
      <button class="chip" type="button" aria-pressed="${current === value}" data-value="${esc(value)}">${esc(label)}</button>`,
    )
    .join("");

  return {
    html: `
      <section class="scene" data-scene="${step}">
        <canvas class="starfield" data-starfield data-count="240" data-speed="0.05" data-hue="cyan" data-dim="0.6"></canvas>
        <div class="scene-inner">
          <p class="eyebrow">${esc(eyebrow)}</p>
          <h1 class="h2 q" tabindex="-1" data-focus>${title}</h1>
          <p class="sub">${esc(sub)}</p>
          <div class="chip-grid" role="group" aria-label="${esc(step)}">${chips}</div>
          <div class="actions">
            <button class="btn" id="continue" ${current ? "" : "disabled"}>${esc(cta)}</button>
          </div>
        </div>
      </section>`,
    mount() {
      const buttons = stage.querySelectorAll(".chip");
      const continueButton = document.getElementById("continue");
      let selected = current;

      buttons.forEach((button) => {
        button.addEventListener("click", () => {
          selected = button.dataset.value;
          buttons.forEach((other) => other.setAttribute("aria-pressed", "false"));
          button.setAttribute("aria-pressed", "true");
          continueButton.disabled = false;
        });
      });

      continueButton.addEventListener("click", () => {
        if (!selected) return;
        exp.setInput(key, selected);
        render(next);
      });
    },
  };
}

/* ---------------- echo playback ---------------- */

function runConversation(turns) {
  let typing = null;
  const type = (element, text, done) => {
    typing = typeInto(element, text, done);
  };
  const speaker = document.getElementById("speaker");
  const line = document.getElementById("line");
  const dots = document.getElementById("dots");
  const actions = document.getElementById("echoActions");

  dots.innerHTML = turns.map(() => "<i></i>").join("");
  const marks = dots.querySelectorAll("i");

  let index = 0;

  const show = () => {
    if (index >= turns.length) {
      actions.innerHTML = "";
      const done = document.createElement("button");
      done.className = "btn btn--gold";
      done.type = "button";
      done.textContent = "Read the letter";
      done.addEventListener("click", () => render("letter"));
      actions.appendChild(done);
      done.focus({ preventScroll: true });
      return;
    }

    const turn = turns[index];
    speaker.textContent = turn.speaker;
    line.textContent = "";
    marks.forEach((mark, position) => mark.classList.toggle("done", position < index));

    type(line, turn.text, () => {
      index += 1;
      actions.innerHTML = "";

      const advance = document.createElement("button");
      advance.className = "btn btn--ghost";
      advance.type = "button";
      advance.textContent = index < turns.length ? "Continue" : "Read the letter";
      advance.addEventListener("click", () => {
        if (index < turns.length) {
          show();
        } else {
          render("letter");
        }
      });
      actions.appendChild(advance);
      advance.focus({ preventScroll: true });
    });
  };

  speaker.textContent = "Echo";
  line.textContent = "";

  // Space advances only when a control is not focused.
  const onKey = (event) => {
    if (event.code !== "Space") return;
    const active = document.activeElement;
    if (active && active.tagName === "BUTTON") return;
    event.preventDefault();
    const button = actions.querySelector("button");
    if (button) button.click();
  };
  window.addEventListener("keydown", onKey);
  keyCleanup = () => window.removeEventListener("keydown", onKey);

  show();

  return () => {
    if (typing) window.clearInterval(typing);
  };
}

function typeInto(element, text, done) {
  if (reduceMotion) {
    element.textContent = text;
    done();
    return null;
  }

  let position = 0;
  const timer = window.setInterval(() => {
    position += 1;
    element.textContent = text.slice(0, position);
    if (position >= text.length) {
      window.clearInterval(timer);
      done();
    }
  }, 16);

  return timer;
}

function toPlainLetter(letter) {
  return [
    letter.date,
    "",
    letter.salutation,
    "",
    ...letter.paragraphs,
    "",
    letter.handwritten,
    "",
    letter.signature,
  ].join("\n");
}

/* ---------------- dev panel ---------------- */

function renderDev() {
  const snapshot = exp.snapshot();
  const profile = snapshot.profile;
  const identity = profile.archetype;

  const rows = identity
    ? `
      <div class="row"><span>archetype</span><span>${esc(identity.label)} / ${esc(identity.secondaryLabel)}</span></div>
      <div class="row"><span>fear</span><span>${esc(identity.fear.label)} · ${esc(identity.fear.confidence[identity.fear.primary])}</span></div>
      <div class="row"><span>agency</span><span>${esc(identity.becoming.agency)}</span></div>
      <div class="row"><span>courage</span><span>${esc(identity.becoming.courage)}</span></div>
      <div class="row"><span>alignment</span><span>${esc(identity.becoming.alignment)}</span></div>
      <div class="row"><span>silence</span><span>${esc(identity.becoming.silence)}</span></div>
      <div class="row"><span>stage</span><span>${esc(identity.stage.name)}</span></div>`
    : `<div class="row"><span>identity</span><span>not derived yet</span></div>`;

  const quality = exp.profile.letter ? exp.quality() : null;
  const qualityRows = quality
    ? `
      ${
        quality.letter
          ? `<div class="row"><span>letter</span><span>voice ${quality.letter.voiceScore} · personal ${quality.letter.personalizationScore} · risk ${quality.letter.predictionRisk}</span></div>`
          : ""
      }
      ${
        quality.echo
          ? `<div class="row"><span>echo</span><span>voice ${quality.echo.voiceScore} · narrative ${quality.echo.narrativeScore} · risk ${quality.echo.predictionRisk}</span></div>`
          : ""
      }
      ${
        quality.promise
          ? `<div class="row"><span>promise</span><span>${quality.promise.ok ? "action" : "flagged"} · voice ${quality.promise.voiceScore}</span></div>`
          : ""
      }`
    : `<div class="row"><span>quality</span><span>nothing generated yet</span></div>`;

  const analytics = exp.analytics ? exp.analytics.summary() : null;
  const analyticsRows = analytics
    ? `
      <div class="row"><span>chapters</span><span>${analytics.chaptersCompleted}/8</span></div>
      <div class="row"><span>KPIs</span><span>echo ${analytics.kpis.reachedEcho ? "yes" : "no"} · promise ${analytics.kpis.promiseCreated ? "yes" : "no"}</span></div>`
    : `<div class="row"><span>events</span><span>not recording</span></div>`;

  devpanel.innerHTML = `
    <h3>Analytics (5.9)</h3>
    ${analyticsRows}
    <h3>State (2.6)</h3>
    <div class="row"><span>machine</span><span>${esc(snapshot.state)}</span></div>
    <div class="row"><span>documented budget</span><span>${esc(snapshot.chapters.documentedBudget)}s</span></div>
    <div class="row"><span>judge cut</span><span>${esc(snapshot.chapters.judgeCut)}s</span></div>
    <h3>Quality (6.11)</h3>
    ${qualityRows}
    <h3>Derived (never shown)</h3>
    ${rows}
    <h3>Choice</h3>
    <div class="row"><span>future</span><span>${esc(profile.futureSelection || "—")}</span></div>
    <div class="row"><span>promise</span><span>${esc(profile.promise || "—")}</span></div>
    <div class="row"><span>capsule</span><span>${esc(profile.capsuleDate || "—")}</span></div>
    <div class="row"><span>fallbacks</span><span>${esc(snapshot.fallbacks.length)}</span></div>
    <h3>Profile (2.7)</h3>
    <pre>${esc(JSON.stringify(profile, null, 2))}</pre>`;
}

devToggle.addEventListener("click", () => {
  const open = devpanel.classList.toggle("open");
  devToggle.setAttribute("aria-pressed", String(open));
  if (open) renderDev();
});

document.getElementById("restart").addEventListener("click", () => {
  exp.reset();
  render("intro");
});

/* ---------------- boot ---------------- */

function initialStep() {
  const profile = exp.profile;

  if (!profile.dream) return "intro";

  if (exp.state === "COMPLETE") return "return";
  if (exp.state === "CAPSULE") return "capsule";
  if (exp.state === "PROMISE") return "promise";
  if (exp.state === "LETTER") return "letter";
  if (exp.state === "ECHO") return "echo";
  if (exp.state === "FUTURE_SELECTION") return "fracture";
  if (exp.state === "ANALYSIS") return "analysis";

  if (!profile.fear) return "fear";
  if (!profile.path) return "path";
  if (!profile.habit) return "habit";
  if (!profile.ageBracket) return "age";

  return "analysis";
}

render(initialStep());
