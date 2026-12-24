// Only add a visual when it explains something in a specific passage.
// Most passages use the original scene and its map location on their own.
function addGuideStudies(audio, plates) {
  function add(chapter, index, key, from = .18, to = 1) {
    const refs = chapter.drawings ||= [];
    refs.push({ key, index, from, to });
    refs.sort((a,b) => a.index - b.index || a.from - b.from);
  }

  // Reuse only over the matching photograph and the part of the
  // narration that discusses the feature. Leave time to inspect the photo.
  add(audio.places.bogota.chapters[4], 1, "arena", 0, .46);
  add(audio.visits["salmona-tour"].chapters[1], 0, "arena", 0, .57);
  add(audio.sights["filandia/1"].chapters[2], 0, "bays", .63);
  add(audio.sights["filandia/0"].chapters[2], 0, "wall", 0, .55);
  add(audio.places.quito.chapters[4], 3, "cantilever");
  add(audio.sights["quito/4"].chapters[0], 0, "cantilever", .12, .87);
  add(audio.visits["brutalist-quito"].chapters[2], 0, "cantilever", .36);

  add(audio.places.salento.chapters[4], 0, "section-salento", .09, .96);
  add(audio.visits.mambo.chapters[4], 0, "section-mambo", .09, .96);

  Object.assign(plates, architectureStudies());
  const { places, sights } = audio;
  // The available photographs show the campus and the cultural centre's
  // sign. Use sections for the spatial relationships the listener needs.
  add(sights["quito/6"].chapters[0], 0, "theatre", .13, .92);
  add(sights["quito/6"].chapters[2], 0, "theatre", 0, .66);
  add(audio.visits["brutalist-quito"].chapters[3], 0, "theatre", .12);
  add(sights["cuenca/6"].chapters[0], 0, "skybridge", .13, .93);
  add(sights["cuenca/6"].chapters[2], 0, "skybridge", 0, .55);
  add(sights["bogota/0"].chapters[2], 2, "radialSlab", 0);
  add(places.ingapirca.chapters[4], 2, "rainSeal");
  add(places.cuenca.chapters[0], 1, "barranco", .04);
  add(sights["cuenca/1"].chapters[0], 0, "barranco", .45);
  add(sights["cuenca/7"].chapters[0], 0, "barranco", .15, .82);
  add(places.cartagena.chapters[0], 3, "harbour", .02);
  plates.jimenezPlan = {
    archive: "bogota", title: "Avenida Jiménez · 1890 and today",
    description: "Slide between the San Francisco River on the 1890 plan and the curved avenue above it today."
  };
  add(places.bogota.chapters[2], 0, "jimenezPlan", 0, .66);
  add(places.bogota.chapters[2], 0, "buriedRiver", .66);
  add(sights["bogota/9"].chapters[0], 1, "jimenezPlan", 0);
  add(audio.visits["candelaria-walk"].chapters[5], 0, "jimenezPlan", 0);
  add(audio.visits["candelaria-walk"].chapters[8], 0, "jimenezPlan", 0);
  add(places.jardin.chapters[4], 0, "span", .1, .97);
  add(places.manizales.chapters[2], 1, "lightStorey", .06);
  add(places.mompox.chapters[2], 0, "shopHouse", .2);
  add(places.medellin.chapters[3], 0, "flower", .597);
  add(sights["medellin/2"].chapters[3], 0, "flower", 0, .63);
  add(places.quito.chapters[4], 2, "ciespal", .18);
  add(sights["quito/4"].chapters[2], 0, "ciespal", .15, .66);
  add(places.riosucio.chapters[1], 2, "parishes", .2);
  add(places.ingapirca.chapters[1], 0, "outcrop", .04, .56);
  add(sights["ingapirca/0"].chapters[1], 0, "outcrop", 0, .54);

  // Show both photographs only where a visible difference is the point of
  // the passage. The captions identify what to compare, in reading order.
  function compare(chapter, index, key, title, left, right, from = 0, to = 1) {
    const views = [left, right].map(([photo, label]) => ({ photo, label }));
    plates[key] = { title, views, description: [title, left[1], right[1]].join(". ") };
    add(chapter, index, key, from, to);
  }
  compare(audio.places.manizales.chapters[4], 3, "cathedrals", "The cathedral before and after the fire",
    ["audio/old-church", "Timber · before 1926"], ["manizales/4", "Concrete · today"], .1, .94);

  const comparisons = [
    ["salento/5", "River near Salento", "salento/2", "Plaza uphill"],
    ["riosucio/6", "La Candelaria · lower square", "riosucio/5", "San Sebastián · upper square"],
    ["bogota/1", "Curved courtyard", "bogota/6", "Plaza de Bolívar"],
    ["cartagena/0", "San Felipe · hillside", "rosario/3", "Bocachica · shoreline"],
    ["cuenca/0", "New cathedral", "cuenca/5", "Old cathedral"],
    ["cuenca/1", "Riverbank façades", "cuenca/7", "Lower floors of the mansion"],
    ["filandia/4", "Painted towers", "filandia/1", "Painted window frames"],
    ["medellin/3", "Between houses", "medellin/0", "Above the roofs"],
    ["quito/0", "La Compañía · gilding", "quito/5", "La Dolorosa · folded concrete"],
    ["quito/5", "Folded perimeter", "quito/4", "Projecting offices"]
  ];
  for (const [id, label, other, otherLabel] of comparisons) {
    const chapter = audio.sights[id].chapters.at(-1);
    compare(chapter, 0, "compare-" + id.replace("/", "-"), chapter.t, [id, label], [other, otherLabel]);
  }

  // Short mentions already highlight their feature on the map. Only
  // animate a line when the passage asks the listener to follow it.
  function trace(city, ch, paragraph, key, title) {
    const chapter = audio.places[city].chapters[ch];
    const i = chapter.mentions.findIndex(m => m.index === paragraph && m.key === key);
    if (i < 0) throw new Error("Missing map mention for " + key + " in " + city);
    const {index, at} = chapter.mentions[i];
    const next = chapter.mentions[i+1];
    const name = "trace-" + key;
    plates[name] = {title, map: key, description: title + " · " + audio.features[key].name};
    add(chapter, index, name, at, next?.index === index ? next.at : 1);
  }
  trace("bogota", 2, 3, "northAxis", "Growth towards Chapinero");
  trace("bogota", 5, 2, "transmi", "From the hillside to El Tunal");
  trace("salento", 0, 0, "salentoReal", "Calle Real towards the steps");
  trace("mompox", 0, 1, "albarrada", "Three squares along the river");
  trace("otavalo", 4, 1, "agosto", "The line of shops in Cotacachi");
}

// These are explanatory sections and plans, drawn in 640 × 360 coordinates.
// Start with the visible condition, then reveal what the speaker describes.
function architectureStudies() {
  const ink = "#115651", fine = "#54807a", clay = "#a54425", water = "#317586";
  const earth = "#eadcc6", timber = "#efd0ae", stone = "#c8dbd3", blue = "#d4e8e9";
  const repeat = (n, fn) => Array.from({length:n}, (_, i) => fn(i)).join("");
  const osm = ["© OpenStreetMap contributors", "https://www.openstreetmap.org/copyright"];

  // Generalised modern shore and street lines from OpenFreeMap/OpenMapTiles.
  // Show the two approaches, not a reconstruction of past shorelines.
  const island = "M268 272L270 262L286 249L279 247L275 231L283 231L303 212L309 211L311 223L321 227L317 211L325 206L334 221L344 230L371 199L354 193L352 183L343 193L341 184L355 176L366 184L370 175L366 167L324 159L296 141L284 123L277 127L273 152L246 178L249 190L241 203L247 222L241 240L245 260L259 265Z";
  const peninsula = "M338 54L308 86L322 97L330 92L356 102L333 84L347 54";
  const mainland = "M369 54L368 65L383 67L405 68L405 87L398 79L390 84L404 89L400 111L422 111L430 119L446 116L431 120L442 148L434 186L442 198L438 204L452 214L435 226L438 239L436 261L446 264L433 274L445 275L453 299L446 312L437 320L411 329L387 291L402 327L395 335L383 343";
  const south = "M242 343L246 330L259 319L265 321L275 315L277 321L269 327L276 325L276 343";
  const fort = "M278 280L275 283L281 287L282 284Z";
  const shore = peninsula + mainland + south + fort;
  const squares = "M151 94L267 126L243 216L127 184ZM399 117L504 178L443 283L338 220Z";
  const core = "M274 214L320 194L366 214V284L320 304L274 284Z";
  const floor = "M164 82L320 15L476 82L320 149ZM274 82L320 62L366 82L320 102Z";
  const ring = "M320 84C468 84 537 114 537 158S468 232 320 232S103 202 103 158S172 84 320 84Z";
  const rock = "M206 165L220 132L271 121L302 128L346 114L387 127L428 131L445 166L400 189L357 183L329 197L283 184L245 191Z";

  // An explanatory plan, not measured construction drawings. Rays share
  // a centre off the left of the page and the infill follows those rays.
  const ray = (x,i) => 180+(x+110)*(i-1.5)*.117;
  function block(i,j) {
    const x = 98+j*76, y = x+66;
    return `M${x} ${ray(x,i)+5}L${y} ${ray(y,i)+5}V${ray(y,i+1)-5}L${x} ${ray(x,i+1)-5}Z`;
  }
  return {
    theatre: {
      title: "Teatro Politécnico · Two cantilevers",
      description: "Schematic side view. The auditorium projects about 18 metres in each direction from the central supporting walls.",
      sources: [["Concrete architecture in Quito · UPC", "https://core.ac.uk/download/328832183.pdf"]],
      fills: [[0,"M35 275H605V290H35Z",earth],[0,"M288 195H350V275H288Z",stone],
        [.12,"M60 106H580V159L350 210H288L60 229Z",stone]],
      strokes: [
        [0,.08,"M35 275H605",ink,3],
        [.04,.18,"M288 275V210H350V275",ink,5],
        [.12,.42,"M288 210L60 229V106H580V159L350 210",ink,5],
        [.25,.44,"M78 207H188"+repeat(12,i=>"h27v-6"),fine,3],
        [.41,.57,"M288 249H60l10 -7M60 249l10 7",clay,3],
        [.57,.73,"M350 249H580l-10 -7M580 249l-10 7",clay,3],
        [.68,.82,"M305 217V264M334 217V264",fine,3]
      ],
      labels: [[0,320,45,"TEATRO POLITÉCNICO  /  SCHEMATIC"],[.21,232,154,"Auditorium"],
        [.43,175,269,"18 m"],[.59,464,269,"18 m"],[.66,320,321,"Supporting walls"]]
    },
    skybridge: {
      title: "Casa de la Cultura · Crossing the street",
      description: "Schematic section. A pedestrian bridge links the two buildings while traffic continues along Presidente Córdova below.",
      sources: [["DAYA · Gilberto Gatto Sobral in Cuenca", "https://dayajournal.uazuay.edu.ec/index.php/daya/es/article/download/286/386/577"]],
      fills: [[0,"M36 88H196V275H36ZM444 121H604V275H444Z",stone],
        [0,"M36 275H604V289H36Z",earth],[.28,"M196 151H444V196H196Z",timber]],
      strokes: [
        [0,.15,"M36 275V88H196V275M444 275V121H604V275M24 275H616",ink,4],
        [.1,.24,repeat(2,i=>"M36 "+(151+i*45)+"H196M444 "+(151+i*45)+"H604"),fine,2],
        [.24,.46,"M196 151H444M196 196H444",clay,5],
        [.37,.61,repeat(7,i=>"M"+(227+31*i)+" 151V196"),clay,2],
        [.53,.72,"M320 99V138",clay,2],
        [.6,.82,"M270 263V249L290 245L303 229H337L350 245L370 249V263Z"+
          "M281 264v7h14v-7M345 264v7h14v-7M290 245H350",ink,3]
      ],
      labels: [[0,320,40,"CASA DE LA CULTURA  /  SCHEMATIC"],
        [.32,320,88,"Footbridge"],[.12,320,325,"Presidente Córdova"]]
    },
    radialSlab: {
      title: "How the floor widens at Torres del Parque",
      description: "Schematic plan. The concrete ribs spread out from the core. Each tapered filler block spans a wider gap at its outer end.",
      sources: [["Urbano Ripoll · Interview on the structure", "https://www.archdaily.com/1124214/may-1968-the-torres-del-parque-rise-in-bogota-a-conversation-about-the-inner-workings-of-rogelio-salmonas-project"]],
      strokes: [
        [0,.28,repeat(4,i=>"M85 "+ray(85,i)+"L559 "+ray(559,i)),ink,6],
        [.18,.29,"M205 124V77H154",fine,2],
        [.32,.45,"M83 146V214M558 63V297",ink,5],
        [.36,.49,"M108 151V209M101 151H115M101 209H115M535 75V285M528 75H542M528 285H542",fine,2],
        [.58,.78,block(1,4),clay,3],
        [.71,.81,"M434 193L333 297H250",clay,2.5]
      ],
      fills: [
        [.39,repeat(6,j=>block(0,j)+block(2,j)),stone],
        [.51,repeat(6,j=>j===4?"":block(1,j)),stone],
        [.6,block(1,4),timber]
      ],
      labels: [[0,320,31,"RADIAL SLAB  /  PLAN"],[.21,100,83,"Ribs"],[.31,108,272,"Core side"],[.35,542,332,"Rim"],[.7,210,326,"Tapered filler block"]]
    },
    rainSeal: {
      title: "Why the clay seal needs a drain",
      description: "The principle behind the 1989 conservation proposal for Ingapirca, not a reconstruction. A clay cap blocks infiltration. A drain must lead the runoff away from the masonry.",
      sources: [["Instituto Nacional de Patrimonio Cultural · Ingapirca", "https://paqu.patrimoniocultural.gob.ec/investigacion/diagnostico-estado-conservacion-ingapirca/"]],
      fills: [
        [0,"M35 135L435 163V302H35Z",earth],
        [0,"M320 155L435 163V302H320Z",stone],
        [.22,"M35 119L435 147V163L35 135Z",timber],
        [.63,"M435 148V174H480V148Z",blue]
      ],
      strokes: [
        [0,.18,"M35 302H435V163L35 135M320 155V302M320 198H435M320 250H435M376 159V198M402 250V302",ink,3.5],
        [.12,.26,repeat(5,i=>"M"+(84+i*42)+" 61l-11 38m-4-10 4 10 9-7"),water,2.5],
        [.24,.4,"M35 119L435 147M99 130L137 190",clay,4],
        [.4,.54,"M174 116L409 133l-14-10m14 10-15 8",water,4],
        [.54,.68,"M435 147V174H480V147",ink,4],
        [.62,.81,"M411 132Q454 133 454 160H568l-13-9m13 9-13 9",water,4]
      ],
      labels: [[0,320,31,"INGAPIRCA  /  1989 PROPOSAL"],[.02,375,231,"Stone"],[.27,144,218,"Clay seal"],[.4,360,104,"Runoff"],[.64,511,207,"Drain"],[.76,319,338,"Section · schematic"]]
    },
    barranco: {
      title: "Two floors from the street, five from the river",
      description: "A section through El Barranco. The street entrance is on the fourth of five levels. The three floors below it open towards the Tomebamba.",
      fills: [
        [0,"M25 152H221V194H269V236H317V278H374L475 292H25Z",earth],
        [.24,"M205 66H421V152H205Z",stone],
        [.44,"M221 152H421V278H317V236H269V194H221Z",timber],
        [.64,"M477 293H616V305H498Z",blue]
      ],
      strokes: [
        [0,.16,"M25 152H221V194H269V236H317V278H374L475 292",fine,3],
        [.08,.32,"M205 152V66H421V152M190 66L312 38L438 66M205 109H421M205 152H421",ink,5],
        [.22,.35,"M69 139H232m-12-7 12 7-12 7",clay,4],
        [.33,.53,"M421 152V278H317M221 194H421M269 236H421",ink,5],
        [.51,.69,repeat(5,i=>"M393 "+(74+42*i)+"v27h14v-27ZM421 "+(109+42*i)+"h28v-15"),fine,2.7],
        [.55,.72,repeat(3,i=>"M"+(243+i*48)+" "+(160+42*i)+"l-22 25m12 0 22-25"),clay,2],
        [.65,.8,"M470 292H616M498 302H594M492 156H511V278H492",water,3]
      ],
      labels: [[0,320,26,"EL BARRANCO  /  SECTION"],[.08,111,113,"Calle Larga"],[.23,511,93,"2 floors"],[.57,564,224,"3 below"],[.66,540,333,"Tomebamba"]]
    },
    harbour: {
      title: "The barrier beneath Bocagrande",
      description: "The submerged barrier closed the wider northern approach to large ships. The southern approach through Bocachica passed between the forts. Modern shorelines, schematic passage.",
      sources: [osm, ["Escollera de Bocagrande", "https://www.fortificacionescartagena.com/es/historia/defensas-de-la-bahia/bahia-exterior/escollera-de-bocagrande/"]],
      fills: [[0,"M26 54H614V343H26Z",blue],[0,island + fort + peninsula + "Z" + mainland + "H614V54Z" + south + "Z",stone]],
      strokes: [
        [0,.14,island,fine,3],[0,.2,shore,fine,2.7],
        [.08,.19,"M194 92H254L285 111M178 268H213L249 282",fine,2],
        [.21,.38,"M284 123L308 86",clay,6],
        [.31,.45,repeat(5,i=>"M"+(281+i*5)+" "+(116-i*7.6)+"l12 8"),clay,2.4],
        [.45,.71,"M100 306C160 314 220 270 265 277S307 244 350 248Q410 246 404 146m-11 19 11-19 10 19",ink,5],
        [.6,.76,"M263 268h7v7h-7ZM275 281h7v7h-7Z",clay,4],
        [.65,.79,"M284 287L306 309H315",clay,2]
      ],
      labels: [[0,320,35,"MODERN SHORELINE  /  1778 DEFENCES"],[.08,116,85,"Bocagrande"],[.24,121,125,"Barrier below"],[.24,121,152,"the surface"],[.05,519,103,"Cartagena"],[.13,304,182,"Tierra"],[.13,301,205,"Bomba"],[.18,102,263,"Bocachica"],[.51,504,205,"Bay"],[.7,346,318,"Forts"]]
    },
    buriedRiver: {
      title: "From a bridge to an avenue",
      description: "The same valley in two schematic sections. A bridge crosses the open San Francisco River. Enclosing the watercourse creates a continuous surface for Avenida Jiménez.",
      fills: [
        [0,"M34 166H111L137 239H219L245 166H296V264H34ZM350 166H608V264H350V166Z",earth],
        [.1,"M128 213H228L219 239H137Z",blue],
        [.45,"M433 239V210A46 38 0 0 1 525 210V239Z","#fbf8ee"],
        [.51,"M433 216H525V239H433Z",blue]
      ],
      strokes: [
        [0,.18,"M34 166H111L137 239H219L245 166H296M129 213H227M146 224H195",water,3],
        [.1,.28,"M36 164V91H88V164M262 164V111H293V164M43 125H82",ink,4],
        [.22,.39,"M97 163V150H256V163ZM110 164V191M244 164V191",ink,5],
        [.35,.51,"M433 239V210A46 38 0 0 1 525 210V239ZM423 239V210A56 47 0 0 1 535 210V239",ink,4],
        [.48,.6,"M434 216H524M452 228H496",water,3],
        [.55,.72,"M351 164V91H403V164M577 164V111H608V164M358 125H397M350 166H608",ink,4],
        [.6,.78,"M403 154H577M417 147H563",clay,4]
      ],
      labels: [[0,320,40,"RÍO SAN FRANCISCO  /  SECTION"],[.2,178,131,"Bridge"],[.1,171,308,"Open river"],[.54,488,130,"Avenue"],[.46,483,308,"Buried channel"]]
    },
    span: {
      title: "Two ways to cross a span",
      description: "The suspended cabin pulls on a cable in tension. Masonry carries compression through an arch into its abutments. The arrows show the opposing forces within each span.",
      fills: [[0,"M38 104H69V246H38ZM265 104H296V246H265Z",stone],[.42,"M350 241V204A125 125 0 0 1 600 204V241H568V204A93 93 0 0 0 382 204V241Z",earth]],
      strokes: [
        [0,.13,"M38 246H69V104H38ZM265 246H296V104H265Z",ink,4],
        [.08,.25,"M55 104Q113 146 168 160Q225 146 281 104M168 160V184M143 184H193V222H143ZM144 206H192M168 184V205",ink,4],
        [.22,.36,"M149 138L86 106m7 13-7-13 15-1M187 138L250 106m-7 13 7-13-15-1",clay,4],
        [.34,.54,"M350 241V204A125 125 0 0 1 600 204V241H568V204A93 93 0 0 0 382 204V241ZM350 204H382M568 204H600",ink,4],
        [.49,.65,repeat(12,i=>{
          const a=(i+.5)*Math.PI/12;
          const point=r=>[475+Math.round(r*Math.cos(a)),204-Math.round(r*Math.sin(a))].join(" ");
          return "M"+point(93)+"L"+point(125);
        }),fine,2],
        [.63,.78,"M392 134Q421 99 462 96m-10 10 10-10-14-6M558 134Q529 99 488 96m10 10-10-10 14-6",clay,4]
      ],
      labels: [[0,320,38,"JARDÍN  /  FORCES"],[.04,166,82,"Cable"],[.22,167,301,"Tension"],[.48,475,206,"Arch"],[.63,475,301,"Compression"]]
    },
    lightStorey: {
      title: "Moving the heavy walls downstairs",
      description: "Compare two upper storeys over the same earthen base. The second uses a timber frame with a light bamboo lattice and earth coating.",
      fills: [
        [0,"M61 176H122V266H61ZM204 176H265V266H204ZM374 176H435V266H374ZM517 176H578V266H517Z",earth],
        [.1,"M61 83H122V174H61ZM204 83H265V174H204Z",earth],
        [.43,"M386 83H566V174H386Z",timber]
      ],
      strokes: [
        [0,.16,repeat(2,i=>"M"+(48+313*i)+" 267h230m-217 0v-91h61v91m82 0v-91h61v91m-213-91h222"),ink,4],
        [.09,.29,"M61 175V83H122V175M204 175V83H265V175M46 81H280L163 49L46 81",ink,4],
        [.21,.38,repeat(6,i=>"M61 "+(95+i*13)+"h61m82 0h61"),fine,2],
        [.32,.45,"M359 81H593L476 49L359 81",ink,4],
        [.41,.58,"M386 171V85H566V171ZM449 85V171M503 85V171M386 171L449 85M503 85L566 171",clay,5],
        [.54,.7,repeat(6,i=>"M391 "+(96+12*i)+"h53m64 0h53"),clay,2],
        [.62,.76,repeat(5,i=>"M61 "+(187+i*17)+"h61m82 0h61m109 0h61m82 0h61"),fine,2]
      ],
      labels: [[0,320,32,"MANIZALES  /  WALLS"],[.08,163,311,"Earth above"],[.42,476,311,"Bahareque above"]]
    },
    shopHouse: {
      title: "Behind one shopfront",
      description: "A possible Mompox shop house in plan. A single opening leads from the street into the shop, then an open courtyard separates it from sleeping quarters.",
      fills: [[0,"M40 60H100V291H40Z",stone],[.12,"M112 98H268V252H112Z",earth],
        [.34,"M274 98H416V252H274Z","#dee7cf"],[.53,"M422 98H596V252H422Z",timber]],
      strokes: [
        [0,.15,"M100 60V291M111 64V137M111 208V291M111 98H595V252H111",ink,7],
        [.12,.26,"M268 98V148M268 193V252M122 110H255V127H122ZM122 224H255V241H122Z",ink,4],
        [.23,.39,"M111 137H181M111 207A70 70 0 0 0 181 137",fine,2],
        [.33,.5,"M275 105L409 245M275 245L409 105",fine,2],
        [.45,.6,"M420 98V148M420 193V252M421 148H466M421 193A45 45 0 0 1 466 148",ink,4],
        [.57,.69,"M498 119H578V229H498ZM512 130H564V151H512ZM498 161H578",fine,3],
        [.61,.79,"M64 174H455m-14-7 14 7-14 7",clay,4]
      ],
      labels: [[0,320,39,"MOMPOX  /  PLAN"],[.03,67,328,"Street"],[.16,187,301,"Shop"],[.36,342,301,"Patio"],[.54,511,301,"Bedroom"]]
    },
    flower: {
      title: "A roof with an open centre",
      description: "Six roof cells surround an open seventh cell. Steel posts carry the canopy. Timber screens filter the air and rain falls through the centre to the planting bed.",
      sources: [["Agenda Arquitectura · Orquideorama","https://agendarquitectura.com/eng/orquideorama-2/"]],
      fills: [[0,"M132 135H180L204 177L180 219H132L108 177Z",stone],
        [.35,"M360 104H450L466 236H438L419 126H360ZM604 104H514L498 236H526L545 126H604Z",timber],
        [.48,"M441 268H523L515 284H449Z",stone]],
      strokes: [
        [0,.24,repeat(6,i=>{
          const a=Math.PI*i/3+Math.PI/6;
          return "M"+Math.round(132+83*Math.cos(a))+" "+Math.round(135+83*Math.sin(a))+"h48l24 42-24 42h-48l-24-42z";
        }),ink,3],
        [.17,.33,"M132 135H180L204 177L180 219H132L108 177Z",clay,5],
        [.29,.42,"M349 285H614M438 284V236M526 284V236M438 236H466M498 236H526M445 236V284M519 236V284",ink,5],
        [.38,.55,"M360 104H450L466 236H438L419 126H360ZM604 104H514L498 236H526L545 126H604Z",ink,4],
        [.5,.68,repeat(6,i=>"M"+(425+i*3)+" "+(138+16*i)+"h28M"+(539-i*3)+" "+(138+16*i)+"h-28"),clay,2],
        [.59,.77,"M476 80V254m-7-11 7 11 7-11M491 64V254m-7-11 7 11 7-11",water,3],
        [.66,.78,"M441 268H523L515 284H449ZM450 266l-6-10m8 10 5-12m53 12 6-14",fine,3]
      ],
      labels: [[0,320,35,"ORQUIDEORAMA"],[.18,156,336,"Open centre"],[.59,485,336,"Rain to garden"]]
    },
    ciespal: {
      title: "What holds up the projecting floors?",
      description: "Exploded view of the tower. The central concrete core carries radiating beams. A typical floor extends beyond the core on all sides. The auditorium below has its own structure.",
      sources: [["CIESPAL · structural study","https://unacem.com.ec/obras-emblematicas/wp-content/uploads/2022/03/DG-CIESPAL-web.pdf"]],
      fills: [[0,core,stone],[.1,"M274 214L320 234V304L274 284Z","#a1c0b9"],
        [.22,"M274 214H164L274 237ZM366 214H476L366 237ZM297 224L242 248L297 246ZM343 224L398 248L343 246Z","#d99979"],
        [.43,"M164 82L320 149L476 82V93L320 160L164 93Z",earth],[.46,floor,timber]],
      strokes: [
        [0,.17,core+"M274 214L320 234L366 214M320 234V304",ink,4],
        [.14,.27,"M274 214V82M366 214V82M320 194V160",fine,1.8],
        [.21,.42,"M274 214H164L274 237ZM366 214H476L366 237ZM320 234V262L326 264V231M320 194V160",clay,4],
        [.34,.5,"M297 204L242 180L283 210ZM343 204L398 180L357 210ZM297 224L242 248L297 246ZM343 224L398 248L343 246Z",clay,4],
        [.45,.65,floor+"M164 82V93L320 160L476 93V82M320 149V160",ink,3.8],
        [.54,.7,"M243 48L296 72M343 92L399 115M243 115L297 92M343 72L399 48",fine,2],
        [.64,.79,"M411 77L468 52H538M407 219L472 242H551M290 269L206 279H142",fine,2]
      ],
      labels: [[0,98,267,"Core"],[.35,534,272,"Beams"],[.5,527,81,"Floor"],[0,320,338,"CIESPAL  /  EXPLODED VIEW"]]
    },
    parishes: {
      title: "Two parishes, one municipality",
      description: "The two green squares and their churches, marked in red, remained distinct after the 1846 union. The streets shown are modern. The exact line of the former fence is uncertain.",
      sources: [osm],
      fills: [[0,squares,stone],[.12,"M139 92L174 102L166 128L131 118ZM468 254L493 270L479 293L454 277Z",clay]],
      strokes: [
        [0,.22,"M30 62L60 70L267 126L285 60M30 176L60 70M35 160L243 216L255 174L267 126M151 94L123 282M255 174L338 220L443 283M30 255L125 283M435 60L302 283M309 60L607 240M566 80L443 283M532 60L610 106M607 240L582 283",fine,2],
        [.12,.32,squares,ink,4],
        [.18,.36,"M161 117L181 132M447 228L469 256",clay,2],
        [.42,.59,"M114 310V328H296M344 328H526V310",clay,3],
        [.57,.68,"M295 328H345",clay,4]
      ],
      labels: [[0,320,35,"1819  /  TWO PARISHES"],[.1,198,150,"San"],[.1,194,174,"Sebastián"],[.19,425,191,"La"],[.19,421,217,"Candelaria"],[.46,321,311,"1846 · One municipality"]]
    },
    outcrop: {
      title: "Building around the outcrop",
      description: "The elliptical platform wraps a natural outcrop. The exposed centre is a schematic cutaway to explain the relationship between rock and masonry. Its shape is illustrative.",
      sources: [["Instituto Nacional de Patrimonio Cultural · Ingapirca","https://site.inpc.gob.ec/pdfs/Publicaciones/catalogovigias.pdf#page=11"]],
      fills: [[0,rock,earth],[.22,ring+rock,stone],
        [.42,"M103 158C103 203 172 232 320 232S537 202 537 158V215C537 259 468 289 320 289S103 259 103 215Z","#b1cec5"]],
      strokes: [
        [0,.17,rock,clay,4],
        [.09,.24,"M220 132L263 151L302 128M263 151L245 191M283 184L300 155L346 114M300 155L357 183L387 127M357 183L400 153L445 166",clay,2],
        [.2,.41,ring,ink,4],
        [.4,.56,"M103 158V215C103 259 172 289 320 289S537 259 537 215V158",ink,4],
        [.48,.67,repeat(2,i=>"M103 "+(177+19*i)+"c0 44 69 74 217 74s217-30 217-74"),ink,2.4],
        [.55,.74,repeat(3,i=>repeat(9,j=>{
          const a=Math.PI*(j+(.7-.4*(i%2)))/9;
          // Follow the same cubic as the front face of the stone courses.
          const t = 1 - Math.abs(1 - 2*a/Math.PI);
          const x = 320 + Math.sign(a-Math.PI/2)*(217 - 207*t*t - 10*t*t*t);
          const y = 158 + 132*t - 42*t*t - 16*t*t*t + 19*i;
          return "M"+x.toFixed(1)+" "+y.toFixed(1)+"v17";
        })),fine,2],
        [.64,.8,"M285 153L204 74H104M435 249L492 306H565",ink,2]
      ],
      labels: [[0,320,35,"INGAPIRCA  /  CUTAWAY"],[.03,150,65,"Bedrock"],[.54,511,334,"Andesite"]]
    }
  };
}
