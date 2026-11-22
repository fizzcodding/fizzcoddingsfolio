/**
 * Gears: a machined steel baseplate holding three interlocking spur gears
 * (drive, idler, output) on stepped shafts. Moving the pointer across the
 * plate rotates the drive gear on a spring, meshing the idler in reverse and
 * the output gear forward in exact tooth-ratio sync. The nearest gear takes
 * the bright stroke. The slider sets the maximum rotation sweep, in degrees.
 */
const {
  Cam, circ, clamp, facing, fillet, fit, hull, open, poly, prism, proj,
  ringAt, rings, run, unproj, spring, stepS, flatDot, mk, place, pointer,
  put, reflect, register, disposer, solid,
} = HL;

const GEARS = [
  { id: "01 · drive", cx: 24, cy: 42, r: 22, teeth: 10, dir: 1, ratio: 1, phase: 0, h: 12 },
  { id: "02 · idler", cx: 61, cy: 36, r: 16, teeth: 8, dir: -1, ratio: 1.25, phase: 0.39, h: 10 },
  { id: "03 · output", cx: 92, cy: 48, r: 18, teeth: 9, dir: 1, ratio: 1.11, phase: 0.18, h: 14 },
];
const REST_HI = 0;

/** Builds a rounded-tooth spur gear outline centered at (cx, cy), rotated by `ang` rad. */
function gearRing(cx, cy, rOuter, teeth, ang) {
  const rRoot = rOuter * 0.77;
  const pts = [];
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a0 = ang + i * step;
    const a1 = a0 + step * 0.16;
    const a2 = a0 + step * 0.44;
    const a3 = a0 + step * 0.60;
    const a4 = a0 + step * 0.88;
    pts.push(
      [cx + Math.cos(a0) * rRoot, cy + Math.sin(a0) * rRoot],
      [cx + Math.cos(a1) * rOuter, cy + Math.sin(a1) * rOuter],
      [cx + Math.cos(a2) * rOuter, cy + Math.sin(a2) * rOuter],
      [cx + Math.cos(a3) * rRoot, cy + Math.sin(a3) * rRoot],
      [cx + Math.cos(a4) * rRoot, cy + Math.sin(a4) * rRoot],
    );
  }
  const radii = pts.map(() => 1.35);
  return fillet(pts, radii, 2);
}

const shiftRing = (ring, dx, dy) => ring.map((q) => ({ ...q, u: q.u + dx, v: q.v + dy }));

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let sweepDeg = value;

  const C = Cam(45, 0.5, 1.56);
  fit(C, [[-10, 4, -7], [122, 82, -7], [122, 4, -7], [-10, 82, -7], [-10, 4, 24], [122, 82, 24]], 200, 168);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const [plR, plI] = rings(-10, 4, 122, 82, 9, 2.2);
  reflect(svg, g, P, front, plR, -6, 12);
  put(solid(g), prism(P, front, plR, plI, -6, 0));

  // Corner mounting bolts on the machined plate
  [[0, 14], [112, 14], [0, 72], [112, 72]].forEach(([bx, by]) => {
    place(flatDot(g, C, 0.9, "dot off"), P(bx, by, 0.15));
  });

  // Three interlocking spur gears painted back-to-front (ascending cx + cy)
  const items = GEARS.map((cfg, i) => {
    const grp = mk("g", {}, g);
    const bot = mk("path", { class: "sil" }, grp);
    const top = mk("path", { class: "sil" }, grp);
    const hub = solid(grp);
    const hubOut = shiftRing(circ(cfg.r * 0.34, 20), cfg.cx, cfg.cy);
    const hubIn = shiftRing(circ(cfg.r * 0.22, 20), cfg.cx, cfg.cy);
    put(hub, prism(P, front, hubOut, hubIn, cfg.h, cfg.h + 4));
    const pin = flatDot(grp, C, 1.0, i === REST_HI ? "dot" : "dot off");
    place(pin, P(cfg.cx, cfg.cy, cfg.h + 4.15));
    const idxDot = flatDot(grp, C, 0.78, i === REST_HI ? "dot" : "dot m");
    return { cfg, i, bot, top, hub, pin, idxDot };
  });

  const spin = spring(0.28, { eps: 0.002 });
  let over = false, act = -1, drawnKey = NaN;

  function applyHighlight() {
    const lit = act >= 0 ? act : REST_HI;
    items.forEach((it, i) => {
      const on = i === lit;
      it.top.classList.toggle("hi", on);
      it.bot.classList.toggle("hi", on);
      it.hub.sil.classList.toggle("hi", on);
      it.pin.setAttribute("class", on ? "dot" : "dot off");
      it.idxDot.setAttribute("class", on ? "dot" : "dot m");
    });
  }
  applyHighlight();

  function drawGears(theta) {
    const key = Math.round(theta * 250);
    if (key === drawnKey) return;
    drawnKey = key;

    for (const it of items) {
      const c = it.cfg;
      const ang = theta * c.dir * c.ratio + c.phase;
      const pts = gearRing(c.cx, c.cy, c.r, c.teeth, ang);
      const pBot = pts.map((p) => P(p[0], p[1], 1));
      const pTop = pts.map((p) => P(p[0], p[1], c.h));
      it.bot.setAttribute("d", poly(hull(pBot.concat(pTop))));
      it.top.setAttribute("d", poly(pTop));
      // Orbiting registration dot on the gear pitch circle
      const rDot = c.r * 0.56;
      place(it.idxDot, P(c.cx + Math.cos(ang) * rDot, c.cy + Math.sin(ang) * rDot, c.h + 0.12));
    }
  }

  const B = register(stage, (dt) => {
    const moving = stepS(spin, dt);
    drawGears(spin.x);
    return moving;
  });
  bag.add(B.unregister);

  function setPointer(pt) {
    if (!pt) {
      over = false;
      act = -1;
      spin.t = 0.28;
      applyHighlight();
      read.textContent = "rest";
      B.wake();
      return;
    }
    const w = unproj(C, pt[0], pt[1], 10);
    let best = 0, bestD = Infinity;
    for (let i = 0; i < GEARS.length; i++) {
      const dist = Math.hypot(w[0] - GEARS[i].cx, w[1] - GEARS[i].cy);
      if (dist < bestD) { bestD = dist; best = i; }
    }
    over = true;
    act = best;
    const u = clamp((pt[0] - 80) / 240, 0, 1);
    const radTarget = ((u - 0.5) * sweepDeg * Math.PI) / 180;
    spin.t = 0.28 + radTarget;
    applyHighlight();
    const deg = Math.round((u * sweepDeg) % 360);
    read.textContent = `${GEARS[best].id} · ${deg}°`;
    B.wake();
  }

  bag.add(pointer(stage, { move: (p) => setPointer(p), leave: () => setPointer(null) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { sweepDeg = v; },
    destroy: bag.dispose,
  };
}

hairline({
  name: "gears",
  means: "Three interlocking machined spur gears spin in meshed tooth-ratio sync under the pointer.",
  rules: [1, 3, 4, 5, 6, 8, 9, 10],
  range: [90, 220, 360],
  tour: [[148, 168], [202, 166], [262, 178], null],
  mount,
});
