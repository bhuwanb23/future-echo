/* ============================================================
   Future Echo — Module 11: Analytics (Stage 5.9)
   Five events, two emotional KPIs, local only.

   Privacy rule (5.8): an event never carries user text. Names, ids and
   counts only. The log is capped so it cannot grow without bound, and it
   lives under its own key so clearing the profile does not clear history.
   ============================================================ */

export const EVENTS = {
  chapterCompleted: "chapter_completed",
  futureSelected: "future_selected",
  letterRead: "letter_read",
  promiseSubmitted: "promise_submitted",
  capsuleCreated: "capsule_created",
  reachedEcho: "reached_echo",
};

export const EVENT_NAMES = Object.values(EVENTS);

/** 5.9 emotional KPI system. */
export const KPIS = {
  success: { id: "reachedEcho", label: "Reached Echo", meaning: "The user stayed." },
  gold: { id: "promiseCreated", label: "Promise Created", meaning: "The experience succeeded." },
};

export const STORAGE_KEY = "future-echo.events.v1";
export const LOG_CAP = 200;

const sameEvent = (a, b) => a.name === b.name && JSON.stringify(a.props || {}) === JSON.stringify(b.props || {});

export function createAnalytics(scope, { now = () => new Date(), cap = LOG_CAP } = {}) {
  // A browser can throw on access (private mode, blocked cookies).
  let bucket = null;
  try {
    bucket = scope && typeof scope.localStorage !== "undefined" ? scope.localStorage : null;
  } catch {
    bucket = null;
  }
  let memory = load();

  function load() {
    if (!bucket) return [];
    try {
      const raw = bucket.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function save(events) {
    memory = events.slice(-cap);
    if (!bucket) return;
    try {
      bucket.setItem(STORAGE_KEY, JSON.stringify(memory));
    } catch {
      /* storage full or blocked: keep the in-memory log */
    }
  }

  return {
    /**
     * @param {string} name one of EVENT_NAMES
     * @param {object} props ids and counts only — never user text
     * @param {{once?: boolean}} options once: do not log the same name+props twice
     */
    record(name, props = {}, { once = false } = {}) {
      if (!EVENT_NAMES.includes(name)) return null;
      const event = { name, props, at: now().toISOString() };
      if (once && memory.some((existing) => sameEvent(existing, event))) return null;
      const next = [...memory, event];
      save(next);
      return event;
    },

    all() {
      return [...memory];
    },

    summary() {
      const chapters = new Set();
      const futures = {};
      let lettersRead = 0;
      let promises = 0;
      let capsules = 0;
      let reachedEcho = false;

      for (const event of memory) {
        if (event.name === EVENTS.chapterCompleted && event.props.chapter) chapters.add(event.props.chapter);
        if (event.name === EVENTS.futureSelected && event.props.future) {
          futures[event.props.future] = (futures[event.props.future] || 0) + 1;
        }
        if (event.name === EVENTS.letterRead) lettersRead += 1;
        if (event.name === EVENTS.promiseSubmitted) promises += 1;
        if (event.name === EVENTS.capsuleCreated) capsules += 1;
        if (event.name === EVENTS.reachedEcho) reachedEcho = true;
      }

      return {
        chaptersCompleted: chapters.size,
        chapters: [...chapters],
        futures,
        lettersRead,
        promisesSubmitted: promises,
        capsulesCreated: capsules,
        kpis: { reachedEcho, promiseCreated: promises > 0 },
      };
    },

    clear() {
      save([]);
    },
  };
}
