// Architectural drawings for the sight pages and booklet. These views are schematic.
// Keep secondary studies distinct from the source drawings and registered plans.
function buildingPlates({path,group,repeat,dot,ring}){
  const paper='#fffef9', ink='#152f37', fine='#627b7d', accent='#ad3e22', wash='#dae3e0'
  const line=(d,w=2,c=ink,extra='')=>path(d,'none',c,w,extra)
  const cut=(d,c=wash,w=3)=>path(d,c,ink,w,'fill-rule="evenodd"')
  const detail=d=>line(d,1.35,fine)
  const hidden=d=>line(d,1.5,fine,'stroke-dasharray="6 4"')
  const axis=d=>line(d,1.2,fine,'stroke-dasharray="16 4 2 4"')
  const guide=d=>line(d,2.4,accent)
  const circle=(x,y,r,w=1.5,c=fine,fill='none')=>ring(x,y,r,r,fill,c,w)
  const cross=(x,y,s=6)=>detail(`M${x-s} ${y}h${s*2}M${x} ${y-s}v${s*2}`)
  const word=(x,y,s)=>`<text x="${x}" y="${y}" font-size="19" text-anchor="middle" fill="${ink}" stroke="${paper}" stroke-width="5" paint-order="stroke" font-weight="550">${s}</text>`
  const leader=(x,y,tx,ty)=>line(`M${x} ${y}L${tx} ${ty}`,1.6,accent)+dot(tx,ty,3.8,accent,paper,1.2)
  const level=(x,y)=>path(`M${x} ${y}l-6 -9h12Z`,accent,'none')+line(`M${x-12} ${y}h24`,1.3,accent)
  const person=(x,y,h=37)=>group(`translate(${x} ${y}) scale(${h/37})`,circle(0,-33,3,1.4,accent,accent)+path('M-3 -28L2 -28L4 -16L3 -12L5 0H2L-1 -13L-4 0H-7L-4 -16Z',accent,'none')+line('M-3 -27L-7 -16M2 -26L7 -17',2,accent))
  const polygon=(n,x,y,r,offset=0)=>'M'+Array.from({length:n},(_,i)=>{
    const a=offset+i*2*Math.PI/n
    return [Math.round(x+r*Math.cos(a)),Math.round(y+r*Math.sin(a))]
  }).join('L')+'Z'
  const mirrorY=fn=>fn()+group('translate(0 304) scale(1 -1)',fn())
  const around=(n,x,y,fn)=>repeat(n,i=>group(`rotate(${i*360/n} ${x} ${y})`,fn(i)))
  const sheet=path('M0 0H600V304H0Z',paper,'none')
  // Scope the cut hatch to its own SVG. A chapter can contain several drawings.
  const hatch=id=>`<defs><pattern id="${id}" patternUnits="userSpaceOnUse" width="9" height="9"><rect width="9" height="9" fill="${wash}"/>${line('M-2 2L2 -2M-2 11L11 -2M7 11L11 7',1.25,fine)}</pattern></defs>`
  // Reuse construction geometry from the audio sequence where the views coincide.
  let studies
  function study(id,hatched,extra=''){
    studies ||= architectureStudies()
    const {fills=[],strokes}=studies[id]
    const fillsByInk={'#eadcc6':hatched,'#efd0ae':wash,'#c8dbd3':wash,'#d4e8e9':fine,'#a1c0b9':hatched,'#d99979':wash}
    const pens={'#115651':ink,'#54807a':fine,'#a54425':accent,'#317586':fine}
    return group('translate(30 0) scale(.844)',
      fills.map(([,d,c])=>path(d,fillsByInk[c]||wash,'none',0,'fill-rule="evenodd"')).join('')+
      strokes.map(([,,d,c,w])=>line(d,w*.72,pens[c]||ink)).join('')+extra)
  }
  const pages={
    'bogota/0':{
      source:["Parma’s slab drawing · ArchDaily","https://www.archdaily.com/1124214/may-1968-the-torres-del-parque-rise-in-bogota-a-conversation-about-the-inner-workings-of-rogelio-salmonas-project/5f3dfa03b3576546630001ec-may-1968-the-torres-del-parque-rise-in-bogota-a-conversation-about-the-inner-workings-of-rogelio-salmonas-project-photo"],
      name:'Torres del Parque',kind:'Floor detail',after:9,anchor:'hollow fillers',study:'radialSlab',
      title:'Walls like a fan, ribs like a grid',
      alt:'Two radial walls enclose a tapered bay. A cut across it shows hollow fillers between ribs.',
      caption:'The gap widens towards the windows. The cut on the right shows what sits between the ribs. Two thin shells enclose air, keeping the floor light.',
      draw:h=>cut('M31 122L266 55V243L31 176Z',wash)+line('M31 122L266 55M31 176L266 243',6)
        +repeat(5,i=>repeat(3,j=>{
          const x=38+45*i,y=x+36,r=(a,b)=>149+(a+64)*.186*(b-1.5)
          return cut(`M${x} ${r(x,j)+4}L${y} ${r(y,j)+4}V${r(y,j+1)-4}L${x} ${r(x,j+1)-4}Z`,paper,1.3)
        }))
        +guide('M190 61V235M179 65H201M179 232H201')+word(190,45,'A')+word(190,262,'A')
        +word(65,241,'Plan')+word(452,72,'Cut A–A')
        +cut('M320 99H566V194H320ZM331 117H392V180H331ZM413 117H474V180H413ZM495 117H556V180H495Z',h)
        +repeat(3,i=>group(`translate(${331+i*82} 117)`,cut('M0 0H61V63H0ZM6 6H55V26H6ZM6 37H55V57H6Z',wash,1.8)+detail('M0 31H61')))
        +leader(375,232,403,163)+word(362,260,'Rib')+leader(506,231,525,165)+word(513,260,'Air')
    },
    'bogota/1':{
      name:'Centro Cultural Gabriel García Márquez',kind:'Floor plan',after:1,anchor:'circular court',
      source:['Fundación Rogelio Salmona · FC02','https://www.fundacionrogeliosalmona.org/proyectos/centro-cultural-gabriel-garc%C3%ADa-m%C3%A1rquez'],
      title:'Two circles at different scales',
      alt:'The large courtyard opens towards Calle 11. A narrow passage connects its perimeter to the smaller circle in the bookshop.',
      caption:'From Calle 11, follow the broad curve around the open court. A short passage on the far side leads into the tighter circle of the bookshop.',
      draw:()=>group('translate(29 -25) scale(1.02)',
        cut('M44 97H274V19H365V73H439V235L439 286H44Z',paper,2.5)
        +cut('M151 273A82 82 0 1 1 258 273L244 254A62 62 0 1 0 166 254Z',wash,2.5)
        +circle(204,211,62,2,ink)+circle(343,165,37,2.8,ink)+circle(343,165,31)
        +detail('M44 153H126M44 240H136M44 100H151L154 148M275 41H359V74H275ZM277 226L428 256M285 211L433 236M109 97V142H44M281 172L307 164M286 184L309 176M151 272Q204 243 258 272')
        +around(13,343,165,()=>detail('M343 124V86M339 112H347M339 105H347M339 98H347'))
        +axis('M90 211H293M204 112V298M343 92V218')
        +guide('M169 284A78 78 0 1 1 278 187L308 178')
        +word(201,218,'Court')+word(423,51,'Books')+leader(418,58,381,128)+word(312,307,'Calle 11'))
    },
    'bogota/2':{
      source:["Salmona · Lateral sections, BP 18","https://repositorio.biblored.gov.co/handle/123456789/239"],
      name:'Virgilio Barco Library',kind:'Site section',after:5,anchor:'grassy slopes',
      title:'A skyline in stages',
      alt:'The approach dips below a grassy bank. Across a pool a reading room sits under a public roof walk, high enough to see the mountains.',
      caption:'At the bottom of the approach a bank of earth hides the city. Climb to the roof and the line of sight clears the bank.',
      draw:h=>detail('M24 111L66 74L91 89L145 39L177 57L220 32L264 75L296 59L339 85M94 95L146 48L137 72L166 62M220 33L196 67L222 52L254 90L284 82L327 103')
        +cut('M22 148Q112 69 195 194L224 211H264V225H331V222H575V249H22Z',h)
        +line('M256 211H330M262 216H330M268 221H330',1.8,fine)
        +cut('M332 224V124H529V224H516V136H346V224Z',h)
        +repeat(7,i=>detail(`M${359+i*24} 136V222`))
        +line('M331 124V109H530V124M344 223H530M346 153H516M346 216H516M332 229H533',2)
        +detail(repeat(13,i=>`M${340+i*15} 110v14`))
        +person(408,109)+person(244,211)+level(552,124)+level(552,222)
        +hidden('M407 79L145 39M244 182L141 151M531 124H570')
        +word(444,53,'Roof walk')+word(430,176,'Reading')+word(430,203,'room')+word(298,282,'Pool')+leader(296,255,296,219)
    },
    'bogota/3':{
      source:["Archive project · ArchDaily","https://www.archdaily.com/959152/architecture-classics-general-archive-of-the-nation-rogelio-salmona"],
      name:'Archivo General de la Nación',kind:'Block plan',after:3,anchor:'concourse',
      title:'Light for the reader, shade for the records',
      alt:'A circular court in the public north block faces an enclosed south block across a shared concourse. The repository is on the left and Carrera 6 runs along the bottom.',
      caption:'The round court gives the public rooms an inside frontage. Across the concourse the compact storage block keeps daylight away from the documents.',
      draw:h=>group('translate(600 0) scale(-1 1)',cut('M61 58H246V243H61Z')+line('M68 65H239V236H68Z')
        +circle(153,150,71,3,ink,paper)+circle(153,150,56,2,ink)+circle(153,150,64)
        +around(24,153,150,()=>detail('M153 79V94'))
        +cut('M352 58H536V243H352Z')+line('M359 65H529V236H359Z')
        +repeat(3,j=>repeat(12,i=>detail(`M${367+j*56} ${75+i*13}h43v5h-43Z`)))
        +path('M248 119H350V182H248Z',h,'none')+line('M245 119H352M245 182H352',3,accent)
        +axis('M25 150H572M153 48V257M444 48V257')
        +detail('M36 58H566M36 243H566M299 119V183M279 119V183M319 119V183'))
        +word(154,39,'South')+word(445,39,'North')+word(154,159,'Records')+word(444,159,'Court')
        +leader(299,252,299,151)+word(300,280,'Concourse')
    },
    'bogota/4':{
      source:["Courts and library · Fundación Rogelio Salmona","https://www.fundacionrogeliosalmona.org/proyectos/edificio-de-posgrados-de-ciencias-humanas-universidad-nacional"],
      name:'Human Sciences postgraduate building',kind:'Courtyard study',after:4,anchor:'rectangular cloister',
      title:'Three pauses on the way to the library',
      alt:'Three separate plan details show a branching entrance court, a rectangular cloister with covered edges and a circular reading court edged in water.',
      caption:'Read the courts in walking order. Their outlines are shown separately so you can compare the edges where people stop to talk.',
      draw:h=>hidden('M203 45V217M391 45V217')
        +cut('M22 73H65L105 41L175 92V206H22Z',h)
        +path('M18 105L91 68L152 113L186 108V148H151V180H106V220H72V166H49L18 158Z',paper,'none')
        +line('M22 105L91 68L152 113L177 109M177 148H151V180H106V207M72 207V166H49L22 158',3)
        +detail('M22 113L91 76L152 121H177M177 141H144V173H99V207M79 207V159H50L22 151')
        +cut('M222 63H372V204H222Z')+cut('M243 83H351V183H243Z',paper,2)
        +repeat(5,i=>dot(243+27*i,83,3.8,ink)+dot(243+27*i,183,3.8,ink)+detail(`M${243+i*27} 63v20M${243+i*27} 183v21`))
        +repeat(3,i=>dot(243,108+25*i,3.8,ink)+dot(351,108+25*i,3.8,ink)+detail(`M222 ${108+i*25}h21M351 ${108+i*25}h21`))
        +circle(495,135,86,3,ink,wash)+circle(495,135,65,2,accent,h)+circle(495,135,53,2,accent,paper)
        +around(18,495,135,()=>detail('M495 49V70'))
        +axis('M297 40V225M399 135H588M495 31V236')+cross(495,135)
        +word(98,261,'Entrance')+word(296,261,'Cloister')+word(495,261,'Library')
    },
    'zipaquira/0':{
      source:["Excavating the cathedral · Sacyr","https://sacyr.com/-/los-secretos-de-la-catedral-de-sal"],
      name:'The Salt Cathedral',kind:'Diagram in plan',after:2,anchor:'narrow opening',
      title:'The rock left standing',
      alt:'Three long halls cut into a mass of salt. Narrow passages link them through thick partitions.',
      caption:'The hatching marks solid salt. The three clear spaces are excavated halls. The short passages make it difficult to see the three halls together.',
      draw:h=>cut('M64 34H536V242H64Z',h,2)
        +repeat(3,i=>group(`translate(${91+i*150} 0)`,
          cut('M0 216V83Q59 26 118 83V216Z',paper,3)
          +detail('M6 210V86Q59 35 112 86V210Z')
          +axis('M59 22V255')+cross(59,83)))
        +repeat(2,i=>group(`translate(${209+i*150} 0)`,path('M-7 137H39V158H-7Z',paper,'none')+guide('M-6 137H38M-6 158H38')))
        +axis('M37 148H561')+word(150,129,'Hall')+leader(312,253,375,148)+word(300,279,'Passage')
    },
    'filandia/1':{
      source:["Filandia streets · Quindío heritage centre","https://quindio.gov.co/home/docs/items/item_189/2019/Inicio_cultura/LISTADO_DOCUMENTOS_CENTRO_DE_DOCUMENTACION_DEL_PATRIMONIO_CULTURAL/Referencias_visuales_del_paisaje_cultural_desde_El_Mirador_Colina_Iluminada_de_Filandia.pdf"],
      name:'Calle del Tiempo Detenido',kind:'Street section',after:1,anchor:'shelter',
      title:'A veranda on each side',
      alt:'Upper balconies project over the footways on facing houses, sheltering pedestrians on both sides of the street.',
      caption:'Follow the outer edge of the balcony down to the pavement. That narrow strip is where the neighbours meet when it rains.',
      draw:h=>repeat(2,i=>group(i?'translate(600 0) scale(-1 1)':'translate(0 0)',
        cut('M26 228V82L77 44L141 82V228H129V147H26V137H129V88L77 56L37 88V228Z',h)
        +cut('M135 137H211V147H135Z')+line('M141 100H211V135M15 89L77 42L161 91M17 83L77 37L162 86',2.4)
        +detail('M37 93H129M77 56V93L129 93M77 56L37 93M77 56L128 93M37 154H129M141 106H211M141 130H211M141 178L175 147M147 179L183 147M211 147V99')
        +repeat(9,j=>line(`M${147+j*7} 101v36`,1.5))
        +hidden('M211 150V229')+person(174,227,49)+guide('M142 226H211')
        +cut('M20 229H219V236H300V248H20Z',h,2)))
        +repeat(6,i=>hidden(`M${252+i*21} 52l-16 116`))
        +word(300,278,'Street')
    },
    'salento/0':{
      source:["Town layout · Dialnet","https://dialnet.unirioja.es/descarga/articulo/4833888.pdf"],
      name:'Calle Real',kind:'Street elevation',after:3,anchor:'wooden balcony',
      title:'Where the pavement meets the door',
      alt:'A rising street passes three stepped houses. Each door meets the pavement at the high end of a level floor.',
      caption:'Start at a threshold and follow the floor downhill. The hatched wedge below it takes up the difference in height.',
      draw:h=>repeat(3,i=>group(`translate(${46+i*168} ${i*-39})`,
        cut('M0 245V125H168V206Z',paper)+cut('M0 245V206H168Z',h,2)
        +cut('M111 206V147H148V206Z',wash,2)+cut('M28 142H82V181H28Z',wash,2)
        +line('M55 143V181M28 161H82M0 207H165M129 147V206M111 158H148M23 185H87V181H23Z',2)
        +detail('M24 181V138H86V181M106 206V142H153V206M0 130H167M0 134H167M33 142V181M77 142V181M33 150H77M114 162H126V198H114ZM132 162H145V198H132ZM0 201H109M150 201H168')
        +repeat(9,j=>detail(`M${j*7+27} 163v18`))
        +line('M-7 125H174V120H-7Z',2.5)+level(94,206)))
        +guide('M18 252L578 122')+word(353,268,'Calle Real')
    },
    'manizales/1':{
      source:["Roof construction · RWTH Aachen","https://bambus.rwth-aachen.de/eng/reports/zeri/englisch/referat-eng.html"],
      name:'The bamboo pavilion',kind:'Roof plan',after:3,anchor:'eaves',
      title:'One bay, ten times',
      alt:'Ten wedge-shaped bays make up a decagonal roof. A highlighted bay spans the distance from an inner polygon to the eaves.',
      caption:'Pick two neighbouring corners of the roof. Follow the bamboo back towards the centre and the span between them narrows.',
      draw:h=>cut(polygon(10,233,152,138),wash)
        +cut('M233 152L345 71L371 152Z',h,2)
        +around(10,233,152,()=>line('M233 152H382',1.8)+detail('M273 148H367M273 156H367'))
        +line(polygon(10,233,152,132))+detail(polygon(10,233,152,80)+polygon(10,233,152,108))
        +guide('M270 125L345 71L371 152H279')
        +cut(polygon(10,233,152,47),paper,3)+detail(polygon(10,233,152,39))
        +around(10,233,152,()=>circle(280,152,4.4,1.8,ink,paper)+circle(371,152,3,1.6,ink,paper))
        +axis('M35 152H400M233 21V283')+cross(233,152)
        +leader(431,111,329,120)+word(484,100,'One bay')+leader(437,224,345,233)+word(495,231,'Eaves')
    },
    'medellin/1':{
      source:["Mazzanti’s project · ArchDaily","https://www.archdaily.com/es/1182870/biblioteca-espana-giancarlo-mazzanti"],
      name:'Parque Biblioteca España',kind:'Hillside elevation',after:1,anchor:'level piece',
      title:'One terrace beneath three buildings',
      alt:'Three faceted volumes stand on a common horizontal platform high above a sloping line of ground.',
      caption:'From the valley the gaps separate three silhouettes. At the entrances the same gaps give people room to cross a single level terrace.',
      draw:h=>cut('M24 266L94 241L169 234L286 203L421 183L546 136L578 132V280H24Z',h,2)
        +cut('M40 143H560V158H47Z',paper)
        +repeat(3,i=>group(`translate(${59+i*171} 0)`,
          cut(`M0 142L9 ${60+i*9}L92 ${25+i*5}L130 62L134 142Z`,wash)
          +line(`M9 ${60+i*9}L77 80L92 ${25+i*5}M77 80L130 62M77 80L74 142`,2)
          +repeat(6,j=>detail(`M${9+11*j} ${67+i*8+j*(2.5-i)}L${4+j*11} 141M${81+j*8} ${81-j*3}L${79+j*9} 141`))
          +detail('M8 92L76 101L130 89M5 111L75 118L130 108M3 130L75 134L132 128')))
        +person(208,141,33)+person(380,141,33)
        +cut('M111 158H119V238H111ZM282 158H290V201H282ZM443 158H451V174H443Z',h,2)
        +guide('M23 143H578')+level(544,143)+detail('M49 151H556')
        +leader(340,222,353,151)+word(340,254,'Shared terrace')
    },
    'medellin/2':{
      source:["Plan B and JPRCR · ArchDaily","https://www.archdaily.com/832/orquideorama-plan-b-architects-jprcr-architects"],
      name:'Orquideorama',kind:'Plan and section',after:2,anchor:'little garden',study:'flower',
      title:'The garden inside the column',
      alt:'Six roof cells surround an open central hexagon. In section rain passes down through the hollow support to the plants.',
      caption:'Find the seventh hexagon in the middle of the plan. In the section, the arrows follow rain through that opening into the garden.',
      draw:h=>study('flower',h,
          around(6,156,177,()=>group('translate(72 42)',detail(polygon(6,156,177,42))+line('M108 177H204M132 135L180 219M132 219L180 135',1.5,fine)+circle(156,177,4,1.5,ink,paper)))
          +axis('M23 177H289M156 28V326')+detail(polygon(6,156,177,42))
          +line('M360 110H444L461 236M604 110H520L503 236M420 126L450 104M544 126L514 104',2)
          +repeat(6,i=>detail(`M${360+i*10} 110v16M${604-i*10} 110v16`))
          +hidden('M451 94L466 236M513 94L498 236')+person(575,285,58)
          +line('M350 291H614M450 266q-22 -35 10 -12M504 267q20 -31 14 -33M493 267l12 -24',2,fine))
        +hidden('M299 29V274')+word(161,279,'Roof plan')+word(436,279,'Section')
    },
    'medellin/7':{
      name:'Centro de Desarrollo Cultural de Moravia',kind:'Plan and section',after:1,anchor:'square courtyard',
      source:['Fundación Rogelio Salmona · MRV01 and MRV11','https://www.fundacionrogeliosalmona.org/proyectos/centro-cultural-moravia'],
      title:'Between the fan and the square',
      alt:'A fan of seats opens away from a square court. In section the auditorium descends below the level of the adjoining rooms.',
      caption:'The fan gives the upper rows more seats. The section follows the rake down to the stage, then carries on beneath the edge of the courtyard.',
      draw:h=>group('translate(16 6)',cut('M37 127A100 100 0 0 1 237 127H222V142H56V127Z',wash,2.2)
        +repeat(9,i=>{const r=46+5*i;return detail('M'+(137-r*.9)+' '+(127-r*.436)+'A'+r+' '+r+' 0 0 1 '+(137+r*.9)+' '+(127-r*.436))})
        +line('M47 83L137 127L227 83M54 128H218M121 126V111H152V126')
        +cut('M29 142H97V224H68V257H29ZM178 142H250V274H215V231H178Z',paper)
        +cut('M100 146H175V221H100Z',wash)+detail('M105 151H170V216H105ZM29 192H94M216 143V224M222 143V224M68 226H96V252H68Z')
        +axis('M137 9V268')+word(137,282,'Plan')
        +cut('M297 177V67L409 93V177H399V113H307V177ZM297 177H552V185H297Z',h,2)
        +line('M308 129h8v4h8v4h8v4h8v4h8v4h8v4h8v4h33M295 123H313M409 114H546V184M410 148H547M295 102H408M295 68L354 74L407 93')
        +detail('M300 70L315 100L331 77L351 101L368 84L389 103M433 150L531 174M433 174L531 150')
        +guide('M290 124H311L374 158H397')+word(428,216,'Section A')+word(478,73,'Court')+leader(472,82,455,113))
    },
    'cartagena/0':{
      source:["Castillo · Fortificaciones de Cartagena","https://fortificacionescartagena.com.co/?p=4581"],
      name:'Castillo de San Felipe',kind:'Site section',after:2,anchor:'lower batteries',
      title:'How the fort grew down the hill',
      alt:'The original fort stands at the summit. Later batteries occupy successively lower parts of the hill on either side.',
      caption:'The small fort of 1657 occupied the summit. Later batteries turned the slopes into part of the defences. The profile omits the underground passages.',
      draw:h=>cut('M21 245L139 201L260 122L353 122L512 218L580 246V263H21Z',h)
        +cut('M231 133L245 83H356L372 133Z',wash)
        +cut('M129 195L140 149H237V173H165V195ZM368 174V151H473L484 196H447V174Z',paper)
        +cut('M50 239L60 201H157V222H80V239ZM469 222V202H539L550 239H518V222Z',paper)
        +guide('M231 133L245 83H356L372 133Z')
        +line('M242 94H360M238 107H363M235 119H368M137 159H237M133 171H165M368 161H475M447 173H478M57 212H157M469 212H541M54 224H80M518 224H545',1.5,fine)
        +detail('M261 83L247 133M273 83L259 133M341 83L356 133M329 83L344 133')
        +hidden('M41 83H239M363 83H412M23 149H139M479 151H579M22 201H59M541 202H578')
        +level(205,83)+level(101,149)+level(520,151)
        +word(303,55,'1657')+leader(497,105,457,163)+word(466,91,'Later works')
    },
    'cartagena/1':{
      source:["Las Bóvedas · Fortificaciones de Cartagena","https://fortificacionescartagena.com.co/?p=7533"],
      name:'Las Bóvedas',kind:'Elevation and section',after:1,anchor:'barrel-vaulted',
      title:'Counting the openings',
      alt:'A row of closely spaced street arches beside a cut through the barrel vault over a single deep room.',
      caption:'There are 47 arches along the street and 23 rooms behind. Count the openings outside, then look for the very different span of the vault inside.',
      draw:h=>cut('M29 71H297V226H29Z',wash,2)+line('M24 64H302V71H24ZM29 64V47H297V64M23 226H305',2.5)
        +detail('M29 53H297M29 78H297M29 85H297M29 92H297M23 232H305')
        +repeat(4,i=>group(`translate(${36+i*66} 0)`,
          cut('M0 226V142A27 35 0 0 1 54 142V226Z',paper,2.6)
          +detail('M-5 141A32 41 0 0 1 59 141M4 226V143A23 31 0 0 1 50 143V226M-9 141H3V146H-9M51 141H62V146H51M-8 213H2V217H-8M51 213H61V217H51')
          +axis('M27 89V235')))
        +hidden('M319 27V278M330 143H582')
        +cut('M344 226V56H567V226H528V158A72 74 0 0 0 384 158V226Z',h)
        +line('M344 64H567M372 225V158A84 86 0 0 1 540 158V225M333 226H578',2.4)
        +detail('M337 232H573M383 159H371M529 159H541')
        +axis('M456 33V238')+cross(456,158)+person(418,225,47)
        +guide('M386 163H526M381 168l10 -10M521 168l10 -10')
        +word(160,270,'Street')+word(456,270,'Room')
    },
    'ciudad-perdida/0':{
      source:["Teyuna archaeological guide · ICANH","https://publicaciones.icanh.gov.co/index.php/picanh/catalog/download/35/82/8?inline=1"],
      name:'The terraces at Teyuna',kind:'Plan and section',after:1,anchor:'ring of stone',
      title:'A house within a terrace',
      alt:'A small circular house base lies inside a larger, irregular stone terrace. A section shows the terrace taking up the fall of the ground.',
      caption:'The inner ring marks the house. The outer wall holds up a much larger patch of level ground on the slope.',
      draw:h=>cut('M27 137Q35 40 127 39L206 58Q289 93 244 176Q207 237 109 211Q21 212 27 137Z')
        +line('M35 137Q43 48 127 47L205 66Q279 95 237 173Q205 228 109 203Q29 204 35 137Z',1.6)
        +circle(150,128,63,3,ink,paper)+circle(150,128,52,2,ink)
        +around(28,150,128,()=>detail('M150 66V76'))
        +axis('M18 128H277M150 24V236M294 32V265')+cross(150,128)
        +cut('M318 74L355 119L563 119V223L579 233V249H318Z',h)
        +hidden('M356 121L562 221')
        +cut('M377 117V102H393V117ZM501 117V102H517V117Z',wash,2.4)
        +repeat(5,i=>cut(`M536 ${120+19*i}h27v19h-27Z`,wash,2))
        +guide('M535 119H564V215H535Z')+level(458,119)
        +leader(504,253,550,182)+word(148,274,'House ring')+word(450,281,'Retaining wall')
    },
    'barranquilla/5':{
      source:["Pérez Sánchez’s plan · Docomomo, p. 5","https://www.esteticas.unam.mx/Docomomo/boletin32_33/bol32_1.pdf#page=5"],
      name:'Catedral María Reina',kind:'Nave plan',after:1,anchor:'back row',
      title:'Three fans, one focus',
      alt:'The sides of the nave step out three times along one axis. Sight lines from the back meet at the far end of the nave.',
      caption:'Imagine the nave as three fans opening towards the congregation. Trace the view from either end of the back row towards the bronze Christ.',
      // Centre the nave on the sheet. Two groups of pews, a clear rear bay
      // and the paired wall returns follow Pérez Sánchez's published plan.
      draw:h=>cut('M74 43Q42 152 74 261L151 242L157 261L233 242L239 261L316 242L321 261L415 238C528 210 528 94 415 66L321 43L316 62L239 43L233 62L157 43L151 62Z',paper,2)
        +mirrorY(()=>repeat(4,i=>group(`translate(${74+i*82} 43) rotate(14)`,
          cut('M0 0H27V45H0Z',h,2.4)+detail('M4 3V41H23V3'))))
        +mirrorY(()=>detail('M69 94H377L404 77M68 98H373'))
        +hidden('M62 43Q26 152 62 261M115 96L168 208V96L115 208V96L65 208M66 96L115 208')
        +axis('M22 152H565')
        +repeat(2,i=>group(`translate(${183+i*113} 0)`,
          repeat(2,k=>group(`translate(0 ${k*61})`,
            repeat(9,j=>line(`M${j*7} 101v20m0 7v19`,2.5))))))
        +repeat(3,i=>line(`M${350+i*9} 94q45 58 0 116`,1.7,fine))
        +line('M407 79C503 105 503 199 407 225M410 116Q447 152 410 188M408 139H420V165H408Z')
        +guide('M183 102L472 152L183 202')+circle(472,152,8,2,accent,paper)+dot(472,152,3,accent)
        +leader(180,254,183,202)+word(159,282,'Back row')
        +leader(534,76,472,152)+word(519,61,'Christ')
    },
    'san-agustin/0':{
      source:["San Agustín archaeological guide · ICANH","https://publicaciones.icanh.gov.co/index.php/picanh/catalog/download/36/167/60?inline=1"],
      name:'Burial chambers at San Agustín',kind:'Chamber section',after:1,anchor:'slab',
      title:'Under the mound',
      alt:'The earth mound covers a broad stone roof carried by upright slabs to either side of the chamber.',
      caption:'Start where the long slab meets the two uprights. The outline of the earth around the chamber can be harder to recognise once a mound has been excavated.',
      draw:h=>cut('M19 222Q63 210 119 134Q175 49 297 46Q420 43 480 137Q538 214 581 222Z',h)
        +cut('M190 220V128H410V220Z',paper,2)
        +cut('M155 103L204 99L221 104L342 96L449 102L447 129L306 133L158 128Z',wash)
        +cut('M179 223L184 130L213 129L218 223ZM387 223L381 132L416 130L422 223Z',wash)
        +detail('M162 108L203 105L220 110L343 102L439 107M165 122L298 126L436 123M185 217L190 136H205M394 216L389 138H406M32 230H571')
        +line('M20 224H580',3)+axis('M300 29V245')+word(299,188,'Chamber')
        +leader(103,69,197,116)+word(101,50,'Capstone')
        +leader(452,254,402,194)+word(455,280,'Upright')
    },
    'mompox/2':{
      source:["Caribbean architecture · Bell Lemus","https://orbi.uliege.be/bitstream/2268/161374/1/60acb15220396-caribe_colombiano.pdf"],
      name:'Santa Bárbara',kind:'Belfry plan',after:1,anchor:'eight-sided',
      title:'A balcony with eight turns',
      alt:'An octagonal belfry sits inside the continuous band of a projecting balcony. A fine line follows the rail around all eight sides.',
      caption:'The balcony carries on round each corner. From the square, watch a second stretch of railing come into sight as the first turns away.',
      draw:h=>cut(polygon(8,216,152,140,Math.PI/8),wash)
        +cut(polygon(8,216,152,100,Math.PI/8)+polygon(8,216,152,86,Math.PI/8),h)
        +around(8,216,152,()=>detail('M178 60L162 23M216 60V23M196 60L189 23M236 60L243 23')
          +repeat(8,j=>dot(169+13.5*j,31,2,ink)))
        +guide(polygon(8,216,152,131,Math.PI/8))
        +line(polygon(8,216,152,126,Math.PI/8),1.6)
        +axis('M43 152H377M216 21V283')+word(216,160,'Tower')
        +leader(401,97,320,103)+word(472,94,'Balcony')
    },
    'quito/0':{
      source:['Quito · Guía de arquitectura, no. 77','https://www.juntadeandalucia.es/export/drupaljda/guia_quito_1.pdf#page=102'],
      name:'La Compañía de Jesús',kind:'Nave plan',after:2,anchor:'chapels',
      title:'The domes along the nave',
      alt:'Four domed bays flank each side of the nave, including the entrance bay. A larger dome marks the crossing before the sanctuary.',
      caption:'The circles show what is overhead. Count the small domes beside the nave, then look for the lantern that admits daylight above the crossing.',
      draw:h=>cut('M46 57H365V30H500V89H562V215H500V274H365V247H46ZM53 64V240H372V267H493V208H555V96H493V37H372V64Z',h,2.4)
        +mirrorY(()=>repeat(4,i=>group('translate('+(i*78+11)+' 0) scale(.75 1)',
          cut('M52 64V108H69V100H59V64ZM137 100V108H156V64H149V100Z',wash,2)
          +circle(104,84,20,1.8,ink)+circle(104,84,15)
          +axis('M104 60V121')+hidden('M69 104H137'))))
        +mirrorY(()=>line('M365 61V100H382V90M485 90V100H500M372 66H493M499 107H554',2.4))
        +axis('M26 152H578M433 16V253')
        +circle(433,152,60,2,ink)+circle(433,152,53)
        +around(16,433,152,()=>detail('M433 99V133'))
        +circle(433,152,19,3,accent,paper)+circle(433,152,12)
        +hidden('M59 112H365M59 192H365M128 108V196M206 108V196M284 108V196')
        +word(206,161,'Nave')+word(197,41,'Side chapels')+leader(309,261,433,158)
        +word(260,281,'Lantern')
    },
    'quito/1':{
      source:["Circular stair · Instituto Cervantes","https://cvc.cervantes.es/artes/ciudades_patrimonio/quito/paseo/igl_francisco.htm"],
      name:'San Francisco',kind:'Stair study',after:1,anchor:'curve',
      title:'The landing halfway up',
      alt:'A round landing joins two semicircular flights. The section follows the same stair from the plaza to the church.',
      caption:'Start below the circle in plan. Each step is shorter than the last up to the landing. From there the treads grow longer again. At the right you can follow the same climb in section.',
      draw:h=>circle(143,141,100,2,ink,paper)
        +repeat(8,i=>circle(143,141,31+9.7*i,1.65,ink))
        +circle(143,141,30,2,accent,wash)+line('M13 130H32V141H112M174 141H252V130H269',4)
        +guide('M143 255V37M134 49L143 36L152 49')+word(143,284,'Plaza')
        +word(400,55,'Landing')+leader(392,66,432,172)
        +cut('M290 220H331v-6h10v-6h10v-6h10v-6h10v-6h10v-6h10v-6h10v-6h10H461v-6h10v-6h10v-6h10v-6h10v-6h10v-6h10v-6h10v-6h10H584V138H543L461 187H411L331 235H290Z',h,2.4)
        +line('M560 124V53H574V124',3)+guide('M306 193L407 132H461L538 87M523 86L538 87L531 102')
        +word(451,266,'Section')
    },
    'quito/4':{
      source:["Structural principle · Docomomo Ecuador","https://docomomo.ec/edificio-ciespal/"],
      name:'CIESPAL',kind:'Exploded structure',after:1,anchor:'central support',study:'ciespal',
      title:'The offices above the pavement',
      alt:'A square floor with a hole in the middle sits above beams projecting from a central core. The exploded view separates the parts.',
      caption:'Lower the floor onto the beams in your mind. The opening fits around the core that contains the lifts and stairs. The auditorium below stands separately.',
      draw:h=>study('ciespal',h,
          hidden('M164 95V214M476 95V214M320 15V194M320 161V262')
          +detail(repeat(3,i=>{
            const x=184+22*i,y=82-(x-164)*67/156,span=320-x
            return `M${x} ${y}l${span} ${span*67/156} ${span} ${-span*67/156}M${x} ${164-y}l${span} ${-span*67/156} ${span} ${span*67/156}`
          }))
          +line('M274 82L320 62L366 82L320 102ZM274 82V92M366 82V92M320 72V101M296 74V92M344 74V92',2)
          +detail('M326 266V297L359 282V250M280 242V279L313 294V258M320 199L346 211L320 224L294 211Z'))
        +word(490,68,'Floor')+word(478,232,'Beams')+word(125,261,'Core')
    },
    'quito/6':{
      source:["Concrete architecture in Quito · UPC","https://core.ac.uk/download/328832183.pdf"],
      name:'Teatro Politécnico',kind:'Long section',after:1,anchor:'central walls',study:'theatre',
      title:'An auditorium in balance',
      alt:'The auditorium extends well beyond its central support to both sides. A flight of seats rises to one end.',
      caption:'Drop an imaginary line from the highest row of seats. It misses the support by a considerable distance. The stage end projects the other way.',
      draw:h=>study('theatre',h,
          cut('M60 106H580V159L350 210H288L60 229ZM69 115V219L288 200H350L571 152V115Z',h,2)
          +cut('M288 210H350V275H288Z',h,2)
          +repeat(12,i=>group(`translate(${190+i*27} ${206-i*6})`,
            line('M3 0V-8H16L19 -21M16 -8V0',2)))
          +detail('M38 281H605M69 199H152V207M77 122H551M77 126H551')
          +hidden('M60 231V261M580 162V261M350 205V274M288 205V274')
          +guide('M61 249H287M350 249H580')+person(113,200,45))
        +word(298,63,'Auditorium')+word(303,279,'Support')
    },
    'cuenca/0':{
      name:'New Cathedral',kind:'Roof plan',after:1,anchor:'unfinished towers',
      source:['Catedral de la Inmaculada · Architectural Cuenca','https://architecturalcuenca.com/2020/06/03/new-cathedral-cathedral-of-the-immaculate-conception/'],
      title:'Three domes behind the towers',
      alt:'Three drums line the long axis of the church. Two towers frame the entrance on the park side.',
      caption:'The towers stand across the view from Parque Calderón. Move along Santa Ana and the three drums separate against the sky.',
      draw:h=>cut('M38 61H468V246H38Z',paper)
        +detail('M38 90H428M38 218H428M40 95H425M40 213H425')
        +repeat(3,i=>group('translate('+(104+115*i)+' 153)',cut(polygon(12,0,0,49),wash,2)+circle(0,0,42,2,ink)+around(12,0,0,()=>detail('M9 0H42'))+circle(0,0,9,2,accent,paper)))
        +mirrorY(()=>cut('M405 62H464V113H405Z',h,2.5))
        +axis('M14 153H575')+line('M495 49V261M527 49V261',1.8,fine)
        +guide('M559 153L406 111M559 153L406 194')+dot(559,153,5,accent)
        +word(211,37,'Santa Ana')+word(543,128,'Park')+leader(398,262,433,225)+word(358,284,'Towers')
    },

    'cuenca/1':{
      source:["El Barranco · Universidad del Azuay","https://dspace.uazuay.edu.ec/bitstream/datos/12073/1/17600.pdf"],
      name:'El Barranco',kind:'Hillside section',after:1,anchor:'retaining wall',study:'barranco',
      title:'Two storeys become five',
      alt:'A hillside house shows two storeys above the upper street and three more below, opening towards the river.',
      caption:'In this example the street entrance is on the fourth of five floors. Match the roof from the opposite bank, then count down to the Tomebamba.',
      draw:h=>study('barranco',h,
          line('M205 73H421M196 60L312 32L432 60M211 72V145M215 66L312 44L413 66M415 73V275M220 159H420M227 159V188H420M276 195V229H419M324 237V271H420M421 110H452M421 152H452',2)
          +detail('M312 38V66M205 103H421M205 146H421M30 158H215M477 298H617')
          +repeat(5,i=>group(`translate(0 ${i*42})`,detail('M422 92H449M429 92v17M436 92v17M443 92v17M421 114H449M393 88h14')+hidden('M457 109h71')+level(490,109)))
          +person(164,150,33)+person(358,109,33))
        +word(111,88,'Street')+word(481,282,'River')
    },
    'cuenca/3':{
      source:["Municipal plans · DAYA, figs. 18–19","https://dayajournal.uazuay.edu.ec/index.php/daya/es/article/download/286/386/577#page=20"],
      name:'Palacio Municipal',kind:'Block plan',after:2,anchor:'five blocks',
      title:'Five pieces of a town hall',
      alt:'The tower occupies one end of the Mariscal Sucre frontage. Beyond it two wings run back from the street on either side of an open space.',
      caption:'Find the hatched tower at the end of the arcade. The two arms behind the long street frontage are hard to see from Parque Calderón.',
      // The public arcade and interior court follow figures 18 and 19 in DAYA.
      draw:h=>cut('M101 35H182V161H101ZM321 48H380V143H321Z')
        +cut('M101 161H182V235H101Z',h)+guide('M101 161H182V235H101Z')
        +cut('M182 143H211L224 128Q252 135 281 128L294 143H321V235H182Z')
        +cut('M321 143H453V235H321Z',paper)
        +line('M101 59H182M107 80H182M101 112H182M129 112V161M143 35V59M166 80V112M144 124H181M321 123H380M321 133H380M101 160H185M182 184H321M321 160H436V215H322M101 215H453',2)
        +detail('M177 83H185V111H177M182 95C279 150 273 48 321 48M73 35V246H468V122M80 247H468M479 140V246M112 159V235M120 159V235M129 159V235M137 159V235M146 159V235M154 159V235M163 159V235M171 159V235')
        +repeat(3,i=>repeat(2,j=>dot(336+j*29,68+21*i,2.8,ink)))
        +repeat(4,i=>repeat(3,j=>dot(345+i*27,169+j*22,2.7,ink)))
        +repeat(13,i=>dot(109+28*i,232,3.8,ink))
        +leader(67,133,126,185)+word(65,118,'Tower')+word(270,279,'Mariscal Sucre')
        +group('rotate(-90 536 152)',word(536,152,'Benigno Malo'))
    },
    'cuenca/5':{
      name:'Old Cathedral',kind:'Floor plan',after:1,anchor:'side chapels',
      source:['Cuenca · Guía de arquitectura, no. 17','https://www.juntadeandalucia.es/fomentoyvivienda/estaticas/sites/consejeria/areas/arquitectura/fomento/guias_arquitectura/adjuntos_ga/Cuenca_e.pdf#page=34'],
      title:'Small rooms off a long nave',
      alt:'Three deep chapels adjoin the nave on one side. The sanctuary projects beyond the aisles at the left.',
      caption:'From the entrance at the right, follow the line of columns. A chapel has three walls of its own. Its fourth side opens to the aisle.',
      draw:h=>cut('M28 117H178V88H206V31H411V58H509V95H568V226H452V239H337V225H287V265H173V204H28Z',paper)
        +cut('M212 42H266V118H212ZM278 42H335V118H278ZM347 42H400V118H347Z',wash,2.4)
        +line('M183 225H269V254H183Z',2.4)
        +line('M28 120H174V205H28M173 121H552M173 205H550M413 69H480V120M507 122V212M210 32V23H492L487 55M177 118V205',3)
        +detail('M173 139H541M173 189H541M169 134H541M169 194H541M191 212H524')
        +repeat(5,i=>group('translate('+(195+i*71)+' 0)',dot(0,139,5,ink)+dot(0,189,5,ink)+hidden('M0 139V189')))
        +repeat(3,i=>line('M'+(220+67*i)+' 118h38',5,paper))
        +axis('M40 164H569')+word(335,173,'Nave')+word(104,171,'Altar')+word(110,69,'Chapels')+leader(170,64,237,80)
    },
    'cuenca/6':{
      source:["Cultural centre plan · DAYA, fig. 21","https://dayajournal.uazuay.edu.ec/index.php/daya/es/article/download/286/386/577#page=22"],
      name:'Casa de la Cultura',kind:'Street section',after:1,anchor:'enclosed bridge',study:'skybridge',
      title:'Two ways across the street',
      alt:'An enclosed footbridge joins buildings on opposite sides of Presidente Córdova. Traffic passes underneath.',
      caption:'One journey runs along Presidente Córdova, the other at right angles to it. They cross at different heights.',
      draw:h=>study('skybridge',h,
          cut('M36 88H196V275H187V97H45V275H36ZM444 121H604V275H595V130H453V275H444Z',h,2)
          +repeat(2,i=>line(`M45 ${156+i*45}H187M453 ${156+i*45}H595`,2))
          +detail('M196 159H444M196 186H444M196 201H444M45 109H187M45 257H187M453 257H595M281 252H295V257H281ZM345 252H359V257H345ZM305 259H335M320 229V245')
          +person(336,196,33)+person(162,274,33)
          +hidden('M217 205V277M423 205V277'))
        +word(300,70,'Footbridge')+word(301,278,'Presidente Córdova')
    },
    'latacunga/1':{
      source:["Molinos de Monserrat · ViajandoX","https://ec.viajandox.com/latacunga/molinos-de-monserrat-A2892"],
      name:'Molinos de Monserrat',kind:'Mill section',after:1,anchor:'channel',
      title:'A fall of water beneath the floor',
      alt:'A high water channel drops into a vaulted space below the mill. A lower channel takes the water away.',
      caption:'The useful distance is vertical. Compare the height of the incoming channel with the water leaving below. The machinery is omitted.',
      draw:h=>cut('M24 176H175L221 241H576V273H24Z',h)
        +cut('M147 148V60H445V231H410V193Q300 75 190 193V148ZM165 68H427V111H165Z',h)
        +line('M127 65L293 22L464 65M148 116H445M179 187Q300 53 421 187V231',2.6)
        +detail('M143 67L293 29L450 67M293 30V60M189 57L220 46L250 60L293 30L337 60L367 46L401 57M24 169H162M221 236H570')
        +line('M23 162H162Q193 162 214 215L245 230H568',4,accent)
        +guide('M181 176L199 173L193 155M538 217L557 230L538 243')
        +level(103,162)+level(469,230)+person(354,111,36)
        +word(75,139,'Inlet')+word(507,200,'Outlet')
    }
  }
  // Keep the longer plates out of the travel booklet’s narrow columns.
  const atlas={
    'bogota/2':'Section D and fountain levels', 'cuenca/6':'Upper floor and bridge section',
    'cuenca/3':'Ground floor and site plan', 'barranquilla/5':'Nave on the site plan',
    'quito/4':'Structural plan and section', 'san-agustin/0':'Uyumbe excavation and section',
    'bogota/3':'Archive plan and section A', 'bogota/4':'First floor and cut B',
    'medellin/1':'Terrace and section B', 'quito/6':'Theatre site plan',
    'bogota/0':'Three towers and slab cut', 'bogota/1':'Courts at +503.60',
    'zipaquira/0':'Mine galleries and naves','filandia/1':'Calle 7 and street section',
    'salento/0':'Street plan and thresholds','manizales/1':'Roof and truss section',
    'medellin/2':'Roof clusters and section B','medellin/7':'Plan and auditorium cut',
    'cartagena/0':'Fort and hill section','cartagena/1':'Vaults along the wall',
    'ciudad-perdida/0':'Survey and terrace section','mompox/2':'Square and balcony',
    'quito/0':'Church plan and crossing','quito/1':'Stair plan and section',
    'cuenca/0':'Nave and longitudinal section','cuenca/1':'Riverbank and street level',
    'cuenca/5':'Nave and chapels','latacunga/1':'Watercourses and mill section'
  }
  for(const [key,entry] of Object.entries(pages)){
    entry.atlas=atlas[key]
    const drawing=entry.draw, id='cut-'+key.replace('/','-')
    entry.draw=()=>{
      const url=`url(#${id})`, content=drawing(url)
      return sheet+(content.includes(url)?hatch(id):'')+content
    }
    entry.architecture=true
  }
  return pages
}
