/**
 * Folio: a research desk plinth holding three terraced manuscript plates
 * (literature, methodology, publication) beside a cylindrical index marker.
 * Hovering a plate lifts it on the 700ms ease-out curve and ripples a
 * staggered lift across the stack, revealing dashed citation drops. The
 * slider sets the vertical clearance.
 */
const {
  Cam, circ, facing, fit, prism, proj, rings, unproj, tween, tset, tval, tdone,
  flatDot, mk, place, pointer, put, reflect, register, disposer, solid, extremes, seg,
} = HL;

const SHEETS = [
  { id: "01 · lit", x0: 10, y0: 8, x1: 86, y1: 66, z0: 4, h: 6, dots: 1 },
  { id: "02 · study", x0: 20, y0: 16, x1: 96, y1: 74, z0: 15, h: 6, dots: 2 },
  { id: "03 · paper", x0: 30, y0: 24, x1: 106, y1: 82, z0: 26, h: 6, dots: 3 },
];
const REST_HI = 1, STAG = 48;
const shiftRing = (ring, dx, dy) => ring.map((q) => ({ ...q, u: q.u + dx, v: q.v + dy }));

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let liftMax = value;

  const C = Cam(45, 0.5, 1.56);
  fit(C, [[-6, -6, -7], [122, 98, -7], [122, -6, -7], [-6, 98, -7], [10, 8, 68], [106, 82, 68]], 200, 170);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const [plR, plI] = rings(-6, -6, 122, 98, 9, 2.2);
  reflect(svg, g, P, front, plR, -6, 12);
  put(solid(g), prism(P, front, plR, plI, -6, 0));

  // Three stepped research manuscript folios appended bottom-to-top
  const items = SHEETS.map((cfg, i) => {
    const [ring, inner] = rings(cfg.x0, cfg.y0, cfg.x1, cfg.y1, 5.5, 1.6);
    const [eL, eR] = extremes(P, ring);
    const guide = mk("path", { class: "dash" }, g);
    const el = solid(g);
    const marks = [];
    for (let k = 0; k < 3; k++) {
      marks.push(flatDot(el.g, C, 0.85, k < cfg.dots ? (i === REST_HI ? "dot" : "dot m") : "dot off"));
    }
    return {
      cfg, i, ring, inner, eL, eR, guide, el, marks,
      cx: (cfg.x0 + cfg.x1) / 2, cy: (cfg.y0 + cfg.y1) / 2,
      lift: tween(0), drawn: NaN,
    };
  });

  // Cylindrical research seal / reading loupe resting at front-left margin
  const pOut = shiftRing(circ(7.5, 24), 10, 82);
  const pIn = shiftRing(circ(6.0, 24), 10, 82);
  put(solid(g), prism(P, front, pOut, pIn, 0, 8));
  place(flatDot(g, C, 0.9, "dot m"), P(10, 82, 8.15));

  // Static hit test on each sheet's resting top plane (rule 01)
  function hit([sx, sy]) {
    for (let i = items.length - 1; i >= 0; i--) {
      const c = items[i].cfg;
      const w = unproj(C, sx, sy, c.z0 + c.h);
      if (w[0] >= c.x0 - 3 && w[0] <= c.x1 + 3 && w[1] >= c.y0 - 3 && w[1] <= c.y1 + 3) return i;
    }
    return -1;
  }

  let act = -1;
  function applyHighlight() {
    const lit = act >= 0 ? act : REST_HI;
    items.forEach((it, i) => {
      const on = i === lit;
      it.el.sil.classList.toggle("hi", on);
      it.marks.forEach((m, k) => m.setAttribute("class", k < it.cfg.dots ? (on ? "dot" : "dot m") : "dot off"));
    });
  }
  applyHighlight();

  function drawItem(it, now) {
    const z0 = it.cfg.z0 + tval(it.lift, now);
    const key = Math.round(z0 * 100);
    if (key === it.drawn) return;
    it.drawn = key;
    const z1 = z0 + it.cfg.h;
    put(it.el, prism(P, front, it.ring, it.inner, z0, z1));
    it.guide.setAttribute(
      "d",
      seg(P(it.eL.u, it.eL.v, 0), P(it.eL.u, it.eL.v, z0)) + seg(P(it.eR.u, it.eR.v, 0), P(it.eR.u, it.eR.v, z0)),
    );
    it.marks.forEach((m, k) => place(m, P(it.cfg.x0 + 12 + k * 6.5, it.cfg.y0 + 10, z1 + 0.15)));
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    for (const it of items) {
      drawItem(it, now);
      if (!tdone(it.lift, now)) moving = true;
    }
    return moving;
  });
  bag.add(B.unregister);

  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : Math.max(0, act);
    act = a;
    items.forEach((it, i) => {
      const delay = Math.abs(i - from) * STAG;
      const target = a < 0 ? 0 : i === a ? liftMax * 0.6 : i > a ? liftMax : -Math.min(2.5, it.cfg.z0 * 0.4);
      tset(it.lift, target, now, delay);
    });
    applyHighlight();
    read.textContent = a < 0 ? "rest" : items[a].cfg.id;
    B.wake();
  }

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => {
      liftMax = v;
      if (act >= 0) {
        const now = performance.now();
        items.forEach((it, i) => {
          const target = i === act ? liftMax * 0.6 : i > act ? liftMax : -Math.min(2.5, it.cfg.z0 * 0.4);
          tset(it.lift, target, now, 0);
        });
        B.wake();
      }
    },
    destroy: bag.dispose,
  };
}

hairline({
  name: "folio",
  means: "Three terraced research manuscript folios part on a 700ms ease-out curve around the hovered stage.",
  rules: [1, 2, 4, 5, 6, 8, 9, 10],
  range: [10, 22, 32],
  tour: [[154, 154], [198, 152], [234, 154], null],
  mount,
});
