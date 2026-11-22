/**
 * Codebase: an isometric developer editor chassis with a file sidebar rail and
 * five indented code-block bars representing real software modules (api, auth,
 * core, state, tests). Hovering a block lifts it on the 700ms ease-out curve
 * and ripples a staggered lift across dependent blocks, lighting its sidebar
 * node and status line. The slider sets the stagger delay, in ms.
 */
const {
  Cam, facing, fit, prism, proj, rings, unproj, tween, tset, tval, tdone,
  flatDot, mk, place, pointer, put, reflect, register, disposer, solid, extremes, seg,
} = HL;

const BLOCKS = [
  { id: "01 · api", x0: 26, x1: 88, y0: 12, y1: 21, dots: 1 },
  { id: "02 · auth", x0: 36, x1: 102, y0: 26, y1: 35, dots: 2 },
  { id: "03 · core", x0: 44, x1: 108, y0: 40, y1: 49, dots: 3 },
  { id: "04 · state", x0: 36, x1: 94, y0: 54, y1: 63, dots: 4 },
  { id: "05 · tests", x0: 26, x1: 78, y0: 68, y1: 77, dots: 5 },
];
const BASE_Z = 6, BLOCK_H = 5.5, LIFT_MAX = 16, REST_HI = 2;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let stag = value;

  const C = Cam(45, 0.5, 1.54);
  fit(C, [[-8, -6, -7], [122, 92, -7], [122, -6, -7], [-8, 92, -7], [-8, -6, 36], [122, 92, 36]], 200, 170);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const [chR, chI] = rings(-8, -6, 122, 92, 8.5, 2.2);
  reflect(svg, g, P, front, chR, -6, 12);
  put(solid(g), prism(P, front, chR, chI, -6, BASE_Z));

  // Window chrome dots along top-back bar (like a real IDE frame)
  [4, 11, 18].forEach((wx, idx) => {
    place(flatDot(g, C, 0.85, idx === 0 ? "dot m" : "dot off"), P(wx, 1, BASE_Z + 0.15));
  });

  // Left sidebar explorer rail (x: 0..18, y: 10..80)
  const [sbR, sbI] = rings(0, 10, 18, 80, 3.2, 1.1);
  put(solid(g), prism(P, front, sbR, sbI, BASE_Z, BASE_Z + 4));

  // Five indented code blocks appended back-to-front (ascending y)
  const items = BLOCKS.map((cfg, i) => {
    const [ring, inner] = rings(cfg.x0, cfg.y0, cfg.x1, cfg.y1, 2.6, 0.95);
    const [eL, eR] = extremes(P, ring);
    const guide = mk("path", { class: "dash" }, g);
    const el = solid(g);
    const sideDot = flatDot(g, C, 0.95, i === REST_HI ? "dot" : "dot off");
    place(sideDot, P(9, (cfg.y0 + cfg.y1) / 2, BASE_Z + 4.15));
    const headDot = flatDot(el.g, C, 0.78, i === REST_HI ? "dot" : "dot m");
    return {
      cfg, i, ring, inner, eL, eR, guide, el, sideDot, headDot,
      lift: tween(0), drawn: NaN,
    };
  });

  // Static hit test on the IDE canvas plane z = BASE_Z + BLOCK_H (rule 01)
  function hit([sx, sy]) {
    const w = unproj(C, sx, sy, BASE_Z + BLOCK_H);
    if (w[0] < -4 || w[0] > 116 || w[1] < 4 || w[1] > 84) return -1;
    let best = 0, bestD = Infinity;
    for (let i = 0; i < BLOCKS.length; i++) {
      const cy = (BLOCKS[i].y0 + BLOCKS[i].y1) / 2;
      const dist = Math.abs(w[1] - cy);
      if (dist < bestD) { bestD = dist; best = i; }
    }
    return best;
  }

  let act = -1;
  function applyHighlight() {
    const lit = act >= 0 ? act : REST_HI;
    items.forEach((it, i) => {
      const on = i === lit;
      it.el.sil.classList.toggle("hi", on);
      it.sideDot.setAttribute("class", on ? "dot" : "dot off");
      it.headDot.setAttribute("class", on ? "dot" : "dot m");
    });
  }
  applyHighlight();

  function drawItem(it, now) {
    const z0 = BASE_Z + Math.max(0, tval(it.lift, now));
    const key = Math.round(z0 * 100);
    if (key === it.drawn) return;
    it.drawn = key;
    const z1 = z0 + BLOCK_H;
    put(it.el, prism(P, front, it.ring, it.inner, z0, z1));
    it.guide.setAttribute(
      "d",
      z0 > BASE_Z + 0.25
        ? seg(P(it.eL.u, it.eL.v, BASE_Z), P(it.eL.u, it.eL.v, z0)) +
            seg(P(it.eR.u, it.eR.v, BASE_Z), P(it.eR.u, it.eR.v, z0))
        : "",
    );
    place(it.headDot, P(it.cfg.x0 + 6, (it.cfg.y0 + it.cfg.y1) / 2, z1 + 0.12));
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
      const dist = Math.abs(i - from);
      const target = a < 0 ? 0 : i === a ? LIFT_MAX : dist === 1 ? LIFT_MAX * 0.42 : dist === 2 ? LIFT_MAX * 0.14 : 0;
      tset(it.lift, target, now, dist * stag);
    });
    applyHighlight();
    read.textContent = a < 0 ? "rest" : items[a].cfg.id;
    B.wake();
  }

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return { set: (v) => { stag = v; }, destroy: bag.dispose };
}

hairline({
  name: "codebase",
  means: "An isometric code editor chassis with indented software modules that lift in a staggered wave when hovered.",
  rules: [1, 2, 4, 5, 6, 8, 9, 10],
  range: [12, 44, 80],
  tour: [[210, 134], [202, 166], [178, 202], null],
  mount,
});
