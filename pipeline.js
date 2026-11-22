/**
 * Pipeline: a machined software bus tray holding six stepped compilation stage
 * modules (lex, parse, type, opt, emit, link). Hovering a slot lifts that
 * module on the 700ms ease-out curve and ripples a staggered lift across its
 * neighbours, exposing dashed bus trace drops underneath. The slider sets the
 * stagger, in ms.
 */
const {
  Cam, facing, fit, prism, proj, rings, tween, tset, tval, tdone,
  flatDot, mk, place, pointer, put, reflect, register, disposer, solid, extremes, seg,
} = HL;

const STAGES = [
  { id: "01 · lex", h: 20, dots: 1 },
  { id: "02 · parse", h: 30, dots: 2 },
  { id: "03 · type", h: 40, dots: 3 },
  { id: "04 · opt", h: 28, dots: 4 },
  { id: "05 · emit", h: 36, dots: 5 },
  { id: "06 · link", h: 22, dots: 6 },
];
const N = STAGES.length, STEP = 20, MOD_W = 14.5, MOD_Y0 = 10, MOD_Y1 = 42, LIFT_MAX = 22, REST_HI = 2;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let stag = value;
  const X0 = -8, X1 = (N - 1) * STEP + MOD_W + 8, Y0 = -10, Y1 = 54;

  const C = Cam(45, 0.5, 1.64);
  fit(C, [[X0, Y0, -7], [X1, Y1, -7], [X1, Y0, -7], [X0, Y1, -7], [X0, Y0, 44 + LIFT_MAX], [X1, Y1, 44 + LIFT_MAX]], 200, 170);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const [trR, trI] = rings(X0, Y0, X1, Y1, 8, 2.0);
  reflect(svg, g, P, front, trR, -6, 12);
  put(solid(g), prism(P, front, trR, trI, -6, 0));

  // Rear spine bus rail (farthest back in y)
  const [spR, spI] = rings(X0 + 4, Y0 + 3, X1 - 4, 4, 3.0, 1.2);
  put(solid(g), prism(P, front, spR, spI, 0, 10));

  // Six stepped compilation modules appended back-to-front (ascending x)
  const mods = STAGES.map((cfg, i) => {
    const x0 = i * STEP, x1 = x0 + MOD_W, cx = (x0 + x1) / 2, cy = (MOD_Y0 + MOD_Y1) / 2;
    const [ring, inner] = rings(x0, MOD_Y0, x1, MOD_Y1, 3.0, 1.1);
    const [eL, eR] = extremes(P, ring);
    const guide = mk("path", { class: "dash" }, g);
    const el = solid(g);
    const marks = [];
    for (let k = 0; k < 6; k++) {
      marks.push(flatDot(el.g, C, 0.65, k < cfg.dots ? (i === REST_HI ? "dot" : "dot m") : "dot off"));
    }
    return { cfg, i, cx, cy, ring, inner, eL, eR, guide, el, marks, lift: tween(0), drawn: NaN };
  });

  // Front bus channel indicator dots (largest y, in front of all modules)
  const busG = mk("g", {}, g);
  const busDots = mods.map((m, i) => {
    const d = flatDot(busG, C, 0.95, i === REST_HI ? "dot" : "dot off");
    place(d, P(m.cx, 48, 0.2));
    return d;
  });

  // Static hit test along the 6 resting module centers (rule 01: never moves)
  const restPts = mods.map((m) => P(m.cx, m.cy, m.cfg.h * 0.65));
  const minSx = Math.min(...restPts.map((p) => p[0])) - 26, maxSx = Math.max(...restPts.map((p) => p[0])) + 26;
  const minSy = Math.min(...restPts.map((p) => p[1])) - 46, maxSy = Math.max(...restPts.map((p) => p[1])) + 52;

  function hit([sx, sy]) {
    if (sx < minSx || sx > maxSx || sy < minSy || sy > maxSy) return -1;
    let best = 0, bestD = Infinity;
    for (let i = 0; i < N; i++) {
      const dist = Math.abs(sx - restPts[i][0]);
      if (dist < bestD) { bestD = dist; best = i; }
    }
    return best;
  }

  let act = -1;
  function applyHighlight() {
    const lit = act >= 0 ? act : REST_HI;
    mods.forEach((m, i) => {
      const on = i === lit;
      m.el.sil.classList.toggle("hi", on);
      m.marks.forEach((d, k) => d.setAttribute("class", k < m.cfg.dots ? (on ? "dot" : "dot m") : "dot off"));
      busDots[i].setAttribute("class", on ? "dot" : "dot off");
    });
  }
  applyHighlight();

  function drawMod(m, now) {
    const z0 = Math.max(0, tval(m.lift, now));
    const key = Math.round(z0 * 100);
    if (key === m.drawn) return;
    m.drawn = key;
    const z1 = z0 + m.cfg.h;
    put(m.el, prism(P, front, m.ring, m.inner, z0, z1));
    m.guide.setAttribute(
      "d",
      z0 > 0.2 ? seg(P(m.eL.u, m.eL.v, 0), P(m.eL.u, m.eL.v, z0)) + seg(P(m.eR.u, m.eR.v, 0), P(m.eR.u, m.eR.v, z0)) : "",
    );
    m.marks.forEach((d, k) => place(d, P(m.cx + ((k % 2) - 0.5) * 3.8, m.cy + (Math.floor(k / 2) - 1) * 4.4, z1 + 0.15)));
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    for (const m of mods) {
      drawMod(m, now);
      if (!tdone(m.lift, now)) moving = true;
    }
    return moving;
  });
  bag.add(B.unregister);

  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : Math.max(0, act);
    act = a;
    mods.forEach((m, i) => {
      const dist = Math.abs(i - from);
      const target = a < 0 ? 0 : i === a ? LIFT_MAX : dist === 1 ? LIFT_MAX * 0.42 : dist === 2 ? LIFT_MAX * 0.16 : 0;
      tset(m.lift, target, now, dist * stag);
    });
    applyHighlight();
    read.textContent = a < 0 ? "rest" : mods[a].cfg.id;
    B.wake();
  }

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return { set: (v) => { stag = v; }, destroy: bag.dispose };
}

hairline({
  name: "pipeline",
  means: "Six compilation stage modules sit on a bus tray and rise in a staggered wave from the hovered slot.",
  rules: [1, 2, 4, 5, 6, 8, 9, 10],
  range: [12, 44, 82],
  tour: [[138, 168], [184, 172], [254, 224], null],
  mount,
});
