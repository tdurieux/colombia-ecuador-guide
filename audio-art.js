// SVG studies for the audio guide. All timings are fractions of a drawing cue.
// Photo coordinates refer to the unmodified source image. Plans are schematic.
const GuideArt = (() => {
  const jade = "#125d59", clay = "#ad4929", gold = "#ffda77", white = "#fffdf1";
  const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
  const plates = {
    bgaDeck: {
      title: "A hollow box beneath the road",
      description: "Cross-section of the Bucaramanga viaduct. The stays meet a thirty-metre deck at its centre. A closed concrete box below resists twisting from a truck on one side.",
      strokes: [
        [0,.10,"M48 174H592V182H48ZM48 174v-23h10v23M592 174v-23h-10v23",jade,4],
        [.10,.20,"M48 110V85M592 110V85M48 97H261M379 97H592M58 91l-10 6 10 6M582 91l10 6-10 6",jade,2],
        [.22,.32,"M221 182L248 232H392L419 182M226 182L251 226H389L414 182",jade,3],
        [.33,.45,"M312 121V161H304V174H336V161H328V121M320 121V161",clay,3],
        [.44,.73,"M221 182L248 232H392L419 182H221",clay,5],
        [.73,.82,"M487 165V115H552V165ZM494 165v7h10v-7M535 165v7h10v-7M496 124h47v31h-47Z",jade,4],
        [.81,.90,"M519 196V251m-8-12 8 12 8-12M162 259Q132 234 154 202m-15 5 15-5 3 15",clay,4]
      ],
      labels: [[0,320,43,"BRIDGE SECTION"],[.09,320,105,"30 m"],[.46,320,280,"Closed box"],[.82,519,290,"Load"]]
    },
    ltArcade: {
      title: "One pier for two arcades",
      description: "Left of the carriage in the Miraflores courtyard, two arches coming from perpendicular directions spring from the same stone pier.",
      photo: "latacunga", index: 1, size: [1280,720],
      strokes: [
        [.12,.26,"M532 377L533 268L581 269L582 377M555 268V377",gold,6],
        [.26,.47,"M424 256C425 201 548 202 553 260",white,7],
        [.48,.65,"M554 260C558 211 625 195 641 236",gold,7],
        [.66,.78,"M531 260L554 261L584 262",gold,6]
      ]
    },
    uioTriangle: {
      title: "A distance from two angles",
      description: "Surveyors at opposite ends of a measured baseline sight the same summit. The two directions meet at a third point, forming a triangle with a known scale.",
      strokes: [
        [0,.16,"M83 263H557M83 249V278M557 249V278",jade,5],
        [.16,.23,repeat(11,i => "M"+(122.5+i*39.5)+" 258v10"),jade,2],
        [.22,.34,"M323 110L364 70L379 82L414 53L461 110M346 108L364 93L382 107",jade,3],
        [.34,.50,"M83 263L414 53",clay,4],
        [.50,.64,"M557 263L414 53",clay,4],
        [.63,.78,"M163 263A80 80 0 0 0 150.6 220.1M477 263A80 80 0 0 1 512 196.9",jade,4],
        [.79,.91,"M405 53a9 9 0 1 0 18 0a9 9 0 1 0-18 0",clay,4]
      ],
      labels: [[.04,83,310,"A"],[.13,557,310,"B"],[.19,320,311,"Measured base"],[.28,414,32,"Summit"],[.68,296,235,"Two angles"]]
    },
    millHead: {
      title: "How the hillside powers the mill",
      description: "Section from an uphill tank down a pipe to a water wheel. The bracket measures the vertical drop, or head.",
      strokes: [
        [0,.14,"M41 62V125H202V62M20 130H209L380 288H616",jade,5],
        [.10,.20,"M44 86H199M60 99H143M95 110H183",clay,3],
        [.19,.33,"M202 103H230L389 236H417L434 241M202 114H226L386 248H417L434 243",jade,4],
        [.33,.47,"M534 209a41 41 0 1 1-82 0a41 41 0 1 1 82 0M493 202a7 7 0 1 1 0 14a7 7 0 1 1 0-14M476 287l17-66 17 66",jade,4],
        [.37,.55,repeat(8,i => { const a=i*Math.PI/4, x=Math.round(493+34*Math.cos(a)), y=Math.round(209+34*Math.sin(a)); return "M493 209L"+x+" "+y; }),jade,3],
        [.50,.60,"M434 242H468m-11 -6 11 6 -11 6",clay,5],
        [.60,.81,"M206 86H590M534 242H590M580 86V242M573 96l7-10 7 10M573 232l7 10 7-10",clay,3]
      ],
      labels: [[0,123,72,"Tank"],[.25,345,164,"Pipe"],[.42,493,324,"Wheel"],[.62,511,128,"Head"]]
    },
    twoWaters: {
      title: "Two views from Dos Aguas",
      description: "Spatial sequence. The beach deck looks seaward, the garden faces inward and the terrace looks out across the lagoon.",
      strokes: [
        [0,.16,"M20 212H111M31 223H84M529 212H620M551 223H606M70 212L128 184H512L570 212",jade,3],
        [.14,.27,"M66 180H222M418 180H574M105 182V211M535 182V211",jade,6],
        [.27,.46,"M230 182q9-36 32-16q15-24 33 0M315 182V124M315 164L340 144M315 156L293 138M296 150q-44-13-15-44q8-30 35-20q28-16 36 18q37 28-9 47M340 182q18-36 38-15q16-10 31 15",jade,3],
        [.44,.61,"M150 177V114H221V177M419 177V114H490V177M101 117L180 70L252 117ZM388 117L460 70L539 117Z",jade,5],
        [.61,.79,"M145 149H35l16-9m-16 9 16 9M495 149H605l-16-9m16 9-16 9",clay,4]
      ],
      labels: [[0,320,40,"DOS AGUAS  /  SEQUENCE"],[.08,81,258,"Beach"],[.08,554,258,"Lagoon"],[.2,164,309,"Deck"],[.3,320,309,"Garden"],[.2,476,309,"Terrace"]]
    },
    danceRoof: {
      title: "Why the thatch rises above 45°",
      description: "Roof pitch study. From the same eave, the thatch rises faster than the 45° reference. The frame sits on a level slab.",
      strokes: [
        [0,.15,"M55 278H587V294H55ZM32 301H608",jade,5],
        [.11,.24,repeat(12,i=>"M"+(79+i*43)+" 281l-9 10"),jade,2],
        [.19,.34,"M185 276V155H383V276M197 276V155M371 276V155M371 209L318 156",jade,4],
        [.34,.52,"M113 221L259 75M113 221H269M172 221A59 59 0 0 0 155 179",clay,3],
        [.51,.69,"M113 221L284 18L455 221M129 221L284 37L439 221",jade,5],
        [.70,.87,"M373 68L482 197m-18-6 18 6 1-19",clay,4]
      ],
      labels: [[0,320,337,"Level slab"],[.25,297,128,"Timber"],[.46,239,210,"45°"],[.72,511,122,"Rain"]]
    },
    caliSection: {
      title: "The river boulevard in section",
      description: "A promenade spans the road tunnel beside the lower riverbank. The same strip of ground carries pedestrians above traffic.",
      strokes: [
        [0,.15,"M24 243H147L208 134H612M33 254H121M68 265H142",jade,4],
        [.13,.29,"M211 130H611V143H211ZM240 144V278H582V144M254 144V264H568V144",jade,5],
        [.26,.37,repeat(14,i=>"M"+(259+i*22)+" 274l8-6"),jade,2],
        [.36,.52,"M241 118H584M285 114V85M269 95C229 92 254 38 283 42C319 29 344 94 300 95ZM513 116V99H561V116",jade,3],
        [.5,.65,"M409 69V119m-8-12 8 12 8-12M412 312V269m-8 12 8-12 8 12",clay,3],
        [.58,.78,repeat(2,i=>"M"+(284+157*i)+" 248v-18l20-4 14-22h43l13 22 17 6v16zm23 7a7 7 0 1 0 0-14a7 7 0 1 0 0 14m61 0a7 7 0 1 0 0-14a7 7 0 1 0 0 14"),clay,3]
      ],
      labels: [[0,85,216,"River"],[.15,410,55,"Promenade"],[.45,412,340,"Road tunnel"]]
    },
    guajiraShade: {
      title: "How the shade moves",
      description: "The same shelter at two sun angles. Low light throws the shade beyond the posts. Higher light brings it under the roof.",
      strokes: [
        [0,.24,repeat(2,i=>"M"+(23+i*318)+" 253h278m-122 0V133h98v120m-111-120h124l-62-23z"),jade,5],
        [.22,.42,"M166 133L54 253M290 133L178 253",clay,2.5],
        [.39,.53,"M54 253H178",clay,7],
        [.44,.59,repeat(11,i=>"M"+(59+i*11)+" 261l-8 10"),clay,3],
        [.58,.72,"M484 133L466 253M608 133L590 253",clay,2.5],
        [.7,.82,"M466 253H590",clay,7],
        [.74,.89,repeat(11,i=>"M"+(471+i*11)+" 261l-8 10"),clay,3]
      ],
      labels: [[0,320,46,"ENRAMADA  /  SHADE"],[.22,160,319,"Low sun"],[.58,480,319,"High sun"]]
    },
    "section-salento": {
      title: "Where the street meets the floor",
      description: "Schematic section. The street climbs steadily. Each level floor meets the pavement at the uphill door, leaving a taller plinth downhill.",
      strokes: [
        [0,.16,"M44 277L596 139",jade,4],
        [.16,.34,"M80 268V134H240V94H400V54H560V148",jade,4],
        [.34,.54,"M189 228V158H232V228M349 188V118H392V188M509 148V78H552V148",jade,3],
        [.5,.69,"M80 228H240V188H400V148H560",clay,6],
        [.64,.83,repeat(3,i => repeat(8,j => "M"+(90+i*160+j*16)+" "+(232-i*40)+"v"+(32-4*j))),clay,2]
      ],
      labels: [[0,260,50,"CALLE REAL  /  SECTION"],[.05,149,323,"Rising street"],[.5,474,323,"Level floors"]]
    },
    "section-mambo": {
      title: "How light reaches the lower galleries",
      description: "Light well principle. A broad opening overhead gives the upper gallery more sky. The slab shades the lower gallery, where light only reaches a short distance.",
      strokes: [
        [0,.21,"M432 85H70V253H577V85M70 169H432",jade,5],
        [.2,.37,"M81 95H431M81 179H431M70 85V253",jade,2],
        [.35,.58,"M487 73L346 156m15-13-15 13 19 1M523 73L403 157m9-14-9 14 17-4",clay,4],
        [.56,.77,"M564 73L386 242m5-15-5 15 16-5",clay,2],
        [.65,.8,"M555 102V234m-8-12 8 12 8-12",clay,3]
      ],
      labels: [[0,320,40,"DAYLIGHT  /  PRINCIPLE"],[.15,190,139,"Upper gallery"],[.25,190,223,"Basement"],[.45,502,306,"Light well"]]
    },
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
        [.82, .92, "M208 162v94m-7 -10 7 10 7 -10M341 148h94m-10 -7 10 7 -10 7", clay, 3]
      ],
      labels: [[0, 320, 41, "BALCONY  /  PLAN"], [.04, 226, 130, "Interior"], [.24, 238, 327, "Handrail"], [.45, 505, 135, "Joists"], [.73, 533, 189, "Corner"]]
    },
    calle: {
      title: "From the square along Calle 7", map: "filCalle7",
      description: "Calle 7 climbs northwest from the square towards Carrera 9."
    },
    bays: {
      title: "One roofline, different openings", autoTrace:true, photo: "filandia/1", size: [960, 640],
      description: "Gold follows the shared eaves and floor line. Compare the narrow green openings on the left with the broad red doorways next door.",
      strokes: [
        [0,.18,"M304 243L560 79L698 1",gold,5],
        [.18,.33,"M302 371L561 298L909 195",gold,5],
        [.32,.55,"M348 301V230L373 215V291M392 282V205L418 190V270M444 259V173L475 154V245M509 231V131L548 110V218",white,4],
        [.55,.74,"M392 539V390L422 382V544M446 550V377L483 368V556M505 561V363L552 354V574",white,4],
        [.74,.95,"M566 574V358L666 335V584M692 587V324L789 305V600",white,4]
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
        [0,.24,"M155 235V208L225 202L238 211V235M225 202L225 262",gold,3],
        [.24,.49,"M155 208L57 170L286 154L304 189L238 211",gold,3],
        [.49,.76,"M57 137L284 118M57 104L284 79M58 71L284 42",white,2]
      ]
    },
    arena: {
      title: "The arena and the terraces", autoTrace:true, photo: "bogota/0", size: [960,706],
      description: "The closed oval of the bullring contrasts with the open curves of the tower terraces above.",
      strokes: [
        [.09, .34, "M221 528 C211 422 588 407 609 497 C630 597 240 645 221 528Z", gold, 6],
        [.35, .54, "M415 184Q438 169 486 173L515 184Q553 182 588 204", white, 6],
        [.54, .7, "M415 215Q453 202 490 205L518 217Q568 211 607 238", white, 5],
        [.7, .86, "M415 257Q457 246 493 252L518 261Q578 259 611 280", white, 5]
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
  function compare(host, plate) {
    const root = document.createElement("span");
    root.className = "ag-art ag-duo";
    root.setAttribute("role", "img");
    root.setAttribute("aria-label", plate.description);
    for (const view of plate.views) {
      const panel = document.createElement("span");
      const frame = document.createElement("span");
      const caption = document.createElement("span");
      caption.textContent = view.label;
      const photo = new Image();
      photo.alt = "";
      photo.onerror = () => { frame.textContent = "Photo unavailable"; };
      photo.src = GUIDE_PHOTOS[view.photo][0][0];
      frame.append(photo);
      panel.append(frame, caption);
      root.append(panel);
    }
    host.append(root);
    return { remove: () => root.remove() };
  }

  function mount(host, plate) {
    if (plate.views) return compare(host, plate);
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "ag-art" + (plate.photo ? " overlay" : " sheet"));
    svg.setAttribute("viewBox", "0 0 " + (plate.size || [640,360]).join(" "));
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", plate.description);
    // Closed washes sit behind the linework. Keep compound paths intact so
    // openings (a patio, a core, an island) can be cut out with evenodd.
    const washes = (plate.fills || []).map(([start, d, color]) => {
      const path = document.createElementNS(svg.namespaceURI, "path");
      path.setAttribute("d", d);
      path.setAttribute("fill", color);
      path.setAttribute("fill-rule", "evenodd");
      svg.append(path);
      return { path, start };
    });
    // SVG restarts dash patterns at each move. Sequence separate strokes
    // explicitly so each joist or post appears in turn.
    const paths = plate.strokes.flatMap(([start, end, d, color, width]) => {
      const strokes = d.split(/(?=M)/);
      const duration = (end - start) / strokes.length;
      return strokes.map((part, i) => {
        const path = document.createElementNS(svg.namespaceURI, "path");
        path.setAttribute("d", part);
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
      if (text === text.toUpperCase() && /[A-Z]/.test(text)) label.setAttribute("class", "heading");
      label.setAttribute("x", x);
      label.setAttribute("y", y);
      label.textContent = text;
      svg.append(label);
      return { label, start };
    });
    host.append(svg);
    return {
      draw(fraction) {
        for (const { path, start } of washes) path.style.opacity = start ? clamp((fraction - start) * 10) : 1;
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
