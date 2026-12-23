// Field sketches for the pencil links. Each motif occupies 260 × 180 units.
// The three pens draw the profile, construction lines, then the feature to compare.
// These are diagrams of principles, never surveyed elevations or route geometry.
function addGuideStudies(audio, plates) {
  const repeat = (n, fn) => Array.from({length:n}, (_, i) => fn(i)).join("");
  const row = (n,x,y,dx,d) => repeat(n,i => "M"+(x+i*dx)+" "+y+d);
  const hatch = (x,y,n) => row(n,x,y,8,"l-7 9");
  const water = "M8 130h60m12 0h46m17 0h88M35 139h62m22 0h75m12 0h44M68 148h57m23 0h26";
  const ridge = "M3 149l26 -32 23 -10 24 -35 15 7 31 -41 18 21 9 -3 34 44 14 -6 32 40 28 15";
  const waves = "M8 144q14 -10 28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0";
  const palm = (x,y,h) => "M"+x+" "+y+"q8 -"+h/2+" 0 -"+h+"m-29 12q14 -24 29 -12q15 -14 30 10m-48 -21q14 -1 18 11q6 -13 21 -10m-36 32q0 -18 15 -22q17 4 15 21";
  const tree = (x,y) => "M"+x+" "+y+"v-48m-10 10q-24 -6 -11 -28q0 -24 21 -21q20 -4 20 18q17 24 -11 31";
  const square = "M18 20H242V160H18ZM56 46H204V134H56Z";
  const stairs = "M10 158h28v-15h22v-15h22v-15h22V98h22V83h22V68h22V53h22V38h22V23h36";
  const arches = row(5,20,145,44,"v-50a22 22 0 0 1 44 0v50");
  const loom = row(10,31,34,22,"v112");
  const sketches = {
    mix: ["M22 146H238M52 136Q31 114 55 95Q66 72 92 92Q122 80 123 119L108 136ZM145 136l19 -25 28 7 11 18Z","M65 98l23 5 15 18M155 92l16 -28 19 23ZM199 94l22 -15 5 22Z","M73 65Q130 3 197 54m-16 0 16 0 -7 -16"],
    threads: [row(9,30,30,25,"v120"),"M9 33H251M9 147H251","M10 80H250m-18 -10 18 10 -18 10M10 104H250"],
    square: [square, row(5,36,20,47,"v26m0 88v26")+"M18 79h38m148 0h38M18 108h38m148 0h38", "M4 13L256 167M238 166l18 1 -8 -15"],
    grid: [row(3,16,14,82,"h64v66h-64z")+row(3,16,100,82,"h64v66h-64z"), "M4 90H254M89 4V176M171 4V176", "M5 33C83 45 93 164 152 134S216 56 255 74"],
    court: [square,"M43 36H217V144H43ZM83 46v88m94 0V46M83 66h94m0 48H83",row(6,89,61,16,"h3m-3 58h3")+"M130 178V92m-9 10 9 -10 9 10"],
    ring: ["M214 90a84 71 0 1 0 -84 71M189 90a59 47 0 1 0 -59 47","M202 90a72 59 0 1 0 -72 59M46 90h25M130 19v24M70 40l19 17M190 40l-19 17","M130 90Q229 90 227 131L226 170M130 90v79"],
    gallery: [arches+"M8 145h244M16 62h228L211 34H46Z",row(10,45,36,18,"l-12 24")+row(6,20,115,44,"h8v30"),"M8 155H248m-12 -7 12 7 -12 7"],
    street: ["M10 146V61H250V146M10 61l18 -25h203l19 25M8 146h244",row(5,25,72,45,"h27v27h-27zm13 0v27m-13 47v-36h27v36"),"M6 105H254M15 83h230"+row(23,20,84,10,"v20")],
    band: ["M16 152V37H244V152ZM4 37H256M90 152V57H155V152",row(2,34,58,150,"h40v40h-40zm20 0v40")+"M122 58v90","M16 110H88m69 0h87"+row(3,20,130,22,"l10 -12 10 12 -10 12z")+row(4,156,130,22,"l10 -12 10 12 -10 12z")],
    slope: ["M6 155L252 85M18 151V65H91V44H164V23H238V88",row(3,34,79,20,"v28h13v-28z")+"M107 126V62h30v64M182 103V38h31v65","M18 151h73v-22h73v-22h74V90"],
    chapel: ["M7 155H253M33 155V75L111 36L187 75V155M187 75V46L209 17L231 46V155","M33 85H187M187 49H231M197 75V65a12 12 0 0 1 24 0v10ZM111 36V15m-9 7h18","M88 155V115a23 23 0 0 1 46 0v40M125 65a14 14 0 1 1 -28 0a14 14 0 1 1 28 0"],
    towers: ["M8 156H252M22 155V56L45 18L68 56V155M192 155V56L215 18L238 56V155M68 93L130 50L192 93",row(2,22,57,170,"h46m-46 36h46m-33 -10v-9a10 10 0 0 1 20 0v9Z")+"M68 105h124","M109 155V134a21 21 0 0 1 42 0v21M142 84a12 12 0 1 1 -24 0a12 12 0 1 1 24 0"],
    nave: ["M16 156H244M29 156V97L77 74V66Q77 39 130 16Q183 39 183 66V74L231 97V156","M77 156V78Q77 52 130 29Q183 52 183 78V156M29 136Q29 107 77 103M231 136Q231 107 183 103","M76 157V78M184 157V78M112 157H148M130 56v78m-8 -10 8 10 8 -10"],
    pier: ["M13 154H247M48 154V126H212V154M84 126V100H176V126M110 100V53H150V100",hatch(50,155,21)+"M99 52h62m-53 -9h44","M130 90V17m-11 13 11 -13 11 13"],
    brick: [row(6,25,25,40,"v26m0 26v26m0 26v26")+"M25 25H235V155H25Z",repeat(4,i=>"M25 "+(51+26*i)+"h210")+row(5,45,51,40,"v26m0 26v26"),"M45 77h40v26H45zM65 103h40v26H65z"],
    frame: ["M8 157H252M55 157L96 23H164L205 157M36 21H224", "M82 65h96M69 109h122"+hatch(55,158,20),"M96 23L178 65H82L191 109H69L205 157M164 23L82 65M178 65L69 109M191 109L55 157"],
    core: ["M6 156H254M107 155V96H153V155M21 96V27H239V96Z",row(15,32,28,14,"v67")+"M21 50h218M21 73h218"+hatch(97,157,10),"M21 102H106V155M239 102H154V155"],
    tower: ["M6 156H254M39 156V66H87V29H155V57H215V156",repeat(6,i=>"M39 "+(76+13*i)+"h176")+"M87 42h68M87 55h68", "M69 156V72H135V38M133 156V106H194V66"],
    block: ["M8 156H252M24 156V82H87V48H159V27H223V156","M24 119H223M87 81H223M87 48v108M159 48v108"+row(6,38,92,29,"v15m0 21v15"),"M6 147H54V113H116V75H190V37"],
    roof: ["M9 156H251M35 156V89L130 31L225 89V156M10 94L130 19L250 94","M35 89H225M80 89l50 -58 50 58M130 31v58"+hatch(36,157,24),"M10 94l25 -15M225 79l25 15M18 103v30m-7 -10 7 10 7 -10"],
    shed: ["M11 153H249M20 153V72L90 27V72L160 27V72L230 27V153",row(3,20,92,70,"h70m-70 0v60m12 -49h46v31h-46z"),row(3,90,27,70,"v45m-8 -18l-30 30m1 -12 -1 12 12 -1")],
    room: ["M16 146H244M30 146V36H230V146M14 35H245",row(3,49,60,55,"h42v40h-42z")+hatch(35,147,24),"M52 133H205m-12 -7 12 7 -12 7M119 126V114h23v12"],
    display: ["M16 151H244M40 151V115H220V151M58 115V29H202V115Z", "M68 59l21 -21M69 79l40 -40M175 105l17 -17","M110 53H150Q135 68 152 79Q168 92 141 105H119Q92 92 108 79Q125 68 110 53Z"],
    cross: ["M9 155V84Q9 21 130 21T251 84V155M9 155H251", "M25 155V84Q25 37 130 37T235 84V155"+hatch(14,156,30),"M121 135V86H93V70H121V49H139V70H167V86H139V135Z"],
    mine: ["M8 24H252M10 155H250M28 155V89a39 39 0 0 1 78 0v66M154 155V89a39 39 0 0 1 78 0v66",hatch(16,25,30)+hatch(115,63,5)+hatch(115,90,5)+hatch(115,117,5),"M130 20V150m-8 -13 8 13 8 -13"],
    gate: ["M8 150H252M18 150V70H95V40H165V70H242V150M95 40L130 16L165 40",row(3,31,87,20,"v25m127 0v-25")+"M142 60a12 12 0 1 1 -24 0a12 12 0 1 1 24 0","M106 150V111a24 24 0 0 1 48 0V150"],
    fort: ["M8 112H45L29 69L81 23L133 69L117 112H252","M8 128H67L48 74L81 44L114 74L96 128H252"+hatch(115,129,17),"M125 98L251 71M125 98L250 108M36 61L11 29"],
    earth: ["M16 150h228M70 150V30H190V150M93 150V47H167V150",repeat(5,i=>"M94 "+(61+i*18)+"h72")+hatch(38,151,24),"M49 85H211M49 128H211M130 14V54m-8 -10 8 10 8 -10"],
    terrace: [stairs, "M31 170L244 30"+repeat(8,i=>"M"+(38+22*i)+" "+(160-i*15)+"v-14"), "M17 133L191 15m-16 0 16 0 -6 14"],
    bench: ["M10 151H80V113H151V75H211V37H251", "M71 151V122H20M142 113V84H91M202 75V46H161"+hatch(24,152,7)+hatch(95,114,7)+hatch(165,76,6),"M80 151V113M151 113V75M211 75V37"],
    bridge: ["M6 66H254M43 131V31M217 131V31M6 139l37 -8 42 25h84l48 -25 37 8",row(11,55,67,15,"v13")+waves,"M6 66L43 31Q130 101 217 31L254 66"],
    cable: ["M4 157l32 -5 61 -28 22 4 73 -46 62 -9M30 152V86M227 78V18","M18 86h25m172 -68h25M20 154l10 -68 11 65M217 79l10 -61 11 59","M5 93Q137 86 255 6M123 70v13l-18 6v18h36V89L123 83M106 98h34"],
    stilt: ["M34 111H226M49 111V63L130 19L211 63V111M22 70L130 11L238 70",water+"M99 111V65H161V111","M49 158V111M103 158V111M157 158V111M211 158V111"],
    ridge: [ridge,"M31 154l28 -32 18 -38 16 8 29 -54 -4 47 -22 44M141 75l36 51 24 11","M9 159H251M121 39l26 51 20 24"],
    cone: ["M4 152Q72 143 115 24H145Q187 143 256 152","M34 157Q93 125 119 35M84 153L125 43M179 145L136 45M216 148L170 100","M94 69l17 -7 8 7 11 -16 10 14 9 -10 17 12M9 163H251"],
    gorge: ["M2 32H45L66 74L81 79L110 149H148L169 99L198 85L217 32H258","M6 48h39l30 55 19 40M248 53h-28l-23 48 -22 10 -16 44M2 88h38l26 52","M12 21H248M130 32V138m-8 -10 8 10 8 -10M117 144h25"],
    basin: ["M5 45L33 23Q68 154 130 154T227 23L255 45", "M28 66L61 133 96 161M163 161l42 -45 27 -47M89 109h46m15 0h32M102 124h52", "M63 94H197M82 102h45m14 0h41"],
    lake: ["M6 26L26 21L59 101L78 113L92 151H169L204 103L235 21L253 40",water+"M80 119h99M64 108h134", "M48 77H214M52 86H197M96 95h61"],
    hill: ["M5 151Q38 149 53 89T137 30Q188 34 202 103T255 151","M35 154q32 -24 42 -67t62 -45M63 151Q88 129 91 89T137 52M177 74l19 61","M23 162L121 120L80 108L156 82L117 67L165 42"],
    rock: ["M4 148H23L56 61L94 31L162 19L204 59L234 148H256","M50 145L79 59L111 36M81 148L112 67L151 33M209 149L189 84L157 44","M161 21L142 53L149 80L116 151"],
    river: ["M12 25C206 6 16 161 246 135M12 49C162 21 3 184 246 159","M11 89L56 68L64 82L11 103M144 22l-5 53 47 35 65 -9M165 26l-4 44 31 21 62 -8","M50 37Q83 39 85 77T148 141m-9 -10 9 10 -14 5"],
    falls: ["M5 32H92L125 140H165L189 110L251 107M13 57H67L99 154",water+"M33 87H73L80 104H57M170 148l30 -21 48 1","M12 23H95Q138 23 138 129M74 15Q158 6 151 131M126 120l-9 -11M163 122l9 -12"],
    pool: ["M5 53H41V139H219V53H255M26 53V154H234V53","M198 55v84M177 55v84M156 55v84M156 86h21m0 -17h21m0 -16h21"+hatch(37,155,25),"M43 77H176M62 88h37m9 0h27M82 61q-14 -12 0 -22t0 -20M116 61q-14 -12 0 -22t0 -20"],
    shore: ["M4 52Q57 54 102 98T256 159","M13 72Q55 77 94 118T209 164M14 93L65 118L101 156","M106 100H255M140 112h41m14 0h52M181 126h48"],
    reef: ["M3 47H256M4 67L54 105L117 112L142 69L178 60L199 132L251 163","M62 71h39m-9 13h31M202 60h38M225 78h28M126 119l40 -48 19 71M158 23l8 13 9 -13","M112 110L141 66L179 56L202 133M196 37Q216 21 226 37T256 37"],
    boat: ["M9 109H251L216 138H46ZM64 109V66H182V109M40 65H202",waves+row(4,74,75,27,"h18v16h-18z"),"M97 64V40H144V64M121 39V13M121 14l34 9 -34 11"],
    palms: ["M5 155Q84 94 160 127L254 149",palm(60,125,62)+palm(197,134,85)+"M42 157l55 -21 50 6",palm(123,115,91)],
    forest: ["M6 155L254 100",tree(40,147)+tree(179,116)+tree(228,105)+"M16 162L213 120",tree(102,131)+tree(136,125)],
    canopy: [tree(56,153)+tree(135,148)+tree(207,155),"M9 155H251M10 72Q2 34 42 39Q70 4 100 35Q138 9 165 38Q236 7 251 69","M17 105H245m-10 -7 10 7 -10 7M17 47H245"],
    mangrove: ["M52 156Q107 119 106 64M198 154Q143 126 145 60M106 77Q76 99 42 86Q0 68 42 41Q54 8 93 29Q137 1 159 32Q203 16 216 55Q251 107 145 85",water,"M106 82Q117 125 84 159M143 80Q125 128 156 159M127 43V111L115 148M92 121L45 133M159 124L219 136"],
    stars: ["M7 155Q127 40 253 155M40 155H220M130 155V96",row(4,38,53,59,"v14m-7 -7h14")+"M90 14v20m-10 -10h20M165 31v10m-5 -5h10","M130 155L90 24M130 155L214 60M119 118Q135 107 151 123"],
    weave: [loom,repeat(9,i=>"M21 "+(40+i*12)+"h218"),repeat(5,i=>"M21 "+(40+i*24)+"h20m22 0h22m22 0h22m22 0h22m22 0h22")],
    coil: [repeat(6,i=>"M"+(137+i*15)+" 88a"+(7+15*i)+" "+(6+11*i)+" 0 1 0 0 .1"),"M20 88H240M130 12V164M50 35L208 141M50 141L208 35","M10 85C25 -2 238 0 238 92C238 139 169 169 109 160"],
    bean: ["M23 88C20 8 124 8 124 88S22 168 23 88ZM140 88C140 8 238 8 238 88S140 168 140 88Z","M33 88C33 18 115 18 115 88S33 158 33 88ZM149 88C149 18 229 18 229 88S149 158 149 88Z","M74 44C101 73 47 105 74 132M189 44C164 73 216 105 189 132"],
    clay: ["M86 29H174Q147 50 184 76Q231 106 166 152H94Q29 106 76 76Q113 50 86 29Z","M90 44H170M76 76H184M57 104H203M74 133H186","M130 13V165M158 40Q144 59 176 83T160 140"],
    tomb: ["M4 152Q20 46 132 32Q234 44 256 152M8 152H252", hatch(33,153,25)+"M39 106Q74 53 143 47L197 67","M59 85H201V103H59ZM76 103V151H92V103M168 103V151H184V103"],
    oval: ["M241 88a111 63 0 1 0 0 .1M219 88a89 44 0 1 0 0 .1",repeat(16,i=>{const t=i*Math.PI/8;return "M"+(130+89*Math.cos(t))+" "+(88+44*Math.sin(t))+"l"+22*Math.cos(t)+" "+19*Math.sin(t)}),"M57 88H203M130 48V129"],
    market: ["M16 146H244M42 146V82M130 146V82M218 146V82M4 82L42 48L85 82L130 48L175 82L218 48L256 82",row(3,23,110,88,"h38v35h-38z")+"M5 82H255",row(3,6,82,88,"l36 -34 38 34")],
    parade: ["M6 48H254M6 132H254",row(11,14,25,23,"v15m0 100v15")+row(10,25,31,23,"v9m0 100v9"),"M12 90H243m-22 -13 22 13 -22 13"+row(6,23,67,34,"l10 8 -10 8m0 14 10 8 -10 8")],
    mask: ["M46 51L89 23L130 38L171 23L214 51L192 122L130 160L68 122Z","M46 51L77 43L130 65L183 43L214 51M130 65L115 105H145L130 65M89 118Q130 158 171 118","M71 68l36 11 -14 13zM189 68l-36 11 14 13zM89 118H171"],
    leaf: ["M28 155Q12 16 230 20Q226 155 28 155Z",repeat(5,i=>"M"+(57+i*28)+" "+(136-i*19)+"l-9 -36m9 36 38 1"),"M6 170L230 20"],
    floor: [row(4,31,24,51,"h45v38h-45z"),row(4,31,70,51,"h45v38h-45z")+row(4,31,116,51,"h45v38h-45z"),"M10 137Q77 155 134 81T252 36m-13 -8 13 8 -14 6"]
  };

  // One short caption per sight, in guide order. Comparisons use the same
  // related sight IDs as the spoken script, including cross-town references.
  const sights = {
    bogota: ["tower Parque towers", "ring Curved court", "ring Library", "brick Archive", "court Campus courts", "display Gold Museum", "square Plaza Bolívar", "ridge Monserrate", "court Botero Museum", "river San Francisco"],
    zipaquira: ["cross Salt nave", "mine Stations", "nave Dome", "pool Water mirror", "mine Mine galleries", "square Old square", "towers Cathedral", "hill Salt Park"],
    "santa-rosa": ["pool San Vicente", "forest Forest paths", "falls Cold falls", "pool Hot pools", "canopy Forest layers", "market Market"],
    filandia: ["square Parque Central", "street Calle 7", "weave Basketry", "frame Mirador", "towers Twin towers", "coil Basket base", "canopy Barbas Bremen"],
    salento: ["slope Calle Real", "bean El Ocaso", "square Main square", "terrace Mirador steps", "chapel Single tower", "river Boquía"],
    cocora: ["palms Wax palms", "bridge River crossing", "canopy Acaime", "forest La Montaña", "ridge Lookouts", "pool Trout ponds", "palms Photo parks"],
    manizales: ["cone Nevado del Ruiz", "forest Recinto", "frame Herveo tower", "ridge Chipre", "towers Cathedral"],
    riosucio: ["parade Calabashes", "square San Sebastián", "mask The Devil", "square La Candelaria", "rock Ingrumá", "nave San Sebastián", "chapel La Candelaria"],
    medellin: ["cable Line K", "block Library park", "canopy Orquideorama", "terrace Escalators", "square Plaza Botero", "room Antioquia", "block Explora", "brick Moravia", "nave Cathedral", "forest Parque Arví"],
    guatape: ["rock El Peñol", "band Wall relief", "square Plaza", "boat Malecón", "lake Old El Peñol", "street Plazoleta", "room Local museum"],
    jardin: ["square Town square", "forest Lek", "cable La Garrucha", "falls Waterfall", "street Jericó"],
    barichara: ["slope Camino Real", "earth Earth walls", "towers Cathedral", "brick Workshop", "leaf Paper fibres", "chapel Santa Bárbara", "street Guane", "gorge Salto del Mico"],
    chicamocha: ["cable Cable car", "gorge Canyon rim", "pier Monument", "display Guane Museum", "terrace Stone path", "river Jordán", "bridge River bridge"],
    cartagena: ["fort San Felipe", "gallery Las Bóvedas", "gate Clock gate", "court Inquisition", "nave San Pedro", "display Zenú gold", "room Modern art", "street Palenque", "hill La Popa", "square La Trinidad"],
    rosario: ["reef Reef", "mangrove Lagoon", "pool Oceanario", "fort Bocachica", "shore Playa Blanca", "street Orika", "shore Playa Libre"],
    "santa-marta": ["court Customs house", "roof Quinta", "chapel Cathedral", "square Los Novios", "shore Taganga", "boat Waterfront", "forest Minca"],
    "ciudad-perdida": ["bench Terraces", "terrace Stone stairs", "river Buritaca", "roof Mutanzhi", "forest Wiwa camp", "hill First climb", "ridge High terrace"],
    tayrona: ["reef La Piscina", "shore Cabo San Juan", "rock Arrecifes", "forest Nueve Piedras", "shore Cañaveral", "reef Playa Cristal", "shore Bahía Concha"],
    barranquilla: ["parade Battle of Flowers", "parade Tradición", "parade Comparsas", "mask Joselito", "grid El Prado", "nave Cathedral", "room Carnival Museum", "mask Coronation"],
    "villa-de-leyva": ["square Plaza Mayor", "clay Casa Terracota", "clay Ráquira", "court Monastery", "gallery Santo Ecce Homo", "display El Fósil", "pier El Infiernito", "room Acuña", "basin Iguaque"],
    leticia: ["stilt Puerto Nariño", "lake Tarapoto", "river Amacayacu", "forest Mocagua", "room Natütama", "canopy Roosts", "display Ethnography", "leaf Botanical park"],
    "san-andres": ["reef McBean Lagoon", "rock Crab Cay", "mangrove Mangroves", "ridge The Peak", "fort Fort Warwick", "shore Southwest Bay", "roof La Loma"],
    guatavita: ["basin Guatavita", "gallery New town", "ridge Chingaza", "lake Siecha", "lake Tominé"],
    "san-agustin": ["tomb Burial mounds", "river Lavapatas", "tomb Alto de los Ídolos", "gorge La Chaquira", "river Magdalena"],
    tatacoa: ["gorge Cuzco", "hill Los Hoyos", "stars Observatory", "river Xilópalos", "display Fossil museum"],
    mompox: ["street Calle Real", "river Albarrada", "chapel Santa Bárbara", "grid Cemetery", "boat Wetlands"],
    cocuy: ["rock Púlpito", "basin Laguna Grande", "ridge Ritacuba", "street El Cocuy"],
    nuqui: ["shore Nuquí", "boat Whale watching", "pool Termales", "mangrove Utría", "shore Bahía Solano"],
    quito: ["nave La Compañía", "square San Francisco", "towers Basílica", "room Capilla", "core CIESPAL", "roof La Dolorosa", "slope Auditorium", "court Alabado", "tower IQON", "cable TelefériQo"],
    otavalo: ["basin Cuicocha", "market Ponchos", "boat Lake crossing", "weave Peguche", "street Cotacachi", "falls Falls", "lake San Pablo", "market Animal market"],
    cotopaxi: ["cone Cotopaxi", "roof Refuge", "lake Limpiopungo", "ridge Viewpoint", "room Visitor centre", "river El Pedregal"],
    quilotoa: ["basin Caldera", "terrace Descent", "gorge Toachi", "hill Isinliví", "ridge Chugchilán", "oval Crater rim", "market Zumbahua", "room Tigua"],
    cuenca: ["nave New Cathedral", "river Tomebamba", "bench Pumapungo", "block City hall", "coil Hat crown", "chapel Old Cathedral", "room Casa de Cultura", "slope Crespo Toral", "market 10 de Agosto", "ridge Turi"],
    cajas: ["lake Toreadora", "forest Polylepis", "ridge Tres Cruces", "hill San Luis", "terrace Old road", "basin Luspa", "brick Paredones"],
    ingapirca: ["oval Sun temple", "tomb Pilaloma", "grid Storerooms", "rock Rock face", "display Site museum"],
    banos: ["falls Pailón", "river Pastaza", "towers Basilica", "ridge Runtún", "pool Hot springs"],
    mindo: ["canopy Dawn walk", "leaf Nectar gardens", "cable Tarabita", "bean Cacao", "leaf Butterfly garden"],
    chimborazo: ["roof Carrel Hut", "roof Whymper Hut", "ridge Grassland", "cone Chimborazo", "street La Moya"],
    galapagos: ["shore Tortuga Bay", "rock Kicker Rock", "roof Research station", "forest Highlands"]
  };
  const visits = {
    "salmona-tour":"brick Salmona", "candelaria-walk":"grid La Candelaria", monserrate:"ridge Monserrate",
    "salt-cathedral":"mine Salt mine", "cocora-loop":"palms Cocora", "coffee-farm":"bean Coffee",
    "hot-springs":"pool Hot springs", "riosucio-carnival":"mask Carnival", "comuna-13":"terrace Escalators",
    metrocable:"cable Metrocable", penol:"rock El Peñol", "camino-real":"slope Camino Real",
    "earth-workshops":"earth Rammed earth", "chicamocha-hike":"gorge Canyon", "chicamocha-park":"cable Cable crossing",
    "cartagena-walk":"gate Clock gate", "san-felipe-visit":"fort San Felipe", palenque:"street Palenque",
    "wall-sunset":"fort Ramparts", "rosario-snorkel":"reef Rosario reef", "lost-city":"bench Teyuna",
    "tayrona-walk":"shore Tayrona", "taganga-walk":"boat Taganga", "battle-of-flowers":"parade Floats",
    "gran-parada":"mask Dancers", "casa-terracota":"clay Fired earth", "guatavita-lake":"basin Guatavita",
    "pink-dolphins":"river River", "amazon-night":"forest Night forest", "providencia-reef":"reef Barrier reef",
    "quito-walk":"square Plaza Grande", "basilica-towers":"towers Basilica", "brutalist-quito":"core CIESPAL",
    teleferiqo:"cable TelefériQo", "otavalo-market":"market Market", "cuicocha-rim":"basin Cuicocha",
    "cotopaxi-refuge":"cone Cotopaxi", "quilotoa-loop":"ridge Loop", "quilotoa-day":"basin Quilotoa",
    "hat-workshop":"coil Toquilla", "cajas-route-1":"lake Cajas", "ingapirca-trip":"oval Sun temple",
    fragmentos:"floor Metal floor", mambo:"room Galleries", "casa-de-la-memoria":"room Memory museum",
    mamm:"shed Foundry", "museo-nacional":"display National museum"
  };

  // Prefer a change of scale or viewpoint when the two sites have the same form.
  const contrasts = {
    "riosucio/1":["square Upper square","slope Road downhill"],
    "riosucio/3":["square Lower square","slope Road uphill"],
    "cartagena/0":["fort San Felipe","boat Sea approach"],
    "rosario/3":["boat Bocachica","fort San Felipe"],
    "cartagena/5":["river Zenú channels","display Gold Museum"],
    "villa-de-leyva/1":["roof House","clay Vessel"],
    "villa-de-leyva/2":["clay Vessel","roof House"],
    "san-agustin/0":["tomb Tomb","hill Hill"],
    "san-agustin/1":["rock Cut stone","river Magdalena"],
    "san-agustin/2":["hill Alto de los Ídolos","tomb Chamber"],
    "cotopaxi/1":["roof Refuge","slope Access road"],
    "chimborazo/0":["roof Carrel Hut","ridge Ascent"],
    "zipaquira/4":["mine Galleries","cross Procession"],
    "jardin/2":["cable La Garrucha","block Medellín"],
    "rosario/4":["shore Beach","street Access"],
    "tayrona/6":["shore Bahía Concha","street Taganga"],
    "barranquilla/0":["parade Parade route","mask Dancers"],
    "barranquilla/1":["mask Costume","parade Formation"],
    "barranquilla/2":["parade Formation","mask Costume"],
    "barranquilla/3":["mask Joselito","pier Coronation"],
    "nuqui/0":["shore Coast","boat Landing"],
    "nuqui/4":["boat Landing","shore Coast"],
    "otavalo/7":["grid Pens","market Stalls"],
    "mindo/1":["leaf Nectar","canopy Shelter"],
    "mindo/4":["canopy Habitat","leaf Nectar"],
    "salmona-tour":["court Open courts","brick Archive"],
    "cocora-loop":["forest Forest","palms Pasture"],
    "earth-workshops":["mix Moisture test","earth Formwork"],
    "san-felipe-visit":["fort San Felipe","boat Bocachica"],
    "tayrona-walk":["shore Tayrona","roof Cañaveral"],
    "taganga-walk":["shore Taganga","boat Port"],
    "casa-terracota":["roof House","clay Vessel"],
    "quito-walk":["grid City plan","square San Francisco"],
    fragmentos:["floor Metal floor","pier Pedestal"]
  };

  // [chapter, paragraph, title, first subject, second subject].
  // Pick a particular passage rather than matching keywords in the narration.
  const destinations = {
    bogota: [0,0,"The eastern skyline","ridge Eastern hills","chapel Monserrate"],
    zipaquira: [1,0,"Building and excavating","nave Masonry vault","mine Salt pillars"],
    "santa-rosa": [5,0,"Two sources of water","falls Cold falls","pool Hot pools"],
    salento: [0,0,"An axis up the hill","square Plaza Bolívar","terrace Stairs"],
    cocora: [0,0,"Above the pasture","ridge Los Nevados","palms Wax palms"],
    manizales: [2,1,"The earthquake style","earth Heavy base","frame Light frame"],
    riosucio: [0,0,"Two squares on a slope","square Upper square","slope Descent"],
    medellin: [4,1,"From the cabin to the door","cable Cable line","block Hillside homes"],
    guatape: [3,0,"Reading the zócalo","street Street front","band Lower band"],
    jardin: [0,0,"The outside room","square Square","gallery Shaded edge"],
    barichara: [1,2,"Protecting an earth wall","earth Tapia","roof Overhang"],
    chicamocha: [0,0,"A valley cut by water","gorge Gorge","river Chicamocha"],
    cartagena: [2,2,"The line of defence","fort Bastion","gate Wall and gate"],
    rosario: [0,0,"An island made of reef","reef Living edge","shore Raised shore"],
    "santa-marta": [0,0,"The working waterfront","boat Port","block City"],
    "ciudad-perdida": [1,0,"Making level ground","ridge Hillside","bench Retaining walls"],
    tayrona: [0,0,"Where the mountains meet the sea","ridge Sierra Nevada","shore Coast"],
    barranquilla: [3,0,"From market to suburb","market Old market","grid El Prado"],
    "villa-de-leyva": [0,0,"Crossing the plaza","square Diagonal","street Street wall"],
    leticia: [3,1,"The flood line","river River","stilt Raised floor"],
    "san-andres": [0,0,"Inside the barrier","reef Outer reef","shore Shore"],
    guatavita: [0,0,"A cut in the rim","basin Lake basin","gorge Trench"],
    "san-agustin": [1,0,"Under the mound","hill Earth cover","tomb Stone chamber"],
    tatacoa: [0,0,"A valley in two ages","river River beds","gorge Dry gully"],
    mompox: [0,0,"A façade seen from the water","boat River arrival","chapel Roofs and towers"],
    cocuy: [0,0,"Looking east","street Town","ridge Sierra Nevada"],
    nuqui: [3,1,"Lifting the floor","stilt Platform","floor Circulation"],
    quito: [4,4,"Two kinds of shelter","core Cantilever","gallery Gallery"],
    otavalo: [2,1,"Across the loom","threads Shuttle","weave Warp and weft"],
    cotopaxi: [0,0,"Above the plain","ridge Highlands","cone Snow cone"],
    quilotoa: [0,0,"From volcano to lake","cone Cone","basin Caldera"],
    cuenca: [0,0,"The two fronts of a house","slope Street level","river Tomebamba"],
    cajas: [0,0,"Basins left by ice","ridge Pass","basin Glacial basin"],
    ingapirca: [1,0,"The platform and its stones","oval Ellipse","brick Courses"],
    banos: [1,0,"Water at the cliff","falls Cold falls","pool Baths"],
    mindo: [0,0,"Down the western slope","ridge Highlands","forest Cloud forest"],
    chimborazo: [2,1,"Humboldt’s section","cone Mountain","leaf Plant zones"],
    galapagos: [0,0,"From the seabed up","cone Volcano","shore Waterline"]
  };

  function pair(key, title, left, right) {
    const labels = [], strokes = [];
    for (const [i, subject] of [left, right].entries()) {
      const [motif, ...caption] = subject.split(" ");
      const start = i * .33;
      const [outline, detail, highlight] = sketches[motif];
      const shift = i ? 350 : 30;
      const transform = "translate(" + shift + " 64)";
      strokes.push(
        [start, start+.14, outline, "#125d59", 4, transform],
        [start+.11, start+.25, detail, "#427975", 2, transform],
        [start+.21, start+.34, highlight, "#ad4929", 4, transform]
      );
      labels.push([start, shift+130, 288, caption.join(" ")]);
    }
    strokes.push([0,.12,"M320 65V305","#9ebcb5",1.5]);
    plates[key] = { title, strokes, labels, paired: true,
      description: title + ". Left, " + labels[0][3] + ". Right, " + labels[1][3] + ". Schematic comparison." };
    return key;
  }

  function add(chapter, index, key, from = .18, to = 1) {
    const refs = chapter.drawings ||= [];
    refs.push({ key, index, from, to });
    refs.sort((a,b) => a.index - b.index || a.from - b.from);
  }
  for (const [id, [ch, index, title, left, right]] of Object.entries(destinations)) {
    add(audio.places[id].chapters[ch], index, pair("study-"+id, title, left, right));
  }
  const subject = id => {
    const [city, i] = id.split("/");
    return sights[city][i];
  };
  for (const [id,item] of Object.entries({...audio.sights, ...audio.visits})) {
    const chapter = item.chapters.at(-1);
    const [left,right] = contrasts[id] || [visits[id] || subject(id), subject(chapter.scenes[0].key)];
    const title = [left,right].map(s => s.slice(s.indexOf(" ")+1)).join(" & ");
    add(chapter, 0, pair("compare-"+id.replace("/", "-"), title, left, right));
  }

  // Reuse a tracing only while the matching photograph is on screen.
  const details = {
    arena: [["bogota",4,1], ["salmona-tour",1]],
    bays: [["filandia/1",0]],
    wall: [["filandia/0",2], ["manizales",2,2]],
    cantilever: [["quito",4,3], ["quito/4",2], ["brutalist-quito",2]],
    funnel: [["medellin/2",3]],
    salt: [["zipaquira/0",0], ["salt-cathedral",4]],
    platform: [["ingapirca/0",0], ["ingapirca-trip",5]],
    snow: [["cotopaxi/0",0], ["cotopaxi-refuge",0]],
    caldera: [["quilotoa/0",0], ["quilotoa-loop",4], ["quilotoa-day",0]],
    palms: [["cocora/0",0]],
    ramparts: [["cartagena/0",0], ["san-felipe-visit",0]]
  };
  for (const [key, passages] of Object.entries(details)) {
    for (const [id,ch,index = 0] of passages) {
      const item = audio.places[id] || audio.sights[id] || audio.visits[id];
      add(item.chapters[ch], index, key);
    }
  }

  // Trace each mapped street on first mention, stopping at the next pin.
  for (const item of Object.values(audio.places)) {
    const seen = new Set();
    for (const chapter of item.chapters) {
      for (const [i, ref] of (chapter.mentions || []).entries()) {
        const {key, index, at} = ref;
        const feature = audio.features[key];
        if (!feature?.line || seen.has(key)) continue;
        const next = chapter.mentions[i+1];
        const to = next?.index === index ? next.at : 1;
        if (chapter.drawings?.some(d => d.index === index && d.from < to && d.to > at)) {
          if (chapter.drawings.some(d => plates[d.key].map === key)) seen.add(key);
          continue;
        }
        seen.add(key);
        const name = "trace-"+key;
        plates[name] = {title: feature.name, map:key, description:"Trace " + feature.name + " on the detail map."};
        add(chapter, index, name, at, to);
      }
    }
  }
}
