/**
 * Caliper: a machined sliding caliper on an inspection plinth. A fixed jaw
 * frames a cylindrical gauge puck while a sliding carriage tracks the pointer
 * along the graduated beam on a spring. The slider sets the max jaw travel.
 */
const {
  Cam, circ, clamp, facing, fit, prism, proj, rings, unproj, spring, stepS,
  flatDot, mk, place, pointer, put, reflect, register, disposer, solid, extremes, seg,
} = HL;

const MIN_POS = 40, REST_POS = 54, BEAM_X0 = 14, BEAM_X1 = 124;
const BEAM_Z0 = 4, BEAM_Z1 = 13, JAW_Y0 = 6, JAW_Y1 = 68;
const PUCK_CX = 28, PUCK_CY = 46, PUCK_R = 9.5;
const N_PINS = 9, PIN_X0 = 36, PIN_STEP = 9.5;

const shiftRing = (ring, dx, dy) => ring.map((q) => ({ ...q, u: q.u + dx, v: q.v + dy }));

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let travel = value;

  const C = Cam(45, 0.5, 1.56);
  fit(C, [[-10, -8, -7], [134, 78, -7], [134, -8, -7], [-10, 78, -7], [-10, -8, 28], [134, 78, 28]], 200, 166);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const [plR, plI] = rings(-10, -8, 134, 78, 9, 2.2);
  reflect(svg, g, P, front, plR, -6, 12);
  put(solid(g), prism(P, front, plR, plI, -6, 0));

  // Fixed graduated beam rail (behind both jaws and carriage saddle)
  const [bmR, bmI] = rings(BEAM_X0, 8, BEAM_X1, 20, 2.4, 1.0);
  put(solid(g), prism(P, front, bmR, bmI, BEAM_Z0, BEAM_Z1));

  // Graduated datum pins on top of the beam (naturally occluded by the carriage)
  const pinG = mk("g", {}, g);
  const pins = [];
  for (let i = 0; i < N_PINS; i++) {
    const px = PIN_X0 + i * PIN_STEP;
    const d = flatDot(pinG, C, 0.85, "dot off");
    place(d, P(px, 14, BEAM_Z1 + 0.15));
    pins.push({ x: px, el: d });
  }

  // Fixed jaw on the left + stepped bevel tip
  const [fjR, fjI] = rings(0, JAW_Y0, 16, JAW_Y1, 3.6, 1.4);
  put(solid(g), prism(P, front, fjR, fjI, 4, 18));
  const [ftR, ftI] = rings(2, 52, 16, JAW_Y1, 2.4, 1.0);
  put(solid(g), prism(P, front, ftR, ftI, 18, 22));

  // Cylindrical gauge puck between the jaws (bright at rest)
  const puckEl = solid(g);
  put(puckEl, prism(P, front, shiftRing(circ(PUCK_R, 28), PUCK_CX, PUCK_CY), shiftRing(circ(PUCK_R - 1.6, 28), PUCK_CX, PUCK_CY), 0, 15));
  const puckDot = flatDot(puckEl.g, C, 1.1, "dot");
  place(puckDot, P(PUCK_CX, PUCK_CY, 15.1));

  // Dashed guide drops under the movable jaw, then sliding carriage solids
  const jawGuide = mk("path", { class: "dash" }, g);
  const movJaw = solid(g);
  const saddle = solid(g);
  const roller = solid(g);
  const saddleDot = flatDot(saddle.g, C, 1.0, "dot off");

  const rOut0 = circ(4.4, 18), rIn0 = circ(3.2, 18);
  const pos = spring(REST_POS, { eps: 0.04 });
  let over = false, activePin = -1, drawnKey = NaN;

  function applyHighlight() {
    puckEl.sil.classList.toggle("hi", !over);
    puckDot.setAttribute("class", !over ? "dot" : "dot off");
    movJaw.sil.classList.toggle("hi", over);
    saddle.sil.classList.toggle("hi", over);
    saddleDot.setAttribute("class", over ? "dot" : "dot off");
    pins.forEach((p, i) => p.el.setAttribute("class", over && i === activePin ? "dot" : "dot off"));
  }
  applyHighlight();

  function drawCarriage(x) {
    const key = Math.round(x * 100);
    if (key === drawnKey) return;
    drawnKey = key;

    const [mjR, mjI] = rings(x, 20, x + 16, JAW_Y1, 3.4, 1.3);
    const [eL, eR] = extremes(P, mjR);
    jawGuide.setAttribute("d", seg(P(eL.u, eL.v, 0), P(eL.u, eL.v, 4)) + seg(P(eR.u, eR.v, 0), P(eR.u, eR.v, 4)));
    put(movJaw, prism(P, front, mjR, mjI, 4, 18));

    const [sdR, sdI] = rings(x - 2, 5.5, x + 20, 23.5, 3.2, 1.2);
    put(saddle, prism(P, front, sdR, sdI, 12, 22));
    place(saddleDot, P(x + 9, 14.5, 22.15));

    put(roller, prism(P, front, shiftRing(rOut0, x + 18, 26), shiftRing(rIn0, x + 18, 26), 11, 17.5));
  }

  const B = register(stage, (dt) => {
    const moving = stepS(pos, dt);
    drawCarriage(pos.x);
    return moving;
  });
  bag.add(B.unregister);

  function setTarget(screenPt) {
    if (!screenPt) {
      over = false;
      activePin = -1;
      pos.t = REST_POS;
      applyHighlight();
      read.textContent = "rest";
      B.wake();
      return;
    }
    const w = unproj(C, screenPt[0], screenPt[1], BEAM_Z1);
    const maxPos = Math.min(BEAM_X1 - 24, MIN_POS + travel);
    const clamped = clamp(w[0] - 8, MIN_POS, maxPos);
    over = true;
    pos.t = clamped;
    let best = 0, bestD = Infinity;
    for (let i = 0; i < N_PINS; i++) {
      const dist = Math.abs(pins[i].x - (clamped + 24));
      if (dist < bestD) { bestD = dist; best = i; }
    }
    activePin = best;
    applyHighlight();
    read.textContent = `span ${Math.round((clamped - 16) * 0.85)}mm`;
    B.wake();
  }

  bag.add(pointer(stage, { move: (p) => setTarget(p), leave: () => setTarget(null) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => {
      travel = v;
      if (over) {
        pos.t = clamp(pos.t, MIN_POS, Math.min(BEAM_X1 - 24, MIN_POS + travel));
        B.wake();
      }
    },
    destroy: bag.dispose,
  };
}

hairline({
  name: "caliper",
  means: "A machined sliding caliper tracks the pointer across a graduated beam on a spring.",
  rules: [1, 3, 4, 5, 6, 8, 9, 10],
  range: [26, 48, 62],
  tour: [[199, 140], [232, 156], [265, 173], null],
  mount,
});
