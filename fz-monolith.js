/**
 * FZ Monolith: the fizz (fz) monogram rebuilt as five rounded architectural
 * plates over a drafting plinth, echoing the 015° construction sketch. Moving
 * across scrubs the exploded elevation on a spring; hovering a plate lifts it
 * and staggers its neighbours outwards on the 700ms lift curve. The slider is
 * the vertical clearance, in world units.
 */
const {
  Cam, clamp, facing, fit, prism, proj, rings, unproj, spring, stepS,
  tween, tset, tval, tdone, flatDot, mk, place, pointer, put, reflect,
  register, disposer, solid, extremes, seg,
} = HL;

const PLATES = [
  { id: "01 · base-z", x0: 54, y0: 58, x1: 112, y1: 92, r: 10, b: 1.8, h: 6, z0: 3, dots: 1 },
  { id: "02 · loop-f", x0: 4, y0: 40, x1: 48, y1: 84, r: 16, b: 1.8, h: 6, z0: 12, dots: 2 },
  { id: "03 · 015°", x0: 32, y0: 14, x1: 64, y1: 54, r: 6, b: 1.5, h: 6.5, z0: 22, dots: 3 },
  { id: "04 · datum", x0: 14, y0: 32, x1: 98, y1: 50, r: 5.5, b: 1.4, h: 5.5, z0: 33, dots: 4 },
  { id: "05 · crown", x0: 22, y0: 6, x1: 108, y1: 24, r: 5.5, b: 1.4, h: 5.5, z0: 44, dots: 5 },
];
const REST_HI = 3;
const STAG = 42;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let clear = value;

  const C = Cam(45, 0.5, 1.48);
  fit(
    C,
    [
      [-10, -10, -8],
      [124, 104, -8],
      [124, -10, -8],
      [-10, 104, -8],
      [10, 10, 108],
      [112, 92, 108],
    ],
    200,
    170,
  );
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const [pr, pi] = rings(-10, -10, 124, 104, 9, 2.2);
  reflect(svg, g, P, front, pr, -7, 13);
  put(solid(g), prism(P, front, pr, pi, -7, 0));

  // Calibrated pivot crosshair dots on the drafting plinth (rest registration)
  const pivotG = mk("g", {}, g);
  const piv = [[50, 46], [42, 46], [58, 46], [50, 38], [50, 54]];
  piv.forEach(([px, py], k) => {
    const d = flatDot(pivotG, C, k === 0 ? 1.05 : 0.65, k === 0 ? "dot m" : "dot off");
    place(d, P(px, py, 0.2));
  });

  // Dashed guide layer behind every plate; solids appended bottom-to-top in z
  const items = PLATES.map((cfg, idx) => {
    const [ring, inner] = rings(cfg.x0, cfg.y0, cfg.x1, cfg.y1, cfg.r, cfg.b);
    const [eL, eR] = extremes(P, ring);
    const guide = mk("path", { class: "dash" }, g);
    const el = solid(g);
    const marks = [];
    for (let k = 0; k < cfg.dots; k++) {
      marks.push(flatDot(el.g, C, 0.72, idx === REST_HI ? "dot" : "dot off"));
    }
    const cx = (cfg.x0 + cfg.x1) / 2, cy = (cfg.y0 + cfg.y1) / 2;
    return {
      cfg, idx, ring, inner, eL, eR, guide, el, marks, cx, cy,
      lift: tween(0),
      drawn: NaN,
    };
  });

  const spread = spring(0, { eps: 0.04 });

  // Static hit test on each plate's rest top plane (rule 01: never moves)
  function hit([sx, sy]) {
    let best = -1, bestD = Infinity;
    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i], c = it.cfg;
      const w = unproj(C, sx, sy, c.z0 + c.h);
      if (w[0] >= c.x0 - 4 && w[0] <= c.x1 + 4 && w[1] >= c.y0 - 4 && w[1] <= c.y1 + 4) {
        const dist = Math.hypot(w[0] - it.cx, w[1] - it.cy);
        if (dist < bestD) { bestD = dist; best = i; }
      }
    }
    return best;
  }

  let act = -1;
  function drawItem(it, spVal, now) {
    const zBase = it.cfg.z0 + it.idx * spVal * 0.28 + tval(it.lift, now);
    const zTop = zBase + it.cfg.h;
    const key = Math.round(zBase * 100);
    if (key === it.drawn) return;
    it.drawn = key;
    put(it.el, prism(P, front, it.ring, it.inner, zBase, zTop));
    it.guide.setAttribute(
      "d",
      seg(P(it.eL.u, it.eL.v, 0), P(it.eL.u, it.eL.v, zBase)) +
        seg(P(it.eR.u, it.eR.v, 0), P(it.eR.u, it.eR.v, zBase)),
    );
    const span = (it.cfg.dots - 1) * 3.6;
    it.marks.forEach((m, k) => {
      place(m, P(it.cx - span / 2 + k * 3.6, it.cy, zTop + 0.1));
    });
  }

  function applyHighlight() {
    const lit = act >= 0 ? act : REST_HI;
    items.forEach((it, i) => {
      const on = i === lit;
      it.el.sil.classList.toggle("hi", on);
      it.marks.forEach((m) => m.setAttribute("class", on ? "dot" : "dot off"));
    });
  }
  applyHighlight();

  const B = register(stage, (dt, now) => {
    let moving = stepS(spread, dt);
    for (const it of items) {
      drawItem(it, spread.x, now);
      if (!tdone(it.lift, now)) moving = true;
    }
    return moving;
  });
  bag.add(B.unregister);

  function setActive(a) {
    if (a === act) return;
    const now = performance.now();
    const from = a >= 0 ? a : Math.max(0, act);
    act = a;
    items.forEach((it, i) => {
      const delay = Math.abs(i - from) * STAG;
      const target = a < 0 ? 0 : i === a ? clear * 0.55 : i > a ? clear * 0.35 : -Math.min(2, it.cfg.z0 * 0.25);
      tset(it.lift, target, now, delay);
    });
    applyHighlight();
    read.textContent = a < 0 ? "rest" : items[a].cfg.id;
    B.wake();
  }

  bag.add(
    pointer(stage, {
      move: (p) => {
        const u = clamp((p[0] - 80) / 240, 0, 1);
        spread.t = u * clear * 0.9;
        setActive(hit(p));
        B.wake();
      },
      leave: () => {
        spread.t = 0;
        setActive(-1);
        B.wake();
      },
    }),
  );
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => {
      clear = v;
      if (act >= 0) {
        const now = performance.now();
        items.forEach((it, i) => {
          const target = i === act ? clear * 0.55 : i > act ? clear * 0.35 : -Math.min(2, it.cfg.z0 * 0.25);
          tset(it.lift, target, now, 0);
        });
        B.wake();
      }
    },
    destroy: bag.dispose,
  };
}

hairline({
  name: "fz-monolith",
  means: "Five rounded plates of the fz monogram rise on a spring and part around the hovered tier.",
  rules: [1, 2, 4, 5, 6, 8, 9, 10],
  range: [8, 20, 34],
  tour: [[148, 182], [202, 146], [238, 114], null],
  mount,
});
