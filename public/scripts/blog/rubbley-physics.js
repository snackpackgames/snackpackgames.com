(function () {
  // ---- tiny GDScript highlighter (comments + keywords) ----
  const KW = /\b(func|var|const|if|elif|else|for|in|return|continue|match|and|or|not|static|true|false|pass)\b/g;
  const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  document.querySelectorAll("pre.code").forEach(pre => {
    pre.innerHTML = pre.textContent.split("\n").map(line => {
      const h = line.indexOf("#");
      const code = h >= 0 ? line.slice(0, h) : line;
      const com = h >= 0 ? line.slice(h) : "";
      return esc(code).replace(KW, '<span class="k">$1</span>') + (com ? '<span class="c">' + esc(com) + "</span>" : "");
    }).join("\n");
  });

  const NS = "http://www.w3.org/2000/svg";
  function el(tag, attrs, parent, text) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }

  // ---- generic line chart ----
  function chart(svg, o) {
    const W = 720, H = +svg.getAttribute("viewBox").split(" ")[3];
    const L = 64, R = 20, T = 18, B = 44;
    const sx = x => L + (x - o.x0) / (o.x1 - o.x0) * (W - L - R);
    const sy = y => H - B - (y - o.y0) / (o.y1 - o.y0) * (H - T - B);
    (o.bands || []).forEach(b => el("rect", { x: sx(b.a), y: T, width: sx(b.b) - sx(b.a), height: H - T - B, class: b.cls }, svg));
    o.yt.forEach(v => {
      el("line", { x1: L, x2: W - R, y1: sy(v), y2: sy(v), class: "s-rule" }, svg);
      el("text", { x: L - 8, y: sy(v) + 4, "text-anchor": "end", class: "mono mut" }, svg, v);
    });
    o.xt.forEach(v => el("text", { x: sx(v), y: H - B + 18, "text-anchor": "middle", class: "mono mut" }, svg, v));
    el("line", { x1: L, x2: W - R, y1: H - B, y2: H - B, class: "s-mut" }, svg);
    el("text", { x: (L + W - R) / 2, y: H - 6, "text-anchor": "middle", class: "mut" }, svg, o.xl);
    el("text", { x: 0, y: 0, class: "mut", "text-anchor": "middle", transform: `translate(16 ${(T + H - B) / 2}) rotate(-90)` }, svg, o.yl);
    const clip = "c" + Math.random().toString(36).slice(2);
    const cp = el("clipPath", { id: clip }, el("defs", {}, svg));
    el("rect", { x: L, y: T, width: W - L - R, height: H - T - B }, cp);
    o.series.forEach(s => {
      let d = "", pen = false;
      for (let i = 0; i <= 400; i++) {
        const x = s.a + (s.b - s.a) * i / 400, y = s.f(x);
        if (!isFinite(y)) { pen = false; continue; }
        d += (pen ? "L" : "M") + sx(x).toFixed(1) + "," + sy(Math.min(y, o.y1 * 2)).toFixed(1);
        pen = true;
      }
      el("path", { d, class: s.cls, "stroke-width": s.w || 2.5, "clip-path": `url(#${clip})`, ...(s.dash ? { "stroke-dasharray": "5 5" } : {}) }, svg);
    });
    (o.marks || []).forEach(m => {
      el("circle", { cx: sx(m.x), cy: sy(m.y), r: 4.5, class: m.cls || "f-acc" }, svg);
      el("text", { x: sx(m.x) + (m.dx || 8), y: sy(m.y) + (m.dy || -8), class: "mono " + (m.tcls || "lbl-acc"), "text-anchor": m.anchor || "start" }, svg, m.t);
    });
    (o.vlines || []).forEach(v => {
      el("line", { x1: sx(v.x), x2: sx(v.x), y1: T, y2: H - B, class: "s-mut dash" }, svg);
      el("text", { x: sx(v.x) + 6, y: T + 14, class: "mono mut" }, svg, v.t);
    });
  }

  const GM = 2000, eps = 1;
  chart(document.getElementById("chart-soften"), {
    x0: 0, x1: 6, y0: 0, y1: 1600, xt: [0, 1, 2, 3, 4, 5, 6], yt: [0, 400, 800, 1200, 1600],
    xl: "distance d (m)", yl: "pull (m/s²)",
    series: [
      { a: 0.05, b: 6, f: d => GM / (d * d), cls: "s-mut", dash: true },
      { a: 0, b: 6, f: d => GM * d / Math.pow(d * d + eps * eps, 1.5), cls: "s-acc" },
    ],
    marks: [{ x: Math.SQRT1_2, y: GM * Math.SQRT1_2 / Math.pow(1.5, 1.5), t: "peak ≈ 770 at ε/√2", dx: 10, dy: -6 }],
  });

  chart(document.getElementById("chart-decay"), {
    x0: 0, x1: 3, y0: 0, y1: 1, xt: [0, 0.5, 1, 1.5, 2, 2.5, 3], yt: [0, 0.25, 0.5, 0.75, 1],
    xl: "time since entering the assist (s)", yl: "error left",
    series: [{ a: 0, b: 3, f: t => Math.exp(-2 * t), cls: "s-force" }],
    marks: [
      { x: 0.5, y: Math.exp(-1), t: "37% at 0.5 s", cls: "f-force", tcls: "lbl-force" },
      { x: 1.5, y: Math.exp(-3), t: "5% at 1.5 s", cls: "f-force", tcls: "lbl-force", dy: -12 },
    ],
  });

  chart(document.getElementById("chart-well"), {
    x0: 0, x1: 28, y0: 0, y1: 50, xt: [0, 4, 8, 12, 16, 20, 24, 28], yt: [0, 10, 20, 30, 40, 50],
    xl: "distance from the Well's centre (m)", yl: "accel (m/s²)",
    bands: [{ a: 0, b: 0.36, cls: "f-accsoft" }],
    series: [{ a: 0.36, b: 24, f: d => 50 * (1 - d / 24), cls: "s-acc" }, { a: 24, b: 28, f: () => 0, cls: "s-acc" }],
    vlines: [{ x: 24, t: "edge R = 24 m" }],
    marks: [{ x: 12, y: 25, t: "25 m/s² halfway", dx: 10, dy: -8 }],
  });

  // ---- orbit conics ----
  (function () {
    const svg = document.getElementById("chart-conics");
    const W = 720, H = 420, cx = 430, cy = 210, s = 5.2, r0 = 16;
    const cols = [
      { k: 0.75, cls: "s-bad", lbl: "k = 0.75 (would hit the planet)" },
      { k: 1.0, cls: "s-good", lbl: "k = 1.0 circle" },
      { k: 1.25, cls: "s-acc", lbl: "k = 1.25 ellipse" },
      { k: 1.5, cls: "s-force", lbl: "k = 1.5 escapes (hyperbola)" },
    ];
    el("circle", { cx, cy, r: 8 * s, class: "f-mut", "fill-opacity": ".35" }, svg);
    el("text", { x: cx - 20, y: cy + 4, class: "mut" }, svg, "planet");
    const clip = el("clipPath", { id: "cc" }, el("defs", {}, svg));
    el("rect", { x: 0, y: 0, width: W, height: H }, clip);
    cols.forEach(c => {
      const k2 = c.k * c.k, e = Math.abs(k2 - 1), p = r0 * k2;
      // launch point on +x; for k<1 it's apoapsis so periapsis direction is -x
      const peri = c.k >= 1 ? 0 : Math.PI;
      let d = "", pen = false;
      for (let i = 0; i <= 720; i++) {
        const th = -Math.PI + i * (2 * Math.PI / 720);
        const den = 1 + e * Math.cos(th);
        if (den < 0.06) { pen = false; continue; }
        const r = p / den;
        if (r > 80) { pen = false; continue; }
        const ang = th + peri;
        const x = cx + r * Math.cos(ang) * s, y = cy - r * Math.sin(ang) * s;
        d += (pen ? "L" : "M") + x.toFixed(1) + "," + y.toFixed(1);
        pen = true;
      }
      el("path", { d, class: c.cls, "stroke-width": 2.5, "clip-path": "url(#cc)" }, svg);
    });
    el("circle", { cx: cx + r0 * s, cy, r: 6, class: "f-fg" }, svg);
    el("text", { x: cx + r0 * s + 10, y: cy + 18, class: "mono" }, svg, "launch, 16 m");
    el("line", { x1: cx + r0 * s, y1: cy, x2: cx + r0 * s, y2: cy - 40, class: "s-ink", "stroke-width": 2 }, svg);
    el("text", { x: cx + r0 * s + 8, y: cy - 30, class: "mono" }, svg, "v ⟂");
    const lg = document.getElementById("legend-conics");
    const cmap = { "s-bad": "var(--bad)", "s-good": "var(--good)", "s-acc": "var(--accent)", "s-force": "var(--force)" };
    cols.forEach(c => { const sp = document.createElement("span"); sp.innerHTML = `<i style="background:${cmap[c.cls]}"></i>${c.lbl}`; lg.appendChild(sp); });
  })();

  // ---- Orbit lab ----
  (function () {
    const cv = document.getElementById("lab-canvas"), ctx = cv.getContext("2d");
    const kIn = document.getElementById("lab-k"), kOut = document.getElementById("lab-k-out");
    const assistIn = document.getElementById("lab-assist"), attractIn = document.getElementById("lab-attract");
    const R = id => document.getElementById(id);
    const G = 8, M = 250, EPS = 1, DT = 1 / 60, DAMP = 0.03, CAP = 20, PLANET_R = 8, RUB_R = 1;
    const CAPTURE = 20, ORBIT_MULT = 1.25, BAND = 1.3, GATE = 1.3, KRATE = 2, R0 = 16;
    let st, running = true, raf = 0;

    const pullAt = (d, mult) => G * M * mult * d / Math.pow(d * d + EPS * EPS, 1.5);
    function reset() {
      const k = +kIn.value, mult = attractIn.checked ? 3 : 1;
      const vc = Math.sqrt(pullAt(R0, mult) * R0);
      st = { x: R0, y: 0, vx: 0, vy: k * vc, t: 0, trail: [], end: null,
             track: { on: false, closest: 0, far: 0, swept: 0, lx: 0, ly: 0 } };
    }
    function trackOrbit(x, y) {
      const tr = st.track, d = Math.hypot(x, y);
      if (d > CAPTURE * ORBIT_MULT) { tr.on = false; tr.swept = 0; return; }
      const start = () => { tr.on = true; tr.closest = tr.far = d; tr.swept = 0; tr.lx = x; tr.ly = y; };
      if (!tr.on) return start();
      tr.closest = Math.min(tr.closest, d); tr.far = Math.max(tr.far, d);
      if (tr.far > tr.closest * BAND) return start();
      tr.swept += Math.atan2(tr.lx * y - tr.ly * x, tr.lx * x + tr.ly * y);
      tr.lx = x; tr.ly = y;
    }
    function step() {
      if (st.end) return;
      const mult = attractIn.checked ? 3 : 1;
      const d = Math.hypot(st.x, st.y);
      const g = pullAt(d, mult);
      let ax = -st.x / d * g, ay = -st.y / d * g;
      if (assistIn.checked && d < CAPTURE) {
        const vc = Math.sqrt(g * d), sp = Math.hypot(st.vx, st.vy);
        if (sp <= vc * GATE) {
          const ox = st.x / d, oy = st.y / d;
          const way = (ox * st.vy - oy * st.vx) < 0 ? -1 : 1;   // z-up cross in 2D
          const tx = -oy * way * vc, ty = ox * way * vc;          // UP × outward
          ax += (tx - st.vx) * KRATE + tx * DAMP;
          ay += (ty - st.vy) * KRATE + ty * DAMP;
        }
      }
      // semi-implicit Euler: velocity, damping, cap, then position
      st.vx += ax * DT; st.vy += ay * DT;
      const f = 1 - DAMP * DT; st.vx *= f; st.vy *= f;
      const sp = Math.hypot(st.vx, st.vy);
      if (sp > CAP) { st.vx *= CAP / sp; st.vy *= CAP / sp; }
      st.x += st.vx * DT; st.y += st.vy * DT; st.t += DT;
      trackOrbit(st.x, st.y);
      st.trail.push([st.x, st.y]); if (st.trail.length > 1800) st.trail.shift();
      const nd = Math.hypot(st.x, st.y);
      if (nd <= PLANET_R + RUB_R) st.end = "hit";
      else if (nd > 48) st.end = "escaped";
    }
    function css(n) { return getComputedStyle(document.querySelector(".physics")).getPropertyValue(n).trim(); }
    // Theme colors are read once, and again only when the theme changes.
    let c = null;
    function readColors() {
      c = { bg: css("--bg"), fg: css("--fg"), mut: css("--muted"), rule: css("--rule"), acc: css("--accent"), force: css("--force"), good: css("--good"), bad: css("--bad"), mono: css("--mono") };
    }
    function draw() {
      const w = cv.width, h = cv.height, sc = w / 100, cx = w / 2, cy = h / 2;
      ctx.fillStyle = c.bg; ctx.fillRect(0, 0, w, h);
      const ring = (r, col, dash) => { ctx.beginPath(); ctx.setLineDash(dash || []); ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.arc(cx, cy, r * sc, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]); };
      ring(CAPTURE * ORBIT_MULT, c.bad, [6, 6]);
      ring(CAPTURE, c.mut, [4, 6]);
      ctx.beginPath(); ctx.fillStyle = c.mut; ctx.globalAlpha = .35; ctx.arc(cx, cy, PLANET_R * sc, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
      ctx.strokeStyle = c.fg; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.font = "13px " + c.mono; ctx.fillStyle = c.mut;
      ctx.fillText("20 m", cx + CAPTURE * sc * .72, cy - CAPTURE * sc * .72);
      ctx.fillText("25 m", cx + 25 * sc * .72 + 6, cy - 25 * sc * .72 - 4);
      // trail
      ctx.beginPath(); ctx.strokeStyle = c.acc; ctx.lineWidth = 2; ctx.globalAlpha = .7;
      st.trail.forEach((p, i) => { const X = cx + p[0] * sc, Y = cy - p[1] * sc; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); });
      ctx.stroke(); ctx.globalAlpha = 1;
      // body + velocity
      const X = cx + st.x * sc, Y = cy - st.y * sc;
      ctx.beginPath(); ctx.strokeStyle = c.force; ctx.lineWidth = 2.5; ctx.moveTo(X, Y); ctx.lineTo(X + st.vx * sc * .6, Y - st.vy * sc * .6); ctx.stroke();
      ctx.beginPath(); ctx.fillStyle = c.acc; ctx.arc(X, Y, Math.max(RUB_R * sc, 5), 0, Math.PI * 2); ctx.fill();
    }
    function readout() {
      const d = Math.hypot(st.x, st.y), mult = attractIn.checked ? 3 : 1;
      R("r-t").textContent = st.t.toFixed(1) + " s";
      R("r-d").textContent = d.toFixed(1) + " m";
      R("r-v").textContent = Math.hypot(st.vx, st.vy).toFixed(1) + " m/s";
      R("r-vc").textContent = Math.sqrt(pullAt(d, mult) * d).toFixed(1) + " m/s";
      R("r-sw").textContent = Math.round(Math.abs(st.track.swept) * 180 / Math.PI) + "°";
      const chip = R("r-state");
      chip.className = "chip";
      if (st.end === "hit") { chip.textContent = "hit the planet"; chip.classList.add("badc"); }
      else if (st.end === "escaped") { chip.textContent = "escaped"; chip.classList.add("badc"); }
      else if (st.track.on && Math.abs(st.track.swept) >= Math.PI * 2) { chip.textContent = "in Orbit"; chip.classList.add("on"); }
      else if (st.track.on) chip.textContent = "tracking, not yet Orbit";
      else chip.textContent = "outside 25 m";
    }
    // Simulated seconds per real second. Physics advances in fixed DT steps
    // from elapsed time, so speed doesn't depend on the display's refresh rate.
    const SPEED = 2, MAX_STEPS = 30;
    let acc = 0, last = 0, visible = true;
    const active = () => running && !st.end && visible && !document.hidden;
    function render() { draw(); readout(); }
    function frame(now) {
      raf = 0;
      if (last) acc += Math.min((now - last) / 1000, 0.25) * SPEED;
      last = now;
      let n = 0;
      while (acc >= DT && n < MAX_STEPS && !st.end) { step(); acc -= DT; n++; }
      if (n === MAX_STEPS) acc = 0;
      render();
      if (active()) raf = requestAnimationFrame(frame);
    }
    // Start the loop if it should be running; otherwise just redraw once.
    function wake() {
      if (active()) { if (!raf) { last = 0; acc = 0; raf = requestAnimationFrame(frame); } }
      else render();
    }
    function play() { running = true; R("lab-pause").textContent = "Pause"; wake(); }
    kIn.addEventListener("input", () => { kOut.textContent = (+kIn.value).toFixed(2) + "×"; });
    document.querySelectorAll(".presets button").forEach(b => b.addEventListener("click", () => {
      kIn.value = b.dataset.k; kOut.textContent = (+kIn.value).toFixed(2) + "×"; reset(); play();
    }));
    R("lab-launch").addEventListener("click", () => { reset(); play(); });
    R("lab-pause").addEventListener("click", e => { running = !running; e.target.textContent = running ? "Pause" : "Resume"; wake(); });
    assistIn.addEventListener("change", wake);
    attractIn.addEventListener("change", wake);
    document.addEventListener("visibilitychange", wake);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(entries => { visible = entries[0].isIntersecting; wake(); }).observe(cv);
    }
    const refreshColors = () => { readColors(); if (!raf) render(); };
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", refreshColors);
    new MutationObserver(refreshColors).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    readColors();
    reset();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { running = false; R("lab-pause").textContent = "Resume"; }
    wake();
  })();
})();
