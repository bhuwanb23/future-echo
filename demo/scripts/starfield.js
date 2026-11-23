/* ============================================================
   Future Echo — Starfield (demo)
   Motion layer 1: Cosmic Motion. Very slow. Always alive.

   Usage: <canvas class="starfield" data-starfield
                  data-count="900" data-speed="0.12"
                  data-hue="cyan" data-fade="false" data-shrink="false"></canvas>

   Exposes window.FutureEchoStars.scan(root) so dynamically rendered
   scenes can mount a field without reloading the page.
   ============================================================ */

(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const PALETTES = {
    cyan: [110, 231, 255],
    violet: [192, 132, 252],
    gold: [255, 209, 102],
    warm: [255, 208, 170],
    gray: [140, 150, 170],
  };

  function init(canvas) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    const d = canvas.dataset;

    const COUNT = Number(d.count || 700);
    const SPEED = Number(d.speed || 0.12);
    const HUE = PALETTES[d.hue] || PALETTES.cyan;
    const FADE = d.fade === "true";
    const SHRINK = d.shrink === "true";
    const DIM = Number(d.dim || 1);

    let w = 0;
    let h = 0;
    let stars = [];
    let raf = null;
    let t = 0;

    function makeStar() {
      const z = Math.random(); // depth 0 (far) .. 1 (near)
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        z,
        r: 0.3 + z * 1.5,
        tw: 0.6 + Math.random() * 1.8,
        ph: Math.random() * Math.PI * 2,
        vx: (Math.random() - 0.5) * 0.06,
        vy: (Math.random() - 0.5) * 0.06,
      };
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      if (!w || !h) return;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // 5.7 particle budget: <=3000 desktop, <=800 on a phone. A count is a
      // ceiling, not a hope: scenes may ask for more than the device allows.
      const budget = window.innerWidth < 768 ? 800 : 3000;
      const scaled = Math.round(COUNT * Math.min(1, (w * h) / (1440 * 1024)));
      const count = Math.min(budget, Math.max(50, scaled + Math.round(COUNT * 0.15)));
      stars = Array.from({ length: count }, () => makeStar());
      draw(0);
    }

    function draw(dt) {
      t += dt;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];

        s.x += s.vx * (0.4 + s.z) * SPEED * 60 * dt;
        s.y += s.vy * (0.4 + s.z) * SPEED * 60 * dt;

        if (SHRINK) {
          s.x += (w / 2 - s.x) * 0.0016;
          s.y += (h / 2 - s.y) * 0.0016;
        }

        if (s.x < -20) s.x = w + 20;
        if (s.x > w + 20) s.x = -20;
        if (s.y < -20) s.y = h + 20;
        if (s.y > h + 20) s.y = -20;

        const twinkle = 0.55 + 0.45 * Math.sin(t * s.tw + s.ph);
        let alpha = (0.16 + s.z * 0.72) * twinkle * DIM;

        if (FADE) alpha *= 0.55 + 0.45 * Math.cos(t * 0.06 + s.ph);

        const [cr, cg, cb] = s.z > 0.88 ? PALETTES.warm : HUE;

        if (s.z > 0.72) {
          ctx.beginPath();
          ctx.fillStyle = "rgba(" + cr + "," + cg + "," + cb + "," + alpha * 0.16 + ")";
          ctx.arc(s.x, s.y, s.r * 5.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.beginPath();
        ctx.fillStyle = "rgba(" + cr + "," + cg + "," + cb + "," + alpha + ")";
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    let last = 0;
    function loop(now) {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016;
      last = now;
      draw(dt);
      raf = requestAnimationFrame(loop);
    }

    resize();
    window.addEventListener("resize", resize);

    if (!reduceMotion) raf = requestAnimationFrame(loop);

    document.addEventListener("visibilitychange", function () {
      if (reduceMotion) return;
      if (document.hidden) {
        cancelAnimationFrame(raf);
      } else {
        last = 0;
        raf = requestAnimationFrame(loop);
      }
    });

    return {
      stop: function () {
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", resize);
      },
    };
  }

  function scan(root) {
    const scope = root || document;
    scope.querySelectorAll("[data-starfield]").forEach(function (canvas) {
      if (canvas.dataset.starfieldReady === "1") return;
      canvas.dataset.starfieldReady = "1";
      init(canvas);
    });
  }

  window.FutureEchoStars = { init: init, scan: scan };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      scan(document);
    });
  } else {
    scan(document);
  }
})();
