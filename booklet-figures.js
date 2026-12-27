// The drawings, retuned for a printed column of 57.5 mm. The website can enlarge a drawing, paper cannot:
// no name prints smaller than 6 pt, and the details that only work on a screen stay out.
// Move a name with [x, y] in the units of its own drawing. null leaves it out.
const BookletFigures = (() => {
  const LEAST = 6 / 163; // 6 pt in a column 163 pt wide, as a share of the drawing's width
  const edits = {
    "bogota/2:0": { names: { I: null, F: [-15, 6], G: [15, 14] } },
    // One section, the fountain and its two end levels. The caption gives the size of each drop.
    "bogota/2:1": {
      names: { A: null, B: null, C: null, D: null, E: null, H: null, I: null, "+11.01": null, "±0.00": null, "30.50 m": null, "−0.63": null, "−0.91": null, "−1.19": null, "−1.47": null, "−1.75": null, "−2.03": null },
      before: svg => svg.querySelectorAll("path").forEach(p => /^(M404 41V59|M485 129V139)$/.test(p.getAttribute("d")) && p.remove())
    },
    "zipaquira/0:0": { names: { Gallery: [256, 160], "Three naves": [204, 374] } },
    "zipaquira/0:1": { names: { Resurrection: [398, 76] } },
    "cuenca/1:0": { names: { River: [505, 285] } },
    "cuenca/6:0": { names: { Library: [704, 580], "20 m": [138, -7], "Presidente Córdova": [512, 196] } },
    "quito/1:0": { names: { Forecourt: [712, 264] } }
  };
  // The older sketches were drawn for a cream screen. On paper they take the pens and tints of the plans.
  const pens = { "#125d59": "#152f37", "#115651": "#152f37", "#54807a": "#627b7d", "#ad4929": "#ad3e22", "#a54425": "#ad3e22", "#317586": "#317586",
    "#c8dbd3": "#dae3e0", "#b1cec5": "#c9d6d2", "#eadcc6": "#e4e8e4", "#efd0ae": "#f6e5cb", "#fbf8ee": "#fff", "#d4e8e9": "#cfe4e8" };
  const plain = (study, id) => study.querySelectorAll("svg.sheet").forEach(svg => {
    svg.classList.add("plain");
    svg.querySelector(".heading")?.remove();
    svg.setAttribute("viewBox", { outcrop: "40 45 560 315", rainSeal: "20 45 600 300", harbour: "26 54 588 289", uioTriangle: "40 0 560 330", wall: "30 45 590 290", corner: "60 40 520 290", buriedRiver: "24 70 594 260", "section-mambo": "50 55 545 270" }[id] || "20 40 600 310");
    svg.querySelectorAll("[fill],[stroke]").forEach(e => {
      for (const key of ["fill", "stroke"]) { const to = pens[e.getAttribute(key)]; if (to) e.setAttribute(key, to); }
      const w = parseFloat(e.getAttribute("stroke-width"));
      if (w > 2.5) e.setAttribute("stroke-width", (w * .72).toFixed(2));
    });
  });
  const NS = "http://www.w3.org/2000/svg";
  // The scale of the groups around an element, without needing a layout.
  const scaleOf = (el, svg) => {
    let k = 1;
    for (let g = el; g && g !== svg; g = g.parentElement) {
      const m = g.transform?.baseVal.consolidate()?.matrix;
      if (m) k *= Math.hypot(m.a, m.b);
      if (g !== el && g.localName === "svg" && g.viewBox.baseVal?.width) k *= Math.min(g.width.baseVal.value / g.viewBox.baseVal.width, g.height.baseVal.value / g.viewBox.baseVal.height);
    }
    return k;
  };
  const tune = (svg, key) => {
    const edit = edits[key] || {};
    edit.before?.(svg);
    if (edit.box) svg.setAttribute("viewBox", edit.box);
    const width = svg.viewBox.baseVal.width, texts = [...svg.querySelectorAll("text")];
    for (const t of texts) {
      const name = t.textContent.replace(/\s+/g, " ").trim(), move = edit.names?.[name];
      if (move === null) { t.remove(); continue; }
      const k = scaleOf(t, svg), size = parseFloat(t.getAttribute("font-size")), least = width * LEAST / k;
      if (size && size < least * .985) {
        const y = +t.getAttribute("y"), f = least / size;
        if (t.parentElement.matches("[data-section-end],[data-part],[data-marker]")) {
          const disc = t.previousElementSibling;
          if (disc?.localName === "circle") disc.setAttribute("r", disc.r.baseVal.value * Math.min(f, 1.6));
          t.setAttribute("y", y + (least - size) * .33);
        }
        t.setAttribute("font-size", least.toFixed(1));
      }
      if (Array.isArray(move)) { t.setAttribute("x", move[0]); t.setAttribute("y", move[1]); if (move[2]) t.setAttribute("text-anchor", move[2]); }
    }
    edit.after?.(svg);
  };
  // An upright photo prints narrower than the column, so its pins need more of it.
  const pins = svg => {
    const { width, height } = svg.viewBox.baseVal;
    if (height > width * 1.1) svg.querySelectorAll("text").forEach(t => {
      const x = +t.getAttribute("x"), y = +t.getAttribute("y"), size = parseFloat(t.getAttribute("font-size"));
      const disc = [...svg.querySelectorAll("circle")].find(c => Math.hypot(c.cx.baseVal.value - x, c.cy.baseVal.value - y) < size);
      if (!disc) return;
      disc.setAttribute("r", disc.r.baseVal.value * 1.65);
      t.setAttribute("font-size", size * 1.65);
      t.setAttribute("y", y + size * .22);
    });
  };
  const all = (step, id) => {
    step.querySelectorAll("figure>svg").forEach((svg, i) => tune(svg, id + ":" + i));
    step.querySelectorAll("figure :not(figure)>svg").forEach(pins);
  };
  return { tune: all, one: tune, plain };
})();
