/**
 * Manuscript: a desk plinth holding a layered research paper with four uneven
 * text-line bars and a tapered writing stylus poised above the active line.
 * Moving the pointer across the sheet glides the pen on springs across the
 * paper, highlighting the line being drafted. The slider sets the pen hover
 * height.
 */
const {
  Cam, circ, clamp, facing, fit, hull, open, poly, prism, proj, ringAt, rings,
  run, unproj, spring, stepS, flatDot, mk, place, pointer, put, reflect,
  register, disposer, solid, seg,
} = HL;

const LINES = [
  { id: "01 · abstract", y: 18, x0: 22, x1: 68 },
  { id: "02 · methods", y: 34, x0: 22, x1: 88 },
  { id: "03 · results", y: 50, x0: 22, x1: 80 },
  { id: "04 · cite", y: 66, x0: 22, x1: 60 },
];
const PAPER_Z = 9, REST_LINE = 1, REST_X = 76;
const shiftRing = (ring, dx, dy) => ring.map((q) => ({ ...q, u: q.u + dx, v: q.v + dy }));

function tapered(P, front, foot, top, inner, z0, z1) {
  return {
    sil: poly(hull(ringAt(P, foot, z0).concat(ringAt(P, top, z1)))),
    crease: open(ringAt(P, run(inner, front), z1)),
  };
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let hoverZ = value;

  const C = Cam(45, 0.5, 1.56);
  fit(C, [[-8, -6, -7], [116, 96, -7], [116, -6, -7], [-8, 96, -7], [12, 8, 66], [108, 86, 66]], 200, 174);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const [plR, plI] = rings(-8, -6, 116, 96, 9, 2.2);
  reflect(svg, g, P, front, plR, -6, 12);
  put(solid(g), prism(P, front, plR, plI, -6, 0));

  // Lower sheet slightly offset beneath the active manuscript page
  const [s1R, s1I] = rings(6, 10, 96, 86, 4.5, 1.4);
  put(solid(g), prism(P, front, s1R, s1I, 0, 4.5));

  // Active research paper sheet on top
  const [s2R, s2I] = rings(12, 4, 102, 80, 4.5, 1.5);
  put(solid(g), prism(P, front, s2R, s2I, 4.5, PAPER_Z));

  // Margin binder dots along the left edge of the paper
  const dotG = mk("g", {}, g);
  LINES.forEach((ln) => place(flatDot(dotG, C, 0.85, "dot off"), P(17, ln.y, PAPER_Z + 0.12)));

  // Four horizontal written line bars (painted back to front in y)
  const lineEls = LINES.map((ln) => {
    const [r, ri] = rings(ln.x0, ln.y - 3, ln.x1, ln.y + 3, 2.2, 0.9);
    const el = solid(g);
    put(el, prism(P, front, r, ri, PAPER_Z, PAPER_Z + 2.4));
    return { ln, el };
  });

  // Dashed drop guide from pen nib tip to the paper surface, then tapered pen nib + barrel
  const penGuide = mk("path", { class: "dash" }, g);
  const penTipDot = flatDot(g, C, 1.0, "dot");
  const penNib = solid(g);
  const penBody = solid(g);
  const penCap = flatDot(penBody.g, C, 0.95, "dot");

  const tip0 = circ(1.6, 16), mid0 = circ(4.4, 20), midIn0 = circ(3.2, 20);
  const px = spring(REST_X, { eps: 0.04 });
  const py = spring(LINES[REST_LINE].y, { eps: 0.04 });
  const pz = spring(PAPER_Z + 3, { eps: 0.04 });

  let over = false, actLine = REST_LINE, drawnKey = "";

  function applyHighlight() {
    lineEls.forEach((item, i) => item.el.sil.classList.toggle("hi", i === actLine));
    penBody.sil.classList.toggle("hi", over);
    penNib.sil.classList.toggle("hi", over);
    penTipDot.setAttribute("class", over ? "dot" : "dot m");
    penCap.setAttribute("class", over ? "dot" : "dot off");
  }
  applyHighlight();

  function drawPen(x, y, zTip) {
    const key = `${Math.round(x * 40)},${Math.round(y * 40)},${Math.round(zTip * 40)}`;
    if (key === drawnKey) return;
    drawnKey = key;

    // Slight drafting tilt: barrel leans back-right (+x, -y) above nib tip
    const bx = x + 6, by = y - 6, zMid = zTip + 11, zTop = zMid + 26;
    penGuide.setAttribute("d", seg(P(x, y, PAPER_Z + 0.15), P(x, y, zTip)));
    place(penTipDot, P(x, y, PAPER_Z + 0.15));

    put(penNib, tapered(P, front, shiftRing(tip0, x, y), shiftRing(mid0, bx, by), shiftRing(midIn0, bx, by), zTip, zMid));
    put(penBody, tapered(P, front, shiftRing(mid0, bx, by), shiftRing(mid0, bx + 9, by - 9), shiftRing(midIn0, bx + 9, by - 9), zMid, zTop));
    place(penCap, P(bx + 9, by - 9, zTop + 0.15));
  }

  const B = register(stage, (dt) => {
    const m1 = stepS(px, dt), m2 = stepS(py, dt), m3 = stepS(pz, dt);
    drawPen(px.x, py.x, pz.x);
    return m1 || m2 || m3;
  });
  bag.add(B.unregister);

  function setPointer(pt) {
    if (!pt) {
      over = false;
      actLine = REST_LINE;
      px.t = REST_X;
      py.t = LINES[REST_LINE].y;
      pz.t = PAPER_Z + 3 + hoverZ * 0.25;
      applyHighlight();
      read.textContent = "rest";
      B.wake();
      return;
    }
    const w = unproj(C, pt[0], pt[1], PAPER_Z);
    let best = 0, bestD = Infinity;
    for (let i = 0; i < LINES.length; i++) {
      const dist = Math.abs(w[1] - LINES[i].y);
      if (dist < bestD) { bestD = dist; best = i; }
    }
    over = true;
    actLine = best;
    const ln = LINES[best];
    px.t = clamp(w[0], ln.x0 + 4, ln.x1);
    py.t = ln.y;
    pz.t = PAPER_Z + 2.6 + hoverZ * 0.5;
    applyHighlight();
    read.textContent = ln.id;
    B.wake();
  }

  bag.add(pointer(stage, { move: (p) => setPointer(p), leave: () => setPointer(null) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => {
      hoverZ = v;
      pz.t = PAPER_Z + (over ? 2.6 + hoverZ * 0.5 : 3 + hoverZ * 0.25);
      B.wake();
    },
    destroy: bag.dispose,
  };
}

hairline({
  name: "manuscript",
  means: "A tapered writing stylus glides across four drafted lines of a research paper on springs.",
  rules: [1, 3, 4, 5, 6, 8, 9, 10],
  range: [0, 6, 16],
  tour: [[180, 152], [214, 174], [202, 198], null],
  mount,
});
