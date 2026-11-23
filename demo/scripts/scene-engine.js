/* ============================================================
   Future Echo — Scene engine (Stage 5.2 / 7.3)
   A scene is a unit of ownership, not a page: view, motion, audio,
   actions and transition live together. This is the demo-side
   implementation of the contract; the Next.js port keeps the same
   order and the same guarantees.

   Order, guaranteed:
     previous.exit() → next.preload() → mount(next) → next.enter()

   A scene that is replaced while preloading never mounts.
   ============================================================ */

export function createView({ html = "", preload, enter, exit, transition, mount } = {}) {
  return { html, preload, enter, exit, transition, mount };
}

export function createSceneEngine({ views, mount, onShown } = {}) {
  if (!views || typeof views !== "object") throw new Error("createSceneEngine needs views");
  if (typeof mount !== "function") throw new Error("createSceneEngine needs a mount function");

  let current = null;
  let currentId = null;
  let token = 0;
  const history = [];

  async function show(id, props) {
    const factory = views[id];
    if (!factory) throw new Error("Unknown scene: " + id);

    const run = (token += 1);
    // Build first: a broken scene must not tear down the working one.
    const next = factory(props);

    if (current && current.exit) await current.exit();
    if (run !== token) return null; // a newer show() was requested while exiting

    if (next.preload) await next.preload(props);
    if (run !== token) return null;

    const result = await mount(next, id);
    if (run !== token) return null;

    if (next.enter) await next.enter(props);
    current = next;
    currentId = id;
    history.push(id);
    if (onShown) onShown(id, next, result);
    return result;
  }

  return {
    show,
    get id() {
      return currentId;
    },
    get view() {
      return current;
    },
    history() {
      return [...history];
    },
    /** Tear the live scene down. Used on unload and in tests. */
    async destroy() {
      token += 1;
      if (current && current.exit) await current.exit();
      current = null;
      currentId = null;
    },
  };
}
