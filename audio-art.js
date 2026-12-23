// SVG studies for the audio guide. All timings are fractions of a drawing cue.
// Photo coordinates refer to the unmodified source image. Plans are schematic.
const GuideArt = (() => {
  const jade = "#125d59", clay = "#ad4929", gold = "#ffda77", white = "#fffdf1";
  const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
  const plates = {
    corner: {
      title: "Turning the corner", description: "Plan of an L-shaped balcony. Joists projecting from one wall run parallel to the adjoining wall.",
      // [start, finish, SVG path, ink, weight]
      strokes: [
        [0, .08, "M96 78H399V228H96", jade, 7],
        [.07, .23, "M96 294H465V78", clay, 5],
        [.20, .30, "M96 283H454V78", clay, 2],
        [.30, .53, repeat(8, i => 'M'+(118+i*36)+' 185v98'), jade, 4],
        [.53, .68, repeat(4, i => 'M359 '+(94+i*36)+'h95'), jade, 4],
        [.68, .75, "M400 227H454V283H400Z", clay, 2],
        [.75, .85, "M427 255l66 -54h70", clay, 2],
        [.82, .92, "M214 162v94m-7 -10 7 10 7 -10M315 162v94m-7 -10 7 10 7 -10", clay, 3]
      ],
      labels: [[0, 320, 41, "BALCONY  /  PLAN"], [.04, 226, 130, "Interior"], [.24, 238, 327, "Handrail"], [.45, 505, 135, "Joists"], [.73, 533, 189, "Corner"]]
    },
    calle: {
      title: "From the square along Calle 7", map: "filCalle7",
      description: "Calle 7 climbs northwest from the square towards Carrera 9."
    },
    bays: {
      title: "Eaves and bays", photo: "filandia/1", size: [500, 333],
      description: "A shared roofline and the repeating verticals of the upper storey on the left of the street.",
      strokes: [
        [.06, .23, "M0 42L88 42L163 111L198 118", gold, 3],
        [.28, .5, "M98 71L98 161M119 83L119 166M131 92L131 168M143 101L143 170M153 109L153 172M165 117L165 174", white, 2.5],
        [.5, .69, "M95 166L174 177M97 171L97 257M118 175L118 254M148 180L148 240", gold, 2.5],
        [.69, .86, "M369 120L420 74L421 159L369 177ZM378 112V174M389 102V170M403 91V165", white, 2.5]
      ]
    },
    wall: {
      title: "Layers of bahareque",
      description: "Exploded wall assembly, from timber uprights to split bamboo, earthen infill and a protective finish.",
      strokes: [
        [0, .12, "M64 273V120L158 86V239ZM64 134L158 100M64 258L158 224M111 116V241", jade, 7],
        [.08, .27, repeat(13, i => 'M202 '+(120+i*12)+'l94 -34'), jade, 5],
        [.19, .29, "M213 115V260M249 103V247M285 90V234", jade, 2],
        [.29, .41, "M340 270V120L434 86V236Z", clay, 4],
        [.31, .46, repeat(15,i => 'M'+(344+i*6)+' '+(121-i*2.18)+'v144'), clay, 3],
        [.45, .55, "M478 270V120L572 86V236ZM489 266V130L572 100", jade, 3],
        [.51, .65, repeat(5, i => 'M'+(508+i*12)+' '+(141-i*4)+'l-12 17'), jade, 1.8],
        [.66, .8, "M45 95L142 60H598", clay, 4],
        [.8, .91, "M45 285H598", jade, 2]
      ],
      labels: [[0,320,37,"BAHAREQUE  /  LAYERS"], [.05,111,316,"Frame"], [.15,249,316,"Guadua"], [.32,387,316,"Earth"], [.47,525,316,"Finish"]]
    },
    cantilever: {
      title: "Where the offices project", photo: "quito/4", size: [500,384],
      description: "The central shaft supports an office block that extends well beyond it on both sides.",
      strokes: [
        [0,.19,"M155 235V208L225 202L238 211V235M225 202L225 262",gold,3],
        [.2,.42,"M155 208L57 170L286 154L304 189L238 211",gold,3],
        [.42,.59,"M124 163L155 206M202 158L225 202M287 155L302 190",white,2],
        [.6,.88,"M57 137L284 118M57 104L284 79M58 71L284 42",white,2]
      ]
    },
    funnel: {
      title: "The hollow stem", photo: "medellin/2", size: [500,753],
      description: "Follow the slender columns upwards to the collar where the lattice flares out into a canopy.",
      strokes: [
        [0,.22,"M290 610L281 460M363 622L331 428M488 630L412 426",gold,5],
        [.22,.35,"M266 440L325 401L425 403M266 456L328 418L425 420",white,4],
        [.35,.58,"M265 440L284 216L406 218L425 401L325 401L406 218",gold,4],
        [.58,.86,"M284 216L228 72L493 34M406 218L479 107M284 216L264 287L132 277",white,4]
      ]
    },
    salt: {
      title: "A cross cut out of rock", photo: "zipaquira/0", size: [500,375],
      description: "The illuminated cross at the far end of the nave sits beyond an opening in the rock.",
      strokes: [
        [0,.29,"M299 252L328 114L400 118",white,2],
        [.3,.64,"M360 119L370 119L367 150L399 152L398 161L366 159L362 222L352 221L357 158L328 156L330 147L358 149Z",gold,2.4],
        [.64,.83,"M309 259L390 267M306 264L390 272",white,2]
      ]
    },
    platform: {
      title: "The curved platform", photo: "ingapirca/0", size: [500,334],
      description: "The horizontal stone courses curve around a raised platform. Steps meet it on the left.",
      strokes: [
        [.02,.26,"M268 259Q355 242 456 247L456 208Q445 200 311 207L308 247",gold,2.7],
        [.26,.54,"M310 228Q365 220 454 225M310 237Q361 229 455 235",white,1.8],
        [.54,.78,"M281 253L308 250M283 247L308 245M285 241L308 239M291 235L309 233",gold,2]
      ]
    },
    snow: {
      title: "The cone and the snow line", photo: "cotopaxi/0", size: [500,257],
      description: "The two flanks meet at the summit above a broken fringe of snow.",
      strokes: [
        [0,.4,"M1 168L87 145L159 116L224 75L258 65L272 69L320 95L367 119L440 148L499 161",gold,2.6],
        [.4,.74,"M87 148L163 124L182 130L208 116L215 120L236 105L259 118L275 113L294 120L302 112L344 122",white,2]
      ]
    },
    caldera: {
      title: "The rim and the waterline", photo: "quilotoa/0", size: [500,375],
      description: "The distant rim rises above the far shore. The irregular waterline follows the foot of the slopes.",
      strokes: [
        [0,.28,"M0 146L34 156L61 152L87 161L149 146L204 148L241 156L283 154L312 158L377 143L399 146L429 160L500 148",white,2.5],
        [.28,.75,"M80 214Q153 181 259 186Q350 185 429 201L411 221L403 259L351 262L267 249L204 280L142 285L123 262L78 246L88 233Z",gold,2.5]
      ]
    },
    palms: {
      title: "Palms above pasture", photo: "cocora/0", size: [1600,419],
      description: "Tall isolated trunks in open pasture stand out against the continuous line of forest beyond.",
      strokes: [
        [0,.45,"M409 356L405 119M444 343L438 67M768 358L773 157M846 362L842 66M960 322L936 108M1020 266L1016 117",gold,7],
        [.45,.78,"M469 330Q628 284 766 253Q925 226 1099 169L1229 177L1355 115",white,6]
      ]
    },
    ramparts: {
      title: "Defences in tiers", photo: "cartagena/0", size: [2160,694],
      description: "The sloping outer walls rise in successive tiers towards the high fort on the right.",
      strokes: [
        [0,.26,"M188 439L240 375L552 331L978 323L1142 358",gold,9],
        [.26,.5,"M526 331L577 264L1098 267L1116 303L1235 277L1844 278L1905 366",white,8],
        [.5,.78,"M1235 277L1267 207L1499 207L1520 265L1720 265L1696 207L1544 207",gold,9]
      ]
    },
    arena: {
      title: "The arena and the terraces", photo: "bogota/0", size: [500,368],
      description: "The closed oval of the bullring contrasts with the open curves of the tower terraces above.",
      strokes: [
        [.09, .34, "M115 275 C110 220 306 212 317 259 C328 311 125 336 115 275Z", gold, 3],
        [.35, .54, "M216 96Q228 88 253 90L268 96Q288 95 306 106", white, 3],
        [.54, .7, "M216 112Q236 105 255 107L270 113Q296 110 316 124", white, 2.5],
        [.7, .86, "M216 134Q238 128 257 131L270 136Q301 135 318 146", white, 2.5]
      ]
    }
  };

  function cues(item, track) {
    return item.chapters.flatMap((chapter, ch) => (chapter.drawings || []).map(ref => {
      const { index, key, from, to } = ref;
      const plate = plates[key];
      const paragraphs = chapter.s.split("\n\n");
      const base = paragraphs.slice(0, index).reduce((n, text) => n + text.length + 2, 0);
      const length = paragraphs[index].length;
      const start = track?.cues?.[ch][index];
      const end = track?.cues?.[ch][index + 1] ?? track?.starts[ch + 1] ?? track?.duration;
      // Device speech reports character offsets. Honour exact mapped words when present.
      const offsetAt = at => base + (chapter.mentions?.find(m => m.index === index && m.at === at)?.start
        ?? Math.floor(length * at));
      return { plate, ch, index, key, offset: offsetAt(from), until: offsetAt(to),
        time: track && start + (end - start) * from, end: track && start + (end - start) * to };
    }));
  }

  const clamp = x => Math.max(0, Math.min(1, x));
  function mount(host, plate) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "ag-art" + (plate.photo ? " overlay" : plate.paired ? " sheet paired" : " sheet"));
    svg.setAttribute("viewBox", "0 0 " + (plate.size || [640,360]).join(" "));
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", plate.description);
    // SVG restarts dash patterns at each move. Sequence separate strokes
    // explicitly so each joist or post appears in turn.
    const paths = plate.strokes.flatMap(([start, end, d, color, width, transform]) => {
      const strokes = d.split(/(?=M)/);
      const duration = (end - start) / strokes.length;
      return strokes.map((part, i) => {
        const path = document.createElementNS(svg.namespaceURI, "path");
        path.setAttribute("d", part);
        if (transform) path.setAttribute("transform", transform);
        path.setAttribute("stroke", color);
        path.setAttribute("stroke-width", width);
        path.setAttribute("pathLength", 1);
        path.setAttribute("stroke-dasharray", "1 1");
        svg.append(path);
        return { path, start: start + duration * i, duration };
      });
    });
    const labels = (plate.labels || []).map(([start,x,y,text]) => {
      const label = document.createElementNS(svg.namespaceURI, "text");
      label.setAttribute("x", x);
      label.setAttribute("y", y);
      label.textContent = text;
      svg.append(label);
      return { label, start };
    });
    host.append(svg);
    return {
      draw(fraction) {
        for (const stroke of paths) {
          const value = clamp((fraction - stroke.start) / stroke.duration);
          if (stroke.value === value) continue;
          stroke.value = value;
          stroke.path.style.opacity = value ? 1 : 0;
          stroke.path.style.strokeDashoffset = 1 - value;
        }
        for (const { label, start } of labels) label.style.opacity = start ? clamp((fraction - start) * 25) : 1;
      },
      remove: () => svg.remove()
    };
  }
  // Interpolate by distance so a long street segment takes longer than a short one.
  function trace(line, fraction) {
    if (fraction >= 1) return line;
    const lengths = line.slice(1).map(([y,x], i) => Math.hypot(y - line[i][0], x - line[i][1]));
    let remaining = fraction * lengths.reduce((a,b) => a + b, 0);
    for (const [i, length] of lengths.entries()) {
      if (remaining <= length && length > 0) {
        const tip = line[i].map((v, j) => v + (line[i+1][j] - v) * remaining / length);
        return [...line.slice(0, i+1), tip];
      }
      remaining -= length;
    }
    return line;
  }
  return { plates, cues, mount, clamp, trace };
})();
