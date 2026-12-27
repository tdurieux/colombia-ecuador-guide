// Destination, sight and activity scripts. completeAudioGuides adds chapters from the local guide text.
// Lazy-loaded alongside guides.js; recordings are generated from these chapters by scripts/generate-audio.py.
// Avenida Jiménez and the passage about the covered river share the
// modern street alignment. Simplified from OpenFreeMap / OpenMapTiles,
// © OpenStreetMap contributors.
const jimenezLine = [[4.60218, -74.0777], [4.60212, -74.07662], [4.60226, -74.07539], [4.60226, -74.07509],
  [4.60221, -74.07478], [4.60209, -74.07445], [4.60140, -74.07339], [4.60089, -74.07248],
  [4.60062, -74.07109], [4.60063, -74.07092], [4.60081, -74.07039], [4.60087, -74.07000],
  [4.60088, -74.06959], [4.60093, -74.06923]];
const AUDIO = {
  types: {"city":{"label":"City audio guide","sections":["Landscape","Settlement","Economy","Urban change","Architecture","Contemporary city"]},"walk":{"label":"Audio walk","sections":["A bridge beneath the crossing","Who paid to bury a river?","The avenue and the railway","A river drawn in section"]},"town":{"label":"Town audio guide","sections":["First impression","What built this town","Craft, streets & materials","Living tradition"]},"nature":{"label":"Landscape audio guide","sections":["How the land formed","Climate, plants & wildlife","People on this land","On the trail"]},"coast":{"label":"Coast & island audio guide","sections":["Sea & island origins","Marine & coastal life","Island communities","Moving by water"]},"archaeology":{"label":"Ancient site audio guide","sections":["The builders & their world","Engineering & stonework","Rediscovery & living heritage","Walking the site"]},"architecture":{"label":"Architecture audio guide","sections":["Stand outside","Who built it & why","Structure, materials & light","Details to notice"]},"sacred":{"label":"Sacred building audio guide","sections":["Approach & facade","Faith, power & builders","Inside the space","Close-up details"]},"fort":{"label":"Fortress audio guide","sections":["Strategic position","Sieges, empire & labour","How the defences worked","Walk the ramparts"]},"museum":{"label":"Museum audio guide","sections":["The house & the mission","History of the collection","Reading the objects","Pacing your visit"]},"plaza":{"label":"Civic space audio guide","sections":["Reading the space","History underfoot","Facades & edges","Light & street life"]},"ancient":{"label":"Monument audio guide","sections":["Arrival & setting","Society & ritual","Stonework & alignment","Among the stones"]},"landmark":{"label":"Landmark audio guide","sections":["Scale & first view","How the landscape formed","People and the landscape","Experiencing it"]}},
  // [scene:key] at a paragraph start links its first words to a photo and map point.
  // Without ll, the point comes from the sight referenced by the photo key.
  scenes: {
    bgaCity: {name: "Bucaramanga from Cacique", photo: "bucaramanga", ll: [7.102, -73.107]},
    bgaRovira: {name: "Parque García Rovira", photo: "bucaramanga", index: 1, ll: [7.11692, -73.13008]},
    bgaSantander: {name: "Parque Santander", photo: "audio/bga-santander", ll: [7.11964, -73.12285]},
    bgaBridge: {name: "Viaducto de la Novena", photo: "audio/bga-bridge", ll: [7.10829, -73.12983]},
    bgaCables: {name: "Central stays on the viaduct", photo: "audio/bga-cables", ll: [7.10829, -73.12983]},
    ltSquare: {name: "Parque Vicente León", photo: "latacunga", ll: [-0.93368, -78.61506]},
    ltCathedral: {name: "Latacunga Cathedral", photo: "audio/lt-cathedral", ll: [-0.93437, -78.615]},
    ltSchool: {name: "Colegio Vicente León", photo: "audio/lt-school", ll: [-0.93411, -78.61652]},
    ltHouse: {name: "Casa de los Marqueses de Miraflores", photo: "latacunga", index: 1, ll: [-0.93097, -78.61513]},
    uioTerminal: {name: "Mariscal Sucre International Airport", photo: "tababela", ll: [-0.12444, -78.36018]},
    uioRunway: {name: "Tababela runway under construction", photo: "audio/uio-runway", ll: [-0.12744, -78.35536]},
    uioVillage: {name: "Tababela village square", photo: "tababela", index: 1, ll: [-0.1848, -78.3447]},
    uioPark: {name: "Parque Bicentenario, Quito", photo: "audio/uio-park", ll: [-0.14114, -78.48821]},
    mincaCoffee: {name: "Coffee farms in the Sierra Nevada", photo: "audio/minca-coffee", ll: [11.1236, -74.0903]},
    rinconRoots: {name: "Mangroves near Cartagena · comparison", photo: "rosario/1", ll: [9.7668, -75.6411], sightName: "Rincón del Mar"},
    caliChapel: {photo: "audio/cali-chapel", name: "Capilla de San Antonio", ll: [3.44751, -76.54193]},
    caliVarela: {photo: "audio/cali-niche", name: "Plaza Jairo Varela", ll: [3.4558, -76.531]},
    caliBells: {name: "Brickwork at San Antonio", photo: "audio/cali-bells", ll: [3.44751, -76.54193]},
    guajiraHarvest: {name: "Harvesting salt in Manaure", photo: "audio/manaure-harvest", ll: [11.76309, -72.51422]},
    guajiraHammocks: {name: "Hammocks at Cabo de la Vela", photo: "audio/cabo-hammocks", ll: [12.198, -72.146]},
    mincaBird: {name: "Black-headed tanager in Minca", photo: "minca", ll: [11.143, -74.117]},
    mincaForest: {name: "Woodland around Minca", photo: "minca", index: 1, ll: [11.143, -74.117]},
    rinconVillage: {name: "Rincón del Mar", photo: "rincon-del-mar", ll: [9.7668, -75.6411]},
    rinconBeach: {name: "The beach at Rincón del Mar", photo: "rincon-del-mar", index: 1, ll: [9.7668, -75.6411]},
    paloBeach: {name: "Palomino beach", photo: "palomino", ll: [11.257, -73.56]},
    paloRiver: {name: "Palomino River", photo: "palomino", index: 1, ll: [11.25926, -73.57327]},
    caliSkyline: {name: "Central Cali", photo: "cali", ll: [3.4516, -76.532]},
    caliBulevar: {name: "Bulevar del Río", photo: "cali", index: 1, ll: [3.4537, -76.5327]},
    guajiraSea: {name: "The coast at Cabo de la Vela", photo: "la-guajira", ll: [12.198, -72.146]},
    guajiraCabo: {name: "Cabo de la Vela", photo: "la-guajira", index: 1, ll: [12.198, -72.146]},
    "monserrate": {"name": "Monserrate", "photo": "bogota/7"},
    "jaboque": {"name": "Humedal Jaboque", "photo": "audio/jaboque", "ll": [4.7205, -74.1395], "radius": 0.006},
    "bolivar": {"name": "Plaza de Bolívar", "photo": "bogota/6"},
    "eje": {"name": "Eje Ambiental", "photo": "bogota/9"},
    "teusaquillo": {"name": "Teusaquillo", "photo": "audio/teusaquillo", "ll": [4.625, -74.072]},
    "bogotazo": {"name": "Bogotá, April 1948", "photo": "audio/bogotazo", "ll": [4.602, -74.073]},
    "humboldt": {name: "Humboldt’s section of the Andes", photo:"audio/humboldt", contain:true, ll:[-1.4692,-78.8175]},
    "quitoSchool": {name: "Virgen de Quito · Quito School", photo:"audio/quito-school", contain:true, ll:[-0.2202,-78.5153]},
    "balcony": {"name": "Corner balcony, Filandia", "photo": "audio/filandia-corner", "ll": [4.67477, -75.65809]},
    "parqueStairs": {name: "Torres del Parque · Garden stair", photo: "audio/parque-stairs", subject: "bogota/0", contain: true},
    "parqueLanding": {name: "Torres del Parque · Landing", photo: "audio/parque-landing", subject: "bogota/0", contain: true},
    "torres": {"name": "Torres del Parque", "photo": "bogota/0"},
    "garcia": {"name": "Centro Cultural Gabriel García Márquez", "photo": "bogota/1"},
    "cable": {"name": "TransMiCable · Ciudad Bolívar", "photo": "audio/cable", "ll": [4.553, -74.149]},
    "terraces": {"name": "Torres del Parque · Terraces", "photo": "bogota", "ll": [4.61335, -74.06743]},
    "septima": {"name": "View from Carrera Séptima", "photo": "audio/septima", "ll": [4.61297, -74.06952]},
    "towers": {"name": "Torres del Parque · Brickwork", "photo": "audio/towers", "ll": [4.61335, -74.06743]},
    "avenida": {"name": "Avenida Jiménez", "photo": "audio/avenida", "ll": [4.602, -74.069]},
    "crossing": {"name": "Carrera Séptima at Avenida Jiménez", "photo": "bogota/9", "ll": [4.6014, -74.07339]},
    // Sight coordinates and street junctions checked against OpenFreeMap / © OpenStreetMap contributors.
    "chipre": {"name": "Chipre", "photo": "audio/chipre", "ll": [5.07699, -75.52781]},
    "manizales": {"name": "Historic centre · Manizales", "photo": "audio/manizales", "ll": [5.068, -75.517]},
    "manizales-panorama": {"name": "Manizales", "photo": "audio/manizales-panorama", "ll": [5.0675, -75.51]},
    "old-church": {"name": "The first cathedral of Manizales", "photo": "audio/old-church", "ll": [5.0677, -75.5174]},
    "herveo": {"name": "Torre de Herveo", "photo": "manizales/2", "ll": [5.05616, -75.48636]},
    "manizales-cathedral": {"name": "Manizales Cathedral", "photo": "manizales/4"},
    "manizales-plaza": {"name": "Plaza de Bolívar · Cathedral", "photo": "manizales", "ll": [5.0677, -75.5174], "index": 1},
    "dusk": {"name": "Manizales at dusk", "photo": "manizales", "ll": [5.0675, -75.51]},
    "river": {"name": "Medellín River · Poblado station", "photo": "audio/river", "ll": [6.212, -75.578]},
    "berrio": {"name": "Parque Berrío", "photo": "audio/berrio", "ll": [6.2497, -75.5681]},
    "bello": {"name": "Bello", "photo": "audio/bello", "ll": [6.335, -75.558]},
    "metrocable": {"name": "Metrocable · Line K", "photo": "medellin/0"},
    "explora": {"name": "Parque Explora", "photo": "medellin/6"},
    "moravia": {"name": "Moravia", "photo": "medellin/7", "ll": [6.27627, -75.56458]},
    "comuna": {"name": "Comuna 13", "photo": "medellin/3"},
    "walls": {"name": "City walls · Cartagena", "photo": "audio/walls", "ll": [10.4301, -75.5465]},
    "skyline": {"name": "Cartagena skyline", "photo": "cartagena", "ll": [10.411, -75.554]},
    "clock": {"name": "Torre del Reloj", "photo": "cartagena/2"},
    "claver": {"name": "San Pedro Claver", "photo": "cartagena/4"},
    "bovedas": {"name": "Las Bóvedas", "photo": "cartagena/1"},
    "felipe": {"name": "Castillo de San Felipe", "photo": "cartagena/0"},
    "trinidad": {"name": "Plaza de la Trinidad · Getsemaní", "photo": "cartagena/9"},
    "domes": {"name": "Domes of the historic centre", "photo": "cartagena", "ll": [10.423, -75.551], "index": 1},
    "bay": {"name": "Santa Marta Bay", "photo": "santa-marta", "ll": [11.244, -74.215]},
    "taganga": {"name": "Taganga", "photo": "santa-marta/4"},
    "minca": {"name": "Minca", "photo": "santa-marta/6", "ll": [11.143, -74.117]},
    "customs": {"name": "Casa de la Aduana", "photo": "santa-marta/0"},
    "teyuna": {"name": "Teyuna · Ciudad Perdida", "photo": "ciudad-perdida", "ll": [11.038, -73.925]},
    "novios": {"name": "Parque de los Novios", "photo": "santa-marta/3", "ll": [11.2422, -74.2133]},
    "santa-cathedral": {"name": "Santa Marta Cathedral", "photo": "santa-marta/2"},
    "quinta": {"name": "Quinta de San Pedro Alejandrino", "photo": "audio/quinta", "ll": [11.2282, -74.17766]},
    "altar": {"name": "Altar de la Patria", "photo": "santa-marta/1", "ll": [11.228, -74.179]},
    "railway": {"name": "Santa Marta Railway · Historical document", "photo": "audio/railway", "ll": [11.25, -74.212]},
    "rodadero": {"name": "El Rodadero", "photo": "audio/rodadero", "ll": [11.20145, -74.228]},
    "malecon": {"name": "Gran Malecón", "photo": "audio/malecon", "ll": [11.02583, -74.79861]},
    "bocas": {"name": "Bocas de Ceniza", "photo": "audio/bocas", "ll": [11.105, -74.85]},
    "aduana": {"name": "La Aduana · Barranquilla", "photo": "audio/aduana", "ll": [10.988, -74.775]},
    "pier": {"name": "Puerto Colombia", "photo": "audio/pier", "ll": [10.989, -74.961]},
    "prado": {"name": "El Prado", "photo": "barranquilla/4", "ll": [10.99868, -74.80019]},
    "carnival": {"name": "Carnival · Vía 40", "photo": "barranquilla/2", "ll": [11.015, -74.789]},
    "tradicion": {"name": "Gran Parada de Tradición", "photo": "barranquilla/1", "ll": [11.015, -74.789]},
    "barrio": {"name": "Museo del Carnaval · Barrio Abajo", "photo": "barranquilla/6", "ll": [10.99284, -74.78767]},
    "quito-street": {"name": "Calle Venezuela", "photo": "audio/quito-street", "ll": [-0.218, -78.512]},
    "quito": {"name": "Quito panorama", "photo": "quito", "ll": [-0.216, -78.51], "index": 1},
    "grande": {"name": "Plaza Grande", "photo": "quito", "ll": [-0.22, -78.512]},
    "francisco": {"name": "San Francisco", "photo": "quito/1"},
    "compania": {"name": "La Compañía de Jesús", "photo": "quito/0"},
    "panecillo": {"name": "El Panecillo", "photo": "audio/panecillo", "ll": [-0.22861, -78.5186]},
    "inaquito": {"name": "Iñaquito skyline", "photo": "quito/8", "ll": [-0.181, -78.484]},
    "ciespal": {"name": "CIESPAL", "photo": "quito/4", "ll": [-0.19241, -78.48278]},
    "alabado": {"name": "Casa del Alabado", "photo": "quito/7"},
    "carolina": {"name": "Parque La Carolina", "photo": "audio/carolina", "ll": [-0.181, -78.484]},
    "crespo": {"name": "Casa Remigio Crespo Toral", "photo": "cuenca/7"},
    "barranco": {"name": "El Barranco", "photo": "cuenca/1", "ll": [-2.902, -79.006]},
    "tomebamba": {"name": "Río Tomebamba", "photo": "cuenca", "ll": [-2.902, -79.006], "index": 1},
    "turi": {"name": "Mirador de Turi", "photo": "cuenca/9", "ll": [-2.92232, -79.01007]},
    "pumapungo": {"name": "Pumapungo", "photo": "cuenca/2"},
    "old-cathedral": {"name": "Old Cathedral", "photo": "cuenca/5"},
    "new-cathedral": {"name": "New Cathedral", "photo": "cuenca/0"},
    "cuenca": {"name": "Historic centre · Cuenca", "photo": "cuenca", "ll": [-2.898, -79.005]},
    "hat": {"name": "Toquilla straw hat", "photo": "cuenca/4"},
    "municipal": {"name": "Palacio Municipal", "photo": "cuenca/3"},
  },
  // Map details within a photo scene. Radii are in degrees of latitude.
  // An axis is illustrative, not a reconstruction of a historical route.
  features: {
    bgaCentre: {name: "Bucaramanga", ll: [7.12, -73.12]},
    ltHall: {name: "Palacio Municipal de Latacunga", ll: [-0.93377, -78.61429]},
    uioBaseline: {name: "Oyambaro survey marker", ll: [-0.20165, -78.32605]},
    mincaTown: {name: "Minca", ll: [11.143, -74.117]},
    mincaDorado: {name: "El Dorado reserve", ll: [11.0993, -74.0704]},
    mincaPort: {name: "Santa Marta", ll: [11.244, -74.215]},
    mincaVictoria: {name: "Hacienda La Victoria", ll: [11.12276, -74.09483]},
    rinconOnofre: {name: "San Onofre", ll: [9.7371, -75.5248]},
    rinconMucura: {photo: "audio/mucura", name: "Isla Múcura", ll: [9.78178, -75.87252]},
    paloTown: {name: "Palomino", ll: [11.246, -73.56]},
    paloMouth: {name: "Mouth of the Palomino River", ll: [11.25926, -73.57327]},
    paloSalvador: {photo: "audio/san-salvador", name: "San Salvador River", ll: [11.25119, -73.53095]},
    caliErmita: {name: "La Ermita", ll: [3.45399, -76.53202]},
    caliOrtiz: {name: "Puente Ortiz", ll: [3.45373, -76.53268]},
    caliWalk: {name: "Bulevar del Río", ll: [3.4537, -76.5327]},
    guajiraRio: {name: "Riohacha", ll: [11.544, -72.907]},
    guajiraSalt: {photo: "audio/manaure", name: "Salinas de Manaure", ll: [11.76309, -72.51422]},
    guajiraCape: {name: "Cabo de la Vela", ll: [12.19784, -72.14586]},
    botanical: { name: "Jardín Botánico de Medellín", ll: [6.2709, -75.564] },
    guadalupe: { name: "Cerro de Guadalupe", ll: [4.59194, -74.0544], radius: .018 },
    bogotaRiver: { name: "Río Bogotá · Western savanna", ll: [4.727, -74.164], radius: .05 },
    eldorado: { name: "El Dorado Airport", ll: [4.7016, -74.1469], radius: .025 },
    plaza: { name: "Plaza de Bolívar", ll: [4.59806, -74.0758], radius: .0015 },
    cathedral: { name: "Catedral Primada", ll: [4.59796, -74.07524] },
    justice: { name: "Palacio de Justicia", ll: [4.59889, -74.0756] },
    capitol: { name: "Capitolio Nacional", ll: [4.5975, -74.07639] },
    lievano: { name: "Palacio Liévano · City Hall", ll: [4.59842, -74.07654] },
    // Simplified from OpenFreeMap / OpenMapTiles, © OpenStreetMap contributors.
    // The two street lines and the Gaitán pin share the same intersection.
    septimaAxis: { name: "Carrera Séptima", ll: [4.59955, -74.07454],
      line: [[4.59828, -74.07542], [4.59838, -74.07529], [4.59955, -74.07454], [4.60088, -74.07374],
        [4.60140, -74.07339], [4.60166, -74.07319], [4.60261, -74.07265], [4.60445, -74.07189], [4.60557, -74.07148]] },
    jimenez: { name: "Avenida Jiménez", ll: [4.60140, -74.07339],
      line: jimenezLine },
    bogotaSF: { name: "Río San Francisco · Eje Ambiental", ll: [4.60088, -74.06959], line: jimenezLine },
    victorino: { name: "San Victorino", ll: [4.60104, -74.07735] },
    sabana: { name: "Estación de La Sabana", ll: [4.60728, -74.08322], radius: .006 },
    chapinero: { name: "Chapinero · Plaza de Lourdes", ll: [4.64944, -74.0625], radius: .012 },
    northAxis: { name: "Centre to Chapinero · Growth axis", ll: [4.626, -74.068], axis: true,
      line: [[4.59806, -74.0758], [4.626, -74.068], [4.64944, -74.0625]] },
    gaitan: { name: "Carrera Séptima at Avenida Jiménez", ll: [4.60140, -74.07339] },
    pilot: { name: "1950 pilot plan · Proposed civic centre", ll: [4.59806, -74.0758], radius: .005 },
    bullring: { name: "Plaza de Santamaría", ll: [4.61305, -74.06806] },
    park: { name: "Parque de la Independencia", ll: [4.6115, -74.068] },
    ciudad: { name: "Ciudad Bolívar", ll: [4.55, -74.155], radius: .018 },
    transmi: { name: "TransMiCable", ll: [4.55444, -74.14816],
      line: [[4.55007, -74.15840], [4.55023, -74.15057], [4.55444, -74.14816], [4.56917, -74.13970]] },
    tunal: { name: "Portal El Tunal", ll: [4.56917, -74.13970], radius: .005 },
    // Local details from OpenFreeMap / OpenMapTiles, © OpenStreetMap contributors.
    // Zipaquirá Salt Cathedral
    sal: { name: "Parque de la Sal", photo: "zipaquira/7", radius: 0.005 },
    saltCathedral: { name: "Catedral de Sal", photo: "zipaquira/0", radius: 0.003 },
    comuneros: { name: "Plaza de los Comuneros", photo: "zipaquira/5" },
    zipTrinidad: { name: "Catedral de la Santísima Trinidad", photo: "zipaquira/6" },
    // Santa Rosa de Cabal
    santaMarket: { name: "Plaza de Mercado", photo: "santa-rosa/5" },
    santaRosa: { name: "Santa Rosa de Cabal", ll: [4.86508, -75.62119], radius: 0.012 },
    bibliotecaBarco: { name: "Biblioteca Virgilio Barco", ll: [4.6568, -74.0884] },
    bibliotecaSavio: { name: "Parque Biblioteca Santo Domingo Savio", ll: [6.2947, -75.5442] },
    victorias: { name: "Nuestra Señora de las Victorias", ll: [4.86459, -75.62109] },
    santaPools: { name: "Termales de Santa Rosa", photo: "santa-rosa/2", radius: 0.004 },
    sanVicente: { name: "Termales San Vicente", photo: "santa-rosa/0", radius: 0.006 },
    // Filandia
    filParque: { name: "Parque Central", photo: "filandia/0", radius: 0.0015 },
    filCentro: { name: "Centro de Filandia", photo: "filandia/0", radius: 0.005 },
    filIglesia: { name: "María Inmaculada", photo: "filandia/4", radius: 0.0015 },
    filCalle7: { name: "Calle 7 · Tiempo Detenido", photo: "filandia/1", radius: 0.0015,
      line: [[4.67469, -75.65767], [4.67518, -75.65798], [4.67525, -75.65799], [4.67669, -75.65884], [4.67706, -75.65904]] },
    filCarrera9: { name: "Carrera 9", ll: [4.6775, -75.65834], radius: 0.0015,
      line: [[4.67706, -75.65904], [4.6775, -75.65834], [4.67807, -75.65779]] },
    filMirador: { name: "Mirador del Tiempo Detenido", photo: "filandia/3", radius: 0.0015 },
    filCarrera4: { name: "Carrera 4", ll: [4.67231, -75.65991], radius: 0.002,
      line: [[4.67395, -75.6572], [4.67338, -75.65812], [4.67316, -75.65851], [4.67231, -75.65991], [4.67147, -75.66129], [4.67084, -75.66149], [4.67044, -75.66177], [4.67016, -75.66211]] },
    filSanJose: { name: "Barrio San José", photo: "filandia/2", radius: 0.004 },
    filBejuco: { name: "Bejuco al Canasto", photo: "filandia/5" },
    filBarbas: { name: "Barbas Bremen", photo: "filandia/6", radius: 0.035 },
    filCanyon: { name: "Cañón del río Barbas", ll: [4.71416, -75.68769], radius: 0.025 },
    // Salento
    salentoPlaza: { name: "Plaza de Bolívar", photo: "salento/2" },
    explanacion: { name: "La Explanación", ll: [4.64714, -75.58623], radius: .005 },
    salentoReal: { name: "Carrera 6 · Calle Real", photo: "salento/0", radius: 0.0015,
      line: [[4.637745, -75.569656], [4.638521, -75.568412], [4.638911, -75.567768]] },
    altoCruz: { name: "Mirador Alto de la Cruz", photo: "salento/3" },
    boquia: { name: "Boquía", photo: "salento/5", radius: 0.008 },
    salentoCarmen: { name: "Nuestra Señora del Carmen", photo: "salento/4" },
    ocaso: { name: "Finca El Ocaso", photo: "salento/1", radius: 0.005 },
    // Valle de Cocora
    quindioRiver: { name: "Río Quindío", photo: "cocora/1", radius: 0.013 },
    acaime: { name: "Acaime", photo: "cocora/2", radius: 0.006 },
    montana: { name: "Finca La Montaña", photo: "cocora/3", radius: 0.006 },
    palmas: { name: "Bosque de Palmas", photo: "cocora/0", radius: 0.006 },
    // Riosucio
    ingruma: { name: "Cerro Ingrumá", photo: "riosucio/4", radius: 0.011 },
    sanSebastian: { name: "San Sebastián", photo: "riosucio/1" },
    rioUpper: { name: "Iglesia de San Sebastián", ll: [5.42135, -75.70465] },
    parishSquares: { name: "San Sebastián and La Candelaria", ll: [5.42084, -75.70334], radius: .0016 },
    rioLower: { name: "Iglesia de La Candelaria", ll: [5.42002, -75.70201] },
    candelariaRio: { name: "La Candelaria", photo: "riosucio/3" },
    // Guatapé and the Peñol rock
    penol: { name: "Piedra del Peñol", photo: "guatape/0", radius: 0.005 },
    recuerdo: { name: "Calle del Recuerdo", photo: "guatape/1" },
    zocalos: { name: "Plazoleta de los Zócalos", photo: "guatape/5" },
    guatapeCarmen: { name: "Nuestra Señora del Carmen", ll: [6.23409, -75.16119] },
    guatapeMalecon: { name: "Malecón", photo: "guatape/3", radius: 0.005 },
    // Jardín and Jericó
    jardinPlaza: { name: "Plaza de Jardín", photo: "jardin/0" },
    jardinCulture: { name: "Casa de la Cultura", ll: [5.59852, -75.81949] },
    jardinChurch: { name: "Basílica de la Inmaculada Concepción", ll: [5.5987, -75.81854] },
    garrucha: { name: "La Garrucha", photo: "jardin/2", radius: 0.003,
      line: [[5.59422, -75.81895], [5.59168, -75.82013]] },
    esplendor: { name: "Cueva del Esplendor", photo: "jardin/3", radius: 0.007 },
    rocas: { name: "Jardín de Rocas", photo: "jardin/1" },
    // Barichara
    saltoMico: { name: "Salto del Mico", photo: "barichara/7", radius: 0.005 },
    baricharaCatedral: { name: "Catedral de la Inmaculada Concepción", photo: "barichara/2" },
    baricharaBarbara: { name: "Santa Bárbara", photo: "barichara/5" },
    caminoReal: { name: "Camino Real", photo: "barichara/0", radius: 0.012 },
    guaneTown: { name: "Guane", photo: "barichara/6", radius: 0.008 },
    // Chicamocha canyon
    panachi: { name: "Panachi", photo: "chicamocha/1", radius: 0.009 },
    losSantos: { name: "Los Santos", ll: [6.7559, -73.10183], radius: 0.022 },
    jordan: { name: "Jordán", photo: "chicamocha/5", radius: 0.009 },
    chicaCable: { name: "Teleférico de Chicamocha", photo: "chicamocha/0", radius: 0.022 },
    // Islas del Rosario
    islaGrande: { name: "Isla Grande", ll: [10.177, -75.74], radius: 0.02 },
    encantada: { name: "Laguna Encantada", ll: [10.17856, -75.72806], radius: 0.004 },
    oceanario: { name: "San Martín de Pajarales", photo: "rosario/2", radius: 0.005 },
    orika: { name: "Orika", photo: "rosario/5", radius: 0.004 },
    tierraBomba: { name: "Tierra Bomba · Bay entrances", ll: [10.349, -75.566], radius: .052 },
    bocaGrandeMouth: { name: "Bocagrande · Northern entrance", ll: [10.389, -75.570], radius: .021 },
    bocachica: { name: "Bocachica", ll: [10.32364, -75.58107], radius: 0.008 },
    sanFernando: { name: "Fuerte de San Fernando", photo: "rosario/3", radius: 0.004 },
    playaBlanca: { name: "Playa Blanca", photo: "rosario/4", radius: 0.012 },
    // Ciudad Perdida (Teyuna)
    teyunaSite: { name: "Teyuna", photo: "ciudad-perdida/0", radius: 0.004 },
    buritaca: { name: "Río Buritaca", ll: [11.04676, -73.92345], radius: 0.014 },
    teyunaSteps: { name: "Escaleras de Teyuna", photo: "ciudad-perdida/1", radius: 0.003 },
    mutanzhi: { name: "Mutanzhi", photo: "ciudad-perdida/3", radius: 0.008 },
    mamey: { name: "El Mamey", ll: [11.18322, -73.82865], radius: 0.006 },
    // Tayrona National Park
    cristal: { name: "Playa Cristal", photo: "tayrona/5", radius: 0.007 },
    zaino: { name: "El Zaino", ll: [11.28186, -73.91465], radius: 0.006 },
    canaveral: { name: "Cañaveral", photo: "tayrona/4", radius: 0.009 },
    piedras: { name: "Nueve Piedras", photo: "tayrona/3", radius: 0.006 },
    arrecifes: { name: "Arrecifes", photo: "tayrona/2", radius: 0.006 },
    piscina: { name: "La Piscina", photo: "tayrona/0", radius: 0.006 },
    cabo: { name: "Cabo San Juan del Guía", photo: "tayrona/1", radius: 0.005 },
    concha: { name: "Bahía Concha", photo: "tayrona/6", radius: 0.014 },
    // Villa de Leyva
    leyvaPlaza: { name: "Plaza Mayor", photo: "villa-de-leyva/0" },
    leyvaCongress: { name: "Casa del Primer Congreso", ll: [5.63377, -73.52273] },
    leyvaMill: { name: "Molino La Mesopotamia", ll: [5.63586, -73.51888] },
    raquira: { name: "Ráquira", photo: "villa-de-leyva/2", radius: 0.01 },
    fosil: { name: "Museo El Fósil", photo: "villa-de-leyva/5" },
    terracota: { name: "Casa Terracota", photo: "villa-de-leyva/1" },
    acuna: { name: "Casa Museo Acuña", photo: "villa-de-leyva/7" },
    infiernito: { name: "El Infiernito", photo: "villa-de-leyva/6", radius: 0.004 },
    iguaque: { name: "Iguaque", photo: "villa-de-leyva/8", radius: 0.04 },
    // Leticia and Puerto Nariño
    puertoNarino: { name: "Puerto Nariño", ll: [-3.781, -70.365], radius: 0.012 },
    leticiaPort: { name: "Terminal Fluvial de Leticia", ll: [-4.2168, -69.94518], radius: 0.006 },
    leticiaBorder: { name: "Leticia · Tabatinga", ll: [-4.21915, -69.93562], radius: 0.01 },
    tarapoto: { name: "Lago Tarapoto", photo: "leticia/1", radius: 0.03 },
    parqueSantander: { name: "Parque Santander", photo: "leticia/5" },
    etnografico: { name: "Museo Etnográfico", photo: "leticia/6" },
    natutama: { name: "Fundación Natütama", photo: "leticia/4" },
    // San Andrés and Providencia
    providencia: { name: "Providencia", ll: [13.35, -81.374], radius: 0.055 },
    peak: { name: "The Peak", photo: "san-andres/3", radius: 0.009 },
    crabCay: { name: "Crab Cay", photo: "san-andres/1", radius: 0.003 },
    mcbean: { name: "McBean Lagoon", photo: "san-andres/0", radius: 0.017 },
    loma: { name: "La Loma", ll: [12.56339, -81.71616], radius: 0.008 },
    warwick: { name: "Fort Warwick", photo: "san-andres/4", radius: 0.004 },
    southwest: { name: "Southwest Bay", photo: "san-andres/5", radius: 0.009 },
    // Guatavita and Chingaza
    guatavitaLake: { name: "Laguna de Guatavita", photo: "guatavita/0", radius: 0.008 },
    siecha: { name: "Lagunas de Siecha", photo: "guatavita/3", radius: 0.012 },
    tomine: { name: "Embalse de Tominé", photo: "guatavita/4", radius: 0.075 },
    guatavitaTown: { name: "Guatavita", photo: "guatavita/1", radius: 0.009 },
    guasca: { name: "Guasca", ll: [4.866, -73.877], radius: 0.012 },
    // San Agustín
    agustinPark: { name: "Parque Arqueológico", photo: "san-agustin/0", radius: 0.01 },
    agustinPlaza: { name: "Parque Simón Bolívar", ll: [1.882, -76.2729] },
    lavapatas: { name: "Fuente de Lavapatas", photo: "san-agustin/1" },
    idolos: { name: "Alto de los Ídolos", photo: "san-agustin/2", radius: 0.005 },
    tablon: { name: "El Tablón", photo: "san-agustin/3", radius: 0.005 },
    chaquira: { name: "La Chaquira", ll: [1.90312, -76.26748], radius: 0.004 },
    estrecho: { name: "Estrecho del Magdalena", photo: "san-agustin/4", radius: 0.006 },
    // Tatacoa desert
    cuzco: { name: "El Cuzco", photo: "tatacoa/0", radius: 0.007 },
    hoyos: { name: "Los Hoyos", photo: "tatacoa/1", radius: 0.008 },
    xilopalos: { name: "Valle de los Xilópalos", photo: "tatacoa/3", radius: 0.014 },
    villavieja: { name: "Villavieja", ll: [3.21954, -75.21903], radius: 0.009 },
    paleo: { name: "Museo Paleontológico", photo: "tatacoa/4" },
    // Mompox
    albarrada: { name: "La Albarrada", photo: "mompox/1", radius: 0.004,
      line: [[9.23634, -74.41963], [9.23783, -74.42064], [9.23842, -74.42103], [9.23946, -74.42189], [9.24014, -74.42229], [9.24182, -74.42339], [9.24312, -74.42446]] },
    momConcepcion: { name: "Plaza de la Concepción", ll: [9.24159, -74.42344] },
    momReal: { name: "Calle Real del Medio", photo: "mompox/0", radius: 0.004,
      line: [[9.23643, -74.42091], [9.23738, -74.42147], [9.23794, -74.42176], [9.23895, -74.42251], [9.24053, -74.42417], [9.24111, -74.42466], [9.24183, -74.42507], [9.24451, -74.42618]] },
    momBarbara: { name: "Santa Bárbara", photo: "mompox/2" },
    momCemetery: { name: "Cementerio Municipal", photo: "mompox/3" },
    momMuelle: { name: "Muelle San Francisco", ll: [9.243, -74.4242], radius: 0.003 },
    // Sierra Nevada del Cocuy
    cocuyTown: { name: "El Cocuy", ll: [6.40767, -72.44575], radius: 0.009 },
    guican: { name: "Güicán", ll: [6.46168, -72.41199], radius: 0.009 },
    ritacuba: { name: "Ritacuba", photo: "cocuy/2", radius: 0.016 },
    pulpito: { name: "Púlpito del Diablo", photo: "cocuy/0", radius: 0.011 },
    grandeSierra: { name: "Laguna Grande de la Sierra", photo: "cocuy/1", radius: 0.012 },
    // Nuquí and Bahía Solano
    nuquiTown: { name: "Nuquí", photo: "nuqui/0", radius: 0.014 },
    tribuga: { name: "Golfo de Tribugá", ll: [5.783, -77.248], radius: 0.1 },
    bahiaSolano: { name: "Bahía Solano", photo: "nuqui/4", radius: 0.028 },
    utria: { name: "Utría", photo: "nuqui/3", radius: 0.042 },
    termales: { name: "Termales", photo: "nuqui/2", radius: 0.012 },
    // Otavalo and Cuicocha
    sanPablo: { name: "Lago San Pablo", photo: "otavalo/6", radius: 0.023 },
    cotacachiPeak: { name: "Volcán Cotacachi", ll: [0.36, -78.35], radius: 0.031 },
    cuicocha: { name: "Laguna de Cuicocha", photo: "otavalo/0", radius: 0.025 },
    ponchos: { name: "Plaza de los Ponchos", photo: "otavalo/1" },
    peguche: { name: "Peguche", photo: "otavalo/3", radius: 0.007 },
    cotacachiTown: { name: "Cotacachi", photo: "otavalo/4", radius: 0.007 },
    agosto: { name: "Avenida 10 de Agosto", ll: [0.29811, -78.266], radius: 0.003,
      line: [[0.29975, -78.26729], [0.2993, -78.26695], [0.29879, -78.26656], [0.29811, -78.266], [0.29557, -78.2641]] },
    quinchuqui: { name: "Quinchuquí", ll: [0.2532, -78.234], radius: 0.006 },
    // Cotopaxi
    cotopaxiPeak: { name: "Cotopaxi", photo: "cotopaxi/0", radius: 0.045 },
    ruminahui: { name: "Rumiñahui", ll: [-0.58595, -78.50798], radius: 0.02 },
    limpiopungo: { name: "Laguna Limpiopungo", photo: "cotopaxi/2", radius: 0.009 },
    joseRibas: { name: "Refugio José Ribas", photo: "cotopaxi/1", radius: 0.006 },
    pedregal: { name: "El Pedregal", ll: [-0.53286, -78.48352], radius: 0.018 },
    // Quilotoa
    quilotoaRim: { name: "Quilotoa", photo: "quilotoa/0", radius: 0.019 },
    toachi: { name: "Toachi", photo: "quilotoa/2", radius: 0.031 },
    isinlivi: { name: "Isinliví", photo: "quilotoa/3", radius: 0.01 },
    chugchilan: { name: "Chugchilán", photo: "quilotoa/4", radius: 0.01 },
    zumbahua: { name: "Zumbahua", photo: "quilotoa/6", radius: 0.01 },
    tigua: { name: "Tigua", photo: "quilotoa/7", radius: 0.018 },
    // Cajas National Park
    tresCruces: { name: "Tres Cruces", photo: "cajas/2", radius: 0.006 },
    luspa: { name: "Laguna Luspa", photo: "cajas/5", radius: 0.015 },
    cajasRoute: { name: "Ruta 1", photo: "cajas/1", radius: 0.01 },
    toreadora: { name: "Laguna Toreadora", photo: "cajas/0", radius: 0.007 },
    sanLuis: { name: "Cerro San Luis", photo: "cajas/3", radius: 0.007 },
    // Ingapirca
    temploSol: { name: "Templo del Sol", photo: "ingapirca/0", radius: 0.0015 },
    pilaloma: { name: "Pilaloma", photo: "ingapirca/1", radius: 0.0015 },
    caraInca: { name: "Cara del Inca", photo: "ingapirca/3", radius: 0.0015 },
    // Baños
    tungurahua: { name: "Volcán Tungurahua", ll: [-1.468, -78.442], radius: 0.05 },
    virgen: { name: "Termas de la Virgen", photo: "banos/4" },
    banosBridge: { name: "Puente San Francisco", ll: [-1.39409, -78.42466] },
    banosBasilica: { name: "Basílica de Baños", photo: "banos/2" },
    runtun: { name: "Runtún", ll: [-1.41245, -78.41925], radius: 0.01 },
    casaArbol: { name: "Casa del Árbol", photo: "banos/3", radius: 0.004 },
    mantoNovia: { name: "Manto de la Novia", ll: [-1.40507, -78.33636], radius: 0.005 },
    rioVerde: { name: "Río Verde", ll: [-1.40324, -78.29902], radius: 0.006 },
    pailon: { name: "Pailón del Diablo", photo: "banos/0", radius: 0.004 },
    // Mindo cloud forest
    mindoTown: { name: "Mindo", ll: [-0.05277, -78.77475], radius: 0.009 },
    mariposas: { name: "Mariposas de Mindo", photo: "mindo/4" },
    nambillo: { name: "Bosque Protector Nambillo", ll: [-0.07652, -78.75621], radius: 0.023 },
    tarabita: { name: "Tarabita", photo: "mindo/2", radius: 0.004,
      line: [[-0.07635, -78.76438], [-0.07931, -78.76065]] },
    rioNambillo: { name: "Río Nambillo", ll: [-0.07931, -78.76065], radius: 0.009 },
    // Chimborazo
    chimborazoPeak: { name: "Chimborazo", photo: "chimborazo/3", radius: 0.037 },
    palacioReal: { name: "Palacio Real", photo: "chimborazo/4", radius: 0.008 },
    moya: { name: "La Moya", ll: [-1.57874, -78.7623], radius: 0.008 },
    carrel: { name: "Refugio Carrel", photo: "chimborazo/0", radius: 0.004 },
    whymper: { name: "Refugio Whymper", photo: "chimborazo/1", radius: 0.004 },
    // Galápagos
    isabela: { name: "Isabela y Fernandina", ll: [-0.47, -91.22], radius: 0.64 },
    kicker: { name: "Kicker Rock", photo: "galapagos/1", radius: 0.009 },
    ayora: { name: "Puerto Ayora", ll: [-0.743, -90.313], radius: 0.016 },
    darwinAve: { name: "Avenida Charles Darwin", ll: [-0.7417, -90.30619], radius: 0.003,
      line: [[-0.74242, -90.30937], [-0.74216, -90.30898], [-0.74192, -90.30835], [-0.74143, -90.30786], [-0.74124, -90.30728], [-0.7417, -90.30619], [-0.74217, -90.30568], [-0.74213, -90.30491], [-0.74198, -90.30458]] },
    darwinStation: { name: "Charles Darwin Research Station", photo: "galapagos/2", radius: 0.004 },
    santaCruz: { name: "Santa Cruz", ll: [-0.63, -90.36], radius: 0.2 },
    tortuga: { name: "Tortuga Bay", photo: "galapagos/0", radius: 0.013 },
  },
  places: {
    "bucaramanga": {
      type: "city", title: "A city held together by bridges", mins: 3,
      sources: [
        ["Bank of the Republic · The civic buildings at García Rovira", "https://cervantesvirtual.com/portales/biblioteca_virtual_del_banco_de_la_republica/obra/parque-garcia-rovira-1275139/"],
        ["City of Bucaramanga · How the public squares changed", "https://www.bucaramanga.gov.co/wp-content/uploads/2024/09/01-sintesis-del-Plan-Maestro-de-Espacio-Publico-de-Bucaramanga.pdf#page=14"],
        ["Regional environmental authority · The drainage investigation", "https://cdmb.gov.co/images/documentos/institucional/sigc/MANUAL_DEL_SIGC__E-GE-_MA01version___18.pdf#page=17"],
        ["Regional environmental authority · The erosion studies", "https://www.cdmb.gov.co/index.php/planes-programas/p-manejo/pm-drmi/pnr-drmi-bucaramanga/2731-documento-tecnico-drmi-bucaramanga/file#page=25"],
        ["Carlos Fernández Casado · The engineers explain the viaduct", "https://cfcsl.com/portfolio-items/viaducto-carrera-novena-bucaramanga-colombia-2015/"]
      ],
      chapters: [
        { t: "The streets that stop", s: `[scene:bgaCity] Find a straight street on the map of [map:bgaCentre@0.22|Bucaramanga]. Follow it west with your finger. Sooner or later, the neat blocks give way to a branching pattern of green. Try the next street. It happens again, but at a different point.

From a distance, the city looks as though it sits on a broad shelf. Up close, the western edge of that shelf is deeply cut by streams. A neighbour across the trees can be a long way away by road.` },
        { topic: "History", t: "A square for public business", s: `[scene:bgaRovira] At [map:bgaRovira@0.02|Parque García Rovira], look beyond the palms. The church of San Laureano, the city government and the offices of the department of Santander all face this space. Before there was a garden here, this was the main square.

In the late nineteenth century, the square became a park. Imagine the difference on a market day. An open surface leaves the traders free to arrange their stalls. Once you put in paths and planting beds, the person who designs the garden has already decided where the crowds can go.` },
        { t: "Who owned the other square?", s: `[scene:bgaSantander] A few blocks east, [map:bgaSantander@0.12|Parque Santander] has a different history. This was the Plaza de Belén. In 1912 the municipality bought it from private owners for the festivities that July. The city's plan for public space records a curious detail. The right to run games of chance was to be auctioned off. Even a temporary fair needed someone to settle who could use the ground.` },
        { topic: "Water", t: "A city outgrows its drains", s: `[scene:bgaCity] By the nineteen fifties, a much larger question about public space was taking shape at the edge of the plateau. The city was losing ground to erosion. Investigators traced part of the trouble to a drainage system designed for sixty-five thousand people. The population had already passed a hundred thousand.

On a hillside, where you release water matters. A hundred roofs can shed rain into a single pipe. At the end of the pipe, all that water has to find a way down. In 1965 a new regional authority took on the defence of the plateau.` },
        { t: "Two streams and a single crossing", s: `[scene:bgaBridge] Now look south of the old square at the [map:bgaBridge@0.19|Carrera Novena viaduct]. Two ravines meet here, La Rosita and El Loro. The engineers saw an opportunity. One bridge could clear both cuts in the ground. Long spans would also leave more of the trees standing below.

They chose just two main piers. Each stands close to a ravine floor, where the flatter ground meant less digging into the slopes. Nearly three hundred metres separate them.` },
        { topic: "Engineering", t: "The puzzle beneath the traffic", s: `[scene:bgaCables] Follow the cables down from the tops of the towers. They meet the road along its centre. Now imagine a heavy truck travelling in an outside lane. What stops the deck from twisting?

[draw:bgaDeck] Picture a slice through the bridge. The road is thirty metres wide. Beneath the middle is a hollow box of concrete. Trace the box from the road down one sloping wall, across the bottom and back up the other wall. That closed shape resists the twist of traffic passing on one side.

From the street, the cables get all the attention. From down in the valley, you can see the other half of the solution.` }
      ]
    },
    "latacunga": {
      type: "city", title: "A city built with volcanic bubbles", mins: 3,
      sources: [
        ["Latacunga tourism office · The cathedral, school, city hall and Miraflores house", "https://turismo.latacunga.gob.ec/wp-content/uploads/2024/08/CONOCELATACUNGA2024-1.pdf#page=1"],
        ["Technical University of Cotopaxi · The house and its courtyards", "https://repositorio.utc.edu.ec/server/api/core/bitstreams/bec985ed-5672-403c-baaa-1b746a8137b0/content#page=56"],
        ["US Geological Survey · How pumice forms", "https://volcanoes.usgs.gov/vsc/glossary/pumice.html"],
        ["El Telégrafo · The legacy of Vicente León", "https://www.eltelegrafo.com.ec/noticias/regional/1/la-unidad-educativa-vicente-leon-consolida-la-coeducacion"]
      ],
      chapters: [
        { t: "The volcano at arm’s length", s: `[scene:ltSquare] Suppose the clouds have hidden Cotopaxi for the day. There is still a way to see what a volcano can make. Start in [map:ltSquare@0.44|Parque Vicente León], in the centre of Latacunga. Pick out the cathedral on the south side. Then look east towards city hall. Both buildings have something in common with a stone so light that some pieces float on water.` },
        { topic: "Geology", t: "The weight of a stone", s: `It's pumice. When pressure drops inside rising magma, dissolved gases can form bubbles. If the froth cools quickly enough, the walls of the bubbles set before they collapse. The result is a rock full of tiny cavities.

Think of a mason lifting a block onto a wall. A good part of the volume between those hands is air. Now think of the same block in the hands of a carver. What happens when a fine line cut with a chisel meets one of those holes?` },
        { topic: "Architecture", t: "A façade and an altar", s: `Work began on [map:ltHall@0.07|the municipal palace] in 1910. The architect, José María Pereira, used pumice across the entire façade. From the park, the repeated openings give the building an orderly rhythm. Up close, the surface of each stone breaks that regularity.

[scene:ltCathedral] Across the corner, [map:ltCathedral@0.09|the cathedral] has an altar made of the same material. Consider the distance from which each was meant to be seen. One faces people on the far side of a public square. The other draws your eye to the end of an interior.` },
        { t: "A name on the school gates", s: `[scene:ltSchool] The name of the park turns up again at [map:ltSchool@0.16|Colegio Vicente León]. Vicente León was a lawyer who left his fortune to establish a school in his home town. The school took shape on the site of a former Jesuit convent and seminary.

Look at the photograph of the school courtyard. Two levels of covered passages look inwards. It is easy to imagine how a building organised around a cloister could lend itself to the daily life of a school.` },
        { topic: "Courtyards", t: "Where two arcades meet", s: `[scene:ltHouse] A few blocks north of the park, [map:ltHouse@0.14|the house of the Marquises of Miraflores] takes us back to the first half of the eighteenth century. Behind the street wall is a garden edged by stone arches.

[draw:ltArcade] Look for the carriage in the photograph. Just to its left is a square pier. Follow the curve of the arch arriving at that pier from the left. Now follow the next arch as it turns away to the right. Two covered walks share a single support at the corner. You could walk from one wing of the house to the other in the rain and never have to cross the garden.` },
        { t: "A pattern cut into foam", s: `The city's architectural inventory records a finer detail inside the house. Several vaulted ceilings carry interlacing patterns carved into pumice. The inventory describes them as Mudéjar, a decorative tradition that grew out of the meeting of Islamic and Christian craftsmanship in Spain.

So there are two patterns here. A carver worked out one of them with tools. The other, a scatter of tiny holes running right through the ornament, was there before the stone ever left the ground.` }
      ]
    },
    "tababela": {
      type: "town", title: "How to measure the Earth from Tababela", mins: 3,
      sources: [
        ["Tababela parish · The village square and the surveying expedition", "https://tababela.gob.ec/?p=142"],
        ["Tababela parish · The estates beneath the airport", "https://tababela.gob.ec/?page_id=122"],
        ["Cuadernos Galileo · Choosing the survey baseline", "https://www.cervantesvirtual.com/research/la-geometrizacion-de-la-tierra-observaciones-y-resultados-de-la-expedicion-geodesica-hispano-francesa-al-virreinato-del-peru-1735-1744/c8254224-d25f-11e1-b1fb-00163ebf5e63.pdf#page=63"],
        ["University of Cuenca · Measuring with wooden rods", "https://biblioteca.ucuenca.edu.ec/digital/files/original/9a84fa49753c270be9ec57c69f2584da9c5c091c.pdf#page=10"],
        ["Spanish National Geographic Institute · Triangles and astronomical observations", "https://www.ign.es/web/resources/acercaDe/libDigPub/Astronomia-Cartografia-siglos-XVIII-XIX.pdf#page=30"],
        ["Spanish National Geographic Institute · The expeditions to Peru and Lapland", "https://www.ign.es/resources/acercaDe/libDigPub/La_Medida_de_la_Tierra.pdf#page=10"],
        ["Quiport · Moving flight operations to Tababela", "https://www.quiport.com/el-aeropuerto-internacional-mariscal-sucre-celebra-cinco-anos-de-exitosa-operacion/"],
        ["Ecuadorian foreign ministry · The new runway", "https://www.cancilleria.gob.ec/2013/02/14/representantes-diplomaticos-visitaron-el-nuevo-aeropuerto-de-quito-en-tababela/"],
        ["Quito Informa · The old airport becomes a park", "https://quitoinforma.quito.gob.ec/2022/06/08/el-parque-bicentenario-tiene-6-accesos-operativos/"]
      ],
      chapters: [
        { t: "A straight line in the mountains", s: `[scene:uioTerminal] If you're waiting for a flight at [map:uioTerminal@0.12|Quito airport], look past the terminal towards the mountains. Imagine trying to find a stretch of ground here where you could lay a ruler twelve kilometres long.

[scene:uioRunway] The runway at Tababela measures four thousand one hundred metres. Lay three of those runways end to end and you have roughly the length an international team of surveyors wanted to measure here in 1736.` },
        { topic: "History", t: "The village beyond the terminal", s: `[scene:uioVillage] The airport and the village of [map:uioVillage@0.10|Tababela] occupy different parts of the same plain. The village has a small park where neighbours meet. The parish histories remember a landscape divided among large estates. Several of those estates occupied land where the airport stands today.

In October 1736 a French and Spanish expedition began work on the plain of Yaruquí. The surveyors wanted to know how far you travel over the ground when your latitude changes by one degree near the equator. Comparing that distance with a measurement in Lapland would help settle a dispute about the shape of the Earth. Was it flattened at the poles, or stretched out towards them?` },
        { topic: "Surveying", t: "The first side of a triangle", s: `The team had considered another site near Cayambe. The land sloped too much. Here, between [map:uioBaseline@0.24|Oyambaro] and Caraburo, they could measure a long baseline with wooden rods. It took them nearly a month. Why spend so long on a single line?

[draw:uioTriangle] Imagine standing at one end of that line while a colleague stands at the other. You both sight the same distant summit. Each of you measures the angle between the baseline and the summit. Draw those two lines of sight on a sheet of paper. Where they meet, you have a triangle.

You know the length of the base. That gives the whole drawing a scale. Now you can calculate the distance to the summit without laying a single rod up the mountainside. And one of those new distances can become the base of another triangle.

A chain of triangles gave the expedition a distance along the Andes. Observations of the stars gave them the difference in latitude at the two ends. A small error in that first line would have travelled with them all the way.

And the answer? A degree of latitude is shorter near the equator than in Lapland. The Earth bulges a little at the equator and flattens at the poles.` },
        { topic: "Airport", t: "What became of the other runway?", s: `[scene:uioPark] On the twentieth of February, 2013, flight operations moved here from the old airport in northern Quito. Its grounds became [map:uioPark@0.39|Parque Bicentenario]. In the photograph you can still pick out the long strips of pavement running towards the city.

[scene:uioRunway] Back at [map:uioRunway@0.06|Tababela], look along the runway one more time. Its length is easy to forget once the plane starts moving. Imagine the surveyors setting a wooden rod down on the ground, picking it up, and starting again at the far end. Now imagine doing that all the way to the horizon.` }
      ]
    },
    "minca": {
      type: "town", title: "The mountain that runs a coffee mill", mins: 3,
      sources: [
        ["Museo Minca · The coffee estates and their workers", "https://museominca.org/cafe/"],
        ["La Victoria · Growing and washing coffee", "https://www.fincalavictoria1892.com/"],
        ["A visit to the mill · Tanks and water power", "https://beadventurepartners.com/19th-century-coffee-farm/"],
        ["ProAves · El Dorado and the study of birds by elevation", "https://proaves.org/reserva-proaves-el-dorado/"]
      ],
      chapters: [
        { t: "A bird list with a third column", s: `[scene:mincaBird] A birder in [map:mincaTown@0.085|Minca] can give you a name for the bird in this photograph. A black-headed tanager. Ask for two more pieces of information. Where was it seen? And how high up the mountain?

Those last two answers can be surprisingly different. On a map, a bird in the valley and another on the ridge might appear to be neighbours. In the forest, a change in elevation can put them in quite different worlds.` },
        { topic: "Birds", t: "Climbing through the forest", s: `[scene:mincaForest] Higher up the Sierra Nevada, the [map:mincaDorado@0.21|El Dorado reserve] protects forest on the slopes above the coffee farms. Early in the twentieth century, the ornithologist Melbourne Carriker collected birds at different heights in these mountains. The specimens went to museums in the United States. The elevations attached to them helped him describe how one community of birds gives way to another.

You can try a small version of that experiment by ear. Listen for a call you recognise near the village. Make a note of it. If you go higher with a guide, stop again for a full minute and see which sounds have changed.` },
        { topic: "History", t: "The railway engineers and the pickers", s: `[scene:minca] What brought an English couple to this mountainside in the first place? A railway down by the sea. The local museum traces the story of Charles and Alice Bowden to the railway works at [map:mincaPort@0.58|Santa Marta]. Charles joined a group of investors. In 1892 they established the estate of [map:mincaVictoria@0.92|La Victoria].

Families came from the Colombian interior to work on the estates. Some eventually started farms of their own. The museum tells the story of the Balaguera family, who stayed on the farm that grew into the village of Minca. The company gave its name to a mill. The workers helped give the mountain a town.` },
        { topic: "Engineering", t: "Where the power comes from", s: `[scene:mincaCoffee] At [map:mincaVictoria@0.04|La Victoria], try to work out where the engine room ends. Start with a rotating shaft. Follow it back to the wheel, then look for the pipe that supplies the wheel. To find the beginning of that machine, you would have to walk uphill.

[draw:millHead] Spring water collects in tanks above the mill. A pipe carries it down the slope. At the bottom, a nozzle directs a narrow jet into the buckets of a wheel. The important measurement is the vertical drop from the water in the tank to the nozzle. Engineers call that height the head.

Now listen to the water again. Some of it washes coffee. Some of it drives machinery. And the hillside itself has done a job you could easily miss on a tour of the building. It has given the water room to fall.` }
      ]
    },
    "rincon-del-mar": {
      type: "coast", title: "A village with two waterfronts", mins: 3,
      sources: [
        ["Colombia Visible · The residents behind Mundo Verde", "https://colombiavisible.com/los-habitantes-de-rincon-del-mar-sucre-que-se-unieron-para-limpiar-los-manglares/"],
        ["NOAA · Life among mangrove roots", "https://oceanservice.noaa.gov/education/tutorial_estuaries/est06_habitats.html"],
        ["Dos Aguas · Designing between beach and lagoon", "https://dosaguas.co/es/viaje-sostenible-rincon-del-mar"],
        ["Colombia Travel · San Onofre and the islands", "https://colombia.travel/en/san-onofre"]
      ],
      chapters: [
        { t: "Which side is the front?", s: `[scene:rinconVillage] Suppose someone in [map:rinconVillage@0.11|Rincón del Mar] offers you a room overlooking the water. Which water? On one side of the village, waves break on an open beach. On the other, a canoe slips between trees in a sheltered lagoon. A house here can have two waterfronts.

From inland, the road comes from [map:rinconOnofre@0.19|San Onofre]. From the beach, a boat can take you west towards [map:rinconMucura@0.59|Múcura] and the other islands of the San Bernardo archipelago. Imagine a fishing boat drawn up on the sand. Its crew needs space to unload, mend gear and push off again. The stretch of beach that looks empty from a deck chair may be a working yard between shifts.` },
        { topic: "Architecture", t: "A garden between two views", s: `[scene:rinconBeach] Back in [map:rinconVillage@0.06|Rincón del Mar], the designers of a lodge called Dos Aguas have made that double aspect the organising idea of the building. Its name means two waters. A deck looks out to the beach. A terrace faces the mangrove lagoon. In between, the rooms and shared spaces gather around a planted garden.

[draw:twoWaters] Draw the building in your mind as a sequence of places to sit. A deck, a garden, a terrace. Now add the roofs. Palm thatch makes deep shade. Earth packed around a lattice, a technique called bahareque, makes a more solid enclosure. How much wall do you need when the view changes just by turning your chair?` },
        { topic: "Mangroves", t: "The spaces between the roots", s: `[scene:rinconRoots] The lagoon has its own architecture. A red mangrove sends roots down from its trunk and branches at an angle. Each root divides the water into smaller spaces. Watch a little fish move between them and imagine a much larger fish trying to make the same turn.

That thicket slows the water. Fine particles settle out. Crabs find cover and young fish can feed in the gaps. A fishing ground offshore may depend on a stretch of muddy water that a fishing boat could barely enter.` },
        { topic: "Community", t: "What a paddle trip pays for", s: `[scene:rinconVillage] Those same roots catch rubbish. In 2015 a group of residents formed Mundo Verde to clean up the mangroves. One of the guides, Ánderson Tuirán Blanco, explained to Colombia Visible how the money from their tours helped pay for further cleanups.

There is a useful question to take on a canoe trip. Ask your guide which part of the channel has changed most since the work began. A visitor sees a tunnel of leaves. Someone who has spent years clearing it can show you what it took to keep that passage open.` }
      ]
    },
    "palomino": {
      type: "coast", title: "Two rivers and a roof for dancing", mins: 3,
      sources: [
        ["Universidad del Norte · Measuring coastal change at Palomino", "https://manglar.uninorte.edu.co/handle/10584/12803"],
        ["UNESCO · Ancestral knowledge in the Sierra Nevada", "https://ich.unesco.org/es/RL/sistema-de-conocimiento-ancestral-de-los-cuatro-pueblos-indgenas-arhuaco-kankuamo-kogui-y-wiwa-de-la-sierra-nevada-de-santa-marta-01886"],
        ["Inteligencias Colectivas · Field notes and models for the Casa de la Cultura", "https://inteligenciascolectivas.org/es/prototype/infraestructura-cubierta-en-palomino/"]
      ],
      chapters: [
        { t: "The beach that should be growing", s: `[scene:paloBeach] Here is a puzzle about the beach at [map:paloTown@0.27|Palomino]. A river delivers sand to the coast. Here, two rivers do that job. And yet parts of this beach have been disappearing. Where does the sand go?

[scene:paloRiver] Find the mouth of the [map:paloMouth@0.10|Palomino River] on the map. Now move east along the coast to the [map:paloSalvador@0.55|San Salvador River]. Think of the stretch between those two mouths as a store of sand. Every wave can make a small deposit or carry a little away.` },
        { topic: "Erosion", t: "A shoreline in several photographs", s: `[scene:paloBeach] Researchers at the Universidad del Norte put together a sequence of satellite images of this shore. They compared the movement of the waterline with records of waves and sea level. The shape of the beach itself matters. Its underwater slope helps determine where a wave breaks and how much energy reaches the bank. A cold front can bring a spell of powerful waves that reshapes the shore in days.

Look for the edge of the vegetation in an old photograph. Then find the same building or tree in a later picture. The wet line on the sand can move in an afternoon. The loss of ground beneath a row of palms tells a longer story.` },
        { topic: "Territory", t: "Looking upstream", s: `[scene:paloRiver] Turn inland, towards the Sierra Nevada de Santa Marta. The rivers connect this beach to a mountain territory shared by four Indigenous peoples, the Arhuaco, Kankuamo, Kogui and Wiwa.

Their system of knowledge includes obligations to care for sacred places across the territory. A river is one way to understand why those responsibilities extend beyond a single settlement. What happens to water at one elevation travels to people living at another. Ask a local guide which places are open to visitors.` },
        { topic: "Architecture", t: "The dancers and the roof makers", s: `In the village of [map:paloTown@0.08|Palomino], a dance group needed a place to rehearse and perform. The community offered the site of the Casa de la Cultura. Builders and designers faced a lovely problem. The dancers needed a perfectly steady floor. The audience needed a clear view. The people who laid the palm thatch needed a roof steep enough to shed rain.

[draw:danceRoof] Picture the rehearsal space in section. A concrete platform below the dancers. Timber overhead. Wherever the roof changes direction, the palm covering still has to fall at more than forty-five degrees. Flatten the roof to open up a view, and you risk slowing the rainwater down.

The team made models to test the angles. They even used the final model to work out lengths of timber. For the audience, the reward was a view across the stage towards the mountains. For the builders, it was a roof that could turn a corner and still drain.` }
      ]
    },
    "cali": {
      type: "city", title: "A river promenade and a score in brass", mins: 3,
      sources: [
        ["Cali tourism office · San Antonio chapel and its materials", "https://idesc.cali.gov.co/download/turismo/recursos_zonas/RT-80-C03p.pdf#page=1"],
        ["Universidad del Valle · Avenida Colombia and the riverfront", "https://lapalabra.univalle.edu.co/bulevar-del-rio-tejiendo-historias-y-melodias/"],
        ["City of Cali · The boulevard and tunnel", "https://www.cali.gov.co/turismo/publicaciones/131931/sitios-para-visitar-en-santiago-de-cali/"],
        ["City of Cali · Record collecting and the rise of salsa", "https://web1.cali.gov.co/publicaciones/informe_especial_sobre_cmo_cali_se_convirti_en_la_capital_mundial_de_la_salsa_pub"],
        ["City of Cali · The sound installation in Plaza Jairo Varela", "https://www.cali.gov.co/gobierno/publicaciones/150611/los-datos-curiosos-de-nuestra-ciudad-que-solo-los-mas-calenos-conocen/"],
        ["City of Cali · Fredy Pantoja’s sculpture", "https://web1.cali.gov.co/publicaciones/gobierno_de_cali_impulso_niche_obra_sonora_que_le_da_vida_musical_a_la_plazoleta_jairo_varela_pub"]
      ],
      chapters: [
        { t: "Turn away from the view", s: `[scene:caliSkyline] On the hill of [map:caliChapel@0.12|San Antonio], everyone turns towards the view. Give the city a moment, then turn around. The little chapel behind you has an unusually good lesson in how a building tells you what it is made of.` },
        { topic: "Architecture", t: "Three materials on one façade", s: `[scene:caliChapel] Start at your feet. Stone steps take the wear of people coming up from the square. Above them, lime covers a wall of adobe, bricks of earth dried in the sun. Look higher and the brickwork around the bells is exposed. You can pick out individual units again.

[scene:caliBells] The chapel dates to the middle of the eighteenth century. A bell wall like this one gives a small church a presence on the skyline with very little extra building. Let your eye follow the edge of the wall above the roof. The openings frame pieces of sky, and the bells can be heard far beyond the square.` },
        { t: "A bridge as a door to the city", s: `[scene:caliBulevar] Down at the river, find the slender spire of [map:caliErmita@0.17|La Ermita]. Nearby, [map:caliOrtiz@0.31|Puente Ortiz] crosses the water. A bridge brings people to a precise spot on a riverbank. What kind of city do they step into when they come off it?

For years the answer here involved negotiating traffic along Avenida Colombia. An avenue that helped people travel along the river made it harder for others to get to the water.` },
        { topic: "Urban design", t: "Where the avenue went", s: `[draw:caliSection] In 2013, [map:caliWalk@0.05|the river boulevard] opened. On the surface, people gained a promenade nearly a kilometre long. Under part of it, cars pass through a tunnel roughly seven hundred metres long. Imagine a slice across the street. At the top, two friends can stop to talk. Directly below them, drivers are trying to keep moving.

Watch where someone coming off the bridge changes direction. They can turn along the water or carry on into the centre. That small freedom to choose a direction is one measure of what the tunnel bought the city.` },
        { t: "The education of a listener", s: `[scene:caliSkyline] To understand how Cali became a city of salsa, start with the people who listened to records. In Barrio Obrero, collectors and dancers learned to recognise Cuban and Puerto Rican orchestras long before a visitor could take a salsa class here. Try listening the way a collector might. Could you pick out the band from the first entrance of the horns?` },
        { topic: "Salsa", t: "Walking through an arrangement", s: `[scene:caliVarela] Across the river, [map:caliVarela@0.08|Plaza Jairo Varela] gives you a chance to take a recording apart. Varela founded Grupo Niche. The architect Fredy Pantoja bent the forms of brass instruments into the letters of the band's name. Step back to read it. Move closer and look under the four great bells.

When the sound system is running, one bell plays the full arrangement. Another isolates the voices. A third gives you the winds and piano. The last lets you hear the percussion on its own.

Go back to the full mix. Can you still follow the pattern you heard under the last bell? In the space of a few steps, a public square has taught you how to listen to a band.` }
      ]
    },
    "la-guajira": {
      type: "coast", title: "Salt pans, shade and a loom", mins: 3,
      sources: [
        ["Municipality of Manaure · Industrial and family salt ponds", "https://www.manaureguajira.gov.co/MiMunicipio/Paginas/Economia.aspx"],
        ["Universidad Jorge Tadeo Lozano · Architecture of a Wayuu ranchería", "https://www.utadeo.edu.co/es/noticias/la-rancheria-de-los-wayuu-en-la-guajira"],
        ["Artesanías de Colombia · Looms and hammock structures", "https://repositorio.artesaniasdecolombia.com.co/server/api/core/bitstreams/d20d495d-37c0-4c7f-b493-d68276aa1091/content#page=6"],
        ["Ranchería Utta · Wayuu hosts at Cabo de la Vela", "https://rancheriautta.com/"]
      ],
      chapters: [
        { t: "Who drew the rectangles?", s: `[scene:guajiraSea] Look at the coastline of La Guajira on the map. Follow it northeast from [map:guajiraRio@0.26|Riohacha] towards [map:guajiraSalt@0.36|Manaure]. Close to the water, the loose curve of the shore breaks into a pattern of straight banks and shallow rectangles. Someone has divided the sea into fields.

Here, people speak of harvesting salt. The word makes sense once you see how much depends on the weather and on choosing the right moment to gather the crop.` },
        { topic: "Salt", t: "A field made of water", s: `In the shallow ponds at [map:guajiraSalt@0.10|Manaure], the sun and wind take water away. The salt stays behind. The brine grows more concentrated until crystals form on the bottom. A low bank between two ponds lets the workers keep water at different stages of that process side by side.

[scene:guajiraHarvest] Large industrial works share this coast with shallow family ponds where Wayuu workers harvest salt by hand. Seen from above, two rectangles may look almost identical. Ask who controls the flow of water and who decides when to lift the crystals. Those questions tell you much more about the organisation of the salt works than their outline does.` },
        { topic: "Architecture", t: "Where does the house end?", s: `[scene:guajiraCabo] Farther north, near [map:guajiraCape@0.09|Cabo de la Vela], consider how you would draw the plan of a Wayuu family settlement, a ranchería. If you draw a line around the walls of the sleeping quarters, you leave most of the household outside.

The Colombian architect Alberto Saldarriaga describes a group of separate structures. There is a place to cook, a pen for animals and a protected plot for crops. And then there is the enramada, an open shelter where people meet and where a loom can stand.

[draw:guajiraShade] Start with the posts. Add a roof and draw the patch of shade beneath it. Early in the day the shade extends well beyond the posts. As the sun climbs, it draws closer to them. The useful edge of this room moves by the hour.` },
        { topic: "Weaving", t: "A second frame inside the first", s: `[scene:guajiraHammocks] Inside that timber frame, picture a second, smaller frame. This one holds a set of threads under tension. On a vertical loom the weaver first sets out the long threads, the warp. The way the threads cross and bind determines whether the finished fabric is dense or open enough to see through.

A tightly woven hammock and an open chinchorro can hang between the same two posts. Look at the light that passes through each. If your host is showing you the work, ask how the first threads were set up. The answer takes you back to the beginning of the house, to the distance between two supports.` }
      ]
    },
    "bogota": {
      type: "city",
      title: "A capital built across the savanna",
      mins: 9,
      sources: [
        ["Secretaría de Ambiente · Raised fields and the wetlands", "https://recursos.ambientebogota.gov.co/PMA%20RAMSAR/2.%20Capitulo%20I.%20Descripcion/Capitulo%20I.%20Descripcion.pdf#page=84"],
        ["Instituto Distrital de Patrimonio Cultural · Plaza de Bolívar", "https://idpc.gov.co/Transparencia/Resoluciones/2024/Manual_de_Uso_Plaza_de_Bolivar.pdf#page=12"],
        ["Bogotá en historias · The ninth of April", "https://bogota.gov.co/mi-ciudad/bogota-en-historias/historia-de-el-bogotazo-y-de-la-muerte-de-jorge-eliecer-gaitan"],
        ["Fondation Le Corbusier · The pilot plan", "https://www.fondationlecorbusier.fr/oeuvre-architecture/projets-urbanisme-bogota-colombie-1950/"],
        ["IDPC · Bogotá hecha a mano", "https://idpc.gov.co/publicaciones/producto/bogota-hecha-a-mano/"],
        ["Bogotá · TransMiCable and Ciudad Bolívar", "https://bogota.gov.co/mi-ciudad/movilidad/bogota-celebra-seis-anos-de-operacion-de-transmicable-ciudad-bolivar"],
        ["Sociedad Colombiana de Arquitectos · Biblioteca Virgilio Barco", "https://scabogota.org/bepbog-bvirgiliobarco/"]
      ],
      chapters: [
        { t: "The western horizon", s: `[scene:monserrate] In Bogotá, the easiest way to get your bearings is to look for the mountains. The church on [map:monserrate@0.3006|Monserrate] and the statue on the [map:guadalupe@0.4009|neighbouring summit] mark the eastern edge of the city. Now turn your back on them. Almost everything that made it possible to put a capital here lies in the other direction.

At roughly twenty six hundred metres, the floor of this basin is remarkably flat. Water descending from the mountains loses speed as it reaches the plain. The [map:bogotaRiver@0.3944|Bogotá River] takes a long, winding course through it. Before the [map:eldorado@0.5551|airport runways], the avenue grids and the flower farms, there was a difficult agricultural question. How do you keep the roots of a crop above water during the rains?

[scene:jaboque] Near the [map:jaboque@0.0181|wetland of Jaboque], aerial photographs reveal parallel ridges. They're the remains of raised fields, or camellones. Muisca farmers excavated channels and piled up the soil between them. The field and its drain were made in a single operation.

Picture that landscape when you see the city from above. Two geometries have occupied this plain. One organised the movement of water through cultivated ground. The other divided the same ground into property that could be sold and built on.` },
        { topic: "History", t: "A square with several pasts", s: `[scene:bolivar] The Spanish expedition led by Gonzalo Jiménez de Quesada reached a densely settled highland region. Salt, woven cotton and food already circulated between communities at different elevations. The conquerors established their town near the foot of the eastern hills, a little above the wettest ground, between two streams.

Bogotá celebrates its founding in 1538. The establishment of a municipal government and the formal laying out of the town followed in 1539. Keep those two moments apart. A military occupation and a legally constituted Spanish town made different claims on the land.

In [map:plaza@0.0081|Plaza de Bolívar], put the [map:cathedral@0.0856|cathedral] on your right. You're facing the [map:justice@0.212|Palace of Justice]. Behind you is the [map:capitol@0.3519|National Capitol], and on your left, [map:lievano@0.4552|City Hall]. It's an extraordinarily legible diagram of government. Almost none of the architecture you see belongs to the founding generation.

For centuries [map:plaza@0.0284|the square] was also a market. Imagine the space broken up by stalls and pack animals, and the journeys from outlying farms ending here. When a bronze Bolívar was unveiled in 1846, the new republic acquired a permanent figure at the centre of a place whose daily life had depended on people bringing things in and taking them away.` },
        { topic: "Urban planning", t: "A long, narrow city", s: `[scene:eje] Walk north along [map:septimaAxis@0.0482|Carrera Séptima]. At [map:jimenez@0.1251|Avenida Jiménez] the grid gives way to a curve. This was the course of the [map:bogotaSF@0.3306|San Francisco River]. A bridge once concentrated movement at the crossing. In the twentieth century, enclosing the river made an entire avenue available for traffic and gave buildings a valuable new frontage.

Two competing directions of growth meet at this corner. Westward, the route through [map:victorino@0.2543|San Victorino] led towards [map:sabana@0.3417|La Sabana railway station], where goods and passengers arrived from the wider region. Northward lay the road to [map:chapinero@0.7006|Chapinero], a settlement of country houses that gradually became part of the capital.

A [map:northAxis@0.0133|horse drawn tram] began running between the centre and Chapinero in 1884. The time it took to get home could now change without the distance changing. A household with money for the fare had more choice about where to live.

Look at a map of the early twentieth century and you'll see a [map:northAxis@0.1992|long finger of development] running north beneath the hills. The plain offered room in several directions. Investment in one thin line of transport helped decide which land would feel close to the centre first.

[scene:teusaquillo] A few streets west of that line, look for the houses of [map:teusaquillo@0.0766|Teusaquillo]. On a colonial block, the open space usually lies inside the house, in a courtyard. In this later residential district, a garden separates the front door from the pavement. That small strip of land changes the entire street. A passerby can see the house as a composition, complete with its own roof and side elevations. The household, in return, gains a measure of withdrawal from public life. You can trace the movement of wealth across Bogotá just by following the changing position of that front door.` },
        { t: "The Bogotazo of 1948", s: `[scene:bogotazo] Just off that [map:gaitan@0.0288|same crossing], on the ninth of April, 1948, the Liberal leader Jorge Eliécer Gaitán was shot as he left his office. He had built an enormous following among Colombians excluded from the political establishment. News of his death brought crowds into the streets. Buildings burned, shops were looted and tramcars were overturned and set alight. The uprising became known as the Bogotazo.

There's a seductive version of Bogotá's architectural history in which the fires clear the ground and European modernism arrives to rebuild. The dates complicate it. Le Corbusier had already visited Bogotá the previous year. The city was growing fast enough to make planning a pressing political question well before the assassination.

[scene:bolivar] In his [map:pilot@0.015|pilot plan], presented in 1950, Le Corbusier imagined a [map:pilot@0.2382|civic centre] organised around the [map:plaza@0.3272|old square]. He kept selected monuments, opening up much of the surrounding fabric to give large new buildings room to stand apart. José Luis Sert and Paul Lester Wiener worked on the more detailed plan.

The scheme was never realised as a whole. Try standing on [map:plaza@0.2505|the square] and imagining the removal of the small shops and narrow plots behind its edges. What would it have cost to make the institutions of the republic visible from further away?` },
        { topic: "Architecture", t: "Rogelio Salmona and the public life of brick", s: `[scene:torres] Rogelio Salmona spent years working in Le Corbusier's Paris studio. Back in Bogotá he faced a version of that same question about monuments and ordinary streets. His answer is easiest to test beside the [map:bullring@0.8103|bullring], at [map:torres@0.8699|Torres del Parque].

Three apartment towers step around the arena. From a distance the eye follows the terraces as they climb. At ground level, the most consequential decision was to let a pedestrian going to [map:park@0.5818|the park] walk through the housing complex. A project financed to provide private apartments also gave the city a route.

[scene:garcia] Now compare it with the [map:garcia@0.0658|Gabriel García Márquez Cultural Centre], a block from [map:plaza@0.27|Plaza de Bolívar]. Here the building stays low. You can enter from the pavement, follow a ramp around an open court and find yourself looking back across the roofs of the historic centre.

[scene:bogota/2] Across town, Salmona gave a reader an unusually long approach to a book. At the [map:bibliotecaBarco@0.2929|Virgilio Barco Library], water, sloping paths and the curve of a brick wall keep changing the direction of your walk. You can climb all the way to the roof without taking a seat in the reading room.

There was a political decision behind that generous promenade. In 1998 Bogotá began a programme to spread large public libraries beyond the historic centre. The city was redistributing access to books. Salmona used the same investment to give the neighbourhood a place to walk on a Sunday.

Brick helps make these very different buildings relatives. Follow a horizontal mortar joint. It measures the slope as paving rises against a wall. It turns a corner in increments small enough to describe a circle. And because the same material can run under your feet, the point where a public street becomes the interior of a building can be surprisingly hard to locate.` },
        { t: "Building Ciudad Bolívar", s: `[scene:cable] There's another history of Bogotá in brick. On a hillside in [map:ciudad@0.1838|Ciudad Bolívar], a house might begin as a single room. A family adds a shop facing the street, then an upper floor for a relative or a tenant. Steel bars projecting from a roof can mark the intention to build again when money becomes available.

The city's heritage institute estimates that residents built more than a third of Bogotá themselves. Many families bought plots in subdivisions where services had yet to arrive. Organising a water supply, getting a road surfaced or securing a school required collective work. A photograph of an individual house leaves most of that labour outside the frame.

Distance still matters. The concentration of jobs far from many working class neighbourhoods makes a journey across the city a substantial part of the working day. Since 2018, the [map:transmi@0.6339|cable line] in Ciudad Bolívar has connected hillside neighbourhoods to the bus network at [map:tunal@0.9122|El Tunal].

From a cabin you can see straight down onto those unfinished roofs. Think back to the farmers at [map:jaboque@0.3202|Jaboque] and to the architects drawing a [map:pilot@0.4619|civic centre]. Which of those ways of making a city gets preserved in an archive? Which can you still watch happening, one floor at a time?` }
      ]
    },
    "zipaquira": {
      type: "town",
      title: "Two churches and a mountain of salt",
      mins: 5,
      sources: [
        ["Banco de la República · Archaeology of the salt works", "https://publicaciones.banrepcultural.org/index.php/bmo/article/download/7309/7578/14847#page=13"],
        ["Catedral de Sal · The two underground churches", "https://www.catedraldesal.gov.co/empresa/"],
        ["Zipaquirá · The diocesan cathedral", "https://www.zipaquiraturistica.com/la-ciudad/catedral-diocesana"],
        ["Zipaquirá · Plaza de los Comuneros", "https://zipaquiraturistica.com/la-ciudad/plaza-de-los-comuneros"],
        ["Arquitectura y Empresa · Carving the new cathedral", "https://arquitecturayempresa.es/noticia/arquitectura-estereotomica-catedral-de-sal-de-zipaquira"],
        ["Carlos Niño Murcia · Two designs in salt", "https://carlosninomurcia.com/wp-content/uploads/2019/04/tal_inv_zipaquira.pdf#page=96"]
      ],
      chapters: [
        { topic: "History", t: "Before the tunnels", s: `[scene:zipaquira/7] The first piece of architecture to imagine here would fit between your hands. A clay pot, filled with brine, sitting over a fire. As the water boiled away, a compact cake of salt took the shape of the vessel. On the slopes around [map:sal@0.5432|Parque de la Sal], archaeologists found an extraordinary quantity of broken pottery. Some of it predates the Muisca societies the Spanish encountered in the sixteenth century.

You can reconstruct quite a large workplace from those fragments. Springs determined where to collect the brine. A steady supply of fuel determined how much you could boil. And someone had to make, fire and carry all those pots. Salt travelled out across the high plateau in a form that could be divided and traded. The small ceramic mould gives us a way into the economic geography of the whole savanna.` },
        { topic: "Mining", t: "What holds up a mine", s: `[scene:zipaquira/0] In an ordinary stone cathedral, you can often follow the load down from a vault into a pier, course by course. Here, try to find a joint between the roof and the support. Both belong to the same body of rock. Each gallery is a subtraction. The material left between galleries carries the ground above.

Rock salt can deform slowly under sustained pressure. That is why engineers keep measuring the width of a chamber long after excavation ends. The walls can slowly close in.

[scene:zipaquira/1] Miners had already made places to pray underground when the first [map:saltCathedral@0.1407|Salt Cathedral] opened in 1954. Structural problems eventually forced it to close. The search for a new site took the builders deeper into the same mountain.` },
        { topic: "Architecture", t: "Designing the second cathedral", s: `[scene:zipaquira/0] The [map:saltCathedral@0.0022|Salt Cathedral] that opened in December 1995 had a difficult precedent to live up to. How could a new building retain the grandeur of the old one when the safety of the excavation placed limits on the size of the rooms?

The architect Roswell Garavito Pearl worked with an unusual drawing board. Some of the spaces in his plan already existed, cut by earlier generations of miners. Between 1992 and 1995, the engineer Jorge Enrique Castelblanco directed the work underground. Every decision to widen a gallery also reduced the amount of rock available to carry the roof.

In the nave, four great cylindrical piers stand for the four Evangelists. A sculptor could have carved figures on the faces of the piers. Here the number of supports itself carries the religious meaning. Each pier also records a decision by the excavation crew. This much salt stays in the mountain.

[scene:zipaquira/2] The dome brings a different problem into focus. In a church above ground, windows around its base might admit daylight. Here the blue of the artificial light supplies an underground sky. There is a place for a lighting designer on the team that builds a cathedral from solid rock.` },
        { t: "A procession drawn in section", s: `[scene:zipaquira/1] Follow the [map:saltCathedral@0.0251|Stations of the Cross]. Watch how the architect changes the figure of the cross from one recess to the next. At one station the cross projects from the wall in relief. At another, the cross is a deep cut in the salt. Your eye has to decide whether the shape has weight or depth.

The sequence also controls when you can judge the size of the excavation. Along the approach, a person standing near the next opening gives you a scale. At the dome, the eye can travel much farther. Then the descent brings the great cross at the end of the central nave into view. Its luminous face is an illusion produced by a recess in the wall.

[scene:zipaquira/3] At the Water Mirror, find the actual edge of the shallow pool. A reflection doubles the height of the chamber below your feet. In a building made by taking material away, the last and apparently deepest excavation takes almost no digging at all.` },
        { t: "The church above ground", s: `[scene:zipaquira/5] Back in town, the [map:comuneros@0.0528|Plaza de los Comuneros] takes its name from the revolt of 1781. Marchers protesting royal fiscal measures reached Zipaquirá on their way towards the capital. The terms negotiated here were sworn in an earlier church on the square. The Crown subsequently repudiated the agreement.

[scene:zipaquira/6] The Capuchin architect Domingo de Petrés submitted plans for the [map:zipTrinidad@0.16|Cathedral of the Holy Trinity] in 1801. The commission followed in 1804. Look at the way the classical orders divide the façade into bays, then carry those divisions in your mind through the door. Here the outside gives you a useful prediction of the inside. Think how little the profile of the hill told you about the other cathedral.` }
      ]
    },
    "santa-rosa": {
      type: "town",
      title: "A market, a railway and a thermal valley",
      mins: 5,
      sources: [
        ["Agencia Nacional de Tierras · Settlement and land in Santa Rosa", "https://geoportal.ant.gov.co/Planes-UAF/66682_SANTA_ROSA_DE_CABAL_PUBLICACION/66682_Santa_Rosa_de_Cabal_Risaralda/DTC%20Santa%20Rosa%20de%20Cabal%20-%20Risaralda%20-%20CB.pdf#page=17"],
        ["Municipio de Santa Rosa de Cabal · Station and architectural heritage", "https://santarosadecabalrisaralda.micolombiadigital.gov.co/sites/santarosadecabalrisaralda/content/files/001204/60190_manual-de-operaciones-turisticas--municipio-de-santa-rosa-de-cabal2025.pdf#page=44"],
        ["ICOMOS · Coffee settlements and building traditions", "https://whc.unesco.org/document/151801#page=1"],
        ["Municipio de Santa Rosa · Remaking the plaza, p. 26", "https://santarosadecabalrisaralda.micolombiadigital.gov.co/sites/santarosadecabalrisaralda/content/files/001204/60190_manual-de-operaciones-turisticas--municipio-de-santa-rosa-de-cabal2025.pdf#page=26"],
        ["Municipio de Santa Rosa · Building the basilica, p. 28", "https://santarosadecabalrisaralda.micolombiadigital.gov.co/sites/santarosadecabalrisaralda/content/files/001204/60190_manual-de-operaciones-turisticas--municipio-de-santa-rosa-de-cabal2025.pdf#page=28"]
      ],
      chapters: [
        { t: "Two centres to the town", s: `[scene:santa-rosa/5] Start near the [map:santaMarket@0.0207|market square] while the jeeps are loading. Watch the order in which the driver puts things aboard. Something needed at the last farm goes in first. A load of groceries, a passenger and a piece of machinery can travel on the same vehicle. For a few minutes the order of scattered farms on a mountain road is visible here on the pavement.

[scene:santa-rosa] Now find the tall araucarias in the centre of [map:santaRosa@0.1067|Santa Rosa de Cabal]. Across from the trees stands the basilica of Nuestra Señora de las Victorias. Its twin towers give the long approaches a point to aim at. Compare the time people spend sitting on this square with the quick turnover at the market. The two spaces organise very different kinds of public life.` },
        { t: "The square before the araucarias", s: `[scene:santa-rosa] The trees look so much at home in [map:santaRosa@0.0984|the central park] that it comes as a surprise to learn how much effort the town once put into getting rid of trees. In 1930 the fashion was for a plaza dura. A hard square, cleared for public occasions, with an uninterrupted view from one side to the other.

The municipal history describes a change in civic taste. An open expanse gave a speaker, a band or a parade the attention of the entire square. Plant a row of trees and the crowd breaks into smaller groups. An individual bench acquires a patch of shade. The square can accommodate a dozen private conversations at once.

[scene:santa-rosa] The story of the [map:victorias@0.0403|Basilica of Nuestra Señora de las Victorias] involves an equally striking change of scale. The town’s account of the building campaign includes money raised by selling eggs. Even a household with very little cash could contribute something it produced at home.

That detail belongs alongside the dates and names on a foundation stone. A large church needed a steady stream of small payments to keep workers on site. Eggs came to market week after week. The two towers at the end of the street tell us something about how a farming district could finance a major building.` },
        { topic: "History", t: "A crossing in the Central Cordillera", s: `[scene:santa-rosa@1] In 1844, Fermín López and a group of settlers from Antioquia established a settlement here. The date belongs to a particular episode in the occupation of the mountains. People had travelled through this part of the Cauca basin for centuries. What changed in the nineteenth century was the division of land into farms, town lots and roads under new municipal authorities.

Look down a street that runs straight towards the edge of town. The first stretch might suggest a surveyor working on a flat sheet of paper. Now look beyond the last buildings. A pack animal carrying coffee from one of those folds in the hills had to follow the gradient, find a crossing and climb back up. The last few kilometres to market could consume a surprising part of the day.` },
        { topic: "Railway", t: "The railway arrives", s: `[scene:santa-rosa] The railway station in [map:santaRosa@0.0746|Santa Rosa] opened in 1925. The Caldas railway was working its way up towards Manizales from the Cauca valley. A sack of coffee could now change from mule to rail on its way towards the Pacific port of Buenaventura.

Try drawing the plan of a station from the journey of that sack. On one side, a forecourt where several animals or carts can turn and unload. In the middle, covered storage to keep the crop dry between arrivals. On the other side, a long straight edge fitted to the floor of a wagon. The public rooms could receive a fashionable Republican façade. Behind it, the dimensions of the building answered to the railway.` },
        { topic: "Architecture", t: "Under the clay tiles", s: `[scene:santa-rosa/5] At the market, look along the eaves where two neighbouring houses meet. A change of roof height often tells you more about the width of the property than the current shop signs. In the coffee region, a single tiled roof might shelter a shop facing the street, rooms along a courtyard and a service area behind.

In a traditional bahareque wall, the frame takes the roof loads down to the base. Split bamboo provides a backing that holds an earthen coating. Once plastered and painted, a thin framed partition can look surprisingly like solid masonry. Look at the depth of a window reveal, or the end of a wall where a new opening has been made.` },
        { t: "Building around hot water", s: `[scene:santa-rosa/2] Up the valley, at [map:santaPools@0.0464|Termales de Santa Rosa], the white waterfall and the bathing pools make an instructive pair. The waterfall is cold. The hot water reaches the surface after circulating through fractured ground in a volcanic region. Bringing the two into close proximity lets the operators manage bathing temperatures.

[scene:santa-rosa/0] At [map:sanVicente@0.002|Termales San Vicente], follow the changes of level between the pools and the forest paths. For an architect, the most revealing detail may be the lip over which water spills. Its height fixes the water level across an entire pool. A few centimetres of masonry turn the slope of a mountain stream into a succession of horizontal rooms.` }
      ]
    },
    "filandia": {
      type: "town",
      title: "The making of a coffee town",
      mins: 6,
      sources: [
        ["Colombia Travel · Filandia and the historic centre", "https://colombia.travel/es/filandia"],
        ["Artesanías de Colombia · Basketry and forest fibres", "https://repositorio.artesaniasdecolombia.com.co/server/api/core/bitstreams/e1674bbd-ed2a-4771-8dcc-1a22a6c9d88b/content#page=16"],
        ["ICOMOS · Coffee settlements and building traditions", "https://whc.unesco.org/document/151801#page=1"],
        ["Gobernación del Quindío · Basket makers of San José", "https://quindio.gov.co/home/docs/items/item_189/2019/Inicio_cultura/LISTADO_DOCUMENTOS_CENTRO_DE_DOCUMENTACION_DEL_PATRIMONIO_CULTURAL/Referencias_visuales_del_paisaje_cultural_desde_El_Mirador_Colina_Iluminada_de_Filandia.pdf#page=16"],
        ["Colombia Artesanal · Basket makers in San José", "https://colombiaartesanal.com.co/artesanos/ofelia-alida/"],
        ["Turismo Quindío · Church and Calle del Tiempo Detenido", "https://turismoquindio.com/municipios/filandia/"]
      ],
      chapters: [
        { t: "The corner balconies of Filandia", s: `[scene:balcony] [draw:corner@0.14-1] Stand on [map:filParque@0.0217|Parque Central] and choose a corner house with a balcony. Follow the line of the handrail around the turn. Underneath, the projecting ends of the joists show which way the balcony frame extends out from the wall. Carrying a balcony past a corner is a small structural puzzle. The floor timbers running out from one wall run parallel to the next.

Below, two lines of shopfronts meet at the point where customers approach from four directions. Above, someone leaning on that rail can see the square and halfway down a side street. An extra metre of timber gives one family a commanding view of the street.` },
        { topic: "History", t: "A ridge and a surveyor’s grid", s: `[scene:filandia/4] Settlers from Antioquia founded Filandia in 1878, on an upland route linking communities on either side of the coffee country. Look at the [map:filIglesia@0.3278|church of María Inmaculada]. The parish was established in 1905, a decade after work on the church began. Behind the painted towers and arches lies a local way of building. Carpenters used timber frames and bahareque, a form of lightweight walling.

[draw:calle@0.0479-0.5] From the square, follow [map:filCalle7@0.0479|Calle 7, the Street of Stopped Time]. The long sight line is a clue to how the town was laid out. Project the street grid a few blocks farther and you run out of ridge. At [map:filCarrera9@0.5|Carrera 9], step over to the [map:filMirador@0.581|Mirador del Tiempo Detenido]. You can see why extending a straight street here becomes an increasingly expensive proposition.` },
        { topic: "Architecture", t: "Guadua and bahareque walls", s: `[scene:filandia/1] [draw:bays] Back along [map:filCalle7@0.0295|Calle del Tiempo Detenido], find a pair of houses that share an eaves line. Compare the spacing of the doors with the rhythm of the posts above. A regular frame can accommodate a shop opening two bays wide, a narrow domestic entrance and a row of smaller openings upstairs.

[draw:wall] In one widespread form of bahareque, builders fixed strips of split guadua bamboo to a frame, then worked wet earth into the lattice. A finish coat protected the infill. A wall assembled in layers like this asks for a very particular roof. The farther the eaves project, the less rain reaches the face. At pavement level, look for a hard raised base where water splashes back.

[scene:filandia/0] Now notice the gaps in the roofscape behind the [map:filCentro@0.0998|central streets]. In a deep urban plot, an open patio brings daylight to rooms a long way from the front door. A covered passage around its edge allows the family to move between them during a downpour. The street balcony and the courtyard gallery are close relatives. One looks out at the town, the other in at the household.` },
        { t: "The carpenters of María Inmaculada", s: `[scene:filandia/4] On the square, the blue paint of [map:filIglesia@0.0751|María Inmaculada] picks out the lines of a building that seems almost drawn in ink. One line runs up the side of a tower. Another turns a corner and disappears along the flank of the nave. The effect depends on a very small distance between the surface of the wall and the moulding that casts the shadow.

Stay on the square, clear of any barriers after the August 2026 earthquake. The builders used cedar and laurel. Even from here, the rhythm of the façade hints at the spacing of the timber posts inside. A carpenter working with a limited length of good straight timber faces a different problem from a mason who can keep adding courses to a pier. The distance between one post and the next has consequences all the way up to the roof.

Down on the street, the same workshop skills could supply a balustrade, a shutter or a shop door. A coffee town of this size could sustain specialists because a single craft served so many kinds of building.` },
        { topic: "Basketry", t: "A basket made to fit a body", s: `[scene:filandia/2] Take [map:filCarrera4@0.0091|Carrera 4] towards [map:filSanJose@0.0679|Barrio San José], on the road to Quimbaya. The traditional coffee picking basket was worn at the waist. A picker can drop the fruit into it with either hand, without turning away from the branch. The opening needs to stay wide, the rim has to resist distortion, and the side against the body has to be comfortable for hours.

When plastic containers displaced much of that market, local weavers had to find other buyers. A pendant lamp gives the same craft quite a different brief. The gaps between the fibres, once small enough to retain a coffee cherry, can now be opened up to cast a pattern on a wall.

[scene:filandia/2] In a survey of [map:filSanJose@0.0429|San José], the recorder had to distinguish at least five kinds of basket used in the coffee trade. There was a basket for planting, one for picking and another for washing. Each time the crop changed hands, the container changed too.

One particularly fine example made by Marino de Jesús López had nothing to do with the harvest. It was a clothes basket. He chose vines of different colours and interlaced them to draw geometric figures. The pattern ran through the material. Remove a dark strand to correct a line and you would also be undoing part of the basket.

Another local maker, Jaime Salazar, turned his hand to hats. A useful question for a weaver here is which fibre can take the tight curve at the junction of crown and brim. The answer may take you several kilometres out of town.` },
        { t: "Where the material grows", s: `[scene:filandia/2] The earthquake damaged the weaving centre by the square. In [map:filSanJose@0.27|Barrio San José], ask a weaver if you can see a basket in progress. Look for the transition between the flat base of a basket and its upright sides. Pick out one rib and follow it round the bend. The weaver has to make that change of direction before the fibre loses its flexibility.

[scene:filandia/6] The supply of climbing plants connects these workshops with the cloud forest of [map:filBarbas@0.1772|Barbas Bremen]. In the [map:filCanyon@0.2447|Barbas river canyon], a vine has a living support, the trunk and branches of a tree. In the workshop the same slender material can be woven into a form that stands by itself. That short journey from forest to town is part of the construction history of Filandia.` }
      ]
    },
    "salento": {
      type: "town",
      title: "The road that moved a town",
      mins: 5,
      sources: [
        ["Municipio de Salento · Boquía and the move to Barcinales", "https://salentoquindio.micolombiadigital.gov.co/sites/salentoquindio/content/files/000388/19353_historia-ilustrada-libro-final--cc.pdf#page=13"],
        ["UNESCO · Coffee Cultural Landscape of Colombia", "https://whc.unesco.org/en/list/1121/"],
        ["ICOMOS · Coffee settlements and building traditions", "https://whc.unesco.org/document/151801#page=1"],
        ["Municipio de Salento · The railway at Boquía, p. 35", "https://salentoquindio.micolombiadigital.gov.co/sites/salentoquindio/content/files/000388/19353_historia-ilustrada-libro-final--cc.pdf#page=35"]
      ],
      chapters: [
        { t: "Two lines across the mountains", s: `[scene:salento/2] On [map:salentoPlaza@0.0086|Plaza de Bolívar], find the jeeps that leave for the Cocora Valley. Then turn to the uphill end of the square. [map:salentoReal@0.3948|Carrera 6, better known as Calle Real], runs towards a staircase. Follow that line with your eye and it appears to carry straight over the crest.

[scene:salento/3] From the [map:altoCruz@0.0096|Mirador Alto de la Cruz], the country beyond resolves into a succession of ridges. For centuries, a traveller going from the Cauca valley towards the Magdalena had to negotiate the Central Cordillera. The choice of pass affected where a mule could rest, where someone could sell provisions, and ultimately where a town could survive.` },
        { topic: "History", t: "A road built with prison labour", s: `[scene:salento/5] The first settlement in the municipal history lies below us, at [map:boquia@0.1428|Boquía]. Simón Bolívar passed through this district in 1830. The poor condition of the Quindío crossing was already a matter of national concern. In 1842, during the presidency of Pedro Alcántara Herrán, the government established a penal colony here. Prisoners supplied labour to maintain the road.

Imagine the work after a wet season. A line cut across a steep bank intercepts every little stream coming down it. Each needs a way across the track. Where water runs along the wheel rut or the hoof marks, it quickly cuts a deeper channel. Keeping a pass open was a permanent commitment of labour, long after the first path was cleared.` },
        { t: "The price of a dry site", s: `[scene:salento/5] Boquía had water and room near the river. It also lay within reach of floods from the stream and the Quindío River. During the 1860s residents moved the centre of settlement uphill to Barcinales, the site of present day Salento. The date 1842 commemorates the earlier settlement. It tells you very little about the age of an individual balcony up here.

[scene:salento/2] At [map:salentoPlaza@0.0033|Plaza de Bolívar], look across to the church of [map:salentoCarmen@0.1314|Nuestra Señora del Carmen]. The level space in front of it is a considerable piece of engineering. Walk to a corner and look down the next block. The slope you see there gives a sense of how much effort went into securing a common piece of ground for ceremonies, trade and transport.` },
        { topic: "Railway", t: "The train that came once", s: `[scene:salento/5] Below the town, the valley offered another generation of surveyors a route across the mountains. This time they had to find a way through for a locomotive. A mule could turn sharply at a bend and recover its footing on a steep pitch. A train needed a long curve and a gentle climb.

Near [map:boquia@0.0078|Boquía], a railway bridge carries that curve across a stream on four arches. The deck stands about twelve metres above the water. From below, the piers divide the crossing into short spans. From above, the bend carries on almost as if the ravine had never interrupted it.

[scene:salento/5] The municipality’s history of [map:explanacion@0.0864|La Explanación] gives the line a remarkably short working life. A station went up in the nineteen forties. In 1949 a train arrived for its inauguration. According to the local account, that first train was also the last.

There is a particular kind of ruin here. The masonry went on doing its job, carrying a track bed across a gap, long after the reason for making the crossing had gone. For the history of transport through Salento, that empty bridge deserves a place alongside the old mountain road and the line of jeeps waiting on the square.` },
        { topic: "Architecture", t: "A street in section", s: `[scene:salento/0] Choose a stretch of [map:salentoReal@0.0409|Calle Real] with several adjacent doorways. Follow the line where each door meets the pavement. The street rises continuously. The house floors rise in steps, and the difference has to be taken up in thresholds, plinths and changes of ceiling height.

The shop is usually the easiest part of a house to change. A wide pair of shutters can open a whole room to passing trade. Deeper in the plot, a courtyard and a covered gallery tend to persist. They supply the daylight, ventilation and circulation that every subsequent use of the building will need. If a door stands open, look for a second patch of sky beyond the first room.` },
        { t: "What happens after picking", s: `[scene:salento/1] At a coffee farm such as [map:ocaso@0.0593|Finca El Ocaso], the land falls away again. Follow the fruit from the receiving point to the pulper, then towards washing and drying. Gravity can do part of the work of moving a heavy wet crop. Drying asks for just the opposite geometry, a broad, nearly level surface with good exposure to the sun.

Across the coffee region, one ingenious solution was a drying floor with a roof that could slide over it when rain arrived. Imagine the area of that roof in motion. The most technically ambitious part of a modest farm might be the one piece of architecture the family had to move every afternoon.` }
      ]
    },
    "cocora": {
      type: "nature",
      title: "The missing generation of wax palms",
      mins: 3,
      sources: [
        ["Colombia Forestal · Calculating the age of a wax palm", "https://revistas.udistrital.edu.co/index.php/colfor/article/view/3959/"],
        ["Wax palms and the future of the Cocora pastures", "https://revistas.udistrital.edu.co/index.php/colfor/article/download/3959/5891/17578#page=1"]
      ],
      chapters: [
        { topic: "Botany", t: "Wax palms above the Quindío", s: `[scene:cocora] Stop near the blue trailhead gate and tilt your head right back. You are standing in the upper basin of the [map:quindioRiver@0.1764|Quindío river], directly below the high volcanic reserve of Los Nevados. Those stark, solitary trunks rising out of Andean pasture are Ceroxylon quindiuense, the wax palm. Reaching up to sixty metres tall, they are the tallest palms on earth. Yet they did not evolve in open fields. They grew up inside dense mountain cloud forest, whose thick undergrowth once shaded their roots.` },
        { t: "From pasture to cloud forest", s: `[scene:cocora/2] Leave the open cow pastures on the anticlockwise loop and the [map:quindioRiver@0.0836|Quindío river] leads you straight into cool, damp cloud forest. Even in a drier January, mist and brief showers roll through after midday and leave forest paths slick with mud. Off a signed spur trail at roughly 2,760 metres sits [map:acaime@0.4666|Acaime], a small private reserve where six to eight hummingbird species dart around porch feeders. Higher up at the ridge-top farmhouse of [map:montana@0.6804|Finca La Montaña], near 2,860 to 2,900 metres, the wind bites cold and temperatures dip fast, so dress in layers and pack a dry spare top.` },
        { topic: "Land use", t: "How cattle changed the valley", s: `[scene:cocora@1] Much of the valley floor is private farmland. When ranchers cleared the cloud-forest undergrowth for cattle and left the mature palms standing, they created the scene travellers photograph alongside a serious problem for the trees. Young seedlings need shade and fences if they are to survive grazing cows. In 1985 Colombia named the wax palm its national tree by law, after years of people scraping candle wax from its pale trunks. Today private farm gates collect cash tolls beside fenced palm nurseries.` },
        { topic: "Conservation", t: "Counting the years before a trunk appears", s: `[scene:cocora] A field of very tall palms can hide the collapse of an entire population. The clue is the distance between the ground and the first leaves. In a patch of forest, palms of different ages occupy different levels. In an open pasture the crowns can all seem to float at the same height.

Botanists studying the wax palms of the Central Cordillera had to account for a long period missing from the measurements of the trunk. A young palm can spend decades as a rosette of leaves close to the ground. In one estimate the researchers allowed fifty seven years for that stage alone.

[scene:cocora/2] Farther up the trunk, every leaf that drops leaves a mark. Estimates of how many leaves a palm produces in a year help turn a series of scars into a rough calendar. Now consider the time horizon of a farmer fencing off young palms today. Success may look like a patch of low, untidy vegetation for much of a working lifetime.` }
      ]
    },
    "manizales": {
      type: "city",
      title: "Coffee, concrete and a city on a ridge",
      mins: 9,
      sources: [
        ["Universidad de Buenos Aires · Bahareque and the earthquake house", "https://www.publicacionescientificas.fadu.uba.ar/index.php/construccioncontierra/es/article/download/996/1435#page=4"],
        ["Centro Histórico de Manizales · The cathedral and reconstruction", "https://centrohistoricomanizales.com/recorre-nuestro-centro-historico/inmueble-09/"],
        ["Alcaldía de Manizales · The freight cable", "https://centrodeinformacion.manizales.gov.co/el-cable-vuelve-al-cable/"],
        ["Universidad Nacional · The El Cable campus", "https://agenciadenoticias.unal.edu.co/detalle/trazan-plan-especial-para-proteger-campus-de-el-cable"],
        ["Alcaldía de Manizales · Guardianas de la Ladera", "https://manizales.gov.co/servicios/guardianas-de-la-ladera/"],
        ["Arquidiócesis de Manizales · Construction and earthquake damage", "https://arquidiocesisdemanizales.com/catedral-de-manizales/"]
      ],
      chapters: [
        { t: "Where a street can go", s: `[scene:chipre] At [map:chipre@0.004|Chipre], on the western edge of Manizales, wait for an opening in the cloud. The countryside below seems to fold in on itself. Pick a roof on the opposite hillside and try to work out how you'd get there. A short journey for the eye might take a mule half the morning.

[scene:manizales] Now turn towards the centre. The astonishing thing about the [map:manizales@0.1451|old town] is how ordinary its plan looks. There's a [map:manizales-plaza@0.2981|central square], a cathedral and a grid of rectangular blocks. You could draw something very similar on a sheet of paper for a town on a level plain. The cost of imposing that drawing on this particular mountain becomes apparent at the first cross street.

Follow a pavement downhill for half a block. Count the number of steps between the pavement and each successive shop. A single level floor can begin flush with the street at one end and finish a storey above it at the other.

The ridge gave the settlement a spine. As Manizales grew, its main avenues followed the crest eastwards. That makes the city easy to understand in one direction. For a household just a few streets down either side, the important distance is often the vertical one.` },
        { topic: "History", t: "The people in the bronze", s: `[scene:manizales-panorama] At the monument to the settlers, look at the animals. In one part of the sculpture men strain to pull a pack animal free of the ground. The work of moving things over these mountains gets a remarkable share of the bronze.

Manizales dates its foundation to 1849, during the movement of settlers south from Antioquia. Families cleared farms and traders established connections between the mining districts to the north and agricultural settlements further south. The heroic word used for this process, colonisation, deserves a pause. The region had a long Indigenous history. And claims to unsettled land on a map could overlap both existing uses and large private concessions.

Coffee eventually made the difference between a regional trading post and a city able to pay for ambitious engineering. The crop could be grown on steep plots and processed in stages. A grower could remove the fruit and dry the beans on the farm. Further down the chain somebody had to grade, finance, warehouse and transport them.

Those activities concentrated in town. When Manizales became the capital of the new department of Caldas in 1905, administrative offices joined the commercial houses. A hillside covered in small farms was generating the demand for a surprisingly metropolitan centre.` },
        { topic: "Architecture", t: "Guadua and earthquake resistance", s: `[scene:old-church] Imagine commissioning a two storey house here towards the end of the nineteenth century. You might ask for thick walls of rammed earth. Clay rich soil could be compacted in layers between temporary boards, leaving a massive wall with a fine, continuous plaster finish. A second floor built the same way would put a great deal of weight high above the street.

Repeated earthquakes gave builders a reason to experiment. One arrangement acquired a wonderfully direct name, the earthquake style. A heavy ground floor supported a much lighter upper storey of timber and bamboo, woven or split into a lattice and coated with earth. The technique is known as bahareque.

The local bamboo, guadua, is a hollow tube with stiff joints at intervals along its length. Split it open, flatten it and you have a surface that will take a coating. Leave the hollow bamboo pole intact and it can serve as a post or beam. Several trades could work on the same house using quite different parts of the plant.

There's a trap here for anyone trying to identify structure by eye. A coat of plaster and a cornice can give an upper wall the appearance of solid masonry. Look instead under a projecting balcony or at an unfinished rear elevation. That's where the weight of the building often reveals itself.

That ambiguity developed into a local art. Builders fixed sheets of pressed metal to some frames, or applied cement mortar over mesh to others. A street could acquire the rusticated base and elaborate window surrounds of a European town house without requiring anyone to haul dressed stone up the mountain. What looks like a change of architectural allegiance may be evidence of an ingenious continuity in the carpenter's trade.` },
        { t: "The freight cable to Mariquita", s: `[scene:herveo] At [map:herveo@0.0029|El Cable], look up through the timber lattice of the tower of Herveo. The uprights lean towards each other. Shorter diagonal members keep each bay from racking sideways. Seen against the sky, the whole assembly is remarkably transparent.

This tower once stood far from its present site. It belonged to a freight line that crossed the Central Cordillera to Mariquita, on the other side of the mountains. Completed in 1922, the line extended for about seventy two kilometres. From Mariquita, rail connections gave access to the Magdalena River and the long journey towards the Caribbean.

Think of a bag of coffee changing vehicles. On a mule track, the animal has to negotiate every descent to a stream and every climb out again. A suspended load can cross the same hollow in a straight line. The price of that shortcut is concentrated at the supports, where materials and men still have to reach some exceptionally awkward pieces of ground.

Most of the towers were steel. The timber survivor was dismantled and brought to Manizales after the line closed. Beside it the former terminal became part of the National University's architecture school. Students arriving for a design class enter a building whose dimensions were once governed by the handling of freight.` },
        { topic: "Rebuilding", t: "Three fires and a new skyline", s: `[scene:manizales-cathedral] The cable began operating in the same year as the first of three great urban fires. The fires of 1922, 1925 and 1926 exposed the other side of the earthquake house. Light timber frames, roof spaces and the close proximity of neighbouring buildings allowed a fire to travel through a block. The last of the three destroyed the wooden cathedral.

[scene:manizales-plaza] From the open side of [map:manizales-plaza@0.06|Plaza de Bolívar], outside any barriers, compare [map:manizales-cathedral@0.1035|the cathedral] with the commercial streets leading away from it. Both belong to the response to that emergency. In roughly five years, around two hundred buildings went up again in the centre. Owners who had been building at different moments and to different tastes suddenly had to commission work at much the same time.

That helps explain the extraordinary consistency of the street elevations. Look along the parapets, then lower your eye to the divisions between shopfronts. The recurring classical details give a row of separate properties the presence of a single composition.

[map:manizales-cathedral@0.0|The cathedral] takes another course. The French architect Julien Polty used the pointed arches and vertical emphasis of Gothic construction. Italian contractors realised the design in reinforced concrete. Consider the work behind one repeated opening. A carpenter first had to build its shape in reverse, in timber, so that wet concrete could be poured into it. Wood was essential to building a skyline intended to survive fire.

[scene:manizales/4] The Italian firm Papio Bonarda began work on [map:manizales-cathedral@0.1512|the new cathedral] in February 1928. The next great test came from below. On the thirtieth of July, 1962, an earthquake brought down sculpture from the towers. The figure of Christ on the central tower alone weighed six tonnes. In August 2026 another earthquake damaged the cathedral. From the square, look at how the narrow pinnacles rise above the much wider structure below.

On a drawing of the elevation, a statue that high up can look like the final stroke of a pen. To an engineer calculating how a tower will sway, six tonnes at the very top is one of the first things to consider.` },
        { t: "After the rain", s: `[scene:dusk] When it rains in Manizales, watch the edge of a road. Water runs against the kerb, disappears into an inlet and emerges further down the slope. Follow that sequence with your eye and you'll see a second system of circulation, every bit as carefully engineered as the streets.

Some of the most important public works here are small enough to step across. A lined channel intercepts runoff before it can enter the soil. A drain relieves pressure behind a retaining wall. A flight of concrete steps in a watercourse breaks up the force of the descent. A bag of rubbish caught at the wrong point can change the performance of the whole system.

Since 2003, women employed by the city's Guardians of the Slope programme have inspected and maintained these works. They clear channels, report damage and talk to residents about what happens to water coming off a roof or out of a household pipe. The programme treats knowledge of a particular hillside as a professional skill.

[scene:chipre] Go back in your mind to that view from [map:chipre@0.0964|Chipre]. You could tell the history of Manizales through spectacular structures, from the tower at Herveo to the needles of [map:manizales-cathedral@0.4831|the cathedral]. After an afternoon shower, a clear drain at the foot of a staircase has an equally good claim to represent the city.` }
      ]
    },
    "riosucio": {
      type: "town",
      title: "Two parishes, one carnival",
      mins: 5,
      sources: [
        ["Academia Colombiana de Historia · The two settlements", "https://academiahistoria.org.co/wp-content/uploads/2023/02/BHA-874.pdf#page=188"],
        ["Gobernación de Caldas · Architectural inventory", "https://www.caldas.gov.co/media/pdf/2014/infomunicipios/INFORMACION%20DE%20RIOSUCIO.pdf#page=24"],
        ["Gobernación de Caldas · Carnival traditions", "https://www.caldas.gov.co/media/pdf/2014/infomunicipios/INFORMACION%20DE%20RIOSUCIO.pdf#page=34"],
        ["Carnaval de Riosucio · Performances from house to house", "https://carnavalderiosuciocaldas.org/cuadrillas/"]
      ],
      chapters: [
        { t: "The distance between two squares", s: `[scene:riosucio/4] Find [map:ingruma@0.0139|Cerro Ingrumá], the steep mass of rock above Riosucio. Use it as your fixed point for a short experiment. Start at the church on the upper square and walk towards the lower one. Count how many blocks it takes before you encounter another church facing another fully formed public square.

[scene:riosucio/1] The answer is about one. Each square has enough room for a market, a procession and a sizeable crowd. Each could organise a small town on its own. In fact, each did. The short walk you have just made would once have taken you across a boundary between two jurisdictions.` },
        { topic: "History", t: "A disputed piece of ground", s: `[scene:riosucio/4] On the slopes of [map:ingruma@0.0251|Ingrumá], access to land had been contested for generations. One community came from Quiebralomo, a gold mining district whose history included the labour of enslaved Africans. The other came from the Indigenous community of La Montaña. In 1769 the colonial authorities assigned disputed land to the two communities in common. It took decades to reach even a limited agreement about living there.

Two parish priests, José Ramón Bueno and José Bonifacio Bonafont, were instrumental in negotiating the move. Riosucio celebrates its foundation on the seventh of August, 1819. Yet the two groups laid out their settlements separately. The people of Quiebralomo established themselves around [map:sanSebastian@0.717|San Sebastián], on the upper ground. The people of La Montaña built around [map:candelariaRio@0.9021|La Candelaria], below.

Accounts of the early town describe a fence separating the [map:parishSquares@0.2|two sides]. In 1846 the provincial government ordered their administrative union. A line on a map could disappear in an afternoon. The two sets of streets, meeting places and parish loyalties had a much longer life.` },
        { topic: "Architecture", t: "A history of repairs", s: `[scene:riosucio/5] Look up at the [map:rioUpper@0.0263|church of San Sebastián]. Fired brick gave this parish a very different building tradition from the timber construction associated with the church below. Residents read distinctions of status into that choice of materials. As a structural comparison, it gets more complicated.

[scene:riosucio/6] The story of the [map:rioLower@0.0268|church of La Candelaria] includes a dome that came down on Christmas Day in 1924, damage to the towers in the earthquake of 1938, and another earthquake in 1961. Stand far enough back to see where the towers meet the body of the church. Tall, slender elements and a broad low nave can move quite differently when the ground shakes. Their junction is a particularly demanding piece of design.

When you date a church like this, decide which part you're dating. The parish, the footprint, the supporting structure and the skyline can each belong to a different generation.` },
        { topic: "Carnival", t: "A republic for six months", s: `[scene:riosucio/0] By the time the first visitors arrive in January, a rival government has been operating in Riosucio for half a year. Its officials have installed a carnival republic. They have even issued decrees. The language sounds grand enough to come from a government office, until the speaker reaches the rhyme.

From July through December the writers work their way through the affairs of the town. They borrow the pomp of political speeches and address their complaints to the Devil. A local official who spends the working week issuing instructions can find himself the subject of a public decree at the weekend.

[scene:riosucio/2] Every edition needs a new Devil. The makers have a few fixed points to work with, among them the horns and the tail. The expression, the posture and the proportions are open to negotiation. The resulting figure has to be legible from the far side of a crowded square.

The performers have a second, much more intimate stage. A cuadrilla, a group that writes and performs together, can take its verses into a house. There a raised eyebrow will carry a joke that would be lost in the open air. A good performer needs to know how far away the audience will be.` },
        { t: "Where the fence used to be", s: `[scene:riosucio/0] In January of every odd numbered year, the performers take over the streets between the squares. Some of the best lines in their songs depend on knowing a local dispute down to the last detail. A visitor hears a rhyme. The neighbour hears an accusation and recognises the accused.

[scene:riosucio/2] The great figure of the Devil presides over this licence to speak. The festival has its own proclamations, its own mock authorities and a final farewell. So walk once more from [map:sanSebastian@0.4751|the upper square] down to [map:candelariaRio@0.5301|the lower one]. For the carnival, the awkward duplication inherited from two rival settlements is a tremendous advantage. A procession has somewhere to go.` }
      ]
    },
    "medellin": {
      type: "city",
      title: "Who gets to cross the valley?",
      mins: 9,
      sources: [
        ["Academia Antioqueña de Historia · The early city", "https://www.academiaantioquenadehistoria.org/wp-content/uploads/2023/09/Historia-de-Medellin-con-cuentagotas.pdf#page=125"],
        ["Agencia APP · Modern architecture and planning", "https://www.app.gov.co/assets/pdf/Arquitectura-Moderna.pdf#page=58"],
        ["Empresa de Desarrollo Urbano · The northeast and Juan Bobo", "https://www.edu.gov.co/publicaciones/item/39-modelo-de-transformacion-urbana-proyecto-urbano-integral-pui-zona-nororiental"],
        ["Centro de Desarrollo Cultural de Moravia · Neighbourhood memory", "https://centroculturalmoravia.org/un-lugar-de-la-memoria/"],
        ["Jurisdicción Especial para la Paz · La tierra comenzó a hablar", "https://www.jep.gov.co/documental-escombrera/Paginas/default.aspx"],
        ["Banco de la República · Betsabé Espinal and the Bello strike", "https://enciclopedia.banrepcultural.org/Betsab%C3%A9_Espinal"],
        ["El Espectador · Repairs to Biblioteca España", "https://www.elespectador.com/colombia/medellin/avanza-licitacion-para-remodelar-el-parque-biblioteca-espana-en-medellin-article-548503/"]
      ],
      chapters: [
        { t: "A river you can barely reach", s: `[scene:river] On the metro in Medellín, there's a curious moment when the river is close enough to see through the window, yet you have very little idea how you'd reach its bank on foot. Between you and the water are strips of concrete, traffic lanes, fences and the railway itself.

The Aburrá Valley runs roughly south to north through the mountains of Antioquia. Streams come down both sides, cutting deep folds into the slopes before joining the river. From high up, a neighbourhood on the next spur can look almost close enough to touch. Getting there may mean descending to a bridge and climbing all the way back up.

Those two conditions, easy movement along the valley and difficult movement across it, have a great deal to do with the distribution of opportunity here. They also help explain why a footbridge can have as much consequence for a neighbourhood as a new railway station.

The concrete channel below the train is a twentieth century construction. Imagine giving the river back its bends and the land it used to flood. You'd have to move some of the most expensive infrastructure in Colombia. The making of that narrow strip of dry ground is a good place to begin the history of modern Medellín.` },
        { topic: "History", t: "From a trading square to a factory town", s: `[scene:berrio] The Spanish town established in 1675 took shape east of the river, around today's [map:berrio@0.2803|Parque Berrío]. Stand near the church of La Candelaria and listen to a train arriving overhead. The old commercial heart and the modern transport system occupy almost exactly the same piece of ground.

Gold mining elsewhere in Antioquia helped make merchants here wealthy. Supplying mining settlements meant extending credit, assembling mule trains and maintaining contacts over long distances. When industrial production began to expand around the turn of the twentieth century, local investors could draw on commercial skills developed in that trade.

[scene:bello] Textile production changed the scale of the valley. A spinning or weaving mill needed power, a reliable supply of water, a large workforce and space for long runs of machinery. Some of the most important mills were established beyond the old city, in places like [map:bello@0.8261|Bello] to the north and the southern suburbs.

Women made up a substantial part of the early textile workforce. A factory whistle imposed a common timetable on households that might still have to walk a considerable distance to the gates. Look again at the linear shape of the metropolitan area. Long before there was a metro, the working day had begun to tie several different towns together.

In 1920, women at the textile mill in [map:bello@0.0963|Bello] went on strike. Among their leaders was a young worker called Betsabé Espinal. Their demands included better pay and the removal of abusive supervisors. For a few weeks the concentration of workers behind the factory gates gave them a formidable collective advantage. They could bring the production of cloth to a halt, and make the conditions inside the mill a subject of debate throughout the valley.` },
        { topic: "Urban planning", t: "Drawing a modern city", s: `[scene:river] By the middle of the twentieth century, engineers were straightening the river and reclaiming land along it. The planners Paul Lester Wiener and José Luis Sert made the valley the organising unit of their [map:river@0.5195|pilot plan for Medellín]. Their drawings gave industry and rapid transport a place along the floor, with residential districts climbing away from it.

Look for the thin fingers of green in a drawing of that plan. The streams descending from the mountains offered a way of bringing open space right through the residential districts. In principle, a child could leave a house and follow a green corridor towards a school or playing field without encountering a major road.

[scene:metrocable] What got built was uneven. The engineering of the main river advanced. On the tributaries, rapid population growth and a desperate demand for affordable land put houses right up against the water. Families arriving from rural districts, many displaced by political violence, built on sites that formal developers had passed over.

Stand on a bridge over one of those smaller streams. A single section through the valley now contains the remains of several plans. There's the watercourse, the road that crosses it, a retaining wall, perhaps the back of a kitchen balanced on columns. The last of those was somebody's solution to a housing problem the metropolitan plan had left unresolved.` },
        { t: "Moravia and the city’s waste", s: `[scene:explora] Near Universidad station, the city presents a magnificent collection of public architecture. [map:explora@0.2857|Parque Explora] lifts large red exhibition rooms above an open ground floor. Across the way in the [map:botanical@0.597|Botanical Garden], the Orquideorama assembles a canopy from branching structures that repeat like cells in a honeycomb.

[scene:moravia] A short distance further north is a hill with a very different construction history. In 1977, the municipality began using part of the already inhabited district of [map:moravia@0.4988|Moravia] as a rubbish dump. As the pile grew, families recovered material for sale and for building. People made homes on the mound itself.

Listen to residents describe the neighbourhood and the chronology changes. There were houses here before the dump. There were committees, football games, struggles over services and a long history of organising to stay in the area. A plan that colours the whole site as contaminated land can tell you a great deal about the soil and almost nothing about those relationships.

The cultural centre in [map:moravia@0.0489|Moravia], designed by Rogelio Salmona, places an open court at the heart of a low brick building. Its neighbourhood archive holds photographs and testimony. If you've just come from the science museum, consider the difference between exhibiting a collection and giving a community the means to assemble its own.` },
        { topic: "Transport", t: "Metrocable and the hillside library", s: `[scene:metrocable] Medellín's metro opened in 1995. In 2004, [map:metrocable@0.2381|Line K] linked the station at Acevedo with Santo Domingo, high on the northeastern slope. Take a seat facing downhill if you can. Within a few minutes the roofs resolve into individual terraces, stairways and paths.

From the cabin, choose a house and trace a route to the nearest station. How many times does the route change level? Is there a crossing over the stream? Could someone carrying shopping, or pushing a child in a buggy, actually use it?

Those questions shaped the integrated urban project in the northeast. The cable attracted international attention. Much of the design work took place in the gaps below it, where teams negotiated routes for paths, bridges, small squares and improvements to housing.

Along the stream of Juan Bobo, one particularly difficult task was to move homes away from dangerous ground while keeping families close to their existing neighbours. New apartment buildings occupied some of the scarce buildable land. Other houses could be improved where they stood.

It's worth holding those two scales together. An engineer can calculate the hourly capacity of the cable with considerable precision. Whether a particular household can benefit from it may depend on the position of a single flight of steps.

[scene:medellin/1] The [map:bibliotecaSavio@0.0018|library at Santo Domingo Savio] offers a harder test of access. Giancarlo Mazzanti’s three dark buildings opened in 2007 as the Biblioteca España. The silhouette was instantly recognisable from the cable. The trouble lay in a detail almost impossible to see from a passing cabin. The stone cladding was coming away from its support.

In 2015 the library closed. A child starting primary school that year could grow to adulthood during the reconstruction. A public building can remain a landmark on the skyline for every one of those years while the people living closest to it lose the use of the rooms inside.` },
        { t: "The view from the west", s: `[scene:comuna] Across the valley, in [map:comuna@0.0535|Comuna 13], visitors often begin with a ride on the outdoor escalators. They climb a sequence of short, steep runs through the settlement. At each landing there's a change of direction and a new view. Shops, performers and visitors now occupy many of those pauses.

There's a harder history to locate from a viewing platform. During the armed conflict, guerrilla militias, paramilitary groups and state forces fought over these western approaches to the city. In October 2002, the military operation known as Orión entered these neighbourhoods. Families have spent decades looking for people who disappeared.

At a site known as La Escombrera, construction debris accumulated on the mountainside. Relatives insisted that the ground contained the remains of missing people. After years of campaigning, forensic teams working under Colombia's transitional justice system began recovering human remains there in 2024.

A city tells its history partly through what it builds and partly through what it agrees to excavate. At the top of the escalators, look back across to the cable line on the opposite slope. Both are ingenious answers to the problem of distance. The work of the families at La Escombrera asks a different question. Whose knowledge of the ground carries enough authority to make a city stop and look beneath it?` }
      ]
    },
    "guatape": {
      type: "town",
      title: "An inland shore and a street of memories",
      mins: 5,
      sources: [
        ["Universidad de Antioquia · Guatapé and the preservation of memory", "https://delaurbe.udea.edu.co/cultura/guatape-entre-conservar-su-historia-y-continuar-transformandose/"],
        ["Guatapé · Calle del Recuerdo", "https://www.guatapecolombia.net/sitios/calle-del-recuerdo/"],
        ["Museo Histórico de El Peñol · Recollections of the relocation", "https://www.museohistoricoelpenol.com/45-anos-del-nuevo-penol/"],
        ["Diócesis de Sonsón Rionegro · Negotiating a new parish", "https://www.diosonrio.org.co/noticias/celebramos-65-anos-de-creacion.html"],
        ["Municipio de El Peñol · The old town in a public mural", "https://elpenol-antioquia.gov.co/Transparencia/BancoDocumentos/Sentimiento%20Pe%C3%B1olense.pdf#page=9"]
      ],
      chapters: [
        { t: "A contour you can see", s: `[scene:guatape/0] From the [map:penol@0.0082|Piedra del Peñol], pick out a narrow finger of water and follow it inland until it disappears among the trees. Imagine a stream running down the middle of that inlet. Extend its course out across the open water until it meets another drowned stream. Piece by piece you can recover the drainage plan of the valley.

The reservoir gives you something a topographic drawing usually keeps on paper. A single contour, at the present water level, runs right around the landscape. A hilltop that just breaks that plane becomes an island. A shallow saddle that used to connect two farms may now lie a short distance below the surface.` },
        { topic: "History", t: "Who moved, and who stayed", s: `[scene:guatape@1] In the second half of the twentieth century, the hydroelectric scheme on the Nare River transformed two neighbouring towns in quite different ways. In 1978 the people of El Peñol moved to a new municipal centre. Even the cemetery had to be transferred. A familiar network of paths between houses, fields, relatives and graves had to be assembled again on another site.

[scene:guatape/3] Guatapé lost farmland and part of its old urban fabric, yet its centre remained. Walk inland from the [map:guatapeMalecon@0.2885|Malecón] towards the church of [map:guatapeCarmen@0.3674|Nuestra Señora del Carmen]. The church faces the plaza. The busiest new frontage faces the water. In a few minutes you have crossed between two quite different ideas of where a town should put its front door.` },
        { topic: "Resettlement", t: "What counts as a replacement?", s: `[scene:guatape/3] The museum in El Peñol marks the ninth of April, 1978, as the date of the move. A date fits on a plaque. The negotiations over what the new town should contain occupied years.

Two contracts give a sense of the difficulty. The Contrato Maestro set out obligations towards the community. The parish had a separate agreement of its own. In the old town, the congregation had built a church on the square over generations, beginning in the middle of the nineteenth century. What would it take to compensate a parish for that work?

The cost of the walls and the roof could be measured. Much harder to price was the position of the church in relation to a house, a shop or a path coming in from the countryside. Rebuilding each of those structures separately offered no guarantee that people would meet on the way to mass as they had before.

[scene:guatape/1] On [map:recuerdo@0.008|Calle del Recuerdo] in Guatapé the town chose to preserve a relationship that a surveyor could measure quite precisely. Two lines of houses face one another across a narrow street. A neighbour sitting in a doorway is still within speaking distance of the person opposite.` },
        { topic: "Zócalos", t: "Chepe Parra and the painted zócalos", s: `[scene:guatape/5] Find a section of wall where the plaster changes texture below the window. In Spanish, this lower band is the zócalo. It's where a façade takes the brunt of rain bouncing off the paving, animals brushing past and loads set down against it. Making that part of a wall separately repairable has a very practical logic.

Around 1919, José María Parra Jiménez, known locally as Chepe, began turning those protective bands into sculpted pictures. The panels predate the reservoir by half a century. Look along a single house and watch the way the mason deals with a doorway. Does a run of identical motifs end neatly at the jamb? Is one panel shortened? That small adjustment tells you something about how the work was set out.` },
        { t: "A street assembled after the flood", s: `[scene:guatape/1] On [map:recuerdo@0.0077|Calle del Recuerdo], the cobbles themselves are part of the exhibition. A local civic movement worked to give the town a future after the flooding. Its ornamentation committee helped select streets for improvements. Reliefs by Chepe Parra salvaged from the flooded neighbourhood found a home here.

Think about what was carried over. A relief panel can be lifted, moved and fixed to a different wall. A street depends on the way people use several buildings together. It takes rather longer to reconstruct the walk from home to a familiar shop, or the habit of sitting outside a particular door.

[scene:guatape/5] At the [map:zocalos@0.0044|Plazoleta de los Zócalos], the coloured bands run up steps and around the edges of a little amphitheatre. Here a detail once found at ankle height has become the organising device for an entire public space. Look back towards the lake. You can now put dates in the right order for three things often taken for a single picturesque scene. First the reliefs, then the water, then the deliberate making of a place to remember.` }
      ]
    },
    "jardin": {
      type: "town",
      title: "A stone church in a town of timber",
      mins: 5,
      sources: [
        ["Fundación Ferrocarril de Antioquia · Design and conservation of the church", "https://fundacionferrocarrildeantioquia.com/proyectos/templo-de-la-inmaculada-concepcion/"],
        ["Municipio de Jardín · Building the square and basilica", "https://jardinantioquia.micolombiadigital.gov.co/sites/jardinantioquia/content/files/000251/12527_planestrategicoturismo_compressed.pdf#page=82"],
        ["Municipio de Jardín · The Rojas Peláez house, p. 86", "https://jardinantioquia.micolombiadigital.gov.co/sites/jardinantioquia/content/files/000251/12527_planestrategicoturismo_compressed.pdf#page=86"],
        ["Colombia Travel · Casa Museo Clara Rojas", "https://colombia.travel/es/jardin-antioquia/visita-la-casa-museo-clara-rojas-pelaez"]
      ],
      chapters: [
        { t: "A room furnished every morning", s: `[scene:jardin/0] Sit on the edge of [map:jardinPlaza@0.0421|Jardín’s main square] and look at the chairs. Moveable café furniture gives a remarkably precise account of how this space works. Watch the front row advance into the shade, groups turn to face the street and a clear route open up between one café and the next.

Now lift your eyes to the balconies. Along much of the perimeter, the roofs come to a similar height, about two storeys above the paving. Doors, painted shutters and upper galleries divide that long enclosure into the widths of individual houses. A family could replace every chair and repaint every shutter, and the proportions of the square would scarcely change.` },
        { topic: "Architecture", t: "A family house becomes a public library", s: `[scene:jardin/0] The siblings Clara and Moisés Rojas Peláez gave the town a house on [map:jardinPlaza@0.2428|the square]. The gift came with a problem familiar to anyone who has tried to fit a public institution into a family home. Where do you put the parts of the new programme that need more room than the old house can offer?

At the [map:jardinCulture@0.0102|Casa de la Cultura], the answer lies in the depth of the plot. The house holds a collection of antiques named for Clara, as well as a historical archive. A newer building at the rear makes room for a library.

A collection of household objects can take advantage of small rooms. A reader needs a place to sit, daylight on the page and a little distance from the conversation at the front door. A shelf full of books imposes a considerable load on a floor. A library makes different demands on the structure as well as on the plan.

[scene:jardin/0] From the café tables on the square, most of that transformation is invisible. A photograph taken from here could document a century of changes in paint colour and miss the moment when the people of Jardín acquired the right to walk through the door.` },
        { topic: "History", t: "The town before the towers", s: `[scene:jardin@1] Settlers laid out Jardín in the 1860s as families from Antioquia pushed into the mountains of the southwest. Early accounts mention a chapel, a school and houses built with earth, cane and lime. The rectangular grid made it possible to measure out building plots in advance. Beyond the grid, access to a coffee farm depended on the course of a stream or the position of a pass.

By 1904 the church still had walls of rammed earth, a timber structure and a tiled roof. A visiting bishop complained about the quality of the wooden front, the altar and even the number of benches. What especially offended him was how poorly the church compared with the attractive town around it. The square we admire for its unity once struck an influential visitor as seriously out of balance.` },
        { t: "The long journey of a stone", s: `[scene:jardin/0] Construction of the present [map:jardinChurch@0.0586|Basilica of the Immaculate Conception] began in 1918. The Italian Salesian designer Giovanni Buscaglione drew up the plans. Master builder Ángel José Botero directed the work. Local accounts remember parishioners helping to haul volcanic stone from the quarry at Las Peñas.

Choose one block high in a tower. Before anyone lifted it, someone had to separate it from the rock, bring it down a mountain track, dress its faces and decide where it would sit. Multiply those operations by the number of blocks you can see. The church was inaugurated in 1932 while parts of its front and towers were still incomplete.

Follow a pointed arch down to its springing point, where the curve begins. The mouldings continue down the pier in narrow vertical bands. That's one of the visual tricks of the Gothic revival. A structure assembled from thousands of short horizontal beds of stone appears to rise in long uninterrupted lines.` },
        { topic: "Transport", t: "A second way to span the valley", s: `[scene:jardin/2] On the outskirts, [map:garrucha@0.0441|La Garrucha] crosses the ravine of the Río Volcanes. From the side you can see the sag in the cable. The loaded cabin hangs below a line held in tension between supports on opposite slopes. The masons of the basilica had to keep the thrust of an arch within the thickness of the stone. Here you can watch a suspended load change the shape of its own support.

[scene:jardin/1] Water has made another kind of opening at the [map:esplendor@0.086|Cueva del Esplendor], where a cascade falls through the rock overhead. Closer to the square, the wooded bank at [map:rocas@0.3633|Jardín de Rocas] shelters the Andean cock of the rock. Look back from the edge of town towards the two spires. Those towers make an excellent survey mark. Almost every time you cross a fold in the land, you can measure your position against them.` }
      ]
    },
    "barichara": {
      type: "town",
      title: "Earth between two boards",
      mins: 6,
      sources: [
        ["Municipio de Barichara · Traditional building materials", "https://baricharasantander.micolombiadigital.gov.co/sites/baricharasantander/content/files/000286/14264_pedt--barichara.pdf#page=146"],
        ["Municipio de Barichara · The stone road and local crafts", "https://baricharasantander.micolombiadigital.gov.co/sites/baricharasantander/content/files/000286/14264_pedt--barichara.pdf#page=102"],
        ["Radio Nacional · Ramón Atuesta Neira on testing earth", "https://www.radionacional.co/cultura/tapia-pisada-herencia-viva-de-la-construccion-en-tierra"],
        ["ArchDaily · Casa La Ilusión, drawings and photographs", "https://www.archdaily.com/es/1017855/casa-la-ilusion-andres-rubio-tellez-arquitecto-sas"],
        ["Colombia Travel · Barichara’s stonework", "https://colombia.travel/en/node/4256"]
      ],
      chapters: [
        { topic: "Geology", t: "A town the colour of the ground", s: `[scene:barichara/7] At the [map:saltoMico@0.0077|Salto del Mico] lookout, turn away from the drop for a moment. Look at a cut bank, then at the colours of the paving, the roof tiles and any patch of wall where the finish has worn away. A mason, a tile maker and a builder of earthen walls have taken quite different things from this plateau.

The mason needs a bed of stone that splits predictably. The tile maker needs clay that can be shaped while wet and will hold its form through firing. For a rammed earth wall, a builder wants grains of several sizes that pack closely together. Too much clay and the wall can shrink and crack as it dries. The apparent harmony of colour in Barichara depends on a very precise discrimination between materials.

[scene:barichara/1] Ramón Atuesta Neira, a farmer and builder from El Guayabal, has a quick test for a batch of earth. He squeezes a handful, throws the little ball into the air and catches it. If it falls apart he needs more water. If the earth squeezes out between his fingers, he mixes in dry soil.

He learned to make both walls and roof tiles in his family. The test takes seconds. Its value lies in the builder having seen what becomes of hundreds of handfuls like that one after a wall has dried.` },
        { topic: "Architecture", t: "Rammed earth, one layer at a time", s: `[scene:barichara/1] A wall begins with two stout boards standing on edge, parallel to each other, on a stone base. The space between them is the thickness of the finished wall. A worker spreads a shallow layer of slightly damp earth inside this box. A second worker brings down a heavy rammer, moving along the layer until it is dense enough to receive the next one.

This is tapia pisada. Once a section is compacted, the builders release the shuttering and move it along. At an unfinished wall you may be able to read the dimensions of the formwork in the joints. Small holes can mark the positions of the timbers that held the two faces together.

Follow the wall up to its roof. A heavy tile covering needs good support, yet its overhang is one of the best protections the wall has against rain. At the bottom, the stone footing keeps the vulnerable earth clear of the splash zone. Much of the detail in between concerns getting water away from openings.` },
        { t: "A street of thresholds", s: `[scene:barichara/2] From the [map:baricharaCatedral@0.008|Cathedral of the Immaculate Conception], walk uphill towards [map:baricharaBarbara@0.1761|Santa Bárbara]. Look into the depth of a door opening. The thickness you saw in the builder's formwork becomes a place to pause in the shade. Where an entrance leads into a covered passage, the bright rectangle at its far end often belongs to an interior patio.

A courtyard house can have a remarkably quiet street front. Its busiest elevation faces inward, where a gallery links the rooms and the edge of the roof pours rain into the open space. In section, the house is a succession of changes in light, temperature and sound. A photograph of the façade misses most of it.

[scene:barichara/5] At the top of Calle Real, a carved stone cross marks the approach to the little square of [map:baricharaBarbara@0.2288|Santa Bárbara]. Beside the great ceiba stands a stone sculpture of a pair of oxen. The town has given working animals a place among its monuments. Moving a block of stone from the quarry to this height was once as much a matter of traction as of carving.` },
        { t: "Casa La Ilusión on a fourteen metre slope", s: `[scene:barichara/1] There is a revealing modern example in the historic centre. The site of Casa La Ilusión falls fourteen metres from one end to the other. That's enough height for several storeys. The architect Andrés Rubio Téllez divided the house into smaller buildings linked by terraces and gardens. In the street, the roof of any one part can keep company with the neighbours.

The builders used earth in four different ways. They rammed it between boards, shaped adobe bricks, filled light timber frames and pressed blocks in a mould. Even the plaster has a local recipe, combining earth, lime and horse manure.

From the pavement, the gardens of this private house are largely hidden. Picture a staircase with a garden on each landing. Each time a room steps down, another piece of garden comes within reach of a door. The architect has spent some of the distance between the rooms on making a series of small outdoor spaces.` },
        { topic: "Crafts", t: "Keeping the skills in town", s: `[scene:barichara/3] Barichara received national monument status in 1978. To preserve an earthen town, a register of buildings only gets you so far. Someone has to recognise suitable soil by touch, repair a washed out base and know when a damaged section can be retained. At the Escuela Taller, the former Aquileo Parra school has become a place for practical training in building and craft.

[scene:barichara/0] Leave town on the [map:caminoReal@0.0485|Camino Real]. The route towards [map:guaneTown@0.1666|Guane] has Indigenous antecedents. In the nineteenth century it became part of the transport network associated with the German merchant Geo von Lengerke. A restoration in 1996 added another chapter to its construction history.

On a sloping stretch, look for stones laid across the direction of travel. Notice where water can leave the surface and where a retaining edge holds the path above the hillside. In town you saw stone doing the quiet work of keeping an earth wall dry. Here, over kilometres of open country, the same relationship between stone, water and soil is under your feet.` }
      ]
    },
    "chicamocha": {
      type: "nature",
      title: "A bridge at the bottom of the canyon",
      mins: 4,
      sources: [
        ["Cañón del Chicamocha · The crossing at Jordán", "https://destinochicamocha.com/a-donde-ir/puente-de-lengerke-jordan/"],
        ["Gobernación de Santander · Restoring the camino real", "https://santander.gov.co/publicaciones/2343/gobernador-restaura-nuestro-patrimonio-historico/"]
      ],
      chapters: [
        { topic: "Geology", t: "The canyon from the rim", s: `[scene:chicamocha/1] Step up to the rim of the Chicamocha canyon and pause for a moment before taking a photograph. Straight ahead, the Chicamocha River has sliced a parched, sheer gorge deep through the mountains of Santander. Bare rock walls drop steeply toward a narrow canyon floor with scarcely any flat ground. Whether you look down from the rim beside the San Gil to Bucaramanga highway or gaze back up from [map:jordan@0.7087|Jordán] at four hundred and twenty-five metres, that severe drop dictated every mule road, stone wall, and bridge ever built here.` },
        { t: "The dry slopes", s: `[scene:chicamocha/4] Notice the shift in the air as soon as you start descending, because this canyon runs on two sharply different climates. In January's dry season, the upper rim sits in warm air, brisk gusts, and fierce high-altitude sun. Drop toward the river and the heat climbs fast. Down on the canyon floor, midday temperatures hit forty-two degrees Celsius, and the bare stone radiates every degree straight back at your legs. Dry slopes offer almost no shade, which is why locals treat the sun with respect and finish any descent by about eleven in the morning.` },
        { topic: "History", t: "From Guane trails to the tobacco trade", s: `[scene:chicamocha/5] The Guane people farmed these steep slopes first and cut trails linking settlements with ceremonial sites near modern [map:losSantos@0.1347|Los Santos], a history told in the small Guane museum inside the park. Spanish builders reworked the descent into a paved mule road with steady switchbacks, dry-stone retaining walls, and long stretches of steep gradient. In the nineteenth century Santander's tobacco and dry goods moved along those stone stairways. German merchant Geo von Lengerke funded upgrades, and in 1864 Irish engineer David McCormick opened a ninety-metre toll suspension bridge at [map:jordan@0.7706|Jordán] linking Guanentá and Soto. Later highways bypassed the gorge, until a newspaper counted just fifty-six residents in Jordán's centre.` },
        { topic: "Engineering", t: "What the toll paid for", s: `[scene:chicamocha/5] The descent from [map:losSantos@0.0322|Los Santos] draws out the journey in a series of bends. At the bottom every one of those turns brings a traveller to the same narrow point. At [map:jordan@0.5334|Jordán] a merchant could collect a toll on goods moving through an entire district simply by controlling the width of a bridge.

A suspension bridge made good economic sense here. A pier built in midstream would have taken the force of the river in flood. Cables allowed the builders to transfer much of the work to the two banks. The great pull at each end had to be resisted by an anchorage in the ground.

The approach was just as much a part of that investment as the span. On a paved mountain road, one loose stone can send a loaded mule stumbling. When Santander announced work on the old road between the bridge and the plaza of Los Santos, it faced a familiar problem. How do you improve the footing without losing the surface that records the work of earlier builders?` },
        { t: "On the trail", s: `[scene:chicamocha/0] You can meet this gorge in two contrasting ways. For scale without the climb, ride the six point three kilometre [map:chicaCable@0.1665|cable car] from [map:panachi@0.1886|Panachi], the theme park built on the rim in 2006, and view Luis Guillermo Vallejo's thirty-five bronze figures on a tobacco-leaf platform marking the 1781 Comuneros tax revolt. Or walk the three-metre-wide fitted stone mule road from [map:losSantos@0.6116|Los Santos] down nearly nine hundred metres into sun-bleached [map:jordan@0.7086|Jordán] and across McCormick's bridge. Finish any descent by eleven in the morning, then sit down to cabrito, pepitoria, and arepa santandereana.` }
      ]
    },
    "cartagena": {
      type: "city",
      title: "The harbour behind the walls",
      mins: 9,
      sources: [
        ["UNESCO · The port and its defensive system", "https://whc.unesco.org/en/list/285"],
        ["Banco de la República · Fortificaciones de Cartagena", "https://enciclopedia.banrepcultural.org/Fortificaciones_de_Cartagena"],
        ["Escuela Taller · The brickworks of San Bernabé", "https://fortificacionescartagena.com.co/es/destination/tejar-de-san-bernabe-o-de-los-jesuitas/"],
        ["Universidad del Valle · Building the colonial city", "https://historiayespacio.univalle.edu.co/index.php/historia_y_espacio/article/download/6877/9371/19390#page=9"],
        ["Banco de la República · Getsemaní", "https://enciclopedia.banrepcultural.org/index.php?title=Getseman%C3%AD"],
        ["UNESCO · San Basilio de Palenque", "https://ich.unesco.org/es/RL/el-espacio-cultural-de-palenque-de-san-basilio-00102"],
        ["Museo Histórico de Cartagena · Mercado de Bazurto", "https://www.muhca.gov.co/cartapedia_mercado-de-bazurto-127"],
        ["Escuela Taller · The submerged barrier at Bocagrande", "https://fortificacionescartagena.com.co/es/destination/escollera-de-bocagrande/"],
        ["Museo Histórico de Cartagena · The old public market", "https://www.muhca.gov.co/cartapedia_antiguo-mercado-publico-de-cartagena-15"]
      ],
      chapters: [
        { t: "Two entrances to a bay", s: `[scene:walls] From the [map:walls@0.0113|seaward wall] of Cartagena, look out at the Caribbean. You can spend a long time up here watching the waves without seeing the stretch of water that made the city rich. To find the old harbour you have to turn inland, cross the narrow streets and come out through the [map:clock@0.8963|clock gate].

The Spanish settlement founded by Pedro de Heredia in 1533 occupied the site of an Indigenous village called Calamarí. The choice of location gave the town a sheltered anchorage on one side and the open sea on the other. Between the two lay a complicated arrangement of islands, reefs and shifting sand.

[scene:skyline] Imagine arriving in a heavily loaded ship. To the south, the island of [map:tierraBomba@0.25|Tierra Bomba] divides the approaches to the bay. There are two openings, the wide mouth of Bocagrande and the narrow mouth of Bocachica. The names tell you the width. They tell you remarkably little about the depth.

Over the centuries, sand accumulated and channels opened again. Spanish engineers eventually built a submerged barrier across [map:bocaGrandeMouth@0.32|Bocagrande] to keep large vessels out. A captain could see a broad expanse of open water and still be obliged to take the [map:bocachica@0.61|narrow passage], under the guns of the forts. One of the city's most effective pieces of architecture was designed to disappear beneath the surface.

The barrier was completed in 1778. Its builders laid out three rows of large baskets to form a bed for the work, then capped it with stone. Think of the investment already sunk into fortifying the other channel. If deep water returned to Bocagrande, an entire system of batteries, magazines and barracks at Bocachica could be bypassed without firing a shot.` },
        { topic: "History", t: "What came ashore", s: `[scene:clock] At the [map:clock@0.0058|clock gate], imagine a line extending from the landing place through the entrance and into the first square. The open ground on either side of the wall gave room to unload, inspect, sort and sell. Beyond it lay the customs offices, warehouses and the houses of merchants who could arrange credit across an ocean.

Cartagena belonged to a system of Spanish fleets linking the Caribbean with Europe. Imported textiles, tools and wine passed through the port. Precious metals left the Americas under armed protection. Goods bound for the interior faced a further journey by water and overland towards the Magdalena River.

There was another traffic here. Cartagena became one of the principal ports through which captive Africans were brought into Spanish America. Survivors of the Atlantic crossing were examined and sold. Some were forced onwards to mines and farms. Others worked in the houses, workshops and construction yards of the port itself.

[scene:claver] The [map:claver@0.0006|church dedicated to Pedro Claver] preserves the memory of a Jesuit who ministered to the newly arrived captives. The geography of resistance extends much further. Inland, people who escaped slavery founded fortified settlements known as palenques. San Basilio de Palenque survives as a community with its own language and cultural institutions. Its history belongs as much to the making of Cartagena as the institutions around the customs square.` },
        { topic: "Architecture", t: "The walls and the harbour defences", s: `[scene:walls] After Francis Drake captured Cartagena in 1586, the Spanish Crown sent military engineers to strengthen its Caribbean ports. The Italian engineer Bautista Antonelli was among them. By then the problem of defending a city had been transformed by artillery.

Find a place where a ramp takes you to the top of the wall. The width of the surface under your feet is the first clue. A high, thin masonry wall offered a gunner an excellent target. A lower stone face backed by a great mass of earth could absorb much more punishment. The top was broad enough to move guns, ammunition and men.

[scene:bovedas] Now walk out to one of the angular projections, or bastions. Look sideways along the straight stretch of wall you've just followed. From here a defender could fire along its outer face. Someone approaching the foot of the wall might be invisible from directly above and entirely exposed from the side.

Each angle makes sense in relation to a second position. The same principle operates across a much larger distance at Bocachica, where forts on opposite sides watched the shipping channel. If you have a plan of Cartagena, try drawing the fields of fire in pencil. The empty triangles between buildings are some of the most deliberately designed spaces on the map.` },
        { t: "Who made the stonework?", s: `[scene:felipe] Look closely at a block in one of the older sections. You may see cavities and the outlines of marine organisms. Much of the material for the defences came from limestone deposits around the bay. The roughness of a weathered face makes it easy to forget how much processing went into a wall.

Quarrymen had to separate usable stone from the bed. Boat crews moved it across the water. Other workers burned limestone in kilns to produce lime for mortar. Brick and tile required clay, fuel and a different sequence of firing. Across the bay, the remains of the Jesuit brickworks of [map:felipe@0.787|San Bernabé] help locate part of that industrial landscape.

The building accounts bring together people working under profoundly different conditions. Enslaved workers laboured alongside paid artisans and men sentenced to forced labour. A specialist might be valued for the accuracy with which he cut a corner block while somebody else collected the money for his work.

Follow the joints around the sharp nose of a bastion. An engineer could establish that angle with a few lines on paper. Keeping the two faces true as the courses rose required a succession of decisions by masons on site. Their names are considerably harder to find than the signatures on the drawings.` },
        { t: "The second island", s: `[scene:trinidad] Cross towards [map:trinidad@0.0318|Getsemaní] and notice how the scale of the street changes. A large house in the old centre might take up a generous length of frontage, with a carriage entrance, an inner court and an upper gallery. In parts of Getsemaní a similar walk takes you past half a dozen front doors.

[map:trinidad@0.0|Getsemaní] developed on a neighbouring island outside the first enclosure. Sailors, artisans and labourers lived close to the landing places. The military difficulty was obvious. An enemy occupying the suburb would have a position from which to threaten the centre. The extension of the defences brought it inside the fortified city.

Political inclusion took a different course. Free people of African descent served in militias and worked in skilled trades. Some had the organisation, weapons and local authority to intervene when imperial government began to break down.

On the eleventh of November, 1811, men from [map:trinidad@0.092|Getsemaní] helped force the issue of absolute independence from Spain. Pedro Romero, a metalworker and militia leader, was among their organisers. Think about that combination of occupations. A workshop brought together apprentices, suppliers and customers. A militia gave many of the same men experience of acting together in public. The streets leading out of Plaza de la Trinidad connected both networks to the seat of government.` },
        { topic: "Markets", t: "The market moves from Getsemaní to Bazurto", s: `[scene:domes] In January 1978, traders from the old public market in [map:trinidad@0.2627|Getsemaní] were transferred to Bazurto, further inland. The old market came down. The convention centre that now looks across the water occupies its site.

[scene:cartagena/9] The old market of [map:trinidad@0.048|Getsemaní] was a rectangle with a great doorway on each of its four sides. A covered passage ran all the way round the outside. A shopper could walk in the shade past the outer shops, cut through the building and come out on a different street.

As trade grew, the city added a meat pavilion in 1920 and a grain pavilion five years later. By then the market was organising movement through a whole neighbourhood. Demolishing it meant closing routes that people had taken across town for decades.

Try reconstructing a morning here by sound. The arrival of produce, the unloading of boats and trucks, the bargaining and the departure of buyers would have given the surrounding streets a daily timetable. A convention centre can bring thousands of people to the same ground, but only on the days an event is scheduled.

That change in rhythm matters to the survival of a neighbourhood. A house can keep its balcony, its roof tiles and its painted timber shutters while every room behind them changes from long term accommodation to short stays. A shop that once depended on a household returning every week needs a different stock of goods when its customers change every few days.

[scene:skyline] From the water's edge you can see the towers of Bocagrande rising beyond the historic centre. The contrast is dramatic. Yet the more revealing comparison may be between two outwardly identical houses in [map:trinidad@0.4675|Getsemaní]. Watch who comes to the door, where the deliveries go and whether anyone brings a chair out into the street at dusk. Those small observations tell you something a register of protected facades can't.` }
      ]
    },
    "rosario": {
      type: "coast",
      title: "Who owns the water between the islands?",
      mins: 3,
      sources: [
        ["Consejo Comunitario de las Islas del Rosario · Maritorio", "https://consejoislasdelrosario.com/site/maritorio"],
        ["Orika · Collective ownership and local history", "https://d1n0nj0ml605fq.cloudfront.net/media/documents/ConsejoComunitarioOrika_Colombia_eje3_CicloAprendizaje.pdf#page=10"]
      ],
      chapters: [
        { topic: "Geology", t: "How a reef becomes an island", s: `[scene:rosario] Step off the jetty onto [map:islaGrande@0.0311|Isla Grande] and look straight down at the ground. The Rosario Islands are ancient coral reefs lifted above the sea, flat shelves of sharp grey limestone under a thin dusting of soil. That is why long beaches are scarce here. Sand gathers mainly in small pockets wedged between jagged rock and mangrove roots, like Isla Grande's sole free public beach at Playa Libre. Beneath the waterline the living reef keeps going, which is why Colombia made this a national park in 1977 mainly to protect marine life rather than dry land.` },
        { topic: "Reef life", t: "The living reef", s: `[scene:rosario/0] Slip a mask on and the real archipelago opens up right beneath you. Shallow coral reefs around these islands shelter parrotfish, angelfish, and moray eels, along with occasional eagle rays and green turtles. Inland across [map:islaGrande@0.3656|Isla Grande], shaded mangrove tunnels wind into quiet interior lagoons such as [map:encantada@0.4903|Laguna Encantada], where young reef fish shelter safely out of the waves. On its own islet at [map:oceanario@0.6545|San Martín de Pajarales], the CEINER Oceanario pairs open-sea enclosures with coral-restoration research across more than fourteen hundred animals of a hundred and forty Caribbean species.` },
        { topic: "Land rights", t: "Orika and collective ownership", s: `[scene:rosario/5] Afro-Colombian fishing and farming families from Barú worked these cays for generations before wealthy mainland families began building private holiday villas from the mid-twentieth century, sometimes taking over entire islets. Today walled estates with private jetties sit minutes from modest village lanes. On [map:islaGrande@0.4807|Isla Grande], the community of [map:orika@0.5239|Orika] pressed its ancestral land claim through the courts and won collective title to roughly half the island in 2014. Orika is Isla Grande's only village, a quiet grid of packed-sand lanes and family kitchens, and many local boatmen, guides, and guesthouses come from this community.` },
        { t: "Drawing a boundary through water", s: `[scene:rosario/5] The community council of [map:orika@0.0728|Orika] uses a particularly useful word in its own rules. Maritorio. It puts the Spanish word for sea, mar, where you might expect to hear tierra, land. It describes a place that extends across water.

On a conventional property plan, a line along the shore closes a plot. For a family whose day begins by launching a boat, the same line cuts straight through the workplace. The landing, the channel through shallow water and the fishing ground beyond it all have to remain connected.

[scene:rosario] From the water off [map:islaGrande@0.0404|Isla Grande], a jetty looks like a narrow strip of boards. On shore, the important dimension may be the few metres between the end of those boards and a public path. A single gate there can change who has a practical way to reach the sea. That is the architectural consequence of the word the council chose.` },
        { t: "Moving by water", s: `[scene:rosario@1] Launches from Cartagena reach the islands in an hour and thread the narrow [map:bocachica@0.1011|Bocachica] channel at the southern mouth of Cartagena Bay, straight beneath the low ramparts of [map:sanFernando@0.2397|Fuerte de San Fernando] on Tierra Bomba. Day tours crowd the long white sand of [map:playaBlanca@0.3786|Playa Blanca] on Barú, yet the Rosario islands empty out as soon as afternoon boats leave. In January, steady trade winds build through the day, so early mornings bring the calmest crossings and clearest water before afternoon chop picks up. Stay past sunset near six for fried fish with coconut rice, fresh coconut, and ask first before ordering lobster.` }
      ]
    },
    "santa-marta": {
      type: "city",
      title: "A port at the foot of the Sierra",
      mins: 9,
      sources: [
        ["Instituto Colombiano de Antropología e Historia · Teyuna", "https://www.parquesicanh.gov.co/portfolio/teyuna/"],
        ["Parques Nacionales · Sierra Nevada de Santa Marta", "https://www.parquesnacionales.gov.co/nuestros-parques/pnn-sierra-nevada-de-santa-marta/"],
        ["Santa Marta · Historic centre conservation study", "https://odecs.santamarta.gov.co/assets/docs/Caracterizacion%20Centro%20Historico%20-%20PEMP.pdf#page=8"],
        ["Banco de la República · Casa de la Aduana", "https://banrep.gov.co/es/noticias/nuevo-museo-oro-tairona"],
        ["Banco de la República · The port and the de Mier family", "https://repositorio.banrep.gov.co/server/api/core/bitstreams/8b0543d9-c886-40d1-a122-fc1bfc3f9fe1/content#page=68"],
        ["Señal Memoria · The banana workers’ strike", "https://www.senalmemoria.co/articulos/memorias-de-la-masacre-de-las-bananeras"],
        ["Foro Nacional Ambiental · Urban development and the coast", "https://foronacionalambiental.org.co/wp-content/uploads/2023/05/Santa-MArta-cucuta-cali-y-barranquilla.pdf#page=93"],
        ["Visit Santa Marta · The historic centre", "https://visitsantamarta.com/blog/centro-historico-santa-marta/38"],
        ["Banco de la República · Conservation of the customs house", "https://publicaciones.banrepcultural.org/index.php/banrep/article/download/8340/8738/17024#page=16"]
      ],
      chapters: [
        { t: "Three bays, three towns", s: `[scene:bay] Look along the [map:bay@0.0377|waterfront of Santa Marta] towards the working port. Depending on what's berthed, you may be looking straight at the side of a ship as tall as the buildings behind you. It's an unusually intimate encounter between a city centre and the machinery of international trade.

[scene:taganga] Follow the outline of the bay until a rocky headland cuts off your view. Beyond the headlands to the north lies [map:taganga@0.2529|Taganga], with fishing boats drawn up on the beach. In the other direction, the apartment towers of [map:rodadero@0.5031|El Rodadero] line a long curve of sand. On a map, the centres of these three settlements are only a few kilometres apart. From the water they could be three quite different towns.

[scene:minca] The mountains behind them belong to the Sierra Nevada de Santa Marta, a massif rising independently of the main chains of the Andes. Rivers descend through an extraordinary range of climates in a short horizontal distance. On the lower slopes near town you can see dry scrub and cactus. Higher up there are coffee farms, cloud forest and eventually ice.

It's tempting to think of the mountains as the backdrop to the port. For much of the region's history, the most important journeys took place across that backdrop, between communities able to grow and gather quite different things.` },
        { topic: "Archaeology", t: "A town built in circles", s: `[scene:customs] Inside the [map:customs@0.0299|old customs house], the Tairona Gold Museum offers a way into that earlier geography. Give the ceramics and stone objects some of the attention usually reserved for the gold. A heavy grinding stone and a delicate pendant tell quite different stories about what people were prepared to carry up a mountain.

[scene:teyuna] In the upper valley of the Buritaca River lies the settlement known as [map:teyunaSite@0.1543|Teyuna], or Ciudad Perdida. Its builders cut into the slope and used the excavated material to form level platforms held by stone retaining walls. On those platforms stood circular houses of timber and thatch. Most of what survives is the engineering beneath people's feet.

Imagine the work after a tropical downpour. A terrace collects water, a retaining wall holds saturated soil, and the staircase down to the next house offers a convenient course for a stream. The positioning of paths, paving and drains was inseparable from the layout of the settlement.

Spanish sources grouped different communities in the region under names including Tairona. Four Indigenous peoples, the Kogui, Arhuaco, Wiwa and Kankuamo, maintain relationships with the Sierra today. For them, places along the shore can be connected to sites high in the mountains. The boundary of an archaeological park catches only a fragment of that geography.

[scene:customs] A gold nose ornament would have moved each time its wearer spoke. The display case fixes it at a convenient height under a steady light. On a face in motion, the changing reflection would have been part of the encounter between two people.` },
        { topic: "History", t: "The colonial port and its customs house", s: `[scene:novios] Rodrigo de Bastidas founded the Spanish settlement of Santa Marta in 1525. The bay offered ships shelter, fresh water was available nearby, and reports of gold encouraged expeditions into the interior. What followed included violent campaigns against Indigenous communities and sustained resistance to Spanish rule.

Compare the waterfront here with Cartagena. In Cartagena you can walk for long stretches on a continuous mass of defensive masonry. Santa Marta relied on a much more limited series of fortified positions. Repeated raids and fires punctuated the town's early history, and commercial rivals drew away trade and investment.

Take one of the short streets inland from the bay towards the cathedral. The distance is useful. A cargo unloaded on the beach, a customs official working near the square and a merchant living a couple of blocks inland all belonged to a very compact world.

[scene:santa-cathedral] [map:santa-cathedral@0.0|The cathedral] looks remarkably composed, with its pale surfaces and measured succession of openings. Its foundation stone was laid in 1766. Financing and completing the work took decades, and military engineers helped bring the building under cover. In a small imperial port, the expertise available for the construction of a church might come from the same men responsible for calculating the position of a gun battery.

[scene:santa-marta/0] At the [map:customs@0.0077|Casa de la Aduana], the fortunes of the building and its collection have taken different turns. The Banco de la República bought the former customs house in 1979. The museum opened the following year. In 2008 structural problems meant the collection had to move out.

A curator could pack a small gold figure, record its position and move it to another gallery. The building was itself an exhibit, one that could only be conserved here. Its position between the anchorage and the streets of the town helps explain where the Spanish administration could keep an eye on cargo.` },
        { t: "The last journey of Bolívar", s: `[scene:quinta] In December 1830, Simón Bolívar arrived in Santa Marta gravely ill. He had resigned the presidency. The large republic he had fought to hold together was breaking apart. He spent his last days outside town at the estate of a Spanish merchant, Joaquín de Mier, and died there on the seventeenth of December.

The estate is called the [map:quinta@0.0533|Quinta de San Pedro Alejandrino]. Before you look for the room where Bolívar died, try to reconstruct a working property. There were cane fields, a mill, storage buildings and a domestic household. The shade around the residence and the heat of processing sugar belonged to the same economy.

De Mier's interests extended from rural property into shipping and commerce. His connections help explain something that can seem improbable in a national shrine. The liberator of much of Spanish South America ended his life as the guest of a businessman born in Spain.

[scene:altar] A century later, a monumental commemorative complex began to take shape at the Quinta. Compare its formal approach and symmetrical composition with the scale of the rooms in the house. One set of buildings asks you to imagine a sick man being looked after by a few people. The other has to accommodate an entire nation's idea of a hero.` },
        { t: "A railway timetable for fruit", s: `[scene:railway] Towards the end of the nineteenth century a railway pushed out from Santa Marta towards the agricultural lands south of the city. One commodity came to dominate the line. A bunch of bananas cut on a plantation had a limited time to reach a ship if it was to arrive in North America in saleable condition.

That simple biological fact imposed a timetable on a whole region. Irrigation channels organised the fields. Sidings and loading points concentrated labour along the railway. At the waterfront a missed sailing could undo the work of hundreds of people. The United Fruit Company acquired enormous influence over this chain of operations.

In 1928, workers went on strike. Among their demands were direct employment contracts and changes to the way they were paid. The use of intermediaries allowed the company to dispute its obligations to the people whose labour kept the fruit moving.

In the early hours of the sixth of December, Colombian troops opened fire on a crowd gathered near the railway station in Ciénaga, south of Santa Marta. The number killed remains disputed. Gabriel García Márquez later gave the massacre a terrible second life in his novel, One Hundred Years of Solitude.

Remember the location of that crowd. The station was a place where workers from dispersed plantations could gather, make themselves visible and interrupt the movement on which the entire enterprise depended.` },
        { topic: "Architecture", t: "The beach becomes a building plot", s: `[scene:rodadero] In the nineteen fifties, a road over the hills helped turn [map:rodadero@0.1993|El Rodadero] into a beach resort. A journey between bays that had once involved a substantial obstacle could now be made by car. The land behind a strip of sand acquired a new value.

Look at the towers along the beach. A balcony facing the sea can be sold many times over, one floor above another. The length of public shoreline at the foot of the building stays exactly the same. On a holiday weekend you can see the consequences of that arithmetic in the number of people, chairs, vendors and boats sharing the water's edge.

[scene:bay] Back in the [map:bay@0.0233|old centre], the promenade offers a different relationship with the bay. A family can come out for an evening walk, a visitor can cross from the customs house and a dock worker can watch a vessel coming alongside. The activities overlap within a few hundred metres.

Now consider what all three bays need from the Sierra. Every hotel bathroom, household kitchen and industrial installation makes a claim on a limited supply of fresh water. In a dry coastal city, the distance that matters most may be the one you can't see from the beach, between a tap and the mountain catchment that feeds it.` }
      ]
    },
    "ciudad-perdida": {
      type: "archaeology",
      title: "The stone terraces of Teyuna",
      mins: 3,
      sources: [
        ["ICANH · Early fieldwork in the Sierra Nevada", "https://www.icanh.gov.co/parques-icanh/parque-arqueologico-teyuna"],
        ["Universidad Jorge Tadeo Lozano · Recording the terraces", "https://www.utadeo.edu.co/es/tadeo-caribe/link/arquitectura/28011/layout-4/teyuna-ciudad-perdida"]
      ],
      chapters: [
        { topic: "History", t: "Teyuna in the Sierra Nevada", s: `[scene:ciudad-perdida/0] Catch your breath at the top of the [map:teyunaSteps@0.0416|stone steps] and look along the green crest of the ridge. People first settled at [map:teyunaSite@0.2003|Teyuna] around 650 CE, centuries before Machu Picchu, though the Tairona built most of the stonework in front of you between roughly 1200 and 1600. With no flat valley floor to spare, they chose a steep, narrow ridge above the [map:buritaca@0.7148|Buritaca river] and turned dense mountain rainforest into an ordered settlement of stairways, pathways, and circular house terraces.` },
        { topic: "Architecture", t: "Retaining walls and drainage", s: `[scene:ciudad-perdida/6] Look closely at how the hillside holds together. Tairona masons cut into the steep slope, braced the earth behind stepped stone retaining walls, and paved one hundred and sixty-nine circular stone terraces along the ridge. Hidden drains channelled heavy mountain rain safely away from the earthworks. Roughly twelve hundred moss-slick [map:teyunaSteps@0.574|stone steps] climb straight from the [map:buritaca@0.6271|Buritaca river] to the lower rings. Conical timber-and-palm houses once stood on those stone circles; the wood rotted back into the rainforest long ago, and only the stonework remains.` },
        { t: "Looting and Indigenous stewardship", s: `[scene:ciudad-perdida/3] After the Spanish conquest, [map:teyunaSite@0.0401|Teyuna] emptied and forest grew over the terraces. Looters stumbled onto the ridge in the early 1970s and stripped gold and pottery from burials before Colombian archaeologists arrived in 1976 and spent ten years clearing and stabilising the walls. Yet to the four indigenous peoples of the Sierra Nevada, the Kogui, Wiwa, Arhuaco, and Kankuamo, the city was never lost. Teyuna sits inside the Kogui-Malayo-Arhuaco reserve, and national heritage institute ICANH runs the park alongside their traditional authorities. Before your first Buritaca crossing, the trail skirts [map:mutanzhi@0.9079|Mutanzhi], a living Kogui village.` },
        { topic: "Restoration", t: "A plan before and after repair", s: `[scene:ciudad-perdida/6] The archaeologists Luisa Fernanda Herrera and Gilberto Cadavid knew the Sierra well before they came to [map:teyunaSite@0.3357|Teyuna]. Their team had already identified close to two hundred ancient settlements in the mountains. The question for them was how a place of this size fitted into a region crowded with other centres.

At the scale of a single terrace, a drawing could make the difference between conservation and guesswork. A leaning wall might still hold the stones in the order in which the builders laid them. Dismantle it to repair the base and that evidence disappears with the first few courses.

[scene:ciudad-perdida/0] Architectural surveys here have recorded structures before and after intervention. One plan preserves the position in which a stone was found. The next gives a future conservator a baseline. If the edge of a terrace moves downhill after several seasons of rain, there is a record against which to measure the movement.` }
      ]
    },
    "tayrona": {
      type: "nature",
      title: "Building between forest and sea",
      mins: 3,
      sources: [
        ["Parques Nacionales · Fernando Samper Salazar’s cabins", "https://old.parquesnacionales.gov.co/portal/es/ecoturismo/parques/region-caribe/parque-nacional-natural-tayrona/servicios-ecoturisticos/"],
        ["Tayrona · Cañaveral and its visitor accommodation", "https://www.ecohabsparquetayrona.com/nosotros"]
      ],
      chapters: [
        { t: "Granite at the water’s edge", s: `[scene:tayrona] Stop where the forest first breaks open toward the sea and take in this coastline. Nowhere else on earth do coastal mountains rise so steeply straight out of the ocean. Here the northern spurs of the Sierra Nevada drop into the Caribbean and carve out deep coves. The house-sized rounded boulders piled along the headlands are ancient granite from the mountains themselves. Over thousands of years, surf washed them clean of soil while salt, rain, and tropical heat rounded every edge.` },
        { topic: "Ecology", t: "A change in forest cover", s: `[scene:tayrona@1] Move west to east across Tayrona and the vegetation shifts dramatically, from thorny dry scrub in the west to humid rainforest in the east. Out in the western marine sector, [map:cristal@0.3205|Playa Cristal] holds clear water over coral reef. Mid-February brings dry skies, hot sun, and brisk trade winds. Those gusts make walking under tree cover pleasant, yet they also whip up heavy surf that can shut open beaches to swimmers. Humidity stays high all day, and bare sand burns fast between ten in the morning and three in the afternoon.` },
        { topic: "History", t: "Sacred land and the national park", s: `[scene:tayrona/3] Long before Spanish ships arrived, the Tairona linked these steep slopes with paved trails and stone house terraces. Colombia first declared Tayrona a national park in August 1964 and fixed its boundaries in 1969 across about nineteen thousand hectares of land and sea. For the four indigenous peoples of the Sierra Nevada, this remains sacred ground. By agreement with their authorities, the park closes three times each year to allow periods of rest and ceremonial work.` },
        { topic: "Architecture", t: "Who designed the cabins at Cañaveral?", s: `[scene:tayrona/4] Above the beach at [map:canaveral@0.0457|Cañaveral], the great thatched roofs of the visitor cabins can easily be mistaken for part of an old settlement. They belong to a modern commission. The architect Fernando Samper Salazar drew on Indigenous building traditions for the design of the cabins known as Ecohabs.

The roof does much of the work that a wall would do in a cooler climate. Its deep edge shields the rooms from direct sun. The steep upper surface sheds water quickly. From a distance the supporting structure almost disappears under the weight of the silhouette.

[scene:tayrona/3] The resemblance raises a question about authorship. A visitor can go home with a vivid memory of a roof form and very little knowledge of the communities whose buildings inspired it. The park names the architect of the accommodation. Its periodic closures offer another way to recognise who still has authority over the land on which those cabins stand.` },
        { t: "On the trail", s: `[scene:tayrona/4] Five kilometres inside the [map:zaino@0.0382|El Zaino] entrance, park shuttles drop walkers at [map:canaveral@0.1168|Cañaveral] to start the coastal path. Branch off onto the [map:piedras@0.203|Nueve Piedras] loop for sea views and huge boulders in under two kilometres before rejoining the trail to [map:arrecifes@0.3416|Arrecifes], a wide open beach edged with giant rocks. Beyond lies [map:piscina@0.4782|La Piscina], a natural swimming pool sheltered by an offshore reef of boulders, and [map:cabo@0.5976|Cabo San Juan del Guía], where two curved bays meet beneath a granite headland and wooden hammock hut. Further west sit [map:cristal@0.7752|Playa Cristal] and [map:concha@0.7986|Bahía Concha]. Refuel with coconut water, arepa de huevo, and fried fish with coconut rice.` }
      ]
    },
    "barranquilla": {
      type: "city",
      title: "The city that moved its port",
      mins: 9,
      sources: [
        ["Banco de la República · Barranquilla’s rise as a port", "https://www.banrep.gov.co/sites/default/files/publicaciones/archivos/chee_1.pdf#page=8"],
        ["Banco de la República · The railway and Puerto Colombia", "https://www.banrep.gov.co/sites/default/files/publicaciones/archivos/chee_40.pdf#page=18"],
        ["Gobernación del Atlántico · A century of the Aduana", "https://atlantico.gov.co/index.php/noticias/prensa-cultura/16755-agenda-virtual-gobernacion"],
        ["Barranquilla · Architectural walk through El Prado", "https://visit.barranquilla.gov.co/lugares/rutas-patrimoniales/ruta-el-prado"],
        ["UNESCO · Carnival of Barranquilla", "https://ich.unesco.org/en/RL/carnival-of-barranquilla-00051?RL=00051&lang=en"],
        ["Alcaldía de Barranquilla · Gran Malecón", "https://barranquilla.gov.co/descubre/conoce-a-barranquilla/sitios-de-interes/gran-malecon"],
        ["Alcaldía de Barranquilla · Restoring the Intendencia Fluvial", "https://barranquilla.gov.co/cultura/edificio-de-la-intendencia-fluvial-excelencia-inmobiliaria-en-fiabci-2016"]
      ],
      chapters: [
        { t: "Where the river meets the sea", s: `[scene:malecon] At the [map:malecon@0.0067|Gran Malecón] in Barranquilla, choose something floating in the Magdalena and watch how quickly it passes a fixed point on the opposite bank. The river is so broad here that the surface can look almost motionless. A branch going past gives away the force of the current.

[scene:bocas] Downstream, at [map:bocas@0.0394|Bocas de Ceniza], that current meets the Caribbean. The river carries a vast load of sediment from the interior of Colombia. As the water spreads and slows at the mouth, sand and silt accumulate in bars. Their positions can change. A channel that admitted an ocean going ship on one voyage might be too shallow on the next.

That was the commercial opportunity on which Barranquilla grew. A river steamer could carry goods hundreds of kilometres into the country. A deep sea vessel could bring them across the Atlantic. For much of the nineteenth century, getting the two vessels alongside each other was a formidable problem.

Keep three places in mind as we go. There's the old commercial centre beside a network of narrow channels. There's a long pier out on the Caribbean coast, well to the west. And there's the modern riverfront in front of you. Each served, at a different moment, as the place where Colombia met the outside world.` },
        { topic: "History", t: "A trading town without a founding plaza", s: `[scene:aduana] If you've arrived from Cartagena, you may find yourself looking for a ceremonial square with a governor's palace and a cathedral dating back to the Spanish conquest. Barranquilla offers a different starting point. Look for the channels known locally as caños, near the old markets.

A settlement grew here during the colonial period through the movement of people, animals and goods between the river and the surrounding countryside. Small craft could come into sheltered water to unload. Barrels, sacks and livestock needed space to wait. Stores and houses gathered around these points of exchange.

With the growth of steam navigation on the Magdalena in the nineteenth century, the scale of that activity changed. A regular service required repair shops, fuel, pilots and agents who knew where a cargo was meant to go. A merchant in the interior could arrange a shipment through a firm here without ever seeing the ship.

People came to work in that economy from elsewhere on the Caribbean coast, from Europe and from the eastern Mediterranean. Families arriving from what are now Lebanon and Syria built trading networks that reached far beyond the city.

Try reading a commercial street backwards, from the sales counter to the storeroom and out to the water. In a port like this, the rear entrance can tell you more about the reasons for a building's location than its most elaborate facade.` },
        { t: "A railway to the open sea", s: `[scene:pier] In 1871 a short railway opened between Barranquilla and the coast at Sabanilla. In effect, the railway took a ship's cargo around the mouth of the river by land. The long journey up the Magdalena could begin a few kilometres inland, above the troublesome sandbars.

The seaward end of the line moved again. At [map:pier@0.1676|Puerto Colombia] a long pier, inaugurated in 1893, carried the rails right out over the waves. Ships could lie alongside in deeper water and transfer goods directly to railway wagons.

Imagine the sequence for a passenger coming from Europe. First the descent from the ship, then a train journey above the sea, then the run across the coastal plain. The monumental arrival in the city came at the inland end, among the railway buildings and customs offices.

[scene:aduana] The old customs house, known as [map:aduana@0.0742|La Aduana], returned to service in 1921 after a fire. Look at its long horizontal composition, the repeated arches and the emphasis given to the centre. Customs duties were a major source of national revenue. Here the state announced its presence at precisely the point where private merchandise became taxable.

The restored complex now houses cultural institutions and collections. A building made for inspecting the contents of incoming shipments has become a place to investigate the history of the people who sent and received them.` },
        { topic: "Architecture", t: "El Prado and the suburban villa", s: `[scene:prado] Around 1920, developers including the American engineer Karl Parrish began laying out [map:prado@0.326|El Prado]. Move from the streets near the old market to one of the residential avenues here and pay attention to the amount of ground you cross between the carriageway and the front door.

There's a verge, a pavement, a boundary and a garden. Then there's often a covered terrace before you reach the enclosed rooms. Each strip does a little work. A tree shades the walk. The garden sets the house back far enough to take in the whole elevation. The terrace makes it possible to sit outdoors in the rain.

In a traditional courtyard house, some of the most comfortable space is hidden inside the block. Here a great deal of it has moved out to face the street. That shift allowed the merchants and professionals commissioning these houses to put their taste on public display.

Look for a pointed or horseshoe arch, a classical portico and the rounded corner of a modern villa. They may stand within a few minutes of one another. The discipline of the subdivision lies in the placement of houses and the continuity of the trees. Within that framework, owners had considerable freedom to choose the image they wanted to project.

The Hotel [map:prado@0.0476|El Prado] opened in 1930. Its gardens, arcades and pool turned the pleasures of the private villa into an experience that could be rented by the night.` },
        { topic: "Carnival", t: "Making a street into a theatre", s: `[scene:carnival] During Carnival, the city builds another kind of architecture. Along [map:carnival@0.1654|Vía 40], a road associated with industry and freight becomes a very long theatre. Grandstands rise along the edges. Vendors occupy the approaches. A dancer can spend hours moving through a succession of audiences, each of which sees only a few minutes of the performance.

Think about what that does to a dance. A circle of musicians and dancers in a neighbourhood square has a centre. People can gather around it, leave and come back. In a parade, the centre keeps moving. A gesture has to be legible from a distance, and a group needs a way to repeat a figure as it travels.

[scene:tradicion] The Battle of Flowers dates to 1903, in the aftermath of the Thousand Days' War. The traditions that feed the festival have many other histories. Listen for the dialogue between drum and flute in cumbia. Watch the animal masks and the play between characters in the traditional dances. The jokes of a masked performer can be as precisely local as the address of a shop.

[scene:barrio] In [map:barrio@0.0063|Barrio Abajo], the work stretches across much of the year. A household may have to accommodate costume making, the storage of large pieces and rehearsals spilling out through the doorway. The parade route is only the final, most visible room in an extensive network of production.` },
        { t: "Returning to the Magdalena", s: `[scene:bocas] By the nineteen thirties, engineers had extended long training walls into the sea at [map:bocas@0.2638|Bocas de Ceniza]. By confining the river, they aimed to strengthen the current and help it scour a navigable channel. In 1936 the new maritime terminal opened on the river itself.

The achievement altered the economic geography of the coast. Ships could reach Barranquilla directly. The pier at [map:pier@0.3372|Puerto Colombia] and the railway that had given the city such an advantage lost much of their purpose. Maintaining the channel has required continuing surveys and dredging. The Magdalena keeps delivering sediment.

For much of the twentieth century, warehouses, factories and port installations occupied long stretches of the western bank. A resident could spend a lifetime in a great river city with remarkably few opportunities to stroll beside the main channel.

[scene:barranquilla] The old river administration building, the Intendencia Fluvial, went up between 1926 and 1928 beside a narrow channel in the centre of town. A shipping office had good reason to be close to the landing. The time it took a clerk to reach a boat was part of the cost of doing business.

The city restored the building in 2014 for its department of culture, heritage and tourism. That change of tenant is almost a miniature history of the waterfront. The people who once managed the traffic have given way to people whose work includes keeping the memory of that traffic alive.

[scene:malecon] The [map:malecon@0.001|Gran Malecón] has opened a length of that edge to everyday public life. Watch the different speeds here. A runner passes a family sitting in the breeze. A vessel heads upstream against the current. Somewhere on board, a pilot is thinking about the depth of water under the keel.

That last calculation links this evening's scene to the pier, the railway and the old markets. For two centuries, a few metres of water under a ship have had the power to move the centre of gravity of an entire city.` }
      ]
    },
    "villa-de-leyva": {
      type: "town",
      title: "Wheat, water and a very large square",
      mins: 5,
      sources: [
        ["Pueblos Patrimonio · Plaza Mayor", "https://pueblospatrimonio.com.co/villa-de-leyva/atractivos/plaza-mayor/"],
        ["Colombia Travel · Casa Terracota", "https://colombia.travel/es/villa-de-leyva/visita-la-casa-terracota"],
        ["Colparques · Santo Ecce Homo monastery", "https://www.colparques.net/HOMO"]
      ],
      chapters: [
        { t: "Crossing the plaza", s: `[scene:villa-de-leyva/0] Set off diagonally across the [map:leyvaPlaza@0.0794|Plaza Mayor]. For the first few paces you can see deep into the doorways behind you. Halfway across, the buildings flatten into a continuous band of white and tile. By the time you reach the opposite corner, the most conspicuous thing about the square may be the amount of sky it contains.

The open ground covers roughly fourteen thousand square metres. To enclose that much space with houses mostly one or two storeys high, you need something to hold the edges together. Follow the shadow cast by the eaves. Where a balcony projects or a portico opens up, that narrow dark line thickens into a place to stand.` },
        { topic: "History", t: "The valley that supplied the market", s: `[scene:villa-de-leyva@1] The Spanish founded Villa de Leyva in 1572 in a valley already occupied by Muisca communities. The colonists brought a crop that would change the use of land and water across the basin. Wheat grows well on parts of this cool plateau. Turning grain into flour on a commercial scale required a chain of specialised buildings.

By the middle of the seventeenth century, records identify fifteen mills in the district. One surviving site is [map:leyvaMill@0.2632|La Mesopotamia]. To understand the choice of site, imagine tracing a mill channel upstream. It leaves the stream at a higher level, follows a gentler gradient and delivers a useful fall of water at the wheel. The power available to the miller begins with that difference in height.

Now put the square back into that landscape. A mule train needs room to turn. Flour needs shelter, buyers need somewhere to meet, and officials need to oversee transactions. The empty centre and the sheltered edges make sense as parts of the same commercial installation.` },
        { t: "When a house becomes a public building", s: `[scene:villa-de-leyva/7] Just off the square is the [map:leyvaCongress@0.0626|Casa del Primer Congreso]. Delegates of the United Provinces of New Granada met here in October 1812. The independence struggle had opened a difficult question. How much power should a province surrender to a central government? A house in a provincial town became a setting for that debate.

Picture a meeting in a courtyard house. A street door controls admission. A covered passage brings arrivals to a common space. Several rooms can open independently onto the gallery. Delegates can gather, separate into small groups and return to the same room without passing through every other meeting. Domestic architecture could accommodate a surprising variety of public business.

[scene:villa-de-leyva/7] At the [map:acuna@0.0068|Casa Museo Acuña], the painter and sculptor Luis Alberto Acuña made another use of this arrangement. Look at the distance a courtyard gives you to stand back from a large work. A room open to the sky can become the most generous gallery in the house.` },
        { topic: "Architecture", t: "Stonecutters at Santo Ecce Homo", s: `[scene:villa-de-leyva/4] Outside Villa de Leyva, the Dominicans founded the monastery of Santo Ecce Homo on Palm Sunday in 1620. The order needed a place where older friars could live, and a base for its missionary work among the Indigenous communities of the valley. The same establishment served a life of retreat and a project of colonial expansion.

Around the courtyard, each stone column has a shaft cut from a single block. It takes only a few seconds to walk from one column to the next. For the stonecutter those few paces represent another search for a block long enough, and sound enough, to survive the journey from the quarry and the blows of the chisel.

The wall behind the columns could absorb pieces of very different sizes. Stone and brick could be laid in successive courses, with joints between them. The shaft gave the mason far less room for error. A fracture near the top might cost the entire length of the stone.

[scene:villa-de-leyva/4] Overhead, timber carries the clay tiles. The covered walk allows a person to move between rooms in the rain. For a community that expected some of its members to have difficulty walking, the short distances and the shelter of the cloister mattered every day.` },
        { topic: "Fossils", t: "What can be made from this ground", s: `[scene:villa-de-leyva/5] Near the [map:fosil@0.0119|Museo El Fósil], the remains of a great marine reptile lie where they were found. Across the valley at [map:infiernito@0.3044|El Infiernito], rows of standing stones record a very different human engagement with this ground. The two sites ask nearly opposite questions. What lay here before the mountains rose? And what did people choose to raise into position?

[scene:villa-de-leyva/2] In [map:raquira@0.005|Ráquira], watch a potter allow for the shrinkage of wet clay. Then consider the problem Octavio Mendoza set himself at [map:terracota@0.3983|Casa Terracota]. He shaped and fired the building itself. A potter usually puts the object inside a kiln. Here the object is large enough to walk into.

On the way back, look up towards [map:iguaque@0.125|Iguaque]. The high catchment, the fields, the mills and the paved market belonged to a single working landscape. You can still read much of it from the middle of the plaza.` }
      ]
    },
    "leticia": {
      type: "nature",
      title: "Two street grids on the Amazon",
      mins: 5,
      sources: [
        ["Instituto SINCHI · The making of urban Leticia", "https://www.sinchi.org.co/files/publicaciones/publicaciones/pdf/Arboles%20y%20arbustos%20sin%20cubierta.pdf#page=15"],
        ["Universidad Nacional · Housing on the Leticia and Tabatinga border", "https://revistas.unal.edu.co/index.php/imanimundo/article/view/64712"],
        ["Municipio de Puerto Nariño · Inside Natütama", "https://repositoriocdim.esap.edu.co/server/api/core/bitstreams/2d87ee95-0bbc-4af6-af3f-621bd2bdecef/content#page=136"]
      ],
      chapters: [
        { topic: "History", t: "A border that reaches the river", s: `[scene:leticia] From the [map:leticiaPort@0.0087|river terminal in Leticia], look across the Amazon. A national map gives Colombia a narrow strip of land reaching south to this bank. From a boat, what you see instead is a wide corridor of movement. Indigenous communities were travelling it long before any government drew a line through it.

Peru established a river post here in 1867. The Salomón Lozano treaty of 1922 assigned the Amazonian trapezoid to Colombia. The formal transfer followed in 1930. Armed Peruvians occupied Leticia in 1932, and after fighting and a period of international administration, Colombia resumed control in 1934. In four years, a household could stay in exactly the same place and live under several different administrations.

[scene:leticia/5] Now walk inland towards [map:parqueSantander@0.0678|Parque Santander]. For the Colombian state, maintaining a claim to the river meant making a town that could house officials, educate children and receive supplies. A regular street, a public building and a planted square were conspicuous ways of establishing a permanent presence on the frontier.` },
        { topic: "Architecture", t: "A house ten metres wide", s: `[scene:leticia@1] Towards the [map:leticiaBorder@0.0251|border with Tabatinga], try to find the point at which the city ends. Traffic continues, the languages on shop signs change and the two national systems of street naming meet. The built fabric crosses the frontier far more easily than a planning authority can.

A study of the adjoining cities describes the original public housing in Leticia's Barrio Colombia in unusual detail. Each lot measured ten metres by fifteen. Brick rose about halfway up the façade, with timber above. Large screened wooden openings admitted air under a pitched roof. Picture a strip of ground that size, then leave space for washing, cooking outside and adding a room for relatives.

The screen is worth lingering over. A wide opening gives a family air movement in humid heat. It also brings insects into the room. A thin mesh makes it possible to keep that opening working well into the evening. A material that barely registers in an elevation drawing changes the hours during which a room is comfortable.` },
        { t: "The changing waterline", s: `[scene:leticia/1] Pause in the afternoon heat and listen. From November to May the river runs high and rises several metres to flood deep among the trees. Footpaths vanish under water, so travel switches to dugouts and launches, and mosquitoes are thicker than in the drier stretch from August to October. Late February brings heavy rain on most afternoons. Thirty minutes by boat from [map:puertoNarino@0.5658|Puerto Nariño] sits [map:tarapoto@0.5964|Lake Tarapoto], a blackwater lake inside a protected wetland of some forty five thousand hectares. Back in Leticia at dusk, thousands of bright green parakeets pour into the mango and almond trees of [map:parqueSantander@0.9339|Parque Santander].` },
        { t: "Paths above the flood", s: `[scene:leticia/0] Travel upriver to [map:puertoNarino@0.049|Puerto Nariño], near the mouth of the Loretoyacu. Here narrow pedestrian paths do much of the work that roads do in Leticia. At the landing, a passenger, a bag of produce and a piece of furniture all have to change their means of transport. Watch the route from boat to doorstep.

On seasonally flooded ground, the finished floor of a house is a judgement about the future. Set it too low and a high river can enter the rooms. Raise it and every load has to go up more steps. Look for changes in the height of stairs and landings between neighbours. These are small, very local records of how people live with the annual rise of the river.` },
        { topic: "River life", t: "A room below the river", s: `[scene:leticia/1] How would you show a visitor the Amazon beneath the surface? Even from a canoe, a few inches above the river, suspended sediment can hide an animal as large as a manatee. At [map:natutama@0.6499|Natütama] in Puerto Nariño, the answer was to build a room on dry land.

The centre takes the form of a maloca, a large communal house built with local materials. Inside, woodcarvers have made life size representations of animals that live in the water. A visitor can stand beside a creature usually glimpsed for a second as it comes up to breathe.

A natural history museum often shrinks an entire habitat to fit a glass case. Here the builders have kept the scale of the animal and changed the position of the observer. For once you can see the river from the level of a submerged tree trunk.` },
        { t: "Two collections of Amazonian knowledge", s: `[scene:leticia/6] Give yourself time in both towns. In Leticia, duck into the free central-bank [map:etnografico@0.132|Ethnographic museum] for a grounding in the indigenous peoples of the Colombian Amazon, or take a tuk-tuk twenty minutes to kilometre seven for the Mundo Amazónico botanical park. In [map:puertoNarino@0.4319|Puerto Nariño], stroll ten minutes along the waterfront to [map:natutama@0.5137|Fundación Natütama], the community-run river centre, then climb the eighteen-metre timber lookout tower behind town. When you are ready to eat, look for pirarucú, try mojojoy if you are curious, cool down with Amazon fruit ice cream, or cross the water to Santa Rosa for ceviche.` }
      ]
    },
    "san-andres": {
      type: "coast",
      title: "A Caribbean house and its water supply",
      mins: 5,
      sources: [
        ["Alberto Saldarriaga · A house on San Andrés", "https://cdm17054.contentdm.oclc.org/cdm/ref/collection/p17054coll36/id/353"],
        ["Defensoría del Pueblo · Raizal history", "https://www.camara.gov.co/wp-content/uploads/2025/09/Inf-Defensoria-Der-Etnico-Territoriales.pdf#page=85"],
        ["Ministerio de Vivienda · Housing in the archipelago", "https://minvivienda.gov.co/system/files/consultasp/estudio-tecnico_valor-visr_-dto.-san-andres-providencia-y-santa-catalina.pdf#page=8"],
        ["Primera Iglesia Bautista · La Loma", "https://www.visitsanandres.co/public/news/first-baptist-church-o-primera-iglesia-bautista"],
        ["Universidad Nacional de Colombia · Raizal heritage after Iota", "https://agenciadenoticias.unal.edu.co/detalle/al-rescate-del-patrimonio-arquitectonico-y-agroecologico-de-providencia"],
        ["Universidad Piloto · The island house in plan and section", "https://repository.unipiloto.edu.co/bitstream/handle/20.500.12277/1846/Trabajo%20de%20grado.pdf?sequence=#page=32"]
      ],
      chapters: [
        { t: "Islands behind a reef", s: `[scene:san-andres] Look out across the turquoise shallows and it is easy to forget where you are on the map. San Andrés and [map:providencia@0.1548|Providencia] are Caribbean barrier-reef islands sitting closer to Nicaragua than to mainland Colombia. On Providencia, steep green volcanic hills rise directly from the water. If you climb [map:peak@0.4697|The Peak], the island's dormant volcanic summit, you gain 360 metres straight from the sea through humid forest to a bare rock crest. Just off shore inside [map:mcbean@0.736|McBean Lagoon], [map:crabCay@0.7656|Crab Cay] is a tiny volcanic rock surrounded by clear water, and climbing it opens wide views right across the barrier reef.` },
        { topic: "Reefs", t: "McBean Lagoon by boat", s: `[scene:san-andres/0] Step into a local boat at [map:mcbean@0.0364|McBean Lagoon] National Natural Park and the water changes colour by the metre. The park protects a long stretch of [map:providencia@0.2305|Providencia]'s barrier reef, best seen with a mask or a scuba tank from a local launch. Back on land, the park's trails trace the line where tropical dry forest meets coastal mangroves three to twelve metres tall, with sea and forest birds moving between the branches. February sits square in the dry season and stays warm day and night, though steady trade winds still stir up chop outside the reef and can cancel exposed dives.` },
        { topic: "History", t: "The meeting house on the ridge", s: `[scene:san-andres/6] On the ridge of [map:loma@0.0264|La Loma], look at the white timber First Baptist Church. Its congregation traces its history to 1847. The date belongs to a movement towards emancipation and to the growth of English speaking Baptist institutions in the western Caribbean. A church could be a school, a meeting place and a means of keeping a language in public use.

Two centuries earlier, English Puritans had established a colony on [map:providencia@0.1553|Providencia]. Enslaved Africans worked on the island, and English privateers operated from its harbour. Dutch, English and Spanish interests competed for this part of the sea. To see the islands as their inhabitants might have seen them, extend your map west to the coast of Central America and north towards Jamaica.` },
        { topic: "Architecture", t: "A roof big enough to drink from", s: `[scene:san-andres] Look at the roof of a traditional Raizal house and follow the gutter. On an island with limited fresh water, a pitched metal roof can be a catchment. A hundred square metres of roof receiving ten millimetres of rain intercepts a thousand litres before losses. That calculation gives the size of the roof an intimate connection with the number of people in the house.

Large windows, dormers and shaded balconies admit moving air. Beneath the floor, separate supports lift the timber off the damp ground. Draw a section from the ridge down to those supports. A builder has to arrange a continuous route for rain to leave the roof and another route for wind forces to pass through the frame to the ground.

[scene:san-andres@1] San Andrés became a free port in 1953. Migration, retail trade and hotel construction transformed the northern part of the island. On [map:providencia@0.3414|Providencia], the dispersed pattern of houses remained easier to read. Hurricane Iota struck in November 2020. In rebuilding, a decision about the shape of an eave or the width of a veranda also became a decision about which parts of island domestic life could continue.` },
        { t: "Rebuilding a household after Iota", s: `[scene:san-andres] On [map:providencia@0.0098|Providencia], a team from Colombia’s National University worked with Raizal residents after the hurricane to document two things often treated separately. The architecture of the houses and the plants people grew around them.

An older island house might have its kitchen in a separate structure. The route from the stove to the table crossed a piece of open ground. A tree on that route could supply shade, fruit and a place to sit while someone else finished cooking.

On a reconstruction plan it is easy to count bedrooms and specify the area of a kitchen. Much harder to draw is the patch of shade between two buildings. A new house can be ready for occupation in a matter of months. The tree that made that part of the day comfortable may take a generation to replace.` },
        { t: "Fort Warwick and Southwest Bay", s: `[scene:san-andres/1] Out here, let the wind set your schedule. Book your reef boat trip early in your stay and keep a spare day in reserve in case trade winds kick up chop beyond the barrier. On foot, cross the 195-metre steel footbridge to car-free Santa Catalina and [map:warwick@0.4095|Fort Warwick], rebuilt after Hurricane Iota swept away the timber span in 2020. Later, drift down to [map:southwest@0.6148|Southwest Bay], [map:providencia@0.6449|Providencia]'s widest leeward beach, where leaning palms shade laid-back beach kitchens. Order rondón, crab, or coconut pie with johnny cake before sunset arrives around half past six.` }
      ]
    },
    "guatavita": {
      type: "nature",
      title: "A sacred lake and a town rebuilt uphill",
      mins: 6,
      sources: [
        ["Palimpsesto · The new town and its inhabitants", "https://journals.usach.cl/ojs/index.php/palimpsesto/article/view/5458"],
        ["Censo Guía de Archivos · Municipal history", "https://censoarchivos.cultura.gob.es/CensoGuia/imprimirDetalleArchivo.htm?id=1745862"],
        ["AIA Journal · The architect’s account of New Guatavita", "https://www.usmodernist.org/AJ/AJ-1969-08.pdf#page=56"],
        ["Destino Guatavita · The arches, church and obelisk", "https://www.destinoguatavita.com/directorio-turistico/categoria/cultura-y-patrimonio"]
      ],
      chapters: [
        { topic: "History", t: "The cut in the crater rim", s: `[scene:guatavita/0] Climb to the rim above [map:guatavitaLake@0.0283|Lake Guatavita] and look down into that almost round green basin high above the savanna of Bogotá. On the far crater wall you will spot a deep V-shaped trench. That scar is human work. In the 1580s a Bogotá merchant named Antonio de Sepúlveda cut it to drain the lake, only for the earth to collapse and bury his labourers. South-east across the ridges, glaciated highlands climb into Chingaza National Natural Park between three thousand and three thousand eight hundred metres, where cold glacial tarns such as the [map:siecha@0.8873|Siecha] lakes hold rainwater above the valley.` },
        { t: "Two highland watersheds", s: `[scene:guatavita@1] Stop for a moment on the trail and feel the air on your face. Chingaza is spongy high páramo covered in moss and dense stands of velvety grey frailejones. Together they catch cloud and rain to supply most of Bogotá's taps. Lower down around [map:guatavitaLake@0.3969|Lake Guatavita], twisted Andean dwarf forest clothes the crater slopes. February sits in the drier season, yet high páramo invents its own weather by the hour. Expect four to fifteen degrees Celsius in Chingaza, fierce equatorial sun when the clouds part, cold ridge wind, and low fog that often rolls in from mid-morning onwards.` },
        { topic: "Water", t: "Two very different lakes", s: `[scene:guatavita/3] The Muisca made offerings at high mountain lakes including [map:guatavitaLake@0.1347|Lake Guatavita] and the [map:siecha@0.1979|Siecha lakes]. Accounts of ceremonies involving a ruler and gold entered the colonial stories of El Dorado. Consider how the purpose of the shore changed. A place from which precious objects were committed to the water became a working site for people determined to recover them.

The notch cut through the rim is a particularly legible trace of that reversal. Imagine how much rock had to be removed for each additional metre of depth as the trench grew longer. Centuries later, new attempts involved tunnelling beneath the lake. All that engineering was aimed at lowering the water.

[scene:guatavita/4] Down in the valley at [map:tomine@0.0402|Tominé], engineers faced the opposite task. The reservoir was designed to store water as part of the regional system serving Bogotá. Raising the water meant giving up an existing town. From a high viewpoint, the distinction is important. The long sheet of water below the white buildings is artificial. The lake of the offerings is up in the hills.` },
        { t: "A colonial silhouette designed in the sixties", s: `[scene:guatavita/1] In September 1967 people moved into [map:guatavitaTown@0.1312|New Guatavita], designed by the firm of Llorente and Ponce de León. Look at a white wall under a pitched clay tile roof and try to date the building by its appearance alone. The most apparently colonial ensemble in the valley belongs to the age of the hydroelectric dam.

The old settlement had a principal square. Its replacement distributes public life across a succession of smaller spaces. As you pass under an arch, notice how much of the next plaza is visible. The designers could frame a tower, turn a path across the slope and delay the view of the reservoir until the last few steps.

Now repeat that journey in the role of a shopkeeper receiving a delivery. Where does a vehicle stop? How many changes of level are there between the road and the back door? A picturesque pedestrian route and a useful working route can be quite different lengths. For a family moved from the valley floor, the change included the value of a particular corner and the daily distance to familiar neighbours.` },
        { topic: "Architecture", t: "Jaime Ponce de León designs a new town", s: `[scene:guatavita/1] In 1969, two years after the move, architect Jaime Ponce de León explained how he had designed [map:guatavitaTown@0.3419|the new town] for two very different clients. The power company needed to clear the valley for water storage. The families who were about to lose their houses needed a town in which to earn a living.

Take the Arco de Armas as a starting point. A gateway does a curious thing in a town without defensive walls. It asks everyone entering to recognise a particular moment of arrival. In the Calle de los Arcos that moment happens over and over. Each opening lets you see a little farther into the next space.

At the church of Nuestra Señora de los Dolores, the building and some of its contents have different birthdays. Religious objects came uphill from the old settlement. A family could recognise a familiar object in a room in which it had never stood before. The obelisk, by contrast, commemorates the very act of beginning again.

[scene:guatavita/4] A shopper on foot and a driver delivering a load of produce could arrive at the same shop by different routes. The architect separated those journeys for much of the way. The arches supply the historical associations. The separation of different kinds of traffic places the project firmly in the planning debates of the nineteen sixties.` },
        { t: "From Guasca to the new town", s: `[scene:guatavita/0] Dress for four seasons before you set out. Pack a waterproof shell, a warm mid-layer, light gloves, and high-factor sun cream, because heavy rain soon turns unpaved park tracks slick. At [map:guatavitaLake@0.3259|Lake Guatavita], the climb to the crater rim is steep and follows a mandatory guided route. Over in Chingaza, start early on the [map:guasca@0.5543|Guasca] side for the three [map:siecha@0.593|Siecha] tarns before midday fog hides the water. Afterwards, wander the quiet courtyards of [map:guatavitaTown@0.7614|New Guatavita] and thaw out over fresh highland trout, a hot mug of canelazo, and cuajada con melao.` }
      ]
    },
    "san-agustin": {
      type: "archaeology",
      title: "Three beginnings for San Agustín",
      mins: 5,
      sources: [
        ["Universidad Nacional · Excavating the earlier settlement", "https://periodico.unal.edu.co/articulos/san-agustin-huila-en-busca-de-la-fecha-de-su-primera-fundacion"],
        ["ICANH · Archaeology of San Agustín", "https://www.icanh.gov.co/parques-icanh/parque-arqueologico-san-agustin"],
        ["Turismo del Huila · Establishment of the park", "https://huila.travel/storage/app/uploads/public/639/f78/a4a/639f78a4a37bd613071795.pdf#page=27"],
        ["ICANH · Catalogue of the San Agustín sculptures in Berlin", "https://publicaciones.icanh.gov.co/index.php/picanh/catalog/book/66"]
      ],
      chapters: [
        { t: "The people of the upper Magdalena", s: `[scene:san-agustin] Stand on one of the green ridges around [map:agustinPark@0.049|San Agustín] and look across the upper valley of the Magdalena. Roughly sixteen hundred and fifty metres above sea level, an unnamed pre-Hispanic people reshaped these hills for their dead. Between the first and eighth centuries AD, they levelled hilltops into platforms, built stone-lined burial chambers for their elites, and heaped earthen mounds over the tombs. Beside each tomb entrance they raised volcanic-stone guardians that blend human faces with jaguar fangs, raptors, and serpents. Then the carving stopped. Forest swallowed the terraces, and the builders vanished without leaving a single written word.` },
        { topic: "Architecture", t: "A tomb built as a room", s: `[scene:san-agustin/0] Look closely at how the stone sits in the earth. Inside the main park, levelled burial mounds called mesitas hide slab-lined stone tombs under the turf, with volcanic guardians set right beside the entrances. Further along the path, [map:lavapatas@0.3797|Fuente de Lavapatas] shows another side of their craft. Here the builders worked a running stream bed rather than a grave, and carved channels, shallow basins, and relief figures directly into bedrock for water rituals. Across the Magdalena canyon near Isnos, the hill sites of [map:idolos@0.809|Alto de los Ídolos] and Alto de las Piedras hold some of the tallest statues this culture ever produced.` },
        { topic: "History", t: "Which town was founded in 1790?", s: `[scene:san-agustin] Before heading back to the monuments, picture the church and the trees of [map:agustinPlaza@0.1582|Parque Simón Bolívar] in the present town. Local histories have traditionally used 1790 as the foundation date. Archaeologists at the National University of Colombia have proposed a much earlier episode of colonial settlement, around 1601, on a different site.

Their clues came from Tapias, also called Pueblo Viejo, west of town. Iron nails, pottery and a grinding stone for maize could hardly be more ordinary. Placed alongside an early map and written records, those objects suggest that the history of the colonial village includes a move. The finds suggest a move, though they cannot give us its exact year.

That gives us three separate questions to ask here. When were the monumental tombs constructed? When did a colonial settlement take shape in this district? And when did the streets around the present plaza become the centre of local life? A single foundation plaque could never answer all three.` },
        { t: "Making the archaeological park", s: `[scene:san-agustin/2] In the eighteenth century the friar Juan de Santa Gertrudis wrote about the carved figures he saw in this region. In 1913 and 1914 the German ethnologist Konrad Theodor Preuss undertook systematic fieldwork and sent sculptures to Berlin. Their removal still figures in arguments over where these works belong.

[scene:san-agustin/0] The [map:agustinPark@0.0021|archaeological park] was created in 1935 on land acquired from local farmers. Walk from a roofed tomb to a sculpture displayed beside a path. Think about the information available in each case. Beside a burial chamber, the direction of a figure's gaze, its height above an entrance and the space left for a visitor all help explain its architectural role. Move the same figure to a garden and the carving may be easier to see, while the reason for its scale becomes much harder to reconstruct.

In 1995 the World Heritage inscription brought together San Agustín, [map:idolos@0.3511|Alto de los Ídolos] and Alto de las Piedras. The distance between them is itself evidence of the extent of this inhabited landscape.` },
        { topic: "Restitution", t: "A sculpture with two addresses", s: `[scene:san-agustin/2] One of the strangest journeys a visitor can make from [map:agustinPark@0.1379|San Agustín] begins in the catalogue of the Ethnological Museum in Berlin. Colombian researchers set out to identify and publish the sculptures that had spent much of a century there. Even basic information about some of the pieces was hard to recover.

A museum can give an object a remarkably precise new address. A collection, an inventory number, a shelf in a store. None of those details tells us which direction the figure originally faced. A gap of a few metres in the record of an excavation can make that question impossible to settle.

Publishing the catalogue meant that people in Colombia could compare the figures in Berlin with the stones that stayed here. It also made it possible to ask, object by object, which records of their removal survive and who should decide their future.` },
        { t: "From Lavapatas to the river", s: `[scene:san-agustin/1] Start at the seventy-eight-hectare main park, two kilometres outside town, where grassy paths link the mesitas and [map:lavapatas@0.1595|Fuente de Lavapatas]. Days at sixteen hundred and fifty metres feel mild and spring-like, yet sudden mountain showers make the mound paths slippery, so wear grippy shoes and bring a light rain shell. Add a half day on foot or horseback to [map:tablon@0.5283|El Tablón] and [map:chaquira@0.5477|La Chaquira], two free hilltop sites outside the main ticketed circuit, or visit [map:estrecho@0.675|Estrecho del Magdalena] eight kilometres away, where Colombia's longest river squeezes through a narrow volcanic chute. Back in town, seek out asado huilense, achiras, and Huila coffee.` }
      ]
    },
    "tatacoa": {
      type: "nature",
      title: "Villavieja and the ground beneath the desert",
      mins: 5,
      sources: [
        ["Secretaría de Cultura del Huila · Archival record of Santa Bárbara", "https://culturahuila.com/bien/70"],
        ["Huila Travel · Chapel plan and location", "https://huila.travel/public/bienes/70"],
        ["Museo La Tormenta · César Perdomo and the collection", "https://museolatormenta.com/"]
      ],
      chapters: [
        { topic: "Geology", t: "The red and grey valleys", s: `[scene:tatacoa/0] Stand on the lip of a rust-red gully at [map:cuzco@0.0565|Cuzco] and picture a wet river valley. Long before the Andes rose to their present height, this basin was a humid lowland crossed by braided rivers. Those Middle Miocene beds of clay and sand, roughly twelve million years old, form the La Venta deposit. Today two Andean ranges block most rain before it hits the valley floor. When heavy storms break, runoff cuts fast through the soft earth into ridges and gullies. Iron oxides tint the clay rust-red at Cuzco, while exposed beds at [map:hoyos@0.9061|Los Hoyos] weather to pale grey.` },
        { t: "A forest preserved in dry ground", s: `[scene:tatacoa/1] Look past the bare clay and you see that Tatacoa is not a true sand desert. It is three hundred and thirty square kilometres of tropical dry forest and eroded badlands, where cactus crowns the steep red ridges. Twelve million years ago, giant turtles, crocodiles, and early New World monkeys lived along those braided rivers, and beyond [map:hoyos@0.5645|Los Hoyos] the quiet canyon of [map:xilopalos@0.6146|Valle de los Xilópalos] still holds petrified tree trunks turned to grey stone in narrow water-cut gullies. January and February stay mostly dry and fiercely hot, and even the nights hold their warmth.` },
        { topic: "Architecture", t: "How a farm chapel became a town church", s: `[scene:tatacoa/4] Before leaving [map:villavieja@0.0255|Villavieja], find the chapel of Santa Bárbara on the southwest side of the main square. A fascinating detail survives in the departmental heritage record. In May 1775 officials agreed that the chapel of an existing estate could serve the parish. The allocation also provided space for a square and a house for the priest.

The sequence matters. One way to found a town is to survey a plaza, mark out the blocks and reserve a prominent lot for the church. Here an existing place of worship helped determine where a new civic space could go. A building made for an estate had to acquire a public front.

Documents from 1795 describe a chapel of bahareque with a thatched roof. Archaeological work beside the sacristy revealed traces of earlier construction. Those are two different kinds of evidence for the generations of buildings that have occupied this corner. A date attached to a parish can easily outlive several roofs.

Now look at the distance between the entrance and the far side of the square. For worshippers approaching from scattered farms, that last stretch of open ground was where a private journey became a public gathering.` },
        { topic: "Fossils", t: "The shepherd’s collection", s: `[scene:tatacoa/1] As a boy, César Perdomo went out with his brother Fabio to tend sheep. The ground around their home kept turning up pieces of animals that had lived here long before there were sheep in the valley. Fossils appeared even in the yard.

Perdomo eventually built a museum, La Tormenta, at El Mesón in the municipality of [map:villavieja@0.2755|Villavieja]. Among the thousands of specimens in the collection, researchers recognised part of a giant predatory bird. It was evidence that the birds known as terror birds had lived this far north in South America.

A collection like this depends on two different kinds of time. A specialist may spend years comparing one bone with specimens in other museums. A family walking the same stretch of ground for decades has a chance to see what the last rain uncovered before the next one carries it away.` },
        { t: "The museum and the night sky", s: `[scene:tatacoa/4] Before you head into the badlands, stop in the riverside village of [map:villavieja@0.0789|Villavieja]. It has been the base for fossil digs for a century, and its small [map:paleo@0.1949|Museo Paleontológico] helps you picture these baked hills as the Miocene river forest they once were. In August 2024 the International Union of Geological Sciences added La Venta to its list of Geological Heritage Sites. After dark, attention turns upwards. Dark skies and a position close to the equator earned Tatacoa Starlight Tourist Destination status in 2019, and two small observatories beside [map:cuzco@0.8799|El Cuzco] host nightly talks and telescope sessions.` },
        { t: "Cuzco and Los Hoyos on foot", s: `[scene:tatacoa/0] Time your walks around the sun. Between ten in the morning and four in the afternoon, the heat out on the exposed clay makes walking unwise. Explore the sharp red labyrinth of [map:cuzco@0.3173|Cuzco] early, then continue half an hour along the track to the softer grey mounds of [map:hoyos@0.46|Los Hoyos], known in part as the Valley of the Ghosts. Even in dry spells, passing cloud can spoil a night at the telescopes, so give yourself two nights rather than one. Between outings, try local roast goat known as chivo, crisp achiras, and cactus sweets.` }
      ]
    },
    "mompox": {
      type: "town",
      title: "A port drawn along one bank",
      mins: 6,
      sources: [
        ["UNESCO · Historic Centre of Santa Cruz de Mompox", "https://whc.unesco.org/en/list/742"],
        ["Apuntes · Houses, shops and the conservation of Mompox", "https://revistas.javeriana.edu.co/files-articulos/APUNTES/32-2%20%282019-II%29/151562556004/"],
        ["ArchDaily · OPUS and the riverfront redesign", "https://www.archdaily.com/es/767328/proyecto-urbano-en-colombia-revitalizacion-albarrada-de-mompox"],
        ["Rough Guides · The churches of Mompox", "https://www.roughguides.com/colombia/cartagena-caribbean/mompox/"],
        ["Radio Nacional · At the bench with Simón Villanueva", "https://www.radionacional.co/cultura/tradiciones/simon-villanueva-las-huellas-en-las-manos-del-orfebre-mas-viejo-de-colombia"]
      ],
      chapters: [
        { t: "Arriving by river", s: `[scene:mompox/1] Imagine arriving in Mompox seated low in a boat. The first things to emerge above the bank would be towers, then stretches of roof, then the openings between buildings where people and goods could reach the landing places. The town gives you a succession of entrances along the water.

Follow [map:albarrada@0.0106|La Albarrada], the raised riverside walk. Three principal church squares line this bank. Start at [map:momBarbara@0.2541|Santa Bárbara], continue to [map:momConcepcion@0.3233|La Concepción], and then towards [map:momMuelle@0.3985|San Francisco]. On a conventional Spanish town plan you might expect to find the chief public institutions gathered around one central plaza. Here the long edge of the river distributes them over a considerable distance.` },
        { topic: "History", t: "The cost of waiting for a boat", s: `[scene:mompox@1] In the colonial period the Magdalena connected the Caribbean ports with the interior of New Granada. Going upstream could mean weeks of work for the boatmen who drove long craft called champanes against the current with poles. African and Indigenous labour sustained this transport system. Merchants in Mompox made money in part because journeys were slow and transfers uncertain.

A consignment arriving before its onward boat needed a secure dry room. Its owner might need accommodation, credit and someone to sell part of the cargo. A prosperous river port had to provide a great deal of storage within walking distance of the bank. That's a useful explanation for the depth of the buildings behind you.` },
        { topic: "Architecture", t: "A plan only one room wide", s: `[scene:mompox/0] Turn inland to [map:momReal@0.0388|Calle Real del Medio]. Among the building types documented in Mompox is the small shop house. In one version, the room facing the street served as shop and store. A little patio separated it from a sleeping room at the back. A surprisingly complete household could fit behind one opening in a continuous street wall.

Imagine many of these units built side by side. What happens to a room halfway down the plot when the neighbours occupy both boundary walls? The patio becomes its source of light and moving air. In a larger merchant house you can repeat the arrangement, with successive courts for reception, domestic work and storage.

The iron grille on a deep window is part of the same environmental system. Shutters can stand open while the room remains secure. Lean back far enough to see the shadow at the top of the opening. The thickness of the wall keeps direct light away from much of the interior.` },
        { topic: "Silverwork", t: "Mompox filigree and the silver fish", s: `[scene:mompox/0] Behind a door on [map:momReal@0.0383|Calle Real del Medio], a goldsmith can carry out an entire sequence of operations within reach of a single bench. In the filigree work for which Mompox is famous, a heavier wire establishes the outline. Much finer wire curls into the spaces between. A change in the density of those curls can give a flat silver leaf a dark vein down the middle.

Simón Villanueva began learning the trade at twelve. Still at work at eighty nine, he described asking his young grandson for advice. Knowledge travelled both ways across that bench. The family could keep a design alive and still change the way a particular joint was made.

A little articulated fish from Mompox can contain more than seventeen pieces. The real difficulty comes when the goldsmith applies heat. Some joints must fuse permanently. The neighbouring links have to remain free or the fish will never swim.` },
        { t: "A balcony on a bell tower", s: `[scene:mompox/2] Return to [map:momBarbara@0.0308|Santa Bárbara]. High on the octagonal bell tower, a wooden balcony turns the corner eight times. The decoration includes flowers and lions. Move sideways across the plaza until the near angle of the tower hides one face and reveals the next. The balcony seems to carry on turning long after you have stopped.

[scene:mompox/3] At the [map:momCemetery@0.0064|Cementerio Municipal], rows of white tombs form streets and enclosures of their own. Read a few family names and dates. The repetition of names across generations gives a different account of the town's continuity from the succession of architectural styles along the bank.

[scene:mompox/1] The contemporary designers at the Colombian practice Opus had to decide what sort of ground should meet that exuberant tower. Their proposal for [map:albarrada@0.3892|La Albarrada] extended over two and a half kilometres of riverfront. Here at Santa Bárbara they chose the colours of river sand and sediment for the paving, leaving the strongest contrasts to the church.

At [map:momConcepcion@0.0022|La Concepción] they borrowed an idea from the merchant houses. A traveller stepping ashore would arrive in something like a great open courtyard. At San Francisco the task was different again. A new platform could bring together the uneven ground in front of the church and the adjacent public space.

The three riverfront squares give three different answers to one question. When a passenger steps out of a boat, what kind of room should the town offer first?` },
        { t: "When the channel moved", s: `[scene:mompox/4] During the nineteenth century more of the Magdalena's traffic shifted to the western channel, the Brazo de Loba. Steam navigation increasingly favoured other ports. The costly proximity of warehouses to this particular stretch of water lost much of its commercial advantage.

From the [map:momMuelle@0.0082|Muelle San Francisco], watch a boat pull away. The plazas gradually open and close again as the angle changes. Keeping a river town alive poses a more interesting question than preserving a row of façades. What kinds of everyday journeys still need a landing, a shaded threshold and a place to wait?` }
      ]
    },
    "cocuy": {
      type: "nature",
      title: "A trading street below the snowfields",
      mins: 5,
      sources: [
        ["Museo Comunitario Santos Gutiérrez · Streets and houses of El Cocuy", "https://museosantosgutierrez.com/desarrollo-urbano"],
        ["Museo Comunitario Santos Gutiérrez · Local heritage", "https://museosantosgutierrez.com/provincia-de-gutierrez"],
        ["IDEAM · Measuring glacier mass at Ritacuba Blanco", "https://www.ideam.gov.co/nuestra-entidad/ecosistemas-e-informacion-ambiental/glaciares/estado-de-salud-de-un-glaciar"]
      ],
      chapters: [
        { t: "Two towns below the ridge", s: `[scene:cocuy/3] Step outside in [map:cocuyTown@0.0166|El Cocuy] or [map:guican@0.0353|Güicán de la Sierra] and look east. Above these quiet Boyacá farming towns at 2,750 metres rises a sheer wall of pale quartzite peaks and glaciers. Declared a national park in June 1977 across more than three thousand square kilometres, the Sierra Nevada del Cocuy holds Colombia's largest remaining ice sheet, still nearly thirteen square kilometres. [map:ritacuba@0.5926|Ritacuba Blanco] tops the ridge at 5,330 metres, while the giant rectangular quartzite block of [map:pulpito@0.7403|Púlpito del Diablo] stands 5,100 metres high right before the glacier wall. As the ice retreats, the upper trail turnarounds sit a little higher every few years.` },
        { topic: "History", t: "A merchant’s map of Colombia", s: `[scene:cocuy/3] Before you leave [map:cocuyTown@0.0279|El Cocuy] for the high country, spend a few minutes following a row of shop doors. The town's community museum traces the main commercial street back to the old route towards La Salina. Households built along a line that traders were already using. What became a town street was once one stretch of a much longer journey.

The museum records a particularly inventive piece of political architecture. Luis Buitrago Ojeda built a house with nine shops. He called it Los Nueve Estados, the Nine States, in memory of the federal Colombia of the presidency of Santos Gutiérrez, a native of El Cocuy. The nine commercial units stood for the nine states of the federation.

Think about the plan behind that joke. Nine shops need nine ways of admitting a customer from the street. They need storage, light and access to whatever domestic accommodation lies behind them. Where a façade repeats the same opening, the question to ask is whether the partitions behind it repeat as regularly. A single roof can disguise quite a complicated economy.

[scene:cocuy] In 1985 the departmental tourism authority singled out El Cocuy for the beauty of its townscape. Look beyond the coordinated paintwork at the changes of level under the doors. The older road to the salt country is still there in the slope of the street.` },
        { t: "Water stored in the high country", s: `[scene:cocuy/1] Below the bare quartzite and turquoise glacial tarns stretches high Andean páramo, dotted with woolly-leaved frailejones that grow nowhere outside the northern Andes. January and February are the driest months and peak trekking season, yet never judge the mountain by the mild air down in town. Up on the trails, dawn hovers near freezing under fierce high-altitude sun and biting wind. Clear blue skies can flip to sleet within an hour, so every layer in your pack earns its keep.` },
        { topic: "Glaciers", t: "A ruler in the ice", s: `[scene:cocuy/1] On [map:ritacuba@0.0049|Ritacuba Blanco], a line of stakes records changes in the glacier. Since 2009, teams from Colombia’s hydrology institute have taken measurements here at intervals of two months. The stakes work like rulers. As the surface melts away, more of each stake stands clear of the ice.

Fresh snow complicates the reading. A metre of light snow contains much less water than a metre of dense ice. To compare a gain high on the glacier with a loss near the foot, the team converts both readings into the depth of water they would produce if melted.

A photograph taken from town shows where the white edge ends today. The stakes can reveal a change that the photograph misses. A glacier can lose thickness across a large area before the outline seen from the valley changes very much at all.` },
        { topic: "U’wa", t: "The U’wa and the mountain boundary", s: `[scene:cocuy] Before you lace up your boots, understand whose mountain you are walking on. About forty-seven per cent of the national park overlaps five indigenous U'wa resguardos, and the U'wa hold the high snowfields as sacred ground. After U'wa protests against unchecked mountaineering, Parques Nacionales overhauled park rules in 2017 and restricted visitors to three regulated day hikes that stop short of the ice. Glacier climbing, overnight camping inside the park, and the old multi-day Vuelta a la Sierra circuit remain closed. Respecting that boundary is the whole reason these trails stay open.` },
        { t: "The three approaches", s: `[scene:cocuy@1] A hike here runs on strict steps: advance booking, office check-in in [map:cocuyTown@0.0985|El Cocuy] or [map:guican@0.1157|Güicán], a mandatory environmental talk, a certified local guide, a checkpoint bag search, and firm turnaround times. You choose among three permitted day routes. [map:pulpito@0.3912|Púlpito del Diablo] climbs to its pale quartzite monolith below the ice. [map:grandeSierra@0.5082|Laguna Grande de la Sierra] is the longest and toughest walk, set inside a ring of snow-streaked peaks. Further north, the [map:ritacuba@0.6976|Ritacuba] path runs fourteen kilometres out and back to the lower glacier edge of Ritacuba Blanco. Back in town, warm up with hot soup, potatoes, and sweet agua de panela.` }
      ]
    },
    "nuqui": {
      type: "coast",
      title: "A town measured against the tide",
      mins: 5,
      sources: [
        ["Municipio de Nuquí · Administrative history", "https://nuquichoco.micolombiadigital.gov.co/sites/nuquichoco/content/files/000258/12859_52-pegirs-nuqui.pdf#page=24"],
        ["Universidad Nacional · Pacific coastal architecture", "https://agenciadenoticias.unal.edu.co/detalle/arquitectura-preserva-la-vivienda-vernacula-del-pacifico"],
        ["ArchDaily · Kipará Té by Juan Pablo Dorado and Oficina Suramericana", "https://www.archdaily.com/es/773460/kipara-de-embera-etnoaldea-turistica-juan-pablo-dorado-plus-oficina-suramericana-de-arquitectura"]
      ],
      chapters: [
        { t: "A town between two waterways", s: `[scene:nuqui/0] Step off the light plane at [map:nuquiTown@0.0287|Nuquí] and the humid Pacific air hits you straight away. Nuquí sits at a river mouth on Chocó's [map:tribuga@0.1735|Gulf of Tribugá], where steep rainforest hills drop directly into the ocean. At low water, wide flats of dark volcanic sand stretch far out towards the surf. This is among the wettest coastlines on earth. People sometimes call January and February marginally drier than mid-year, yet heavy rain can pour down without warning on any day. Further north between Nuquí and [map:bahiaSolano@0.7639|Bahía Solano], [map:utria@0.7951|Utría National Park] shelters a narrow, fjord-like inlet walled in by jungle ridges of the Serranía del Baudó.` },
        { topic: "Wildlife", t: "The seasonal coast", s: `[scene:nuqui/1] Stand on the dark sand and watch the swell roll into the sheltered gulf. Between July and October, during the southern winter, humpback whales swim north all the way from Antarctica and Chile to mate and calve in the warm waters of the [map:tribuga@0.3831|Gulf of Tribugá]. Their annual return supports the handful of small eco-lodges along this shore. Forty-five minutes south of [map:nuquiTown@0.599|Nuquí] by boat, the village of [map:termales@0.6489|Termales] pairs community-run sulphur hot springs at the jungle edge with a cold forest stream and forgiving surf breaks, though boat trips there and to [map:utria@0.8853|Utría] are not advised under current travel warnings.` },
        { t: "When the water is the main street", s: `[scene:nuqui/0] In 1917 the Colombian government made [map:nuquiTown@0.1185|Nuquí] the seat of a Pacific province. Municipal status followed in 1921. The dates belong to the history of government on this coast. The practical geography of settlement is much older. Rivers gave access inland, and a sheltered place to bring a canoe ashore could determine where a household built.

Imagine putting together a map using hours of travel at different tides. A shallow entrance might connect two communities directly for part of the day and interrupt that connection a few hours later. To understand why a house faces a particular way, start at the water and follow the route of someone arriving with a catch.

[scene:nuqui/2] Along the coast towards [map:termales@0.0537|Termales], look at the underside of a raised timber house. The posts meet the ground at different levels. The beams above them establish a single horizontal floor. That makes it possible to build across a bank without first cutting a level terrace into it. Between the posts, water and air can still move.

Look next at the end of the roof. Where it projects over a gallery, it shelters a space for sorting gear, talking to neighbours or waiting out a shower. The gallery gets wet at its outer edge while the doorway behind can stay dry. In a climate of such persistent rainfall, that intermediate depth is valuable living space.` },
        { topic: "Architecture", t: "A raised floor at Kipará Té", s: `[scene:nuqui/0] One answer to building on wet ground in the district of [map:nuquiTown@0.1248|Nuquí] begins with an unusually large floor. At Kipará Té, a tourism project designed with reference to Emberá settlements, Juan Pablo Dorado and the Oficina Suramericana de Arquitectura placed the principal building on the highest part of the site.

The architects describe the rest of the project as a sequence of activities along a raised platform. People can gather, eat and sleep at different points along it. Lifting the floor helps keep those activities above floodwater in the rainy season.

The interesting dimension is the height of the platform above the ground. As the land rises and falls, the same floor can feel like a low step at one end and a lookout at the other. The builders have produced a series of different rooms before putting up a single partition.` },
        { topic: "Port plans", t: "Who controls the landing?", s: `[scene:nuqui] Fishing and small plots of plantain, rice and coconut have long supported Afro Colombian settlements here. Emberá communities live along rivers reaching into the interior. Proposals for a deep water port in the [map:tribuga@0.7021|Gulf of Tribugá] have brought a very different set of dimensions into the discussion.

A canoe needs a few metres of shore and a route to a house. An ocean going cargo ship requires deep water, a berth, storage yards and a transport corridor inland. Put both on the same plan and you can see why a debate over the position of a quay becomes a debate over the future of an entire watershed.` },
        { t: "Travelling the coast", s: `[scene:nuqui@1] No road crosses the coastal mountains, so every traveller, crate of supplies, and sack of rice arrives by light plane or coastal boat. Two hours north by fast boat sits [map:bahiaSolano@0.2738|Bahía Solano], the second airstrip on this roadless shore, where a new passenger terminal opened in September 2026. Under UK travel advice, [map:nuquiTown@0.521|Nuquí] town and Bahía Solano are the only spots along this Pacific stretch covered by an exemption, and only when you fly straight in. Reliable long-range marine forecasts are scarce, and sudden squalls routinely delay both planes and launches, so build spare time into every connection.` }
      ]
    },
    "quito": {
      type: "city",
      title: "Ravines, workshops and a long northern horizon",
      mins: 9,
      sources: [
        ["Guía de arquitectura de Quito · The terrain of the old city", "https://www.juntadeandalucia.es/export/drupaljda/guia_quito_1.pdf#page=24"],
        ["UNESCO · City of Quito", "https://whc.unesco.org/en/list/2/"],
        ["Quito Turismo · Legarda and the Panecillo", "https://visitquito.ec/wp-content/uploads/2024/11/Virgen-de-Legarda-y-Virgen-El-Panecillo.pdf#page=1"],
        ["Guía de arquitectura de Quito · The railway", "https://www.juntadeandalucia.es/sites/default/files/2021-05/60acb15372964-guia_quito_2.pdf#page=257"],
        ["Quito · A critical history of urban segregation", "https://virtual.quito.gob.ec/pluginfile.php/24095/mod_page/content/41/09_RevistaIIIVI.pdf#page=97"],
        ["Colegio de Arquitectos del Ecuador · CIESPAL", "https://cae.org.ec/ciespal/"],
        ["Quito Informa · The opening of the metro", "https://quitoinforma.quito.gob.ec/2023/12/01/dia-historico-15-ciudadanos-inauguran-el-metro-de-quito/"],
        ["Metro de Quito · Archaeology beneath San Francisco", "https://metrodequito.gob.ec/exposicion-san-francisco/"]
      ],
      chapters: [
        { t: "Where a straight line breaks", s: `[scene:quito-street] Find a street in the historic centre of Quito that gives you a long view. Follow the line of the cornices. The houses climb by steps, a church tower interrupts the rhythm, and at the end of the street there may be a green slope so steep that it seems to stand upright behind the last building.

[scene:quito] Quito occupies a high shelf on the eastern side of the Pichincha volcano. To the east the ground breaks away towards lower valleys. Within that narrow band of land, water coming down the mountain has cut a succession of deep ravines. In Spanish they're called quebradas.

The old grid looks wonderfully assured on a tourist map. Imagine laying it out with a cord and a measuring rod. At the lip of a ravine you have a choice. Stop the street, carry it across on a bridge, or spend a considerable sum enclosing the water and filling the gap.

Quito has tried all three. Some of the smoothest stretches of pavement in the centre conceal the largest alterations to the terrain. At the southern edge of the old town, follow the bends of La Ronda. A street shaped by the edge of a watercourse gives you a glimpse of the ground that the straight lines elsewhere have worked so hard to conceal.` },
        { topic: "History", t: "The most expensive flat ground in town", s: `[scene:grande] When Sebastián de Benalcázar established the Spanish town here in 1534, he was occupying a place that already mattered to the northern reaches of the Inca empire. The conquest and the civil war that preceded it left difficult questions about the position and extent of earlier buildings. A remarkably durable Spanish street plan can lend a false sense of certainty to what came before.

[scene:francisco] For a lesson in how a new institution claimed the ground, go to the lower side of the square of [map:francisco@0.2905|San Francisco]. Let your eye travel along the base of the great religious complex. There's a long raised platform, with steps that gather people at particular points along its length.

The friars needed a level entrance to the church and a workable relationship between the church, the cloisters and the rooms behind them. The square below had to absorb the fall of the site. The stone terrace negotiates between those two requirements.

Now watch the way people use the steps. They form a grandstand facing the square, a meeting place and a setting for photographs. A monumental piece of construction that establishes the distance between a religious order and the town also provides one of the most sociable seats in Quito. You can spend a good ten minutes here before you even look up at the towers.` },
        { topic: "Art", t: "The Quito School and Legarda’s Virgin", s: `[scene:compania] Inside one of Quito's colonial churches, pick out a carved figure whose robe has a gold pattern on a coloured ground. Try to follow that pattern into the deepest fold. The work you're looking at may have passed through several pairs of hands, each with a different understanding of the surface.

[scene:quitoSchool] A carver gave the garment its volume in wood. Layers of preparation covered the grain. In a technique called estofado, the workshop laid down gold leaf before applying colour. By scratching through the paint, a craftsperson could bring the gold back into view in the form of a flower, a border or a woven pattern.

The phrase Quito School gathers together centuries of production by Indigenous, European and mixed ancestry artists. Engravings circulated across the Atlantic. Apprentices learned by repeating models. Religious orders commissioned images that had to communicate a particular story even when they were lifted above a crowd and seen by candlelight.

[scene:panecillo] In 1734, Bernardo de Legarda carved a winged Virgin for [map:francisco@0.1536|San Francisco]. Notice the turn of the body and the way the drapery seems to carry that movement past the figure. Now look up towards the summit of [map:panecillo@0.4716|El Panecillo]. A monumental aluminium version of the same image took its place there in the twentieth century. A gesture devised for an altar became a means of finding your way across an entire city.` },
        { t: "The railway arrives from the south", s: `[scene:quito] In June 1908 a train reached Quito from the coast. The journey from the lowlands near Guayaquil had required an extraordinary climb through the Andes. The last part of the journey, into the capital, helped establish a social geography that Quiteños still debate.

The railway came in from the south, to Chimbacalle. Warehouses and workshops needed land near the line. Workers needed somewhere to live within reach of their jobs. Further north, families with the means to leave the crowded centre were building detached houses in districts such as La Mariscal.

When the Uruguayan planner Guillermo Jones Odriozola prepared a plan for Quito in the nineteen forties, a distinction between an industrial south, a central administrative district and residential expansion to the north was already taking shape. Giving those tendencies a place on an official drawing made them easier to reinforce through future investment.

There's a danger in letting that drawing become a complete description of Quito. The north contains working class neighbourhoods. The south contains its own commercial centres, institutions and considerable differences in wealth. And the growth of roads into the eastern valleys has given prosperous households an entirely different direction in which to move.

[scene:inaquito] Still, ask somebody where the centre is. An answer that begins with the presidential palace and one that begins with the office towers around [map:carolina@0.6462|La Carolina] can both be perfectly accurate.` },
        { topic: "Architecture", t: "CIESPAL and the concrete cantilever", s: `[scene:ciespal] In the nineteen seventies, oil exports helped finance a burst of construction in Ecuador. Quito acquired new institutions, arterial roads and a generation of architects willing to give reinforced concrete an unusually public role.

On Avenida Diego de Almagro, look for the headquarters of the international centre for communication studies, known by its Spanish initials as [map:ciespal@0.3363|CIESPAL]. From across the street you can see a heavy upper block balanced above a much narrower support. Try to draw a line from one of the outer corners of the offices down to the ground. For much of the journey your pencil would be passing through air.

The architects Milton Barragán and Ovidio Wappenstein had a particular difficulty to resolve. The brief required an auditorium for three hundred people below ground. A convenient grid of columns for the offices above could have put supports right through the space where the audience needed an uninterrupted view.

Concentrating the support and projecting the offices outwards gave the two uses different geometries on the same small plot. From the pavement, the underside of the building becomes an elevation in its own right.

[scene:alabado] Compare that shadow with the deep shade under a tiled gallery in the old city. Both offer shelter at the edge of the street. Here the architects made the effort required to keep that edge open the most conspicuous feature of the building.` },
        { t: "The metro from San Francisco to La Carolina", s: `[scene:francisco] Commercial service on Quito's first metro line began in December 2023. Fifteen stations connect Quitumbe in the south with El Labrador in the north. One of the most revealing journeys is from [map:francisco@0.7065|San Francisco], beneath the old centre, to [map:carolina@0.8883|La Carolina].

At [map:francisco@0.0037|San Francisco], the trip begins in a square whose most important engineering is visible in the great stone terrace. Descend into the station and another level of the city appears, built to carry thousands of people across the ravines and ridges that complicated movement on the surface.

[scene:quito/1] The excavation beneath [map:francisco@0.0679|Plaza de San Francisco] turned up pottery, metal objects and traces of old channels. A ceramic fragment can travel a long way in a cartload of fill. A channel still in the ground is a different kind of witness. Its slope tells you which way water once flowed.

The metro has exhibited photographs of the finds inside its stations. There is a satisfying reversal here. You have to go down into the newest piece of infrastructure in the city to see how an earlier generation managed the ground under the square.

[scene:carolina] At [map:carolina@0.0021|La Carolina], come up beside the park and look along its edges. The residential towers turn balconies and planted terraces towards a large, permanently open foreground. The park belongs to the public. The certainty of an uninterrupted view across it is also something a developer can price into an apartment.

Try the comparison once more with [map:francisco@0.0995|San Francisco]. In the old town, an institution invested in a platform that gave people somewhere to sit and look out. Here, individual households buy their own elevated platforms from which to look back at the park.

[scene:panecillo] On either journey, keep an eye out for the little silver figure on [map:panecillo@0.2443|El Panecillo]. From a distance she seems almost weightless. You've now seen the centuries of craft, earthmoving and engineering that went into making her city.` }
      ]
    },
    "otavalo": {
      type: "town",
      title: "Who designed the market?",
      mins: 5,
      sources: [
        ["Instituto Otavaleño de Antropología · The market project", "https://www.ioaotavalo.com.ec/historia-ioa/"],
        ["Pontificia Universidad Católica del Ecuador · The concrete shelters", "https://repositorio.puce.edu.ec/server/api/core/bitstreams/4be3902d-0336-493d-b041-5bf7f7bff889/content#page=20"],
        ["Ciudad de Otavalo · The Peguche textile works", "https://otavalo.org/el-obraje-de-peguche/"],
        ["Ecuador Travel · Textiles and trade", "https://ecuador.travel/la-identidad-se-teje-de-colores-en-otavalo/"],
        ["Miguel Egas · José Cotacachi’s weaving workshop", "https://imbaburaotavalomig.wixsite.com/miguele/artesanias"],
        ["Ciudad de Otavalo · Vendors recount the market’s history", "https://otavalo.org/plaza-ponchos/"]
      ],
      chapters: [
        { t: "Wool, water and a valley", s: `[scene:otavalo@1] Find the great shoulder of Imbabura above [map:sanPablo@0.0977|Lago San Pablo]. Across the valley rises [map:cotacachiPeak@0.2424|Cotacachi]. On its flank lies [map:cuicocha@0.3427|Laguna de Cuicocha], a flooded volcanic caldera. Between the two mountains, settlements occupy ground cut by a network of small streams. One of those streams powered an important part of the textile industry.

[scene:otavalo/5] At [map:peguche@0.0038|Peguche], the waterfall is the spectacular part of the water system. The quieter engineering question is where to take water out of the stream and how to keep it high enough to do useful work. A channel carrying water towards the textile works was as much a part of production as a loom.` },
        { topic: "History", t: "Workshops and Kichwa trade", s: `[scene:otavalo/3] In the seventeenth century an obraje operated at Peguche. This was a colonial textile establishment where Indigenous workers laboured for long hours under coercive conditions. Spinning, weaving and finishing could be gathered under a single authority. The architecture of such a workplace allowed an overseer to control access, raw materials and the movement of finished cloth.

The earthquake of 1868 devastated much of Otavalo and interrupted production at Peguche. Buildings were rebuilt and machinery moved. A history of textiles that runs straight from an ancestral loom to a modern souvenir stall leaves out a great deal of conflict over who owned the equipment, who set the hours and who received the price of the cloth.

In the twentieth century, Kichwa Otavalo families developed trading networks that reached markets across Latin America and eventually Europe and North America. A household might divide its work between weaving at home and travelling abroad to sell. That arrangement puts a very different person in charge of deciding what to make next.` },
        { topic: "Weaving", t: "A treadle loom in Peguche", s: `[scene:otavalo/3] In [map:peguche@0.0083|Peguche], the workshop of José Cotacachi is tucked behind the parish church. He began learning from his father when he was nine. Decades later he was still working on the same loom. A machine that stays in one room for much of a lifetime becomes part of the architecture.

Start at the weaver's feet. A pedal lifts one group of lengthwise threads to open a passage for the shuttle. The next movement changes the opening. The weaver needs clear space for his legs, light across the width of the cloth and enough room on either side to deal with a broken thread. A photograph taken from the doorway will usually tell you which part of the room had first claim on the window.

Once the cloth is off the loom, its value is harder to read. A complex pattern might be woven into the fabric or applied afterwards. A useful way to begin a conversation in the market is to ask the seller to show you the reverse.` },
        { topic: "Architecture", t: "The concrete roofs of Plaza de los Ponchos", s: `[scene:otavalo/1] At the [map:ponchos@0.0048|Plaza de los Ponchos], look above the textiles for a concrete column that widens into a shallow canopy. Locally these forms are called callampas, mushrooms. The market project of the early 1970s brought the Instituto Otavaleño de Antropología together with Dutch support and the architect Tony Zwollo. The familiar layout dates to 1972.

A conventional market hall would put a roof over the entire block and make a few decisions about where everyone enters. Here each column carries a small piece of roof. Leave space between the units and people can arrive from any side. The gaps bring light down into the market. They also let the rain in.

Now look just below the concrete. Traders hang rails, stretch covers, turn a vertical plane into a display and build an enclosure out of the goods themselves. The designer fixed the distance between columns. The width of the aisle you are actually walking down was negotiated this morning.

[scene:otavalo/1] The local name Mercado Centenario preserves another history of [map:ponchos@0.2496|the plaza]. In 1870, President Gabriel García Moreno allocated the ground for craft sales by decree. A century of exchange preceded the concrete roofs.

An artisans' representative, Rafael Yacelga, recalled that a poncho in the 1980s might have cost sixty thousand sucres. His younger customers knew the price in dollars. Ecuador adopted the dollar in 2000. Those figures alone can't tell us whether the weaver earned more. For that you would need to know who supplied the yarn, how many days the weaving took and how much of the sale returned to the workshop.` },
        { t: "Where the market ends", s: `[scene:otavalo/7] Early on Saturday, compare the livestock trade around [map:quinchuqui@0.1532|Quinchuquí] with the textile market. An animal needs room to turn and a route to a vehicle. A folded cloth can travel under an arm. Even if the same families visit both markets, each trade makes different demands on the ground.

[scene:otavalo/4] North of Otavalo, in the town of [map:cotacachiTown@0.0617|Cotacachi], leather shops line [map:agosto@0.1531|Avenida 10 de Agosto]. Here the display hangs from permanent shopfronts. The property line is easy to identify. Back in the [map:ponchos@0.5052|Plaza de los Ponchos], try to decide exactly where one stall ends and another begins. That small uncertainty is part of what lets the market change size from one day to the next.` }
      ]
    },
    "cotopaxi": {
      type: "nature",
      title: "The volcano and three river valleys",
      mins: 3,
      sources: [
        ["Instituto Geofísico · The lahars of 1877", "https://www.igepn.edu.ec/rove-funcionamiento/tag/1877"]
      ],
      chapters: [
        { topic: "Geology", t: "Ice above an active crater", s: `[scene:cotopaxi/0] Stop out on the high plain and look straight up at [map:cotopaxiPeak@0.0563|Cotopaxi]. At 5,897 metres, this active snow cone rises two full kilometres above the flat ground around you. Thousands of years of alternating lava flows, ash, and volcanic rubble stacked evenly on its flanks gave it that textbook symmetry beneath an equatorial glacier. Across the saddle sit the jagged ruins of extinct [map:ruminahui@0.6081|Rumiñahui]. Fire and ice make uneasy neighbours here. In 1877 a major eruption flash-melted part of the ice cap and pushed fast volcanic mudflows called lahars straight down the river valleys into Latacunga.` },
        { topic: "History", t: "The bridges that vanished in 1877", s: `[scene:cotopaxi/0] A map of the damage from the eruption of [map:cotopaxiPeak@0.0979|Cotopaxi] in 1877 would have three long arms. One follows the Pita north. Another runs south down the Cutuchi. A third turns east along the Tamboyacu. The shape of the disaster was determined by the valleys below the ice.

Ecuador’s Geophysical Institute estimates that each of those main channels carried between sixty and eighty million cubic metres of mud and debris. The written accounts give us a more immediate measure. They name the bridges that disappeared and the mills and estates that stood in the way.

A mill owner needed a dependable current and a fall of water to turn a wheel. A bridge builder wanted a narrow crossing with firm ground on each side. Both had good reasons to build close to the river. Both had placed expensive structures in the path of a flow that began many kilometres away, high above the ordinary sources of the river.` },
        { topic: "Ecology", t: "Life on the high plain", s: `[scene:cotopaxi/2] Spread around the foot of the volcano lies the páramo, the damp, windswept grassland of the high Andes where wild horses roam. Its dark volcanic soil acts like a sponge, so it traps mountain mist and steadily feeds the region's rivers. Do not trust a clear sky for long. Expect biting cold, fierce gusts, and weather that flips in ten minutes. January often opens with bright dawns, yet cloud, hail, or sleet frequently sweep across the upper ash road by early afternoon. Even in direct sun, temperatures near the mountain refuge hover close to freezing.` },
        { t: "The park and volcano monitoring", s: `[scene:cotopaxi] [map:cotopaxiPeak@0.0|Cotopaxi] has been a protected national park since 1975, yet valley towns along those old drainage channels still face real lahar risk. During the episode of unrest in 2022 and 2023, gas plumes and fine ashfall led to summit closures. Ecuador’s Geophysical Institute monitors the volcano around the clock. Start with twenty minutes at the Mariscal Sucre interpretation centre just inside the main entrance for clear exhibits on eruptions, glaciers, and wildlife. Later, refuel with chugchucaras, allullas with queso de hoja, and coca or herb tea.` },
        { t: "On the trail", s: `[scene:cotopaxi/1] Test how you handle thin air first on the flat boardwalk loop around shallow [map:limpiopungo@0.0882|Laguna Limpiopungo] at 3,800 metres. From there, a signed six-kilometre trail crosses the plain to the north gate past a clear volcanic spring and an open viewpoint. Ready for a tougher climb? Push up the barren northern shoulder to the [map:joseRibas@0.4589|José Ribas] refuge at 4,864 metres, base camp for midnight summit teams. Bring insulated gloves, a warm hat, sunglasses, and a windproof jacket. For wider views of [map:ruminahui@0.7615|Rumiñahui] and Sincholagua without the south-gate crowds at Control Caspi, use the quieter north road from Machachi through [map:pedregal@0.945|El Pedregal].` }
      ]
    },
    "quilotoa": {
      type: "nature",
      title: "The villages between the ridges",
      mins: 4,
      sources: [
        ["Municipio de Sigchos · San Juan Bautista de Isinliví", "https://gadmsigchos.gob.ec/new/index.php?Itemid=701&id=384&option=com_content&view=article"],
        ["GAD de Chugchilán · Oral history of the church site", "https://chugchilan.gob.ec/cotopaxi/historia/"],
        ["Museo Nacional de Antropología · Painting on sheepskin in Tigua", "https://www.cultura.gob.es/mnantropologia/en/actividades/exposiciones-temporales/historico/2015/tigua.html"]
      ],
      chapters: [
        { topic: "Geology", t: "The crater above the Toachi", s: `[scene:quilotoa/0] Walk out to the [map:quilotoaRim@0.0144|village edge] at 3,914 metres and let the ground fall away in front of you. Roughly eight hundred years ago, a volcano blew itself hollow right here and left a collapsed shell three kilometres across ringed by jagged cliffs. Over time, rainwater filled that caldera into a lake 250 metres deep. The same blast buried the surrounding hills under thick, pale pumice ash. Centuries of river water then sliced straight through those soft deposits and carved the sheer walls of the [map:toachi@0.8982|Toachi] canyon you cross on foot.` },
        { t: "A lake seen in changing light", s: `[scene:quilotoa@1] Pause at [map:quilotoaRim@0.0102|the rim] and watch how the lake shifts colour as clouds pass overhead. Dissolved volcanic minerals turn the water from slate grey to bright green-blue, while submerged vents still release gas bubbles near the shore. Mornings up here usually bring bright sun and biting wind, followed by a high chance of afternoon rain in January. When rain hits that pale pumice clay, canyon switchbacks turn into slick slides. Crater nights drop close to freezing. Across the hills, sheep flocks and farm dogs move along slopes tilled right up to the ridges.` },
        { t: "Fields, footpaths and painted hides", s: `[scene:quilotoa/7] These steep valleys belong to Kichwa farming communities who grow potatoes, broad beans, barley, and lupin on tilted fields that look almost vertical. For decades the crater sat well off regular travel routes. Once family-run walkers' lodges opened in [map:isinlivi@0.3835|Isinliví] and Chugchilán, hikers began linking the villages along old footpaths originally worn for markets and pastures. Every morning you still share those dirt tracks with schoolchildren heading to class. Seventeen kilometres south sits [map:zumbahua@0.7238|Zumbahua] on the main Latacunga road, where Kichwa families in nearby [map:tigua@0.8292|Tigua] paint harvests, fiestas, and mountain myths onto stretched sheepskin drums and panels.` },
        { topic: "Painting", t: "From festival drum to painted landscape", s: `[scene:quilotoa/7] The first change was in the shape of the picture. At [map:tigua@0.1511|Tigua], the Hungarian collector and dealer Olga Fisch admired paintings on drums used in the Corpus Christi festivities. She encouraged the artists to try making pictures that could hang on a wall. The painters kept the sheepskin and stretched it over a frame.

On a drum the image travels with the musician. A rectangular picture has a fixed top and bottom and room for several events to unfold at once. In a painted Andean landscape a road can climb from a field in the foreground to a gathering outside a church, with a volcano high above both.

The new format also changed who could own the image. A visitor could take a village festival home. The painter could choose which part of life in the highlands that visitor would see, from a day’s work in the fields to a political demonstration.` },
        { topic: "Architecture", t: "Who chooses the site of a church?", s: `[scene:quilotoa/3] In the village of [map:isinlivi@0.0243|Isinliví], imagine drawing a parish boundary around the farms you can see. A field directly opposite may take hours to reach if the only crossing is at the bottom of the ravine. San Juan Bautista de Isinliví became a parish in 1852, originally within the canton of Pujilí. A name in a register had to correspond to a centre that people could actually reach.

[scene:quilotoa/4] Across the valley, [map:chugchilan@0.0398|Chugchilán] preserves a story about how its centre came to be here. In the account recorded by the parish, the first builders chose a place called Pungucaso for their church. With the towers nearing completion, the structure came down. A benefactor offered another piece of land, a broad, relatively level site higher up. That's where local tradition places the beginnings of the present village.

This is an oral history. It tells us what the community remembered about choosing ground, even where we have no engineering report on the collapse. Find a patch of land big enough for a church, the crowd outside after a service, a market and the beginnings of several streets. On these slopes the number of possible sites is surprisingly small.` }
      ]
    },
    "cuenca": {
      type: "city",
      title: "Four rivers and the city between them",
      mins: 9,
      sources: [
        ["UNESCO · Historic Centre of Santa Ana de los Ríos de Cuenca", "https://whc.unesco.org/pg.cfm?cid=31&id_site=863"],
        ["Museo Pumapungo · The archaeological site", "https://pumapungo.gob.ec/parquearqueologico"],
        ["Guía de arquitectura de Cuenca · The cathedral precinct", "https://www.juntadeandalucia.es/fomentoyvivienda/estaticas/sites/consejeria/areas/arquitectura/fomento/guias_arquitectura/adjuntos_ga/Cuenca_e.pdf#page=35"],
        ["UNESCO · The weaving of toquilla hats", "https://ich.unesco.org/en/RL/weaving-of-traditional-toquilla-straw-hats-of-ecuador-00729"],
        ["El Mercurio · French influence in Cuenca", "https://elmercurio.com.ec/actualidad/2024/11/03/arquitectura-ruta-francesa-n-cuenca/"],
        ["Municipio de Cuenca · Museo Remigio Crespo Toral", "https://cultura.cuenca.gob.ec/espacios-culturales/museos-municipales/remigio-crespo/?doing_wp_cron=1783577464.9755480289459228515625"],
        ["El Comercio · Life along El Barranco", "https://www.elcomercio.com/actualidad/ecuador/barranco-mueve-tradicion-modernidad-cuenca/"],
        ["Tranvía de Cuenca · The tram network", "https://tranvia.cuenca.gob.ec/"],
        ["Universidad del Azuay · The marble courthouse", "https://dspace.uazuay.edu.ec/bitstream/datos/6535/1/06148.pdf#page=72"]
      ],
      chapters: [
        { t: "A house with two different heights", s: `[scene:crespo] On Calle Larga in Cuenca, find the house of the poet Remigio Crespo Toral. Count the floors from the pavement. Now imagine walking through the front door, crossing the house and opening a window at the back. You'd be looking down on the [map:tomebamba@0.664|River Tomebamba] from a position several storeys higher than the street elevation has led you to expect.

[scene:barranco] There's a simple reason for the discrepancy. The old town occupies a terrace above the river. Along its southern edge, known as [map:barranco@0.4629|El Barranco], buildings with a front door at street level have room for several more floors between the back of the house and the riverbank below.

[scene:tomebamba] Cuenca's full Spanish name celebrates its rivers. There are four to keep track of. The Tomebamba runs closest to the historic centre. The Yanuncay and Tarqui cross the lower ground to the south. The Machángara approaches from the north. Together they drain a basin high in the southern Ecuadorian Andes.

[scene:turi] From the viewpoint at [map:turi@0.0448|Turi], look for the breaks in the carpet of tiled roofs. Some are lines of trees following the water, others the steep faces of old river terraces. They're the best way to understand why a house that appears to have two floors from one direction can have five from another.` },
        { topic: "History", t: "The city before Cuenca", s: `[scene:pumapungo] Follow Calle Larga east towards [map:pumapungo@0.1087|Pumapungo]. At the archaeological site the ground falls away again, this time in a carefully constructed succession of terraces. Walk far enough along the upper level to see the relationship between the walls, the open ground and the water below.

The Cañari occupied this region before the expansion of the Inca empire. The name Guapondelig survives in accounts of their settlement here. In the late fifteenth century, the Inca rulers developed a major northern centre called Tomebamba. [map:pumapungo@0.7927|Pumapungo] formed part of that much larger complex.

It can be difficult to imagine the scale of the place from walls that in some cases barely reach your knee. Try following a doorway through to the next enclosure. Which spaces could someone enter directly? Which required passing through a succession of other rooms or courts? A plan can preserve the arrangements of authority long after the roofs and furnishings have gone.

Tomebamba suffered during the struggle over succession that divided the Inca empire just before the Spanish conquest. Later builders reused stone from the earlier city. A beautifully dressed block in the base of a colonial building may have had a previous architectural life. The difficulty for an archaeologist is working out where it came from and what it once supported.` },
        { t: "A square with two cathedrals", s: `[scene:old-cathedral] In 1557, Gil Ramírez Dávalos founded the Spanish city of Cuenca. The land survey established a grid of streets, blocks and plots around a central square. The remarkable survival of that layout was one reason the historic centre entered the World Heritage List in 1999.

In [map:cuenca@0.0056|Parque Calderón] you can test how much change a persistent grid can accommodate. On opposite sides of the square stand two cathedrals. Begin with the older church, known as [map:old-cathedral@0.4976|El Sagrario]. Its scale belongs to a town in which a parish church, extended and altered over time, could eventually serve as the seat of a bishop.

[scene:new-cathedral] Now turn towards the deep arches of the [map:new-cathedral@0.1102|new cathedral]. Work began in 1885 to a design by the German religious brother Juan Bautista Stiehle. The building campaign extended over much of the following century. Generations of residents knew this prominent edge of the square as a construction site.

From close to the entrance it's surprisingly difficult to see the three great tiled domes that identify Cuenca in photographs. Walk away down a side street and look back when there's a gap in the roofs. The structure that seems almost too large for its plot at ground level suddenly makes sense at the scale of the basin. It gives dozens of otherwise similar streets a common point of reference.` },
        { topic: "Trade", t: "Toquilla hats and the marble city", s: `[scene:cuenca] Pick out a house near the square with a decorative parapet, elaborate window surrounds and a balcony of slender ironwork. The owner might have been familiar with the architecture of Paris from a journey abroad. A builder in Cuenca could also work from a printed image, adapting the proportions to a plot laid out centuries earlier.

[scene:hat] Where did the money come from? In the nineteenth century, merchants exported the bark of cinchona trees, a source of quinine. Another trade connected the town to a remarkable network of growers, weavers, middlemen and exporters. The product at the end of that chain is often sold abroad as a Panama hat.

The plant that provides toquilla fibre grows on the Ecuadorian coast. The young leaves are split and prepared before weaving. In the southern highlands, a great deal of the work was done in households scattered around Cuenca. A woven hat could pass through several more hands for trimming, bleaching, shaping on a block and finishing before it left the city.

Compare a finished hat with one still trailing a fringe of loose fibre. The difference is partly a matter of who had access to the equipment and the overseas buyer. The commercial houses able to assemble and export large orders were particularly well placed to accumulate wealth. Some of the finest evidence of a rural household industry is on the upper floors of urban streets.

[scene:cuenca] There were other ways to pay for a grand frontage. The red marble of the former university building, later home to the Superior Court of Justice, makes an instructive comparison with a merchant’s house. The architect Francisco Espinosa Acevedo came from Quito. His commission in Cuenca gave a public institution the scale of a palace.

From the pavement, the veins in the stone are a useful check on the eye. A painted surface can continue a line round a corner without interruption. With cut stone the pattern changes where one block meets the next. The joints reveal the size of the pieces the builders had to lift.` },
        { t: "Casa Crespo Toral and the river", s: `[scene:crespo] Return to the [map:crespo@0.0307|house of Remigio Crespo Toral], this time by the riverside path. The building went up in the early twentieth century. From below you can see how much effort went into an elevation that a visitor arriving by carriage on Calle Larga might never have seen.

Notice the relationship between the brickwork, the tall windows and the galleries. On this side the house could borrow light and a long view across the valley. It could also use the difference in level to separate domestic activities, giving the lower floors access to the slope without bringing every movement through the formal entrance.

[scene:tomebamba] The river itself was a workplace. Women brought washing to the banks and used the stones and moving water. Mills drew power from the current. Bridges linked the town to fields and settlements across the valley. A view enjoyed from a drawing room upstairs might contain several other people's working days.

A little further along, the broken bridge gives you a different measure of the water. In April 1950 a flood carried away part of the crossing. The surviving arches now end above the bank. Stand where the roadway stops and project its line across the river. It's a rare chance to see a piece of infrastructure in section, with the work it used to do left entirely to your imagination.` },
        { topic: "Architecture", t: "A modern city inside the grid", s: `[scene:municipal] Back at [map:cuenca@0.0151|Parque Calderón], take a look at the municipal building. The Uruguayan architect Gilberto Gatto Sobral gave Cuenca a modern town hall in the nineteen fifties. An upright block of offices, a lower wing and a meeting chamber with large areas of glass make a conspicuously different neighbour for the two cathedrals.

The earlier town hall had a classical front. Replacing it involved a judgement about what the public face of a modern municipality ought to be. Today the building that made such a decisive break with its surroundings has itself become a piece of architectural history.

The tram poses a related question at the scale of the street. Watch a vehicle pass through the historic centre. The rails hold it to a precise line. Doorways, pedestrians, deliveries and the swept path of the carriage all have to fit into the width inherited from the old survey.

Ride towards the market at El Arenal and the scale of the city changes again. The blocks open out, traffic gathers at larger junctions and the flow of shoppers reveals another centre of daily life.

[scene:crespo] Think back to that first [map:crespo@0.0534|house on Calle Larga]. The street gave you a perfectly accurate view of two floors. It just left three others out of sight. A walk around the cathedral square offers much the same kind of introduction to Cuenca. To understand how the place works, you have to go round to the other side.` }
      ]
    },
    "cajas": {
      type: "nature",
      title: "Two routes across the high lakes",
      mins: 4,
      sources: [
        ["ETAPA · Archaeological traces in Cajas", "https://www.etapa.net.ec/gestion-ambiental/parque-nacional-cajas/biofisico-cultural/arqueologia-y-vestigios-culturales/"],
        ["Universidad del Azuay · The Andean road through Cajas", "https://publicaciones.uazuay.edu.ec/flip/books/libro/uazuay-libro-85.pdf#page=155"]
      ],
      chapters: [
        { topic: "Geology", t: "A landscape cut by ice", s: `[scene:cajas/2] Stop at the wind-scoured pass of [map:tresCruces@0.0384|Tres Cruces], around 4,250 metres up, and picture ice filling every basin below. During the last ice age, glaciers carved this high massif west of Cuenca into stepped bowls and hanging valleys. Once the ice retreated, meltwater filled every hollow and left hundreds of dark lagoons linked by cold streams between 3,200 and 4,500 metres. [map:luspa@0.6181|Laguna Luspa] alone spans about 78 hectares and reaches 68 metres deep. Along this jagged ridge runs the continental divide, so western rain drains toward the Pacific while eastern water heads into the Amazon basin.` },
        { topic: "Water", t: "How the páramo stores water", s: `[scene:cajas/1] Feel the spongy páramo grassland give slightly under your boots. This high moorland soaks up mist and downpours and releases clean water steadily into Cuenca's taps. Sheltered folds near 3,920 metres along [map:cajasRoute@0.3382|Route 1] hold twisted groves of polylepis trees, among the highest woodlands on Earth, wrapped in papery red bark that peels in thin layers against the frost. Expect rapid swings between bright sun, drizzle, and sudden whiteout fog, with bitter wind making the moor feel near freezing. Wildfires in 2024 burned sections of the reserve, so the Llaviucu valley remains closed while native plants grow back.` },
        { topic: "History", t: "Paredones and the road to the coast", s: `[scene:cajas/4] People have crossed these bleak highlands for centuries. Unrestored stone foundations at Paredones de Molleturo mark an ancient Cañari and Inca control post along the pre-Hispanic trade road between highland Tomebamba and the Pacific coast. Centuries later, the nineteenth-century president García Moreno pushed for a road over these same moors to connect Cuenca with the coast, and a moderate trail still bears his name as it traces remnants of that old crossing. Today the link between park and city is even more direct. Cuenca's own water utility, ETAPA, manages Cajas to protect the watershed that keeps the city supplied.` },
        { t: "Where would a caravan stop?", s: `[scene:cajas/4] The archaeological inventory of Cajas includes three kinds of evidence that make most sense together. Sections of road, the remains of shelters and the foundations of buildings. Each gives a different answer to the question of how long people expected to spend up here.

A path can mark a few minutes of difficult footing. A shelter marks the point at which someone expected to spend the night, wait out a storm or set down a load. Foundations represent repeated journeys. Someone had to bring tools, gather stone and organise labour in advance of the people who would use the building.

[scene:cajas/2] At [map:tresCruces@0.0023|Tres Cruces], the pass offers a wide view over the high country. Down among the folds of the land, wind and water narrow the choice of a stopping place considerably. For a traveller on foot, a dry platform on the sheltered side of a ridge could determine the length of an entire day’s journey.` },
        { t: "On the trail", s: `[scene:cajas/0] Aim for skies before midday and start beside the visitor centre at [map:toreadora@0.0887|Laguna Toreadora], the hub for most park walks. Follow [map:cajasRoute@0.1953|Route 1] into the twisted polylepis wood, or hike the moderate García Moreno trail along the old highland route. For a big push, the green trail climbs steeply straight above Toreadora to the 4,264-metre summit of [map:sanLuis@0.5751|Cerro San Luis] in about three demanding hours for a bird's-eye view over the glacial basin. Wear warm layers under a real waterproof shell, plus a hat and gloves. Afterward, warm up with fresh trout and a glass of agua de frescos.` }
      ]
    },
    "ingapirca": {
      type: "archaeology",
      title: "A settlement on the Andean road",
      mins: 4,
      sources: [
        ["Instituto Nacional de Patrimonio Cultural · Ingapirca", "https://www.patrimoniocultural.gob.ec/complejo-arqueologico-ingapirca/"],
        ["Instituto Nacional de Patrimonio Cultural · The Andean road system", "https://www.patrimoniocultural.gob.ec/sitios-arqueologicos-emblematicos/"],
        ["Instituto Nacional de Patrimonio Cultural · Water damage at Ingapirca", "https://paqu.patrimoniocultural.gob.ec/investigacion/diagnostico-estado-conservacion-ingapirca/"],
        ["The Spanish archaeological mission of 1974 and 1975", "https://produccioncientifica.ucm.es/documentos/5d1df63629995204f7664a2f"]
      ],
      chapters: [
        { topic: "History", t: "Cañari and Inca ground", s: `[scene:ingapirca] Stand just past the gate on this windswept ridge at 3,150 metres and look across the open hilltop. Two Andean cultures shaped the ruins ahead. Long before Inca armies marched north, the Cañari used this ridge as a lunar sanctuary and buried high-status dead inside the enclosure now called [map:pilaloma@0.5353|Pilaloma]. When Inca rulers took the province in the fifteenth century, they did not wipe out the earlier site. Instead they built their own ceremonial complex right beside the older graves and tied it directly into the royal highway between Cusco and Quito.` },
        { topic: "Architecture", t: "The ellipse on the ridge", s: `[scene:ingapirca/0] Walk up to the hill's crest and inspect the elliptical [map:temploSol@0.0684|Temple of the Sun]. Built over a natural bedrock outcrop, this curved green-andesite platform once supported a twin-chamber sanctuary, an unusual oval form in the mostly rectangular Inca world. Builders quarried green andesite blocks a kilometre north at Hato de la Virgen, shaped each face with a slight pillowed swell, and fitted them dry without mortar. Now glance back toward the surrounding storerooms and living quarters. Those walls rely on rough fieldstone mortared with mud, an unmistakable cue to which buildings held the highest rank.` },
        { t: "The work of keeping a road open", s: `[scene:ingapirca/2] Step away from the [map:temploSol@0.032|Temple of the Sun] and find the much quieter outlines of rectangular rooms. Ingapirca belonged to the network of the Qhapaq Ñan, the Andean road system. In 2014 UNESCO recognised sections of that system across six modern countries. A ceremonial building on a ridge was also part of a landscape through which people and supplies had to move.

To understand the amount of building a road requires, imagine a party arriving near dusk. Llamas need somewhere to stand and unload. Food has to be kept dry. Travellers need shelter, water and a place to prepare a meal. Someone has to account for the goods collected and issued. A road capable of supporting an administration requires rooms at intervals along its length.

Now compare the openings of two adjacent rooms. Do they communicate directly, or does each open separately to a common court? Separate doors onto a shared court would let a keeper unlock one store while leaving the others closed. To establish what was actually kept there, archaeologists also need the evidence left on the floors.` },
        { t: "Where the stones went", s: `[scene:ingapirca/2] What stands on the ridge today is only a fraction of what once rose here. Over the centuries after the Spanish conquest, local residents carted stone away for nearby farmhouses and churches until only low walls and neat floor plans survived. Before or after your walk, step into the four compact galleries of the entrance museum. Roughly 170 Cañari and Inca artefacts from the 2018 catalogue sit beside a detailed scale model of the full complex, so you can picture the rooflines and courtyards that once filled these bare stone outlines.` },
        { topic: "Conservation", t: "Rain inside the ellipse", s: `[scene:ingapirca/0] The most celebrated joints at [map:temploSol@0.1151|the Temple of the Sun] are the ones you can barely see. For the people responsible for conserving the monument, the more urgent question has sometimes been what happens to water falling on top of it.

In the nineteen seventies a Spanish archaeological mission carried out two seasons of excavation here. By 1989 another team was recommending a layer of clay to seal the platform of the ellipse, together with a drainage system to carry rain away.

Those two measures belong together. A waterproof layer changes the route the water takes. Unless there is somewhere for it to go, the problem merely moves to the edge of the seal. The close fit of the dressed stones on the outside tells us very little about the condition of the material behind them.` },
        { t: "From Pilaloma to the valley", s: `[scene:ingapirca/1] Start at [map:pilaloma@0.0069|Pilaloma] near the gate, where low Cañari walls flare slightly around a sunken burial courtyard. Climb past rectangular foundations and circular storage pits to the oval [map:temploSol@0.2854|Temple of the Sun]. Behind the temple, look into the valley at [map:caraInca@0.3865|Cara del Inca], a weathered cliff shaped like an upturned face. Come in the morning before afternoon cloud and drizzle arrive. At 3,150 metres the wind feels colder than Cuenca while equatorial ultraviolet burns fast, so pack warm layers, a waterproof jacket, and sun cream, and try cuy or mote with fresh cheese nearby.` }
      ]
    },
    "banos": {
      type: "town",
      title: "Building between a volcano and a gorge",
      mins: 5,
      sources: [
        ["Turismo Tungurahua · Construction of the basilica", "https://www.tungurahuaturismo.com/es-ec/tungurahua/banos-de-agua-santa/iglesias-templos/basilica-banos-af8015cb9"],
        ["Cámara de Turismo de Baños · The sanctuary", "https://www.banostravel.com/basilica"],
        ["Asociación de Municipalidades Ecuatorianas · The return to Baños", "https://repositorio.ame.gob.ec/banos-recuerda-18-anos-del-retorno-tras-evacuacion-proceso-eruptivo-del-tungurahua/"],
        ["Turismo Tungurahua · The collection of Fray Enrique Mideros", "https://tungurahuaturismo.com/es-ec/tungurahua/banos-de-agua-santa/museos/museo-fray-enrique-mideros-atiuspaf2"]
      ],
      chapters: [
        { t: "The narrow strip of level ground", s: `[scene:banos] Walk towards the [map:banosBridge@0.0334|San Francisco bridge] and look down into the Pastaza gorge. The street behind you gives very little warning of the depth of that cut. Turn back towards the town and lift your gaze to the slopes of [map:tungurahua@0.5721|Tungurahua]. The volcano reaches just over five thousand metres. The town occupies a shelf at roughly eighteen hundred.

On a plan, the regular blocks look as though they could extend in any direction. In section, there are very few choices. On one side a road must climb. On the other it must cross a gorge before it can go anywhere at all. Remember that bridge. In the recent history of Baños, control of a crossing could decide who was allowed to go home.` },
        { topic: "Architecture", t: "The architecture of a spring", s: `[scene:banos/4] At the [map:virgen@0.0069|Termas de la Virgen], look for the white fall of water against the cliff. Its local name, Cabellera de la Virgen, evokes the long hair of the Virgin. Cold water falls visibly down the face of the rock. Hot water arrives by a hidden route through the ground.

A bathing establishment has to turn these irregular flows into a sequence people can use. Stand where you can compare two pools. Notice the depth of the steps, the railings, the ledge where a person can sit partly immersed and the wet route back to a changing room. The dimensions of this building are easiest to read against a human body moving slowly through water.` },
        { t: "Forty years of building", s: `[scene:banos/2] In the centre of town the [map:banosBasilica@0.0578|Basilica of the Virgin of Holy Water] gives pilgrimage a permanent address. The parish priest Tomás Halflants began construction in 1904. The Dominican friar Sebastián Acosta saw the work through to completion in 1944. A child present at the laying of the first stone could have returned with grown children to see the finished church.

On the façade, follow the alternating tones of the stone around a pointed arch. A mason has to cut each wedge so that its two sides converge towards the centre of the curve. The change in colour makes those individual units unusually easy to count.

A second Dominican left an account of the town on the inside walls.` },
        { topic: "Painting", t: "Enrique Mideros paints a rescue", s: `[scene:banos/2] The friar Enrique Mideros came from Imbabura, in northern Ecuador. In the [map:banosBasilica@0.3215|basilica at Baños] he had to solve a problem of storytelling. How do you paint a disaster in such a way that the person who sees it understands that someone survived?

A painting of a miracle has to hold two moments together. The traveller is still in danger, perhaps above a river or on a precipitous road. The person who lived to tell the story already knows the outcome. The Virgin, appearing above the scene, gives the viewer a way to connect those moments.

In these pictures, the painter has to establish the height of a fall, the force of water or the width of a crossing. Reduce the landscape to a decorative background and the story loses its force. A small figure against a great expanse of rock can be more eloquent than a close view of a frightened face.

[scene:banos] Take that sense of scale back outside to the [map:banosBridge@0.1589|San Francisco bridge]. A person crossing on foot gives the eye a measure of the ravine. An engineer and a painter have good reason to be interested in precisely the same distance.` },
        { topic: "History", t: "The right to return", s: `[scene:banos] In October 1999, renewed activity at [map:tungurahua@0.1601|Tungurahua] led to the evacuation of Baños. Residents were separated from their shops, lodgings and homes for weeks. On the fifth of January 2000, thousands confronted the military cordon and forced their way back into town.

A line on a volcanic hazard map describes the possible movement of material. To a family running a guesthouse, a line across a bridge also meant the sudden loss of income and access to everything they owned. Both maps mattered in that confrontation.

[scene:banos/3] From [map:runtun@0.0134|Runtún], near the [map:casaArbol@0.109|Casa del Árbol], try to pick out the flat surface on which the town sits. From above, the street grid looks small enough to hold in one hand.` },
        { t: "Following the Pastaza", s: `[scene:banos/1] Downstream, the waterfall road follows the Pastaza towards the Amazon basin. At the [map:mantoNovia@0.346|Manto de la Novia], watch a side stream drop into the main gorge. The tributary is still high above the level to which the larger river has cut its bed.

[scene:banos/0] At [map:rioVerde@0.003|Río Verde], the approach to the [map:pailon@0.0808|Pailón del Diablo] turns the problem of building in this valley into something you can feel underfoot. Steps, retaining walls and viewing platforms find small footholds in a very steep bank. Look back at the path from the farthest viewpoint. You can see the same negotiation between rock, water and access that shaped Baños itself.` }
      ]
    },
    "mindo": {
      type: "nature",
      title: "A forest crossing becomes a place to stay",
      mins: 5,
      sources: [
        ["GAD de Mindo · Parish history", "https://mindo.gob.ec/pichincha/historia-de-la-parroquia/"],
        ["GAD de Mindo · Local development plan", "https://mindo.gob.ec/pichincha/wp-content/uploads/2021/10/PDYOT-2021.pdf#page=55"],
        ["Museo de la Moneda · Routes of exchange", "https://museodelamoneda.bce.fin.ec/images/documentos/Taller_RutasIntercambio.pdf#page=2"],
        ["Asociación de Municipalidades Ecuatorianas · Mindo’s annual bird count", "https://repositorio.ame.gob.ec/municipio-san-miguel-los-bancos-apoya-al-conteo-navideno-las-aves-mindo/"],
        ["Aves y Conservación · Christmas bird counts", "https://avesconservacion.org/conteos-navidenos-de-aves/"]
      ],
      chapters: [
        { t: "Why the cloud gathers here", s: `[scene:mindo] Think back over the two-hour drive down from Quito and how fast the landscape changed. On this western slope of the Andes, the road drops roughly 1,600 metres out of cold highland grass straight into banana groves and dense cloud forest. Warm, damp air rolls inland from the Pacific, cools against these steep hills, and settles into near-constant cloud. Because several distinct altitude zones stack so tightly into a single valley, the forested slopes around [map:mindoTown@0.8329|Mindo] fall inside the UNESCO Chocó Andino Biosphere Reserve.` },
        { topic: "History", t: "Before the road from Quito", s: `[scene:mindo] The history kept by the parish of [map:mindoTown@0.0696|Mindo] begins with Yumbo farmers and traders linking the Pacific lowlands with the Andean highlands. Imagine carrying a load over this country without a surfaced road. The shortest route on a map can mean crossing the same drainage channel several times. A longer path along a ridge may get you there sooner.

In the forests northwest of Quito, stretches of old paths known as culuncos run deep below the surrounding ground. Repeated passage and the movement of water helped cut these narrow channels into the soil. In a deep section, the banks can rise above the head of a traveller. The canopy closes overhead. A path can become an enclosed space without anyone putting up a wall.

Mindo became a civil parish in 1861. That milestone tells us when the state gave the settlement a particular administrative form. The history of people carrying goods across the western slopes reaches much farther back.` },
        { t: "The forest at eye level", s: `[scene:mindo@1] Look closely at the nearest tree trunk and branches. Almost no bare bark shows through the thick mats of moss, ferns, bromeliads, and orchids fed by warm, humid rain. January and February sit right in the middle of the wet season, and an active El Niño brings even heavier downpours to these western slopes. That richness supports more than 500 recorded bird species, from toucans and tanagers to trogons. At local feeder gardens, dozens of hummingbirds hover within arm's length, while [map:mariposas@0.7869|Mariposas de Mindo] shelters more than a thousand cloud-forest butterflies inside its covered breeding and flight house.` },
        { t: "From timber to bird gardens", s: `[scene:mindo/3] For most of the twentieth century, [map:mindoTown@0.0391|Mindo] got by on timber and cattle pasture. That direction shifted in the late 1980s and 1990s after authorities declared the 19,200-hectare Mindo-[map:nambillo@0.298|Nambillo Protected Forest] in 1988. Local families and conservationists began caring for the standing forest, and birdwatchers soon followed with binoculars. Even today the village keeps a low-key scale. Just a handful of streets hold timber-and-concrete hostels, bird gardens, and small bean-to-bar chocolate workshops under corrugated metal roofs built for heavy rain, where makers turn Ecuadorian fine-aroma Nacional cacao pods into finished chocolate.` },
        { topic: "Birds", t: "A town counts its birds", s: `[scene:mindo] The Christmas bird count around [map:mindoTown@0.1021|Mindo] began in 1994. For one day each year a piece of information that usually belongs to an individual guide becomes part of a public record. Which birds were present, and where did people find them?

A list of species is also a record of where observers could get to. A new footbridge can bring a patch of forest within reach. A closed gate can take another patch out of the survey. An experienced listener may pick up a call that a newcomer misses completely.

That gives the town’s network of paths a second history. The same routes that brought visitors to lodges and waterfalls helped local observers return to particular stretches of forest year after year. The value of a familiar path grows with every count.` },
        { topic: "Architecture", t: "A room for watching birds", s: `[scene:mindo/1] Consider a small lodge at the edge of [map:nambillo@0.0897|the protected forest]. Its most valuable room might be a covered platform with no outside wall. Try drawing the view from a seated position. A balustrade at exactly the wrong height cuts across the branch where a hummingbird settles. A post that looks slender on plan can obscure an entire feeder at close range.

Now listen under a metal roof during a shower. A material that sheds water extremely well can make a bird call almost impossible to hear. The height of the roof, the lining beneath it and the distance between the drip line and the observer all change what can be seen and heard here.` },
        { t: "Across the Río Nambillo", s: `[scene:mindo/0] Get out early while mornings stay clearest. Join a local bird guide at dawn during the cloud forest's liveliest two hours, when you actually spot the toucans, tanagers, and trogons you would otherwise only hear. Later, ride the [map:tarabita@0.386|tarabita], an open metal cable basket that swings roughly 500 metres across the forested [map:rioNambillo@0.5545|Río Nambillo] gorge to the trailhead for seven waterfalls. Wear rubber boots or old trainers you do not mind ruining, pack a proper rain jacket and insect repellent, and finish the day in town over fresh trout and local chocolate.` }
      ]
    },
    "chimborazo": {
      type: "nature",
      title: "Measuring a mountain in plants and ice",
      mins: 3,
      sources: [
        ["The expedition of 23 June 1802", "https://www.rah.es/wp-content/uploads/2016/10/La-coleccion-cartografica-de-Alexander-von-Humboldt-conservada-en-la-Real-Academia-de-la-Historia.pdf#page=33"],
        ["Museo Nacional de Ciencias Naturales · Humboldt’s mountain section", "https://www.mncn.csic.es/sites/default/files/2020-09/04_humboldt.pdf#page=4"]
      ],
      chapters: [
        { topic: "Geology", t: "The summit and the centre of the Earth", s: `[scene:chimborazo/3] Stop out on the dry, sandy plain and take in the glaciated bulk of [map:chimborazoPeak@0.1205|Chimborazo]. This dormant volcano last erupted around the year 550. It rises to 6,263 metres, and its summit is the point on Earth's surface furthest from the centre of the planet. For centuries Europeans believed it was the highest mountain on Earth. Even during the better climbing months of December and January, heavy cloud can wrap the upper slopes for days at a time and keep the peak hidden from sight.` },
        { t: "Vicuñas on the high plain", s: `[scene:chimborazo/2] Surrounding the volcano lies the nearly sixty thousand hectare [map:chimborazoPeak@0.0912|Chimborazo] wildlife reserve, a broad expanse of high, windswept páramo. Scan the dry flats as you cross the plain and you will likely see wild vicuñas grazing freely, back in Ecuador thanks to a 1988 programme, alongside community herds of llamas and alpacas. In June 1802 Alexander von Humboldt, Aimé Bonpland, and Carlos Montúfar climbed these slopes without proper alpine gear to roughly 5,875 metres. Humboldt recorded every band of plant life they passed, and the cross-section he drew from those notes helped found modern plant ecology and biogeography.` },
        { topic: "Botany", t: "Humboldt’s drawing of the Andes", s: `[scene:chimborazo/3] On the twenty third of June, 1802, Alexander von Humboldt, Aimé Bonpland and Carlos Montúfar attempted to climb [map:chimborazoPeak@0.3833|Chimborazo]. They turned back below the summit. One of the most influential results of their travels was a drawing that allowed readers in Europe to travel up the mountain with a finger.

[scene:humboldt] Humboldt cut an imaginary section through the Andes. Inside the outline of the mountain he placed the names of plants at the elevations where they grew. A reader could move vertically from one climate to another, or horizontally to find which species shared a band of altitude.

The drawing compresses observations from different places into one ideal mountain. That decision made a whole region legible on a sheet of paper. It also left out the difference a traveller feels on crossing from a damp slope into the shelter of a dry one at exactly the same height. A section is always an argument about which differences matter.` },
        { topic: "History", t: "Climbers and ice cutters", s: `[scene:chimborazo] On 4 January 1880, English climber Edward Whymper reached the summit with Italian guides Jean-Antoine and Louis Carrel, then returned later that year on another face to quiet the sceptics. Both mountain refuges still bear their names. For generations, local ice cutters called hieleros also worked these heights. They hacked glacier blocks, wrapped them in straw, and hauled them down to Riobamba and Guaranda markets. Baltazar Ushca kept that trade alive until he retired in 2019, and died in October 2024. Lower down, indigenous farming villages like [map:palacioReal@0.886|Palacio Real] and [map:moya@0.9141|La Moya] still herd camelids.` },
        { t: "On the trail", s: `[scene:chimborazo/0] An eight-kilometre gravel track climbs from the El Arenal gate to the [map:carrel@0.0917|Hermanos Carrel] refuge at 4,850 metres, the highest point most visitors reach. From there, a slow one-kilometre walk up loose volcanic scree leads to the [map:whymper@0.374|Whymper Hut] at 5,000 metres. Daytime air at the refuges hovers near freezing and drops well below zero overnight, so bring full winter layers, warm gloves, ultraviolet sunglasses, and high-factor sun cream. Back on the lower slopes, visit [map:palacioReal@0.7745|Palacio Real] or [map:moya@0.8057|La Moya] to meet herders and watch camelids being sheared, or head to Riobamba for hornado and rompenucas.` }
      ]
    },
    "galapagos": {
      type: "coast",
      title: "The islands and the town behind the research station",
      mins: 5,
      sources: [
        ["Charles Darwin Foundation · Puerto Ayora in 1962 and 1963", "https://www.darwinfoundation.org/en/news/blog/studying-darwin-s-finches-in-1962-63/"],
        ["Charles Darwin Foundation · History and plan of the campus", "https://www.darwinfoundation.org/en/about/our-campus/"],
        ["Galápagos Conservation Trust · Floreana and Post Office Bay", "https://galapagosconservation.org.uk/es/about-galapagos/islands/floreana/"]
      ],
      chapters: [
        { t: "Young islands in the west", s: `[scene:galapagos/1] Look out across the Pacific and picture these islands from below the waterline. The Galápagos are the tops of ocean volcanoes that rise from the deep seabed nearly a thousand kilometres off the South American coast. Age runs clearly from west to east. Out west, [map:isabela@0.4166|Isabela and Fernandina] remain young and volcanically active, while older eastern islands have eroded into lower, drier flats. Off San Cristóbal, [map:kicker@0.6636|Kicker Rock], also known as León Dormido, juts about 148 metres straight out of the sea, the split remains of a volcanic tuff cone formed when magma hit cold ocean water.` },
        { topic: "Wildlife", t: "Currents and isolation", s: `[scene:galapagos] Because these volcanoes rose far from any mainland, every native plant and animal arrived by wing, wind, or sea drift and evolved along its own path on each island. Wildlife here never learned to fear humans. Charles Darwin noticed those island patterns when he visited in 1835, and his observations helped lead him to the theory of natural selection. Offshore, three ocean currents meet and blend cold, nutrient-rich deep water with warm tropical flows. Whenever El Niño heats the sea, fish move away and marine iguanas, penguins, and sea lions quickly run short of food.` },
        { t: "The beginnings of conservation", s: `[scene:galapagos/2] Human traffic once took a heavy toll on these shores. During the nineteenth century, whalers and passing crews carried off thousands of giant tortoises for ship food, while introduced goats, pigs, and rats wrecked native habitats. Ecuador responded in 1959 by turning the archipelago into a national park and putting 97 per cent of the land under strict protection. Today only four islands hold permanent towns. On [map:ayora@0.6376|Puerto Ayora]'s eastern waterfront, the [map:darwinStation@0.6992|Charles Darwin Research Station] opened in 1964 and pairs a working conservation campus with the national park's adjoining Fausto Llerena Giant Tortoise Breeding Centre.` },
        { topic: "History", t: "A post office without a building", s: `[scene:galapagos] On Floreana, whaling crews put a wooden barrel on shore to hold letters. An outward bound sailor could leave a message for home. A visitor heading in the other direction could open the barrel, sort through the addresses and take a letter bound for a port on the way.

The system depended on a piece of geographical knowledge. Crews from different ships had to agree on a place where a boat could land and where the next person would find the barrel. The name Post Office Bay preserves those instructions.

In a town, a post office usually arrives after a street has acquired houses, names and numbers. Here the order was reversed. A bay used by strangers passing through the archipelago had a postal address before it had anything resembling a town.` },
        { topic: "Architecture", t: "A house beneath the town square", s: `[scene:galapagos/2] A researcher who came to study finches in 1962 left a wonderful description of arriving in [map:ayora@0.2743|Puerto Ayora]. A local fisherman and landowner, Miguel Castro, helped bring the equipment ashore and rented the researchers a two storey house. The site of that house later became Parque San Francisco, the central square.

Imagine the change in the plan of the town. A piece of ground once occupied by a private house became a public meeting place beside the landing. The researcher's account also records how heavily field science depended on Castro's knowledge as a skipper and guide. The expedition began in rented rooms and a local boat.

[scene:galapagos] Follow [map:darwinAve@0.0161|Avenida Charles Darwin] east towards the [map:darwinStation@0.1258|research station]. Shops and guesthouses address the street, each with its own narrow entrance. As you reach the campus, the spaces between buildings become part of the institution. A path links places to work, collections, outdoor enclosures and areas open to visitors.

The station opened formally in 1964. The walk you have just traced connects two histories often told separately. One is the development of a town around a harbour. The other is the making of an international centre for research. For those first visiting scientists, the distance between the two was the walk from their rented house to work.` },
        { t: "From Santa Cruz to Tortuga Bay", s: `[scene:galapagos/3] Travel here follows marked trails and boat timetables, often alongside accredited naturalist guides. January and February bring the hot, wet season, with fierce equatorial sun, warm sea water, and sudden tropical downpours. An active El Niño pushes rain and sea temperatures higher, disrupts the marine food chain, and causes occasional boat or flight cancellations. On [map:santaCruz@0.5824|Santa Cruz], walk out to [map:tortuga@0.6186|Tortuga Bay], then head twenty minutes uphill from [map:ayora@0.6817|Puerto Ayora]'s dry cactus coast into cool, misty pasture where wild giant tortoises graze and wallow in mud pools. Back in town, order encebollado or fresh tuna and wahoo.` }
      ]
    }
  },
  sights: {
    "bogota/0": {
      type: "architecture",
      title: "How the towers turn",
      mins: 3,
      sources: [["Urbano Ripoll · Drawings, engineering and construction", "https://www.archdaily.com/1124214/may-1968-the-torres-del-parque-rise-in-bogota-a-conversation-about-the-inner-workings-of-rogelio-salmonas-project"], ["Torres del Parque · Heritage designation", "https://torresdelparque.com.co/historia-del-conjunto/"], ["Rogelio Salmona · Residencias El Parque", "https://www.fundacionrogeliosalmona.org/proyectos/residencias-el-parque"], ["Fundación Rogelio Salmona · Parque de la Independencia", "https://www.fundacionrogeliosalmona.org/proyectos/parque-de-la-independencia"]],
      chapters: [
        { t: "A circle and a spiral", s: `[scene:torres] [draw:arena] Start beside the Santamaría bullring. Pick out the curve of its outer wall, then follow the edge of a terrace on the nearest tower. For a moment, the two buildings seem to be drawing the same circle.

[scene:terraces] Now follow the terraces up. Each time the building steps back, the end of the terrace shifts sideways. The arena closes on itself. The tower keeps turning as it rises.

It's tempting to see those three silhouettes as an inevitable response to the bowl of the arena and the slope behind it. A drawing in Rogelio Salmona's archive makes that reading much harder to sustain.` },
        { t: "The unbuilt pair", s: `[scene:septima] In 1966, Salmona presented the state mortgage bank with a scheme for two buildings over three basement levels. Look at the gap between the towers today and imagine how differently two larger masses might have framed the hillside.

The bank wanted housing for middle income families. Salmona had been studying this wedge of land since 1963. Construction finally began in May 1968. In the scheme that got built, nearly three hundred flats occupy three towers, and the parking takes up two underground levels.

Urbano Ripoll, who coordinated the drawings and construction, recalled a problem that none of the photographs convey. The ground itself showed signs of moving west, down the slope.` },
        { t: "Behind the brick", s: `[scene:towers] Come close enough to see the mortar joints. A brick is small enough to turn a wall through a very gentle curve. But take a moment to imagine cutting a horizontal section through the building. What actually carries the floors?

Behind that brick facing, the structural engineer Doménico Parma arranged reinforced concrete shear walls in a series of offset fans. Ripoll gives their typical dimensions as six and a half metres long and just twenty-five centimetres thick. At basement level, that thickness doubles.

Spread two fingers apart like the spokes of a wheel. The gap between them widens towards the rim. That was the problem Parma faced in laying out the floor slabs. His solution was to taper the prefabricated blocks that formed the voids between the concrete ribs. A small variation in a repeated component made the radial plan buildable.` },
        { t: "A street in private ownership", s: `[scene:parqueStairs] Take the stairs towards Independence Park. At the next landing, turn back. From here you can see the stepped profile of the apartments repeated at your feet, in the sequence of stairs, planted platforms and ramps.

[scene:parqueLanding] A steep street used to run along this edge of the park. Salmona remade it as a pedestrian garden. He also worked on the landscape of the park itself, so the two sides of the boundary were part of the same architectural problem.

The distinction that mattered to Salmona was between ownership and use. In his own account of the project, he insists that someone with no business in any of the flats should still be able to cross the grounds. If you came here just to get to the park, you're using the housing complex exactly as he intended.` },
      ]
    },
    "bogota/1": {"type":"architecture","mins":2,"chapters":[{"t":"Stand outside","s":"Pause along Calle 11 one block from Plaza de Bolívar and see how this cultural centre gives open ground straight back to the pavement. There is no grand ceremonial door and no single front or back. Instead, circular brick courtyards cut cleanly into the tight colonial grid of La Candelaria and connect through gentle ramps, so you simply drift off the street into a quiet public square without needing a ticket."},{"t":"Who built it & why","s":"This corner plot has seen three centuries of buildings come and go. In 1770 it held the colonial Cloister and Church of La Enseñanza, New Granada's first girls' school and later the first National School of Fine Arts. Both came down around 1920 for the Palace of Justice, which burned on 9 April 1948 during the Bogotazo riots and left an open car park for decades. In 2003 Mexico's state publisher, Fondo de Cultura Económica, bought it and commissioned Rogelio Salmona and María Elvira Madriñán in 2004."},{"t":"Structure, materials & light","s":"Assisted by Fernando Amado Zárate and built by De Valdenebro from 2005 to 2008, the five-level centre fits roughly 9,500 square metres onto a 3,239-square-metre plot. Salmona died in October 2007 before the opening on 30 January 2008, attended by Mexican and Colombian ministers and Mexican architect Teodoro González de León. Gabriel García Márquez stayed away too, though a written message from him was read aloud. It won Colombia's Excellence in Concrete prize later that year and became national heritage in 2017."},{"t":"Details to notice","s":"Stand in the main circular courtyard and turn slowly as the brick ramps coil upward and cut the sky into a ring. Next, seek out the smaller second courtyard, where a thin sheet of water rests over green stone, and browse the round Librería México bookshop with roughly 130,000 titles across more than 1,200 square metres. Finish on the roof terrace, where Salmona lines up the cathedral dome and twin towers with Monserrate and Guadalupe."}]},
    "bogota/2": {"type":"architecture","mins":2,"chapters":[{"t":"Stand outside","s":"Take your time on the walk in from the west-side park, because the approach is half the design. You head gently downhill behind grassy earth banks until Bogotá's traffic noise drops away before you even reach the door. Narrow water channels run beside the footpaths to draw you forward, and the whole library sits so low in the 14-hectare park that it feels grown out of the ground rather than dropped onto it."},{"t":"Who built it & why","s":"Before a single brick went down, this site was a rubble tip piled with broken stone and spoil from major city works, among them the digging of Simón Bolívar Park. Under Mayor Enrique Peñalosa, Bogotá launched four flagship public libraries, and Rogelio Salmona took this commission with María Elvira Madriñán. Opened on 21 December 2001, it was first called the Simón Bolívar Park library and later renamed for former president Virgilio Barco, who donated the land and died before building began."},{"t":"Structure, materials & light","s":"Conconcreto and Cuzesar built the 13,000-square-metre complex between 1999 and 2001 in reinforced concrete and custom bricks made to Salmona's specification. Inside, the plan centres on a wide curved reading room where daylight drops straight down from above. Around 4,000 readers and visitors pass through on an average day, more than a million in a year. National heritage protection arrived in 2007, and in 2022 Colombia placed this library and its park among seven Salmona sites on its World Heritage tentative list."},{"t":"Details to notice","s":"Follow one narrow water channel beside a path as it slips from bright sun into cool brick shade, then step inside the main reading room and look straight up at the daylight overhead. Afterwards, take the shallow outdoor ramps from the gardens onto the tiled roof. Notice how the brick parapets and openings keep framing Monserrate and Guadalupe on the eastern ridge, and find the open-air amphitheatre whose curved stone tiers echo ancient Greek theatres."}]},
    "bogota/3": {"type":"architecture","mins":2,"chapters":[{"t":"Stand outside","s":"Pause on the pavement along Carrera 6, a few streets south of Plaza de Bolívar, and study the two halves of this square brick complex side by side. Look from the street for the gap between the two blocks. It separates the public rooms from the vaults. Check directly with the Archive before planning an interior visit. Even from the kerb you can see the split between the fortress-like vault block for documents and the lighter block built for people."},{"t":"Who built it & why","s":"From 1941 onward, Colombia's national archives were squeezed onto the top floor of the National Library. Rogelio Salmona began designing a proper home for them in 1988, and a December 1989 law established the General Archive of the Nation as an independent institution. Construction finished in 1992 and won a prize at the 1994 Colombian Architecture Biennial. More than sixty million documents live inside, from Spanish colonial records to maps over 350 years old, and an October 2007 court ruling listed the building as national heritage."},{"t":"Structure, materials & light","s":"An archive demands darkness, dry air, and tight control, yet a national institution should still feel open to the public. Salmona resolved that clash across 22,500 square metres by giving each job its own block joined by a shared concourse. The sealed southern block guards the document vaults, while the open northern block holds reading rooms, offices, an auditorium, and a wide circular courtyard. Double brick walls pierced with small vents circulate air naturally, so the vaults stay dry with very little machinery."},{"t":"Details to notice","s":"Look through the entrance on Carrera 6 towards the round courtyard. Thin perforated brick screens shade it from harsh high-altitude midday sun and turn glare into soft bands of light while letting air move through the outer walls. If you catch a clear view of the courtyard floor, spot the circular pattern laid in brick of two colours. Then step back down Carrera 6 to watch the eastern hills rise above the roofline, the line Salmona aligned the whole complex with."}]},
    "bogota/4": {"type":"architecture","mins":2,"chapters":[{"t":"Stand outside","s":"Step off the main paths of the National University campus and let the irregular entrance courtyard pull you gently inside. Unlike a museum, this red-brick complex for the Faculty of Human Sciences stays lively with postgraduate students, corridor debates, and small exhibitions around its shallow pools. Notice right away how the plan turns deliberately away from the alignment of neighbouring campus buildings, so you leave the ordinary grid behind within a few steps."},{"t":"Who built it & why","s":"The National University campus dates back to 1936, and Rogelio Salmona studied architecture here as a young man. In the early 1990s the university called him back for this postgraduate building of classrooms, offices, a library, and lecture halls. Designed from 1995, Obreval Ltda built roughly 9,142 to 11,000 square metres with parking between February 1997 and 2000, and the faculty opened it in December 2000. Protected as National Cultural Heritage under Resolution 1773 of 2007, it now carries Salmona's name."},{"t":"Structure, materials & light","s":"Salmona worked on this complex alongside the Virgilio Barco Library and used the same palette of red brick, pierced ochre clay screens, walkable roofs, and pathside water channels. He laid out three linked courtyards that shift the mood one step at a time and never send you into a dead end. First comes the irregular arrival court, then a rectangular galleried court with the quiet calm of a cloister, and finally a circular central court ringed with water outside the library."},{"t":"Details to notice","s":"In the entrance court, follow the two thin water channels across the door thresholds. One tracks the diagonal path while the other curves around the rounded hall. Ahead, the circular library court gives you no straight shortcut across and guides your steps around the water where passing clouds mirror the brickwork. Spot the warm ochre fired-clay pieces set into the screens, a tone Salmona first tried at the General Archive, then climb onto the roof to find amphitheatre steps facing the Andes."}]},
    "bogota/5": {"type":"museum","mins":2,"chapters":[{"t":"The house & the mission","s":"Pause on Parque Santander before you cross the street to the Gold Museum. When architect Germán Samper, of Esguerra Sáenz Urdaneta Suárez, began designing this home for Colombia's central bank in 1961, he had to lock away priceless gold while keeping the street frontage open. He raised a windowless white stone cube over a glazed ground floor so the heavy box seems to hover. Stand under the entrance overhang and notice how its clean edge runs flush with the building next door."},{"t":"History of the collection","s":"Banco de la República began rescuing pre-Hispanic artefacts in 1934 and formally founded this collection in 1939 with a Quimbaya gold lime flask called a poporo. Early pieces lived quietly in a bank boardroom before moving in 1959 to the basement of the bank's new headquarters, which filled almost at once. This dedicated museum opened on 24 April 1968 and reopened in October 2008 after an expansion and full gallery reorganisation. Today roughly 6,000 pieces are on display out of around 55,000."},{"t":"Reading the objects","s":"Track down the miniature cast-gold Muisca raft on the upper floor. A farmer named Cruz María Dimaté found it in a cave near Pasca in 1969, and the bank bought it straight away. Lean in close and count the ten smaller attendants gathered round a tall chief, a scene from the investiture ritual behind the El Dorado legend. As you walk the hushed galleries, compare tiny lost-wax castings with broad hammered chest plates from separate regions."},{"t":"Pacing your visit","s":"Just a short walk from La Candelaria, this museum gives you the best introduction to pre-Hispanic Colombia. Start on the top floors while the galleries are still quiet, then work your way down to the Muisca raft and the darkened offering room. Plain walls stay out of the way so tiny hammered ornaments hold all your attention. Rotating maintenance has closed individual rooms since October, so check the museum website the day before you go."}]},
    "bogota/6": {"type":"plaza","mins":2,"chapters":[{"t":"Reading the space","s":"Walk to the middle of Plaza de Bolívar beside Pietro Tenerani's 1846 bronze Simón Bolívar, Bogotá's first public monument, and turn slowly all the way round. Feel the stone paving tilt gently downward from the cathedral towards city hall across about 13,900 square metres. By the 1950s fountains, flowerbeds, and parked cars had cluttered the square, until Fernando Martínez Sanabria and Guillermo Avendaño won a 1959 competition and cleared it in 1960. That deliberate emptiness ties four mismatched facades together and makes room for marches and protest."},{"t":"History underfoot","s":"Work on this square began in April 1539, months after Bogotá was founded, and it became a national monument in 1995. Colonial centuries brought markets, bullfights, and executions, and Spanish troops shot statesman Camilo Torres here in 1816. The northern edge holds the grimmest history. The first Palace of Justice burned in the April 1948 riots, and its replacement fell in November 1985 after M-19 guerrillas seized it and the army stormed the building. Supreme Court president Alfonso Reyes Echandía was among the dead."},{"t":"Facades & edges","s":"Four centuries of Colombian public building face straight back at you. To the east stand the small Capilla del Sagrario from the late 1600s and the much larger, plain stone cathedral drawn by Spanish friar Domingo de Petrés and built between 1807 and 1823. To the south rises the neoclassical Capitol, designed by Danish architect Thomas Reed after Congress authorised it in March 1846. President Tomás Cipriano de Mosquera laid the cornerstone on 20 July 1847, and political turmoil stretched construction to 1926."},{"t":"Light & street life","s":"Turn west to City Hall, where ground broke on 20 July 1902, French architect Gastón Lelarge built the Edificio Liévano sections by 1905, and the complete complex opened on 20 July 1910. Then face north at the third Palace of Justice, finished in the late 1990s. Before you leave, walk to the south edge and peer between the tall columns of the Capitol portico, built as a see-through screen so you catch the bright inner courtyard behind them."}]},
    "bogota/7": {"type":"landmark","mins":2,"chapters":[{"t":"Scale & first view","s":"Step onto the upper terrace at 3,152 metres above sea level and let the entire Bogotá basin open out beneath you. Pick out the city below in three clear strips. Nearest the slope sit the low clay roofs of La Candelaria, then the mid-century office blocks, and beyond them the flat savannah. Glance south along the mountains to the next ridge, crowned by the smaller white church of Guadalupe."},{"t":"How the landscape formed","s":"This high eastern ridge works as Bogotá's natural compass. Wherever you wander across the capital, the hills always mark east and give a vast city one landmark everyone shares. Look down the steep forested mountainside and trace the straight cut of the 1929 funicular beside the 1955 cable car. The ground itself has never been quiet either. Severe earthquakes shook the sanctuary in the 1740s and again in 1917, when heavy damage forced a full rebuild of the summit church."},{"t":"People and the landscape","s":"The Muisca knew this peak long before any cross stood here, and from Plaza de Bolívar in June the sun rises straight behind its crest. In 1640 Pedro Solís and companions won permission for a summit chapel, finished in 1657 and named after the Virgin of Montserrat near Barcelona, where Solís had an uncle who had been abbot. In 1656 priest Bernardino de Rojas commissioned sculptor Pedro de Lugo Albarracín to carve a wooden Fallen Christ finished with lead and silver."},{"t":"The church carried up the mountain","s":"Arturo Jaramillo Concha designed the current church built around 1920 to 1925, and local lore claims every pilgrim carried at least one brick up the trail. Around 1949 its pointed style gave way to plainer white walls nodding to colonial churches. Find the 1650s Fallen Christ above the high altar. Both the funicular and cable car share one lower station, though pilgrims still climb on foot."}]},
    "bogota/8": {"type":"museum","mins":2,"chapters":[{"t":"The house & the mission","s":"Step off Calle 11 into the planted courtyard and take a slow breath. Short rooms, quiet benches, and free entry make this Banco de la República museum an easy first stop at altitude. Fernando Botero made free admission a strict condition of his gift so ordinary visitors could stand inches from major paintings without a ticket. Look closely at the colonial-style walls and columns around the garden, because almost everything you see here was built fresh in the 1950s."},{"t":"History of the collection","s":"Archbishop Antonio Claudio Álvarez de Quiñónez bought a half-built plot here in 1724 and finished the Palacio Arzobispal in 1733. Archbishop Antonio Caballero y Góngora improved it from 1788 to 1790, and Archbishop Vicente Arbeláez renovated it in the nineteenth century to plans by Bartolomé Monroy. Fire damaged part of the house during an 1862 revolt, state officials seized its curia archives in 1886, and crowds torched and wrecked it on 9 April 1948 during the Bogotazo riots after Jorge Eliécer Gaitán was murdered."},{"t":"Reading the objects","s":"The central bank rebuilt the ruins in two stages from photographs by 1955, when the Archbishopric moved to Carrera 7 with Calle 10. It held the Supreme Court until 1978, the Luis López de Mesa newspaper library from 1979, and the court briefly again in 1986. After Medellín hesitated over Botero's 1990s offer, Bogotá accepted. In 2000 he donated 208 works, 123 of his own and 85 international pieces, chose this house over the mint, and arranged every room for the 1 November opening."},{"t":"Pacing your visit","s":"Step straight from a room of Botero's own paintings into a gallery of the international artists he collected and notice the same eye behind both. Walk the upper gallery to look down onto the central garden, where Botero's coffin lay in 2023 for public farewells. When you finish, follow indoor passages into the old mint and the contemporary art wing at the back, where open courtyards join plain white modern galleries onto this courtyard house."}]},
    "bogota/9": {
      type: "walk",
      title: "The river under Avenida Jiménez",
      mins: 3,
      sources: [["María Atuesta Ortiz · La ciudad que pasó por el río", "https://www.redalyc.org/pdf/357/35720830009.pdf"], ["Universidad de los Andes · The Vicachá and its bridges", "https://cerosetenta.uniandes.edu.co/historia-rio-vicacha-nuestra-relacion-agua-san-francisco-canalizacion/"], ["Fundación Rogelio Salmona · Eje Ambiental", "https://www.fundacionrogeliosalmona.org/proyectos/recuperaci%C3%B3n-del-eje-ambiental-av.-jim%C3%A9nez"]],
      chapters: [
        { t: "A bridge beneath the crossing", s: `[scene:crossing] At the corner of Carrera Séptima and Avenida Jiménez, imagine taking away the pavement. A photograph from the early twentieth century shows a pointed arch here. You're standing at the site of a bridge.

Look along the avenue. On either side, the streets meet at right angles. The avenue itself keeps changing direction. Its bends give you the course of the San Francisco River, known to the Muisca as the Vicachá.

For centuries, that river marked the northern edge of the colonial city. As Bogotá grew across it, a series of bridges joined the two banks. Each crossing concentrated foot traffic at a particular point. Think how different that is from a street, where you can cross almost anywhere.` },
        { t: "Who paid to bury a river?", s: `[scene:avenida] By the early twentieth century, the river carried sewage through the centre. Enclosing it was a public health project. But if sanitation alone had determined the sequence of construction, where would you have started?

The historian María Atuesta Ortiz went back to the municipal records. She found that work began in the middle, between Carreras Four and Twelve. The stretch farther uphill, towards the source, came later.

One explanation lies in a way of paying for public works known as valorización. Owners who stood to gain from a rise in land value contributed towards the cost. A plot backing onto a polluted river might suddenly have a frontage on a major commercial avenue. That prospect made some stretches much easier to finance than others.` },
        { t: "The avenue and the railway", s: `[scene:crossing] Follow the avenue west on a map, towards San Victorino. Beyond the square, Avenida Colón led to the railway station at La Sabana. In the other direction, Carrera Séptima served the neighbourhoods expanding to the north.

A road along the riverbed would connect those two approaches to the city. That helps explain the urgency of building the central section. It also gives us a different chronology for modern Bogotá. The city was already cutting a major traffic artery through its colonial fabric well before the riots of April 1948.

One form of work vanished almost entirely from view. Women who earned a living washing clothes on the banks lost their workplace. Their loss barely figures in a calculation based on the rising value of adjoining land.` },
        { t: "A river drawn in section", s: `[scene:eje] Now walk uphill along the brick paving and find the line of shallow basins. In the nineteen nineties, Rogelio Salmona and Louis Kopec began redesigning the avenue as a pedestrian route towards Monserrate. They left the river underground.

Look at the difference between the pavement and the water. Your feet follow a continuous slope. Each pool needs a level surface. So the architects broke the water into a staircase.

From above, the avenue gives you the old river in plan. Standing here, the edges of those pools let you read the fall of the ground in section. Two entirely different drawings of the same valley, at the scale of a street.` },
      ]
    },
    "zipaquira/0": {"type":"sacred","mins":2,"chapters":[{"t":"Approach & facade","s":"Give your eyes a moment to settle as you emerge at the end of the route, 180 metres below ground. No exterior wall or carved doorway greets you here. Instead, three vast underground halls stand side by side, joined by narrow rock passages and a carved fissure. Every line pulls your gaze towards the eastern end, where a huge cross glows against rough charcoal-grey walls streaked with pale veins of salt."},{"t":"Faith, power & builders","s":"Central bank director Luis Ángel Arango commissioned the first underground church here, designed by José María González Concha and opened on 15 August 1954. Shifting rock and water seepage closed it in September 1992. Bogotá architect Roswell Garavito Pearl won a 1990 competition of 44 entries run by the Colombian Society of Architects. Between 1991 and 1995 about 127 miners and sculptors under engineer Jorge Enrique Castelblanco excavated roughly 250,000 tonnes of salt 60 metres below the old church, and President Ernesto Samper opened it on 16 December 1995."},{"t":"Inside the space","s":"Garavito never tried to disguise the mine behind conventional stonework. He worked by miners' logic, cut rock away, and left only what had to hold the mountain up. Three parallel naves represent birth, life, and death with resurrection, held by four massive round pillars for the four Evangelists. Voted Colombia's top wonder in 2007, it draws more than 600,000 visitors a year. Mass is still celebrated here, though the actual diocesan cathedral stands above ground in town."},{"t":"Close-up details","s":"Walk all the way around one thick column in the central nave and keep in mind it was never built block by block, just left standing out of solid mountain. View the main cross from afar, 16 metres high by 10 metres wide, then step close to see a deep recessed cutout backlit from inside the rock. Spot the old 16-tonne salt altar moved down in three cut blocks, and find Carlos Enrique Rodríguez's marble Creation of Man."}]},
    "zipaquira/1": {"type":"sacred","mins":2,"chapters":[{"t":"Approach & facade","s":"Before you step far into the descending entry tunnel, glance up at the tunnel mouth. Those eucalyptus timber logs bracing the ceiling come straight from working mine practice. Rather than hiding a plain haulage drift, architect Roswell Garavito Pearl turned the long walk down into the opening chapter of the church. Move slowly as fourteen small side chapels branch off the passage, one for each step of Christ's final walk."},{"t":"Faith, power & builders","s":"Devotion in these galleries predates both underground churches. In the 1930s miners tucked saints into rock niches, and by 1932 they had carved a small altar to pray before each shift to their patron, the Virgin of the Rosary, known locally as the Virgin of Guasá. The 1954 church marked the fourteen stations down one nave with gilded wooden Roman numerals. Between 1991 and 1995 miners and sculptors carved these side chapels straight out of rock salt."},{"t":"Inside the space","s":"Garavito Pearl skipped figurative statues in favour of bare geometry. Inside each small room, the scene strips back to a single cross, low kneeling stones, shifted rock slabs, and subtle changes in floor level and light. Leaving out human figures lets your own imagination fill the scene. That working faith still lives alongside tourism. On Good Friday large congregations pause to pray at every station along the descent, while on ordinary days visitors file past under coloured lights."},{"t":"Close-up details","s":"Watch how the cross changes from station to station. Some stand free as solid blocks, while others are hollow outlines cut into the rock wall. Check the low kneeling blocks inside each room, carved from the same solid salt as the walls. Hold a hand near the grey and white bands running through the rock, layers from an ancient seabed, and glance back uphill now and then to catch a steady gradient that is easy to miss on the descent."}]},
    "zipaquira/2": {"type":"sacred","mins":2,"chapters":[{"t":"Approach & facade","s":"Once you pass the fourteenth station, slow down and feel the space break open. In half a dozen paces, the tight descending tunnel opens abruptly beneath a carved circular dome and leads out onto the overlook and choir balconies. This is the big turning point of the walk, where the mine shifts from narrow passage to enormous hall without a single masonry arch or mortar joint."},{"t":"Faith, power & builders","s":"Roswell Garavito Pearl won the 1990 competition on two bold moves inside the salt mine. One was the long processional entry, and the other was this carved dome at the end of the stations tunnel, excavated from below between 1991 and 1995. No working mine ever needed a vaulted ceiling. Miners hollowed this chamber out purely to release the pressure of walking down a low drift and give you the lift of a surface church dome."},{"t":"Inside the space","s":"Garavito shaped the approach in three clear steps: low tunnel, high vault, and long open view. Just beyond the dome, the great cross appears roughly 145 metres ahead and lower down. The path skirts balconies above the naves, one reserved for the choir, before stairs drop through a tight salt-block labyrinth called the narthex. One account links that name to the traditional church porch for the unbaptised and treats the maze as a brief pause of penance before the sanctuary."},{"t":"Close-up details","s":"Stand directly under the centre of the dome and look straight up. The carved ceiling opens roughly 11 metres overhead and 8 metres wide, though the coloured lights deliberately disguise its real height. Pause on the overlook balcony for your first distant glimpse of the great cross, then measure the tiny figures on the floor below from the choir balcony. Finally, pay attention as the salt-block labyrinth turns you corner by corner through one continuous mass of salt."}]},
    "zipaquira/5": {"type":"plaza","mins":2,"chapters":[{"t":"Reading the space","s":"Come down from the mine by taxi and stand in the middle of Plaza de los Comuneros. Every Spanish colonial town began with an open square watched over by church and crown, and here a third power claims a full side of its own. Salt wealth shaped this town. Look all the way round and pick out three clear periods lined up against the trees, from low colonial houses with wooden balconies to the dressed-stone cathedral and 1920s civic palaces."},{"t":"History underfoot","s":"Judge Luis Henríquez founded Zipaquirá on 18 July 1600. The square was paved in 1823, gained its fountain in 1938, and was restored in 2002, with the historic centre listed as a national monument since 1982. Its name recalls 1781, when roughly 20,000 Comuneros marched toward Bogotá against new colonial taxes. Archbishop Antonio Caballero y Góngora signed an agreement here promising repeal, later rejected by the viceroy. In 1816 Spanish troops shot local patriots on this same ground."},{"t":"Facades & edges","s":"Study the dressed-stone cathedral, which took over a century to finish, then turn to two French-inspired Republican landmarks from the late 1920s beside it. Casa de Gobierno, built from 1926 to 1929 by engineer Alberto Manrique Martín and builder Eugenio Galarza, ran the General Salt Administration until 2003. Next sits the green-roofed Palacio Municipal, raised from 1927 to 1929 by engineer Carlos José Lazcano Berti on the site of the 1782 cabildo. Compare their tall windows with the modest family houses beside them."},{"t":"Light & street life","s":"Skip the tourist eateries up at the mine and stay down here for lunch. Before you move on, walk over to the former Liceo Nacional, a state school opened in 1926 inside a house from 1782. Gabriel García Márquez spent his chilly boarding-school years here in the 1940s, far from his Caribbean upbringing, and finished in 1946 while over 60 salt furnaces still smoked around town. Now a cultural centre, it has a room devoted to him."}]},
    "zipaquira/6": {"type":"sacred","mins":2,"chapters":[{"t":"Approach & facade","s":"Step back into the middle of Plaza de los Comuneros and look north at Zipaquirá's above-ground cathedral in bare dressed stone. Coming straight from the underground mine makes the contrast impossible to miss. Spanish Capuchin friar Domingo de Petrés brought an austere neoclassical discipline here, with clean proportions, spare ornament, and size doing all the work. If you saw Bogotá's cathedral, set the two fronts side by side in your mind, because the same friar drew both."},{"t":"Faith, power & builders","s":"Born in Petrés, Spain in 1759, Domingo de Petrés reached New Granada in 1792 and submitted his plans here on 22 January 1801. Builders broke ground in 1805, and when Petrés died in 1811 only the lower walls up to the first cornice stood. Work dragged across 111 years through the independence wars and most of the republic's first century until Archbishop Bernardo Herrera Restrepo consecrated the church on 19 November 1916. It has been a national monument since 1982 alongside the historic centre."},{"t":"Inside the space","s":"Cross the doorway and notice how calmly the bare neoclassical layout holds the room after the coloured lights of the mine. On 1 September 1951 the Church carved out Zipaquirá as a diocese of its own, separate from Bogotá, and this building became its cathedral. That is why Zipaquirá has two churches called cathedral, yet only this one holds the bishop's seat. The celebrated sanctuary down in the salt mine is a parish church and visitor site."},{"t":"Close-up details","s":"Before you walk away, compare the twin towers from the plaza. They match in shape, yet each does a different job. Builders installed a London-made Thwaites and Reed clock in the eastern, right-hand tower on 10 August 1873, and hung the five bells known as Las Marías in the western, left-hand tower in 1874 and 1900. Walk right up to the facade too and inspect the tight stone joints, left almost completely bare of carving."}]},
    "filandia/0": {"type":"plaza","mins":2,"chapters":[{"t":"Reading the space","s":"Stand in the centre of Filandia's Parque Central and turn slowly all the way round. Nearly every house stops at two storeys, so the church has the skyline to itself. This square shows how an Antioqueño settler town was laid out from day one, with open ground in the middle, a church along one side, and every house turned towards the trees. Shared timber-and-cane methods hold all four edges together as one steady ring."},{"t":"History underfoot","s":"The mountain road came long before the town. Travellers headed for Bogotá crossed these ridges on foot and by mule, Simón Bolívar among them in January 1830. Treasure hunters followed and looted pre-Hispanic graves. Around 1890 they dug up 433 pieces nearby, the hoard known as the Quimbaya treasure. On 20 August 1878 roughly 102 settlers signed Filandia's founding document, led first by José Ramón López Sáenz alongside remembered schoolteacher Felipe Meléndez. Locally, Filandia is explained as Daughter of the Andes."},{"t":"Balconies around the square","s":"Coffee money paid for the carved wooden balconies on these bahareque houses, built with a guadua cane frame packed with earth, deep eaves, and an interior patio. Scan one block of upper balconies and notice how every household invents its own fretted rail, bracket pattern, and bright paint without breaking the street line."},{"t":"Light & street life","s":"Notice how the two storeys divide the day. Shops, coffee kiosks, and old corner bars fill the ground floor, while family balconies line the upper level. Owners repainted and repaired their facades with fresh pride after Filandia won a regional prettiest-town contest in the 1990s. Claim a seat during the final hour of daylight, when locals drift out to trade gossip and watch the last light fade off the painted woodwork."}]},
    "filandia/1": {"type":"plaza","mins":2,"chapters":[{"t":"Reading the space","s":"Turn off the east side of the main square onto Calle 7, which runs north towards the edge of the ridge. Locals call these couple of blocks Calle del Tiempo Detenido, the Street of Stopped Time, though it was once called Calle del Embudo for its funnel shape. Walk it slowly once in each direction so you catch both sides, and glance past any open front door for a planted courtyard tucked behind a narrow street front."},{"t":"A film set becomes a heritage street","s":"Concrete replaced older fronts across the coffee belt after the 1999 earthquake, yet this block held out. In August and September 1987 director Lisandro Duque Naranjo filmed his 1988 movie Milagro en Roma here, adapted from Gabriel García Márquez's story La Santa. Duque remarked that time seemed to have stopped here, and Acuerdo 011 of 2012 made the block municipal heritage."},{"t":"Facades & edges","s":"An earth wall leaves little room for ornament, so all the craft went into the timber. Compare three neighbouring front doors side by side and inspect the panelled leaves and cut-out fretwork transoms above them that let air move indoors. Notice how painters split a single house into three or four contrasting bands across plinth, wall, window frame, and door. Look up at the deep eaves beyond the balconies too. Rain is the sworn enemy of earth walls, and those overhangs do real work."},{"t":"Where the plaster has cracked","s":"The earthquake of 10 August 2026 cracked walls along these central streets, so a few buildings may sit shut or braced with wooden props, though Calle 7 stays open. Where cracks have knocked off lime plaster, look right into the gap to see the woven split guadua holding the wall together."}]},
    "filandia/4": {"type":"sacred","mins":2,"chapters":[{"t":"Approach & facade","s":"Stay back near the middle of the main square and look across at the blue-and-white parish church of María Inmaculada. Set it beside the two-storey town houses flanking the plaza, because both rely on the same light bamboo-and-timber frame. Notice how the front differs from the side walls. Builders rebuilt the upper facade and its three sheet-metal cupolas between 1925 and 1928 for Filandia's fiftieth anniversary, so the front is 35 years younger than the sides."},{"t":"Faith, power & builders","s":"Filandia was barely 17 years old when Father Jesús María Restrepo began this church in 1895. Parishioners raised it through convites, traditional communal workdays, and hauled timber out of the surrounding woods. On 22 January 1905, under priest Francisco de Paula Montoya, it became a full parish. After the 1999 earthquake, architects from Medellín's Universidad Pontificia Bolivariana restored the right nave and respected its original earth-and-timber structure. Part of the UNESCO Coffee Cultural Landscape, it is not on Colombia's national BICN monument list."},{"t":"Inside the space","s":"Plan on admiring the church from outside for now, because interior damage from the tremor of 10 August 2026 forced it to close pending structural engineering studies, and masses moved to a temporary space. Behind those blue-and-white walls stand 22 round columns, each forty centimetres thick, cut from barcino and black laurel in the Bremen forest, along with cedar and walnut joinery. Cabinet-maker Arcadio Arias, a pupil of Álvaro Carvajal, began the carved timber ceiling in the late 1930s."},{"t":"Close-up details","s":"Walk close to an outer side wall and inspect the corners and seams. Those blocks disguised as stone are actually thin overlapping pressed metal sheets over earth-packed bahareque, reinforced in ferro-concrete in the 1960s. Combining Romanesque and Gothic forms in a light, flexible timber frame was a smart way to build on ground that shakes. Watch for exterior props or fencing around 2026 earthquake cracks, and glance up at the carved ceiling only if a door happens to stand open."}]},
    "salento/0": {"type":"plaza","mins":2,"chapters":[{"t":"Reading the space","s":"Walk to the northern end of Carrera 6, better known as Calle Real, where the street meets the lookout steps, and turn back towards the main square. You see straight away how it runs dead along the spine of the ridge with valleys falling away on both sides. Ground floors are packed with craft stalls, leather shops, and cafés, so look up past the shop signs to the nineteenth-century timber balconies, deep eaves, and painted latticework."},{"t":"History underfoot","s":"Floods in the Boquía valley drove Salento's founders uphill to this ridge, then called Barcinales, in the second half of the 1800s. A settlers' council divided plots, reserved ground for a plaza, church, school, and jail, and ran Calle Real to the hilltop. Salento mattered while the mountain track to Bogotá passed through and families left to found new towns such as Armenia. Once highways and railways bypassed the ridge, quiet poverty kept the old timber-and-earth houses standing."},{"t":"Facades & edges","s":"Unrecorded Antioqueño settlers and local carpenters built these two-storey bahareque houses with split cane tied into timber frames, earth infill, lime wash, and clay tiles. Look side-on at a wall through an open doorway to see how thin bahareque is beside brick or stone. That flexible frame rides out tremors that crack rigid masonry. After the earthquake of 10 August 2026, a national newspaper reported that Salento's historic centre came through nearly intact, though 166 homes across the municipality were damaged."},{"t":"Light & street life","s":"Over the past thirty years tourism turned front parlours into cafés and shops, and UNESCO listed the wider Coffee Cultural Landscape in 2011. Spot the bold painted band along the base of every facade, a practical skirt that hides mud splashed up by heavy rain, then compare balcony posts and brackets carved to each household's pattern. In January tour groups pack the pavements by late morning, so walk early or return after five in the afternoon."}]},
    "salento/2": {"type":"plaza","mins":2,"chapters":[{"t":"Reading the space","s":"Stand in front of the church on Salento's sloped central square and scan the opposite sides. A frontier plaza had to do every job in town at once: weekly market, churchyard, town gathering space, and mule yard, which is why the middle stays wide and open. Notice how Calle Real opens straight off one corner so the square and the main street share the same surveyed grid, and count how many houses opposite still keep an upper floor in timber."},{"t":"From the plaza to neighbouring towns","s":"Town papers date the laying out of the square to January 1865, though one local history says 1872. Settlers fanned out from here to found neighbouring towns, which earned Salento the nickname Father of Quindío."},{"t":"Facades & edges","s":"In January 2026 the municipality launched the square's first big renovation in nearly twenty years to bring back the traditional stamped paving pattern, upgrade the street lamps, and keep its red-and-yellow trim. Check the pattern pressed into the paving slabs underfoot as you cross. Willys jeeps moved off the kerb during the works, and after the August 2026 earthquake the plaza briefly became a collection point for relief supplies."},{"t":"Light & street life","s":"Every day in Salento starts and winds down here. At dawn, rows of 1950s Willys jeeps step straight into the shoes of the old mule trains and leave from the dead centre of town for Cocora. Watch a driver pack a jeep until not an inch is wasted, with passengers perched on the rear bumper beside rucksacks and farm crates. From lunchtime on, restaurants around the edges fry fresh valley trout, and after dusk the benches belong to townspeople again."}]},
    "salento/4": {"type":"sacred","mins":2,"chapters":[{"t":"Approach & facade","s":"Inspect the single-tower parish church of Nuestra Señora del Carmen from the middle of Plaza de Bolívar first, and avoid standing directly underneath the bell tower. After the August 2026 earthquake, local reports in October 2026 warned that the tower still posed a hazard overhead. From this safe distance, compare the heavy plastered masonry front of the church with the light, flexible timber-and-mud bahareque houses that line the rest of the square."},{"t":"Faith, power & builders","s":"Salento's parish began in 1843 as a thatched chapel in Boquía before moving uphill into an 1850s wax-palm timber church noted by French botanist Édouard André in March 1876. A two-towered bahareque church followed, and rebuilding began in 1911 with a committee formed on 12 September 1915 under priest Manuel Antonio Pinzón. After 1920s earthquakes and a 1930 fire destroyed one tower, parishioners rebuilt in sturdier masonry with a single tower, completed in the 1950s and dedicated to Our Lady of Mount Carmel, patron saint of travellers."},{"t":"Inside the space","s":"Go inside only if the doors are open, because by October 2026 local press reported that Mass had moved to an interior courtyard and a school due to the bell tower hazard. Concrete reinforcement followed the 1999 quake, yet heavier walls could not keep fire away. Before dawn on 17 December 2022 an electrical short circuit burned part of the left wing's timber roof, wiring, and stained glass and damaged roughly 15 per cent before firefighters stopped it. Restoration began in February 2023."},{"t":"Close-up details","s":"Walk safely along the plaza edge to compare the rigid masonry side of the church with the house right next door, whose thin cane frame flexes instead of cracking. Engineers judged the main reinforced frame sound after the 10 August 2026 quake and spared it from demolition, though fresh paint and plaster patch scars from both the 2022 fire and 2026 tremor. Glance inside any Willys jeep parked on the square too. You will almost always spot a small Virgin of Carmen plaque beside the driver."}]},
    "manizales/0": {"type":"landmark","mins":2,"chapters":[{"t":"Scale & first view","s":"Step out of the car at the Brisas checkpoint at 4,100 metres and take in the thin highland air. This road up to Valle de las Tumbas at 4,450 metres is the only public route permitted on the slopes of Nevado del Ruiz, and access to both the glacier and the 5,389-metre summit crater remains closed from every side. As you climb from Brisas towards the turnaround, watch the plants shrink from tall frailejón rosettes down to bare grey pumice and lichen."},{"t":"How the landscape formed","s":"Successive eruptions stacked lava and ash into this broad massif roughly two million years ago, while the current cone dates from 150,000 years ago. To the Quimbaya it was Kumanday, the white, beautiful hill. The Spanish name probably comes from Ruiz de Sahajosa, a colonial encomendero near Chinchiná whose surname a mapmaker put on the peak. Protected as a National Natural Park since 30 April 1974 across roughly 61,400 hectares, its spongy páramo traps cloud moisture and supplies water to over two million people."},{"t":"People and the landscape","s":"Fire sealed under glacial ice defines the uneasy bargain of this mountain. Hot ash and rock melt the snowpack in minutes and send mudflows down river gorges, as happened in 1595 and 1845. On the night of 13 November 1985 a torrent struck Armero on the eastern flank and killed around 23,000 people. The ice cap is retreating fast, down from roughly 34 square kilometres across these peaks in 1959 to about 10 square kilometres by 2003, while the volcano remains restless under continuous monitoring."},{"t":"Experiencing it","s":"Near Brisas, look out for frailejones, the tall rosette plants rising across the mossy, lichen-crusted páramo. Higher up the road, inspect the exposed roadcuts where distinct bands of grey, red, and black ash record separate eruptions stacked one over another. When you reach the turnaround at Valle de las Tumbas, pick out La Olleta, a smaller extinct cone perched on the volcano's shoulder. Whenever the clouds break, watch the summit for a white plume of gas and steam."}]},
    "manizales/1": {"type":"architecture","mins":2,"chapters":[{"t":"Stand outside","s":"Step back across the lawn of Recinto del Pensamiento before you walk beneath the roof. From a distance the ZERI Pavilion looks like a broad circular umbrella floating above the coffee-region forest of Caldas. Its ten-sided timber and bamboo form sits gently inside a 179-hectare nature park of orchids and cloud-forest birds, with a deep seven-metre roof overhang that keeps tropical rain far away from the structural poles underneath."},{"t":"Who built it & why","s":"This estate opened in 1935 as an orphanage for children left without parents after a Manizales landslide, and later worked as a farm school before Caldas coffee growers turned it into a park. In the 1990s the Zero Emissions Research Initiative asked Manizales-born architect Simón Vélez to build a giant bamboo pavilion for Expo 2000 in Hanover. German building inspectors had codes for steel and concrete, not grass, so they insisted on a full-scale prototype here in Colombia first."},{"t":"Structure, materials & light","s":"Once the prototype passed every load test, forty Colombian craftsmen flew to Germany to assemble the world-fair pavilion. When the Expo ended, the Hanover structure came down, yet this Colombian prototype stayed standing. Vélez solved bamboo's classic weak point with a deceptively simple joint. He injected cement mortar around a threaded steel rod inside the hollow end of each guadua cane, so the bamboo could resist pulling forces as well as weight."},{"t":"Details to notice","s":"Walk straight underneath the broad canopy and look up where the clustered guadua columns fan outward into the roof trusses. Follow the steel pins and mortar-filled nodes that turn lightweight hollow stalks into a clear-span civic hall. Then step back to the edge of the seven-metre overhang and see how the geometry works like a wide-brimmed hat, shielding every exposed cane from sun and rain."}]},
    "manizales/2": {"type":"plaza","mins":2,"chapters":[{"t":"Reading the space","s":"Walk right underneath this dark lattice beside the old El Cable station and tilt your head straight up. At 52 metres tall, locally often rounded to 54 metres, Torre de Herveo looks like an ordinary riveted steel pylon until you spot the wood grain. The entire frame is tropical hardwood, roughly 1,470 pieces of guayacán, comino, and encenillo bolted into a 30-metre square base beneath a 22-metre tapered truss."},{"t":"History underfoot","s":"Coffee made Manizales rich, yet hauling sacks down to the Magdalena River over steep cordillera ridges was gruelling work. A railway looked out of the question, so an English company won a cableway concession and put New Zealand engineer James Lindsay in charge in 1913. After war broke out in 1914, a German U-boat sank the ship carrying the British steel for Tower 20 near Herveo. Lindsay refused to wait and built this timber replica in 1919."},{"t":"Facades & edges","s":"Check the bolted joints up close to see how each heavy hardwood piece locks into the exact diagonal geometry of a steel truss. Follow the frame up to the top where the haulage cable once ran. When the first wagon reached Manizales on 2 February 1922, this 72-kilometre line with 376 towers and 22 stations was the longest aerial cableway in the world. Then walk over to the 1920s cable station next door, now a university architecture campus."},{"t":"Light & street life","s":"For 45 years small suspended wagons carried sacks of coffee out over the páramo until road trucks beat them on price. The cableway closed on 20 October 1967, and this tower was left to rot outside Herveo. In the late 1970s Universidad Nacional architecture teachers and students campaigned to save it. They dismantled the frame and rebuilt it right here in January 1984. Named a national monument in 1996, it now watches over students instead of cargo."}]},
    "manizales/4": {"type":"sacred","mins":2,"chapters":[{"t":"Approach & facade","s":"Cross to the far side of Plaza de Bolívar and look back behind the perimeter barriers at Colombia's tallest church. Its central spire rises 106 metres from the nave floor to its 1987 cross, with some external counts putting it at 113 metres, and four corner towers climb 62 metres. Compare those four towers and pick out the north-east one. Heavy steel shoring braces roughly 450 to 500 tonnes of cracked masonry that now leans over the nave after the 10 August 2026 earthquake."},{"t":"Faith, power & builders","s":"Fire drove this design. Manizales lost its previous cathedral on 20 March 1926, the third major blaze to rip through the centre in four years, so civic leaders demanded a church that could not burn. A 1927 Paris competition picked French historic-monuments architect Julien Polti. Italian contractors Angelo Papio and Gian Carlo Bonarda laid the cornerstone on 5 February 1928, and after a Depression pause until 1935 the full 5,000-capacity cathedral finished in 1939."},{"t":"Inside the space","s":"For now you can only view the cathedral from outside the barriers, because the August 2026 quake left the damaged tower unsafe above the nave. By December crews were lowering the Evangelist statues to safety, and roughly 350 ossuary boxes in the crypt also have to be moved before workers dismantle the leaning spire. High above the vaults sits the Corredor Polaco viewing balcony at 96 metres, closed along with the church while emergency shoring continues."},{"t":"Close-up details","s":"Look closely at the bare grey walls. Polti recast Gothic height with Romanesque and Byzantine details in thin poured concrete rather than heavy stone, so you will not see a single stone joint across the timber-formwork moulds. Scan the upper facade for empty niches where statues have already come down. A 1962 quake once toppled a side tower that stayed missing until around 1990, and the archbishop's 2026 appeal, We Are All Cathedral, carries that same grit."}]},
    "riosucio/1": {"type":"plaza","mins":2,"chapters":[{"t":"Reading the space","s":"Pause in this upper square and feel the steady drop of the hillside underfoot. San Sebastián is the higher of Riosucio's twin plazas, and that slope was no accident. Walk the single block down Calle del Comercio towards La Candelaria and notice how little ground separated two communities that agreed to share the foot of Cerro Ingrumá yet refused to share one main square."},{"t":"History underfoot","s":"This upper ground belonged to Quiebralomo, a mining camp of Spanish owners with mixed-race and Afro-Colombian workers locked for generations in land disputes with the indigenous village of La Montaña. From around 1814 priests José Bonifacio Bonafont and José Ramón Bueno negotiated a joint move here, traditionally dated to 7 August 1819. Around 1820 the miners even put a wooden fence right across Calle del Comercio, and two separate local governments ran side by side for more than twenty years."},{"t":"Facades & edges","s":"Look across at the bare red-brick Church of San Sebastián, built by the miners for their patron saint on what was once called the square of the whites. Its doors are closed after the August 2026 earthquake, yet the quiet brick facade still anchors the uphill edge. An 1846 decree finally merged the parishes and removed the street fence, though local folklore prefers a warmer tale of young lovers from opposite sides climbing the barrier after dark."},{"t":"Light & street life","s":"Today the old split lives on as carnival balance, with twin stages belonging equally to both halves of town. On 6 January crowds gather here at 11 in the morning for the ceremonial consecration of the guarapo, then return at 4 in the afternoon for a staged cultural programme. Walk straight across after the Calabash parade if you want a clear view near the front of the stage."}]},
    "riosucio/3": {"type":"plaza","mins":2,"chapters":[{"t":"Reading the space","s":"Stand by the central fountain and measure the sheer bulk of the church against the modest two-storey town around it. La Candelaria is the lower of Riosucio's twin squares, just one block downhill from San Sebastián, yet it carries a different pace and scale. Compare the slope and proportions of both squares side by side to judge which still feels closer to a mountain village."},{"t":"History underfoot","s":"The indigenous people of La Montaña had already been uprooted once in 1721, a century before arriving on this hillside by local tradition on 7 August 1819. Formerly known as the square of the Indians, this plaza proves they co-founded Riosucio as equals rather than outsiders. They laid out their own square for the Virgin of Candelaria, patron of their reserve, and ran a separate parish on their side of the fence until 1846."},{"t":"Facades & edges","s":"Look around at the balconied houses lining the edges of the plaza. Some may still be cordoned off or shored up after the August 2026 earthquake, when a house close to the square collapsed. Behind the fountain, the oversized painted church dominates the lower block. Neither founding half would surrender its patron saint, its council, or its main square, so both built complete town centres one block apart."},{"t":"Light & street life","s":"La Montaña's reserve is still active, and on 4 January its troupes march down with rural farmers to claim this plaza for the day. On 6 January the miners' square uphill blesses the drink, yet this square has the last word. The bullring crew performs its farewell at 1 in the afternoon, songs begin at 7, the calabash burial follows at 11, the Devil's will is read at 11.30, and the burning comes at midnight. On 1 February, eve of the Virgin's feast, guarapo drinkers gather right at the church doors."}]},
    "riosucio/5": {"type":"sacred","mins":2,"chapters":[{"t":"Approach & facade","s":"Stand across San Sebastián square and trace the curved gables along the top of this bare red-brick facade. Unlike its painted neighbour one block downhill, San Sebastián leaves its fired clay unplastered and fits comfortably into the scale of its plaza. Renaissance forms blend here with Spanish colonial details. Because the August 2026 earthquake led to a precautionary closure, treat this as an exterior sight unless the doors are clearly open."},{"t":"Faith, power & builders","s":"Legal union in 1846 never cooled the rivalry between Riosucio's two halves. Parish records credit priest José Joaquín Hoyos Vélez with beginning fundraising and work here for the Quiebralomo miners on 27 March 1862, before the 1876 civil war forced a pause. Historian Álvaro Gärtner highlights 27 May 1867, when both rival parishes fired gunpowder at the exact same hour to launch competing builds. The upper parish won the race around 1890, decades ahead of La Candelaria."},{"t":"Inside the space","s":"Behind the closed doors sit three columned naves, a timber interior frame built by miners and local craftsmen, and a domed sanctuary holding images of Saint Sebastian, the Virgin of Sorrows, and the Sacred Heart. While La Candelaria below lost a dome and towers, San Sebastián kept its original lines for over a century. Then on 10 August 2026 a severe quake cracked brick arches, dropped wall sections, damaged the organ, and opened roof leaks, with early repair estimates at 450 million pesos."},{"t":"Close-up details","s":"From behind the safety barriers, scan the brick arches and coloured windows for earthquake cracks and missing panes of glass. Notice how restrained the front stays. There is no bright plaster hiding the brickwork, only clean curves and crisp clay edges forming a quiet backdrop behind carnival stages and masks. Walk one block downhill to La Candelaria next, because San Sebastián is only half of the architectural conversation."}]},
    "riosucio/6": {"type":"sacred","mins":2,"chapters":[{"t":"Approach & facade","s":"Pause in the lower square and weigh this tall cream-and-yellow Romanesque front against the modest houses beside it. With its paired towers and arcaded front, La Candelaria looks deliberately oversized for a small mountain town, a clear claim by the former indigenous side that it stood equal to the wealthier square uphill. Check the front dome for the cross bent in the August 2026 quake, and plan on viewing the church from outside while repairs continue."},{"t":"Faith, power & builders","s":"This parish is older than Riosucio itself. Priest Bernardo Cataño Ponce de León spent fifteen years building La Montaña's original thatched chapel, consecrated on 2 February 1744 by Popayán Bishop Francisco José de Figueredo y Victoria. The current church broke ground on 27 May 1867 beside its rival uphill, yet bad luck dogged the site. In 1924 priest Gonzalo Uribe insisted on concrete for a dome planned in timber against his assistant's warnings, and four months later it crashed onto the house next door on Christmas Day."},{"t":"Inside the space","s":"Built largely in timber at first, the church survived repeated blows. The church had already been rebuilt after the 1938 earthquake when further shocks struck in 1961 and 1962. The July 1962 earthquake brought down the towers. Inside hangs a Via Crucis painted by Riosucio artist Gonzalo Díaz Ladino, alongside saint statues cracked when masonry debris shook onto the floor on 10 August 2026. Mass has since moved into a nearby classroom while the square outside still hosts carnival week and the late-January patronal feast."},{"t":"Close-up details","s":"Look up at the three towers framing a statue of Christ. They are styled to look historic, yet this facade stood towerless for more than fifty years after 1962. Parishioners sold charity lunches and raffle tickets to raise 330 million pesos, and the bishop blessed the three new towers on 29 June 2017. Nine years later the earth shook again. Walk halfway up Calle del Comercio afterwards, where a two-minute stroll puts you on the doorstep of either rival parish."}]},
    "medellin/0": {"type":"plaza","mins":2,"chapters":[{"t":"Reading the space","s":"Change from Metro Line A at Acevedo and notice how train and cable share a single station so the drive motor draws steady electrical power right from the railway. Your cabin then climbs roughly 280 metres across 2.07 kilometres and four stations. Nine minutes in the air tell you more about Medellín's steep geography than any map, as clay-tile roofs, brick staircases, and hillside football pitches glide below the glass."},{"t":"History underfoot","s":"In the 1990s a worker commuting from Santo Domingo to the valley floor could lose over two hours each way. The hillsides were too steep for quick buses, while the metro stayed down by the river. In 1999 metro engineers began adapting ski-resort cable hardware above Calle 107 for heavy daily crowds. Mayor Luis Pérez's city hall and the metro agreed to share costs in 2001, and a consortium of Poma, Conconcreto, and Termotécnica built the line between 2003 and 2004."},{"t":"Facades & edges","s":"After a July 2004 preview ride briefly stalled when a kite string snagged the wire, regular service opened on 7 August 2004 as one of the world's first urban commuter cableways. Look straight down around each concrete pylon. Self-built brick homes crowd right up to the bases, because an aerial line touched the earth only at its pylons and stations instead of bulldozing whole blocks. Architects Alejandro Echeverri, C. M. Rodríguez, and C. A. Montoya then carved roughly 9,000 square metres of plazas, stairs, and walkways around the three hillside stations."},{"t":"Light & street life","s":"Step out at Santo Domingo to follow the paving, steps, and pocket plazas branching from the station exit, then look back down the slope where the river, metro tracks, and flat valley grid line up below the hillside brickwork. Remember that this runs on a standard metro fare as everyday commuter transport rather than a sightseeing ride, so go after the morning rush and always let local residents board first."}]},
    "medellin/1": {"type":"architecture","mins":2,"chapters":[{"t":"Stand outside","s":"Walk across the viewing deck linking these three dark, boulder-shaped blocks on their shared concrete plinth. Giancarlo Mazzanti wanted a silhouette you could pick out from across the entire valley, three dark rock outcrops rather than stacked office storeys. Try counting floors from outside using the small scattered slit windows. You will struggle, because those irregular openings hide the interior levels on purpose and shut out street noise."},{"t":"Who built it & why","s":"Santo Domingo was once Medellín's most violent district, and the city picked it for one of ten library parks bringing bold public buildings into neglected hillsides. Barranquilla architect Giancarlo Mazzanti designed three blocks for books, classrooms, and a theatre, funded by the city with Spain. King Juan Carlos and Queen Sofía opened it in March 2007, and it won Best Work at the 2008 Ibero-American Architecture Biennial in Lisbon. Local children packed the computer rooms daily until 2015, when facade failure forced an eleven-year closure."},{"t":"Structure, materials & light","s":"The original black stone tiles hung on thin cement board pulled loose early, and a 2013 National University study confirmed the skin had failed while the concrete core stayed sound. After eleven years of audits, lawsuits, and an abandoned contract, a 2021 to 2026 rebuild rescued the site for roughly 56,000 million pesos. Workers clad the steel frame in 777 fibreglass-reinforced concrete panels for thermal and acoustic insulation and expanded indoor space to 5,208 square metres in a 10,235-square-metre park."},{"t":"Details to notice","s":"In December 2024 the city council dropped Spain's name and renamed the complex Parque Biblioteca Santo Domingo Savio. Two blocks reopened on 18 June 2026 with books, study spaces, and early-childhood rooms, followed by the third block's 130-seat auditorium in October 2026. Compare the crisp new cladding with 2007 photos, step inside to watch daylight slip down between the outer shell and concrete core, and spot the Metrocable wire from the terrace where readers still arrive by air."}]},
    "medellin/2": {"type":"architecture","mins":2,"chapters":[{"t":"Stand outside","s":"Walk beneath this modular canopy of tall steel stems and flaring timber hexagons and notice a rare civic trick. This is a major public building with no walls and no formal front door. Set beside the Botanical Garden's open boundary fence, the Orquideorama drops you into deep shade while the valley breeze and rain pass straight through. Pause along the stepped outer edge, where the hexagons stop cleanly as if waiting for another module tomorrow."},{"t":"Who built it & why","s":"In the late nineteenth century families came here to El Edén, a bathhouse and pleasure garden. The grounds became a public woodland in 1913 for Antioquia's independence centenary, and the Botanical Garden opened on 19 April 1972 during an international orchid congress. In 2005 the garden needed a new orchid shelter, invited ten practices, and asked them to pair up. Plan B, F. Mesa and A. Bernal, teamed with JPRCR, C. and J. P. Restrepo, and won by skipping a single giant hall."},{"t":"Structure, materials & light","s":"Between January and August 2006 contractor Ménsula built ten independent flower-trees across 4,200 square metres on a 2.2 million US dollar budget. Each canopy joins seven 52-square-metre hexagons, roughly 364 to 380 square metres apiece, clad overhead in treated Patula pine slats. The permitted roof height is 15.2 metres, though architectural press cites up to 20 metres. Because each unit stands like a separate tree, the garden can add cover piece by piece without disturbing surrounding plants."},{"t":"Details to notice","s":"Step dead centre inside one hollow stem and look straight up through the timber funnel to the sky. That trunk works like a tiny patio and channels rainwater directly down to the planting beds at its base to cool the air underneath. Count the six slender steel columns holding up each module, each only six metres tall, then look down at the paving. The exact same hexagonal honeycomb pattern runs underfoot and overhead, above August's flower show, concerts, and quiet weekday shade."}]},
    "medellin/3": {"type":"plaza","mins":2,"chapters":[{"t":"Reading the space","s":"From San Javier station on Metro Line B, walk uphill into Las Independencias and stop at the foot of the bright orange escalator roofs. Look uphill along the six double flights of covered outdoor escalators. Their roofs kink and shift sideways to thread around existing red-brick houses rather than wiping out old alleyways. Notice ordinary front doors opening straight onto the landings, where the moving belts act as the neighbourhood street."},{"t":"History underfoot","s":"Families displaced by rural violence built this steep western hillside house by house with their own hands, then guerrillas, urban militias, and paramilitaries fought over its narrow lanes. In October 2002 the army and police stormed the district in Operation Orión with helicopters and armoured vehicles. Residents were killed, and others disappeared in the aftermath. Years later the municipal urban-development agency EDU stepped in to replace roughly 350 exhausting concrete steps."},{"t":"Facades & edges","s":"Mayor Alonso Salazar opened the Japanese Fujitec escalators in late December 2011 alongside footpaths, two civic buildings, and over 1,000 square metres of public space. Neighbourhood painters soon turned the flanking brick walls into a second project and filled block after block with portraits of residents, wartime grief, and civic protest. Spot the original concrete stairs still tucked beside the belts and picture climbing them laden with shopping bags. By August 2026 the city completed a full renewal of every flight."},{"t":"Light & street life","s":"Cafés and small shops now line the climb for visitors arriving to see the murals, yet the escalators stay free public transit for older neighbours and parents heading home. You will miss most of what the painted walls say if you walk alone. Go with a local guide who grew up here and knows the names behind the paint, and ask about the white flags and cloths residents once hung out to protest the gunfire."}]},
    "medellin/4": {"type":"plaza","mins":2,"chapters":[{"t":"Reading the space","s":"Stand in the middle of Plaza Botero and look between two sharply different ideas of a city. Around you at hand height sit 23 bronze sculptures donated by Fernando Botero, placed free outdoors so anyone can walk straight up to them. Directly behind rises the black-and-white striped Gothic Revival bulk of the Palacio de la Cultura. Because the August 2026 earthquake damaged the palace, expect to see it from the street unless it has officially reopened."},{"t":"History underfoot","s":"Governor Pedro Nel Ospina had spent years in exile in Brussels, and in 1920 he recruited Belgian architect Agustín Goovaerts to design Antioquia's departmental palace. Work began in 1925 even as politicians grumbled that Flemish neo-Gothic looked wrong for a civic hall. After the 1929 crash cut off funds and Goovaerts returned to Europe, local builders resumed in 1932 and finished a smaller palace in 1937, though its outer walls were only closed in 1970. It became a national monument in 1982."},{"t":"Facades & edges","s":"Study the palace's chequered light-and-dark facade from mid-square, a rendered plaster pattern added later at the building committee's request. Behind the towers sits the dome, framed in Belgian steel delivered in 1928, hot-riveted without welds like New York skyscrapers, and lit through German stained glass. Walk around all four sides to spot the plain, unfinished flank where masonry stopped short of Goovaerts's full plan. After the government left around 1987, restoration beat demolition and turned the palace into a cultural centre."},{"t":"Light & street life","s":"Commercial blocks once crowded right against the palace front until 1997, when Fernando Botero offered artworks and one million dollars towards a larger museum, backed by 150,000 citizens' signatures. He raised his outdoor gift from 10 bronzes to 23. The city cleared the blocks in front, even demolishing a three-month-old metro structure, and opened Plaza Botero in stages from 14 October 2000 through 2001. Check the bronze surfaces up close for bright patches polished smooth by thousands of passing hands."}]},
    "medellin/5": {"type":"museum","mins":2,"chapters":[{"t":"The house & the mission","s":"Before you step inside, stand out in Plaza Botero and compare this calm horizontal building with Goovaerts's Flemish Gothic spires across the square. Set in Medellín's former Art Deco city hall, the Museo de Antioquia occupies a candid, orderly structure of brick, reinforced concrete, iron, and glass. Built to welcome every citizen walking in on municipal errands, it keeps that open civic spirit alive as a public museum."},{"t":"History of the collection","s":"Medellín began debating a new town hall around 1917 and awarded the design to Columbia-trained architect Martín Rodríguez of family firm H. M. Rodríguez e Hijos. After his father Horacio died in 1930 and the 1929 crash slowed funding, Martín and his brother Nel built the three-storey, five-courtyard hall from 1932 to 1937, opened on 12 October 1937. When the mayor's offices moved south to La Alpujarra in 1987 and 1988, utility EPM took over, national monument status followed in 1995, and the museum opened here in October 2000."},{"t":"Reading the objects","s":"Pause on the main staircase before you enter the galleries to study Pedro Nel Gómez's vast murals of labour, oil, energy, and republican history, and pick out the workers and machinery that once greeted residents on town business. Inside the rooms, Fernando Botero's generous gift to his home town sits alongside Débora Arango's biting, satirical paintings and regional art. Also glance out from an upper gallery window, where Botero's bronze figures line up cleanly with Goovaerts's striped palace across the plaza."},{"t":"Pacing your visit","s":"If you only have one full day in Medellín, keep this museum as your wet-weather plan and save the city's other galleries for another trip. Before you leave the block, look closely at the exterior facade, where projecting courses of plain brick supply almost all the decoration. Then walk around to the back of the former town hall to spot a 1953 marble plaque listing ten rules for municipal employees."}]},
    "medellin/6": {"type":"architecture","mins":2,"chapters":[{"t":"Stand outside","s":"Step off the metro at Universidad station and look across the avenue at two bold civic projects facing each other. On one side, Alejandro Echeverri lifted four red science galleries at Parque Explora clean off the ground so the street keeps running underneath. Across the road lies Felipe Uribe de Bedout's sloping paved square at Parque de los Deseos. Walk right under Explora's raised red boxes first, because that shaded open space matters just as much to the neighbourhood as the galleries upstairs."},{"t":"Who built it & why","s":"Northern Medellín was long the poorer side of town, short on parks and packed with workshops, warehouses, and a vacant plot beside the planetarium. Municipal utility EPM bought that land and hired Felipe Uribe de Bedout to design the 12,611-square-metre Parque de los Deseos, finished in 2004 with the Casa de la Música school along one flank. In 2005 mathematician-mayor Sergio Fajardo claimed the lot opposite for the 17,889-square-metre Parque Explora, opened in March 2008 and linked by promenade to the renewed Botanical Garden."},{"t":"Structure, materials & light","s":"Both architects started with the ground itself. Echeverri framed Explora in concrete, slender steel columns, and red metal panels, and lifted the four darkened exhibition boxes above a ground-level aquarium so the shaded space beneath stayed open to everyone. Across the avenue, Uribe tilted his stone floor by less than a metre so the plaza doubles as an open-air cinema facing the planetarium wall. Putting first-rate science and music beside Medellín's poorest districts right off a metro stop made a clear political statement."},{"t":"Details to notice","s":"Under Explora's red boxes, inspect the tight cluster of thin columns. Roughly one in five is non-structural and was added purely to make the underside feel like a forest. Look down from Avenida Carabobo into Explora's open courtyard sunk below street level. Then cross to Parque de los Deseos, try one of the swivel benches built for free film nights, or lie back on the stone paving at dusk to feel the gentle tilt aim your gaze towards the planetarium screen as youth orchestras play."}]},
    "medellin/7": {"type":"architecture","mins":2,"chapters":[{"t":"Stand outside","s":"Pause on the brick forecourt beside La Bermejala creek and let the wide ramps and narrow water channels guide you inside. Both are signature Rogelio Salmona touches meant to slow your pace as you step off the street into a sunken central patio. Built for local residents rather than outside visitors, this 1,628-square-metre bare brick and concrete cultural centre fits onto a tight plot yet stays busy with neighbourhood classes from morning until evening."},{"t":"Who built it & why","s":"Families displaced by rural violence settled in Moravia in the nineteen sixties. In 1977 the city designated part of their neighbourhood as a rubbish dump. By the time it closed in 1984, a new settlement had grown on the mound itself. In the 2000s the city joined an anonymous charity that tied its grant to hiring Rogelio Salmona after roughly 150 families were rehoused here. Salmona designed the centre in 2006 and died on 3 October 2007. His wife and partner María Elvira Madriñán finished it with site director Marco Aurelio Montes for its 24 May 2008 opening."},{"t":"Structure, materials & light","s":"Salmona adapted the traditional Colombian patio house into a shared civic room built in brick worked in varied bonds and curves. Classrooms, music studios, workshops, and a 300-seat auditorium wrap around the open square courtyard. A gentle ramp replaces stairs so everyone climbs at the same unhurried pace. Look closely at the curved brick wall wrapping the small theatre, because Salmona shaped that curve specifically for acoustics."},{"t":"Details to notice","s":"Stand in the middle of the square patio and turn full circle, with the auditorium ahead, workshops on both sides, and the street behind you. Follow the ramp up to the balcony overlooking the creek and surrounding homes. Back on the forecourt, check where new brick meets old along the edge. In 2024 a cycle lane cut across the plaza and added a wall, so neighbours protested and hired their own architect until the city altered the scheme and restored the forecourt in March 2026. This is the only Salmona building in Medellín."}]},
    "medellin/8": {"type":"sacred","mins":2,"chapters":[{"t":"Approach & facade","s":"Stand back in the park to take in one of the largest solid-brick churches in the world. Medellín's Neo-Romanesque Metropolitan Cathedral covers a 4,608-square-metre footprint and raises twin 53-metre towers built from roughly 1.12 million baked bricks laid in lime mortar. Before you cross the doorway, scan the unplastered outer walls for neat rows of plugged holes where wooden scaffolding once sat."},{"t":"Faith, power & builders","s":"Bishop Valerio Antonio Jiménez ordered a new cathedral in 1871 on land donated by English engineer Tyrrel Moore and blessed the foundation stone on 9 February 1875. The first architect, Italian Felipe Crosti, lost his contract after one year over costly, flawed plans, and civil war and empty coffers halted work. French architect Charles Émile Carré arrived in 1889, won approval in January 1890, and stayed until 1894. Local master builders Heliodoro Ochoa and Salvador Ortiz carried on with bricks fired in Belén and stone quarried in El Poblado."},{"t":"Inside the space","s":"Give your eyes a minute to adjust as you enter the Latin-cross nave, where the first Mass took place in 1917 inside bare unfinished walls. Stand directly beneath the crossing to see how arches, piers, and corners all spring from a single kind of brick with almost no added ornament. Salesian priest Giovanni Buscaglione then designed the altar, pulpit, paving, and glazing with Italian marble and Spanish stained glass before the cathedral opened on 12 August 1931, 56 years after its foundation stone."},{"t":"Close-up details","s":"Step right next to a pier to feel the sheer mass of raw clay holding up the vaults, the very look that shaped Antioquia's long love of bare red brick across Medellín. Compare that rough local clay behind the sanctuary with the smooth Italian marble of Buscaglione's high altar and canopy. Before you leave, turn back towards the main entrance to take in the huge 1933 German organ."}]},
    "guatape/0": {"type":"landmark","mins":2,"chapters":[{"t":"Scale & first view","s":"Stop in the car park and tilt your head right back to take in this sheer granite dome that rises roughly 200 to 220 metres above the shoreline. Trace the concrete staircase from bottom to top and notice how it never leaves the rock's single large vertical crack. Then scan the western cliff face for a huge white G and the first downstroke of a U, where a town's name was halted mid-word."},{"t":"Why the dome survived","s":"Roughly 65 to 90 million years ago, molten rock cooled very slowly deep beneath Antioquia into a vast granite body wider than the Medellín valley. Rain and rivers eventually stripped away the softer rock overhead. Because this monolith had almost no cracks to let water break it apart, it stayed behind as a smooth, stubborn dome."},{"t":"People and the landscape","s":"El Peñol's local museum traces worship here back roughly 2,500 years, and the Tahamí people revered the rock as a sacred site. In July 1954 parish priest Alfonso Montoya joked in a sermon that toads do not climb stones. Local landowner Luis Villegas took the dig as a dare. With Pedro Nel Ramírez and Ramón Díaz, he wedged wooden planks up the lone fissure from 12 to 16 July 1954, built timber stairs for paying visitors, and poured concrete steps in 1970 just before the reservoir drowned the valleys."},{"t":"Experiencing it","s":"Even the name stays contested between neighbours. Guatapé decreed it Peñón de Guatapé in 1979, and in 1988 men from Guatapé began painting their town's name across the cliff until rival El Peñol residents and the governor stopped them. A rockfall injured visitors in November 2023 and shut the stairs for a week. At a steady pace the climb takes 15 to 30 minutes to terraces around 2,135 metres above sea level, where every green island in the reservoir below is a hilltop farm stranded by the dam."}]},
    "guatape/1": {"type":"plaza","mins":2,"chapters":[{"t":"Reading the space","s":"Slow your pace as you turn onto this short cobbled lane, because Calle del Recuerdo is a memorial disguised as a festival street. Painted cement reliefs called zócalos line the lower third of every house wall with muleteers, birds, flowers, boats, and bold geometric patterns. Follow the stone paving gently downhill towards the lake, where the drowned residential street this one remembers still lies underwater."},{"t":"History underfoot","s":"It began with a lamb in 1919. Isidora de Jesús Urrea took the motif from her Corpus Christi altar and asked her husband, mason José María Parra Jiménez, known as Chepe Parra, to model three sheep in cement along their entrance passage. Neighbours immediately asked for street-front panels, and Chepe Parra crafted most of Guatapé's zócalos by hand for roughly sixty years. When the late 1970s reservoir drowned lanes in La Aldea, townspeople gathered photographs and rebuilt this replica street in 1983."},{"t":"Facades & edges","s":"Crouch down and inspect one relief edge-on to see how just a few centimetres of moulded cement carry the whole image and shield the foot of an earthen wall from rain splash and mud. A municipal bylaw passed on 1 March 1981 and reaffirmed in March 1991 requires a painted cement zócalo at least 80 centimetres high on every building in town and bars removing them. Hunt along the walls for cement sheep nodding back to that original 1919 lamb."},{"t":"Light & street life","s":"Pause at the small fountain dedicated to the arrieros, the muleteers who carried cargo over these ridges long before roads or dams existed, and compare their loads with your own. Local schools now teach children to draw and sculpt panels of family trades, animals, and faith. Crowded with visitors today, this bright lane began as an act of collective mourning to declare that Guatapé had not died under the water."}]},
    "guatape/2": {"type":"plaza","mins":2,"chapters":[{"t":"Reading the space","s":"Step into Guatapé's main square and notice how it feels slightly older and steadier than the brightly staged blocks beside the water. When the reservoir filled in the 1970s, the water stopped short of this plaza, so both the square and the white-and-red parish church of Nuestra Señora del Carmen still stand on their original ground. Compare the clean geometric zócalos around these houses with the story scenes back on Calle del Recuerdo."},{"t":"History underfoot","s":"Francisco Giraldo y Jiménez is credited with founding Guatapé on 4 October 1811 as a modest town of farms, cattle, and small mines, whose first chapel on the south edge of the plaza was blessed on 19 January 1818. Work on the current church began in 1865, and its first section opened in 1867, the same year Guatapé became a municipality. Construction crept ahead on donations for roughly seventy years, with pews and a French Louis the Fourteenth-style tower clock added in 1930 and new bells rung in 1932."},{"t":"Facades & edges","s":"Locals call the church Greco-Roman for its broad arches and classical columns, yet step inside and tap one dark column to confirm it is carved timber beneath a wooden roof and carved altars. Between 1920 and 1940 Chepe Parra's craft stepped indoors as rare interior cement zócalos, with upside-down fleurs-de-lis along the upper trim that lore calls a mason's quiet rebellion. Outside, spot Mario Hernández's four Evangelist zócalos, a man, lion, bull, and eagle, then find those same emblems in stained glass inside."},{"t":"Light & street life","s":"Glance up at the 1930 tower clock with its Roman numerals as local errands blend into afternoon visitor traffic. Putting painted zócalos on the church front proved how completely domestic street craft had become the parish's own voice, from a 1919 cement lamb to four saints. When you want a break from the bustle, walk just one block back from the waterfront, where streets quieten down and lunches are noticeably cheaper."}]},
    "guatape/5": {"type":"plaza","mins":2,"chapters":[{"t":"Reading the space","s":"Just off Carrera 29, this small square packs painted stairs and relief-covered facades into one tight amphitheatre. Climb up and sit on the upper steps to feel how the slope turns the brightly painted houses opposite into a small stage. Follow a single paint colour from the stair risers straight up onto the walls around you, because the steps and house fronts were painted as one continuous surface."},{"t":"History underfoot","s":"Unlike the nineteenth-century main plaza, this square is fairly new. The municipality began building it in 2010 as Guatapé prepared to mark two hundred years since its 1811 founding. After losing lower streets to the reservoir, town planners wanted one dedicated public square where locals told their own story in order through zócalos, and answered the loss of drowned lanes with paint and moulded plaster rather than heavy stone."},{"t":"Facades & edges","s":"Read the short captions above the reliefs in order to trace Guatapé's shift from farming village and founding families to lakeside town, and hunt for the panel showing the first zócalo and its lamb. A 2017 study noted the sequence was still unfinished with several planned panels missing. Afterwards, compare these newer panels with older zócalos on quieter side streets, which are usually simpler and far less crowded with figures."},{"t":"Light & street life","s":"This corner draws more cameras than anywhere else in Guatapé, and the brightly painted steps get far more attention than the history panels behind them. The square ends up doing two jobs at once. It is an open-air local history wall for the few visitors who pause to read, and a vivid photo backdrop for crowds passing straight through. Spend ten quiet minutes on the steps on your way to the water, then move on once tour groups arrive."}]},
    "guatape/6": {"type":"museum","mins":2,"chapters":[{"t":"The house & the mission","s":"Before you step inside this 1994 timber-and-tile house on Calle del Recuerdo, inspect its front zócalo. Two regional figures stand side by side, a porter hauling a heavy load on his back and a flower carrier, to remember the days before mountain roads when porters carried food, timber, tools, and sometimes travellers over the ridges. Townspeople built this volunteer-run museum out of a plain fear that children would grow up beside a scenic lake knowing nothing about the streets underneath it."},{"t":"History of the collection","s":"Once the reservoir drowned farms and lower streets, residents began saving photographs and everyday household objects from life before the flood. In 1991 local teacher and historian Álvaro Idárraga founded the museum with eleventh-grade students from Institución Educativa Nuestra Señora del Pilar. Its traditional-style house went up in 1994 and reopened on 25 August 2017 after a municipal renovation. Idárraga also put the town's story into print, with books on Calle del Recuerdo and on all of Guatapé as a living museum."},{"t":"Reading the objects","s":"Look first at the pre-flood street photographs and ask inside for views of old Calle Vélez. In 2017 elderly residents confirmed that vanished street plan to a university researcher and placed old Calle Vélez right underneath today's lakeside promenade. Next, examine the nineteenth-century farm tools and the cases of pre-Columbian pottery from the valley's indigenous peoples, and ask where around the lake basin those artefacts turned up."},{"t":"Pacing your visit","s":"Half an hour inside is enough to take everything in, and the timber rooms offer welcome shelter if a rain shower rolls across the valley. Visit before you board a boat on the reservoir so you can picture the flooded landscape lying below the water. The real collection sits outdoors across Guatapé, so step straight back onto Calle del Recuerdo afterwards and look at the reconstructed zócalos with fresh eyes."}]},
    "jardin/0": {"type":"plaza","mins":2,"chapters":[{"t":"Reading the space","s":"Stand beside the fountain in Jardín's main square and take in the contrast straight away. Flowering trees, bright turquoise, red, and yellow colonial fronts, and busy coffee tables fill an easygoing open-air parlour, while directly overhead rises Giovanni Buscaglione's tall grey neo-Gothic basilica of raw hand-cut stone. Compare the modest house doors around the square with the huge stone doors of the church. Both the church interior and parts of the square suffered damage in August 2026, so plan on viewing the stonework from outside."},{"t":"History underfoot","s":"Around 1860 Indalecio Peláez and settler families crossed the mountains into this valley, helped by Father José María Gómez Ángel after he fled a general in Medellín. Named El Jardín in 1863, the town got its neat chequerboard street plan around this plaza in 1864. In 1918 parish priest Juan Nepomuceno Barrera launched a 1,680-square-metre stone church wildly out of scale for a small coffee town. Salesian architect Giovanni Buscaglione sent drawings from afar, while local master builder Ángel José Botero adapted the plans and ran the site himself."},{"t":"Facades & edges","s":"Step up to the basilica walls for hand-chisel marks across volcanic stone from Vereda Serranías bound with lime from Río Claro. Tradition says parishioners hauled blocks downhill as penance, and in 1927 two hundred men carried the German bell over the ridges by night. Begun on 20 March 1918, the doors opened in 1932, the main body finished in 1940, and twin towers rose by 1949. Made a national monument in 1985 and Minor Basilica in 2003, it endured a 1979 quake before the August 2026 tremor cracked walls without killing anyone."},{"t":"Light & street life","s":"Look down at the smooth river cobbles underfoot, repaved in 2017 using the original type of stones gathered from the Río Tapartó. Then wander past the cafés ringing the square and inspect the painted backs of their wooden chairs and leather stools. Local artists decorate them so every café keeps its own colours and patterns, and those bright seats soften a stern grey basilica into the most relaxed plaza in Antioquia."}]},
    "barichara/0": {"type":"plaza","mins":2,"chapters":[{"t":"Reading the space","s":"Stop at the western edge of Barichara before you start down the Camino Real, and watch your footing closely. These hand-laid yellow stone slabs are rough, uneven nineteenth-century stonework rather than smooth modern paving. On the first drop below town, notice how the trail descends the plateau rim in one clean, continuous cut, hemmed in by dry-stone walls above the dry scrub, cactus, and steep drop of the Suárez canyon."},{"t":"History underfoot","s":"Long before Martín Galeano and Spanish troops arrived in 1540, indigenous Guane footpaths linked plateau villages to the river and canyon. Spanish travellers kept the same lines because walkers and pack mules wanted a steady grade. German trader Geo von Lengerke arrived in Santander in 1852 to move tobacco and quinine bark towards the Magdalena River. In 1864 his firm won licences to repair and toll public roads, and paved old mule tracks like this one in stone before he died in Zapatoca in 1882."},{"t":"Facades & edges","s":"Examine the low border walls along the path. Every yellow stone stands upright purely by weight and careful fitting without a scrap of mortar, built to fence pack mules and livestock out of roadside crops. Look closely at the flat paving slabs under your boots for small shells and fossils left from an ancient seabed. Where the mule road meets the modern car road, compare the two. The old track follows the shape of the hillside while the highway slices straight across it."},{"t":"Light & street life","s":"Motor highways eventually drained trade from Lengerke's network, yet this roughly seven-kilometre route, about two hours one way, survived. Protected as national cultural heritage on 31 July 1998 with a 2015 management plan and a March 2026 draft update, it still demands regular upkeep. Heavy rain in October 2024 collapsed roughly 50 metres near a high viewpoint and prompted a closure and November inspection by a Culture Ministry engineer, though 2026 travel guides report the walk open again down to Guane."}]},
    "barichara/1": {"type":"architecture","mins":2,"chapters":[{"t":"Stand outside","s":"Pick any quiet lane in Barichara and pause beside one of the low whitewashed walls. At first glance these houses look neat and uniform, almost restrained. Then look down at the ochre dust on your shoes. Locals are nicknamed patiamarillos, yellow feet, after this exact earth, and every house on this block rose straight out of the same ground."},{"t":"Who built it & why","s":"Barichara began with a stone around 1702, when a farmer reported seeing the Virgin on a rock on Pedro Salgado's estate, an account a priest wrote down in 1704. Houses clustered around a modest earth chapel, and the parish won independence from San Gil in 1750. Anonymous builders called tapieros raised most of these homes from the late eighteenth century onwards because local soil cost nothing and neighbours could build together."},{"t":"Structure, materials & light","s":"Spanish colonists brought tapia pisada, rammed earth, to these hills. Workers dig local soil, dampen it lightly, and pack it inside a bottomless wooden frame with heavy timber mallets. One two-metre wall section takes roughly two hours to tamp solid. Fifty-centimetre walls slow the midday heat so rooms stay cool, while wide tiled eaves shield the clay from driving rain. Master builder Ramón Atuesta still keeps the craft alive, and tilemaker Nilson Romero has shaped clay roof tiles by hand for over thirty years."},{"t":"Details to notice","s":"Walk until you find a weathered flank where the limewash has flaked away. You can spot horizontal seams from each packed layer of yellow earth, stacked like cake, and vertical joints where builders unbolted and slid the timber formwork forward. Look down at the dressed stone plinth that lifts the wall clear of wet ground and rain splash. Preservation laws after Barichara became a national monument in August 1978, plus local heritage status in 2006 and national recognition in December 2021, kept the tapieros in steady work."}]},
    "barichara/2": {"type":"sacred","mins":2,"chapters":[{"t":"Approach & facade","s":"Stand on the far side of the main square and take in the Cathedral of the Immaculate Conception above the low clay roofs. If you can, come back twice. That rough-cut local yellow sandstone reads bright ochre in morning sun and deepens to warm terracotta before dusk. Notice how the eighteenth-century facade sits in front of an octagonal ribbed stone dome built more than a hundred and fifty years later."},{"t":"Faith, power & builders","s":"In Barichara, clay was for households and dressed stone was for God, a deliberate nod to the town's founding apparition rock. After winning parish independence from San Gil in 1750, Father José Martín Pradilla de la Parra launched this grand church around 1760. Local memory says he laid the first stone himself. Anonymous quarrymen worked for roughly twenty years, though completion is variously dated up to 1838. Between 1936 and 1940 Italian Salesian architect Giovanni Buscaglione raised the central nave and crowned it with the dome."},{"t":"Inside the space","s":"Give your eyes a moment as you cross the doorway into the cool stone hall. What carries those horseshoe arcades towards the gold-leaf high altar is the builders' boldest feat: ten monolithic sandstone columns, each hewn from one single block five metres tall and seventy centimetres wide. Painter Pedro Serrano recorded the hauling and raising of this stonework in two canvases. In the 1970s Father Jorge Gregorio Rueda stripped cement render from the interior walls so the bare sandstone could breathe again."},{"t":"Close-up details","s":"Step right up to any nave column and run your eye from floor to capital. You will not find a single horizontal joint anywhere on the shaft, because every column is one unbroken piece of plateau stone. Then tilt your head up past the arches to the exposed timber roof, and look back out to the front yard and steps altered in 1893. Those ten solid monoliths still show off the pride of a young parish that wanted to outshine San Gil."}]},
    "barichara/5": {"type":"sacred","mins":2,"chapters":[{"t":"Approach & facade","s":"Catch your breath after the steep cobbled climb to the northern edge of Barichara. Stand on the small square beneath the protected ceiba tree and look up at Santa Bárbara chapel. Its tall yellow-sandstone front and bell tower sit cleanly against the sky on the highest ground above the street grid. Santa Bárbara is invoked against lightning, so this exposed ridge made an obvious perch for her chapel."},{"t":"Faith, power & builders","s":"Local historians point to this hilltop as Barichara's earliest church and founding site. The round-arched sandstone chapel dates from around 1800, though its builder went unrecorded. By the 1970s it had fallen into poor repair until a presidential decree of 30 April 1976 financed its reconstruction. Right beside it, the much newer Park of the Arts opened in 1998, designed by Jairo Delgado Lerzundy in memory of his Barichara-born father to honour the town's anonymous stonecutters."},{"t":"Inside the space","s":"For now you can only view the chapel from outside. Good acoustics once made its nave a favourite room for concerts and exhibitions, until structural failure closed the doors in October 2022 and part of the roof collapsed in 2023. Events shifted to the Capilla de Jesús by the cemetery, and restoration remained unfinished in late 2026. Instead, step straight into the open-air stone amphitheatre and gardens of the Park of the Arts next door."},{"t":"Close-up details","s":"Before you wander the gardens, turn around on the chapel steps and look down over an unbroken sweep of clay roof tiles with the cathedral dome poking through. Then follow the narrow water channel through the park past twenty-two sandstone blocks carved in September 1998 by regional stonemasons and sculptors from eleven countries. Every piece was shaped so water flows right through it. From the far edge, take in the drop across the Suárez canyon."}]},
    "chicamocha/2": {"type":"plaza","mins":2,"chapters":[{"t":"Reading the space","s":"Walk onto this curved stone platform and you step straight into a crowd of thirty-five life-size bronze figures striding across the ridge. The platform measures fifty-five by twenty-two metres and traces the outline of a giant tobacco leaf pointed directly towards El Socorro, south of the canyon. That was the exact crop the Spanish Crown taxed and controlled, and the very town where Santander's 1781 uprising broke out."},{"t":"History underfoot","s":"In March 1781 Spanish officials posted new taxes in El Socorro, and Manuela Beltrán tore the royal edict down. Thousands of farmers, weavers, and small traders marched towards Bogotá under José Antonio Galán and Juan Francisco Berbeo. Outside the capital, Archbishop Antonio Caballero y Góngora signed an agreement that sent them home, then colonial authorities broke their word. Galán fought on until his execution in 1782. Writer Germán Arciniegas proposed this monument in 1987, and Manizales sculptor Luis Guillermo Vallejo cast roughly fifty tonnes of bronze with thirty assistants for the park's December 2006 opening."},{"t":"Facades & edges","s":"Walk right out to either end and look down the full length of the deck. That is the only angle where the tobacco leaf comes through clearly. Look closely at the nine women, seventeen men, and nine domestic animals. Vallejo modelled bare feet, plain clothes, and farm tools rather than generals in plumes. In the middle, heavy rocks seem to burst upward on metal rays to suggest a people boiling over."},{"t":"Light & street life","s":"Nothing about this monument pretends to be neutral. Pick out Manuela Beltrán ripping down the tax paper and Galán pushing forward at the centre. Then walk to the far end to find Berbeo slumped weeping on the ground beside the archbishop, who hides behind a mask and grips a crosier turned into an axe. Historians such as John Phelan have defended both men's roles, yet up here in the bright canyon wind the bronze asks you to take a side."}]},
    "chicamocha/3": {"type":"museum","mins":2,"chapters":[{"t":"The house & the mission","s":"When the midday sun beats down across Chicamocha National Park, step through these doors for cool shade and a story the wider theme park easily skips. Entry comes with your park pass. The regional park authority opened these rooms by 2009, shortly after the park launched in 2006, and archaeologist Gilberto Cadavid Camargo, who co-discovered Ciudad Perdida in 1976, led the research and mounted the collection."},{"t":"History of the collection","s":"Panachi markets the canyon as dramatic scenery, yet the Guane people lived, farmed, and travelled inside these steep walls for centuries. They grew cotton, maize, pineapple, and fique on the slopes and surrounding plains, and traded fine cotton cloth south to the Muisca, whose language shared roots with their own. In 1540 Captain Martín Galeano marched in from Vélez. Chief Guanentá, whose name stays on the province, resisted and by local tradition chose death over capture, while another leader, Chanchón, fought on. Warfare, forced labour, and introduced diseases devastated the population swiftly."},{"t":"Reading the objects","s":"Around seven hundred and fifty to eight hundred Guane pieces fill these cases. Look first for the small perforated clay discs, the spindle weights weavers used to spin cotton thread. Study the painted geometric pottery, then find the musical instruments, among them decorated maracas and a thirteen-bone panpipe from Oiba. Dry burial caves across the canyon preserved organic finds remarkably well; one cave discovered in 1939 yielded woven cloth and threaded needles dated to around 1160 to 1185, saved by archaeologist Justus Schottelius."},{"t":"Pacing your visit","s":"Take an unhurried half hour here while the canyon glare peaks outside. Keep the pottery shapes and geometric motifs in mind if you are also visiting Guane village, whose small museum holds another two hundred and fifteen vessels. Once you step back into the sunlight, walk to the rim and look across to the flat plain on the far side where those dry burial caves lie, and remember that the faint tracks across the cliffs were once everyday roads."}]},
    "chicamocha/6": {"type":"plaza","mins":2,"chapters":[{"t":"Reading the space","s":"Step onto the timber planks above the brown rush of the Chicamocha and pause for a moment in the valley heat. From bank to bank this suspension bridge jumps roughly ninety metres in one clear span, with no stone pier anywhere in the water to fight the flood. Looking up the steep gorge walls on either side, you immediately grasp why a town grew up down here at this single narrow river bottleneck."},{"t":"History underfoot","s":"In 1860 Santander's regional government awarded German entrepreneur Geo von Lengerke the concession for a dry crossing to speed his tobacco exports beyond the slow old rope pulley. Irish engineer David McCormick built the bridge with José María Durán and partly with prisoner labour, and it opened in 1864. Every loaded mule paid five centavos, remembered as Colombia's first road toll, until 1940. Local tales claim Simón Bolívar rode across, which is impossible because he died in 1830. Stories of a 1962 collapse confuse this crossing with Lengerke's nearby Puente Ruedas over the Río Suárez."},{"t":"Facades & edges","s":"Walk slowly from one shore to the other and examine the heavy stone and brick abutments at either end. Those pale towers and masonry bases are the oldest original fabric left on site, while the small stone tollhouses mark where muleteers paid their five centavos. Once modern roads pulled traffic away, the old cedar deck rotted. In 2017 and 2018 Los Santos and Jordán spent a hundred and fifty million Colombian pesos to repair the piers, tighten steel cables, and lay fresh nauno timber and canyon stone."},{"t":"Light & street life","s":"Stop halfway across and let your boots register the gentle sway of the cable-hung deck over the current. Lengerke turned a river gorge into a cash register that linked the Guanentá and Soto provinces, and according to local press the bridge gained national monument status in 2000. Before you leave the planks, crane your neck uphill towards Los Santos and trace the tight switchbacks of the old stone mule trail climbing out of the heat."}]},
    "cartagena/0": {"type":"fort","mins":2,"chapters":[{"t":"Strategic position","s":"Look up from the street before you start climbing San Lázaro hill, roughly forty metres high. You can barely tell where natural rock ends and sloping outer stonework begins. That was deliberate. Any enemy who hauled cannon onto this crest could shell walled Cartagena right below, so in 1647 King Felipe the Fourth ordered a fort on the summit. Walk straight to the top first and work downwards so the overlapping lines of fire make sense."},{"t":"Sieges, empire & labour","s":"Dutch engineer Richard Carr finished a tight triangular fort on the peak in October 1657, armed with fifteen cannons, a cistern, and quarters for about twenty-four men. French raiders took it in 1697, and Juan de Herrera y Sotomayor repaired the breaches. British Admiral Vernon stormed the slope in 1741 and failed. Between 1762 and 1769 Antonio de Arévalo, who spent forty-nine years fortifying Cartagena and died here in 1800, wrapped the lower slopes in seven batteries and tunnels. Enslaved Africans cut and hauled the stone."},{"t":"How the defences worked","s":"Every wall here exists to erase blind spots. While Carr's 1657 triangle held the crest, Arévalo jacketed the entire hillside in angled gun decks aimed at specific approaches, from beach and swamp to La Popa hill. Beneath the artillery, buried rainwater cisterns let the garrison wait out long sieges, and roughly six hundred metres of vaulted listening tunnels carried enemy footsteps and digging straight to the defenders' ears."},{"t":"Walk the ramparts","s":"Start inside the small summit triangle and spot its corner sentry boxes, the surviving core of Carr's fort. Drop down to the Santa Bárbara battery and sight along the gun openings pointed straight towards the white hilltop convent of La Popa. Inside the tunnels, ask a companion to walk ahead and whisper while you listen to the stone carry their voice. Some crisp masonry is twentieth-century repair: in 1923 a citizens' society stopped city officials quarrying the crumbling fort for street paving, and UNESCO listed the port and walls in 1984."}]},
    "cartagena/1": {"type":"fort","mins":3,"chapters":[{"t":"Strategic position","s":"Climb onto Cartagena's coral-stone ramparts and feel the sea breeze lift you straight above the traffic. Italian engineer Bautista Antonelli drew the master plan in 1595, and ramparts began rising in 1614 at the Santo Domingo bastion. By 1635 the circuit wrapped around Getsemaní as well, and work finished in 1796."},{"t":"Sieges, empire & labour","s":"Later military engineers such as Cristóbal de Roda, Murga, Juan de Herrera, and Antonio de Arévalo kept refining the circuit. French forces broke through once in 1697, and in 1815 Spanish general Morillo did not even try to smash the stone. He starved the city into surrender instead. Residents eventually grew tired of the cramped walls. Between 1883 and 1924 long stretches around Getsemaní and the market came down until the civic society founded in 1923 halted demolition and started repairs in 1924. UNESCO listed the walls in 1984."},{"t":"How the defences worked","s":"A flat wall leaves deadly blind spots at its base, so Antonelli's arrowhead bastions jut outwards to let gunners fire straight along every neighbouring flank. The low, thick, sloped masonry absorbs cannon shot far better than tall vertical walls. At the north-eastern shore between Santa Clara and Santa Catalina bastions, where heavy surf tore at the coast, Arévalo finished Las Bóvedas between 1789 and 1798: twenty-three bomb-proof barrel vaults behind forty-seven neoclassical brick arches, built for troops, rations, and gunpowder, with a seaward gun deck on top."},{"t":"Walk the ramparts","s":"Step right up to the weathered blocks and look closely; you can still spot brain coral and marine shells locked inside the limestone. Stand at the sharp tip of any bastion and look back along both walls to see the gunners' clear field of fire. At Las Bóvedas, once a nineteenth-century prison and now craft stalls, spot the marble Spanish royal coat of arms dated 1798 above the central arch, then climb onto the roof for the seaward gun openings. Near the clock tower, notice where the wall ends abruptly from the 1918 to 1924 demolitions."}]},
    "cartagena/2": {"type":"plaza","mins":2,"chapters":[{"t":"Reading the space","s":"Pause just outside the Puerta del Reloj before you cross under its arches. Two completely different centuries sit stacked on top of each other here. Below stands a squat colonial gate designed to funnel every traveller through one bridge and checkpoint; above rises a slender thirty-metre neo-Gothic clock spire built for a trading republic. Walk through the gate and bear left into Plaza de la Aduana, the widest open square inside the walls."},{"t":"History underfoot","s":"In 1601 a gatehouse and drawbridge crossed a water channel here where busy road traffic now rolls between the walled town and Getsemaní. Once the ramparts closed in 1631 this became the main land entrance. After French raiders damaged it in 1697, Juan de Herrera y Sotomayor rebuilt the portal between 1704 and 1738 with paired Tuscan columns and side vaults for an armoury and chapel, later cut open for pedestrians. A clock imported from the United States in 1874 ran for sixty-three years before the current Swiss movement arrived, and in 1888 self-taught local architect Luis Felipe Jaspe Franco raised today's octagonal four-faced spire."},{"t":"Facades & edges","s":"Look up at Jaspe's eight-sided tower and contrast its pointed windows with Herrera's heavy classical arch below. Inside Plaza de la Aduana, once the Crown's customs yard where cargoes were tallied and taxed, your eye goes straight to the ochre-yellow Casa del Marqués del Premio Real. That eighteenth-century merchant house sums up Cartagena's colonial grand style: carved stone doorway, carriage hall and ground-floor storerooms below, family rooms above, and stacked wooden balconies built for sea breeze and display."},{"t":"Light & street life","s":"Officials erected the statue of Columbus here on 12 October 1894 and tried renaming the square first for Columbus and later for President Rafael Núñez, yet locals never dropped the customs-square name. Whenever a heavy timber street door stands ajar around the plaza, glance straight down the shaded entry hall into the leafy patio behind. Almost every grand colonial house in Cartagena uses that exact straight-through plan to pull cool coastal air right through the building."}]},
    "cartagena/3": {"type":"architecture","mins":2,"chapters":[{"t":"Stand outside","s":"Cross to the shady side of Plaza de Bolívar and study the front of the Palacio de la Inquisición before you step inside. At first sight it reads like Cartagena's grandest private mansion rather than a courthouse and prison. Almost all the stone ornament gathers around that tall carved coral-limestone Baroque doorway, while the rest of the whitewashed front stays plain beneath long projecting wooden balconies."},{"t":"Who built it & why","s":"King Philip the Third established Cartagena's Holy Office by royal decree on 25 February 1610, the third tribunal in Spanish America after Lima and Mexico City, to police religious orthodoxy in a restless port full of ships and foreign traders. At first judges worked from two rented houses here, knocked down in 1630 after fortifications master Lucas Báez drew new plans. Over two centuries the court heard roughly eight hundred cases, mostly Portuguese merchants suspected of secret Judaism and residents accused of witchcraft. Between three and five people were executed; most were flogged. Independence closed the tribunal in 1821."},{"t":"Structure, materials & light","s":"Although the tribunal worked here for two centuries, the palace you see went up late, between 1770 and 1776, by an unrecorded builder. Built of stone, brick, lime plaster, and timber, it gives you the full late-colonial grand-house sequence: shaded entry hall, leafy courtyard, wide stone staircase, and breezy upstairs galleries. Step into the patio and feel how high ceilings and deep shade drop the Caribbean heat naturally. Cartagena's history museum has occupied the rooms since 1953, restored between 1997 and 2004 by Alberto Samudio Trallero and Fidias Álvarez Marín."},{"t":"Details to notice","s":"Before going in, look up at the scallop shell near the top of the carved limestone portal to spot the date 1770. Then walk along the outer wall to find the small denunciations slot, where informers could slip anonymous names inside unseen to trigger an arrest along Calle de la Inquisición. Upstairs in the tribunal rooms, read the exhibit labels with care, because many of the torture devices on display are modern reproductions."}]},
    "cartagena/4": {"type":"sacred","mins":2,"chapters":[{"t":"Approach & facade","s":"Pause on the plaza outside San Pedro Claver, just metres from the harbour wharves where slave ships once unloaded captives. Around the square, Edgardo Carmona's scrap-iron sculptures show street vendors, musicians, and everyday neighbours. Now step well back and look up at the church front. Its twin towers of bare coral stone skip decoration in favour of plain discipline, while the big dome rising behind them arrived nearly two centuries later, added from 1921 by French architect Gastón Lelarge."},{"t":"Faith, power & builders","s":"Jesuits reached Cartagena in 1604, opened a college from 1615, and moved onto this harbourside plot around 1618. When their growing wing crossed the line of the city walls and the king ordered it torn down in 1638, they settled the dispute by paying for a fresh stretch of rampart and two bastions. Pedro Claver lived inside this college and cared for enslaved Africans coming off the ships until his death in 1654. He never saw the current church, begun in 1695 and finished between 1716 and 1735."},{"t":"Inside the space","s":"After Spain expelled the Jesuits in 1767, the complex served as a hospital and army barracks where soldiers stabled horses inside the nave. Bishop Eugenio Biffi reclaimed it between 1884 and 1886, Claver was canonised on 15 January 1888, and Biffi returned the sanctuary to Jesuits from Panama in April 1896. Walk through from the church into the tree-shaded cloister behind it. Three storeys of coral-stone arcades and timber floors make these corridors noticeably cooler than the glare outside, conserved from 2000 under architect Germán Téllez."},{"t":"Close-up details","s":"Inside the sanctuary, walk up to the main altar to find the glass reliquary holding Pedro Claver's remains. Look up through the cloister trees to see how the stacked galleries turn a tight urban plot into a calm refuge. When you step back outside, stroll a few paces to the nearby San Ignacio bastion, the very piece of city fortification the Jesuits funded to end their seventeenth-century quarrel with the Crown."}]},
    "cartagena/5": {"type":"museum","mins":2,"chapters":[{"t":"The house & the mission","s":"Step off Plaza de Bolívar into the Zenú Gold Museum, compact, free, and comfortably cool. Long before gold arrived here, a 1630 colonial plan already showed this plot holding a two-storey masonry home belonging to town councillor Captain Diego de Matute. Banco de la República opened the museum on 27 March 1982 with seventeen hundred pre-Columbian pieces. After humidity and insects weakened the woodwork, around fifty specialists spent twenty-seven months restoring roughly a thousand square metres before reopening on 18 February 2023."},{"t":"History of the collection","s":"These small rooms trace six thousand years of people living between land and water on the flooded plains south of Cartagena. At the centre stands the Zenú civilisation. Rather than fighting seasonal floods, Zenú engineers dug vast networks of drainage canals and raised earthen mounds between them for homes and crops. That climate intelligence matches the restored colonial house itself, where courtyard shade and cross-breezes were brought back alongside discreet modern climate control."},{"t":"Reading the objects","s":"In the main Zenú gallery, pause over the canal map to see how drainage ditches fan out like fish bones from the river across the plain. Then lean in closely to the filigree gold ear ornaments. They look like delicate woven wire, yet Zenú goldsmiths copied basketry patterns straight into lost-wax moulds and cast them whole, alongside gold birds and wetland animals. Do not miss the ground-floor rainwater cistern built by Diego de Matute, where 2020 garden digs uncovered pre-Hispanic, colonial, and nineteenth-century household wares."},{"t":"Pacing your visit","s":"Save this museum for the bright hours before lunch, when the stone streets outside start to shimmer. You can see every case comfortably in forty-five minutes. Before you leave, glance up at the roof framing to spot pale new timbers spliced cleanly beside dark original beams beneath the relaid historic clay tiles. Then step back across Plaza de Bolívar to pair this visit with the Palacio de la Inquisición."}]},
    "cartagena/6": {"type":"museum","mins":2,"chapters":[{"t":"The house & the mission","s":"Pause right in the entrance doorway of Cartagena's Modern Art Museum and gauge the sheer thickness of the brick-and-mortar walls. These rooms were never built to hang canvases. The museum spans two buildings. The older one housed the port customs office in the seventeenth century. An extension followed in the nineteenth. Watch the depth of the doorways as you pass between the two. The walls frame the next painting long before you enter the room."},{"t":"History of the collection","s":"Artists created this museum to push back against a city treated purely as a colonial postcard. Drawing on a late-1950s Latin American collection assembled by OAS arts director José Gómez Sicre, Cartagena painter Enrique Grau revived the institution in 1972 with Alejandro Obregón, with Miguel Sebastián Guerrero as its first director. Architects Gastón Lemaitre and Manuel Delgado adapted the vaulted storehouse with a light hand, and the museum opened here in December 1979. In the 1980s it annexed the late-nineteenth-century warehouse next door, once used by Banco de la República to store salt sacks."},{"t":"Reading the objects","s":"The collection holds about four hundred and forty works, anchored by twentieth-century Caribbean painters. Put a canvas by Obregón beside one by Grau: stormy skies and restless brushwork on one side, calm rounded figures on the other. Look up at the massive brick arches and heavy timber beams that barely changed since harbour days. Gabriel García Márquez was a regular friend of the house, a connection the museum plans to mark in 2027 on the centenary of his birth."},{"t":"Pacing your visit","s":"Late afternoon opening hours make these cool stone vaults an ideal shelter when the sun beats hard on the cobbles outside. Give the architecture half your attention. Walk all the way to the rear rooms to see how close the San Ignacio bastion sits behind the building, where moored vessels and harbour water once came right up to these masonry walls."}]},
    "cartagena/8": {"type":"sacred","mins":3,"chapters":[{"t":"Approach & facade","s":"Look out from the terrace of Convento de La Popa and the whole geography of Cartagena finally clicks into place. You are standing on the city's lone hilltop, roughly a hundred and thirty-nine metres above sea level, though local accounts often put it near a hundred and fifty. Sailors called this ridge La Popa, the stern, because its silhouette looked like the back of a ship from offshore. From here, the walled centre, Castillo de San Felipe below, mangrove lagoons, inner bay, and tower-packed sandbar of Bocagrande open like a map."},{"t":"Faith, power & builders","s":"Augustinian tradition says friar Alonso de la Cruz Paredes saw a vision of the Virgin in Ráquira asking for a hilltop church beside the sea. When he climbed here, he found enslaved Africans and indigenous residents worshipping a goat spirit. He hurled the goat off the cliff, and their leader, Luis Andrea, died inside an Inquisition cell. A wooden-and-palm chapel stood by 1607 after friar Vicente Mallol preached on the ridge, and wealthy Neapolitan Fabricio Sánchez funded the stone convent built roughly between 1608 and 1612 for a reported fifteen thousand ducats."},{"t":"Inside the space","s":"Step off the breezy terrace into the convent and the mood turns inward at once. Everything gathers around a small flower-filled courtyard ringed by two storeys of arcades built for quiet retreat. Pirates once raided this hilltop because it looked like a fortress from the bay, and armies later billeted troops here; Simón Bolívar stayed inside, and local lore claims a cannonball fired from San Felipe grazed past his head. Left vacant after the friars departed in 1822, the ruins were returned by the departmental government in March 1961 and restored by 1963."},{"t":"Close-up details","s":"Inside the cloister, compare the stout, wide stone arches on the ground floor with the lighter timbered galleries upstairs, and spot the central stone well that caught precious hilltop rain. Step into the chapel to see Cartagena's patron saint, the Virgin of La Candelaria, set on the gilded altar; Pope John Paul the Second canonically crowned her on 6 July 1986. Back on the terrace, find the cliff drop called Salto del Cabrón, the goat's leap, and remember the older sacred site the friars displaced."}]},
    "cartagena/9": {"type":"plaza","mins":2,"chapters":[{"t":"Reading the space","s":"Claim a patch on the wide church steps of Plaza de la Trinidad and watch how Getsemaní works. Nothing here was designed to impress royal officials. While the walled centre across the old drawbridge belonged to grand two-storey merchant mansions, this quarter was built for working neighbours. Small single-storey homes open straight onto the flagstones, so the plaza acts as the shared sitting room those houses lack indoors."},{"t":"History underfoot","s":"Named after the biblical Garden of Gethsemane, this neighbourhood began as an outlying island of blacksmiths, carpenters, sailors, free Black families, and enslaved people. It gained its own defensive ramparts by 1635 and its parish church, La Trinidad, was authorised in 1642 or 1643. On the night of 10 November 1811 residents rallied right here and marched armed into the old town the next morning to force full independence from Spain. Mixed-race master blacksmith Pedro Romero led the crowd, though his name never made the declaration; when Spanish troops returned in 1815, he fled to Haiti and died of hunger."},{"t":"Facades & edges","s":"Look behind you at the yellow facade of La Trinidad church: one plain single tower, thick masonry, and almost zero ornament. Along the edge of the square, pick out the bronze sculptures of Pedro Romero raising a fist beside fellow artisans; his face had to be invented because the only surviving portrait is too stained to decipher. Wander onto Calle de la Sierpe or Callejón Angosto afterwards and compare the narrow doors with the oversized street windows cut to pull in sea breezes and let neighbours talk across the sill."},{"t":"Light & street life","s":"Between 1883 and the 1920s the city tore down most of Getsemaní's walls to open a road to the mainland and build a market. Today boutique hotels and rising rents are squeezing older families out, though faded workshop signs and open family doorways still hold their ground between hostels. As dusk settles, children, food carts, chess boards, and street musicians spill across the paving, and two competing Cartagenas share the same warm stones."}]},
    "rosario/3": {"type":"fort","mins":2,"chapters":[{"t":"Strategic position","s":"Hold onto the rail as your launch threads the tight slot of Bocachica, literally small mouth, at the southern entrance of Cartagena Bay. Even from a bouncing bow, the naval logic jumps straight out at you. The bay once had two entrances, which stretched defenders too thin. In the eighteenth century Spanish engineers blocked the wider Bocagrande channel with a submerged stone wall and forced every deep-draught ship through this single narrow strait."},{"t":"Sieges, empire & labour","s":"British Admiral Vernon forced this passage in 1741 and wrecked the earlier forts, so the Spanish Crown ordered stronger replacements. Two engineers argued fiercely over the design. Ignacio Sala wanted a fort on the hill, while Juan Bautista Mac Evan insisted on heavy cannon right at the waterline. Mac Evan won the debate, then died before construction began, so Antonio de Arévalo started Fuerte de San Fernando on Tierra Bomba on 12 March 1753 from plans by Mac Evan and Lorenzo de Solís, and finished it in 1759."},{"t":"How the defences worked","s":"Look at both banks together to see the artillery trap. On the right as you leave the bay, San Fernando curves like a horseshoe so its steady row of gun openings could track passing warships all the way through the narrows. Opposite sits San José, first built by Juan de Herrera between 1714 and 1725 and rebuilt by Arévalo between 1759 and 1779. Almost flush with the sea, San José fired flat across the waves to smash wooden hulls right at the waterline. No major hostile fleet ever tested them again."},{"t":"Walk the ramparts","s":"From the water, trace San Fernando's curved stone parapet on your right and low-slung San José on your left. Picture wooden warships caught in crossfire with no sheltered side. Around 1810 San Fernando held independence leaders as prisoners, before both forts fell into ruin until Cartagena's civic preservation society restored them. If your boat lands at San Fernando, walk round to the landward side to inspect its defensive ditch and two heavy bastions known as the King and the Queen."}]},
    "santa-marta/0": {"type":"architecture","mins":3,"chapters":[{"t":"Stand outside","s":"Step back onto Plaza de Bolívar and look up to the small corner watchtower perched on the roof of this whitewashed colonial house. That lookout tells you what this building really was before it ever held gold: a merchant's residence that doubled as a harbour post. From up there, officers could spot incoming ships well before they reached the beach and watch every crate come ashore."},{"t":"Who built it & why","s":"Merchant brothers Domingo and José Nicolás Jimeno built this two-storey house around 1730. Old tales tied the plot to city founder Rodrigo de Bastidas or a 1530 governor's home, yet excavations between 2010 and 2014 found nothing older than 1730. Instead they uncovered the house well, drains, broken crockery, a shoe buckle, and an old toothbrush. In 1817 magistrate Lázaro María de Herrera y Leyva expanded the upper floor and painted it green, which earned it the nickname Palacio Verde, before Spain installed the royal Customs House here in August 1819."},{"t":"Structure, materials & light","s":"Everything in the layout follows the coastal climate. Ground-floor rooms handled street trade and cargo, the upper storey caught sea breezes for family living, and deep projecting timber balconies shaded both the lime-washed walls and the pavement below. After later lives as consulate, United Fruit Company store, hotel, and bank, the house became a national monument in March 1970. Banco de la República opened the Tairona Gold Museum here in 1980, and between 2010 and 2014 crews stripped modern cement, restored lime plaster and handmade tiles, added a lift, and reopened in October 2014."},{"t":"Details to notice","s":"Inside, glance up at the ceiling structure to spot salvaged historic beams paired alongside fresh matching timber. Use the bright galleries as your primer before heading into the Sierra Nevada for Teyuna. They trace goldwork, ceramics, and stone carving from the Nahuange period, 200 to 900, through Tairona society, 900 to 1600, and into living indigenous communities. Then climb to the western wing upstairs: gravely ill Simón Bolívar stayed here from 1 to 6 December 1830, and his body returned to lie in state here from 17 to 20 December."}]},
    "santa-marta/1": {"type":"architecture","mins":3,"chapters":[{"t":"Stand outside","s":"Five kilometres outside Santa Marta beside the Manzanares river, Quinta de San Pedro Alejandrino brings four centuries of buildings together inside a dry tropical forest botanical garden. Before you treat it purely as a shrine, picture it as a working estate. In Simón Bolívar's final days, the low yellow farmhouse sat beside rum stills and sugar mills turning cane into molasses and blocks of panela, shaded by old tamarinds, a ceiba, and a wide samán tree."},{"t":"Who built it & why","s":"Cathedral canon Francisco de Godoy y Cortesía founded the estate on 2 February 1608 as La Florida San Pedro Alejandrino. It changed hands fifteen times before wealthy Spanish merchant Joaquín de Mier expanded its eighteenth-century sugar mill, distillery, and storerooms. Having resigned power and hoping to sail for Europe, Bolívar arrived too ill to travel on, and De Mier offered him rooms on 6 December 1830. On 10 December Bolívar signed his will and final plea for unity; he died on 17 December around one in the afternoon."},{"t":"Structure, materials & light","s":"Two opposite ways of remembering share these grounds. After De Mier died in 1861 the farm slipped into neglect until the department of Magdalena bought two hundred hectares in 1891, later protected as a National Historic Monument in 1959. The low colonial farmhouse keeps Bolívar's deathbed on a plain human scale. At the far end of a long formal esplanade rises the gleaming white Altar de la Patria, designed by Gustavo Santos Caballero and directed by Colombian-Cuban architect Manuel Carrerá between 1930 and 1942 to turn a lonely death into state ceremony."},{"t":"Details to notice","s":"Inside the main house, find the bedroom clock whose hands were stopped at one in the afternoon, the hour Bolívar died. Then walk through the mill and distillery to trace cane from juice to sugar and rum. Out on the esplanade, stand at the far end to see how trees and paving pull your eye straight towards Pedro Ricci's doorway relief and the Carrara-marble sculptures inside by Augusto Rossi and Ermenegildo Luppi after Pietro Tenerani's 1845 sketch. Save time too for the 1980 Plaza de Banderas and the contemporary art museum opened in July 1986 from painter Armando Villegas's idea."}]},
    "santa-marta/2": {"type":"sacred","mins":3,"chapters":[{"t":"Approach & facade","s":"Stop in the open square and look across at the plain whitewashed front of Santa Marta's cathedral. It feels dramatically oversized for the compact colonial town around it, and that was the point. The Spanish Crown wanted an unmistakable stamp of royal and religious authority in a smuggler-ridden port backed by mountains Spain could not subdue. Count the towers before you go inside: one lone side bell tower with a distinctive Byzantine-style dome stands where early drawings promised two."},{"t":"Faith, power & builders","s":"Pirates and earthquakes between 1749 and 1752 wrecked Santa Marta's earlier cathedral, so the king authorised a replacement in 1753 after engineer Manuel Hernández judged repair hopeless. Two early plans failed, until military engineer Juan Cayetano Chacón arrived in 1766, drove timber piles into the soggy subsoil, built a lime kiln, and laid the first stone on 8 December 1766. Cash ran dry in June 1768. A tax on every bottle of liquor later helped Antonio de Narváez y Latorre resume work in 1778 with a simpler single-tower scheme, and architect Antonio Marchante finished the masonry in September 1794."},{"t":"Inside the space","s":"Cross the tall classical doorway into the cool white nave at the heart of the old grid. Thick white masonry, heavy piers raised before funds ran out in 1768, and round arches from Chacón's original 1766 design give the hall a quiet military sobriety. It survived rough times: troops fought right inside this nave during nineteenth-century civil wars, and by 1860 the building stood in terrible shape. Named a minor basilica in 1930, the cathedral became a protected national heritage monument on 15 December 2021."},{"t":"Close-up details","s":"Back outside, look beside the main doorway for the tall flat pilasters and curved scroll buttresses that Marchante added after taking charge in January 1790, details absent from Chacón's 1767 drawings of twin bulbous facade towers. Inside, seek out two graves tied to the city's story: the tomb of Rodrigo de Bastidas, who founded Santa Marta in 1525, and the vault where Simón Bolívar's remains rested for twelve years from 1830 until their transfer to Caracas in 1842."}]},
    "santa-marta/3": {"type":"plaza","mins":2,"chapters":[{"t":"Reading the space","s":"Start walking the compact grid between Santa Marta's bay and the cathedral once the afternoon glare drops. What strikes you right away along Carreras 2 and 3 is the calm underfoot: continuous paving links the seafront, squares, and lanes into an almost car-free stroll. At the centre sits Parque de los Novios, officially Parque Santander, a formal green pocket surrounded by dining tables."},{"t":"History underfoot","s":"This square is much younger than the colonial lanes around it. It began as a drained lagoon used as the city's meat and public market, Placita Vieja de Mercado. During the late banana-export boom of 1927, a civic beautification board cleared it for a classical square designed by G. Carpentier around an octagonal central bandstand. First called Parque Bastidas, it took General Santander's name in the 1930s when his bronze statue arrived. Evening band concerts in the 1940s drew courting couples and stuck it with its nickname as the lovers' park."},{"t":"Facades & edges","s":"Stand beside the octagonal bandstand and face the colonnaded Palace of Justice to see how closely their classical lines answer each other, a snapshot of 1920s banana-boom confidence. Find Santander's bronze and the bust of President Manuel Murillo Toro, who once ran a newspaper here. Then wander the lanes towards the cathedral to read two hundred and fifty years of fronts, from mid-eighteenth-century Casa de Madame Agustín with its wide wooden balconies to taller house fronts dressed in moulded plaster around 1900."},{"t":"Light & street life","s":"By 2000 many downtown houses sat empty or worn out, so the Ministry of Culture made Santa Marta one of three pilot cities for historic renewal. Architect Carlos Cabal's winning plan pedestrianised Carreras 2 and 3 from 2008, and restaurants filled the restored houses around 2010. By dusk, tables spill out across Parque de los Novios until the whole centre feels like one open-air dining room. Enjoy two unhurried hours around these lively central blocks, and keep clear of poorer outlying districts after dark."}]},
    "ciudad-perdida/0": {"type":"ancient","mins":3,"chapters":[{"t":"Arrival & setting","s":"Pause on the forest ridge above the Buritaca valley and take in what lies beneath your boots. One hundred and sixty-nine circular stone terraces step along this narrow mountainside across roughly thirty-three hectares, with more than two hundred structures in all. The largest linked platforms on the crest create over three thousand square metres of built flat ground. The light timber-and-palm houses vanished long ago; the true monument is the reshaped ridge itself."},{"t":"Society & ritual","s":"Archaeologist Santiago Giraldo showed in 2010 that the earliest dwellings rose at the northern end around 650 during the Neguanje period, though most visible stonework dates between 1200 and 1600, with the broad central terrace finished last. In the sixteenth century perhaps fifteen hundred to two thousand Tairona lived here and likely led around twenty-six neighbouring settlements, with each stone ring supporting a round house or ceremonial hall. Warfare and epidemics emptied the ridge after the 1599 to 1600 uprising. After looters from the Sepúlveda family found the stairs in the 1970s, archaeologists Luisa Fernanda Herrera and Gilberto Cadavid hiked in with Bernardo Valderrama and Álvaro Soto in 1976, and over a hundred workers cleared the site through 1986."},{"t":"Stonework & alignment","s":"Heavy mountain rain would wash ordinary earth terraces straight down a sixty-per-cent slope, so the Tairona engineered the hillside using tierra armada, reinforced earth. They cut into the ridge and built mortarless dry-stone retaining walls, then locked taller walls above one metre with courses of wider tie-slabs to stop landslides. Flat flagstones shed runoff swiftly into buried stone drains so water never pools inside the platforms. Giraldo describes an open settlement built for constant movement along single-file stairs and lanes."},{"t":"Among the stones","s":"Crouch below any tall retaining wall to spot the small chinking stones wedged tightly between broad flat slabs keyed back into the earth. On the grassy decks above, trace the smooth circular stone rings set flush into the turf where round wooden walls stood dry above the mud, and follow the narrow stone channels that still carry mountain storms cleanly away. In the Piedras sector, look closely at how Tairona builders folded massive natural boulders straight into walls, paving, and stone seats. Opened to visitors in 1981 and closed only briefly from 2003 to 2005 after a guerrilla kidnapping, Teyuna still works exactly as its engineers planned."}]},
    "ciudad-perdida/1": {"type":"ancient","mins":3,"chapters":[{"t":"Arrival & setting","s":"Stand at the foot of the climb beside the Río Buritaca at around nine hundred metres and look straight up into the green slope. Roughly twelve hundred moss-slick Tairona stone steps rise directly from the river to the first terraces of the north sector, Teyuna's oldest quarter. Built alongside the terraces mostly between 1200 and 1600 on hillsides pitching up to sixty per cent, this climb takes forty to sixty steady minutes."},{"t":"Society & ritual","s":"This staircase was Teyuna's front door. Similar stone flights linked houses, plazas, and farm plots across the ridge, then continued outwards as paved roads all the way down to the coast to tie mountain towns and sea into one network. Centuries later these very steps drew the outside world back. One story tells of looters shooting a wild turkey that tumbled onto the stonework. When the first archaeologists marched three days in 1976, crossed the river on a rope, and stepped onto this climb, their guide warned that hell began here, a nod to El Infierno, the looters' grim name for the ridge."},{"t":"Stonework & alignment","s":"Look closely at the width and engineering as you climb. This staircase works as a gate without a door. Too narrow for two people side by side, it forced everyone into single file in plain view of lookouts on the terraces above. That let Teyuna defend itself without perimeter walls. At the same time, those keyed stone slabs armour the steep hillside so tropical downpours cannot scour gullies into the mud, and stacking tight staircases across the site saved every scrap of flat ground for housing."},{"t":"Among the stones","s":"Watch the treads closely under your boots: every stone step is shallower than a modern foot. Keep your hands free and take extra care coming back down on tired knees. Step sideways rather than facing straight ahead. Higher up, look where a staircase meets a retaining wall and notice how the step slabs lock straight into the masonry because both were built together as one piece. Crews cleared these flights from 1976 for the park's 1981 opening, and around twenty thousand walkers climbed them in 2016 alone. Pause for breath on the first north-sector terraces, where excavations found Teyuna's earliest houses."}]},
    "tayrona/1": {"type":"landmark","mins":2,"chapters":[{"t":"Scale & first view","s":"Climb straight up to the wooden hammock hut on top of the granite point and turn slowly in a full circle. Thick green forest presses down behind you, while the open Caribbean stretches out ahead. Two curved sandy bays bend away on either side of the rock. Watch the water for a minute and you will see how the headland splits the swell. Often one bay stays calm enough to wade in while heavy surf pounds the other."},{"t":"How the landscape formed","s":"Look down at the narrow tongue of sand beneath your feet. That slender bridge is what ties this hard rocky outcrop to the mainland. Tough headland granite held out against the Caribbean waves while loose sand piled up quietly in its shelter. That slow trap of rock and sand turned one continuous stretch of shoreline into twin coves, shaded along the back by neat lines of coconut palms."},{"t":"People and the landscape","s":"To the four Sierra peoples, this headland is Mutuateizhaka Teluama, home to Father Teluama and the spirits of thunder and lightning who guard the sea and burn away bad thoughts. Roughly two kilometres up the hill lies Pueblito, or Chairama, a Tairona town of around two thousand residents occupied from roughly 350 to 1600. This cove was its coastal doorway for fish, salt, and canoes. Today Pueblito stays closed to visitors, since indigenous authorities keep it as a living site of offerings."},{"t":"Experiencing it","s":"Tayrona became a national park on 31 August 1964, confirmed in 1969 across more than nineteen thousand three hundred hectares. Early settlers soon arrived to cook meals and sling hammocks for backpackers, and a private concessionaire has run many park services since 2005 alongside local families who kept their spots. Before you swim, check the flags. Stay inside the bays, never around the point, and stay dry if red is flying. Near the inland trail, look for flat stones bedded in the earth from the old road to Pueblito."}]},
    "barranquilla/4": {"type":"plaza","mins":2,"chapters":[{"t":"Reading the space","s":"Stand at a street corner in El Prado and glance down the wide, shaded avenues. These streets break sharply from downtown Barranquilla's grid. American developer Karl Parrish rotated the entire plan twenty-two degrees north-east so every boulevard faces straight into the Caribbean trade winds. Stand along an avenue at midday in January or February and you can feel that breeze funnel down the block, cooled another degree or two by mature trees."},{"t":"History underfoot","s":"In 1920 Barranquilla was flush with port money, and wealthy families wanted fresh air away from the crowded centre. On 12 March 1920 Karl Parrish and landowner Manuel de la Rosa began laying out a garden suburb across roughly one hundred and thirty hectares, more than half the size of the existing city. German, Italian, and local merchant families bought early plots. Later, richer households moved further north and many villas became offices and schools. National heritage status in 2005 left a tricky question: how do you maintain giant houses once large families move out?"},{"t":"Facades & edges","s":"Pick a single villa as you walk and count the styles squeezed onto one plot. You might spot Moorish arches beside Italian columns, a northern pitched roof, or crisp Art Deco corners. The owners built whatever fantasy took their fancy. Yet look past the decoration at the porches. Almost every house relies on the same deep, breezy veranda to cut the glare and handle coastal heat, which replaced dense colonial blocks with detached houses set in gardens."},{"t":"Light & street life","s":"Step through the doors of Hotel El Prado, listed as heritage since 1982. Commissioned by Parrish and Gregorio Obregón Arjona and designed by American architect Burdette Higgins, it rose between November 1927 and February 1930 for six hundred thousand gold pesos. As Colombia's first international tourist hotel, all forty rooms had private baths and telephones, and archives list film stars, singers, and Pelé among its guests. Walk into its horseshoe courtyard to see every room turn inward towards the arcaded shade and semi-Olympic pool."}]},
    "barranquilla/5": {"type":"sacred","mins":2,"chapters":[{"t":"Approach & facade","s":"Stop out on Plaza de la Paz first and take a long look at Cathedral María Reina from across the open square. People here argue over this building all the time. In 2025 a local writer even compared it to an aircraft hangar and wished for another church as cathedral. That blunt disagreement is the best reason to pause outside, study its stark late-modernist lines, and then go indoors to make up your own mind."},{"t":"Faith, power & builders","s":"When booming Barranquilla outgrew downtown San Nicolás, Italian exile Angiolo Mazzoni del Grande drew a huge 1955 plan with a ninety-six-metre bell tower and fifty-three-metre naves. Costs halted work in April 1957, so Medellín firm Vásquez y Cárdenas stepped in during 1958, dropped the tower, and brought the nave down to thirty-eight metres. Work ran from 5 December 1955 to 21 August 1982, helped by parish bingo nights. Mass began in 1980, and Pope John Paul II visited on 7 July 1986."},{"t":"Inside the space","s":"Step just past the main doors and let your eyes follow the walls. Shaped like a vast bell, the ninety-two-metre nave narrows steadily towards the altar and seats four thousand worshippers in one undivided room. That layout fits the 1960s Church's push to bring congregations closer to the liturgy. Overhead, Bogotá engineer Guillermo González Zuleta spanned more than three thousand square metres with exposed concrete hyperbolic paraboloid roof shells. Look high up the walls for triangular vents built to pull air through without mechanical cooling."},{"t":"Close-up details","s":"Walk slowly down the centre aisle over the broad black-granite cross set into the floor. Ahead looms Rodrigo Arenas Betancourt's bronze Cristo Libertador Latinoamericano, sixteen metres tall, seven metres wide, and sixteen tonnes heavy. Darío Montoya cast it in 1982 partly from bronze keys and padlocks gathered across Colombia. Christ rises from the sea above three men who represent Latin America's three roots. Around you, catch Mario de Ayala's seven diamond-shaped stained-glass windows and twin sixteen-metre mosaics built from roughly four hundred thousand pieces of Italian glass and gold leaf."}]},
    "barranquilla/6": {"type":"museum","mins":2,"chapters":[{"t":"The house & the mission","s":"Before you step inside, walk slowly across the road and keep your eyes on the front wall. The Museo del Carnaval sits behind coloured rotating panels that shift hue with every step you take, a direct nod to Venezuelan artist Carlos Cruz-Diez. Designed by KGR Proyectos under Adriana Camargo and Andrés Moser, this four-storey, one thousand six hundred and forty-five square metre concrete building opened in December 2019 beside the Casa del Carnaval, funded by the city and carnival foundation for roughly eleven thousand million pesos."},{"t":"History of the collection","s":"Notice the neighbourhood around you, because this address is deliberate. You are in Barrio Abajo, the historic working-class quarter where traditional dance troupes actually began. Carnival's oldest troupe, Congo Grande, was founded right here back in 1875. Carnival swallows the streets for four noisy days and then vanishes. Rather than tuck a museum near the tourist hotels, the founders placed it where rehearsals happen so the festival's memory stays anchored among the people who make it."},{"t":"Reading the objects","s":"The galleries climb storey by storey. Start on the ground level with world carnivals and the year's winning float, then head up to the queens' gowns since 1955. Compare a 1950s dress with a recent creation to trace the leap from ball gown to theatrical stage costume. Higher up you meet drums, masks, and dances built from African, indigenous, and European roots. Memorise two congo masks, such as the bull and the tiger, so you can hunt for them live on Vía 40."},{"t":"Pacing your visit","s":"Give yourself one focused hour here before you plunge into the street crowds, and Sunday's parade will turn from loud colour into choreography you can actually follow. Save ten quiet minutes at the top to step out onto the rooftop terrace. From up there, look down across the low-rise roofs of Barrio Abajo and take in the everyday quarter that powers Colombia's biggest party."}]},
    "villa-de-leyva/0": {"type":"plaza","mins":2,"chapters":[{"t":"Reading the space","s":"Walk down to one of the lower corners of Plaza Mayor and look back across the stone. The ground tilts noticeably downhill, and the white rooflines step steadily down with the slope. At roughly fourteen thousand square metres, this is Colombia's largest paved square, yet it holds only a modest central stone fountain and a parish church. Because the surrounding houses stay two storeys low, open sky and dry hills fill the frame where tall spires sit elsewhere."},{"t":"History underfoot","s":"Hernán Suárez de Villalobos signed the town charter on 12 June 1572, and settlers named it after royal president Andrés Díaz Venero de Leyva in Bogotá. No surviving record explains why a small frontier town marked out such a huge square. Wheat brought a century of wealth until worn-out soil and a 1691 blight broke the harvests. Inside the church, the First Congress of the United Provinces of New Granada opened on 4 October 1812 and elected Camilo Torres president, and Antonio Nariño died in town in December 1823. Long poverty preserved the streets until national monument status arrived on 17 December 1954."},{"t":"Facades & edges","s":"Stand by the central fountain and turn a full circle. Lime plaster, clay roof tiles, and wooden balconies repeat around all four sides, with joinery rooted in Moorish craft brought from Spain. On the east side, step inside the parish church of Nuestra Señora del Rosario, built between 1608 and 1665. Behind its plain whitewashed stone walls wait a single nave, four pillars, gilded baroque altarpieces, and colonial paintings attributed to Gregorio Vásquez de Arce y Ceballos and Jerónimo Acero."},{"t":"Light & street life","s":"Watch your step on the rough local cobbles. They look centuries old, though workers actually relaid them in 1967 and 1968, and their uneven edges make it impossible to hurry. Come twice if you can. At first light the vast square feels almost empty and silent. Return at dusk when locals gather along the church steps, or visit in August when kites from Colombia and abroad fill the sky above the stones."}]},
    "villa-de-leyva/1": {"type":"architecture","mins":3,"chapters":[{"t":"Stand outside","s":"Pause a few paces back on the open ground outside town before you walk through the doorway. Casa Terracota looks less like a conventional house and more like a giant baked clay pot that grew out of the valley floor. People often mention Gaudí at first glance, yet that shortcut misses what is really going on here. This two-storey, five-hundred-square-metre home with a roof terrace is a working structural experiment built without a gram of concrete or steel rebar."},{"t":"Who built it & why","s":"Architect and potter Octavio Mendoza Morales started here in July 1999 after his niece asked whether you could build an entire house from baked clay. With simple farm tools and no heavy machinery, he shaped more than four hundred tonnes of local soil right under his feet and finished the main structure in 2016. Curious passers-by kept wandering straight inside, sometimes catching him in the shower, so he built a smaller house next door and opened this one to visitors. He calls it the world's largest piece of pottery and argues fired earth makes real sense in wildfire-prone places."},{"t":"Structure, materials & light","s":"Firing the house was the real puzzle, since you cannot put five hundred square metres inside a pottery kiln. Sun and wind only dried the raw clay layers. Mendoza built portable temporary kilns around each section and fired the walls room by room with coke coal rather than wood charcoal. Each section burned and cooled slowly over weeks until seven to ten centimetres of hard terracotta encased a core of unfired raw earth. On chilly valley nights, those thick walls release afternoon warmth back indoors."},{"t":"Details to notice","s":"Walk slowly from room to room and search for a straight line or a right angle. Mendoza worked hard to banish both. Beds, tables, shelving, vaults, stairs, and kitchen counters flow straight out of the walls as one continuous ceramic vessel. Press your palm against a wall in late afternoon to feel the stored heat. Step into the bathrooms too, where bright shards of glazed tile stand out against the warm matte brown clay, and spot newer glass and metal lamps he still adds to keep the house deliberately unfinished."}]},
    "villa-de-leyva/3": {"type":"sacred","mins":2,"chapters":[{"t":"Approach & facade","s":"Look around at the dry hills seven kilometres past Ráquira before you enter La Candelaria. Locals still call this valley the Desert, an old monastic word for a quiet retreat far from town. Notice how blank the monastery's outer walls are. The builders turned their backs on the valley on purpose, using plain whitewashed stone to shut out distractions and fold daily life tightly inward."},{"t":"Faith, power & builders","s":"In 1595 a solitary penitent named Juan Rodríguez settled here to pray alone. Within two years ten companions had joined him, and some lived in caves around a modest chapel to the Virgin of Candelaria. By 1604 they asked the archbishop for a stricter rule. On 12 August 1604 Friar Mateo Delgado took the Augustinian Recollect habit and founded the order's first house in the Americas. The original convent rose between 1604 and 1611, joined the Spanish branch in 1629, expanded its church around 1652 to 1660, and earned its own province in 1666."},{"t":"Inside the space","s":"Step into the main cloister and pause right at the threshold. You feel the temperature drop straight away as you leave the bright flower-filled garden court for the cool depth of the shaded arcade. Round arches rest on sturdy stone columns around two courtyards so friars can walk and pray under midday highland sun without ever stepping outside. This is still an active novitiate where friars live today, so you tour its quiet rooms with a guide."},{"t":"Close-up details","s":"Follow the large canvases along the cloister walk that tell the life of Saint Augustine scene by scene. Inside the church, look for the painting of the Virgin of Candelaria that gave the monastery its name. In the small museum, between three and six works attributed to colonial master Gregorio Vásquez de Arce y Ceballos survive under tight security from a collection once recorded at fifteen. Ask to inspect a bare friar's cell, then walk the outdoor path to the first hermits' cave and set its rough shelter against the neat lines of the cloister."}]},
    "villa-de-leyva/4": {"type":"sacred","mins":2,"chapters":[{"t":"Approach & facade","s":"Stand outside Santo Ecce Homo in the dry countryside twenty-five minutes from Villa de Leyva and look at the stone walls. Everything here came straight off the valley floor. Arrive late in the afternoon once the tour vans leave, when low sun slips into the stonework and gives this lone Dominican convent the quiet, mild refuge its founders wanted for older and worn-out friars."},{"t":"Faith, power & builders","s":"This convent began with one tiny painting of Christ. Family lore claims soldier Juan de Mayorga took it during the 1527 sack of Rome before his descendants hung it in a local chapel. In April 1600 Catalina dreamed Saint Bartholomew asked for a convent here, so her brother Juan de Mayorga Casallas donated the land and image for the first mass on 15 March 1620. In 1629 Villa de Leyva marched out to pray for rain. Post-independence laws closed the house in 1826, villagers seized the painting back in 1828, and the Dominicans returned in 1868."},{"t":"Inside the space","s":"Building the stone church and cloister took from 1650 to 1695. Walk around the courtyard arcade and inspect the thirty-three Tuscan stone columns for masonry seams. You will not find one, because every shaft was carved from a single solid block of stone. Then step into the three-arched Mudejar church and tilt your head right back. Overhead stretches an original open timber ceiling carved with suns, moons, eagles, and pineapples, motifs that brought Christian worship into conversation with the Muisca."},{"t":"Close-up details","s":"Keep your eyes on the courtyard flagstones as you walk. Because the builders quarried Cretaceous valley stone right on site, spiral ammonites and other ancient marine fossils sit flush with the paving, worn smooth underfoot alongside what guides point out as fossilised plants. Inside the church, look at the main altar for the tiny image of Christ that sparked the entire convent, a small painting local villagers once refused to surrender."}]},
    "villa-de-leyva/5": {"type":"museum","mins":2,"chapters":[{"t":"The house & the mission","s":"Step inside Museo El Fósil and notice how plain the building is. It is hardly more than a single community hall raised straight over an excavation trench. That simplicity is the whole point. When farmers in Monquirá uncovered a giant fossil here in 1977, they refused to let it leave the village. They left the skeleton where it lay, charged early visitors a small fee, and built this shelter around it. Local farmers still run it today."},{"t":"History of the collection","s":"On a Sunday in June 1977, farmer Samuel Vargas was walking the road in search of harvest hands when he spotted bone poking through the clay. Brothers Enrique and Germán Zubieta started digging with landowner Tito Hurtado's blessing, neighbours pitched in, and Marcolino Munévar coordinated the dig. Out of an ancient seabed roughly one hundred and ten to one hundred and fifteen million years old came a massive marine reptile. Palaeontologist Hampe classified it in 1992 as Kronosaurus boyacensis, until researchers Noè and Gómez-Pérez re-examined it in 2021 and 2022 and gave it its own genus, Monquirasaurus boyacensis."},{"t":"Reading the objects","s":"Stand beside the skull first. Next to the torso, its sheer size and rows of conical teeth leave no doubt this was a top Cretaceous predator. The skeleton runs eight to nine metres long even though the back tip of the tail is missing, so extend the spine in your head to judge its full length. Count the broad flippers that rowed it like a sea turtle, with one missing at the back. Around the room, more than half the cases hold spiral ammonites like the ones in Villa de Leyva's walls, joined by vertebrae from Padillasaurus, a lone land dinosaur."},{"t":"Pacing your visit","s":"Visits here are brief, since the whole display fits easily into one unhurried half-hour. Spend most of your time walking slowly around the central trench from head to tail, then loop past the wall cases before stepping back into the dry hills. Outside, that parched valley looks completely different once you know it used to be deep ocean floor."}]},
    "villa-de-leyva/6": {"type":"ancient","mins":2,"chapters":[{"t":"Arrival & setting","s":"Walk out into the open pasture roughly an hour west of Villa de Leyva and take in the quiet ring of hills around El Infiernito. Spread across the grass are one hundred and nine pink sandstone monoliths arranged in two parallel east-west rows. When colonial Spanish priests saw the blunt phallic carvings and heard of solar rites here, they were scandalised and dubbed the field El Infiernito, or Little Hell. Since 2018 the site has been a designated archaeological area."},{"t":"Society & ritual","s":"Radiocarbon charcoal from the soil pushes the oldest activity here back two thousand two hundred to two thousand nine hundred years, earlier than the classic Muisca society the Spanish met. That span points to centuries of reuse and shifting valley rituals. According to archaeologist Eliécer Silva Celis, who published his landmark 1981 study here, valley communities gathered at this sanctuary to track the sun, mark planting seasons, and ask for fertility through the stone pillars."},{"t":"Stonework & alignment","s":"Looters once ransacked graves and hauled stones away. When the writer Acosta visited in 1847, he counted twenty-five standing columns and a five-metre central monolith that has since vanished. Silva Celis began systematic research in 1973 with Wenner-Gren Foundation support, proposed a park in 1978, and rebuilt the colonnades after Tunja's UPTC university bought part of the land in 1980. Those two rows run from one point eight to five metres long and align straight towards the March and September equinox sunrises as a shared open-air calendar."},{"t":"Among the stones","s":"Stand at the western end between the north and south rows and sight east along the line of the equinox sunrises. Walk slowly past the shafts to spot the tallest columns, which rise past two metres and are clearly carved as male fertility emblems. Look closely near the tops of many monoliths for a clean groove cut all the way round the stone. Before you leave, peer through the doorway of the communal megalithic tomb, where heavy sandstone slabs hold up the roof without a trace of mortar."}]},
    "villa-de-leyva/7": {"type":"museum","mins":2,"chapters":[{"t":"The house & the mission","s":"Right on the north corner of Plaza Mayor, step through the modest doorway of a 1576 Spanish colonial house and watch the mood shift straight away. This was the last home of painter and sculptor Luis Alberto Acuña, who lived from 1904 to 1993 and spent his final fifteen years here. Behind a plain colonial front wall on a Spanish square, he put the older Muisca gods firmly in charge of the courtyard. Lake Iguaque, the legendary birthplace of Bachué, lies in the mountains right above town."},{"t":"History of the collection","s":"In 1924 Acuña won a grant from Santander to study in Europe for roughly five years. Meeting Picasso in Paris in 1926 strengthened his drive to build modern art rooted in his own continent's myths. Back in Colombia he helped lead the Bachué movement, named after the Muisca mother of humanity, and worked as painter, sculptor, teacher, historian, and director of Bogotá's Colonial Museum. He restored this house and moved in during 1978, opened the museum in 1979, and added the Museo Prehistórico in 1984 with Boyacá fossils gathered from local farmers."},{"t":"Reading the objects","s":"Head straight into the planted courtyard and find the bright mural of Muisca origins, painted in the late 1980s when Acuña was past eighty. Pick out Bachué among the deities, and notice how he mixes creation myths with fossils and wildlife from the surrounding valley. Cross to the opposite side of the patio to take in the whole mural at once, then step close for the animals. Spot his ferro-concrete sculptures tucked among the greenery, and duck into the small dining room beside the courtyard to glance up at the painted ceiling."},{"t":"Pacing your visit","s":"Today this house holds the largest collection of Acuña's work anywhere in Colombia, yet it never feels formal or hushed. Split your time evenly between the studio galleries and the quirky courtyard. Pause among the plants to compare the three-dimensional sculptures with the painted figures nearby, then browse the local fossils before stepping back onto the cobbles of the square."}]},
    "leticia/4": {"type":"museum","mins":2,"chapters":[{"t":"The house & the mission","s":"Walk ten to fifteen minutes along the Puerto Nariño waterfront to Fundación Natütama, a community-run river interpretation centre whose Tikuna name means world beneath the water. Getting people to defend animals hidden in opaque brown river water takes imagination rather than glass tanks or glowing screens. Opened in 2005 by Fundación Natütama with Sarita Kendall and local fishers, this centre relies on carved wood, darkness, and a human voice to show how river life changes between flood and drought."},{"t":"History of the collection","s":"Heavy hunting had pushed the quiet, plant-eating Amazonian manatee close to extinction here when Natütama turned straight to the hunters themselves. Nobody else knew where manatees grazed or surfaced to breathe. More than twenty Indigenous teachers and fishers began monitoring manatees, turtles, and pirarucú, and they brought roughly a thousand schoolchildren into conservation classes. With heavy hunting curbed, manatees show slow signs of returning, while local men and women still walk the sandbanks after dark to protect nesting turtle eggs."},{"t":"Reading the objects","s":"Local woodcarvers sculpted life-size dolphins, manatees, giant otters, anacondas, and big river fish across two spaces. In the flooded-forest room, look overhead as well as down to see carved fish hung among the branches, right where they swim during high water. Stand next to the life-size pirarucú, the river's largest fish, and measure it against your own height. Then step into the darkened night-beach room, where a guide with a torch recounts a fisherman's encounter with a dolphin."},{"t":"Pacing your visit","s":"Pair the centre with a climb up the hill behind town to the eighteen-metre timber Nai Pata tower, built in 2004 atop the water-tank frame that supplies the hospital. Its Tikuna name means house in the tree, and it is normally open from six in the morning to six in the evening. Step through the sculpted jaguar jaws at the base and climb fifty-two steps to the six point seven by five point five metre deck. Above the canopy, trace where the Loretoyacu meets the Amazon alongside Lake Correo and Zancudillo creek."}]},
    "leticia/6": {"type":"museum","mins":2,"chapters":[{"t":"The house & the mission","s":"Step off Leticia's warm streets into the cool, planted courtyards of this free museum run by Banco de la República, Colombia's central bank. The bank opened its cultural centre here in 1986 on the former municipal football field, in a building recognised at the eleventh Colombian Architecture Biennial in 1988, and added the Ethnographic Museum the same year. Rather than leave old glass-case displays frozen in place, the bank spent over two years rebuilding the exhibition with anthropologist Roberto Pineda and community representatives. The renewed rooms opened on 30 November 2015."},{"t":"History of the collection","s":"The collection began with a priest's eye. During the 1960s, Capuchin friar Antonio Jover Lamaña gathered household tools, work gear, and ceremonial objects from river communities, lent them in 1988, and formally donated them in 2008. Because an outsider chose those roughly two hundred pieces, the 2015 redesign pushed back against treating living peoples as relics. Curators asked communities what each object actually does, and Indigenous mediators from the Ocaina, Tikuna, Uitoto, and Yukuna peoples now interpret the one hundred and seventy-two pieces on show."},{"t":"Reading the objects","s":"Start outdoors along the metal timeline walkway, which traces eleven thousand years of human presence in the Amazon up to the twentieth-century rubber trade. Inside the cool bilingual Spanish and English rooms, watch the short films and set objects from the Uitoto, Yukuna, and Tikuna side by side to see how shapes and materials vary across peoples. Give the grounds equal time, since a medicinal plant garden and a working chagra mixed-crop plot carry the same weight as the masks indoors."},{"t":"Pacing your visit","s":"Come here before you head upriver by boat. An unhurried hour across the indoor galleries, the timeline walkway, and the planted gardens will stay with you for the rest of your trip. Once you reach riverside villages, you will immediately recognise the canoes, tools, medicinal plants, and beliefs you met right here."}]},
    "san-andres/6": {"type":"sacred","mins":3,"chapters":[{"t":"Approach & facade","s":"Walk up into the quiet lanes of La Loma, lined with painted wooden houses and wide verandas far from the duty-free strip down by the shore. On the crest of San Andrés's central eighty-five-metre ridge stands the white timber First Baptist Church under its green roof, with a belfry ships could spot from out at sea. Before you go inside, find the gnarled tamarind tree in the yard and the stone plaque beneath it, twisted by storms yet standing right where the congregation began."},{"t":"Faith, power & builders","s":"In 1844 abolitionist pastor Philip Beekman Livingston gathered islanders, many formerly enslaved people and their children, under that tamarind tree and taught them to read from the Bible. They moved into a leaf-roofed hut in 1847, and late nineteenth-century coconut wealth paid for this sanctuary, consecrated on 2 February 1896. Recognised as national architectural heritage in 1988, with Raizal architecture protected under Law 2134 of 2021, the church became a lifeline after mainland migration following 1953 made English- and Creole-speaking Raizal islanders a minority. Every 1 August people return here to mark emancipation, and Emancipation Week opened here in 2025."},{"t":"Inside the space","s":"Step across the threshold and study the carpentry around you. There is not a scrap of concrete in the nave. Carpenters pre-assembled the entire pine frame in Mobile, Alabama, dismantled it into numbered pieces, and shipped the kit via New York to the port. Parishioners hauled every beam up the eighty-five-metre ridge and reassembled it under the Alabama architect who travelled down to oversee the work. The interior feels taut and airy, built like a ship's hull."},{"t":"Close-up details","s":"Look closely at the clapboard walls, window frames, and neat assembly joints that still reveal how the whole church arrived flat-packed by sea. Parish ledgers kept here hold nearly two centuries of births and deaths, so this room works as archive, schoolhouse, and assembly hall as well as sanctuary. Climb the tower if it is open to see the reef along one horizon and open sea on the other. On a Sunday morning, listen as English hymns inside give way to warm Creole conversation out on the porch."}]},
    "guatavita/0": {"type":"landmark","mins":2,"chapters":[{"t":"Scale & first view","s":"Catch your breath at the top of the steep guided climb through Andean dwarf forest and look down into the bowl. Nearly three thousand metres above sea level, Lake Guatavita forms an almost true green circle roughly four hundred metres across, ringed tightly by steep wooded slopes. Look across to the far lip of the rim and spot the deep V-shaped notch cut straight through the earth. That scar shows how much higher the waterline stood before treasure hunters arrived."},{"t":"How the landscape formed","s":"For decades travellers blamed a meteorite for this round crater-like basin, yet geologists found neither impact traces nor volcanic rock. The leading explanation sits deep beneath your feet. Slowly moving groundwater dissolved buried salt deposits until the mountain ridge above slumped inward and left a clean circular hollow. High in the cordillera above Sesquilé, rainwater filled that collapse to form the stillness below you."},{"t":"People and the landscape","s":"In the Muisca language, Guatavita means high mountain peak or end of the farmed fields. Chroniclers wrote of a new chief dusted in gold powder who crossed on a raft to drop offerings into the water, which fed the El Dorado legend, though Bogotá's famous gold raft came from a cave near Pasca. Outsiders tried to drain it for four centuries. Hernán Pérez de Quesada drew off water after the conquest, Antonio de Sepúlveda cut that notch in the 1580s, José Ignacio París lost workers in a collapsed 1820s tunnel, and English firm Contractors Limited emptied the bowl through a four-hundred-metre tunnel from 1909 to 1914 for little return before water filled it again."},{"t":"Experiencing it","s":"Cundinamarca's regional authority CAR has managed this one-hundred-and-thirteen-hectare reserve since 1993, joined in 2021 by a forest reserve of about six hundred and sixty hectares. Swimming and descending to the shore are strictly forbidden, which sits closer to the Muisca view that gold dropped in the lake belonged to the water forever. Compare the lake's shade of green from two separate rim viewpoints as clouds pass over, and stop near the trailhead at the circular Muisca-style ceremonial house."}]},
    "san-agustin/0": {"type":"ancient","mins":3,"chapters":[{"t":"Arrival & setting","s":"Hire a licensed guide at the gate two kilometres outside town, because the sparse signs along these paved and grassy paths leave most symbolism unexplained. This seventy-eight-hectare core park anchors three UNESCO World Heritage properties inscribed in 1995 across one hundred and sixteen hectares, updated to just over one hundred and four hectares in 2021. Created by law in 1931, managed by Colombia's anthropology institute ICANH since 1938, and opened on 5 September 1944, the park holds roughly one third of the region's six hundred known statues and half of its forty burial mounds."},{"t":"Building a mound together","s":"Farmers worked these hills from around 1000 BC, and between roughly 1 and 900 AD upper Magdalena chiefdoms of perhaps six hundred families each built monumental tombs here. Their own name is lost. Graves held few luxury goods, so power showed in collective labour as people levelled ridge tops, built stone chambers, and heaped earth mounds in one sustained push. Monumental work ended around 900 AD, and residents left before 1530 for unknown reasons."},{"t":"Stonework & alignment","s":"Rather than hidden graves, these levelled hilltops called mesitas worked as civic plazas where the living gathered beside their dead. Walk around a burial mound at Mesita A, roughly four metres tall and thirty metres across with a stone chamber buried at its centre. Look closely at the tomb porches. Heavy flat roof slabs rest directly on the heads of carved volcanic figures, so these guardians act as load-bearing columns as well as sentinels."},{"t":"Among the stones","s":"Move on to Mesita B, which holds at least sixty-three statues, and seek out El Obispo, a tall figure holding a small child with a second face carved at the opposite end. Contrast those deep sculptures with Mesita C, where figures are cut lightly into flat stone slabs. Look closely at the mouths wherever you pause, since sharp jaguar-like fangs emerge straight from human faces. Finish your loop through the shaded Bosque de las Estatuas and the on-site museum."}]},
    "san-agustin/1": {"type":"ancient","mins":2,"chapters":[{"t":"Arrival & setting","s":"Step onto the raised walkways inside the main San Agustín park and look down at the running creek below you. Fuente de Lavapatas is not a tomb or a temple with walls and a roof. It is a living streambed carved straight into the bedrock of the Lavapatas stream. Try to reach it in low morning light, when angled sun brings out shallow reliefs that flat midday glare can easily wash away."},{"t":"Society & ritual","s":"Carvers of the San Agustín chiefdoms shaped this streambed, probably in the final centuries before 900 AD or later, though the exact date remains uncertain. Most scholars think people used these basins for ceremonies and ritual washing rather than burial. For centuries mud and thick vegetation hid the whole creek until 1937, when Colombian archaeologist Gregorio Hernández de Alba and Spanish archaeologist José Pérez de Barradas cleared the floor and uncovered the sculpted rock beneath the current."},{"t":"Stonework & alignment","s":"Rather than haul hard volcanic boulders from afar, the sculptors worked directly into the soft volcanic tuff of the streambed itself. They cut channels, steps, and shallow pools crowded with water creatures so the moving creek became part of the artwork and gave the carvings sound, movement, and shine. Because this tuff is far softer than the statue stone, water, sun, feet, plants, and air pollution wear it down fast. When UNESCO inscribed the park in 1995, conservationists made Lavapatas their first repair priority, so visitors stay off the rock and staff sometimes divert the flow."},{"t":"Among the stones","s":"Pick a single trickle of water near the top and follow its path as it splits, loops neatly around a carved figure, and rejoins a lower pool. Watch the long low-relief snakes, lizards, and frogs seem to ripple whenever the current washes across them, and scan the margins of the pools for carved human faces. Compare the cleaner, deeper channels with the worn, rounded figures to see how quickly soft rock loses fine detail."}]},
    "san-agustin/2": {"type":"ancient","mins":2,"chapters":[{"t":"Arrival & setting","s":"Cross the deep Magdalena canyon towards Isnos and you reach two quieter UNESCO-listed hill sites from the same chiefdoms, inscribed in 1995 and covered by your main park passport ticket if you steer clear of Tuesday and Wednesday closures. Alto de los Ídolos sits four kilometres from Isnos above wide valley views, while smaller Alto de las Piedras, once called Gallineros, lies seven kilometres out in quiet pasture, roughly ten kilometres further north."},{"t":"Society & ritual","s":"Built between roughly 1 and 900 AD, both hills show the scale of organised labour across the river. Konrad Theodor Preuss documented Alto de los Ídolos after his 1913 and 1914 visit, yet systematic excavation and restoration began only after 1970 under Luis Duque Gómez and Julio César Cubillos, followed by work at Alto de las Piedras from 1975 to 1990. Together they hold some of this culture's tallest statues, with seven mounds and at least twenty-three statues at Ídolos and at least four mounds and eleven statues at Piedras."},{"t":"Stonework & alignment","s":"Stand right in the middle of the broad horseshoe platform at Alto de los Ídolos and look at the flat ground beneath your boots. None of that level terrace is natural. Ancient builders sliced two hilltops flat and filled the dip between them with earth to form one wide gathering ground ringed by elite tombs, some with carved stone coffins up to three metres long. Over at half-moon-shaped Piedras, archaeologists uncovered burial slabs that still retain substantial traces of original red, black, and yellow pigment."},{"t":"Among the stones","s":"At Ídolos, seek out the big stone coffin with its carved ends alongside the sculpted caiman and frog. Peer into open burial chambers at Piedras for surviving bands of ancient red and black paint, and keep camera flashes off to protect the colour. Then walk right behind the famous Doble Yo, or Double Self, at Piedras. Draped over the standing human figure's head and spine is a second animal spirit with a second face above the first, an image many researchers link to healers believed to transform into jaguars."}]},
    "tatacoa/0": {"type":"landmark","mins":3,"chapters":[{"t":"Scale & first view","s":"Stop at the roadside viewpoint above Cuzco before you drop down the footpath into the gullies. Rust-red clay ridges and steep folded walls stretch out like a miniature canyon maze, with tall cacti perched along the narrow crests where their roots hold onto the last soil. Come at sunrise or after four in the afternoon. Low angled light gives real depth to the ochre walls, and the daytime heat finally eases enough to walk."},{"t":"From river deposits to gullies","s":"This dry zone of roughly three hundred and thirty to three hundred and seventy square kilometres is strictly a dry tropical forest, not a true desert. Between roughly fifteen point nine and ten point five million years ago, rivers flowed west to east and laid down colour-banded Honda Group beds of mud, sand, and Central Andean volcanic ash. Later Andean uplift trapped rain behind the peaks and dried the valley out, so brief heavy downpours keep carving into the soft clay."},{"t":"People and the landscape","s":"When Spanish captain Gonzalo Jiménez de Quesada passed through in 1538, he called this parched basin the Valley of Sorrows. The name Tatacoa arrived with the Spanish too, after the local rattlesnake. Long before travellers arrived, local families grazed goats among these gullies and opened the first simple beds and kitchens for guests. Rosalina Martínez, fondly dubbed the queen of the desert, was among them until she died in 2010 at the age of one hundred and four."},{"t":"Experiencing it","s":"From the upper rim, follow a single pale band across separate ridges and realise it is one continuous ancient riverbed sliced apart by rain, while the brightest reds hold the most iron. Down inside the labyrinth, look for slender clay pillars capped with hard stones that shield the earth beneath from downpours, alongside rounded concretions, dry cracks, and cauliflower-like rain textures. Local families depend on this fragile ground, so keep strictly to the footpath."}]},
    "tatacoa/4": {"type":"museum","mins":3,"chapters":[{"t":"The house & the mission","s":"Step off Villavieja's sunny main square into the cool rooms of the Museo Paleontológico, housed in the former Jesuit rectory, now the Casa de la Cultura Oasis del Saber. Right next door stands the Chapel of Santa Bárbara, built by the Jesuits between 1606 and 1748 and named a National Monument in 1982. This modest three-room museum holds roughly nine hundred and fifty local fossils and tackles one clear question: who keeps a landscape's past?"},{"t":"History of the collection","s":"Scientific fossil hunting started around 1920, and from the 1940s teams from the United States, Japan, and Duke University identified over one hundred and ninety animal species, though most bones left the region. To keep finds in town, anthropologist Arnold Tovar Esquivel founded this museum on 17 September 1984 with Universidad Nacional geologists Carlos Villarroel and Javier Guerrero after Miguel Rubiano donated specimens to local guide José Antonio Calderón. Parish priest Jesús Antonio Monar and villagers staged the first show inside Santa Bárbara chapel in 1985 before moving next door. North of the desert in La Victoria, brothers Andrés and Rubén Vanegas run a second fossil museum that faced closure by May 2024 after a battered road starved visitor numbers."},{"t":"Reading the objects","s":"Compare the river animals behind the glass with the dry scrub just outside the door, because almost every creature here relied on deep water and Miocene forest canopy. Stand beside the centrepiece, a shell of Stupendemys about one point eight metres long, one of the largest river turtles ever discovered, and measure it against your own height. Scan the cases for giant ground sloths, crocodiles, early primates, fish, and rays, and contrast flat plant-grinding teeth with sharp meat-cutting blades."},{"t":"Pacing your visit","s":"Save this museum for the blistering middle of the day when nobody wants to walk out in the badlands. Take forty-five unhurried minutes indoors, then step out onto the square to study the thick earthen walls, simple bell wall, and older stonework beneath the Chapel of Santa Bárbara. When you head back to the red and grey hills later, they will look less like a desert and more like the floor of a vanished river forest."}]},
    "mompox/0": {"type":"plaza","mins":3,"chapters":[{"t":"Reading the space","s":"Walk down Calle Real del Medio, the middle of Mompox's three long avenues that run parallel to the river between the Albarrada on the bank and the back street. Notice how high the pavements sit above the road. Those raised walkways were built to keep feet dry during seasonal flooding. Named a national monument in 1959 and UNESCO World Heritage in 1995, this street pairs Mompox's finest colonial merchant houses with working goldsmiths' workshops."},{"t":"History underfoot","s":"From the seventeenth to the early nineteenth centuries, wealthy merchants claimed the front two avenues as gold mined in Antioquia passed through this inland port. Spanish smiths introduced wire filigree, a craft Spain had absorbed from the Arab world, where it met the indigenous Zenú tradition of casting gold from wax to imitate woven wire. When river trade drifted away, filigree survived by shifting mostly into silver. Fathers still train sons and nephews, like fourth-generation smith William Vargas, while two goldsmiths' associations debate prices and which modern tools cross the line."},{"t":"Facades & edges","s":"Study the colonial houses built to fight both heat and floodwater. Brick walls run forty to seventy centimetres thick behind lime plaster, clay tiles, high ceilings, raised floors, and shaded tree-planted courtyards behind tall front reception halls. Look closely at the iron window grilles, which caught on in the eighteenth century because inland Mompox escaped the salt air that ate Cartagena's ironwork. Notice how each grille projects outward on a small ledge so families can sit behind the bars and watch the whole block."},{"t":"Light & street life","s":"Skip the souvenir shops in Cartagena and step into an active taller along this street. Inside shuttered rooms, ask to watch the craft from start to finish. Artisans melt silver or gold into a bar, draw it through graduated holes into hair-thin wire, twist the strands, pack them into an outer frame, dust on flux, and fuse the lace-like metal with one steady pass of the torch. A fine piece, like the hinged Mompox fish, can take up to two months. Hold finished work to the light to check for even curls without thick blobs of solder. A 2015 study counted one hundred and seventy-nine artisans, over half below minimum wage, so buying straight from the maker genuinely matters."}]},
    "mompox/1": {"type":"plaza","mins":2,"chapters":[{"t":"Reading the space","s":"Stand along La Albarrada and look down towards the slow, silt-heavy arm of the Magdalena River. Notice how high the street sits above the water. This raised stone embankment was built as a flood wall first and a promenade second. Walk down one of the stone staircases to the water's edge and look back up at the retaining wall to gauge how high seasonal floods can climb."},{"t":"History underfoot","s":"The Magdalena gave Mompox its colonial wealth and repeatedly tried to wash the town away. In 1574 the royal court ordered the settlement moved after floods battered its houses. Residents refused and fought back: they built retaining walls, filled low ground, and raised floors so cargo boats could unload right outside merchant shops. In the mid-nineteenth century the main river shifted channel, larger vessels bypassed Mompox by 1862, and a quiet century without money froze the colonial streets almost intact."},{"t":"Facades & edges","s":"From 2009 the Ministry of Culture worked with townspeople to turn Mompox back towards the water. Medellín studio OPUS designed a one-hundred-and-eighty-thousand-square-metre renewal across two point seven kilometres, built between February 2012 and October 2014, which won top prize at a Latin American landscape biennial in 2018. Trainees from a local craft school repaired the colonial wall and linked Plazas La Concepción, San Francisco, and Santa Bárbara into one promenade. Spot the ochre brick echoing old earth streets, the raised house pavements, the waterside market, and Iglesia de San Francisco on its plaza, founded in 1580 by Fray Francisco Gonzaga with three long naves and a stepped four-storey bell tower."},{"t":"Light & street life","s":"Time your stroll for the last hour of daylight, when the heat finally softens under the trees leaning out over the water. Residents pull rocking chairs straight onto the kerb to catch whatever breeze drifts off the river. OPUS skipped flashy gestures so steps, benches, and kerbs could hold everyday trade, prayer, and dusk conversation once again. The cleverest design work along this riverfront is the part you barely notice."}]},
    "mompox/2": {"type":"sacred","mins":2,"chapters":[{"t":"Approach & facade","s":"Stand at the river end of the square and let your eye climb Santa Bárbara from the ground up. Among Mompox's six colonial churches, this one catches the eye first with its ochre-yellow front and four-storey octagonal bell tower. Follow how the square base shifts into eight painted sides, wrapped right the way round by a cantilevered wooden balcony with a Solomon-style balustrade. That open gallery is rare anywhere in the Americas, topped by a dome ringed with basketwork finials."},{"t":"Faith, power & builders","s":"In 1613, a humble chapel of wood, mud, and straw stood on this six-hundred-square-metre plot beside the small Capilla del Ecce Homo, built under bishop Fray Luis Ronquillo de Córdoba. By 1733, with Mompox prospering, townspeople rebuilt it in masonry with money from the merchant Martín Setuain. Nobody knows the architect, yet the belfry tells Saint Barbara's story straight: locked in a tower by her father, she is recalled by three windows for the Trinity and a crown for her martyrdom. For riverboats, that outward balcony signalled port."},{"t":"Inside the space","s":"Step out of the river glare into the cool nave. Three gilded altars anchor the far end, and the benches keep their carved wooden ends. High overhead, one bell still hanging in the tower was cast in 1830. In 1845 the British painter Edward Walhouse Mark captured the church in watercolour, and Mompox's 2009 heritage plan listed it as a national Bien de Interés Cultural. Before Holy Week processions, neighbours repaint surrounding facades so the streets glow with fresh whitewash."},{"t":"Close-up details","s":"Before you leave the square, scan the painted horizontal bands around the octagonal shaft. Tucked between sculpted palm fronds, flowers, and fruit sit small stucco lions and crowns. The square itself joined the riverfront renewal after 2013, and behind it stretch roughly six hundred colonial houses along flat, whitewashed streets. If you visit on a weekend morning and the tower is open, climb up via the side yard. From the belfry you see how long and narrow Mompox is, barely a few streets deep."}]},
    "mompox/3": {"type":"plaza","mins":2,"chapters":[{"t":"Reading the space","s":"Pause at the iron entrance gate and read the semicircular masonry arch overhead. The Spanish words translate as: here life borders eternity. Step through and follow the central brick walk sixty metres straight to the twin-turreted neoclassical chapel. Whitewashed burial walls stack up to six niches high on every side, so this eight-thousand-square-metre ground reads like a miniature town with its own avenues and squares. Walk round the chapel and notice how cleanly every straight white corridor lines up with its pediment."},{"t":"History underfoot","s":"In colonial times, Mompox buried its dead beneath church floors and cloister patios, a constant health risk in a sweltering river town. The priest and botanist José Celestino Mutis urged Viceroy Pedro de Mendinueta to build extramural cemeteries under the Bourbon hygiene reforms. Mutis died in 1808, and Mompox broke ground in 1829 before the main precinct opened in 1831. Bishop Luis José Serrano Díaz of Santa Marta consecrated the Carrara marble altar in 1840, though some accounts date the chapel to 1846."},{"t":"Facades & edges","s":"Moving graves out of church floors was a clean republican break, yet the layout mirrors Mompox's living social order without disguise. Compare the marble monuments clustered along the main brick path and round the chapel with the plain stacked niches set into the plastered brick walls. Prime plots claim the centre just as grand houses claim the riverfront. Two notable figures rest here: independence general Hermógenes Maza, and poet Candelario Obeso, who died in 1884 after bringing the speech of Magdalena Black boatmen into Colombian verse."},{"t":"Light & street life","s":"Check the chapel's shade for the cemetery's cats. Around twenty years ago, a local man named Alfredo Serrano, nicknamed El Gato, was buried here, and a cat appeared at his grave. His family fed it, others arrived, and the colony topped fifty before health officials stepped in to curb their numbers. A few still nap among the tombs. Back outside the gate, linger in the tree-shaded forecourt park of eighteen hundred square metres, where neighbours gather once the late afternoon cools."}]},
    "cocuy/0": {"type":"landmark","mins":3,"chapters":[{"t":"Scale & first view","s":"Catch your breath on the last stretch of bare rock and look up at the Púlpito del Diablo. This giant rectangular block of pale quartzite stands at five thousand one hundred metres right before the glacier wall, and it rises seventy to ninety metres straight off its base. Every face drops almost vertically, which earned it the name Devil's Pulpit. It is the shortest of the three permitted walks from Lagunillas, yet setting off near four thousand metres makes every uphill step hard work."},{"t":"How the landscape formed","s":"What now crowns the eastern Andes began on a coastal seabed one hundred to one hundred and twenty million years ago, in the age of the dinosaurs. Sand and mud settled beside an ancient sea and compressed into dense sandstone. About seven million years ago, rapid Andean uplift drove that old sea floor roughly five kilometres into the sky. Straight fractures split the beds, and moving glaciers stripped away surrounding loose blocks until only this lone monolith stayed upright."},{"t":"People and the landscape","s":"To the U'wa people, the whole range is Zizuma, a sacred temple nobody should enter. Colombia created El Cocuy National Park on 2 May 1977 without consulting them. Climbers had arrived decades earlier: in 1944 Erwin Kraus and Swiss climbers Frédéric and Dorly Marmillod made the first ascent alongside Pico Castillo and Cerros de la Plaza. By 2016 an U'wa leader warned that nineteen thousand annual visitors were flooding terrain fit for four thousand. A charity football match filmed on the glacier in February 2016 sparked protests that shut the park."},{"t":"Experiencing it","s":"When the park reopened in April 2017 under stricter rules, daily entry was capped at one hundred and fourteen walkers, trails stopped at the ice edge, and climbing the Pulpit was banned. In December 2024 the Inter-American Court ordered Colombia to give the U'wa a real voice in park governance. On your way down, count the chain of glacial lakes strung along the climb and watch the sharp botanical border where woolly frailejones stop and raw bedrock scoured smooth by old ice takes over."}]},
    "quito/0": {"type":"sacred","mins":3,"chapters":[{"t":"Approach & facade","s":"Cross the street first so you can take in the dark carved volcanic andesite front of La Compañía de Jesús without craning your neck. Six twisted solomonic columns frame the main portal, roughly five metres tall and modelled on Bernini's columns in Rome. Just above the doorway, spot the Virgin set in her niche beneath a hovering dove. Notice also what is missing: there is no bell tower. The 1859 earthquake brought it down, and its replacement cracked in 1868 and was cut back."},{"t":"Faith, power & builders","s":"The Jesuits reached Quito in 1586 and began this church in 1605 from Roman plans under Nicolás Durán Mastrilli. In 1636 Italian Jesuit brother Marcos Guerra took over the vaulting and built brick domes and thick foundation arches across a ravine hidden below. German brother Leonardo Deubler began the stone facade in 1722, stopped three years later, and Italian brother Venancio Gandolfi finished it on 24 July 1765. Two years later King Charles III expelled the Jesuits from the Spanish empire, and much treasure was sold or shipped to Spain."},{"t":"Inside the space","s":"Give your eyes a minute to adjust as you step through the doorway. Behind the dark stone front sits an interior coated in twenty-three carat gold leaf over carved cedar and plaster. Jesuit worship called for clear sightlines and strong acoustics for preaching, so the central nave opens wide while the side chapels stay low. High windows drop daylight straight onto Baroque carving laced with Spanish Islamic geometric patterns. For parishioners who read neither Latin nor Spanish, all that gold showed heaven without a word."},{"t":"Close-up details","s":"Tyrolean brother Jorge Vinterer began the huge wooden high altarpiece in 1735, and on 28 January 1745 Quito master Bernardo de Legarda signed to gild its tabernacle over the next decade. Along the nave piers, pick out sixteen prophets painted by Nicolás de Goríbar in the late seventeenth century. Then scan the crossing dome for one blackened cherub left uncleaned after a restorer's lamp exploded in January 1996 and caused a fire repaired through 2005. Add the dome-and-crypt ticket for a thirty-six-step climb into the drum and the vaults below."}]},
    "quito/1": {"type":"sacred","mins":3,"chapters":[{"t":"Approach & facade","s":"Walk to the far side of the plaza to read the full width of San Francisco. Its raised stone terrace levels the sloping square and doubles as old Quito's favourite spot to sit and watch the city. Compare the long white stretch of the convent wall with the stubby twin facade towers. The 1868 earthquake sheared off their upper storeys, once nearly double today's height, and neither was rebuilt to full size. Follow the facade upward from plain Doric columns below to Ionic above."},{"t":"Faith, power & builders","s":"Before the Spanish came, a palace of Inca emperor Huayna Cápac stood here until Inca general Rumiñahui burned it in 1534 to keep it from Spanish hands. Flemish friar Jodoco Ricke arrived the next year, took title to the plot, and raised a modest church of earth, timber, and thatch. Setting the new faith straight on top of the Inca palace and higher than the square made a blunt political point. Next door, Pedro Gosseal's school of San Andrés taught local boys stonework, woodcarving, and painting and launched the Quito School."},{"t":"Inside the space","s":"The permanent andesite, brick, and timber church began around 1550 with local masters Jorge de la Cruz and his son Francisco. Consecrated in 1605, the wider complex grew across three and a half hectares, three churches, and thirteen cloisters under Quito-born friar Antonio Rodríguez before its 1705 inauguration. Early crowds gathered below the raised platform for open-air sermons. Inside, Mudéjar timber ceilings meet Baroque gilding after a 1755 tremor broke the nave ceiling and prompted a 1770 rebuild. Spain funded a major restoration finished in 2002."},{"t":"Close-up details","s":"Pause on the central staircase before you step off the terrace. Convex lower steps meet concave upper flights in a pattern taken from a Bramante design printed in Serlio's treatise. Inside the church, look straight up beneath the choir for the surviving star-patterned wooden ceiling, then compare it with the later Baroque vault over the nave. Next door in the cloister, the Museo Franciscano Fray Pedro Gocial holds Quito School sculpture and painting and opens up the choir, the belfry, and the friars' old brewery."}]},
    "quito/2": {"type":"sacred","mins":3,"chapters":[{"t":"Approach & facade","s":"Step back on this hilltop above old Quito and take in the Basílica del Voto Nacional. Its French neo-Gothic outline breaks cleanly with colonial Quito below: one hundred and forty metres long, thirty-five metres wide, with a thirty-metre nave and a seventy-three-metre crossing spire. Guidebooks often quote the twin front towers at one hundred and fifteen metres, though recent measurements put them at eighty-three metres. Look up along the eaves and skip European dragons: here Ecuadorian wildlife stands in as gargoyles."},{"t":"Faith, power & builders","s":"In 1874 President Gabriel García Moreno dedicated Ecuador to the Sacred Heart of Jesus, and a year later he was assassinated. In 1883 priest Julio Matovelle proposed a national church to seal that vow and answer the rising Liberal movement. Weak soil ruled out El Belén, so the project moved onto this hill. French architect Emilio Tarlier modelled his plans on Bourges Cathedral, and the foundation stone went down on 10 July 1892. State funds, a salt tax after 1895, and families who bought engraved blocks paid the bills."},{"t":"Inside the space","s":"The Liberal separation of church and state starved the fund and stretched construction across nearly a century. The brick Chapel of the Heart of Mary finished in 1909, and nave masses began in 1924. When money ran short, later builders switched from cut stone to reinforced concrete clad in masonry and precast cement pinnacles. Pope John Paul II blessed the basilica in January 1985 ahead of its 12 July 1988 opening. Minor details stayed unfinished, and several Ecuadorian presidents lie in the crypt."},{"t":"Close-up details","s":"Walk the outer flanks to spot condors, Galápagos tortoises, armadillos, iguanas, monkeys, pumas, and boobies as gargoyles, then check the lower walls for engraved donor blocks. Compare the grey stone and cement nave with the brick 1909 chapel on the north side. At the main doorway, look back through the heart-shaped opening at the Virgin on El Panecillo. You can climb the towers, cross a timber catwalk over the vaults, and tackle ladders up the spire, best saved for day three at two thousand eight hundred and fifty metres."}]},
    "quito/3": {"type":"architecture","mins":2,"chapters":[{"t":"Stand outside","s":"Start on the Bellavista ridge between the two buildings so you feel the contrast right away. Below sits painter Oswaldo Guayasamín's whitewashed 1970s home and studio, low, bright, and domestic. Above it, the Capilla del Hombre turns a sealed, fortress-like stone wall to the hill and keeps most of its bulk hidden inside. Step downhill outside to watch the massive square block rise straight out of the slope, crowned only by a copper cone."},{"t":"Who built it & why","s":"Born in 1919 to an indigenous father and a mestizo mother, Oswaldo Guayasamín spent his life painting the poor and the victims of war. In 1989 he brought UNESCO a proposal for a monument to the peoples of Latin America, a temple for human beings rather than gods. He planned the chapel with architect Handel Guayasamín and engineer Diego Robalino, and work started in 1995 backed by benefit concerts. After Oswaldo died in March 1999, construction paused for about three years before the opening on 29 November 2002."},{"t":"Structure, materials & light","s":"The chapel covers roughly four thousand square metres on two storeys, with a thirty-by-thirty-metre upper hall. Its plan borrows straight from pre-Hispanic Andean sanctuaries: a closed square block, a round opening to the sun overhead, and a dark lower chamber for the past. Windowless stone walls hold your gaze on the large murals of Latin American suffering. Look around the upper room for columns and you will find none, because the thick perimeter walls carry the entire roof beneath a single shaft of light."},{"t":"Details to notice","s":"Pause beside the eternal flame for peace and human rights at the centre, then look straight up into the unfinished dome mural of the silver miners of Potosí. Notice the floor change between storeys, from warm tropical timber upstairs to black volcanic stone below. Then visit Casa Museo Guayasamín downhill, designed by Gustavo and Diego Guayasamín around quiet hacienda courtyards. Opened in 2012, it holds his pre-Columbian and colonial art, and in the garden his ashes rest under the Tree of Life pine beside his close friend, writer Jorge Enrique Adoum."}]},
    "quito/4": {"type":"architecture","mins":2,"chapters":[{"t":"Stand outside","s":"Stand on the corner of Avenida Diego de Almagro in La Pradera and take in CIESPAL in one glance. From the pavement it looks like a concrete tree trunk holding up a cantilevered crown. Now walk right up to the recessed base and look straight overhead. The upper office floors hang clean in the air with no outer columns touching the street. It is the clearest piece of structural engineering in Quito, and you can grasp the whole building from the pavement in a minute."},{"t":"Who built it & why","s":"CIESPAL trains journalists across Latin America, and Quito gave it this corner plot in the early 1970s. Milton Barragán and Ovidio Wappenstein paired sculptural instinct with disciplined planning. They drew plans in 1972, revised them through 1976, and built the block by 1979 with engineers Adrián Moreano and Guillermo Oleas. It reached Quito's first architecture biennial finals and appeared in the Museum of Modern Art's 2015 New York survey of Latin American modernism. Barragán died in 2024, and CIESPAL still works here."},{"t":"Structure, materials & light","s":"Look at the gap between the offices and the auditorium. The hall below has its own structure. Concentrating the weight of the office floors on a central core left the hall free of a regular grid of columns. Stairs, lifts and services occupy that same core. From that trunk, floors cantilever eight metres out on all four sides. Lifting the upper block off the street gave the school real corner presence: a three-hundred-seat hall tucked beneath the entry, an open arrival plaza, and classrooms and offices suspended overhead."},{"t":"Details to notice","s":"Step back to the corner and trace the weight all the way down: floor slabs into perimeter beams, stout brackets into the central core, and core straight into the ground. Peer beneath the overhanging block to spot those thick concrete brackets carrying weight back inward. Look at the deep concrete band wrapped around each storey as both outer wall and structural beam, then walk close to see the grain of wooden shuttering pressed into the concrete."}]},
    "quito/5": {"type":"sacred","mins":2,"chapters":[{"t":"Approach & facade","s":"Start across Avenida América before you cross to Templo Nacional La Dolorosa. Look past the raw folded concrete roofline to the jagged ridge of Pichincha volcano right behind it, because sculptor and architect Milton Barragán shaped the sanctuary to echo that mountain wall. Walk all the way round the outside once you cross. Every side rearranges the concrete planes into a completely different outline, best seen in morning light when low sun throws dark shadows across the creases."},{"t":"Faith, power & builders","s":"On 20 April 1906, about thirty-five boys dining at the Jesuit school San Gabriel reported that a print of the sorrowful Virgin opened and closed her eyes for roughly fifteen minutes. Church officials approved devotion, and in June 1965 the Jesuits launched a competition for a sanctuary beside the new campus. Barragán, around thirty-one, won in 1966 ahead of Ovidio Wappenstein and Agustín Patiño, with Oswaldo de la Torre on the jury. After the 1968 cornerstone, Barragán directed work from 1970 to 1976 before quitting over unauthorised changes."},{"t":"Inside the space","s":"Consecrated as a national sanctuary in December 1978, the church landed right as the Second Vatican Council called for simpler spaces gathered close around the altar. Step inside and you find one large room of exposed reinforced concrete under a metal roof structure, stripped of decoration and sized for roughly a thousand people. Beneath the floor sits a crypt of about sixteen hundred burial niches that helped pay for the church above, though tight budgets still forced Barragán to simplify his design."},{"t":"Close-up details","s":"Outside, spot the choir tower cantilevering clear of the main body, and check how the podium cuts straight into the hillside to support the church. Look closely at the board-formed concrete walls where wooden planks left their texture. Back inside, glance straight up to see how daylight drops onto the altar. One detail surprises many visitors: the church still does not hold the original 1906 print, which remains inside the school chapel next door."}]},
    "quito/6": {"type":"architecture","mins":2,"chapters":[{"t":"Stand outside","s":"Approach Teatro Politécnico from the side rather than the front, because only in profile do both eighteen-metre cantilevers jump into focus. Walk along the side of the overhanging concrete hall on the Escuela Politécnica Nacional campus and trace its weight down to the pavement. Remarkably little concrete actually meets the ground. Architectural historians often compare this daring outline to Marcel Breuer's Begrisch Hall in New York, yet it predates Quito's better-known 1970s brutalist landmarks."},{"t":"Who built it & why","s":"In the 1960s Ecuador's state technical university built a new campus. Oswaldo de la Torre, born in Machachi in 1926 and among the first architects trained in Quito itself, designed three buildings here in 1965 with Alfredo Novillo and César Camacho: mechanical engineering, the hydraulics laboratory, and this complex combining offices, classrooms, and a theatre. Look again at the deep shadow under the hall. From here you can see why a theatre, among all the buildings on campus, gave the architect room to experiment with structure."},{"t":"Structure, materials & light","s":"The eight-hundred-seat auditorium is a thirty-seven-metre block on a raised stone-and-concrete base. Two central walls carry the entire hall and balance both ends roughly eighteen metres outward like a pair of scales. Roughly textured exposed concrete was still new to Quito in 1965, and De la Torre worked it with a builder's feel for material. For an engineering university, the building doubles as an open-air structural lesson: anyone walking past sees how a heavy hall balances on almost nothing."},{"t":"Details to notice","s":"Duck beside the base to locate those twin concrete walls carrying the whole auditorium. Then step back and notice how the angled footprint of the theatre breaks deliberately away from the straight lines of neighbouring campus blocks. De la Torre kept the offices and classrooms plain so the auditorium could take centre stage, so finish by contrasting the rough sculptural hall with the regular grid of the classroom tower behind it."}]},
    "quito/7": {"type":"museum","mins":2,"chapters":[{"t":"The house & the mission","s":"Stop on Calle Cuenca, one block from San Francisco, and read the carved stone lintel above the gateway before stepping inside. Dated 1 July 1671, it starts with the Spanish word Alabado, which means praised, in tribute to the Holy Sacrament. That line replaced an older nickname, the house of the fig tree, on one of old Quito's earliest surviving townhouses, thought to date from the late sixteenth century and rebuilt in 1671 for Captain Diego Miño de Paz y Paredes."},{"t":"History of the collection","s":"Once built around six courtyards, the house drifted from wealthy colonial families into twentieth-century tenements and storerooms. After Fundación La Tolita bought it, architect Luis López began restoring it in 2006 and spent months testing compatible earthen mortars to stabilise the adobe walls. Opened on 11 April 2010, Casa del Alabado owns roughly five thousand pre-Columbian pieces from 7000 BC to the Spanish conquest, with about five hundred on show at a time. Curators group them by Andean cosmology rather than dry chronology so you see them as art."},{"t":"Reading the objects","s":"Take your time among the ceramic figures, obsidian mirrors, and goldwork set in quiet, dimly lit galleries around planted stone courtyards. Upstairs, seek out the largest work on display, a figure of a shaman in trance. Watch the house itself as closely as the cases. Look, without touching, at the deep window reveals that show how thick an earthen wall really is, and notice how doorway proportions shift across centuries of domestic rebuilding."},{"t":"Pacing your visit","s":"Let the colonial house guide you naturally through the three Andean worlds: below, here, and above. Begin on the ground floor, where cool, dim stone-walled rooms suit ancestors and the dead. Pause in the central patio to trace how open galleries and staircases join rooms from different eras. Then climb up into the brighter upper rooms for the living and the shamans, and leave yourself an unhurried hour to absorb both the art and the old walls."}]},
    "quito/8": {"type":"architecture","mins":2,"chapters":[{"t":"Stand outside","s":"Step inside Parque La Carolina and look back at the park edge to take in IQON at full height. At roughly one hundred and thirty-one metres and thirty-three storeys, with two hundred and twenty flats, it passed the Basílica in December 2022 to become Quito's tallest building at the time. Follow the curving corner as stacked concrete boxes twist slightly on each floor to turn views toward the park and Pichincha. Neighbouring towers by international studios turn this park edge into an open-air display of high-altitude housing."},{"t":"Who built it & why","s":"Parque La Carolina began as a boggy cattle hacienda. Quito bought most of the land in 1939 and laid out the park from 1976, yet the old valley airport kept nearby towers capped at about fifteen storeys. Once the airport moved out in the 2010s, the limit jumped to forty storeys and the skyline shifted fast. Developer Uribe Schwarzkopf brought in Moshe Safdie, Jean Nouvel, Carlos Zapata, and Denmark's Bjarke Ingels Group, known as BIG. Unveiled in October 2018 and finished in late 2022, IQON was BIG's first South American project."},{"t":"Structure, materials & light","s":"BIG wanted every flat to have soil, trees, and outdoor space, as if La Carolina climbed straight up the tower. Rotating each concrete box opens up planted terraces and angled mountain views. Apartments face west toward the park and Pichincha, offices take the eastern side, and a ground-level passage connects the street directly into La Carolina. Even the trees have a future plan: once they outgrow their terrace planters, they are meant to move into Quito's public parks."},{"t":"Details to notice","s":"Scan the regular exterior grid to pick out the three-storey module that repeats up the facade. Look closely at the trees jutting out from those boxes, then look up beneath the overhanging terraces for angled concrete undersides. Those bulges are the deep concrete tree planters for the flat above, and they dip straight down into the ceiling of the home underneath. If the ground-floor passage is open, walk through from the street to see how the tower meets the park."}]},
    "quito/9": {"type":"landmark","mins":2,"chapters":[{"t":"Scale & first view","s":"Step out at Cruz Loma station, walk to the rail, and look straight down the valley. In eighteen minutes, this two-and-a-half-kilometre cableway of eighteen six-person cabins lifts you from three thousand one hundred and seventeen metres at Estación Motriz to three thousand nine hundred and forty-seven metres, with the swing ridge climbing past four thousand and fifty metres. Quito's layout clicks at once: a long ribbon of a city squeezed tight between two parallel mountain walls, with colonial Quito on small knolls and neighbourhoods climbing every slope."},{"t":"How the landscape formed","s":"You are standing on Cruz Loma, an eastern shoulder of Rucu Pichincha on the active Pichincha volcano. Its neighbouring vent, Guagua Pichincha, erupted on 5 and 7 October 1999. Follow the dark green lines winding between Quito's houses far below; those are the deep volcanic ravines slicing across the city. On a clear morning, look straight south down the valley for the white snow cone of Cotopaxi."},{"t":"People and the landscape","s":"Until 2005 this ridge took a stiff hike of several hours, so few Quiteños had seen their city from here. A municipal-backed consortium signed the contract in 2003 and opened the lift on 24 May 2005, with a thirty-million-dollar phase adding shops, cinemas, and an amusement park. Lawsuits piled up by 2008 and lower shops closed, yet the lift stayed popular. After a brake fault on 6 July 2023 stranded seventy-five riders, it reopened in September 2023 with backup power, cameras, cabin GPS, and a revised rescue plan."},{"t":"Experiencing it","s":"From the cabin window, watch eucalyptus woods give way to yellow high-altitude grass. Up on the ridge, pick out the rounded dome of El Panecillo with its Virgin, and see how the old town spreads directly north of it. Stick to the viewpoints, grassland paths, and swings near the upper station, where thin air already slows every step. Skip the push toward the four-thousand-six-hundred-and-ninety-eight-metre Rucu Pichincha summit, a serious mountain hike with a grim record of hypothermia deaths and armed robberies."}]},
    "otavalo/0": {"type":"landmark","mins":2,"chapters":[{"t":"Scale & first view","s":"Pause on the first high rise above Laguna de Cuicocha and let both views sink in. To your left drops a three-kilometre volcanic crater filled with dark caldera water at three thousand and sixty-four metres; to your right stretch patchwork farms and distant peaks. The anticlockwise Gorky Campuzano loop runs twelve to fourteen kilometres, though some guidebooks quote ten, over a rolling ridge climbing past three thousand two hundred metres. Allow four to five steady hours inside free-entry Cotacachi-Cayapas National Park."},{"t":"How the landscape formed","s":"Before water filled this basin, a dome of stiff lava sat at the foot of old Cotacachi volcano. About three thousand one hundred years ago it blew apart, and scalding clouds of ash and rock tore down the valleys until the emptied ground collapsed into a round crater. A second violent phase came roughly two hundred years later. Rain and meltwater filled the lake, and younger, rounded lava islands pushed up inside. Dormant rather than dead, the volcano has been monitored continuously by Quito's Geophysical Institute since 2011."},{"t":"People and the landscape","s":"In Kichwa, Cuicocha means guinea pig lake, or Kuychikucha, rainbow lake. Seven nearby Kichwa communities of Cotacachi, among them Morochos and Chilcapamba, work with visitors here, and local families still pick mortiño, a small dark berry, on the high ridge. To them the lake is alive. Healers visit ahead of June's Inti Raymi sun festival to wash away bad energy and bring maize offerings for water rites. Routing the trail high on the rim keeps walkers off the water and islands out of quiet respect."},{"t":"Experiencing it","s":"Start near the trailhead on the three-hundred-and-twenty-metre Ruta Sagrada, laid out by indigenous groups and the environment ministry to explain the Andean cross and solar-lunar calendar. Out on the rim, scan the damp inner crater wall for wild orchids and tough fleshy-leaved shrubs fed by lake mist. Contrast the rounded lava islands with the steep, fractured caldera walls, check cut trail banks for pale bands of erupted stones, and look outward to Imbabura with farmed fields halfway up its flanks."}]},
    "otavalo/1": {"type":"architecture","mins":2,"chapters":[{"t":"Stand outside","s":"Come to Plaza de los Ponchos early in the morning or on a quiet weekday first, before Saturday's craft market spills across surrounding streets. When the booths are empty, you can see the bare concrete geometry of Mercado Centenario: ninety hexagonal concrete parasol stalls and fourteen circular stalls spread across more than seven thousand three hundred square metres. Declared national cultural heritage in 2008, this tidy grid almost vanishes on Saturdays beneath tarps, poles, ponchos, blankets, felted hats, and bags."},{"t":"Who built it & why","s":"Kichwa Otavalo weavers traded cloth before the Incas reached this valley around 1495. In 1563 Spanish officials opened a forced workshop that held six hundred and five indigenous labourers by 1684. In 1917 weavers matched Scottish tweed and revived trade themselves, and the 1964 land reform freed families from hacienda work to weave at home. When crowds outgrew the old square, Dutch graduate Tonny Zwollo won Delft's 1970 Prix d'Excellence for this plaza, built from 1971 to 1973 with Dutch funding and the Instituto Otavaleño de Antropología."},{"t":"Structure, materials & light","s":"Zwollo designed one modest unit and repeated it ninety times. Study any single concrete booth and you see how it works like a small house for one vendor, with its own bench, display counter, and overhead concrete canopy. On quiet days those crisp rows keep the square calm and ordered. On Saturdays, vendors wedge temporary poles against the fixed concrete stalls to stretch plastic tarps across the aisles, so the solid grid holds a sprawling market together without boxing anyone in."}]},
    "cotopaxi/0": {"type":"landmark","mins":3,"chapters":[{"t":"Scale & first view","s":"Stand out on the páramo plain early in the morning and look up at Cotopaxi before midday clouds wrap the summit. At five thousand eight hundred and ninety-seven metres, Ecuador's second highest peak after Chimborazo rises two full kilometres above the flat grassland around you. Its base stretches roughly twenty kilometres wide, and the summit crater spans about eight hundred by six hundred and fifty metres. Notice how even both flanks look, the mark of a young volcano built faster than rain can wear it down."},{"t":"How the landscape formed","s":"Cotopaxi is a stratovolcano of lava, ash, and stone. Its first written eruption dates from the 1530s, and in 1742 French scientists Bouguer and La Condamine watched it erupt while measuring the Earth. Mudflows in 1744 and 1768 wrecked Latacunga, yet its worst day came on 26 June 1877. Hot ash flash-melted the ice cap and sent torrents down three river systems: to Esmeraldas on the Pacific in eighteen hours, across Latacunga's mills and bridges, and through an Amazonian village. Its last eruption ended in July 2023."},{"t":"People and the landscape","s":"The name Cotopaxi is often translated as neck of the moon after its crater, while locals call it Taita, father. Ash builds fertile soil and glacier melt supplies water, yet mudflow valleys now house more than three hundred thousand people. German geologist Wilhelm Reiss and Colombian Angel Escobar made the first ascent on 28 November 1872. Protected as a national park on 11 August 1975, it gained South America's first permanent single-volcano monitoring station in 1976, so scientists expect days or weeks of warning ahead of a major blast."},{"t":"Experiencing it","s":"While the cone stays clear, follow the dark streaks running down the white glacier: buried bands of volcanic ash and sun-cut meltwater channels. Below the northern summit, pick out the dark triangle of bare rock that climbers use as a landmark. Then drop your gaze to the base to trace the long valleys starting right at the ice edge that channel mudflows, and spot huge lone boulders resting in the tussock grass wherever past surges ran out of steam."}]},
    "cotopaxi/1": {"type":"architecture","mins":2,"chapters":[{"t":"Stand outside","s":"Turn round halfway up the track from the four-thousand-six-hundred-metre car park and glance back down. The roofs look surprisingly close, because the walk to the José Ribas refuge is only one kilometre long, yet loose volcanic ash and thin air stretch it to forty-five or sixty minutes. Once you reach four thousand eight hundred and sixty-four metres on Cotopaxi's barren northern shoulder, pause outside the door. Take in the low shape, tiny windows, and steeply pitched roofs braced against wind and snow."},{"t":"Who built it & why","s":"Father José Ribas and the San Gabriel school climbing club pushed for a high hut so climbers could rope up at midnight on hard snow. Engineer Carlos López Ramírez built it in 1970 and 1971 after Mont Blanc's Goûter refuge, backed by Joseph Bergé and public offices. Opened on 1 May 1971 and expanded in 1976, it was partly buried by an Easter Sunday 1996 snowslide that killed thirteen people nearby. After 2005 extensions and a contract dispute, the state took over in 2013, repaired it in 2014, and closed it in the 2015 eruption."},{"t":"Structure, materials & light","s":"Nothing extra ever made it up this slope, because hauling every sack of cement to nearly five thousand metres was hard labour. Thick walls of cement, iron, and blockwork block the mountain wind, small windows keep warmth inside, and steep roofs shed snow before it can build up. Inside, two storeys of roughly two hundred and fifty square metres each are lined in warm timber, with a kitchen, big dining room, and bunks for around seventy people supplied by rainwater and melted ice."},{"t":"Details to notice","s":"Notice the contrast as you cross the doorway, from the raw cold cement shell outside to warm timber panelling inside. Sit over hot chocolate or soup in the dining room beside midnight summit teams sorting crampons. Back outdoors, look up at the slope directly behind the hut where the 1996 snowslide broke loose, and on a clear day step onto the terrace to look down across Lake Limpiopungo toward Rumiñahui."}]},
    "quilotoa/0": {"type":"landmark","mins":3,"chapters":[{"t":"Scale & first view","s":"Walk to the edge of Quilotoa village at three thousand nine hundred and fourteen metres and let the drop hit you. If you walked south from Chugchilán on day three, the caldera stayed hidden until that last stride, when the ground falls away into a three-kilometre crater lake ringed by jagged cliffs rising roughly four hundred metres above the water. Sit still for ten minutes before taking photos, and watch cloud shadows repaint the mineral water from dull pewter to bright emerald and back."},{"t":"How the landscape formed","s":"Quilotoa has erupted at least eight times in two hundred thousand years. Its last huge blast hit roughly eight hundred years ago after around fourteen thousand quiet years, and it buried a wide area in ash while hot flows tore down surrounding valleys. Once the magma emptied, the summit collapsed and rain filled the bowl. Rounded domes along the rim are plugs of thick lava pushed up afterwards, and pale bands on the sheer inner walls mark loose ash from earlier eruptions."},{"t":"People and the landscape","s":"Kichwa families of Ponce Quilotoa see the lake as alive. One legend recalls Toa, a shepherd girl loved by a condor who turned into a bird; another ties the name to Kirutwa, from kiru for tooth, for the jagged rim. Land passed from a church order to the state and to local families after the 1960s land reform. Poor soil pushed locals into painting and hospitality: painters organised in 1988, a tourism association formed in 2000, and Ponce Quilotoa became its own community in 2002 before visits peaked around 2010 to 2012."},{"t":"Lava, ash and the distant peaks","s":"Scan the inner cliffs once more to match the rounded lava plugs with the pale bands of erupted ash. In clear morning air, turn away from the lake for the snowy Iliniza peaks and Cotopaxi behind you."}]},
    "quilotoa/5": {"type":"architecture","mins":3,"chapters":[{"t":"Stand outside","s":"From Quilotoa village, trace the uneven sawtooth skyline circling the whole caldera. The full rim track stretches roughly ten kilometres from three thousand eight hundred and ten metres in the north up to three thousand nine hundred and seventy-four metres at the Shalalá overlook. Day three from Chugchilán already covers about three kilometres of this ridge; finishing the circle takes four to five hours and needs an extra day. Across the water, spot the cantilevered wooden deck of Mirador de Shalalá perched right over the cliff."},{"t":"Who built it & why","s":"Shepherds and villagers walked these rim paths for generations, and nearby communities share care of the caldera. In 2013 and 2014 the Ministry of Tourism funded the six-hundred-and-sixteen-square-metre Shalalá overlook for nearly two hundred and thirty-five thousand US dollars. Jorge Javier Andrade Benítez, Javier Mera Luna, and Daniel Moreno Flores designed it, Shalalá residents built it, and it won Ecuador's 2014 Biennial prize. Moreno later returned with Marie Combette and Patricio Cevallos to work with twenty-four families through weekly mingas and an INPC grant; Chaki Wasi finished on 29 December 2023."},{"t":"Structure, materials & light","s":"The architects asked a fair question: why build a lookout where every step already has a view? Their answer has two parts. A steel-framed timber deck cantilevers out over the drop with glass sides so you stand right over thin air, while wide wooden steps tucked underneath give walkers shelter from the ridge wind. Weathered timber sits quietly against grey volcanic ash, and the whole deck can be dismantled. Nearby, Chaki Wasi, Kichwa for straw house, wraps a two-hundred-and-ninety-square-metre circular hall round a cobbled courtyard so every stall gets equal visibility."},{"t":"Details to notice","s":"Notice why the rim is nothing like a neat circle and why the path pitches constantly up and down. High rounded peaks mark thick lava domes that rose on three sides after the collapse, while wind and rain cut deep gaps through loose ash between them. Along your stretch of crest, compare the wild sheer cliffs plunging inward with the farmed fields tilted outward. On narrow saddles, glance down at your feet: the track is simply packed volcanic sand."}]},
    "cuenca/0": {"type":"sacred","mins":2,"chapters":[{"t":"Approach & facade","s":"Stand in Parque Calderón and look up at Cuenca's New Cathedral, Catedral de la Inmaculada, beneath three domes clad in blue-and-white glazed tiles from Czechoslovakia. Notice how the twin front towers stop abruptly at mid-height. Original plans called for tall Gothic spires, yet foundation limits and dwindling funds forced builders to abandon them. Right above the round window, pick out the statue of Saint Anne with the child Mary, patron saint of Cuenca."},{"t":"Faith, power & builders","s":"Cuenca's Old Cathedral felt too small for a proud diocese, so Bishop Miguel León asked German Redemptorist brother Juan Bautista Stiehle for a bigger church. A farmer's son from Dächingen trained in carpentry and ironwork, he had no architecture degree, yet drew plans one hundred and five metres long and forty-three and a half metres wide, with a fifty-three-metre dome for eight thousand people. He directed work from 1885 until his death in 1899; Isaac María Peña, Manuel María Palacios Bravo, and Gastón Ramírez finished the build in 1975 after its 1967 consecration."},{"t":"Inside the space","s":"Step onto the Italian Carrara marble floor and look down the one-hundred-and-five-metre nave to the gilded baldachin modelled on Saint Peter's in Rome. Stiehle worked Romanesque round arches, Gothic tracery, and Renaissance cupolas into local brick and lime. Rather than light the altar alone, he lined up three huge domes down the nave so daylight steps forward as you walk. Rain now seeps into masonry cracks, so since 2024 crews have coated vaults and domes with aged lime and brick-kiln ash while keeping the church open."},{"t":"Close-up details","s":"Compare the three stained-glass programmes inside. Pale German windows light the presbytery, Belgian glass fills the transepts and high domes, and the 1958 to 1970 side-aisle windows and main rose window were designed by Basque artist Guillermo Larrazábal and made in Cuenca by Álvarez González. Guided tours drop into the burial crypts, where master builder Luis Antonio Chicaiza rests alongside bishops and poets, then climb one hundred and sixty-five steps to the terrace right beside those blue-and-white domes."}]},
    "cuenca/1": {"type":"plaza","mins":3,"chapters":[{"t":"Reading the space","s":"Walk down to El Barranco, where the neat grid of Cuenca's old town stops dead at a steep green bluff above the Tomebamba river. Cross to the south bank near the Centenario bridge and look back across roughly two kilometres of riverbank and about one hundred and twenty listed houses. What looks like a modest one- or two-storey front on Calle Larga hides three or four extra storeys stacked down the slope behind it, invisible from the road above."},{"t":"History underfoot","s":"For centuries this bluff was Cuenca's working back side. A Spanish water mill ran at El Vado in 1535, before the city was founded. Houses faced the main square and turned yards and gardens toward the river, where people milled wheat, washed hats, and fished. Most visible homes rose in the nineteenth and twentieth centuries without a single architect. On 3 April 1950 a landslide-fed surge of four hundred cubic metres per second wrecked the El Vado, El Vergel, and half of Juan de la Cruz Pigara's 1840s Todos Santos bridges; a new span opened in 1961 beside Puente Roto."},{"t":"Facades & edges","s":"Nobody planned El Barranco on one drawing board, yet adobe, timber, wattle, brick, and river stone hang together like one terraced wall. Wealthier families added overhanging balconies, and when they moved out from the 1960s, poorer tenants moved in. Named national heritage in 1982 and UNESCO World Heritage in 1999, the bluff repays slow looking. Along Paseo 3 de Noviembre, pick out the house with three open galleries in wood and iron rails, and stand under the Puente Roto's last arch to inspect its cut stone and brick."},{"t":"Light & street life","s":"A municipal plan begun in 2004 respected this piecemeal mix instead of imposing one giant project. Through roughly 2014 it added wide stone stairs, small squares, and grassy riverside paths, while the University of Cuenca took over several historic houses. Walk down the broad stairs past the CIDAP craft centre to the river, where Puente Roto now hosts concerts and art. Then wander down to El Vado, where hat repairers, tinsmiths, and coppersmiths still keep small shops."}]},
    "cuenca/2": {"type":"museum","mins":3,"chapters":[{"t":"The house & the mission","s":"Pumapungo pairs Ecuador's national ethnography museum with a three-hectare archaeological park holding the royal Inca terraces of Tomebamba above the river, and entry to both is free. Jesuits ran a school here from the 1950s until the Central Bank bought the estate in 1980. Archaeologist Jaime Idrovo dug from 1981 to spare ancient walls. Cuenca architects Enrique Malo Abad and César Piedra Landívar won the 1983 competition for this Brutalist complex, opened on 30 July 1992, with the park opening in 2001."},{"t":"History of the collection","s":"Before the Inca came, the Cañari lived in a town called Guapondelig. Around 1470 Túpac Yupanqui built a fort, and his son Huayna Cápac expanded it into Tomebamba, the empire's chief northern city, with a palace, temple, and house of chosen women. It lasted barely two generations. Around 1530, in the war between Atahualpa and Huáscar, the Cañari backed Huáscar; Atahualpa won and wrecked Tomebamba. Colonists quarried its stones until German archaeologist Max Uhle dug here from 1919 to 1923 and confirmed the site."},{"t":"Reading the objects","s":"Inside, walk the ethnography galleries on Ecuador's indigenous peoples and study the site plan, because most ruins outside reach only knee height. Out on the upper park, trace the long parallel foundations of great halls built for armies on the move. Walk to the highest bluff edge for the walls of the Qoricancha, the main temple where priests watched the sun for planting and harvest. Below, follow the carved stone canal across the terraces to a rebuilt pool with fish and ducks, beside a native ethnobotanical garden and rescued-bird aviary."},{"t":"Pacing your visit","s":"Start indoors first, then step outside with the site plan fresh in mind. Take in the upper army halls and Qoricancha above the river, because Pumapungo shows Inca rule up close: take over a place that already matters and stamp your own order across it. Then walk down the terraces one by one and count them. Idrovo reads them as a staged ritual climb toward holy ground, so turn back uphill at the bottom to feel how Inca earthworks made the hill steeper and taller before ending at the canal, garden, and aviary."}]},
    "cuenca/3": {"type":"architecture","mins":2,"chapters":[{"t":"Stand outside","s":"Start across Parque Calderón before you cross the road, or stand at the corner of Sucre and Benigno Malo. Right opposite Cuenca's colonial and French-inspired facades sits a blunt piece of mid-century modernism. You will see a tall office tower, a long low horizontal wing cutting across it, and a glazed council hall lifted clean off the pavement. It never tries to blend in, and seventy years on, people here still argue about it."},{"t":"Who built it & why","s":"The architect was Gilberto Gatto Sobral from Uruguay, who came to Cuenca in the 1940s to draw up the city's growth plan from 1947 to 1949. Under Miguel Ángel Estrella, remembered as Cuenca's first liberal mayor, the city held a competition for practical municipal offices. Designed in 1953 and dated 1954, this complex replaced an older two-storey town hall whose clock tower and bells rang for feasts like Corpus Christi. That loss still stings in local debates."},{"t":"Structure, materials & light","s":"Gatto Sobral refused to build a colonial copy, yet he paid close attention to the historic square. Across roughly 3,080 square metres, he split the complex into five separate blocks: the vertical tower, the long horizontal wing, a second office wing, a library, and the raised council chamber. By setting the ground floor back, he widened the pavement to echo the plaza's covered arcades. Bare columns lift the council hall so citizens walk freely beneath local government."},{"t":"Details to notice","s":"Walk right up to the corner of Sucre and Benigno Malo and watch how the covered walkway stops dead where the tower meets the pavement. Then hunt for the narrow joints between the concrete slabs. Those slim gaps prove that each of the five blocks stands on its own independent frame of columns, beams, and light floor slabs. Finally, step beneath the glazed council chamber, look straight up at the bare columns, and compare the horizontal roofline with the older houses next door."}]},
    "cuenca/5": {"type":"sacred","mins":2,"chapters":[{"t":"Approach & facade","s":"Cross Parque Calderón from the huge brick New Cathedral and you face its quiet predecessor, El Sagrario. Low and whitewashed, it now works as Cuenca's museum of religious art. Before you head through the door, crouch down and check the lowest courses of the outer walls. Wedged right into the colonial adobe and brick are smoothly cut Inca stones hauled here from ruined Tomebamba. Above you rises the 1868 bell tower, which replaced an older south tower."},{"t":"The mason and the parish","s":"Master builder Francisco de San Miguel led the design, and a mason with an indigenous name, Pedro Inga, laid the lime-mortared foundations after 1567. This was strictly the Spanish parish, while indigenous residents worshipped elsewhere. Wealthy families funded side chapels and bought graves beneath the floor, with 1,008 burials logged between 1738 and 1746 alone. Elevated to cathedral around 1787, it closed in 1981."},{"t":"Inside the space","s":"Give your eyes a moment to adjust as you step into the three colonial naves. Between 1999 and 2004, architect Gustavo Lloret directed a major restoration drafted by Patricio Muñoz, which uncovered 1,000 square metres of colonial wall paintings, among them a mural from 1573, alongside roughly 2,000 fragments of human bone. When the church reopened in August and September 2004 as a museum and concert venue, all that layered history stayed visible right inside the hall."},{"t":"Close-up details","s":"At the main altar, look for Daniel Alvarado's near life-size carved wooden Last Supper, with Jesus and the twelve apostles. Nearby sits the carved timber pulpit attributed to Gaspar Sangurima, a noted indigenous Cuenca craftsman. From the altar, look back and up towards Antonio Esteban Cardoso's silent bellows organ from 1739. Outside on the tower, find the plaque honouring the 1739 French Geodesic Mission, which triangulated the equatorial arc from the old spire and called it more famous than the Pyramids of Egypt."}]},
    "cuenca/6": {"type":"architecture","mins":2,"chapters":[{"t":"Stand outside","s":"Stop halfway along the block on Presidente Córdova street and look straight up over the traffic. Suspended above the road is a concrete skybridge that joins two halves of one building. This is Cuenca's Casa de la Cultura, finished in 1954 or 1955, right after the town hall. If you have just seen the Palacio Municipal, you will recognise the same restrained hand working on a far tighter, trickier urban plot."},{"t":"Who built it & why","s":"Ecuador founded the Casa de la Cultura in 1944 to give each province a permanent home for books, theatre, and visual art. Azuay hired Gilberto Gatto Sobral, the Uruguayan architect behind the town hall, to tackle two uneven plots sliced apart by Presidente Córdova street. Decades of wear later shut several rooms. Architect Gabriel Moyano drew up an eight to ten million US dollar overhaul in 2023 and 2024, while a shared workspace for artists opened inside in January 2026."},{"t":"Structure, materials & light","s":"Instead of dividing the institution in two, Gatto Sobral built on both sides of the street and bridged straight over it. Across roughly 13,000 square metres, he skipped ornament altogether and let the awkward plots and the job of each room shape the volumes. The heart of the complex is a 1,200-seat theatre, still called the largest in southern Ecuador. Its glazed ground floor opens straight onto the pavement so plays and gatherings glow out into the street after dark."},{"t":"Details to notice","s":"Stand back on Presidente Córdova and study the overhead bridge. Public access across it closed in 2024, yet it still gives the whole complex its unmistakable outline above passing cars. Next, line your eye along the street wall and notice how the theatre steps forward deliberately ahead of its neighbours to meet the pavement. If you are in central Cuenca on a performance evening, walk past again after dark to see that open ground floor lit up from within."}]},
    "cuenca/7": {"type":"architecture","mins":2,"chapters":[{"t":"Stand outside","s":"Pause on Calle Larga before you step inside and take in the formal front of exposed brick. From the street, this looks like a neat two-storey French neoclassical house. That is a clever illusion. Walk round to the riverside or out to the rear garden and you will see three more storeys stepping down the cliff of El Barranco towards the Tomebamba river. Those five levels span roughly 2,000 square metres and now hold Cuenca's free municipal museum."},{"t":"Who built it & why","s":"Between 1910 and 1917, Remigio Crespo Toral's family reworked an older colonial house inherited in 1886 into a grand riverside home. Crespo Toral was a poet, lawyer, and politician, well known across Cuenca around 1900. Local studies credit the design to him or to Juan Teodoro Thomas Muñoz, a Chilean engineer working on Cuenca's Monay power plant. Founded in 1947, the municipal museum moved here in 1967, bought the house in 1981, and closed it as unsafe in 1991."},{"t":"Structure, materials & light","s":"The house wears two different faces. On Calle Larga, its bare brick facade dated 1917 was a novelty that set a local fashion. Behind that European front, the walls are still traditional Andean adobe, cane and mud, and timber. Towards the river, the building relaxes into timber galleries and terraced gardens. Damp and wood-boring insects nearly ruined it until a World Monuments Fund watch listing in 2014 sparked careful repairs, and the museum reopened in May 2017 with around 28,000 objects."},{"t":"Details to notice","s":"Take the main staircase slowly, because every room gathers around it and ties all five storeys together. On the third floor, pause to find Cuenca's original 1557 founding charter, then walk through to the rear windows overlooking the Tomebamba. Inside the poet's study, restored first as a conservation model, look up at the ceiling relief. It is thin pressed metal rather than plaster. Finish in the rear garden beneath old magnolia and walnut trees, and look back up the cliff."}]},
    "cuenca/8": {"type":"architecture","mins":2,"chapters":[{"t":"Stand outside","s":"Cross to the far side of Calle Larga first so you can take in the whole exterior of Mercado 10 de Agosto. What looks at first like a lively riverside block is wrapped in bold street art, with a huge mural painted by French artist Zemar and Cuenca's Martín Arévalo that portrays one of the market's own vendors. Step inside and the smell of fresh herbs, flowers, and roasting pork hits you straight away."},{"t":"Who built it & why","s":"The market rose between September 1953 and November 1954 under mayors Luis Moreno Mora and Miguel Ángel Estrella Arévalo, named for Quito's 10 August 1809 independence call. Archival photographs credit Quito firm Mena Atlas, with Eduardo Mena directing and Luis Andino as designer. In 2004, architects Fabián Orellana Serrano and Augusto Pesántez Urgilés, with engineer Diego Cordero under mayor Fernando Cordero, rebuilt the cramped hall. Twenty years on, in 2024, it became Azuay's first certified Gastronomic Market."},{"t":"Structure, materials & light","s":"Underneath the lively bustle sits a rationalist reinforced-concrete frame designed to give both wealthy and working-class neighbourhoods in the centre a clean, orderly place to shop. The 2004 rebuild opened a bright central interior courtyard and packed in 650 stalls, escalators, and a lift. Downstairs belongs to produce, flowers, dairy, and medicinal herbs brought in by women from nearby villages. Upstairs, roughly eighty food stalls feed up to 1,000 lunchers at once."},{"t":"Details to notice","s":"Browse the lower herb stalls first. Many of those fragrant green bundles are not for cooking, they are for teas and limpias, traditional cleansings. On Tuesdays and Fridays, healers brush adults and children down with fresh herbs to clear away bad energy. Always ask before taking a photograph. Notice the white straw hats worn by many vendors, still the region's signature headwear. Then head upstairs around noon, walk a full lap past the whole roast pigs, and sample before you pick a stall."}]},
    "cajas/6": {"type":"ancient","mins":2,"chapters":[{"t":"Arrival & setting","s":"You are not standing at Paredones de Molleturo today, because reaching those unrestored ruins means a four- to five-hour walk down from Guagrahuma to about 3,000 metres on the park's western flank, where the Molleturo highway often slides shut. Instead, pause on one of Cajas's central trails and look west along the corridor of the García Moreno route. Somewhere far down that rainy descent towards the Pacific sit the great walls that once guarded the mountain pass."},{"t":"Society & ritual","s":"Already standing by the early sixteenth century, Paredones was a Cañari and Inca control post, though scholars remain unsure who built it first. Here the road mattered most. Along this link from highland Tomebamba to the Pacific, coastal shell, salt, and cotton travelled uphill while highland grain and tools went down. Chronicler Cabello Balboa wrote that Huayna Cápac returned from the coast along these rough tracks. Under Spanish rule, it stayed open as a tambo, the lone dry-season shelter between Naranjal and Cuenca."},{"t":"Stonework & alignment","s":"Its name, Paredones, simply means great walls. Built of thick stone masonry, the unrestored complex holds several rooms, an open plaza, and a stepped stone platform. Whoever controlled this hillside collected a share of passing trade and offered food and shelter in return. That plaza and stepped platform also sent an unmistakable political signal to coastal travellers climbing up into the highlands, long before Tomebamba came into view."},{"t":"Among the stones","s":"Even without hiking to Molleturo, keep your eyes on the central Cajas trails for straight lines of flat stones from this pre-Columbian road network. Across the park, twenty-eight archaeological sites are logged from early farming villages to the Inca era, yet archaeologist Ernesto Salazar noted in 2004 that Paredones has never been excavated. Use Ingapirca's fieldstone walls and plaza to picture it, and look for the Inca road map from Tomebamba to the sea at Pumapungo in Cuenca."}]},
    "ingapirca/0": {"type":"ancient","mins":2,"chapters":[{"t":"Arrival & setting","s":"Before you climb the stair onto Ingapirca's Temple of the Sun, walk the entire outside perimeter on foot. Rising straight from the hill's crest, this curved green-andesite oval looks almost out of place in the mostly rectangular Inca world. The retaining wall stands roughly three to four metres high and runs just over thirty-seven metres long by twelve metres wide, and it wraps a natural boulder outcrop right into the ridge."},{"t":"Society & ritual","s":"The Cañari knew this land as Hatun Cañar, and the hilltop rock may have been their sacred origin site. In the second half of the fifteenth century, likely under Huayna Cápac, Inca masons wrapped that boulder inside their temple rather than erasing it. Their rule lasted only two or three generations. After the Spanish conquest, livestock grazed here and locals stripped stone, until La Condamine, Humboldt, and bishop González Suárez drew attention to the ruins before state protection arrived in 1966."},{"t":"Stonework & alignment","s":"Step close to the curved wall and check the joints. Every block of pillow-dressed green andesite, quarried at Hato de la Virgen one kilometre north, fits bone-dry without a scrap of mortar over local clay and rubble fill. Guides often claim solstice sunlight shoots straight into the twin-chamber sanctuary above. In truth, a 1984 survey by Ziólkowski and Sadowski showed its east and west doorways cast alternating bands of morning and afternoon light across the seasons to track a farming calendar and solar feasts."},{"t":"Among the stones","s":"As you circle the base, spot where raw bedrock breaks out beneath the cut courses and locks the oval onto the ridge. Then climb up and stand inside the small upper chamber between its sunrise and sunset doorways. Notice how the masonry here differs from the lower retaining wall. Parts are modern repairs from the 1967 clearing, and roughly twenty-five local villagers added new drains and waterproofing atop the oval in 2022 and 2023 with United States funding."}]},
    "ingapirca/1": {"type":"ancient","mins":2,"chapters":[{"t":"Arrival & setting","s":"Start your walk through Ingapirca right here at Pilaloma, closest to the entrance, so the cultures unfold in order. What you see are low stone foundations that flare gently at one end around a sunken, paved courtyard. Right in the middle stands a lone upright andesite pillar, about a metre and a half tall. This is the oldest Cañari heart of the complex, occupied roughly from 990 to 1400, centuries before the Inca ever arrived."},{"t":"Society & ritual","s":"Found by Juan Cueva Jaramillo in 1970 and excavated by a Spanish team in 1974, Pilaloma was an eight-room house for storing large jars and grinding grain. Beneath the courtyard paving beside the standing stone lay a river-cobble tomb holding eleven bodies in a semicircle with feet pointing inwards, almost all women. At the centre rested a woman aged twenty to thirty with copper rings, bells, long dress pins, and shell beads. Excavators read her as a priestess."},{"t":"Stonework & alignment","s":"Pilaloma proves a woman could hold the highest religious rank in Cañari society, though nobody can prove whether the other ten died to accompany her. When the Inca built nearby, they left her standing stone untouched. Look along the axis of the courtyard straight through that upright stela. One face once wore red paint and points towards the sunset on the twenty-first of June. Researchers spotted an earlier Cañari sky-watching tradition here, two hundred metres from the later Inca temple."},{"t":"Among the stones","s":"Stand beside the stela and picture that collective grave dug more than two metres straight down beneath the flagstones under your feet. Then trace the low wall foundations around the edge and count the eight rooms. Six of them open directly onto this paved court. Before you move on, turn and look up towards the oval Temple of the Sun on the ridge. You see at once how closely the Inca chose to build next to this older sanctuary."}]},
    "ingapirca/2": {"type":"ancient","mins":2,"chapters":[{"t":"Arrival & setting","s":"As you walk up the raised path between Pilaloma and the oval temple, the slope opens out into long rows of rectangular foundations and shallow circular pits. Every upper wall and thatched roof vanished centuries ago, and locals later carried off loose stone for new houses. Yet from this walkway, the whole layout of Ingapirca's working quarter lies clear below you, built by Cañari and Inca hands between roughly 1000 and the early sixteenth century."},{"t":"Society & ritual","s":"Ingapirca was far more than a hilltop shrine. As an imperial station on the Qhapaq Ñan highway, it had to lodge priests, officials, soldiers, and work crews, and host local communities in return for their labour. Food and chicha, fermented maize beer, kept that bargain alive. Four rectangular rooms beside a paved lane once held huge chicha jars, and next door opens a thirty-metre square plaza where crowds sang and danced at feasts until the Spanish conquest stopped civic life here."},{"t":"Stonework & alignment","s":"Compare the rough, mud-mortared fieldstone here with the smooth cut andesite of the temple ahead. Andean builders signalled rank straight through their masonry, and practical work came before show. Near Pilaloma, stone-lined circular pits are the bases of qollqa granaries that kept provisions cool and dry. Further on, the La Condamine corridor complex, excavated in 1975 over older graves of folded bodies, mostly women, may have housed passing travellers or the chosen women who tended the shrine."},{"t":"Among the stones","s":"Inspect the circular storage pits first to see how the stone lining held grain off the damp highland earth. At the rectangular storerooms, notice the raised stone thresholds built across the doorways to block rainwater and mice. Look down for the cobble-paved lane threading between the storage blocks. Then step into the middle of the thirty-metre plaza and turn slowly in a full circle. Even reduced to low walls, the buildings still frame it like a stage."}]},
    "ingapirca/3": {"type":"landmark","mins":2,"chapters":[{"t":"Scale & first view","s":"Drop down the signposted loop behind the Temple of the Sun into green pastureland and the deep valley of Intihuayco, the ravine of the sun. Ahead rises a weathered cliff roughly twenty-five metres high. Do not stand straight in front of it or you will see nothing at all. Walk well off to the side and look back in profile. Suddenly a brow, heavy nose, and chin line up against the sky. That is Cara del Inca, the face of the Inca."},{"t":"How the landscape formed","s":"Wind and rain did almost all the sculpting here and wore the soft stone down into strange ledges along the ravine. Archaeologists Albert Meggers and Juan Cueva Jaramillo judged the cliff completely natural, with at most minor hand-shaping around the nose. Further along the path, a boulder nicknamed the Turtle shows how easily these eroded Andean hillsides invite human eyes to find shapes in raw rock."},{"t":"People and the landscape","s":"Guides love naming the cliff after Túpac Yupanqui, Huayna Cápac, or Atahualpa, without a scrap of evidence. Yet in Andean thought a rock or spring could be a living presence, much like the boulder inside the temple above. Nearby lies the Ingachungana, or game of the Inca, a sandstone outcrop genuinely cut by hand into basins, steps, and narrow channels. Some call it the Inca's bath, while historian González Suárez read it as a solar tracker, though part has already fallen into the ravine."},{"t":"Experiencing it","s":"Even if the rock face takes some imagination, the valley loop rewards the stiff climb back up. Walk past the crag and glance back from the side until the profile snaps into focus. At the Ingachungana, crouch by the sandstone and trace a carved channel from basin to basin. Finally, pause at the bottom of the trail and look up at the ridge. Seeing the oval temple command the skyline puts the whole sacred ground in context."}]},
    "ingapirca/4": {"type":"museum","mins":2,"chapters":[{"t":"The house & the mission","s":"Step into the four compact rooms right by the entrance before you head up to the ruins. Architect Alfonso Ortiz designed this building using local materials and traditional methods for the Ingapirca commission with funding from Ecuador's Central Bank. It began operating in 1985 and was formally inaugurated in 1987. In 2002 a newspaper praised it as Ecuador's most admired site museum, and when a passing highland squall hits the ridge, its roof is a welcome shelter too."},{"t":"History of the collection","s":"On the twenty-ninth of January 2018, the Ministry of Culture and the heritage institute opened a renewed display of around 170 objects. Quietly, these rooms push back against the site's name. Ingapirca belongs to the Cañari just as much as to the Inca, and their descendants still live around this valley. Beside excavated finds and the Qhapaq Ñan highway, the galleries cover contemporary food, dress, and music, and in 2025 hosted a Cuenca show linking mobile-phone video with local oral stories."},{"t":"Reading the objects","s":"Begin at the detailed scale model of the complex. Trace the oval temple's east-west axis across it and line the whole site up in your head with the entrance outside. Next, look closely at the pottery. Cañari vessels carry red-and-cream painted patterns, while Inca jars favour tall necks and pointed bases. Finally, spot the copper pieces and marine shells in the cases. Those shells travelled all the way up from the warm Pacific coast along ancient trade routes."},{"t":"Pacing your visit","s":"Give this museum ten unhurried minutes right at the start of your visit, before you walk up to the hilltop. That short pause over the scale model transforms the low stone foundations outside from confusing rubble into a readable town plan. If the sky turns dark and wet halfway round the ruins, duck back in at the end to match the vessels and living village traditions you see in the cases with the hillside you just walked."}]},
    "banos/0": {"type":"landmark","mins":2,"chapters":[{"t":"Scale & first view","s":"About sixteen or seventeen kilometres east of Baños near the village of Río Verde, you hear Pailón del Diablo before you see it. No other waterfall in the gorge hits with this force. Eighty metres of white water slam down in three tiers into a roaring basalt cauldron and throw spray straight up the cliff. First, check which of the two private entrances in Río Verde matches the angle you want, because rival owners run completely different trails on opposite sides."},{"t":"How the landscape formed","s":"Here two very different valleys collide. Flowing down from forested hills, the clear green Río Verde reaches the far deeper canyon carved by the Pastaza river and simply drops off the edge. Across ages of flood and grinding stones, the plunging water has hollowed out smooth curved walls inside dark volcanic basalt. From the suspension bridge, look straight down for the sharp dividing line where the green Río Verde pours into the muddy brown Pastaza."},{"t":"People and the landscape","s":"The name means Devil's Cauldron, after a face locals spot in the rock facing the water. It goes back to the 1940s or earlier, when villager Ángel Lascano said the church punished him for helping invent the joke. Poor roads kept outsiders away until 1992, when the Guevara family cut a trail. Wilfrido Guevara and ten helpers hauled rocks by hand to build stairs and decks. Locals called him the madman of the Pailón, and later Donald Wolfram from Quito opened the second entrance."},{"t":"Experiencing it","s":"No architect designed these steps, yet the pacing works. Every bend hides the fall, then springs it on you closer and louder. Check the tight hand-fitted stone joints beneath your boots as you descend. Duck under the low rock overhang behind the spray where the cliff vibrates through your palms. Expect a soaking, and from the lower deck, study the opposite rock wall for the devil's face. Most families in Río Verde now earn their living from these trails."}]},
    "banos/2": {"type":"sacred","mins":2,"chapters":[{"t":"Approach & facade","s":"Stop in the square named for Father Sebastián Acosta and look up at Baños's dark, twin-towered basilica. Built in semi-Gothic style from locally quarried volcanic stone, it was made to double as an ash-proof shelter whenever Tungurahua wakes up. Before you walk inside, look up at the two towers. They stop noticeably shorter than their broad bases make you expect, finished low in 1929. Then press your palm straight against the wall to feel the stone itself."},{"t":"Faith, power & builders","s":"Local tradition says the Virgin appeared beside the waterfall to promise healing in the hot springs, before an ownerless mule wandered into the square carrying today's statue. People credit her with bringing the springs back after Tungurahua's 1773 eruption and protecting Baños in the 1949 earthquake. Flemish Dominican priest Tomás Halflants began this basilica on the eleventh of February 1904, and Father Sebastián Acosta consecrated it in 1944. Quito's cardinal crowned the statue in 1959, and it became Cultural Heritage in 1997."},{"t":"Inside the space","s":"Step into the three naves and you walk straight into a town diary of danger and rescue. Between 1938 and 1944, Father Acosta commissioned Dominican artist Fray Enrique Mideros, born in Imbabura and brother of painter Víctor Mideros, to paint the large murals and miracle canvases along the walls. No museum in this region gives you a clearer sense of how a town lives beside an active volcano."},{"t":"Close-up details","s":"Walk past Mideros's panels in order like pages in a book. Read the Spanish captions underneath, because each painting logs a real survivor, a date, and a catastrophe, from bridge falls and fires to earthquakes and blasts with Tungurahua aflame in the background as the Virgin reaches in to save them. Back outside, run your fingers over the black and reddish volcanic blocks side by side. Both come from the same slopes, pitted with tiny holes left by gas bubbles trapped in molten lava."}]},
    "banos/3": {"type":"landmark","mins":2,"chapters":[{"t":"Scale & first view","s":"Up on the Runtún ridge at 2,600 metres, this simple wooden treehouse sits roughly two and a half kilometres from the crater of Tungurahua. On a clear morning, the snow-dusted volcanic cone fills the sky right across the valley. In cloud, all you see is blank grey mist from a busy wooden plank, so it pays to wait for a break in the weather before coming up. On the drive here, notice how new viewpoints now crowd beside working ridge farms."},{"t":"How the landscape formed","s":"Across the gorge rises one of Ecuador's liveliest volcanoes, quiet since 2016 after years of heavy activity. Look straight at its upper slopes and trace the dark scars cut down from the summit. Those channels were carved by past lava, hot pyroclastic flows, and mudflows pouring towards the Bascún gorge below. When Tungurahua woke in October 1999, all 17,000 people in Baños had to evacuate, and another major blast shook the valley in July 2006."},{"t":"People and the landscape","s":"The fame came later. After the 1999 evacuation, Runtún electrician and volunteer firefighter Carlos Neptalí Sánchez Carrasco became an unpaid watcher for Ecuador's Geophysical Institute. In 2000 he built this wooden treehouse, hosted seismic, tilt, and gas sensors, and stayed on the radio through falling ash and rock in July 2006. That same year he hung a rope swing for his grandchildren. A 2014 eruption photo turned it into the famous Swing at the End of the World."},{"t":"Experiencing it","s":"Before you queue for the swings, step inside the little treehouse itself. Notice how its narrow opening aims straight at Tungurahua's cone rather than down at Baños. Stand there for a minute and picture a night of roaring rock, red glow, and crackly radio reports keeping a sleeping town safe. Then walk over to the swing and glance at the ground underneath. That dizzying sheer drop is partly an optical trick played by the steep angle of the hillside."}]},
    "chimborazo/0": {"type":"architecture","mins":2,"chapters":[{"t":"Stand outside","s":"Take your time stepping out of the car at the end of the eight-kilometre gravel track from El Arenal. You are at 4,850 metres, the highest point most visitors to Chimborazo ever reach, and even the short walk from the car park to the door will slow your breathing right down. Around the stone refuge stretches bare red and grey volcanic ash where almost nothing grows. On a clear day, turn west and watch the Andes drop away towards the coast."},{"t":"Who built it & why","s":"On the fourth of January 1880, Edward Whymper made Chimborazo's first recorded ascent with two Italian guides from Valtournenche, Jean-Antoine and Louis Carrel. Local signs call them brothers, Hermanos Carrel, though Whymper's 1892 book confirms they were cousins, Primos Carrel. Climber Fabián Zurita, who died in October 2026 on his ninety-second birthday, had led an earlier 1964 shelter at 4,900 metres. This hut rose in the 1970s and 1980s, was refurbished from 2011 to 2015, and reopened under Riobamba in April 2022."},{"t":"Structure, materials & light","s":"Look at the building's low profile and small windows. Everything about this stone shelter tells you how fiercely wind and cold strike this ridge. It was designed as a practical bunkhouse where summit teams could acclimatise and rest in its fifty-two bunks before midnight starts across hard snow. Today most visitors are day-trippers who stay under an hour, warm up over hot tea in the simple café, use the toilets, and never tie into a rope."},{"t":"Details to notice","s":"Before you head back down, stop by the memorial stones and brass plaques clustered near the hut. They carry the names of climbers who died on the slopes above, a sobering reminder of what the mountain demands. Look down at your boots and inspect the ground, a loose scatter of red and black lava grains and pale ash. Then follow the footpath uphill with your eye to the tiny roof of the Whymper refuge. It looks close, yet it sits 150 metres higher."}]},
    "chimborazo/1": {"type":"architecture","mins":2,"chapters":[{"t":"Stand outside","s":"You have just walked roughly one kilometre up loose volcanic scree from Carrel Hut and gained only 150 metres in height, yet the thin air at 5,000 metres slows almost everyone to a crawl. Stand still by the elevation sign outside the Whymper refuge and count your breaths for one full minute. Turn back towards the roadhead far below and spot the tiny parked cars. That quick glance shows the true scale of this flank."},{"t":"Who built it & why","s":"The hut honours Edward Whymper, first up the Matterhorn in 1865, who came to Chimborazo to study how human bodies cope with thin air. When sceptics doubted his January 1880 summit, he returned in July via a different face with two Ecuadorians, David Beltrán and Francisco Campaña. In June 1979, Ecuador's national tourism office built this refuge close to the ice. A 2024 assessment found it closed and in poor repair, yet day-walkers still climb here to touch the wall."},{"t":"Structure, materials & light","s":"Designed for forty-eight climbers with bunks, shelter, and a kitchen, the refuge sits as close to the ice as a building can safely get. On foot, its doorway marks a clear dividing line. Below here, any steady walker can climb up the scree, and Laguna Cóndor Cocha lies another 500 metres ahead at 5,100 metres. Beyond the hut, the glacier begins, and nobody goes higher without an accredited alpine guide and full ice gear."},{"t":"Details to notice","s":"Look up the slope behind the hut to the sharp boundary where rust-brown volcanic rock meets blue glacier ice. Over recent decades that ice line has crept steadily higher. Below the bright snow, pick out bands of grey, dirty ice, which is older glacier coated in volcanic sand. Keep an eye on the dark cliffs beneath the ice cap too. Once morning sunlight warms the rock, loose stones begin to clatter down. It is a clear reminder of where walking ends and mountaineering starts."}]},
    "galapagos/0": {"type":"landmark","mins":2,"chapters":[{"t":"Scale & first view","s":"From Puerto Ayora, a paved stone path leads two and a half kilometres through dry scrub and tall prickly-pear cacti to one of the widest white-sand beaches in Galápagos. This open outer stretch is Playa Brava, where fierce rip currents make swimming dangerous and strictly off-limits. Walk on to the far western end and slip past black lava rocks and mangroves into Playa Mansa, a calm, sheltered turquoise lagoon made for swimming and snorkelling."},{"t":"How the landscape formed","s":"Santa Cruz is volcanic all the way down to the surf, and dark lava lines its south coast. Inside this broad cove, steady Pacific swell has ground shells, coral, and tiny marine organisms into soft, fine white sand layered right over black rock. Even the cactus trunks beside the trail tell an evolutionary story. Look closely without touching them. They grow tall and woody so their pads stay out of reach of grazing giant tortoises."},{"t":"People and the landscape","s":"Protected inside the national park since 1959, Tortuga Bay takes its name from the sea turtles that nest along its dunes. Puerto Ayora locals have always treated the uninhabited shore as their town beach, and walkers still sign in at the trailhead so park rangers know everyone gets back safely. Weather shapes access too. When heavy El Niño rains flooded parts of Santa Cruz in November 2026, the park closed the bay on the twenty-first before reopening it a few days later."},{"t":"Experiencing it","s":"Animals come first here, which is why you will find no bars, loungers, or toilets. On Playa Brava, check the dry sand for marine iguana tracks, twin rows of clawed prints with a tail groove down the middle, or a wide double track from a nesting turtle. Pause by the dark lava between the two beaches until the camouflaged iguanas come into focus, then peer beneath Playa Mansa's mangrove roots for small fish and young white-tipped sharks."}]},
    "galapagos/1": {"type":"landmark","mins":2,"chapters":[{"t":"Scale & first view","s":"Forty-five to sixty minutes by boat from Puerto Baquerizo Moreno off the north-west coast of San Cristóbal, a sheer brown rock pillar juts about 148 metres straight out of the Pacific. Look at it as the boat approaches from the south. The main bulk forms a heavy body and the thin spire rises like a head or paw, which is why locals call it León Dormido, the sleeping lion. In English, it is Kicker Rock, after an old word for a boot."},{"t":"How the landscape formed","s":"Kicker Rock shows how every Galápagos island eventually ends. Molten lava once hit cold ocean water here and exploded into steam, blast after blast. Ash and rock rained down and compacted into soft brown tuff. Study the cliff faces from the boat and you will spot crisp bands, each layer from a single eruption. Over tens of thousands of years, wind and swell wore the cone away and split its toughest core into two sheer walls with a deep channel between them."},{"t":"People and the landscape","s":"Uninhabited and visible from far out at sea, this tall stack guided passing sailors for generations. Today it sits inside the Galápagos National Park and Marine Reserve, open only by boat with a licensed naturalist guide. For residents of San Cristóbal, the rock is both a proud island landmark and steady work for boat crews and guides who bring visitors out from Puerto Baquerizo Moreno to drift straight through the cleft."},{"t":"Experiencing it","s":"There is no beach and nowhere to stand, so the swell and current are for confident swimmers only. Before entering the water, spot the white streaks high on the cliff where boobies and frigatebirds roost. Underwater, the sheer walls force food up from the depths and draw in rich marine life. Inside the channel, look down and along the stone faces as well as ahead. Green sea turtles, spotted eagle rays, sea lions, and Galápagos, white-tip, or hammerhead sharks often pass right beneath you."}]},
    "galapagos/2": {"type":"museum","mins":2,"chapters":[{"t":"The house & the mission","s":"Stroll along Puerto Ayora's eastern waterfront and you arrive at a cluster of low, modest buildings with broad roofs and open sides built for shade and sea breeze. This is the Charles Darwin Research Station, opened in 1964 by the Charles Darwin Foundation under first president Victor Van Straelen, backed by scientists, Ecuador, and UNESCO. Right next door sits the national park's Fausto Llerena Giant Tortoise Breeding Centre. Together they put field science straight to work repairing human damage."},{"t":"History of the collection","s":"In July 1959, a century after Darwin's book, Ecuador declared the national park and scientists created the foundation. Their first emergency hit Pinzón Island, where rats ate every hatchling tortoise. From 1965, director Roger Perry brought eggs here to raise safely until shells hardened, and the first young went back in 1970. Española was down to fourteen adults, yet breeding built a population of nearly 2,000 descendants, with 87 more returned in November 2026. Over 8,000 young tortoises have now gone home."},{"t":"Reading the objects","s":"Compare the shells from one pen to the next. Damp-island tortoises carry low domed shells for ground grazing, while dry-island species grow high saddleback fronts to reach tall cactus pads. Check the painted numbers on the young tortoises, because each colour marks their home island. Then enter the cool, dark room holding the preserved body of Lonesome George, the last Pinta Island tortoise, who arrived in 1972 and died in 2012 without offspring. Notice how his shell arches high above his neck."},{"t":"Pacing your visit","s":"Come here early in your Galápagos stay, before you head out to the other islands. Spending an unhurried hour through the exhibits and breeding pens makes clear why the national park rules are so strict and how hard El Niño events hit local wildlife. As you stroll back out through the garden, pause beside the tall cacti growing among the paths, shaped by the exact same dry coastal conditions as the saddleback tortoises you just met."}]}
  }
};

// Both the app and the recording generator consume the same clean paragraph text.
function parseAudioTags(item) {
  for (const chapter of item.chapters) {
    if (!/\[(scene|map|draw):/.test(chapter.s)) continue;
    chapter.scenes ||= [];
    chapter.s = chapter.s.split("\n\n").map((paragraph, index) => {
      const body = paragraph.replace(/^\[scene:([\w/@-]+)\] +/, (_, key) => {
        chapter.scenes.push({ index, key });
        return "";
      }).replace(/^\[draw:([\w-]+)(?:@([\d.]+)-([\d.]+))?\] +/, (_, key, from = 0, to = 1) => {
        (chapter.drawings ||= []).push({ index, key, from: Number(from), to: Number(to) });
        return "";
      });
      // [map:key@fraction|spoken words] leaves the narration untouched.
      // Fraction is measured within the paragraph, independent of player speed.
      let removed = 0;
      return body.replace(/\[map:([\w-]+)@([\d.]+)\|([^\]]+)\]/g, (tag, key, at, text, pos) => {
        (chapter.mentions ||= []).push({ index, key, at: Number(at), text, start: pos - removed });
        removed += tag.length - text.length;
        return text;
      });
    }).join("\n\n");
  }
}

for (const item of [...Object.values(AUDIO.places), ...Object.values(AUDIO.sights)]) parseAudioTags(item);

// These entries use the same editorial text as the sight and activity pages.
// Run once after the lazy guide files load, and before generating audio.
function completeAudioGuides() {
  const spoken = text => text.trim()
    .replaceAll("4×4", "four-wheel drive")
    .replace(/(\d)[–−](?=\$?\d)/g, "$1 to ")
    .replace(/\b(\d{1,2}):(\d{2})\b/g, (_, h, m) => {
      const hour = Number(h);
      if (hour === 12 && m === "00") return "noon";
      return (hour % 12 || 12) + (m === "00" ? "" : ":" + m) + (hour < 12 ? " a.m." : " p.m.");
    })
    .replace(/\.\./g, ".")
    .replace(/\bMon–Fri\b/g, "Monday to Friday")
    .replace(/\bSat(?= \d)/g, "Saturday")
    .replace(/\bSun(?= \d)/g, "Sunday")
    .replace(/(\d)\s*°C\b/g, "$1 degrees Celsius")
    .replace(/(\d)\s*km²/g, "$1 square kilometres")
    .replace(/(\d)\s*m²/g, "$1 square metres")
    .replace(/(\d)\s*km\b/g, "$1 kilometres")
    .replace(/(\d)\s*kg\b/g, "$1 kilograms")
    .replace(/(\d)\s*m\b/g, "$1 metres")
    .replace(/(\d)\s*cm\b/g, "$1 centimetres")
    .replace(/(\d)\s*%/g, "$1 percent")
    .replace(/\bCOP\s*([\d,]+)/g, "$1 Colombian pesos")
    .replace(/(?:US\$|USD\s*|\$)(\d[\d,]*(?:\.\d+)?)/g, "$1 US dollars");
  const chapter = (t, ...paragraphs) => ({ t, s: paragraphs.map(spoken).join("\n\n") });
  const guide = (type, chapters, sources) => {
    const words = chapters.reduce((n, c) => n + c.s.split(/\s+/).length, 0);
    return { type, chapters, sources, mins: Math.max(1, Math.round(words / 150)) };
  };
  AUDIO.types.activity = { label: "Activity audio guide" };
  AUDIO.types.landscape = { label: "Landscape audio guide" };
  AUDIO.visits = {};
  const kinds = { museum: "museum", market: "plaza", square: "plaza", street: "town",
    village: "town", workshop: "landmark", farm: "landmark", festival: "landmark" };
  // Short sights use the same three passages and source links as their guide cards.
  function sightSources(id) {
    if (SIGHT[id]?.src?.length) return SIGHT[id].src;
    const [city, i] = id.split("/");
    const place = GUIDE[city];
    return place.sights[i].s.map(index => place.src[index]);
  }
  const shortKinds = { church: "sacred", building: "architecture", monument: "landmark", ruin: "ancient" };
  const firstLook = { "salento/1": 3, "mindo/3": 2, "rosario/6": 2, "leticia/5": 1,
    "cocora/1": 3, "filandia/5": 2, "cajas/1": 1, "barranquilla/7": 2 };
  // Reserve shared stories for the stop where they are most useful. Keep
  // the full written accounts intact for readers arriving independently.
  const sightCuts = {
    "santa-rosa/2": { story: 0 },     // The hotel tells the family's founding story.
    "san-andres/5": { story: 1 },     // The marina campaign belongs to McBean Lagoon.
    "chimborazo/3": { story: 2 },     // The destination covers the ice trade.
    "ciudad-perdida/2": { look: 2 },  // Mule supplies belong at the Wiwa camp.
    "tayrona/4": { look: 2 },         // Listen for monkeys on the hike to Arrecifes.
    "santa-marta/6": { look: 1 },     // The Minca guide follows the mill's water pipes.
    "barichara/3": { look: 1 },       // Read wheel marks at the Ráquira pottery.
    "quilotoa/2": { look: 1 },        // Handle pumice on the lakeside descent.
    "otavalo/2": { look: 1 }          // The rim walk covers gas vents on its boat leg.
  };
  for (const [city, place] of Object.entries(GUIDE)) {
    place.sights.forEach((sight, i) => {
      const id = city + "/" + i;
      if (AUDIO.sights[id]) return;
      const type = kinds[sight.kind] || "landscape";
      if (!SIGHT[id]?.intent) {
        // The market walk follows one fruit from the lunch stalls to the palm.
        const market = id === "cali/5" ? [
          "For lunch, follow the smell of coconut milk. The cooks use it to simmer fish and prawns, just as they do on the Pacific coast. These kitchens are tucked among hundreds of stalls in a market that dates back to nineteen fifty-five.",
          "On your way through the stalls, look for lulo, borojó, and chontaduro. Try that last one the way people here eat it, with a little salt and honey."
        ] : null;
        AUDIO.sights[id] = guide(shortKinds[sight.kind] || type, [
          chapter(sight.n, sight.lead),
          { ...chapter("Background", market?.[0] ?? sight.t), topic: "Background" },
          { ...chapter("Look closer", market?.[1] ?? sight.look), topic: "Look closer" }
        ], sightSources(id));
        return;
      }
      const { story, intent, look, src } = SIGHT[id];
      // Start on site. Move a concrete observation ahead of the history
      // and leave the other details for the later stop.
      const cut = sightCuts[id];
      const first = firstLook[id] ?? 0;
      const details = look.filter((_, n) => n !== first && n !== cut?.look);
      const opening = cut?.story === 0 ? [look[first]] : [look[first], story[0]];
      AUDIO.sights[id] = guide(type, [
        chapter("Setting", ...opening),
        { ...chapter("How it changed", ...story.filter((_, n) => n && n !== cut?.story)), topic: "History" },
        { ...chapter(type === "landscape" ? "Reading the landscape" : "Design and use", intent),
          topic: type === "landscape" ? "Landscape" : "Context" },
        chapter("Details to notice", ...details)
      ], src);
    });
  }

  // Wider subjects use a real, named reference in the audio map. Keep these
  // separate from the sight's address and never route through an illustration.
  // Coordinates from OpenStreetMap (via OpenFreeMap), the guide's own stops
  // and geotagged Commons views. Radius is the latitude span on either side.
  const references = {
    "banos/1": ["Agoyán · waterfall road", [-1.39768, -78.38249], .005],
    "barichara/1": ["Old town · street view", [6.63685, -73.22387], .002],
    "barranquilla/3": ["Carrera 54 · Calle 59", [10.99378, -74.79278], .003],
    "cajas/4": ["Toreadora visitor centre", [-2.78323, -79.22181], .009],
    "chicamocha/4": ["Camino Real · Los Santos end", [6.75415, -73.10133], .006],
    "chimborazo/2": ["Chimborazo reserve entrance", [-1.49796, -78.87474], .009],
    "ciudad-perdida/2": ["Trek · suspension bridge", [11.08746, -73.89570], .005],
    "ciudad-perdida/5": ["El Mamey · trailhead", AUDIO.features.mamey.ll, .009],
    "ciudad-perdida/6": ["Teyuna · terraces", "ciudad-perdida/0", .002],
    "cocora/6": ["Cocora · approach road", [4.63757, -75.48746], .006],
    "cocuy/3": ["El Cocuy · main square", [6.40770, -72.44576], .003],
    "cotopaxi/3": ["Limpiopungo · lake end", "cotopaxi/2", .009],
    "cotopaxi/5": ["North road · Loreto Pedregal", [-.52370, -78.45333], .012],
    "galapagos/3": ["El Chato · highland ranch", [-.66753, -90.43082], .006],
    "guatape/4": ["Boat trips · Guatapé waterfront", "guatape/3", .009],
    "guatape/6": ["Calle del Recuerdo", "guatape/1", .001],
    "guatavita/2": ["Chingaza · Piedras Gordas", [4.73701, -73.84240], .008],
    "ingapirca/2": ["Ingapirca · archaeological site", [-2.54079, -78.87364], .002],
    "ingapirca/4": ["Ingapirca · archaeological site", [-2.54079, -78.87364], .002],
    "medellin/9": ["Line L · Santo Domingo station", "medellin/0", .002],
    "mindo/0": ["Birdwatching · San Tadeo", [-.02900, -78.75274], .007],
    "mindo/1": ["Bellavista cloud forest reserve", [-.01598, -78.68089], .006],
    "mindo/3": ["El Quetzal · chocolate workshop", [-.05102, -78.77412], .001],
    "mompox/4": ["Riverfront · Parque San Francisco", [9.24298, -74.42420], .004],
    "nuqui/1": ["Nuquí · tourist pier", [5.70708, -77.26678], .008],
    "otavalo/2": ["Cuicocha · lakefront", [.29286, -78.35833], .01],
    "quilotoa/5": ["Quilotoa · village lookout", "quilotoa/0", .012],
    "riosucio/0": ["Carnival · San Sebastián square", "riosucio/1", .002],
    "riosucio/2": ["Carnival · La Candelaria square", "riosucio/3", .002],
    "rosario/0": ["Isla Grande · Playa Libre", "rosario/6", .006],
    "san-andres/2": ["McBean Lagoon · Iron Wood Hill", [13.35861, -81.35195], .006],
    "santa-rosa/1": ["San Vicente · thermal complex", "santa-rosa/0", .003],
    "santa-rosa/4": ["Termales · Ecoparque", "santa-rosa/2", .003],
    // Surface imagery cannot locate individual underground chambers.
    ...Object.fromEntries([1, 2, 3, 4].map(i => ["zipaquira/" + i, ["Catedral de Sal · complex", "zipaquira/0", .002]]))
  };
  function reference(key) {
    if (!references[key]) return;
    const [mapLabel, target, radius] = references[key];
    if (Array.isArray(target)) return { mapLabel, ll: target, radius };
    const [city, index] = target.split("/");
    return { mapLabel, ll: GUIDE[city].sights[index].ll, radius };
  }

  // Some guides cover a whole town or route. Name the actual stop on the pin.
  const stopNames = {
    "cajas/6": "Paredones de Molleturo",
    "chicamocha/6": "Jordán · bridge",
    "jardin/4": "Jericó Cathedral",
    "manizales/0": "Brisas checkpoint",
    "cotopaxi/4": "Cotopaxi visitor centre"
  };
  // A chapter can also reference a local guide photo directly, e.g.
  // [scene:cocora/1] or [scene:cocora@1] for the second city photograph.
  function localScene(key) {
    if (AUDIO.scenes[key]) return;
    const [photo, imageIndex] = key.split("@");
    const [city, i] = photo.split("/");
    const index = Number(imageIndex || 0);
    const caption = GUIDE_PHOTOS[photo][index][4];
    const sight = GUIDE[city].sights[i];
    const name = caption || sight?.n || PLACES.find(p => p.id === city).n;
    // A contextual photograph can have a different subject from the stop
    // (for example a basket detail for the weavers of Barrio San José).
    AUDIO.scenes[key] = { photo, index, name, city, sightName: stopNames[photo] || sight?.n, ...reference(photo) };
  }
  for (const item of Object.values(AUDIO.places)) {
    for (const chapter of item.chapters) {
      for (const cue of chapter.scenes || []) localScene(cue.key);
    }
  }

  // Local photos illustrating each visit. A number is the index in the
  // destination's sight list. Without a match, label the city view by name.
  const subjects = {
    "salmona-tour": 0, "candelaria-walk": 6, monserrate: 7, "salt-cathedral": 0,
    "cocora-loop": 0, "coffee-farm": 1, "hot-springs": 0, "riosucio-carnival": 0,
    "comuna-13": 3, metrocable: 0, penol: 0, "camino-real": 0, "earth-workshops": 1,
    "chicamocha-hike": 6, "chicamocha-park": 0, "cartagena-walk": 9,
    "san-felipe-visit": 0, palenque: 7, "wall-sunset": 1, "rosario-snorkel": 0,
    "lost-city": 0, "tayrona-walk": 1, "taganga-walk": 4, "battle-of-flowers": 0,
    "gran-parada": 1, "casa-terracota": 1, "guatavita-lake": 0, "pink-dolphins": 1,
    "providencia-reef": 0, "quito-walk": 1, "basilica-towers": 2, "brutalist-quito": 4,
    teleferiqo: 9, "otavalo-market": 1, "cuicocha-rim": 0, "cotopaxi-refuge": 1,
    "quilotoa-loop": 5, "quilotoa-day": 0, "hat-workshop": 4, "cajas-route-1": 0,
    "ingapirca-trip": 0
  };
  // Chapter zero introduces the visit. Subsequent keys are the numbered
  // stops from ONE, in walking order. Reuse coordinates from the guide.
  const stops = {
    "salmona-tour": { 0: 0, 2: 2, 3: 4, 4: 3, 5: 1 },
    "candelaria-walk": { 0: 6, 2: 1, 3: 8, 5: 9, 6: 5 },
    "salt-cathedral": { 0: 7, 2: 1, 3: 2, 4: 0, 5: 3, 6: 4, 7: 5 },
    "cocora-loop": { 0: 0, 2: 1, 3: 2, 4: 3, 6: 4, 7: 0 },
    "hot-springs": { 0: 0, 3: 1, 4: 0 },
    "riosucio-carnival": { 0: 1, 2: 0, 4: 2, 6: 3 },
    metrocable: { 0: 0, 4: 9 },
    penol: { 0: 0, 5: "guatape@1", 6: 3, 7: 0 },
    "san-felipe-visit": { 0: 0, 3: "domes", 5: 0 },
    monserrate: { 0: 7, 3: "terraces", 4: 7 },
    "camino-real": { 0: 0, 5: 6, 7: "barichara" },
    "earth-workshops": { 0: 1, 3: 3, 4: 4 },
    "chicamocha-hike": { 0: 1, 3: 4, 4: 6, 5: 5 },
    "chicamocha-park": { 0: "chicamocha@1", 2: 0, 5: 1, 6: 2 },
    "cartagena-walk": { 0: 2, 3: 4, 4: 3, 5: "clock", 7: "trinidad" },
    "wall-sunset": { 0: "walls", 5: 1 },
    "rosario-snorkel": { 0: 0, 5: 5, 6: 1 },
    "lost-city": { 0: 0, 1: 5, 2: 2, 3: 1, 4: 6, 5: 4 },
    "tayrona-walk": { 0: 4, 2: 3, 3: 2, 4: 0, 5: 1 },
    "guatavita-lake": { 0: 0, 4: "guatavita@1", 6: 1, 7: 0 },
    "pink-dolphins": { 0: 0, 2: "leticia@1", 3: 1 },
    "providencia-reef": { 0: "san-andres", 3: 0, 5: 1 },
    "quito-walk": { 0: "quito-street", 3: "grande", 4: 0, 5: 1 },
    "basilica-towers": { 0: 2, 5: "quito", 7: 2 },
    teleferiqo: { 0: 9, 3: "quito" },
    "brutalist-quito": { 0: 5, 2: "ciespal", 3: 6, 4: 8, 6: 6 },
    "otavalo-market": { 0: 1, 1: 7, 2: 1, 3: 3, 4: "otavalo" },
    "cuicocha-rim": { 0: 0, 6: 2 },
    "cotopaxi-refuge": { 0: 0, 2: 2, 3: "cotopaxi", 5: 1 },
    "quilotoa-loop": { 0: 5, 2: 3, 3: 4, 4: 0, 6: 1 },
    "quilotoa-day": { 0: 0, 3: 2, 4: "quilotoa@1", 5: 1 },
    "cajas-route-1": { 0: 0, 3: 1, 5: "cajas@1" },
    "ingapirca-trip": { 0: "ingapirca", 2: 4, 3: 1, 4: 2, 5: 0, 6: 3, 7: 0 }
  };
  // Only walking sequences with an ordered set of stops get a dotted map
  // connection. Do not join chapters of a city history or a comparison.
  const walks = new Set(["candelaria-walk", "cartagena-walk", "wall-sunset", "quito-walk",
    "cocora-loop", "camino-real", "chicamocha-hike", "tayrona-walk", "cajas-route-1",
    "ingapirca-trip", "lost-city", "quilotoa-loop"]);
  // Activities follow the route. Choose the lead and field observations
  // individually from ONE, leaving shared history to the place or sight.
  // context and route select the two intro paragraphs. Numbers index look.
  const visitEdits = {
    "salmona-tour":      { lead: "context", end: "Water and glimpses of the hills", look: [2, 4] },
    "candelaria-walk":   { lead: "route",   end: "The slope of the cross streets", look: [2, 3, 4] },
    monserrate:          { lead: 3,         end: "The edge of the forest and a buried river", look: [1, 2] },
    "salt-cathedral":    { lead: "route",   end: "Reading the marks left by miners", look: [2, 3, 4] },
    "cocora-loop":       { lead: "context", end: "Water beside the trail", look: [1, 3] },
    "coffee-farm":       { lead: "context", end: "From cherry skins to the cup", look: [2, 3] },
    "hot-springs":       { lead: "context", end: "Birdsong through the steam", look: [2, 3] },
    "riosucio-carnival": { lead: 0,         end: "The last night of the Devil", look: [1, 2, 3] },
    "comuna-13":         { lead: 0,         end: "Life beside the escalators", look: [1, 3, 4] },
    metrocable:          { lead: 0,         end: "Leaving the last houses behind" },
    penol:               { lead: 2,         end: "The rock and the stair builder", look: [1, 4] },
    "camino-real":       { lead: "route",   end: "Marine fossils high above the river", look: [1, 3] },
    "earth-workshops":   { lead: "context", end: "Tools of the builders and paper makers" },
    "chicamocha-hike":   { lead: "route",   end: "Crossing the canyon floor", look: [2, 3] },
    "chicamocha-park":   { lead: "context", end: "The far plateau and the monument", look: [1, 2] },
    "cartagena-walk":    { lead: "context", end: "Shade and street fronts in Getsemaní", look: [1, 2, 4] },
    "san-felipe-visit":  { lead: 0,         end: "Water, vaults and the siege", look: [1, 2, 3] },
    palenque:            { lead: 0,         end: "The conversation between drums" },
    "wall-sunset":       { lead: "context", end: "Turning inland at sunset" },
    "rosario-snorkel":   { lead: "route",   end: "Below the roots and underfoot", look: [1, 3] },
    "lost-city":         { lead: 0,         end: "Drainage on the ridge", look: [2, 3] },
    "tayrona-walk":      { lead: "context", end: "Reading the surf from shore", look: [1, 2] },
    "taganga-walk":      { lead: "route",   end: "Fishing boats and the open sea" },
    "battle-of-flowers": { lead: "route",   end: "A temporary stadium on Vía 40", look: [1, 3, 4] },
    "gran-parada":       { lead: "context", end: "Masks, generations and rival troupes", look: [2, 3, 4] },
    "casa-terracota":    { lead: 0,         end: "Where the clay shell carries weight" },
    "guatavita-lake":    { lead: 0,         end: "Mist and changing colours", look: [1, 2] },
    "pink-dolphins":     { lead: "route",   end: "How a dolphin sees in brown water" },
    "providencia-reef":  { lead: "route",   end: "What to spot below the surface", look: [1, 2] },
    "quito-walk":        { lead: "context", end: "Doorways along a steep street" },
    "basilica-towers":   { lead: "route",   end: "From the vaults to the crypt" },
    "brutalist-quito":   { lead: "context", end: "Formwork and points of support", look: [1, 3] },
    teleferiqo:          { lead: "context", end: "Small signs of altitude", look: [2, 3] },
    "otavalo-market":    { lead: 0,         end: "Clothing on market day", look: [1, 2] },
    "cuicocha-rim":      { lead: "route",   end: "Orchids, hummingbirds and the distant summit" },
    "cotopaxi-refuge":   { lead: "route",   end: "The view from the hut" },
    "quilotoa-loop":     { lead: "context", end: "Fields on the ridges", look: [1] },
    "quilotoa-day":      { lead: "route",   end: "Fresh scars on the crater walls", look: [2] },
    "hat-workshop":      { lead: "route",   end: "Judging a finished hat" },
    "cajas-route-1":     { lead: "route",   end: "Glacier marks and cushion plants", look: [1, 3] },
    "ingapirca-trip":    { lead: 0,         end: "Stonework in sunlight and rain" }
  };
  // Keep the map links with the walk when its directions are removed
  // from the destination essay. Match the spoken text after unit expansion.
  const trailLinks = {
    "cocora-loop": [[2, "suspension bridges", "quindioRiver"], [4, "ridge farmhouse", "montana"], [6, "wax palms", "palmas"]],
    "lost-city": [[1, "El Mamey", "mamey"], [2, "Buritaca river", "buritaca"], [6, "El Mamey", "mamey"]],
    "quilotoa-loop": [[2, "Isinliví", "isinlivi"], [3, "Toachi gorge", "toachi"], [5, "Quilotoa village", "quilotoaRim"]]
  };
  function addVisit(id, city, title, type) {
    const { intro, steps, look, src } = ONE[id];
    const edit = visitEdits[id];
    const leads = { context: intro[0], route: intro[1] };
    const opening = edit ? [leads[edit.lead] ?? look[edit.lead]] : [look[0], ...intro];
    const observations = edit?.look ? edit.look.map(i => look[i]) : look.slice(1);
    const chapters = [
      chapter("Introduction", ...opening),
      ...steps.map(step => chapter(step.n, step.t)),
      chapter(edit?.end || "Look closer", ...observations)
    ];
    for (const [ch, text, key] of trailLinks[id] || []) {
      const stop = chapters[ch];
      const start = stop.s.indexOf(text);
      (stop.mentions ||= []).push({ key, index: 0, start, text, at: start / stop.s.length });
    }
    for (const [ch, ref] of Object.entries(stops[id] || {})) {
      const key = typeof ref === "number" ? city + "/" + ref : ref;
      localScene(key);
      chapters[ch].scenes = [{ index: 0, key }];
    }
    const photo = subjects[id] == null ? city : city + "/" + subjects[id];
    AUDIO.visits[id] = { ...guide(type, chapters, src), city, title, photo, walk: walks.has(id) };
  }
  for (const [id, title, city] of DO) addVisit(id, city, title, "activity");
  for (const { id, n, p } of MUSEUMS) {
    if (!GUIDE[p].sights.some(s => s.m === id)) addVisit(id, p, n, "museum");
  }

  // Keep the walk in order. The comparison is an optional final stop that
  // can be reached directly from Chapters, even with browser narration.
  const subjectsByType = {
    architecture: ["History", "Architecture"], sacred: ["History", "Interior"],
    museum: ["History", "Collection"], ancient: ["History", "Stonework"],
    fort: ["History", "Defences"], plaza: ["History", "Facades"],
    landmark: ["Landscape", "History"], walk: ["History", "Railway"]
  };
  for (const [id, [opening, related, t, s]] of Object.entries(AUDIO_COMPARISONS)) {
    const item = AUDIO.sights[id] || AUDIO.visits[id];
    const { chapters, type } = item;
    if (chapters.at(-1).topic === "Compare") continue;
    if (AUDIO.visits[id]) {
      chapters[0].t = item.title;
      for (const [stop, label] of Object.entries(opening)) chapters[stop].topic = label;
    } else {
      chapters[0].t = opening;
      if (!chapters[1].topic) [chapters[1].topic, chapters[2].topic] = subjectsByType[type];
    }
    if (!chapters[0].scenes) {
      const key = item.photo || id;
      localScene(key);
      chapters[0].scenes = [{ index: 0, key }];
    }
    // A route that would repeat another guide's conclusion ends on
    // location instead. Its third shortcut points to the field observations.
    if (!related) continue;
    localScene(related);
    chapters.push({ t, s, topic: "Compare", scenes: [{ index: 0, key: related }] });

    const sources = [...(item.sources || sightSources(id))];
    const extra = sightSources(related).find(([, url]) => !sources.some(source => source[1] === url));
    if (extra) sources.push(["Comparison · " + extra[0], extra[1]]);
    parseAudioTags(item);
    Object.assign(item, guide(type, chapters, sources));
  }
  // A visit can open on a wide view rather than an individual sight.
  // Reference the place being discussed without changing that photo's
  // location in other guides or adding a fictitious leg to a walk.
  const openings = {
    "chicamocha-park": ["chicamocha/1", "Panachi · rim viewpoint"],
    "ingapirca-trip": ["ingapirca/0", "Ingapirca · Temple of the Sun"],
    "amazon-night": ["leticia/0", "Puerto Nariño · one possible base"]
  };
  for (const [id, [subject, mapLabel]] of Object.entries(openings)) {
    const cue = AUDIO.visits[id].chapters[0].scenes[0];
    const [city, i] = subject.split("/");
    const key = "opening/" + id;
    AUDIO.scenes[key] = { ...AUDIO.scenes[cue.key], subject, mapLabel, ll: GUIDE[city].sights[i].ll,
      radius: id === "amazon-night" ? .012 : .003 };
    cue.key = key;
  }

  // These paragraphs revisit the same location with a different subject.
  // Change the photo without moving its pin or replacing the text cues.
  for (const [city, ch, photo] of [
    ["guatavita", 4, "guatavita-plaza"],
    ["otavalo", 1, "obraje"],
    ["otavalo", 2, "peguche-loom"]
  ]) {
    const cue = AUDIO.places[city].chapters[ch].scenes[0];
    const key = "audio/" + photo;
    AUDIO.scenes[key] = { ...AUDIO.scenes[cue.key], subject:cue.key, photo:key, name:GUIDE_PHOTOS[key][0][4] };
    cue.key = key;
  }
  // Keys are chapter indices. A null value returns to the opening view.
  // Use [paragraph, photo] for changes inside a chapter, timed to speech.
  const viewpoints = {
    "santa-rosa/5": { 1:[1,"santa-rosa-park"], 3:null },
    "salento/5": { 1:"salento-street", 2:null, 3:"salento-ridge" },
    "manizales/1": { 1:"city-slopes", 2:null },
    "riosucio/1": { 3:"carnival-1949" },
    "riosucio/3": { 3:"riosucio-masks" },
    "guatape/1": { 2:"painted-reliefs", 3:null },
    "guatape/3": { 1:"guatape-air", 2:null },
    "barichara/5": { 3:"barichara-lanes" },
    "chicamocha/5": { 2:"jordan-trail", 3:null },
    "cartagena/7": { 1:"palenque-statue", 2:null },
    "rosario/2": { 2:"rosario-aerial", 3:null },
    "tayrona/6": { 3:"tayrona-forest" },
    "leticia/0": { 2:"narino-lookout", 3:null },
    "leticia/1": { 2:"amazon-canopy", 3:null },
    "leticia/7": { 2:"forest-near-leticia", 3:null },
    "otavalo/6": { 2:"cotacachi-reserve", 3:null },
    "quilotoa/6": { 2:"chugchilan-road", 3:null },
    "cuenca/9": { 1:"domes-cuenca", 2:null },
    "ingapirca/3": { 2:"ingapirca-overview", 3:null },
    "galapagos/0": { 1:"el-chato", 2:null },
    "galapagos/1": { 2:"marine-iguana", 3:null },
    "barichara/0": { 1:"camino-guane", 3:null },
    "barichara/2": { 1:"barichara-door", 2:"barichara-nave", 3:"barichara-aisle" },
    "barichara/6": { 1:"guane-church", 2:null, 3:"guane-museum" },
    "barranquilla/4": { 1:"el-prado-villa", 3:"prado-pool" },
    "bogota/5": { 2:"muisca-raft", 3:"raft-detail" },
    "cartagena/6": { 1:"modern-cartagena", 2:null },
    "cartagena/8": { 2:"popa-court" },
    "chicamocha/3": { 2:"guane-pottery" },
    "chimborazo/1": { 0:"carrel", 1:"whymper", 2:null },
    "cocuy/0": { 1:"pulpito", 3:null },
    "cocuy/1": { 1:[1,"pan-azucar"], 2:"sierra-lake" },
    "cocuy/2": { 1:[1,"ritacuba-ice"], 2:"ritacuba-plants", 3:null },
    "cuenca/3": { 1:"calderon", 2:null },
    "cuenca/6": { 1:"sojos", 2:null, 3:"cordova" },
    "cuenca/7": { 2:"crespo-facade", 3:null },
    "filandia/2": { 2:"quindio-basket", 3:null },
    "filandia/4": { 1:"filandia-belfry", 2:"filandia-ceiling", 3:null },
    "filandia/5": { 2:"quindio-basket", 3:null },
    "guatape/2": { 2:"guatape-roof", 3:"guatape-altar" },
    "guatavita/0": { 1:"sacred-lake", 2:"raft-detail", 3:null },
    "jardin/2": { 1:"garrucha", 3:[1,"rock-bird"] },
    "leticia/4": { 2:"river-dolphin", 3:"narino-lookout" },
    "leticia/5": { 1:"leticia-park", 3:null },
    "manizales/4": { 1:"manizales-vault", 2:"manizales-tower", 3:null },
    "medellin/4": { 2:"palace-flank", 3:null },
    "medellin/5": { 2:"antioquia-gallery" },
    "medellin/7": { 1:"moravia-brick", 2:null },
    "medellin/8": { 2:"metropolitan-nave" },
    "mompox/0": { 2:"mompox-calle" },
    "mompox/1": { 1:"albarrada", 2:null },
    "mompox/2": { 1:"barbara-1845", 2:null, 3:"barbara-night" },
    "mompox/3": { 1:"mompox-chapel", 2:"mompox-graves" },
    "nuqui/3": { 1:"utria-inlet", 2:null },
    "nuqui/4": { 1:[1,"mutis-airport"], 2:null },
    "otavalo/4": { 2:"cotacachi-church", 3:null },
    "quilotoa/4": { 2:"chugchilan-road" },
    "quito/3": { 1:"guayasamin", 2:"capilla-hall" },
    "quito/5": { 1:"san-gabriel", 2:null },
    "quito/8": { 1:"iqon", 3:null },
    "quito/9": { 1:"teleferiqo", 3:"cruz-loma" },
    "riosucio/5": { 1:"sebastian-square", 2:null },
    "riosucio/6": { 2:"candelaria-square" },
    "rosario/5": { 1:"rosario-aerial", 3:[1,"mangrove-roots"] },
    "san-andres/4": { 2:"mcbean", 3:"catalina-cannon" },
    "santa-marta/3": { 2:"novios" },
    "santa-marta/5": { 0:"santa-marta-bay", 1:"bastidas", 2:"camellon" },
    "santa-marta/6": { 0:"minca-coffee", 2:"minca-river", 3:"minca-coffee" },
    "tatacoa/4": { 2:"dry-cuzco", 3:"villavieja-sloth" },
    "villa-de-leyva/6": { 2:"infiernito" },
    "villa-de-leyva/7": { 1:"acuna-gallery", 2:"acuna-dinosaurs" },
    "villa-de-leyva/8": { 2:"iguaque-forest" },
    "zipaquira/5": { 2:"zipaquira-square" },
    "zipaquira/6": { 2:"zipaquira-vault", 3:null },
    "banos/0": { 2:"pailon" },
    "banos/2": { 1:"banos-gallery", 3:"banos-patio" },
    "banos/3": { 2:"swing" },
    "barranquilla/6": { 1:"barrio-abajo", 2:"carnival-house", 3:"carnival-gallery" },
    "cartagena/2": { 2:"clock", 3:null },
    "cartagena/3": { 2:"inquisition", 3:null },
    "cartagena/5": { 2:"zenu", 3:null },
    "cartagena/9": { 2:"trinidad" },
    "chimborazo/0": { 1:"chimborazo-road", 2:"carrel", 3:null },
    "cuenca/0": { 1:"cathedral-1890", 2:null, 3:"domes-cuenca" },
    "cuenca/5": { 1:"cathedral-1890", 2:"old-cathedral" },
    "cuenca/8": { 2:"cuenca-market" },
    "filandia/1": { 1:"cruz-sign", 2:null },
    "filandia/6": { 1:"filandia-fields", 2:null },
    "filandia/3": { 1:"filandia-fields", 2:null },
    "leticia/6": { 1:"leticia-museum", 2:null },
    "nuqui/0": { 2:"nuqui-shore" },
    "nuqui/1": { 2:"nuqui-shore", 3:null },
    "rosario/3": { 2:"bocachica" },
    "rosario/4": { 1:"rosario-aerial", 2:"playa-blanca" },
    "salento/0": { 2:"calle-real" },
    "salento/1": { 1:"coffee-veranda", 2:"cherries", 3:"parchment" },
    "salento/2": { 2:"carmen" },
    "salento/4": { 2:"carmen" },
    "san-agustin/0": { 2:"mesita-a" },
    "san-agustin/1": { 2:"lavapatas" },
    "san-agustin/2": { 2:"alto-idolos" },
    "san-andres/1": { 2:"crab-cay" },
    "san-andres/6": { 2:"baptist" },
    "santa-marta/0": { 2:"aduana-balcony" },
    "santa-marta/1": { 2:"quinta-altar" },
    "santa-marta/2": { 2:"marta-cathedral" },
    "santa-marta/4": { 2:"taganga" },
    "tayrona/0": { 1:"tayrona-forest", 2:null },
    "tayrona/1": { 2:"cabo" },
    "tayrona/4": { 2:"tayrona-forest", 3:null },
    "villa-de-leyva/2": { 1:"raquira-walls", 2:"raquira-crafts" },
    "villa-de-leyva/5": { 2:"fossil" },
    "coffee-farm": { 1:"coffee-veranda", 2:"cherries", 3:"coffee-shade", 4:"pulper", 5:"parchment" },
    "taganga-walk": { 3:"taganga", 5:null },
    "banos/1": { 0:"agoyan", 2:null },
    "barichara/1": { 1:"barichara-eight", 2:"barichara-balcony", 3:"barichara-wall" },
    "barichara/3": { 1:"binding", 2:"barichara-balcony", 3:null },
    "bogota/6": { 2:"bolivar-plaza" },
    "bogota/7": { 1:"monserrate-forest", 3:null },
    "bogota/8": { 2:"botero-court" },
    "bogota/9": { 2:"eje-ninth", 3:"eje-bridge" },
    "cajas/0": { 2:"cajas-lake" },
    "cajas/1": { 2:"polylepis" },
    "cajas/3": { 1:"cajas-lake", 2:null },
    "cajas/4": { 2:"cajas-entry", 3:null },
    "cajas/6": { 2:"cajas-lake", 3:null },
    "cartagena/0": { 2:"felipe-cannon", 3:null },
    "cartagena/1": { 1:"bovedas-arches", 3:"bovedas-arcade" },
    "cartagena/4": { 1:"claver-card", 3:null },
    "chicamocha/0": { 1:"canyon-car", 2:"river-canyon", 3:null },
    "chicamocha/4": { 2:"canyon-road", 3:null },
    "chicamocha/6": { 1:"river-canyon", 2:null },
    "chimborazo/2": { 2:"vicunas" },
    "ciudad-perdida/0": { 1:"teyuna-air", 3:null },
    "ciudad-perdida/1": { 2:"teyuna-steps" },
    "ciudad-perdida/2": { 2:"trek-forest", 3:null },
    "ciudad-perdida/5": { 1:"first-hill", 2:"trek-forest", 3:null },
    "ciudad-perdida/6": { 1:"teyuna-air", 3:null },
    "cocora/0": { 1:"cocora-fields", 2:"wax-ridge", 3:"wax-trunks" },
    "cocora/4": { 2:"wax-trunks", 3:"cocora-fields" },
    "cocora/6": { 1:"cocora-fields", 2:null },
    "cocuy/3": { 1:"cocuy-plaza", 3:"cocuy-street" },
    "cotopaxi/0": { 2:"limpio-plain", 3:null },
    "cotopaxi/1": { 2:"ribas" },
    "cotopaxi/3": { 1:"limpio-path", 2:"limpio-plain", 3:"limpio-path" },
    "cotopaxi/4": { 0:"chuquiragua", 1:null },
    "cuenca/2": { 1:"pumapungo-baths", 3:"pumapungo-canal" },
    "galapagos/3": { 2:"el-chato" },
    "guatape/0": { 2:"guatape-air", 3:null },
    "guatape/4": { 1:"penol-replica", 2:null, 3:"guatape-water" },
    "guatavita/2": { 0:"frailejon", 1:"chuza", 3:null },
    "ingapirca/0": { 1:"ingapirca-overview", 2:"ingapirca-gate", 3:null },
    "ingapirca/1": { 2:"ingapirca-south", 3:null },
    "ingapirca/2": { 1:"ingapirca-houses", 2:"ingapirca-gate", 3:"ingapirca-stores" },
    "ingapirca/4": { 2:"ingapirca-overview", 3:null },
    "jardin/0": { 1:"jardin-night", 2:"jardin-niche", 3:null },
    "jardin/4": { 0:"jerico-inside", 1:"jerico-square", 2:null },
    "manizales/0": { 1:"ruiz-ash", 2:"ruiz-ice", 3:null },
    "medellin/0": { 1:"santo-domingo", 2:null },
    "medellin/1": { 1:"santo-domingo", 2:"library-cladding", 3:"library-damage" },
    "medellin/6": { 2:"deseos", 3:null },
    "medellin/9": { 1:"arvi", 2:"santo-domingo", 3:"line-l" },
    "mindo/0": { 1:"mindo-valley", 2:"mindo-garden", 3:null },
    "mindo/1": { 1:"mindo-garden", 2:null },
    "mompox/4": { 1:"magdalena-bank", 3:null },
    "otavalo/0": { 2:"cuicocha-islands", 3:null },
    "otavalo/2": { 1:"cuicocha-islands", 3:null },
    "otavalo/7": { 2:"animal-market" },
    "quilotoa/0": { 2:"quilotoa-caldera" },
    "quilotoa/1": { 2:"quilotoa-descent" },
    "quilotoa/2": { 1:"quilotoa-caldera", 2:null },
    "quilotoa/5": { 2:"shalala", 3:"quilotoa-caldera" },
    "quito/0": { 1:"compania-nave", 2:"compania-altar", 3:null },
    "quito/1": { 2:"francisco-interior", 3:null },
    "quito/2": { 1:"voto-tower", 3:"voto-caiman" },
    "riosucio/0": { 1:"carnival-1949", 2:null },
    "riosucio/2": { 1:"carnival-1949", 2:"riosucio-masks", 3:null },
    "san-andres/2": { 2:"mcbean", 3:null },
    "tatacoa/0": { 2:"tatacoa-gullies" },
    "tatacoa/1": { 2:"tatacoa-hoyos" },
    "tatacoa/2": { 2:"tatacoa-stars" },
    "villa-de-leyva/0": { 2:"villa-plaza" },
    "villa-de-leyva/1": { 1:"terracota-room", 2:"terracota-roof", 3:"terracota-bath" },
    "villa-de-leyva/3": { 1:"candelaria-altar", 2:"candelaria-patio", 3:"candelaria-altar" },
    "villa-de-leyva/4": { 2:"ecce-cloister", 3:"ecce-floor" },
    "zipaquira/0": { 2:"salt-altar", 3:null },
    "zipaquira/1": { 0:"salt-entry", 1:null, 2:"salt-altar", 3:null },
    "zipaquira/2": { 2:"salt-dome", 3:null },
    "amazon-night": { 0:"amazon-canopy", 2:"amazon-trail", 3:"amazon-frog", 4:"amazon-canopy", 7:"amazon-frog" },
    "casa-terracota": { 2:"terracota-room", 3:"terracota-bath", 5:"terracota-roof" },
    "casa-de-la-memoria": { 0:"memoria", 1:"bicentenario", 3:"memoria", 6:"bicentenario" },
    "barranquilla/1": { 1:"parade", 2:"diablos", 3:null },
    "barranquilla/2": { 1:"diablos", 2:"parade", 3:null },
    "battle-of-flowers": { 2:"parade", 4:"carroza", 5:"diablos" },
    "guatavita/1": { 2:"guatavita-plaza" },
    "otavalo/1": { 1:"peguche-loom", 2:null },
    "otavalo/3": { 1:"obraje", 2:"peguche-loom", 3:null },
    "hat-workshop": { 1:"unfinished-hat", 2:"hat-weave", 4:"hat-press", 5:null },
    "comuna-13": { 3:"medellin-slope", 5:null },
    "fragmentos": { 0:"fragmentos-door", 2:"fragmentos-steel", 4:"fragmentos-court" },
    "mambo": { 0:"mambo-exterior", 1:"mambo-brick", 3:"mambo-air" },
    "mamm": { 0:"mamm", 2:"mamm-wall", 3:"mamm" },
    "museo-nacional": { 0:"muna-entrance", 2:"muna", 3:"muna-vessel", 6:"muna-entrance" },
    "bogota/1": { 1:"bogota-ramp", 3:"bogota-court" },
    "bogota/2": { 2:"barco-brick", 3:"barco-pools" },
    "bogota/3": { 1:"archive", 3:"archive-paving" },
    "bogota/4": { 1:"unal-steps", 2:"unal-brick" },
    "filandia/0": { 2:"filandia-corner" },
    "santa-rosa/0": { 1:"san-vicente-river" },
    "salento/3": { 2:"salento-steps", 3:"salento-street" },
    "manizales/2": { 1:"herveo-station", 2:"herveo-joints" },
    "medellin/2": { 1:"medellin-canopy", 2:"medellin-column" },
    "medellin/3": { 2:"medellin-slope" },
    "barranquilla/5": { 2:"cathedral-interior" },
    "cuenca/1": { 2:"cuenca-vado" },
    "quito/4": { 1:"ciespal-hall", 2:null },
    "quito/6": { 1:"quito-campus", 2:null },
    "guatape/6": { 1:"guatape-street", 2:null },
    "chicamocha/2": { 2:"chicamocha-sculpture" },
    "chimborazo/3": { 1:"humboldt", 2:null },
    "quito/7": { 1:"alabado-patio", 3:"quito-door" },
    "galapagos/2": { 2:"galapagos-george" },
    palenque: { 2:"palenque-statue", 3:"palenque-dance" },
    "gran-parada": { 5:"birds" },
    "zipaquira/3": { 1:"salt-entry", 2:null },
    "zipaquira/7": { 2:"salt-entry", 3:null },
    "santa-rosa/3": { 2:"spring-forest", 3:null },
    "cocora/1": { 1:"cocora-fields", 2:null },
    "cocora/2": { 2:"wax-ridge", 3:null },
    "cocora/3": { 1:"wax-trunks", 2:null },
    "manizales/3": { 2:"city-slopes", 3:null },
    "riosucio/4": { 2:"sebastian-square", 3:null },
    "guatape/5": { 2:"painted-reliefs", 3:null },
    "jardin/1": { 1:"jardin-stream", 2:null },
    "jardin/3": { 1:"jardin-landscape", 2:null },
    "barichara/4": { 2:"binding", 3:null },
    "barichara/7": { 2:"camino-guane", 3:null },
    "chicamocha/1": { 2:"river-canyon", 3:null },
    "rosario/0": { 2:"rosario-aerial", 3:null },
    "rosario/6": { 2:"rosario-aerial", 3:null },
    "ciudad-perdida/3": { 1:"trek-forest", 2:null },
    "ciudad-perdida/4": { 2:"trek-forest", 3:null },
    "tayrona/2": { 1:"tayrona-forest", 2:null },
    "tayrona/5": { 2:"tayrona-forest", 3:null },
    "barranquilla/0": { 1:"carroza", 3:null },
    "barranquilla/7": { 2:"carnival-gallery", 3:null },
    "leticia/2": { 2:"amazon-canopy", 3:null },
    "leticia/3": { 2:"amazon-canopy", 3:null },
    "san-andres/0": { 2:"mcbean", 3:null },
    "san-andres/3": { 2:"mcbean", 3:null },
    "guatavita/3": { 2:"frailejon", 3:null },
    "guatavita/4": { 1:"guatavita-plaza", 2:null },
    "nuqui/2": { 2:"nuqui-shore", 3:null },
    "otavalo/5": { 1:"peguche-loom", 2:null },
    "cotopaxi/2": { 2:"limpio-plain", 3:null },
    "cotopaxi/5": { 1:"limpio-plain", 2:null },
    "quilotoa/3": { 1:"chugchilan-road", 2:null },
    "quilotoa/7": { 2:"quilotoa-caldera", 3:null },
    "cuenca/4": { 1:"hat-weave", 2:"hat-press", 3:null },
    "banos/4": { 2:"banos-gallery", 3:null },
    "mindo/3": { 1:"mindo-valley", 2:null },
    "chimborazo/4": { 2:"chimborazo-road", 3:null },
    "zipaquira/4": { 2:"salt-altar", 3:null },
    "santa-rosa/1": { 2:"san-vicente-river", 3:null },
    "santa-rosa/4": { 2:"spring-pools", 3:null },
    "cocora/5": { 2:"cocora-fields", 3:null },
    "rosario/1": { 1:"rosario-aerial", 2:null },
    "tayrona/3": { 2:"tayrona-forest", 3:null },
    "san-agustin/3": { 2:"mesita-a", 3:null },
    "tatacoa/3": { 2:"tatacoa-gullies", 3:null },
    "cajas/2": { 2:"cajas-lake", 3:null },
    "mindo/2": { 1:"mindo-valley", 2:null },
    "mindo/4": { 1:"mindo-garden", 2:null },
  };
  // Keep the outlines of documents and individual objects visible in the player.
  const fullFrame = new Set(["humboldt", "claver-card", "muna-vessel", "fossil",
    "quindio-basket", "whymper", "guayasamin", "barbara-1845", "muisca-raft", "antioquia-gallery"]);
  // These illustrate a subject mentioned at the stop. Reuse the credited
  // photograph, without moving the listener to another guide's map point.
  const relatedPhotos = {
    "santa-rosa-park": ["santa-rosa", "Parque de las Araucarias, Santa Rosa de Cabal"],
    "salento-ridge": ["salento/3", "Salento from above"],
    "city-slopes": ["audio/manizales-panorama", "Manizales from Cerro Gualí"],
    "painted-reliefs": ["guatape/6", "Painted reliefs in Guatapé"],
    "barichara-lanes": ["barichara/1", "The streets of Barichara"],
    "jordan-trail": ["chicamocha/4", "The trail between Los Santos and Jordán"],
    "forest-near-leticia": ["leticia/2", "Forest near Leticia"],
    "cotacachi-reserve": ["otavalo/2", "Across the valley · Cotacachi Cayapas Reserve"],
    "marine-iguana": ["galapagos", "Galápagos marine iguana"],
    "rock-bird": ["jardin/1", "Andean cock-of-the-rock"],
    "river-dolphin": ["leticia/1", "Amazon river dolphin"],
    "sebastian-square": ["riosucio/1", "San Sebastián square, Riosucio"],
    "candelaria-square": ["riosucio/3", "La Candelaria facing the lower square"],
    "mangrove-roots": ["rosario/1", "Mangrove roots near Cartagena"],
    "spring-forest": ["santa-rosa/4", "Forest around the Santa Rosa hot springs"],
    "jardin-stream": ["jardin/3", "La Herrera stream, Jardín"],
    "jardin-landscape": ["jardin/2", "The hills around Jardín"],
    "spring-pools": ["santa-rosa/3", "The pools at Santa Rosa de Cabal"]
  };
  for (const [id, views] of Object.entries(viewpoints)) {
    const item = AUDIO.sights[id] || AUDIO.visits[id];
    const opening = item.chapters[0].scenes[0].key;
    const base = AUDIO.scenes[opening];
    for (const [ch, view] of Object.entries(views)) {
      const [index, slug] = Array.isArray(view) ? view : [0, view];
      // The same photo can illustrate more than one guide. Give each
      // occurrence its own location, including the visit's own SPOT.
      const key = slug ? id + ":" + slug : opening;
      if (slug) {
        const [photo, caption] = relatedPhotos[slug] || ["audio/" + slug];
        AUDIO.scenes[key] = {
          ...base, photo, index:0, subject:base.subject || base.photo,
          visit:item.city ? id : undefined, name:caption || GUIDE_PHOTOS[photo][0][4],
          contain:fullFrame.has(slug)
        };
      }
      item.chapters[ch].scenes = [{ index, key }];
    }
  }

  // Extra views for longer passages, anchored to the same paragraphs in every language.
  for (const [city, ch, index, key] of [
    ["filandia", 4, 2, "filandia/2:quindio-basket"],
    ["manizales", 2, 3, "manizales"],
    ["jardin", 1, 0, "jardin/0:jardin-night"],
    ["mompox", 2, 0, "mompox/0:mompox-calle"],
    ["tababela", 2, 0, "uioRunway"],
    ["chicamocha", 3, 0, "chicamocha/5:jordan-trail"],
    ["cotopaxi", 1, 0, "cotopaxi/0:limpio-plain"],
    ["ingapirca", 3, 0, "ingapirca/3:ingapirca-overview"],
    ["mindo", 1, 0, "mindo/0:mindo-valley"],
  ]) {
    const chapter = AUDIO.places[city].chapters[ch];
    const cues = chapter.scenes ||= [];
    const existing = cues.find(cue => cue.index === index);
    if (existing) existing.key = key;
    else cues.push({ index, key });
    cues.sort((a, b) => a.index - b.index);
  }
  // Keep the link in the opening paragraph, so article links and translated
  // chapter numbers stay stable. Map offsets refer to the unprefixed text.
  for (const [key, index, line] of AUDIO_TRANSITIONS) {
    const [group, ...id] = key.split("/");
    const chapter = AUDIO[group][id.join("/")].chapters[index];
    const prefix = line + " ";
    if (chapter.s.startsWith(prefix)) continue;
    chapter.s = prefix + chapter.s;
    const length = chapter.s.split("\n\n", 1)[0].length;
    for (const ref of chapter.mentions || []) {
      if (ref.index !== 0) continue;
      ref.start += prefix.length;
      ref.at = ref.start / length;
    }
  }
}

// Recording ID, zero-based destination chapter, spoken transition.
const AUDIO_TRANSITIONS = [
  ["places/bogota", 1, "Who laid out those first city blocks?"],
  ["places/bogota", 2, "Leave Bolívar behind you in the square."],
  ["sights/bogota/0", 4, "What if that path went over the building?"],
  ["sights/bogota/1", 4, "Keep that skyline in mind."],
  ["sights/bogota/2", 4, "What else could that curve do?"],
  ["sights/bogota/3", 4, "Think of the light above that roof."],
  ["sights/bogota/4", 4, "Who else might use a courtyard like this?"],
  ["sights/bogota/5", 4, "And who decides what goes on display?"],
  ["sights/bogota/6", 4, "Trace the straight edges of the square."],
  ["sights/bogota/7", 4, "Once up here, try finding the main square."],
  ["sights/bogota/8", 4, "Watch how visitors pause in that garden."],
  ["sights/bogota/9", 4, "Listen for the water as you walk."],
  ["places/zipaquira", 4, "Let your eyes adjust to daylight again."],
  ["sights/zipaquira/0", 4, "Notice where the shadows fall on the stone."],
  ["sights/zipaquira/1", 4, "Where does that narrow passage open out?"],
  ["sights/zipaquira/2", 4, "How big is that space in human terms?"],
  ["sights/zipaquira/3", 4, "Think back to the other illusion underground."],
  ["sights/zipaquira/4", 4, "Imagine stopping here during a shift."],
  ["sights/zipaquira/5", 4, "Look back across the square towards the church."],
  ["sights/zipaquira/6", 4, "How would you build without those joints?"],
  ["sights/zipaquira/7", 4, "Imagine what once came out of that mountain."],
  ["places/santa-rosa", 2, "Where did the money come from?"],
  ["places/santa-rosa", 5, "Water can be just as deceptive here."],
  ["sights/santa-rosa/0", 4, "How much of that heat can you see?"],
  ["sights/santa-rosa/1", 4, "Notice how cool it feels under the trees."],
  ["sights/santa-rosa/2", 4, "That same steam looks different from across the valley."],
  ["sights/santa-rosa/3", 4, "Think about where you’d stand for a photograph."],
  ["sights/santa-rosa/4", 4, "Close your eyes and listen to the stream."],
  ["sights/santa-rosa/5", 4, "Outside, look at the waiting jeeps again."],
  ["places/filandia", 5, "Where can you watch a weaver at work?"],
  ["sights/filandia/0", 4, "Where would you open a shop here?"],
  ["sights/filandia/1", 4, "Step back and take in the whole street."],
  ["sights/filandia/2", 4, "How does a flat base become a basket?"],
  ["sights/filandia/3", 4, "Follow those valleys back towards the town."],
  ["sights/filandia/4", 4, "Look for that woodwork outside as well."],
  ["sights/filandia/5", 4, "Weavers also choose between materials of different thicknesses."],
  ["sights/filandia/6", 4, "Follow one vine as far as you can."],
  ["places/salento", 5, "Beyond those houses, the slope matters too."],
  ["sights/salento/0", 4, "As you walk, look past the last shop."],
  ["sights/salento/1", 4, "How did the cherries reach the mill?"],
  ["sights/salento/2", 4, "This town once had a different centre."],
  ["sights/salento/3", 4, "Bring your gaze back towards the town."],
  ["sights/salento/4", 4, "Look for the towers above the square."],
  ["sights/salento/5", 4, "The stones stayed. What about the people?"],
  ["places/cocora", 2, "And who looks after the land you’re crossing?"],
  ["places/cocora", 3, "Why do those young palms need protection?"],
  ["sights/cocora/0", 4, "For that, look below the tallest trees."],
  ["sights/cocora/1", 4, "Listen to the water under the bridges."],
  ["sights/cocora/2", 4, "Where do walkers stop in this forest?"],
  ["sights/cocora/3", 4, "Where does all that water go?"],
  ["sights/cocora/4", 4, "Watch what happens as you change position."],
  ["sights/cocora/5", 4, "For the fish, the current matters too."],
  ["sights/cocora/6", 4, "A stranger in the frame can be useful."],
  ["places/manizales", 5, "Follow a drop of water downhill."],
  ["sights/manizales/0", 4, "How does the land look from town?"],
  ["sights/manizales/1", 4, "The frame needs protection from movement too."],
  ["sights/manizales/2", 4, "Look at what holds the tower upright."],
  ["sights/manizales/3", 4, "Imagine settling on ground this steep."],
  ["sights/manizales/4", 4, "What keeps a tall structure standing here?"],
  ["places/riosucio", 2, "You can still read those loyalties in the walls."],
  ["places/riosucio", 4, "Sometimes the audience is right alongside."],
  ["sights/riosucio/0", 4, "Imagine picking out a face in that crowd."],
  ["sights/riosucio/1", 4, "Which way does the crowd arrive?"],
  ["sights/riosucio/2", 4, "Size changes how a crowd watches."],
  ["sights/riosucio/3", 4, "Notice which streets slope towards those doors."],
  ["sights/riosucio/4", 4, "Pick out the two squares below."],
  ["sights/riosucio/5", 4, "Look downhill for the other half."],
  ["sights/riosucio/6", 4, "Which parish could people see from farther away?"],
  ["places/medellin", 2, "The river itself was about to change."],
  ["places/medellin", 5, "Who gets to use a neighbourhood’s public spaces?"],
  ["sights/medellin/0", 4, "Once aboard, watch the spacing of the towers."],
  ["sights/medellin/1", 4, "A terrace can be a meeting place too."],
  ["sights/medellin/2", 4, "How much can a roof alone control?"],
  ["sights/medellin/3", 4, "Consider what a passenger can see from here."],
  ["sights/medellin/4", 4, "Would you see those marks indoors?"],
  ["sights/medellin/5", 4, "Outside, the rules of looking change."],
  ["sights/medellin/6", 4, "Think of the space above the audience."],
  ["sights/medellin/7", 4, "How far away can you see it from?"],
  ["sights/medellin/8", 4, "Take a closer look at the brickwork."],
  ["sights/medellin/9", 4, "Think back to the change of cabins."],
  ["places/guatape", 4, "There’s careful work underfoot as well."],
  ["sights/guatape/0", 4, "Use the water as a measuring line."],
  ["sights/guatape/1", 4, "What do the other panels tell you?"],
  ["sights/guatape/2", 4, "Where do the lunch crowds come from?"],
  ["sights/guatape/3", 4, "Imagine tracing that bank from high above."],
  ["sights/guatape/4", 4, "How wide were the streets people left behind?"],
  ["sights/guatape/5", 4, "Notice how high the panels sit."],
  ["sights/guatape/6", 4, "Which house did each piece come from?"],
  ["places/jardin", 4, "Another line stretches right across the valley."],
  ["sights/jardin/0", 4, "Picture a second square beyond those hills."],
  ["sights/jardin/1", 4, "How far are those birds from the square?"],
  ["sights/jardin/2", 4, "Think about how many people share the ride."],
  ["sights/jardin/3", 4, "Imagine looking at this ravine from above."],
  ["sights/jardin/4", 4, "Step back and consider the whole square."],
  ["places/barichara", 4, "How do you keep a house like that standing?"],
  ["sights/barichara/0", 4, "Imagine carrying a load on that walk."],
  ["sights/barichara/1", 4, "Where does earth give way to stone?"],
  ["sights/barichara/2", 4, "Look at the precision of the stonework."],
  ["sights/barichara/3", 3, "Start with the clay."],
  ["sights/barichara/3", 4, "Can you spot their work around town?"],
  ["sights/barichara/4", 4, "What if the maker pauses too long?"],
  ["sights/barichara/5", 4, "Think about the chapel’s position out here."],
  ["sights/barichara/6", 4, "Notice the walls along the way."],
  ["sights/barichara/7", 4, "Remember how far you can see from here."],
  ["places/chicamocha", 1, "Consider the sheer depth below you."],
  ["places/chicamocha", 2, "Imagine working on those slopes every day."],
  ["sights/chicamocha/0", 4, "What actually carries the weight across?"],
  ["sights/chicamocha/1", 4, "Can you pick out the settlement below?"],
  ["sights/chicamocha/2", 4, "Look at the faces one by one."],
  ["sights/chicamocha/3", 4, "Imagine carrying a clay pot down there."],
  ["sights/chicamocha/4", 4, "Let your eyes take the shortcut first."],
  ["sights/chicamocha/5", 4, "How long would that climb take on foot?"],
  ["sights/chicamocha/6", 4, "What was a quicker crossing worth?"],
  ["places/cartagena", 2, "How could the port protect all that trade?"],
  ["places/cartagena", 5, "Consider who brought food into the city."],
  ["sights/cartagena/0", 4, "How did the defences work together?"],
  ["sights/cartagena/1", 4, "What happened to the spaces inside the walls?"],
  ["sights/cartagena/2", 4, "Think of the goods passing through that gate."],
  ["sights/cartagena/3", 4, "The institution itself was very real."],
  ["sights/cartagena/4", 4, "Where did the people Claver met come ashore?"],
  ["sights/cartagena/5", 4, "How far afield does this collection reach?"],
  ["sights/cartagena/6", 4, "Try to gauge the thickness of those walls."],
  ["sights/cartagena/7", 4, "What protected this community in the first place?"],
  ["sights/cartagena/8", 4, "There were other reasons to seek high ground."],
  ["sights/cartagena/9", 4, "Who used to fill these streets?"],
  ["places/rosario", 1, "What lies beneath that jetty?"],
  ["places/rosario", 2, "Who first made a living on these waters?"],
  ["sights/rosario/0", 4, "Watch what happens when the current weakens."],
  ["sights/rosario/1", 4, "Imagine using that passage in daylight."],
  ["sights/rosario/2", 4, "How long can you keep one animal in sight?"],
  ["sights/rosario/3", 4, "Imagine approaching those bastions by sea."],
  ["sights/rosario/4", 4, "Consider the people who share this shore."],
  ["sights/rosario/5", 4, "Look at where the village paths go."],
  ["sights/rosario/6", 4, "Turn your gaze from the shore inland."],
  ["places/santa-marta", 5, "The coast changed as travel became easier."],
  ["sights/santa-marta/0", 4, "What became of the other customs buildings?"],
  ["sights/santa-marta/1", 4, "Think back to the last days of Bolívar."],
  ["sights/santa-marta/2", 4, "Where did the procession begin?"],
  ["sights/santa-marta/3", 4, "Where can you stroll in the evening?"],
  ["sights/santa-marta/4", 4, "Look beyond the sand to the boats."],
  ["sights/santa-marta/5", 4, "What remains of the old port on shore?"],
  ["sights/santa-marta/6", 3, "Think of the journey a coffee bean makes."],
  ["sights/santa-marta/6", 4, "Where do the beans go once they’re dry?"],
  ["places/ciudad-perdida", 1, "What keeps these steps from sliding downhill?"],
  ["sights/ciudad-perdida/0", 4, "Look for a break in the stonework."],
  ["sights/ciudad-perdida/1", 4, "When do you finally lift your eyes?"],
  ["sights/ciudad-perdida/2", 4, "Here too, the builders had to manage water."],
  ["sights/ciudad-perdida/3", 4, "Picture the houses here without their roofs."],
  ["sights/ciudad-perdida/4", 4, "Trace that journey back to the river."],
  ["sights/ciudad-perdida/5", 4, "How would you measure the walk ahead?"],
  ["sights/ciudad-perdida/6", 4, "Imagine drawing those terraces from directly above."],
  ["places/tayrona", 2, "People have travelled this coast for centuries."],
  ["places/tayrona", 4, "How do visitors reach this stretch of coast?"],
  ["sights/tayrona/0", 4, "Listen to the difference between the beaches."],
  ["sights/tayrona/1", 4, "Follow the outline of the bay."],
  ["sights/tayrona/2", 4, "Look back at the ground above the surf."],
  ["sights/tayrona/3", 4, "What catches your eye from a distance?"],
  ["sights/tayrona/4", 4, "Imagine those buildings without their roofs."],
  ["sights/tayrona/5", 4, "Access shapes a day at the beach, too."],
  ["sights/tayrona/6", 4, "Look for that same shelter along the coast."],
  ["places/barranquilla", 2, "What made the location so valuable?"],
  ["places/barranquilla", 5, "Follow that network down to the river."],
  ["sights/barranquilla/0", 4, "Look at how much street a float needs."],
  ["sights/barranquilla/1", 4, "Imagine watching those skirts from the stands."],
  ["sights/barranquilla/2", 4, "How long can the dancers hold a shape?"],
  ["sights/barranquilla/3", 4, "Think back to the start of the festivities."],
  ["sights/barranquilla/4", 4, "A neighbourhood can preserve memories too."],
  ["sights/barranquilla/5", 4, "Think back to your approach to the entrance."],
  ["sights/barranquilla/6", 4, "Imagine wearing one of those masks outside."],
  ["sights/barranquilla/7", 4, "Watch what happens when the stage starts moving."],
  ["places/villa-de-leyva", 2, "The square also had a political life."],
  ["places/villa-de-leyva", 4, "The ground here holds a much older record."],
  ["sights/villa-de-leyva/0", 4, "Bring your eyes back down to the doorways."],
  ["sights/villa-de-leyva/1", 4, "Imagine trying to inspect every side of that clay."],
  ["sights/villa-de-leyva/2", 4, "How big a thing can you fire?"],
  ["sights/villa-de-leyva/3", 4, "Place that cloister beside its neighbour in time."],
  ["sights/villa-de-leyva/4", 4, "What can you replace without losing the original?"],
  ["sights/villa-de-leyva/5", 4, "Imagine moving the exhibit away from this spot."],
  ["sights/villa-de-leyva/6", 4, "Beyond the stones, the landscape itself mattered."],
  ["sights/villa-de-leyva/7", 4, "Think of the landscape behind those images."],
  ["sights/villa-de-leyva/8", 4, "That valley once held far more water."],
  ["places/leticia", 5, "Back on dry land, where can you begin?"],
  ["sights/leticia/0", 4, "Compare the sounds of the two towns."],
  ["sights/leticia/1", 4, "How much wildlife can you spot among the trees?"],
  ["sights/leticia/2", 4, "Think of what a visit adds to a name."],
  ["sights/leticia/3", 4, "An animal can cross that stretch of water."],
  ["sights/leticia/4", 4, "Imagine the river rising around those trees."],
  ["sights/leticia/5", 4, "Think of who else uses the trees."],
  ["sights/leticia/6", 4, "Consider what a carver can show you."],
  ["sights/leticia/7", 4, "Imagine taking a single fibre from this forest."],
  ["places/san-andres", 2, "Look inland for shelter from that wind."],
  ["places/san-andres", 5, "Some changes take only a few hours."],
  ["sights/san-andres/0", 4, "Look out from the green towards the blue."],
  ["sights/san-andres/1", 4, "How much of that detail survives from higher up?"],
  ["sights/san-andres/2", 4, "Down at water level, watch the waves."],
  ["sights/san-andres/3", 4, "What could a lookout see from the other side?"],
  ["sights/san-andres/4", 4, "Notice how much room the rock leaves along the shore."],
  ["sights/san-andres/5", 4, "Follow the water’s edge with your eyes."],
  ["sights/san-andres/6", 4, "Listen to the language spoken on that porch."],
  ["places/guatavita", 2, "Imagine the lake before the mist closes in."],
  ["places/guatavita", 5, "Your own planning starts with the weather."],
  ["sights/guatavita/0", 4, "Picture the lake at a different level."],
  ["sights/guatavita/1", 4, "How old can those arcades really be?"],
  ["sights/guatavita/2", 4, "Where else does the mountain hold water?"],
  ["sights/guatavita/3", 4, "Which lake comes to mind when you hear of offerings?"],
  ["sights/guatavita/4", 4, "Try reversing the view."],
  ["places/san-agustin", 5, "Where can you see the figures today?"],
  ["sights/san-agustin/0", 4, "Notice how the path brings you to each figure."],
  ["sights/san-agustin/1", 4, "Watch the speed of the water over the rock."],
  ["sights/san-agustin/2", 4, "Who would have met that gaze?"],
  ["sights/san-agustin/3", 4, "Notice the distance between the carvings and the water."],
  ["sights/san-agustin/4", 4, "Imagine seeing this channel from high above."],
  ["places/tatacoa", 2, "How did people build in that heat?"],
  ["places/tatacoa", 5, "The sky also sets the pace by day."],
  ["sights/tatacoa/0", 4, "From the path, watch the shadows."],
  ["sights/tatacoa/1", 4, "Look back at the shapes in the dry ground."],
  ["sights/tatacoa/2", 4, "How far back in time are you looking?"],
  ["sights/tatacoa/3", 4, "What lived here between those layers of ash?"],
  ["sights/tatacoa/4", 4, "Where exactly did each fossil come from?"],
  ["places/mompox", 1, "That long riverfront was a trading route."],
  ["sights/mompox/0", 4, "Think of the tiny quantities a jeweller weighs."],
  ["sights/mompox/1", 4, "Imagine the bank without a built edge."],
  ["sights/mompox/2", 4, "How much can you see from a single house?"],
  ["sights/mompox/3", 4, "Look at the ground beneath those gathering places."],
  ["sights/mompox/4", 4, "Which building would you recognise from the water?"],
  ["places/cocuy", 5, "How does that boundary affect your day?"],
  ["sights/cocuy/0", 4, "Trace the outline left by the ice."],
  ["sights/cocuy/1", 4, "How can you measure a glacier’s retreat?"],
  ["sights/cocuy/2", 4, "Where does the meltwater go?"],
  ["sights/cocuy/3", 4, "Consider what a walker needs before leaving town."],
  ["places/nuqui", 2, "How did a place so isolated become a local centre?"],
  ["places/nuqui", 5, "Imagine getting supplies across those mountains."],
  ["sights/nuqui/0", 4, "Water also determines how you travel here."],
  ["sights/nuqui/1", 4, "What might you hear in quieter water?"],
  ["sights/nuqui/2", 4, "Look for the routes people use to bring supplies in."],
  ["sights/nuqui/3", 4, "Imagine following that coastline for hundreds of kilometres."],
  ["sights/nuqui/4", 4, "Where can a boat come ashore?"],
  ["places/quito", 5, "Below street level, Quito has changed too."],
  ["sights/quito/0", 4, "How would a modern architect draw your gaze upwards?"],
  ["sights/quito/1", 4, "Try picturing the square on a domestic scale."],
  ["sights/quito/2", 4, "Who gets to enjoy a view like that?"],
  ["sights/quito/3", 4, "Recall how light falls on the paintings."],
  ["sights/quito/4", 4, "Concrete can also tell you what’s inside."],
  ["sights/quito/5", 4, "Consider another way to hold up a roof."],
  ["sights/quito/6", 4, "How quickly did those ideas travel?"],
  ["sights/quito/7", 4, "Notice which way the rooms face."],
  ["sights/quito/8", 4, "How much ground is left for pedestrians?"],
  ["sights/quito/9", 4, "For a different view, return to the city below."],
  ["places/otavalo", 2, "Where are those decisions made?"],
  ["places/otavalo", 4, "See how the bargaining changes with the goods."],
  ["sights/otavalo/0", 4, "Bring your gaze back to the islands."],
  ["sights/otavalo/1", 3, "How wide can a piece of cloth be?"],
  ["sights/otavalo/2", 4, "Imagine trading places with one of those walkers."],
  ["sights/otavalo/3", 4, "How does that choice affect the price?"],
  ["sights/otavalo/4", 4, "Listen for the workshops as you walk."],
  ["sights/otavalo/5", 4, "Notice how the rock channels your approach."],
  ["sights/otavalo/6", 4, "Trace the route around the water."],
  ["sights/otavalo/7", 4, "Cloth and livestock need very different market stalls."],
  ["places/cotopaxi", 4, "After a break, how do you feel at this altitude?"],
  ["sights/cotopaxi/0", 4, "How steep is the slope from here?"],
  ["sights/cotopaxi/1", 4, "Think back to the end of the road."],
  ["sights/cotopaxi/2", 4, "Where does the mountain store its water?"],
  ["sights/cotopaxi/3", 4, "Think of the water held in that soil."],
  ["sights/cotopaxi/4", 4, "Look for breaks in that carpet of grass."],
  ["sights/cotopaxi/5", 4, "Lift your eyes above that dividing line."],
  ["places/quilotoa", 4, "Which homes belong to the same community?"],
  ["sights/quilotoa/0", 4, "How far below you is the water?"],
  ["sights/quilotoa/1", 4, "How different is the walk up there?"],
  ["sights/quilotoa/2", 4, "Where did all that ash come from?"],
  ["sights/quilotoa/3", 4, "Picture the village on the other side."],
  ["sights/quilotoa/4", 4, "How far is it on foot across the valley?"],
  ["sights/quilotoa/5", 4, "Where does that sandy path get busiest?"],
  ["sights/quilotoa/6", 4, "Imagine fitting this whole landscape onto a canvas."],
  ["sights/quilotoa/7", 4, "Where might you see those colours in motion?"],
  ["places/cuenca", 2, "The answer takes us back to the founding of the city."],
  ["places/cuenca", 5, "Some buildings still serve their original purpose."],
  ["sights/cuenca/0", 4, "How much older is the church across the park?"],
  ["sights/cuenca/1", 4, "Look at how the buildings meet the slope."],
  ["sights/cuenca/2", 4, "How much can a surviving wall tell you?"],
  ["sights/cuenca/3", 4, "Look for that architect’s hand elsewhere in town."],
  ["sights/cuenca/4", 4, "What goes into the price of a hat?"],
  ["sights/cuenca/5", 4, "Which church would you spot first today?"],
  ["sights/cuenca/6", 4, "Where exactly does the street end?"],
  ["sights/cuenca/7", 4, "Count the floors from down here."],
  ["sights/cuenca/8", 4, "Look above the stalls at the building itself."],
  ["sights/cuenca/9", 4, "Outside, look for another place of worship."],
  ["places/cajas", 2, "Some of the paths here are very old."],
  ["places/cajas", 4, "How much time should you allow today?"],
  ["sights/cajas/0", 4, "Where can trees find shelter here?"],
  ["sights/cajas/1", 4, "Remember the feel of that shelter."],
  ["sights/cajas/2", 4, "Where could a traveller put that load down?"],
  ["sights/cajas/3", 4, "Picture those rocks from lake level."],
  ["sights/cajas/4", 4, "How many routes have crossed these heights?"],
  ["sights/cajas/5", 4, "Look for something to measure the distance by."],
  ["sights/cajas/6", 4, "Whose names survive along those roads?"],
  ["places/ingapirca", 5, "You can test that observation on the ground."],
  ["sights/ingapirca/0", 4, "The oval is only part of the site."],
  ["sights/ingapirca/1", 4, "Follow the outline of that later building."],
  ["sights/ingapirca/2", 4, "What would tell you how each room was used?"],
  ["sights/ingapirca/3", 4, "Shift your viewpoint just a little."],
  ["sights/ingapirca/4", 4, "What would be lost in a display case?"],
  ["places/banos", 2, "Even the name of the church recalls the water."],
  ["places/banos", 5, "See where the river leaves the town."],
  ["sights/banos/0", 4, "Think back to the journey along the valley."],
  ["sights/banos/1", 4, "How close can you get to the falling water?"],
  ["sights/banos/2", 4, "Imagine watching that volcano from the opposite ridge."],
  ["sights/banos/3", 4, "A painter can play with scale too."],
  ["sights/banos/4", 4, "Where else have you heard the name of these baths?"],
  ["places/mindo", 6, "When should you be out listening?"],
  ["sights/mindo/0", 4, "What happens if you wait in one place?"],
  ["sights/mindo/1", 4, "Notice what the sunlight draws out of hiding."],
  ["sights/mindo/2", 4, "Under that canopy, try listening first."],
  ["sights/mindo/3", 4, "Think back to the tiny flowers of the cacao tree."],
  ["sights/mindo/4", 4, "How would you keep a butterfly here all its life?"],
  ["places/chimborazo", 4, "How far up can a vehicle go?"],
  ["sights/chimborazo/0", 4, "Put that climb in perspective."],
  ["sights/chimborazo/1", 4, "Imagine carrying a load back down."],
  ["sights/chimborazo/2", 4, "What would a herder look for here?"],
  ["sights/chimborazo/3", 4, "Measure the mountain from the road instead."],
  ["sights/chimborazo/4", 4, "What would you include in a photograph?"],
  ["places/galapagos", 2, "The animals faced another danger from passing ships."],
  ["places/galapagos", 5, "Your own route comes with a few limits."],
  ["sights/galapagos/0", 4, "How quickly does the vegetation change inland?"],
  ["sights/galapagos/1", 4, "Look up again at the gap between the rocks."],
  ["sights/galapagos/2", 4, "How do you tell individual tortoises apart?"],
  ["sights/galapagos/3", 4, "Consider how much space a tortoise needs."],
  ["places/latacunga", 5, "Look beyond the garden into the rooms."],
  ["sights/latacunga/0", 3, "Where else can you spot that arch?"],
  ["sights/latacunga/1", 3, "Imagine passing that water through stone."],
  ["sights/latacunga/2", 3, "What about the family’s life outside the city?"],
  ["sights/latacunga/3", 3, "Keep the texture of that filter in mind."],
  ["sights/latacunga/4", 3, "Look up from the fountain to the towers."],
  ["sights/latacunga/5", 3, "What happens to the harvest after market day?"],
  ["places/tababela", 3, "Look at the airfield on that same plain."],
  ["sights/tababela/0", 3, "Consider another line across this landscape."],
  ["sights/tababela/1", 3, "How many people could gather here?"],
  ["sights/tababela/2", 3, "Keep that straight railway line in mind."],
  ["sights/tababela/3", 3, "How much history fits on a small plaque?"],
  ["sights/tababela/4", 3, "Even a short stretch of trees can shelter wildlife."],
  ["places/bucaramanga", 1, "Where does a city on such ground gather?"],
  ["sights/bucaramanga/0", 3, "Follow the line of buildings next door."],
  ["sights/bucaramanga/1", 3, "What draws your eye back to the street?"],
  ["sights/bucaramanga/2", 3, "Notice how much light reaches the courtyard."],
  ["sights/bucaramanga/3", 3, "Watch the shadows those walls cast."],
  ["sights/bucaramanga/4", 3, "What other materials can carry that weight?"],
  ["sights/bucaramanga/5", 3, "Remember that contrast when you visit the botanist’s hometown."],
  ["places/minca", 3, "How does a mill like that actually work?"],
  ["sights/minca/0", 3, "What happens when the water loses speed?"],
  ["sights/minca/1", 3, "Picture the forest those birds depend on."],
  ["sights/minca/2", 3, "Where does the current slow down again?"],
  ["sights/minca/3", 3, "Imagine putting that current to work."],
  ["sights/minca/4", 3, "How long can you keep the coast in sight?"],
  ["sights/minca/5", 3, "Keep your eyes on that distant coastline."],
  ["places/rincon-del-mar", 1, "How would you design a house between two waters?"],
  ["sights/rincon-del-mar/0", 3, "While the boats are coming in, notice how much room they have to turn."],
  ["sights/rincon-del-mar/1", 3, "Who else sleeps among these branches?"],
  ["sights/rincon-del-mar/2", 3, "Imagine living right at that water’s edge."],
  ["sights/rincon-del-mar/3", 3, "How would you get around a larger island?"],
  ["sights/rincon-del-mar/4", 3, "Picture these waters again in daylight."],
  ["places/palomino", 3, "Some spaces have a very local purpose."],
  ["sights/palomino/0", 3, "How different is the water downstream?"],
  ["sights/palomino/1", 3, "Picture that same skyline from the river."],
  ["sights/palomino/2", 3, "What if you had to divert that stream?"],
  ["sights/palomino/3", 3, "Water can shape steps too."],
  ["places/cali", 1, "Read the chapel from the ground up."],
  ["places/cali", 2, "Keep the shape of that bell wall in mind."],
  ["sights/cali/1", 3, "Recall that narrow spire as you look uphill."],
  ["sights/cali/2", 3, "Who played the music behind that name?"],
  ["sights/cali/3", 3, "Watch where people gather between those buildings."],
  ["sights/cali/4", 3, "Notice the pattern of shade on the ground."],
  ["sights/cali/6", 3, "Think of the shade you walked through below."],
  ["sights/cali/7", 3, "How would you capture that music in a sculpture?"],
  ["places/la-guajira", 1, "What makes a good day for harvesting salt?"],
  ["places/la-guajira", 2, "What happens when shade becomes the priority?"],
  ["sights/la-guajira/0", 3, "Keep one small pattern in mind."],
  ["sights/la-guajira/1", 3, "Look at the shallow water around their feet."],
  ["sights/la-guajira/2", 3, "How salty can a lagoon become?"],
  ["sights/la-guajira/3", 3, "What if everyone followed the same street?"],
  ["sights/la-guajira/4", 3, "How firmly does that sand stay in place?"],
  ["sights/la-guajira/5", 3, "Imagine building on that shifting ground."],
  ["sights/la-guajira/6", 3, "From a boat, what landmark would you trust?"],
  ["sights/la-guajira/7", 3, "Where does all that moisture come from?"],
  ["visits/salmona-tour", 7, "How far can a public path take you?"],
  ["visits/candelaria-walk", 8, "Try retracing your steps without a map."],
  ["visits/monserrate", 7, "Think back to the view from the top."],
  ["visits/salt-cathedral", 8, "One detail to remember from underground."],
  ["visits/cocora-loop", 9, "Before leaving the valley, look up once more."],
  ["visits/coffee-farm", 1, "Leave a little time to check in."],
  ["visits/coffee-farm", 6, "What happens to the rest of the fruit?"],
  ["visits/hot-springs", 3, "There’s a longer way to cool off too."],
  ["visits/hot-springs", 7, "Save a moment for the sounds around you."],
  ["visits/riosucio-carnival", 8, "What does the procession mean to a neighbour?"],
  ["visits/comuna-13", 7, "Remember the skyline you saw on the walk."],
  ["visits/metrocable", 7, "On the return journey, face the valley."],
  ["visits/penol", 7, "On the descent there’s one detail worth feeling."],
  ["visits/camino-real", 9, "Think of the hands that laid those stones."],
  ["visits/earth-workshops", 7, "Listen for the names of the tools."],
  ["visits/chicamocha-hike", 8, "Try tracing the guide’s route with your eyes."],
  ["visits/chicamocha-park", 8, "Imagine making that crossing on foot."],
  ["visits/cartagena-walk", 9, "Where did people meet in the neighbourhood?"],
  ["visits/san-felipe-visit", 7, "What was it like inside those defences?"],
  ["visits/palenque", 9, "Think of the distance from here to the port."],
  ["visits/wall-sunset", 7, "Look beneath the walkway for a moment."],
  ["visits/rosario-snorkel", 8, "How do people reach that shore on foot?"],
  ["visits/lost-city", 8, "Compare the walk with the pictures you took."],
  ["visits/tayrona-walk", 7, "One sight along the way deserves particular caution."],
  ["visits/taganga-walk", 6, "While you wait for the return boat, look around."],
  ["visits/battle-of-flowers", 8, "What survives once the parade is over?"],
  ["visits/gran-parada", 7, "During the parade, watch the dancers’ faces."],
  ["visits/casa-terracota", 6, "Follow one curve across the room."],
  ["visits/guatavita-lake", 7, "Think back to the first lake on your route."],
  ["visits/pink-dolphins", 6, "In daylight, watch for a change of colour."],
  ["visits/amazon-night", 8, "Which calls mark the change from day to night?"],
  ["visits/providencia-reef", 8, "Imagine looking down on the reef from above."],
  ["visits/quito-walk", 7, "On your way out, notice the neighbouring houses."],
  ["visits/basilica-towers", 7, "Remember the view from inside the roof."],
  ["visits/brutalist-quito", 6, "What traces did the builders leave behind?"],
  ["visits/teleferiqo", 8, "Think about what holds the cabin up."],
  ["visits/otavalo-market", 6, "Look around the market at the textiles people wear."],
  ["visits/cuicocha-rim", 7, "Back on the trail, keep looking down."],
  ["visits/cotopaxi-refuge", 8, "What happens to water on those bare slopes?"],
  ["visits/quilotoa-loop", 9, "Imagine painting all those fields on one surface."],
  ["visits/quilotoa-day", 8, "Where is the ground gentle enough to farm?"],
  ["visits/hat-workshop", 7, "How much wealth could a hat trade generate?"],
  ["visits/cajas-route-1", 8, "Other walkers crossed this country long before us."],
  ["visits/ingapirca-trip", 7, "From a distance, the walls can look almost seamless."],
  ["visits/fragmentos", 7, "Where would you expect a monument to stand?"],
  ["visits/mambo", 7, "Follow the route of someone passing by."],
  ["visits/casa-de-la-memoria", 8, "Whose voices would you hear in the neighbourhood itself?"],
  ["visits/mamm", 8, "What was here before the museum?"],
  ["visits/museo-nacional", 8, "How much space does a collection need?"]
];

// Sight or activity ID → opening title or numbered visit shortcuts,
// related sight/photo ID, comparison title, spoken paragraph.
const AUDIO_COMPARISONS = {
  "latacunga/0": ["Stone above the square", "latacunga/1", "Stone above the river",
    "At the Monserrat mills, find the curve of the stone vaults. Here the arches shelter people crossing the square. At the mills they covered a channel of moving water."],
  "latacunga/1": ["Water under the mill", "latacunga/3", "Water through a stone",
    "At Hacienda Tilipulo, look for a filter cut from pumice. The millers needed a powerful current. The household at Tilipulo wanted water to pass slowly through the stone."],
  "latacunga/2": ["Behind the carved door", "latacunga/3", "Two homes of the marquises",
    "The same family owned Hacienda Tilipulo outside town. Compare the scale of its working courtyard with the more intimate spaces behind this doorway."],
  "latacunga/3": ["A workshop in the fields", "latacunga/0", "Pumice on the square",
    "In Latacunga, the Town Hall puts the same porous stone on public display. Think of that little water filter when you see the size of the columns on the square."],
  "latacunga/4": ["Two towers after the earthquakes", "latacunga/0", "A church across town",
    "On the south side of Parque Vicente León, the cathedral had to be rebuilt after an earthquake. Look at the two churches and imagine the weight their walls carry overhead."],
  "latacunga/5": ["A market spread across town", "latacunga/1", "Where the grain went",
    "Picture a sack of grain leaving this square for Latacunga. At the Monserrat mills you can still trace the channel that brought water to turn the stones that ground it into flour."],
  "tababela/0": ["A line across the plain", "tababela/2", "Another measured line",
    "On El Chaquiñán, a train once followed a carefully graded route. At Oyambaro, the surveyors needed a straight line. The engineers needed a gentle climb."],
  "tababela/1": ["An hour in Puembo", "tababela/3", "Two kinds of church square",
    "Compare this quiet square with El Quinche in November, when pilgrims arrive on foot from Quito. Imagine the space a crowd of walkers needs as it gathers outside a church."],
  "tababela/2": ["Along the old railway", "tababela/1", "The village at the end",
    "Back in Puembo, take a seat on the square by the church. Notice how the straight run of the railway gives way to short walks between doorways."],
  "tababela/3": ["A sanctuary above the square", "tababela/1", "A smaller church",
    "Puembo keeps its history in small objects too. Look for its stone font and silver candlesticks, then think of the personal stories recorded on the walls here."],
  "tababela/4": ["A refuge in a warm valley", "tababela/2", "Birds beside the trail",
    "On the Puembo stretch of El Chaquiñán, look for hummingbirds where the trees are in flower. Even a narrow strip of vegetation can be a feeding place."],
  "bucaramanga/0": ["The theatre that almost disappeared", "bucaramanga/1", "Next door to the stage",
    "The arcades of the old Jesuit school set a different rhythm beside the theatre. Count how often the same arch repeats as you look down one side of the courtyard."],
  "bucaramanga/1": ["Around the school courtyards", "bucaramanga/0", "A neighbour with a different rhythm",
    "At Teatro Santander next door, the eye goes straight to the front of the building. In the school, the arches keep drawing you around the courtyard."],
  "bucaramanga/2": ["A house of packed earth", "bucaramanga/3", "Another house open to visitors",
    "At the modern art museum, artists have taken sculpture out into a garden. Compare the way each house uses open space to bring light into its rooms."],
  "bucaramanga/3": ["Art in a house and garden", "bucaramanga/2", "A courtyard in shade",
    "At the Casa de Bolívar, notice how the thickness of the walls changes the light reaching the interior. Picture a work from this garden framed by one of those deep openings."],
  "bucaramanga/4": ["Bridges on the edge of town", "bucaramanga/2", "Earth and stone",
    "At the Casa de Bolívar in Bucaramanga, the thick walls are made of compacted earth. Look back at the stones of a Girón bridge and ask where water would reach each material."],
  "bucaramanga/5": ["From river plants to canyon plants", "bucaramanga/4", "A name from Girón",
    "The botanist whose name the garden bears came from Girón. By the old bridges there, look for plants that have found a foothold between the stones and the stream."],
  "minca/0": ["A mill powered by the mountain", "minca/3", "The same water at rest",
    "On the road back to Minca, the pools of Pozo Azul show what happens when the current slows. Think of the speed the mill needs to keep its belts moving."],
  "minca/1": ["Birds above the cloud line", "minca/5", "The mountain from a distance",
    "From the viewpoints below Cerro Kennedy, you can see how abruptly the mountains rise above the coast. Imagine the changes in temperature a bird would encounter going from sea level to this forest."],
  "minca/2": ["Two falls in the forest", "minca/3", "A different rhythm",
    "At Pozo Azul, several pools interrupt the stream in quick succession. Compare the sound of the little cascade there with the longer drop at Marinka."],
  "minca/3": ["Pools in the shade", "minca/0", "Water put to work",
    "Farther along this road, the mill at La Victoria uses flowing water to move coffee and turn machinery. Listen to the current here and picture what it could set in motion."],
  "minca/4": ["From forest to sea", "minca/2", "Back under the canopy",
    "On the way down to Marinka, notice how quickly the trees close off the distant view. The sound of falling water gives you a different way to judge the distance ahead."],
  "minca/5": ["First light on the snow", "minca/4", "A second view of the coast",
    "From Los Pinos, lower down the mountain, look for the pale strip of lagoons beyond Santa Marta. The coast you saw at dawn begins to resolve into separate stretches of water."],
  "palomino/0": ["Floating down from the foothills", "palomino/1", "Where the water changes",
    "At Palomino beach, pause on dry sand and watch the Caribbean swell. The sheltered river gives very little warning of the strength of the currents along the open shore."],
  "palomino/1": ["Snow above the beach", "palomino/0", "A view upriver",
    "From the Río Palomino, the mountains appear framed by trees on both banks. Try finding the same outline above the palms from the open beach."],
  "palomino/2": ["A staircase cut by water", "palomino/3", "Water on the terraces",
    "At Taironaka, the builders made channels to lead water away from their terraces. Here the stream itself has shaped a succession of steps in the rock."],
  "palomino/3": ["Stones beside the river", "palomino/2", "Steps without builders",
    "At Quebrada Valencia, water has carved a staircase of its own. Compare those smooth ledges with the rounded stones fitted together along the edges of these terraces."],
  "la-guajira/0": ["Weaving on the seafront", "la-guajira/2", "Patterns in salt",
    "At Manaure, look for tiny squares of salt in the water. Compare their regular edges with the shapes a weaver builds up, stitch by stitch, along this promenade."],
  "la-guajira/1": ["A quiet approach to the birds", "la-guajira/2", "Two shallow waters",
    "At the salt flats of Manaure, workers guide seawater into shallow ponds. Here in the sanctuary, a change in the depth or saltiness of a lagoon can shift a whole flock."],
  "la-guajira/2": ["Crystals in the ponds", "la-guajira/1", "A lagoon full of birds",
    "At Los Flamencos, the amount of salt in the lagoon helps determine where the flamingos feed. Think of the different stages of evaporation you can see in the ponds here."],
  "la-guajira/3": ["Eight streets from one square", "la-guajira/0", "A town facing the water",
    "In Riohacha, the promenade draws people along a single line beside the sea. Here in Uribia, eight streets bring travellers to the same point from different directions."],
  "la-guajira/4": ["A hill above the bay", "la-guajira/5", "Two colours of sand",
    "At Taroa, wind carries the crest of a dune down towards the waves. Here, try tracing the harder outline of the rock beneath the orange sand."],
  "la-guajira/5": ["A dune above the Caribbean", "la-guajira/6", "A fixed point on the coast",
    "At Punta Gallinas, the lighthouse stands on bare rock. Picture how different the coast would look to a sailor if the only landmark were a ridge of shifting sand."],
  "la-guajira/6": ["The northern tip", "la-guajira/5", "A coastline in motion",
    "At the Taroa dunes, the wind keeps redrawing the ridge above the waves. Here the lighthouse gives a fixed position to an otherwise bare stretch of coast."],
  "la-guajira/7": ["A forest fed by mist", "la-guajira/2", "What the wind leaves behind",
    "Down at Manaure, the wind helps dry the salt ponds. Up here, damp air arriving from the sea brings the water that keeps a forest alive."],
  "rincon-del-mar/0": ["Boats on the morning sand", "rincon-del-mar/1", "Behind the houses",
    "Just behind the village, the mangrove channels are narrow enough for a canoe. Compare the short strokes of a paddle there with the space a fishing boat has on the open gulf."],
  "rincon-del-mar/1": ["Through the roots by canoe", "rincon-del-mar/4", "A place to spend the night",
    "Near sunset, watch the birds gather on the small mangrove island offshore. The branches that hide a single sloth here can shelter hundreds of birds there."],
  "rincon-del-mar/2": ["Two islands in the gulf", "rincon-del-mar/3", "Another use for a small island",
    "On Santa Cruz del Islote, houses come right to the water. Compare the edge of that village with the strips of sand and mangroves you saw from the boat."],
  "rincon-del-mar/3": ["A village to the water’s edge", "rincon-del-mar/2", "Space between the houses",
    "On the approach to Tintipán, look for the mangroves inside the island. Imagine how the paths through this village would change if a channel of water took the place of a lane."],
  "rincon-del-mar/4": ["Two sights after sunset", "rincon-del-mar/1", "A daytime journey through the roots",
    "In the mangroves behind Rincón del Mar, guides paddle through the channels by day. Try picking out the forks of the branches where a bird could settle for the night."],
  "cali/0": ["A chapel on the hill", "cali/1", "A spire by the river",
    "Compare that wall with the church of La Ermita, down by the river. There, your eye follows a slender spire. Here in San Antonio, all the bells fit into a single wall."],
  "cali/1": ["A spire beside the river", "cali/0", "The hilltop chapel",
    "On San Antonio hill the bells hang in openings in a brick wall. Compare that broad silhouette with the narrow line of La Ermita above the river."],
  "cali/2": ["A walk above a road", "cali/7", "Faces behind the music",
    "At the Museo de la Salsa in Barrio Obrero, the Molina family’s photographs put faces to the music. Look for the gestures a photographer can catch in the space of a single beat."],
  "cali/3": ["Two corners of the square", "cali/2", "A new public space",
    "On the Bulevar del Río, the space for a walk came from moving traffic underground. Notice how people gather along a riverbank compared with the four sides of a square."],
  "cali/4": ["A screen in front of a wall", "cali/6", "Another way to filter sunlight",
    "At the botanical garden, watch the shadows move under the trees by the river. Compare that shifting pattern with the regular intervals in the museum’s concrete screen."],
  "cali/5": ["Lunch at the market", "cali/6", "From the fruit to the palm",
    "Before you take a bite, imagine picking that fruit. You’d have to reach all the way up to the crown of a palm. When you visit the botanical garden, look up from the path and see just how high that is."],
  "cali/6": ["The forest beside the river", "cali/4", "Shade in concrete",
    "At La Tertulia, a second skin of concrete shields the galleries from direct sunlight. Think of the layers of leaves between you and the sky on the forest path."],
  "cali/7": ["A family album of salsa", "cali/2", "A name in brass",
    "At Plaza Jairo Varela, take a few steps back from the giant trumpet. The curves spell the name of Grupo Niche. Here in Barrio Obrero, photographs tell the story one musician at a time."],
  "bogota/0": ["A circle and a spiral", "bogota/2", "Two ways to give back the ground",
    "Across Bogotá, at the Virgilio Barco Library, Salmona put the public walk on the roof. Here he put it between private homes. Both designs give a passerby something rather rare in a capital city. A reason to enter a building plot without asking permission at a door."],
  "bogota/1": ["A curved court on the grid", "bogota/6", "A courtyard beside a civic square",
    "The nearby Plaza de Bolívar has four distinct fronts. In the cultural centre, a single curved edge keeps changing what faces you. Even two people walking side by side can lose sight of one another when one takes the ramp and the other stays on the level."],
  "bogota/2": ["An approach below the skyline", "bogota/0", "What a curve does to a reader",
    "At Torres del Parque, the curve turns successive flats towards different views. In the library, it lets a reader look across the room at other readers without sitting directly opposite anyone. The same geometry can give a household a panorama and a stranger a little privacy."],
  "bogota/3": ["Who gets past the courtyard?", "bogota/2", "What daylight costs an archive",
    "The Virgilio Barco Library celebrates daylight falling on a page. An archive has to think in centuries. Every hour a document spends in the light adds to its exposure. That difference between reading and keeping explains why two public buildings devoted to paper need such different interiors."],
  "bogota/4": ["A campus within a campus", "bogota/1", "The interval between classes",
    "At the García Márquez centre, crossing the courtyard can be part of a shopping trip. On campus, the same few minutes between doors belong to the timetable. The conversation that overruns a seminar needs somewhere to go when the next class arrives."],
  "bogota/5": ["A modern home for ancient gold", "bogota/8", "Who decides what belongs together?",
    "At the Botero Museum, one collector chose which works would enter the collection together. In an archaeological display, two gold objects might share a case because they were found together, or because their makers used a similar technique. The distinction changes what that case can tell us."],
  "bogota/6": ["Four fronts to a capital", "bogota/9", "Two lines on a survey",
    "The curve of Avenida Jiménez records a stream that the street grid could never quite absorb. Here the straight sides of the plaza express the opposite ambition. A surveyor could parcel out the four edges among institutions before anyone knew what their buildings would look like."],
  "bogota/7": ["An eastern compass", "bogota/6", "A square seen almost edge on",
    "From Monserrate, the great expanse of Plaza de Bolívar can disappear behind the roofs around it. A square has no height of its own. What the eye finds first is often a church tower, a useful reminder of how people navigated the city before numbered addresses."],
  "bogota/8": ["The scale of a painted figure", "bogota/5", "Circulation and security",
    "The Gold Museum has to move crowds past small, precious things. In this courtyard house, the garden gives an alternative route between rooms. You can step out of a sequence of paintings and return to it later. The floor plan gives you a share in editing the exhibition."],
  "bogota/9": ["A bridge beneath the crossing", "bogota/2", "A channel you can hear",
    "At the Virgilio Barco Library, Salmona used narrow channels to accompany a walk through a park. On Jiménez, the sound has to compete with engines and voices. A small drop in the channel can make water audible well beyond the point where it disappears from view."],

  "zipaquira/0": ["A cross cut out of darkness", "zipaquira/6", "The weight of a cross",
    "Above ground, on the cathedral façade, a projecting moulding casts its own shadow. In the mine, the great cross owes its apparent solidity to light inside a cut. Switch off the lamps and the stone stays exactly where it was. The figure almost vanishes."],
  "zipaquira/1": ["Fourteen variations in salt", "zipaquira/2", "The first long view",
    "The dome gives the procession its first real release. After a succession of recesses, each close enough to examine individually, the next important surface is suddenly overhead. A change in the distance at which your eyes have to focus marks the end of one part of the ritual."],
  "zipaquira/2": ["Looking down into the nave", "zipaquira/0", "A balcony for measuring distance",
    "From the choir balcony, a person standing near the cross does something a dimension on a plan cannot. As they walk across the nave, the time it takes them to reach the other side gives you a bodily measure of the excavation."],
  "zipaquira/3": ["How deep is the reflection?", "zipaquira/0", "Two imaginary depths",
    "The cross in the nave appears to occupy space where salt has been removed. The pool performs the trick in reverse. What looks like a second chamber descending below the floor is a view of the one above your head."],
  "zipaquira/4": ["The miner’s working face", "zipaquira/1", "A working gallery becomes a procession",
    "At the Stations of the Cross, every pause has a place in a story. A miner stopping along a gallery had other reasons to pause. The condition of a face, a change in the seam or the route out with a load could determine the rhythm of a shift."],
  "zipaquira/5": ["Above ground in the old plaza", "zipaquira/6", "Which church heard the oath?",
    "The cathedral facing the square is younger than the agreement sworn here during the Comunero revolt of 1781. The earlier church occupied this ground. A plaza can preserve the address of a political event long after the room where it happened has gone."],
  "zipaquira/6": ["A cathedral built in daylight", "zipaquira/0", "Two ways to build a pier",
    "In the salt nave the width of a pier is what the excavators chose to leave behind. Here each course had to be brought to the site and lifted into position. A wider support meant more work for a mason and less cutting for a miner."],
  "zipaquira/7": ["The slope above the galleries", "zipaquira/4", "The journey of the material",
    "On the Miner’s Route the visitor follows a worker into the mountain. The economically important journey ran the other way. Salt had to reach the surface, change hands and travel inland. The park occupies the hinge between an underground workplace and a much larger trading landscape."],

  "santa-rosa/0": ["Where hot water surfaces", "santa-rosa/2", "A waterfall and a spring",
    "The great fall at the Ecoparque makes the cold water spectacular. At San Vicente the remarkable event is harder to photograph. Water returns from underground carrying heat. The most informative drawing of either bathing place would follow both streams all the way to the pool."],
  "santa-rosa/1": ["A path through cloud forest", "santa-rosa/0", "A path measured in degrees",
    "Back at the baths, water temperature determines how long many people stay in one place. Under the trees, shade and moving air do a similar job. A bend in the forest path can be the cooling room of a bathhouse without a single enclosing wall."],
  "santa-rosa/2": ["Waterfall and bathing pools", "santa-rosa/3", "Two tickets to one valley",
    "The hotel pools and the Ecoparque share a valley. Their entrances divide it into very different experiences. For a day visitor the changing room is the threshold. For a guest the journey to the water may begin in a bedroom and repeat several times a day."],
  "santa-rosa/3": ["Sleeping beside the springs", "santa-rosa/2", "The view that sells a bath",
    "At the public Ecoparque the cold waterfall dominates photographs of the hot pools. From the hotel side, the falls and the bathing water also occupy different distances. An architect can borrow an entire mountainside for a view while enclosing only a small patch of level ground."],
  "santa-rosa/4": ["Birds at the forest edge", "santa-rosa/1", "The sound of a forest edge",
    "On the San Vicente paths a bend can put a bank of earth between you and running water. A bird that suddenly becomes audible may have been calling all along. The land has changed the balance of sounds before the vegetation has changed at all."],
  "santa-rosa/5": ["A jeep as a market stall", "salento/2", "Two loading bays in the coffee country",
    "In Salento, the line of jeeps on the plaza makes a departure point easy for a visitor to find. At Santa Rosa’s market the important distance may be much shorter. Every metre between stall and tailgate is a metre someone has to carry the load."],

  "filandia/0": ["A coffee town’s front room", "filandia/1", "The corner shop’s second address",
    "On Calle del Tiempo Detenido, most shops have a single stream of passersby. A corner shop on the square can open a second door to the side street. Two doors turn one small room into a shortcut between two parts of town."],
  "filandia/1": ["The rhythm of timber balconies", "filandia/3", "Where the street becomes a balcony",
    "At the far end of Calle Seven, the lookout puts the whole town in the position of a householder on a balcony. The street still has a floor and a rail. The opposite wall has dropped away to reveal the folds of the coffee country."],
  "filandia/2": ["From forest fibre to a working basket", "filandia/5", "Where a basket begins to turn",
    "At the weaving centre, a finished basket hides one of the hardest decisions in the workshop. Turning the ribs upwards too soon makes a narrow base. Leave them flat for another round and the same length of vine will make a shallower vessel."],
  "filandia/3": ["The ridge seen from above", "filandia/0", "A ridge measured in blocks",
    "Up at Parque Central the town appears to occupy a reasonably flat site. The view here explains how selective that impression is. Extend the square by just a few blocks in this direction and a surveyor would be setting out streets in midair."],
  "filandia/4": ["A church across the square", "filandia/1", "A carpenter’s way of drawing",
    "On the houses along Calle Seven, narrow strips of timber give a window a frame within a frame. At María Inmaculada the painter and carpenter use the same economy of means to make an entire tower readable across the square."],
  "filandia/5": ["How a basket holds its shape", "filandia/2", "The difference between a pattern and a lesson",
    "In a San José workshop a beginner can see how often an experienced maker puts down a strand and picks up another. A finished basket preserves the order of the weave. It conceals all those quick judgements about which vine will take the next bend."],
  "filandia/6": ["Where pasture meets the reserve", "filandia/2", "A forest measured in lengths",
    "For a basket maker in San José, the value of a vine depends partly on how far it runs without a break. A reserve measured in hectares and a workshop measuring usable lengths describe the same forest in very different units."],

  "salento/0": ["Shopfronts along the climb", "salento/3", "The last flight of stairs",
    "Calle Real and the steps to Alto de la Cruz share a direction. The shops end where the climb becomes a staircase. A street designed for trade gives way to a route on which almost everyone has the same destination."],
  "salento/1": ["Coffee on a steep slope", "filandia/2", "The tool that travels with the picker",
    "In Filandia, basket makers shaped a vessel that could hang against a picker’s body. A basket with a generous mouth lets both hands work. Its size also sets a limit on the weight a person has to carry back across a slope."],
  "salento/2": ["Who uses the plaza?", "salento/5", "Why the centre moved uphill",
    "At Boquía the river made a crossing valuable and a permanent address precarious. On this higher ground, the inconvenience of a sloping plaza bought something worth more to the settlers. A market could return to the same patch of ground after the rains."],
  "salento/3": ["The town below the cross", "salento/0", "The view down a property line",
    "From above, Calle Real reads as a single line. Down at street level it breaks into a sequence of narrow fronts. The interval between party walls gives a rough measure of how many households could share the commercial advantage of that one climb."],
  "salento/4": ["A church at the edge of the grid", "filandia/4", "One tower or two",
    "Filandia’s church frames its entrance between two painted towers. In Salento one tower has to identify the church from a distance. In both towns the roofline does its work well before a traveller can make out the details around the door."],
  "salento/5": ["Salento before the hilltop", "salento/2", "What stayed at the crossing",
    "The square and parish moved uphill to the present town. The river crossing stayed at Boquía. That separation explains why the oldest part of Salento’s history is easier to recover from the geography of the valley than from the age of the buildings on the plaza."],

  "cocora/0": ["Tall palms in open pasture", "cocora/2", "The palms missing from the photograph",
    "In the forest around Acaime, young plants can spend years below the canopy. A hillside of mature palms against open sky gives a superb view of the survivors. The next generation is easier to find in a photograph full of undergrowth."],
  "cocora/1": ["Crossing the river on foot", "cocora/5", "Two ways to cross a current",
    "At the trout farm, channels divide a moving stream into manageable flows. A hanging bridge accepts the full width of the river and carries its load back to the banks. Both constructions begin with a decision about how much of the channel to leave clear."],
  "cocora/2": ["A clearing for hummingbirds", "cocora/3", "A porch becomes a field station",
    "At La Montaña a farmhouse marks a pause on a long climb. At Acaime the interval is determined by the birds. A sheltered seat lets a visitor stay long enough to recognise a second visit by the same territorial hummingbird."],
  "cocora/3": ["A farm above the valley", "cocora/1", "Why a ridge can be a road",
    "Down in the valley, every tributary can force another crossing. A ridge requires a substantial climb at the start. Once gained, it offers a continuous line between two sets of streams. That trade shaped mountain travel long before this became a walking circuit."],
  "cocora/4": ["Two views of the same hillside", "cocora/0", "What two viewpoints can tell you",
    "The palms seem to change places between the two lookouts. A near trunk slides across a distant ridge much faster than the trees behind it. The shift separates what looked like a single stand into several lines of trees at quite different distances."],
  "cocora/5": ["A cold stream put to work", "cocora/1", "Water on a timetable",
    "In the gorge, a surge after rain can pass through in minutes. In a hatchery, the same supply has to serve successive tanks throughout the day. The unassuming inlet and outlet deserve as much attention as the fish between them."],
  "cocora/6": ["A landscape built for the camera", "cocora/4", "How to manufacture a foreground",
    "At the ridge lookouts a passing walker gives the palms their scale by accident. The roadside parks build that comparison into the picture. A platform fixes where the subject stands and leaves a remarkably small range of places for the photographer."],

  "manizales/0": ["The road to the volcanic desert", "manizales/3", "The mountain behind the city",
    "From Chipre, Manizales looks like a succession of inhabited ridges. Up here the bare ground makes the branching pattern easier to see. A hollow barely noticeable near its head can become a deeply cut valley by the time it reaches the city."],
  "manizales/1": ["A garden on a mountain slope", "manizales/2", "Two different jobs for a joint",
    "On the Herveo tower, diagonal members keep a tall frame from folding sideways. In the bamboo structures at the Recinto, much depends on how forces enter a hollow stem. A tight connection can crush the very material it is meant to hold."],
  "manizales/2": ["A timber tower far from its line", "manizales/4", "The timber inside the concrete city",
    "The cathedral and the cable tower look like rival arguments about building materials. Yet a carpenter had to make the cathedral’s pointed openings in reverse before the concrete could be poured. One timber structure stayed on the skyline. The other was taken apart."],
  "manizales/3": ["A city perched on a ridge", "manizales/2", "What the monument leaves out",
    "The bronze figures at Chipre give the labour of settlement human faces. The old cable tower records another phase of that labour. Once the farms were established, successive harvests still had to get across the mountains to a buyer."],
  "manizales/4": ["A concrete skyline", "manizales/2", "Two tall structures in a shaking city",
    "The Herveo tower exposes the diagonals that stiffen its frame. On the cathedral, tracery and pinnacles make the structural work harder to read. An engineer assessing either building needs to know how much weight has been placed furthest above the ground."],

  "riosucio/0": ["A drinking vessel on parade", "riosucio/2", "Two very different scales of carnival",
    "The Devil has to be recognisable over a crowd. A calabash fits into a single hand and passes between neighbours. One gives everyone a common point of attention. The other makes a small circle of participants wherever it stops."],
  "riosucio/1": ["One town and two squares", "riosucio/3", "A town with two front doors",
    "From La Candelaria the climb to San Sebastián takes only minutes. The cost of the old division was measured in institutions. Each community needed its own church, its own ceremonial frontage and a place large enough to gather in public."],
  "riosucio/2": ["A figure made for burning", "riosucio/0", "An audience on the move",
    "In the calabash parade the eye follows an object carried through the streets. When the Devil presides over a square, the movement is reversed. The crowd circulates and the figure provides a fixed point by which people can find each other again."],
  "riosucio/3": ["Across town from San Sebastián", "riosucio/1", "The road between rival squares",
    "A procession that comes down from San Sebastián has an advantage here. People waiting below can see it approaching over the heads of those in front. The incline turns an ordinary connecting street into a long entrance ramp for the carnival."],
  "riosucio/4": ["The hill behind the carnival", "riosucio/3", "The landmark older than both plazas",
    "The two communities could disagree about where the centre of town should be. Neither could move Ingrumá. From the lower square, the outline of the hill offers a bearing that belongs to a much older geography of paths and settlement."],
  "riosucio/5": ["A church on the upper square", "riosucio/6", "A century is a long building contract",
    "La Candelaria traces its origins to a thatched chapel. At San Sebastián a civil war interrupted construction. In either parish, a date carved on the front can describe only one moment in a much longer negotiation over money, labour and materials."],
  "riosucio/6": ["The other parish", "riosucio/5", "The expense of a twin centre",
    "The church of San Sebastián already supplied a landmark on the upper square. Continuing to invest in a second church below was a way of insisting that people should still come here for the most public events of their lives."],

  "medellin/0": ["A neighbourhood seen from a gondola", "medellin/9", "Two lines and two kinds of time",
    "On the cable to Arví, a long interval between towers gives the passenger time to take in the forest. On Line K, the useful interval is the wait between cabins. A difference of seconds compounds over hundreds of journeys to work."],
  "medellin/1": ["A library above the valley", "medellin/7", "Can a landmark stay open?",
    "At Moravia, Salmona put much of the life of a cultural centre into sheltered circulation space. At Santo Domingo, the failure of a building envelope closed an entire institution. A library’s public value depends in part on how easily one part can be repaired while another stays open."],
  "medellin/2": ["A canopy of timber flowers", "medellin/6", "An exhibition without walls",
    "Across at Parque Explora a gallery can control temperature, light and visitors’ movements. At the Orquideorama a living exhibit needs access to rain, air and insects. The architect’s most precise instrument here is the size of a gap in the roof."],
  "medellin/3": ["From the station to the hillside", "medellin/0", "Who gains a shortcut?",
    "Line K carries people over roofs. The escalators bring people alongside doors. A passenger suspended above the neighbourhood has few opportunities to stop and spend money. An uphill pedestrian can become a customer at every landing."],
  "medellin/4": ["Sculpture against a patterned facade", "medellin/5", "Where a sculpture can be touched",
    "Inside the Museum of Antioquia a guard can protect a work by keeping people at a distance. In the plaza a polished patch on a bronze surface can record years of contact. The city has acquired a second, unofficial map of its favourite details."],
  "medellin/5": ["Art in the old municipal palace", "medellin/4", "A collection that crossed the street",
    "On Plaza Botero, someone walking to work can pass a succession of sculptures in a minute. In the former city hall the collection is divided by doors and floors. The distance between two works becomes a decision about which room to enter next."],
  "medellin/6": ["An open room for science", "medellin/2", "Where an institution ends",
    "The nearby Orquideorama gathers its visitors under one great canopy. At Explora the gaps between enclosed volumes are just as important. A family waiting outside an exhibition can already be part of the public life around the museum."],
  "medellin/7": ["A cultural centre beside a former dump", "medellin/1", "The city at arm’s length",
    "The library above Santo Domingo advertised its presence across the valley. In Moravia the handrail, bench and low brick edge do much of the inviting. A person can test the hospitality of a cultural centre by sitting down before deciding to go inside."],
  "medellin/8": ["Brick on a monumental scale", "medellin/7", "A brick in two centuries",
    "In Moravia, a brick course can turn a low wall into a seat. In the cathedral, repeated courses rise far above the congregation. Medellín’s clay industry supplied a unit small enough for one hand that could also give a monumental building its scale."],
  "medellin/9": ["Over the ridge to Arví", "medellin/0", "Where the city changes colour",
    "The transfer from Line K to Line L is a convenient place to measure the city’s edge. Dense roofs give way to vegetation, yet the towers still require clear ground. Even from a cabin above the forest, the route leaves a footprint."],

  "guatape/0": ["A cleft in the rock", "guatape/4", "A town below the horizon",
    "The surface of the reservoir gives every inlet the same level. Somewhere beneath it the streets of old El Peñol followed slopes and crossed small changes of height. The view from the rock makes the water easy to measure and the lost town exceptionally hard to reconstruct."],
  "guatape/1": ["Stories at the foot of a wall", "guatape/5", "When a wall becomes a collection",
    "In the Plazoleta de los Zócalos the reliefs can be compared side by side. On a house, the distance between two doorways and the trade of the occupant give a panel its particular subject and length. Moving it can cost both clues."],
  "guatape/2": ["The church behind the colours", "guatape/3", "How a town acquires a second front",
    "At the Malecón a shopkeeper can expect customers to arrive from a boat. The church square was laid out for people approaching over land. A walk between the two crosses the seam where a hydroelectric project rearranged the commercial geography of Guatapé."],
  "guatape/3": ["A waterfront made by a dam", "guatape/0", "A contour wide enough for a boat",
    "From the Piedra the shoreline looks like an elaborate drawing. At water level the reason for each indentation becomes clearer. A small side valley that once drained towards the main river now carries a boat inland along precisely the same line."],
  "guatape/4": ["What lies under the reservoir?", "guatape/1", "What cobbles can preserve",
    "Calle del Recuerdo in Guatapé gives a sense of how narrow a street could be before the flooding. It cannot reproduce the network of neighbours in El Peñol. To recover that town you would need to know who lived behind each door and where they went every morning."],
  "guatape/5": ["A square built around reliefs", "guatape/1", "A wall at a child’s height",
    "On Calle del Recuerdo the panels run below the windows, within reach of a small child. That position makes them unusual public pictures. An adult standing in the middle of the street sees a pattern. A child beside the wall can follow one animal at a time."],
  "guatape/6": ["Two figures in relief", "guatape/4", "An object with a missing address",
    "For an object from the flooded part of the valley, a street address on a museum label can be as valuable as a maker’s name. It ties a surviving possession to a place that a visitor can now reach only by travelling over it."],

  "jardin/0": ["Stone spires and painted chairs", "jardin/4", "Furniture as a property line",
    "Across the ridges in Jericó, another church square gathers the coffee trade. Jardín’s distinctive unit of occupation is the painted chair. Put two together facing the street and a café has established a front row without building a terrace."],
  "jardin/1": ["A display ground by the stream", "jardin/0", "A second gathering place",
    "Only a short walk separates the café tables from the display ground of the birds. In both places, repeated attendance matters. A site with surprisingly little permanent construction can sustain an elaborate social order because its participants keep returning."],
  "jardin/2": ["A suspended crossing", "medellin/0", "From a single cabin to a fleet",
    "Medellín’s Metrocable distributes passengers among many cabins, each arriving a few seconds after the last. La Garrucha makes the return journey visible to the person waiting. You can judge the length of your wait simply by finding the cabin across the ravine."],
  "jardin/3": ["A waterfall through the roof", "jardin/2", "A ravine seen from inside",
    "La Garrucha gives a cross section of a valley from the air. In the cave the waterfall draws a section for you. The opening in the roof, the descending water and the pool mark three different levels of the same stream."],
  "jardin/4": ["A second coffee town", "jardin/0", "Two towns and a mountain journey",
    "The plazas of Jardín and Jericó look like close relations. The journey between them explains why each needed its own centre of trade. A straight line on the map discounts every hour a loaded animal once spent losing height and climbing again."],

  "barichara/0": ["The descent to Guane", "barichara/6", "The cost of a return journey",
    "Guane lies below Barichara. For a trader that difference made the direction of a load matter. A mule could descend carrying goods to market and still face the steepest part of the day on the way home, even with empty panniers."],
  "barichara/1": ["Earth between timber shutters", "barichara/2", "Where the stone stops",
    "The cathedral carries local stone all the way up its façade. On a modest house the mason can reserve it for the foot of the wall. A few courses there keep the earth above clear of the splash from a storm."],
  "barichara/2": ["Stone above the plaza", "barichara/3", "How a mason repeats a curve",
    "In a training workshop a template lets a student compare the profile of a new block with the last one. On the cathedral, an entire moulding may pass through many hands. The continuity of that line records a shared measuring tool."],
  "barichara/3": ["Learning a trade by hand", "barichara/1", "The repair that disappears",
    "On the old houses, the best repair to a coat of lime can disappear into the next round of whitewashing. A school teaching that work has to preserve something a photograph of the finished street rarely shows. The sequence of operations underneath the surface."],
  "barichara/4": ["From fibre to sheet", "barichara/3", "A workshop measured by its drying space",
    "A stone block can wait on a bench at the Escuela Taller. A new sheet of paper needs an undisturbed surface while it loses water. In a paper workshop, the space available for drying can set the day’s output long before the workers tire."],
  "barichara/5": ["A chapel on the high ground", "barichara/2", "A chapel at the end of a climb",
    "The cathedral commands a square where several routes converge. Santa Bárbara rewards a long approach along one rising street. A much smaller church can hold its own in the townscape when the street supplies the length of its forecourt."],
  "barichara/6": ["A village at the end of the road", "barichara/0", "How a road enters a village",
    "Out on the Camino Real a low wall keeps a traveller on the path. Close to Guane the same kind of wall begins to enclose a yard. The first sign of arrival can be a gate in that wall, long before the church comes into view."],
  "barichara/7": ["The edge of the plateau", "barichara/1", "The town seen from below the eaves",
    "Back among Barichara’s houses, the eaves keep the next valley out of sight. At the edge the effect of those continuous low roofs becomes clear. They make an unusually complete enclosure on ground that ends very abruptly."],

  "chicamocha/0": ["A crossing in the air", "chicamocha/6", "Two crossings and two sets of anchors",
    "The bridge at Jordán and the cable car both depend on tension. At the bridge the traveller moves along a deck held up by cables. In the gondola the traveller hangs directly beneath the line. In both cases the ground at the ends has the last word."],
  "chicamocha/1": ["The canyon in section", "chicamocha/5", "The town hidden in the view",
    "Jordán occupies very little of the panorama from the rim. When goods moved on muleback, the river crossing there could matter more to a merchant than all the land visible around it. Economic importance and apparent size are almost reversed in this view."],
  "chicamocha/2": ["A rebellion cast in bronze", "chicamocha/3", "Who gets a face?",
    "The monument gives historical actors individual poses and expressions. In the Guane museum, a tool or vessel may be all that represents its maker. The contrast owes much to the kinds of evidence available to a sculptor and an archaeologist."],
  "chicamocha/3": ["Guane objects away from home", "chicamocha/4", "What survives a journey?",
    "On the descent from Los Santos, a vessel would have needed packing, a carrier and a place to set it down. Pottery can survive for centuries after a fibre sling has decayed. A museum case can preserve the heaviest part of a travelling kit."],
  "chicamocha/4": ["Stone steps down the canyon", "chicamocha/5", "A gradient paid for in distance",
    "Jordán can look remarkably close across open air. Each turn in the paved descent adds distance to keep the slope manageable. The apparent extravagance of a long bend makes more sense once the weight of a load enters the calculation."],
  "chicamocha/5": ["A settlement by the river", "chicamocha/6", "The waiting economy",
    "A traveller crossing the suspension bridge might spend only minutes on the deck. Feeding animals, rearranging loads and waiting out the heat could take hours in Jordán. A short crossing could support a much larger investment in shelter on either side."],
  "chicamocha/6": ["The span that joined two roads", "chicamocha/0", "A toll and a ticket",
    "The canyon cable sells a view of the distance it crosses. A merchant paying a bridge toll wanted to reduce the uncertainty of the journey. The gorge has gone from being a cost of doing business to being the reason a passenger buys a ticket."],

  "cartagena/0": ["A fortress built into a hill", "rosario/3", "Why a fort needs a partner",
    "At Bocachica the guns on opposite shores could cover the same strip of water. At San Felipe the builders folded that relationship into a single hillside. A wall approaching an attacker at an angle could be defended from behind the next turn."],
  "cartagena/1": ["Vaults inside the wall", "cartagena/6", "What fits inside a vault?",
    "The customs vaults now housing modern art posed a different problem from Las Bóvedas. A storekeeper could fill a bay right up to the wall. A curator needs to leave an empty space in front of a painting large enough to see it."],
  "cartagena/2": ["The gate between port and city", "cartagena/9", "The walk a porter made",
    "Old Getsemaní was an island. Bringing a load from its side of the water towards the customs square meant passing through a narrow sequence of crossings and gates. A gate could regulate commerce even on a day when nobody feared an attack."],
  "cartagena/3": ["A carved doorway to a tribunal", "cartagena/4", "Two institutions within a few blocks",
    "The Holy Office began its work here in 1610. The church at San Pedro Claver took shape much later. In this small port, the authorities judging religious conformity and the missionaries seeking converts operated within a few minutes’ walk of one another."],
  "cartagena/4": ["A church facing the port", "cartagena/2", "Beyond the church door",
    "The customs square brings the story of Claver back to the machinery of the port. Enslaved Africans arrived through a system of shipping, accounting and sale. The priest’s encounters with individuals took place inside a city that profited from that system."],
  "cartagena/5": ["Gold from the floodplains", "bogota/5", "Gold beside water",
    "In Bogotá, the gold collection invites comparisons across many regions. In the Zenú galleries an ornament belongs to a particular history of floodplains and channels. The same society that worked a tiny strand of metal could organise earthworks extending beyond the horizon."],
  "cartagena/6": ["Modern art in a port building", "cartagena/1", "A wall with an interior",
    "Las Bóvedas makes the depth of a fortification visible in a row of openings. In the museum, the deep reveals of the old customs building let you read thickness from inside. Those walls now help a curator keep direct sunlight away from a canvas."],
  "cartagena/7": ["A free town beyond the walls", "cartagena/0", "Who needed the wall?",
    "San Felipe protected the approaches to a colonial port. In Palenque, distance from that port and knowledge of the paths inland helped people escaping slavery defend their freedom. Each community would have drawn a different map of dangerous ground."],
  "cartagena/8": ["The convent above the bay", "cartagena/0", "Two claims on high ground",
    "At San Felipe, the value of height lay in the ability to see and command an approach. At La Popa the direction of the gaze could be reversed. People on the water could see a religious house marking the hill above their destination."],
  "cartagena/9": ["The square outside the inner walls", "cartagena/2", "Where the market went",
    "The old public market in Getsemaní once drew shoppers across from the clock gate. After the move to Bazurto in 1978, a street could retain its houses and lose its morning customers. That change rarely appears in an inventory of protected façades."],

  "rosario/0": ["A landscape below the surface", "rosario/1", "A reef begins well inland of its edge",
    "The mangrove fringe around the lagoon slows water among its roots. Fine material can settle there. Out on the reef, a coral colony depends on light reaching through the water. A shaded shoreline and a sunlit reef belong in the same picture."],
  "rosario/1": ["Where mangrove roots meet the lagoon", "rosario/5", "A channel with a local name",
    "For residents of Orika, a navigable opening in the mangroves can be part of an everyday route. A visitor drifting through a green tunnel may scarcely register the junction that tells a boat operator where to turn."],
  "rosario/2": ["Marine life in enclosures", "rosario/0", "What a fixed viewpoint leaves out",
    "At the Oceanario the visitor can wait for an animal to return into view. On a reef an encounter might last seconds. The distance the animal travels after it disappears is part of the habitat a protected area has to account for."],
  "rosario/3": ["Two forts and a narrow channel", "cartagena/0", "After the siege of 1741",
    "The British attack tested two different approaches to Cartagena. Passing the defences at the mouth of the bay still left the problem of San Felipe on land. The separation between those positions bought the defenders time even after ships entered the harbour."],
  "rosario/4": ["The beach behind the postcard", "rosario/6", "The width of public access",
    "Playa Libre on Isla Grande raises the same question as Playa Blanca. How much beach is really available to a family arriving on foot? The answer depends on the paths reaching the sand as much as the length of the waterline."],
  "rosario/5": ["An island away from the shore", "rosario/6", "A village path that ends in the sea",
    "The path from Orika towards Playa Libre joins two parts of one settlement. On a property map the beach can look like its outer limit. To someone launching a boat there, the beach is the point where a longer journey begins."],
  "rosario/6": ["A public edge on Isla Grande", "rosario/5", "Reading a beach from the other end",
    "Visitors arriving by water see the beach before they see Orika. Coming from the village reverses that order. The strip of sand becomes a shared destination at the end of a path, with demands on it that continue after the excursion boats leave."],

  "santa-marta/0": ["A customs house full of gold", "cartagena/6", "The afterlife of a customs house",
    "Cartagena turned former customs vaults into a museum of modern art. Santa Marta put precolonial objects in a building once devoted to colonial trade. Both ports have made places for looking slowly at things once intended to move through a building quickly."],
  "santa-marta/1": ["An estate at the edge of town", "santa-marta/2", "The journey after Bolívar’s death",
    "When Bolívar died here in December 1830, the story moved from a room on a working estate to the cathedral in town. The distance between those buildings marks the change from the care of a dying man to the public custody of his memory."],
  "santa-marta/2": ["A white facade in the port", "santa-marta/0", "Two buildings paid for by a port",
    "The customs house was already standing when the cathedral’s foundation stone was laid in 1766. A colonial administration could establish a place to collect revenue considerably faster than a congregation could assemble the funds to finish a church."],
  "santa-marta/3": ["An evening square", "santa-marta/5", "An outdoor room and an open horizon",
    "The seafront offers a continuous walk with a view in one direction. At Parque de los Novios the fronts of buildings turn people towards one another. The change from promenade to meeting place takes only a few blocks."],
  "santa-marta/4": ["Across the headland from Taganga", "santa-marta/5", "Two working waterfronts",
    "The ships in Santa Marta’s bay need a berth with deep water alongside. A small fishing boat at Taganga can use a beach. The difference in the depth of water under a hull helps explain why one shoreline needs a port and the other needs room on the sand."],
  "santa-marta/5": ["A city facing its bay", "santa-marta/0", "A façade addressed to ships",
    "The old customs house gives the promenade a historical point of reference. Before the seafront became a place to stroll, the short distance between landing and office kept cargo within reach of an official who could inspect it."],
  "santa-marta/6": ["From the harbour into the hills", "santa-marta/5", "The other end of the coffee journey",
    "The ships visible from Santa Marta connect the farms around Minca to distant buyers. For a grower the awkward leg could be the first few kilometres. A harvest had to lose hundreds of metres of height before reaching the coastal plain."],

  "ciudad-perdida/0": ["A city of level platforms", "ciudad-perdida/1", "The entrance is part of the terrace",
    "A stair interrupts the retaining edge of a platform. Its width decides how many people can arrive together. In a settlement of rounded terraces, those short straight flights are some of the clearest clues to where the builders expected people to meet."],
  "ciudad-perdida/1": ["A stair cut up the slope", "ciudad-perdida/6", "A staircase that edits the view",
    "The panorama from the high terrace comes at the end of a climb spent looking at the next few stones. The builders made level stopping places scarce on the approach and abundant at the destination. Arrival has a physical rhythm here."],
  "ciudad-perdida/2": ["The river as a route", "ciudad-perdida/0", "A town built above moving water",
    "At the terraces, the task was to persuade runoff to leave a platform without taking soil with it. Down at the river, all those small flows have joined. The crossing makes the scale of that drainage problem audible."],
  "ciudad-perdida/3": ["A living village on the trail", "ciudad-perdida/0", "The limits of comparison",
    "At Teyuna the stone bases survive while the houses above them have gone. The roofs of Mutanzhi may suggest how much is missing. A living Kogui village has a history of its own, and cannot supply an exact reconstruction of an earlier settlement."],
  "ciudad-perdida/4": ["A stopping place by the river", "ciudad-perdida/2", "The camp as a supply route",
    "Every crossing on the Buritaca belongs to the supply line of the camp. A meal served here represents repeated journeys with loads, in both directions. The kitchen gives a better measure of that traffic than a count of the beds."],
  "ciudad-perdida/5": ["The first sustained climb", "ciudad-perdida/4", "How far is a day?",
    "The distance to Wiwa camp on a plan leaves out almost everything that makes a day feel long. A section through the route would record the height gained on this first hill and the amount surrendered on the next descent."],
  "ciudad-perdida/6": ["Reading the settlement from above", "ciudad-perdida/0", "What a terrace plan leaves out",
    "A plan of the settlement shows circles close together. Seen from the high terrace, their different heights matter just as much. Two households could be near enough to hear one another and still need a flight of steps to meet."],

  "tayrona/0": ["A pool made by a reef", "tayrona/2", "One headland away",
    "At Arrecifes the energy of incoming water is plain to see. At La Piscina the line where waves break lies farther out. The shape of a beach above water tells only part of the story. The profile of the submerged rock completes it."],
  "tayrona/1": ["A narrow strip between two bays", "tayrona/0", "A headland shared by two bays",
    "At La Piscina the eye travels along a single arc of sand. Here the rocky point lets you see two arcs at once. The shelter on top has become a landmark because it occupies the one piece of ground that belongs to both views."],
  "tayrona/2": ["Where waves meet the rocks", "tayrona/4", "How far back should a building stand?",
    "At Cañaveral the cabins occupy ground above the beach. Along Arrecifes, the changing line of washed up timber gives a rough record of the space the water has occupied. The edge of dry sand on one afternoon is a poor boundary for a building plot."],
  "tayrona/3": ["Nine stones along the trail", "tayrona/4", "Two ways of marking a path",
    "The roofs at Cañaveral advertise a destination from a distance. A stone beside a forest trail works at the scale of a single walker. Knowing which object matters can depend on having someone there to explain its place in a much longer story."],
  "tayrona/4": ["The eastern shore", "ciudad-perdida/0", "What remains beneath a roof?",
    "At Teyuna, circular platforms survive without the roofs that once gave them shelter. At Cañaveral, visitors remember the sweep of the modern thatch. Setting the two images side by side shows how differently a building survives in memory and in the ground."],
  "tayrona/5": ["A cove seen through clear water", "tayrona/6", "A bay measured by arrival",
    "At Bahía Concha the approach from Santa Marta helps determine when people appear on the sand. At Playa Cristal arrivals by boat can fill an empty stretch of shore in minutes. Transport gives each beach a different daily rhythm."],
  "tayrona/6": ["The curve of a sheltered bay", "santa-marta/4", "A cove beside a growing city",
    "Taganga and Bahía Concha both occupy breaks in a steep coast. In Taganga the slope behind the beach carries streets and houses. Here the open ground behind the waterline shows how little space separates the beach from the hills."],

  "barranquilla/0": ["A city turns into a grandstand", "barranquilla/1", "How much street does a float need?",
    "In the Gran Parada de Tradición the width of a group can change with a dance step. A float has a fixed turning radius. Before a carpenter adds height or decoration, the shape of the route has already set limits on the design."],
  "barranquilla/1": ["Dance traditions in procession", "barranquilla/2", "The unit of a dance",
    "In a large comparsa, a spectator high in the stands can follow the changing outline of the entire group. A traditional mask rewards a closer position. A turn of the head can carry a joke that disappears when seen from above."],
  "barranquilla/2": ["The choreography of a comparsa", "barranquilla/0", "A pattern that has to travel",
    "A float in the Battle of Flowers can hold one composition for a whole block. A comparsa has to rebuild its pattern with moving bodies. The crucial moment comes when a formation opens and the dancers still have to keep advancing."],
  "barranquilla/3": ["A funeral that ends a festival", "barranquilla/7", "Who plays the leading part?",
    "At the crowning ceremony, the audience knows exactly where to find the queen. In the funeral of Joselito the most convincing mourner may appear beside you in the street. The last act of carnival distributes the principal role among its spectators."],
  "barranquilla/4": ["Deep setbacks and shaded gardens", "barranquilla/6", "Two kinds of neighbourhood memory",
    "The museum in Barrio Abajo preserves costumes and performances. In El Prado, a building line can preserve an equally revealing social convention. The depth of a front garden records how much distance a family once expected between its sitting room and a stranger."],
  "barranquilla/5": ["A modern cathedral on a plaza", "barranquilla/4", "A different scale of invitation",
    "El Prado’s front gardens provide a gradual approach to individual houses. Plaza de la Paz performs a comparable task for a whole congregation. The cathedral took from 1955 to 1982 to build, but a crowd can turn the square into its entrance hall in minutes."],
  "barranquilla/6": ["How to exhibit a moving festival", "barranquilla/1", "A costume outside its dance",
    "On the route of the Gran Parada, a mask has to move, admit air and leave its wearer a view of the street. In a museum the painted front gets most of the attention. The openings tell the story of the person who made it come alive."],
  "barranquilla/7": ["A court for carnival", "barranquilla/0", "A stage that passes the audience",
    "The next day’s Battle of Flowers reverses the arrangement of the coronation. The audience stays in place and the scenery travels. A gesture that can be held for applause on a stage has to be repeated all the way down the avenue."],

  "villa-de-leyva/0": ["The scale of an empty square", "villa-de-leyva/7", "How deep is a frontage?",
    "Acuña’s house provides a rare chance to measure the plaza in the other direction. Behind one short length of white wall are rooms, a patio and a working studio. Multiply that depth around the square and its enormous empty centre begins to feel densely inhabited."],
  "villa-de-leyva/1": ["A house fired like a pot", "villa-de-leyva/2", "A kiln turned inside out",
    "In Ráquira a potter can rotate a vessel to examine the colour of the firing. Octavio Mendoza had to walk around his house. Starting in 1999, he turned a problem measured in the thickness of a pot into one measured in rooms."],
  "villa-de-leyva/2": ["A town of potters", "villa-de-leyva/1", "Why a pot needs a foot",
    "Casa Terracota pushes clay to the scale of a building. The small foot of a bowl in Ráquira solves a comparable problem with very little material. It gives a curved surface a level bearing and keeps the widest part clear of the table."],
  "villa-de-leyva/3": ["A monastery in a dry valley", "villa-de-leyva/4", "Sixteen years between foundations",
    "La Candelaria was founded in 1604. Santo Ecce Homo followed in 1620. Within a generation, two religious communities had made retreats in the same dry country. Their separation from town depended on maintaining reliable routes back to it for food, materials and labour."],
  "villa-de-leyva/4": ["Fossils underfoot in a cloister", "villa-de-leyva/0", "A column and a cobble",
    "On Plaza Mayor a damaged stone can be lifted out of the paving and replaced. A single block carrying a gallery roof at Santo Ecce Homo is another matter. The structure above has to be supported before a mason can touch the stone below."],
  "villa-de-leyva/5": ["A museum built around a fossil", "villa-de-leyva/7", "Who chooses where a museum goes?",
    "The Acuña museum occupies the house where the artist worked. Here a farming family’s discovery in 1977 fixed the position of a new building. The most important object in the collection was in place before anyone drew the walls."],
  "villa-de-leyva/6": ["Stones set against the sky", "villa-de-leyva/8", "Two kinds of sacred landscape",
    "The Muisca account of origins associated with Iguaque gives a lake a place in a story. A line of stones at El Infiernito offers a different kind of evidence. A measured alignment alone cannot recover the words spoken beside it."],
  "villa-de-leyva/7": ["An artist’s house on the plaza", "villa-de-leyva/8", "A mountain inside a courtyard",
    "The high lake of Iguaque belongs to a Muisca account of human origins. Acuña brought that world into a domestic courtyard on the square. His figures tell us how a twentieth century artist understood those stories, with all the freedom that a painter enjoys."],
  "villa-de-leyva/8": ["The lake above the forest", "villa-de-leyva/5", "Where a valley keeps its past",
    "Down at El Fósil a marine skeleton records a time when this country lay beneath water. At Iguaque a lake occupies the heights above a dry valley. Two short journeys from the same square lead to quite different histories of water."],

  "leticia/0": ["A town reached by water", "leticia/5", "The square and the landing",
    "At dusk Parque Santander gathers an extraordinary crowd around its trees. A landing in Puerto Nariño fills according to a different clock. The arrival of a boat can turn an empty stretch of riverbank into the busiest public space in town."],
  "leticia/1": ["When the river becomes a lake", "leticia/4", "The view beneath the canoe",
    "The wooden animals at Natütama in Puerto Nariño have one great advantage over a photograph taken from a boat. They show the full length of a body that may break the surface of Tarapoto only for the time it takes to breathe."],
  "leticia/2": ["A village beside the national park", "leticia/6", "An object with several authors",
    "A museum label in Leticia might give the name of a community and the material of a basket. In San Martín, the next questions belong to its maker. Who taught the weave, who gathered the fibres and whose hands was it made to fit?"],
  "leticia/3": ["A village and its primates", "leticia/7", "When a collection can leave",
    "At Mundo Amazónico a plant collection can take root in one place. A wildlife rehabilitation centre has a more complicated measure of success. For an animal capable of returning to the forest, the best outcome leaves an empty space in the enclosure."],
  "leticia/4": ["The forest above and below water", "leticia/1", "A room at the scale of a lake",
    "In the season of high water at Tarapoto, fish can move among tree trunks. The carvers at Natütama face a problem familiar to exhibition designers. Where does a display of the river end when the river itself occupies part of the forest?"],
  "leticia/5": ["A square at roosting time", "leticia/0", "What makes a tree public infrastructure?",
    "In Puerto Nariño shade makes everyday journeys on foot more comfortable. In Parque Santander a mature tree also supplies a roost. Replacing it with a young specimen might restore a mark on a planting plan decades before it restores either function."],
  "leticia/6": ["Whose objects are on display?", "leticia/4", "Who interprets the river?",
    "At Natütama local carvers make a submerged world visible in wood. Here an object collected for its use in everyday life becomes evidence in a museum. The distinction matters. One maker sets out to explain something to a visitor. The other may never have expected an audience."],
  "leticia/7": ["A garden of useful plants", "leticia/6", "From a growing plant to a finished tool",
    "A fibre object in Leticia’s ethnographic museum can look remarkably uniform. The living plant shows how much selection went into that consistency. The maker has to judge which part to cut, how mature it should be and which lengths will bend without breaking."],

  "san-andres/0": ["A reef off Providencia", "san-andres/1", "Why the colours change from above",
    "From Crab Cay a continuous patch of blue can break into bands over a short distance. Depth accounts for some of the change. Sand, seagrass and reef reflect different amounts of light back through the water even at the same depth."],
  "san-andres/1": ["Looking back from the cay", "san-andres/3", "Two summits on one reef",
    "From the Peak, the lagoon is a narrow band along a large island. From Crab Cay it fills much of the view. Shifting the observer out onto a tiny rock makes the extent of the shallow water easier to appreciate."],
  "san-andres/2": ["A trail through tidal forest", "san-andres/0", "Where the forest meets the reef",
    "A reef can take much of the force out of an incoming wave before it reaches the shore. In the quieter water behind it, mangrove roots slow the current again. The shelter of the trail begins a considerable distance out to sea."],
  "san-andres/3": ["The island from its highest point", "san-andres/4", "A watchtower without a tower",
    "At Fort Warwick a lookout needed a clear view of a particular approach by sea. The Peak offers a much wider horizon, at the cost of a long climb. The highest point on an island is rarely the most convenient place to post a guard."],
  "san-andres/4": ["A fort across the channel", "san-andres/5", "The difference a bridge makes",
    "Southwest Bay has room for people to move along a broad beach. On Santa Catalina the footbridge concentrates arrivals into a single line. When Hurricane Iota destroyed the crossing in 2020, even a short journey between neighbours became a question of transport by water."],
  "san-andres/5": ["Life along the sand", "san-andres/2", "A shoreline that can move",
    "At McBean Lagoon the shore is a tangle of roots. At Southwest Bay a tide can redraw the boundary in the sand twice a day. A straight property line running towards either shore meets a landscape that is constantly negotiating its own edge."],
  "san-andres/6": ["A hilltop church on San Andrés", "san-andres/4", "A congregation across the water",
    "The fort on Santa Catalina tells a history of competing claims to territory. The Baptist congregation founded on San Andrés in 1844 tells another history of the Caribbean. People carried religious convictions and the language of abolition along the same sea routes as imperial rivals."],

  "guatavita/0": ["A round lake behind a ridge", "guatavita/4", "Two interventions in a waterline",
    "At Tominé engineers raised the water behind a dam. At Lake Guatavita treasure seekers tried to lower it by cutting through the rim. One project hid a town. The other left a wound in the skyline that still marks the search for gold."],
  "guatavita/1": ["A town rebuilt above the water", "guatavita/4", "A new town older than it looks?",
    "The reservoir gives the arches of New Guatavita their real date. The ensemble took shape in the nineteen sixties, after the valley had been claimed for water storage. An apparently traditional roofline belongs to the same engineering project as the dam."],
  "guatavita/2": ["The highlands that supply a capital", "guatavita/3", "How much water is missing from the view?",
    "The three lakes at Siecha make storage easy to picture. A much less visible store lies in the damp soils and vegetation between the pools. The part of a landscape coloured blue on a map accounts for only some of the water it holds."],
  "guatavita/3": ["A chain of mountain lakes", "guatavita/0", "Why a find needs an address",
    "The fame of Lake Guatavita can draw every account of an offering towards a single lake. Siecha matters in its own right. Combining finds from different waters into one treasure story erases the choices people made about where to leave them."],
  "guatavita/4": ["A valley turned into storage", "guatavita/1", "The view from the replacement town",
    "From the streets of New Guatavita, the reservoir can look like the natural foreground of a hill town. The sequence ran the other way. The projected water level decided which ground remained available for streets and houses."],

  "san-agustin/0": ["Guardians of the tombs", "san-agustin/2", "What a hill adds to a tomb",
    "Across the valley at Alto de los Ídolos the approach to a mound is part of the monument. The heaviest work may have gone into shaping the ground beneath a figure that now takes almost all the attention."],
  "san-agustin/1": ["A stream carved into channels", "san-agustin/4", "A channel on two scales",
    "At the Estrecho the river accelerates through a natural constriction. At Lavapatas, a small carved lip can divert a thread of water across a figure. The sculptor had to anticipate a movement that could only be tested once water passed over the cut."],
  "san-agustin/2": ["Two hills of burial mounds", "san-agustin/0", "Why the direction of a face matters",
    "Along a museum path in the main park, figures can face an approaching visitor. In a tomb the intended relationship might have been with an entrance or another stone. A record of orientation can be as valuable as a careful drawing of the face."],
  "san-agustin/3": ["Stone figures above the river", "san-agustin/1", "A figure that cannot travel",
    "At Lavapatas water still runs through the carved bed. At La Chaquira the river lies far below the figures cut into the rock. In both places a cast could reproduce the marks of the tool and lose the relationship that made the site worth choosing."],
  "san-agustin/4": ["A great river in a narrow slot", "san-agustin/3", "A different measure of the Magdalena",
    "From La Chaquira the river describes a long line through the valley. At the Estrecho the two banks nearly meet. A map that gives the whole river a uniform stroke conceals a dramatic change in the width available to the current."],

  "tatacoa/0": ["Paths through red earth", "tatacoa/1", "Why the colour matters less than the cut",
    "In the grey ground of Los Hoyos a pale ridge can cast a remarkably dark shadow. At Cuzco the red colour tends to dominate photographs. The shadow is the more useful clue to how deeply a short burst of runoff has incised the surface."],
  "tatacoa/1": ["A shift from red to grey", "tatacoa/0", "A roof made of harder ground",
    "The narrow towers of Cuzco and the sculpted surfaces here pose the same puzzle. Why has one column survived while the ground beside it has gone? Even a small patch of more resistant material can shelter a much taller mass beneath it."],
  "tatacoa/2": ["The landscape after dark", "tatacoa/4", "Two clocks in Villavieja",
    "The fossil museum measures time in layers of sediment. An astronomer measures a different interval in the time light takes to arrive. Both places offer a view of something that ceased to exist in its original form long before a visitor reached the valley."],
  "tatacoa/3": ["A forest turned to stone", "tatacoa/4", "A tree that lost its forest",
    "At the museum in Villavieja, fossil animals help populate the landscape around a piece of petrified wood. The texture of the trunk may suggest a single tree. The collection makes it possible to ask what ate its fruit or lived in its shade."],
  "tatacoa/4": ["A much wetter past", "tatacoa/3", "Why an exposed fossil needs a record",
    "In the valley of petrified trunks, a specimen has a position in a slope and a relationship to the layers above it. When a fossil enters a museum those relationships have to travel separately, in a field notebook, a drawing or a photograph."],

  "mompox/0": ["Fine wire behind street doors", "mompox/1", "The distance between bench and boat",
    "On the riverfront cargo had to be weighed, lifted and stored. A goldsmith a street inland could concentrate considerable value into a parcel small enough to carry in a pocket. The economics of a river port reached right into the scale of a workshop."],
  "mompox/1": ["A town built along a bank", "mompox/4", "A hard edge on a shifting river",
    "From a boat in the wetlands, land and water appear to interlock almost everywhere. La Albarrada draws a firm line through that uncertainty. Its cost makes sense in a town where a merchant needed to know where a boat could unload tomorrow."],
  "mompox/2": ["A tower turned towards the river", "mompox/0", "A balcony borrowed from a house",
    "On Calle Real a balcony lets a householder watch an event in the street. High on the tower of Santa Bárbara the same domestic detail gives an unfamiliar building a familiar measure. The eye supplies the height of a person leaning on the rail."],
  "mompox/3": ["A second town of tombs", "mompox/1", "Another wall against the water",
    "The raised riverfront keeps a working surface above the changing channel. The stacked burial niches in the cemetery also lift something precious clear of the ground. In a low river town, a section through the soil matters even in the design of a grave."],
  "mompox/4": ["Beyond the riverfront", "mompox/2", "The tower seen by a boatman",
    "In a street the tower of Santa Bárbara appears between roofs. From the river it can stand clear of them. A landmark visible over a low bank gives a boatman information about a town before the entrance to a channel comes into view."],

  "cocuy/0": ["A rock wall beside the ice", "cocuy/1", "A rock that looks like a building",
    "The cirque around Laguna Grande gives the eye a continuous sweep of mountain. At the Púlpito the eye isolates a single block. Planes of weakness in the rock can produce corners so regular that the first instinct is to look for a mason."],
  "cocuy/1": ["A lake at the foot of the range", "cocuy/2", "What remains when the ice retreats",
    "The ice at Ritacuba is measured as it changes. The basin of Laguna Grande offers a much longer record. Rock hollowed out by moving ice can hold water long after the glacier that shaped it has withdrawn."],
  "cocuy/2": ["The approach to Ritacuba", "cocuy/3", "Who has a claim on the water?",
    "In the towns below, the mountain is present in taps, fields and irrigation channels even on a day when cloud hides every peak. A visitor counting the remaining ice is looking at just one part of a much larger system of storage."],
  "cocuy/3": ["Two gateways to the mountains", "cocuy/0", "The mountain enters the shopfront",
    "A walk towards the Púlpito begins economically in town. A bed, a guide, a packed meal and transport to the trailhead distribute the cost of one day on the mountain among several households before the first step on the path."],

  "nuqui/0": ["Where the town meets the Pacific", "nuqui/4", "Two towns facing the same sea",
    "Bahía Solano and Nuquí look close on a small map. For a coastwise traveller, a useful map would also show where a boat can land, how exposed the approach is and which river mouth gives access to the settlements inland."],
  "nuqui/1": ["A seasonal passage along the coast", "nuqui/3", "How a bay changes the soundscape",
    "The long inlet at Utría shelters water from the open Pacific. Sound travels readily underwater, so a motor can be present in an animal’s surroundings well before the hull enters a visitor’s photograph. The scale of a quiet bay extends beyond its visible edges."],
  "nuqui/2": ["Hot water near the shore", "nuqui/0", "A second source of fresh water",
    "In Nuquí the river mouth gives the town a working route inland. At Termales a much smaller flow emerges warm from the ground. The position of that spring fixes the location of a bathing place as firmly as a landing fixes the end of a street."],
  "nuqui/3": ["An inlet in the rainforest", "nuqui/1", "The bay beyond the park boundary",
    "A humpback approaching this coast can travel through several jurisdictions in a day. The protected inlet occupies one small part of that journey. Its significance lies partly in the contrast between sheltered water here and the exposed coast immediately outside."],
  "nuqui/4": ["A port farther north", "nuqui/0", "The shape of a landing",
    "On Nuquí’s broad beach the waterline shifts across a long stretch of sand. Inside a bay, the headlands change the direction from which a swell can arrive. That difference in exposure has consequences for everything from landing groceries to choosing a place for a warehouse."],

  "quito/0": ["Gold inside a stone facade", "quito/5", "Two Jesuit commissions",
    "Milton Barragán won the competition for La Dolorosa in 1966, almost exactly two centuries after work ended on La Compañía. The Jesuits had once commissioned a surface alive with carving. Now a fold in bare concrete could carry the eye towards the altar."],
  "quito/1": ["A raised church above a sloping plaza", "quito/7", "The labour of making flat ground",
    "Inside the Casa del Alabado, a courtyard gives one household a level outdoor room. The Franciscans made a platform large enough to hold a crowd on the same sloping terrain. The steps at the edge reveal the depth of the undertaking."],
  "quito/2": ["A skyline of Gothic towers", "quito/8", "What belongs on a skyline?",
    "A tower beside La Carolina turns height into a succession of private views. The basilica announces its position to people far below. The modern apartment block and the church spire have very different ideas about which way the city should be looking."],
  "quito/3": ["A painter’s house and a monument", "quito/0", "Who designed the darkness?",
    "In La Compañía a glint of reflected light can draw attention to a tiny passage of carving. In Guayasamín’s chapel a large expanse of shadow holds a painting apart from its surroundings. Both interiors ration daylight to control the order in which images appear."],
  "quito/4": ["Concrete above the entrance", "quito/6", "A building with a visible underside",
    "The sloping belly of the Teatro Politécnico gives away the rake of the seats inside. Beneath the offices of CIESPAL, the question is how the weight gets back to the central support. Two concrete buildings turn a pedestrian into a spectator of the structure overhead."],
  "quito/5": ["A sanctuary in reinforced concrete", "quito/4", "Barragán and the line of support",
    "At CIESPAL, Barragán and Wappenstein concentrated the support in a central core. At La Dolorosa the folded perimeter dominates the room. One design draws weight inwards. The other gives the congregation a clear space in the middle."],
  "quito/6": ["A theatre on campus", "quito/5", "Before the great folds of the seventies",
    "The theatre was designed in 1965. A year later came the competition for La Dolorosa. Both commissions posed a problem that encouraged experimentation in concrete. How could a large audience share one unobstructed view while the roof spanned the entire gathering?"],
  "quito/7": ["An old house for ancient objects", "quito/1", "A private collection near a public square",
    "A short distance from San Francisco, the house turns its attention inwards. The street gives little indication of the sequence of courts and galleries behind the door. That delay makes a small object in a quiet room feel like a discovery."],
  "quito/8": ["A vertical garden by the park", "quito/4", "The economics of a projecting floor",
    "At CIESPAL a large cantilever releases ground around the base of an institution. On a residential tower, repeated projections can give each apartment a piece of open air. The structural cost of reaching beyond a support buys quite different kinds of space."],
  "quito/9": ["Quito from Cruz Loma", "quito/1", "Why the old grid bends",
    "The platform of San Francisco can look effortless from the square. From high on Pichincha the effort becomes more apparent. The old centre fits onto a narrow shelf cut by ravines. A straight street across that terrain could require as much filling as building."],

  "otavalo/0": ["Walking the edge of a caldera", "otavalo/2", "The island that divides in two",
    "From certain points along the rim, the two islands overlap. At water level the channel opens into a passage wide enough for a boat. The difference between the two views is the simplest way to reconstruct the shape of the domes below the surface."],
  "otavalo/1": ["A square that fills with cloth", "otavalo/3", "How much space does a poncho need?",
    "In a Peguche workshop the width of the loom and the travel of the shuttle determine the working space. In the market a vendor can fold the finished cloth into a compact stack. A tiny stall can represent several rooms of production."],
  "otavalo/2": ["Two islands inside a crater", "otavalo/0", "The height hidden by the water",
    "A walker on the rim sees the islands against the surface of the lake. From a boat the dark mass of rock above the water seems much taller. Both views leave the greater part of the volcanic structure out of sight."],
  "otavalo/3": ["The sound of a loom", "otavalo/1", "The last person to handle the cloth",
    "A stallholder on Plaza de los Ponchos can explain the price of a piece in seconds. To establish how much reached the weaver, the important questions are who supplied the yarn, who owned the loom and who carried the stock between markets."],
  "otavalo/4": ["A town known for leather", "otavalo/3", "Two trades and two shop windows",
    "In Peguche the sound of the loom can announce a workplace from the street. In Cotacachi the leather goods hanging in a doorway advertise a finished product. The cutting table may be several doors away from the point of sale."],
  "otavalo/5": ["Water at the forest edge", "otavalo/6", "Water as a gathering place",
    "The lake at San Pablo offers many possible approaches to the shore. The waterfall concentrates movement along a narrow path towards a single point. That difference in shape matters when a large number of people come to the water for a shared ceremony."],
  "otavalo/6": ["A lake below Imbabura", "otavalo/0", "Two lakes with different edges",
    "A walk around Cuicocha follows a high volcanic rim. Around San Pablo the gentler land near the water has room for farms, roads and settlements. The important difference for a household is the width of usable ground between the shore and the first steep slope."],
  "otavalo/7": ["Before the textile stalls open", "otavalo/1", "The market that moved out of town",
    "A vendor of cloth can share a concrete canopy on Plaza de los Ponchos with several neighbours. Livestock need space for turning, loading and separation. The move to Quinchuquí makes sense once the market is drawn at the scale of its largest occupants."],

  "cotopaxi/0": ["A cone above the grassland", "cotopaxi/2", "A lake as a drawing instrument",
    "The water at Limpiopungo provides a horizontal line against which to judge the lower slopes of Cotopaxi. What appears flat from the road begins to tilt. The cone extends much further across the plain than its snowy outline suggests."],
  "cotopaxi/1": ["A shelter below the ice", "chimborazo/0", "Where the vehicle stops",
    "At the Carrel hut on Chimborazo the road reaches the door. At José Ribas the final approach is on foot. That difference in the last stretch changes the cost of replacing a broken pane, supplying a kitchen or removing a load of waste."],
  "cotopaxi/2": ["A lake behind a natural dam", "cotopaxi/0", "A shallow lake beneath deep ice",
    "The lagoon spreads water over a large surface. High on Cotopaxi, ice stores water vertically against a slope. A small change in lake level and a small change in the thickness of a glacier can each move a surprising volume of water."],
  "cotopaxi/3": ["Water on the volcanic plain", "cotopaxi/2", "Where a path meets wet ground",
    "Limpiopungo marks a place where water gathers in full view. Beside a spring, a thin line of different vegetation can announce the same process before any water is visible. A path through the high grass often records its detour around that line."],
  "cotopaxi/4": ["Reading the volcano indoors", "cotopaxi/5", "The part of the volcano beyond the model",
    "On the northern approach through El Pedregal, a shallow channel crosses the road and continues towards inhabited ground. A model that ends neatly at the foot of the cone can leave out the longest part of the journey made by a mudflow."],
  "cotopaxi/5": ["Pastures on the northern approach", "cotopaxi/0", "A cone assembled on the move",
    "From the open plain the summit supplies a single fixed bearing. On the road from El Pedregal the ridges in front of it keep shifting. What looked like a continuous flank separates into several overlapping pieces of higher ground."],

  "quilotoa/0": ["The first view over the lip", "quilotoa/1", "The missing third dimension",
    "The descent to the lake supplies a scale that the view from the village lacks. The path loses about two hundred and eighty metres. A person already near the water makes a better measuring rod for that drop than the apparently modest strip of sand below."],
  "quilotoa/1": ["A descent inside the volcano", "quilotoa/5", "Two distances measured from the same point",
    "A walker on the rim can spend much of a day going round the lake without reaching the water. A person descending can reach the shore relatively quickly and spend most of the outing regaining height. A plan alone makes the shorter route look misleadingly easy."],
  "quilotoa/2": ["The valley cut by the Toachi", "quilotoa/0", "A wall built by an eruption",
    "Quilotoa shows where a great volume of material left the mountain. In the Toachi canyon, layers of volcanic deposits show where material came to rest. The river did the work of cutting a vertical section through that history."],
  "quilotoa/3": ["A village between ridges", "quilotoa/4", "A village stretched along a road",
    "In Chugchilán the principal street collects daily journeys along a narrow strip. The terrace at Isinliví gives buildings more room to group together. Before comparing the plans of the two villages, it helps to compare the width of the ground available to build on."],
  "quilotoa/4": ["A stopping place above the canyon", "quilotoa/2", "Why the opposite slope feels so close",
    "Across the Toachi a roof can be close enough to distinguish its colour. Reaching it may mean descending to a crossing and climbing back almost to the height of your starting point. The canyon gives neighbours a clear view of one another and a lengthy journey between doors."],
  "quilotoa/5": ["A circuit along the skyline", "quilotoa/0", "The edge that earns a living",
    "The village viewpoint concentrates most of the visitors to Quilotoa into one small part of the rim. A few steps back from the edge are places to eat, sleep and arrange transport. A long circuit of exceptional views supports a remarkably short commercial street."],
  "quilotoa/6": ["A highland market town", "quilotoa/7", "A market day on sheepskin",
    "In a Tigua painting of a market, the artist can lift the ground towards the viewer to show the backs of several rows of stalls. At Zumbahua, a shopper sees only the next stall. The painted scene can explain the organisation of the crowd better than a photograph taken inside it."],
  "quilotoa/7": ["A mountain landscape in paint", "quilotoa/6", "The audience for a painted drum",
    "At a gathering such as the market in Zumbahua an image on a drum travels at the pace of its carrier. A painting on a rectangular frame can travel much further. The material stayed familiar while the relationship between painter and audience changed."],

  "cuenca/0": ["Domes above the square", "cuenca/5", "A congregation crosses the square",
    "Construction of the new cathedral began in 1885, more than three centuries after work started on the old one. The city acquired a much larger church while keeping its ceremonial centre in precisely the same place. The congregation could change buildings by crossing the park."],
  "cuenca/1": ["Houses with two ground levels", "cuenca/7", "How many floors does a house have?",
    "The Crespo Toral mansion answers differently depending on which side you approach. At the river, extra floors appear below the level of the street entrance. The apparent continuity of Calle Larga conceals a series of buildings negotiating the drop independently."],
  "cuenca/2": ["An imperial city beneath a museum", "ingapirca/0", "Reading the missing masonry",
    "At Ingapirca the dressed stone of the ellipse rises high enough to catch the light. At Pumapungo low remains ask more of the visitor. A turn in a foundation can be the only surviving evidence of the difference between an enclosed room and an open terrace."],
  "cuenca/3": ["A modern facade facing the plaza", "cuenca/6", "A second commission around the corner",
    "In 1955, a year after the town hall, Gilberto Gatto Sobral completed the Casa de la Cultura. The first commission gave municipal government a new face on the square. The second asked how a public institution could occupy two blocks while leaving a street between them."],
  "cuenca/4": ["How straw becomes a hat", "cuenca/8", "The workshop behind the price",
    "At Mercado Diez de Agosto a seller can adjust a price as the day goes on. A fine hat has already absorbed a long sequence of paid and unpaid hours before reaching a counter. The final shaping on a block can hide just how many people worked on it."],
  "cuenca/5": ["The earlier church across the square", "cuenca/0", "A church becomes a measuring stick",
    "Across the park the domes of the new cathedral dominate the skyline. The old cathedral gives a better sense of the scale of the town founded in 1557. Its roof belongs to the same horizontal world as the houses around the square."],
  "cuenca/6": ["A modern home for culture", "cuenca/3", "A public street through a public building",
    "At the town hall the edge between city and institution runs along the square. At the Casa de la Cultura a street passes between parts of the programme. Someone with no intention of entering a gallery still travels through the middle of the project."],
  "cuenca/7": ["A house above the Tomebamba", "cuenca/1", "When the back becomes the front",
    "Viewed from El Barranco, the lower levels of the mansion form a second public façade. As the riverbank became a place to walk, people gained a view of parts of the house that a formal visitor arriving in Calle Larga could easily miss."],
  "cuenca/8": ["The market behind the street front", "cuenca/3", "Two public buildings from 1954",
    "The market hall and the town hall belong to the same year. In one, a regular concrete frame allows traders to divide the floor into many small territories. In the other, the façade gives a single civic identity to a building full of separate offices."],
  "cuenca/9": ["A skyline seen from the south", "cuenca/0", "The domes as survey points",
    "From Turi, the domes of the new cathedral let the eye pick out Parque Calderón among hundreds of roofs. The square itself is surprisingly difficult to see. A tower can tell you where a gap in the city lies long before you can see into it."],

  "cajas/0": ["A lake beside the pass", "cajas/1", "How much difference can a hollow make?",
    "The Polylepis wood occupies a sheltered fold close to the open water of Toreadora. An altitude reading alone would put both places in much the same climate. The few metres of ground that interrupt the wind can make the difference between grass and trees."],
  "cajas/1": ["A wood of peeling bark", "cajas/2", "The wind above the canopy",
    "On the exposed pass at Tres Cruces, a gust can travel a considerable distance without obstruction. Inside the wood, each crooked trunk breaks up that movement. The trees benefit from the shelter of the land and add a second layer of shelter themselves."],
  "cajas/2": ["At the continental divide", "cajas/6", "A summit and a stopping place",
    "The foundations at Paredones record a different kind of achievement from reaching a high pass. People organised food, storage and shelter at intervals that made repeated journeys possible. A road across the Andes needed buildings as much as paving."],
  "cajas/3": ["A ridge above the lakes", "cajas/0", "What the climb adds to a map",
    "From the shore at Toreadora, a low shoulder of rock can hide an entire neighbouring lake. Gaining height reveals how little ground separates some of the basins. The apparent solitude of a lake often depends on standing very close to it."],
  "cajas/4": ["An older crossing of the park", "cajas/6", "The labour of keeping a road open",
    "The older crossing at Paredones and the road associated with García Moreno had a problem in common. A paved track can survive for generations on dry ground. Where a stream cuts across it, somebody has to return after the rain."],
  "cajas/5": ["The shore of Luspa", "cajas/0", "The lake beside the road",
    "At Toreadora, the road and visitor centre establish a familiar scale. Luspa has fewer such references. A shore on the far side can appear close until a fold in the land reveals another arm of the lake between you and it."],
  "cajas/6": ["Where mountain roads meet", "cajas/4", "Who controls a crossing?",
    "The nineteenth century road carries a president’s name. At Paredones much older foundations tell us what control over a route involved in practice. A place to count loads, rest people and store supplies gave authority a physical presence high in the mountains."],

  "ingapirca/0": ["An oval of fitted stone", "ingapirca/1", "The stone beneath the ellipse",
    "Pilaloma preserves a Cañari burial court within the same complex as the Inca masonry. Beginning the history of the site with the finest joints in the wall would put the later builders first. The order in which the eye notices things reverses the chronology."],
  "ingapirca/1": ["A burial beneath the compound", "ingapirca/0", "An upright stone and a continuous wall",
    "The Temple of the Sun draws attention along the curve of its carefully fitted blocks. At Pilaloma an upright stone concentrates attention on a single point. Both arrangements give the body a direction before we know much about the ceremonies performed there."],
  "ingapirca/2": ["Where food and people stayed", "ingapirca/4", "Evidence smaller than a doorway",
    "A grain, a fragment of a pot or a worn tool can supply the clue that a row of identical rooms lacks. In the site museum the most useful detail on a label may be the number of the room in which the object was found."],
  "ingapirca/3": ["A profile in the hillside", "ingapirca/0", "Two kinds of precision",
    "From the right angle, a natural profile resolves into a face. At the temple the evidence for human intervention survives from every angle. A mason had to shape two adjoining faces of stone to make a joint that continues round a curve."],
  "ingapirca/4": ["Four rooms beside the ruins", "ingapirca/1", "A plan small enough to carry",
    "At Pilaloma the relationship between the court, the upright stone and the burials matters more than any one object. A small plan beside a display case can restore a little of the distance and direction lost when finds leave the ground."],

  "banos/0": ["A river forced through rock", "banos/1", "The last few metres of a journey",
    "The waterfall road follows the valley over a considerable distance. Near the Pailón the path spends much of its length gaining a few metres of view. A bend around a rock can change the experience of the falls more than a kilometre of road upstream."],
  "banos/1": ["Following the Pastaza downhill", "banos/0", "What the bridge leaves behind",
    "The paths at the Pailón bring the walker close enough to feel the spray. The highway engineer has the opposite task. Each side valley needs a crossing that gets people past falling water with as little interruption to their journey as possible."],
  "banos/2": ["A place of pilgrimage by the springs", "banos/3", "Two witnesses to Tungurahua",
    "From the treehouse on the Runtún ridge an observer could report a change on the volcano as it happened. The paintings in the basilica preserve a different kind of testimony. They tell us how survivors chose to remember a moment of danger afterwards."],
  "banos/3": ["A swing facing a volcano", "banos/2", "How a lookout became a portrait studio",
    "The basilica’s painters put small human figures against the forces of the landscape. A photograph of the swing uses much the same device. The person in the foreground gives the eye a familiar measure for the apparently boundless space behind."],
  "banos/4": ["Baths beneath a waterfall", "banos/2", "Two reasons to make a journey",
    "The basilica and the baths give the Virgin’s name two addresses in Baños. A pilgrim and a bather might arrive on the same road, need a room for the night and buy a meal in the same street. Their journeys helped sustain a common town."],

  "mindo/0": ["The forest before sunrise", "mindo/1", "The birds missing from a feeder count",
    "In a hummingbird garden the observer stays still and the birds travel towards a known supply of food. A dawn walk samples a different population. An insect hunter working high in the canopy might never enter the visitor’s field of view beside a feeder."],
  "mindo/1": ["A garden seen at wing speed", "mindo/4", "An experiment in waiting",
    "The butterfly garden uses leaves and light to draw its inhabitants close. A hummingbird feeder concentrates visits at a single point. Each arrangement makes certain behaviours easy to watch and changes the odds of seeing an animal choose a route for itself."],
  "mindo/2": ["A cable over the forest", "mindo/0", "A second floor in the forest",
    "On a dawn walk a guide can identify a bird above the path by its call. In the cable basket the visitor briefly travels at the height of the branches. A patch of apparently solid green resolves into gaps wide enough for a bird to fly through."],
  "mindo/3": ["The stages between bean and bar", "mindo/4", "Who does the work before harvest?",
    "The butterfly garden celebrates insects large enough to hold a visitor’s attention. Cacao depends on pollinators small enough to escape it. A chocolate workshop begins with a bean, but the history of that bean starts much earlier in a tiny flower."],
  "mindo/4": ["From chrysalis to butterfly", "mindo/1", "A garden for more than one age",
    "A feeder offers a visiting hummingbird a meal. A garden that sustains a butterfly through its whole life must also feed a caterpillar. A leaf full of holes can be evidence that the planting is doing exactly what the gardener intended."],

  "chimborazo/0": ["A road into thin air", "chimborazo/1", "The cost of the final climb",
    "The vertical interval between the Carrel and Whymper huts is modest beside the height of the mountain. For the people supplying the upper refuge, every item that travels beyond the end of the road has to justify another journey on foot."],
  "chimborazo/1": ["A second shelter higher up", "chimborazo/4", "The mountain’s descending trade",
    "From the lower villages, the history of carrying ice down to market gives the slope a different meaning. A climber reaches a high point and turns back lighter after a meal. An ice cutter began the descent with the heaviest load of the day."],
  "chimborazo/2": ["Grazing on the high plain", "chimborazo/4", "A boundary without a fence",
    "The herders of Palacio Real and La Moya read this open ground in terms of water, forage and the movement of domestic animals. A vicuña can cross several of those invisible divisions in minutes. Protection depends on agreements that a landscape photograph cannot show."],
  "chimborazo/3": ["The shape of the summit", "chimborazo/0", "Where a number becomes a distance",
    "Even at the end of the road by the Carrel hut, more than a kilometre of vertical height remains above you. The broad dome seen from the plain compresses that interval. A small building on the flank gives some of the missing scale back."],
  "chimborazo/4": ["Two communities below the mountain", "chimborazo/2", "Why a pasture needs a history",
    "On the open reserve, a visiting photographer can frame a vicuña against apparently empty land. In the villages a patch of grass has a history of use, recovery and access. Knowing who can graze animals there adds a human timescale to the view."],

  "galapagos/0": ["White sand against black lava", "galapagos/3", "A forest hidden above a beach",
    "A short journey into the Santa Cruz highlands takes you from dry coastal scrub to much greener country. Both landscapes receive the same equatorial sun. The crucial difference is the height at which the island begins to intercept moisture carried in the air."],
  "galapagos/1": ["A split rock offshore", "galapagos/0", "A cliff and a beach record different journeys",
    "The split in Kicker Rock marks the removal of material from a volcanic mass. On Tortuga Bay, waves gather loose grains into a beach. The two islands offer opposite views of a coast constantly losing material in one place and accumulating it in another."],
  "galapagos/2": ["Conservation behind the scenes", "galapagos/3", "The point of an empty pen",
    "On a breeding programme’s records, a tortoise has an identity and an age. In the highlands it also has a route between feeding areas. The success of work begun at the station depends on what that animal can reach after it leaves human care."],
  "galapagos/3": ["From the dry coast to green pasture", "galapagos/2", "A reserve drawn by a tortoise",
    "The station can enclose a young tortoise in a small protected space. An adult moving between elevations on Santa Cruz may cross the boundary between a farm and the national park. A gap beneath a fence can matter as much as the total area protected."],

  "salmona-tour": [{ 1: "Towers", 4: "Archive" }, "bogota/3", "The building that has to keep you out",
    "The General Archive sets Salmona his hardest question about public access. A reader may have every right to see a document and no right to enter the room that stores it. The sequence of courts and thresholds gives each of those rights a place."],
  "candelaria-walk": [{ 3: "Botero", 5: "River" }, "bogota/9", "How to retrace a vanished river",
    "The curve at Jiménez offers a way to reconstruct the walk from memory. Put the Gold Museum on one side of the old river and Plaza de Bolívar on the other. Between them, the apparently continuous Carrera Séptima once needed a bridge."],
  "monserrate": [{ 3: "Panorama", 4: "Sanctuary", 7: "City grid" }],
  "salt-cathedral": [{ 2: "Stations", 5: "Mirror", 8: "Salt crystals" }],
  "cocora-loop": [{ 2: "Bridges", 6: "Palms" }, "cocora/0", "What the pasture leaves out",
    "The last view of the palms gives the walk an unexpected chronology. The oldest trees dominate the pasture. The least conspicuous stage in the life of a wax palm, a low rosette of leaves that can last decades, belongs to the shelter of the forest you walked through earlier."],
  "coffee-farm": [{ 2: "Nursery", 4: "Milling", 6: "Tasting" }],
  "hot-springs": [{ 3: "Forest", 4: "River", 7: "Birdsong" }],
  "riosucio-carnival": [{ 2: "Calabashes", 4: "Devil" }, "riosucio/3", "The audience that knows the ending",
    "A visitor can follow the procession to La Candelaria. A resident may have followed the quarrel behind a verse since the carnival decrees began in July. What sounds like a spontaneous joke can be the last line of a public argument six months long."],
  "comuna-13": [{ 2: "History", 3: "Escalators", 7: "Residents" }],
  "metrocable": [{ 2: "Line K", 5: "Forest", 7: "City edge" }],
  "penol": [{ 2: "Climb", 5: "Panorama", 7: "Staircase" }],
  "camino-real": [{ 3: "Paving", 5: "Guane" }, "barichara/3", "The road as a stone workshop",
    "An apprentice at Barichara’s Escuela Taller can check the fit of a stone against the piece beside it. On the Camino Real a harder test comes after a season of rain. A beautifully fitted surface still fails if it gives running water nowhere to leave the road."],
  "earth-workshops": [{ 2: "Walls", 4: "Paper", 7: "Tools" }],
  "chicamocha-hike": [{ 3: "Paving", 4: "Crossing" }, "chicamocha/6", "The bottleneck that paid for a bridge",
    "On the descent there are many possible lines across the hillside. At Jordán the traffic of an entire district once converged on a deck only a few metres wide. The bridge made a reliable crossing possible and gave the toll collector an exceptionally good position."],
  "chicamocha-park": [{ 2: "Cable", 6: "Museum" }, "chicamocha/4", "The line missing from the cable map",
    "The old path from Los Santos measures the canyon in bends. The cable measures it in spans. The ground the cabin passes over in the shortest time can be exactly where a mule driver had to spend the longest finding a manageable gradient."],
  "cartagena-walk": [{ 2: "Customs", 5: "Getsemaní" }, "cartagena/9", "A market morning before 1978",
    "In Getsemaní the old market once had large gates on all four sides. Someone on an errand could cut through it between streets. When the traders moved to Bazurto, neighbours lost a covered pedestrian route as well as a place to buy food."],
  "san-felipe-visit": [{ 4: "Artillery", 5: "Tunnels", 7: "Cisterns" }],
  "palenque": [{ 3: "Streets", 4: "Medicine" }, "cartagena/2", "The road in the other direction",
    "The clock gate at Cartagena marks a point where colonial officials could concentrate traffic and observe arrivals. The history of Palenque asks us to consider the people for whom a successful journey meant finding a route that escaped exactly that kind of observation."],
  "wall-sunset": [{ 2: "Bastion", 5: "Vaults" }, "cartagena/1", "The hour after the guns fall silent",
    "Las Bóvedas turns the thickness of the defences into a sequence of usable rooms. On the parapet the same mass gives people a place to walk above the traffic. The military engineers paid for an extraordinary amount of public floor space on two levels."],
  "rosario-snorkel": [{ 2: "Reef", 4: "Mangroves" }, "rosario/5", "Where a reef enters village life",
    "On the paths through Orika, the narrow gap between two plots can be the beginning of a route to a fishing ground. The community calls its wider territory a maritorio. The word keeps the channels and the reef inside the map of everyday life."],
  "lost-city": [{ 3: "Stairs", 4: "Terraces" }, "ciudad-perdida/6", "The labour behind a level floor",
    "A photograph of the high terrace gives almost no indication of the slope underneath it. Across four days on foot you have experienced the cost of gaining and losing height. That makes you unusually well equipped to appreciate the value of a few metres of level ground."],
  "tayrona-walk": [{ 2: "Stones", 4: "La Piscina", 7: "Surf" }],
  "taganga-walk": [{ 1: "Village", 4: "Playa Grande", 6: "Fishing" }],
  "battle-of-flowers": [{ 4: "Parade", 5: "Troupes" }, "barranquilla/6", "What would you keep from a parade?",
    "The Museo del Carnaval can preserve a headdress in exquisite detail. Preserving the effect of its arrival is harder. That would require the distance from the previous float, the sound coming up the avenue and a crowd that knows exactly when to answer."],
  "gran-parada": [{ 3: "Cumbia", 4: "Congo", 7: "Masks" }],
  "casa-terracota": [{ 2: "Interior", 5: "Terraces", 6: "Clay walls" }],
  "guatavita-lake": [{ 4: "Rim", 6: "Town", 7: "Mist" }],
  "pink-dolphins": [{ 3: "Dolphins", 4: "Forest", 6: "Echolocation" }],
  "amazon-night": [{ 3: "Frogs", 4: "Spiders" }, "leticia/5", "A change of shift in Leticia",
    "At dusk the parakeets of Parque Santander make a conspicuous journey towards a communal roost. In the forest, the change of shift is often easier to hear than to see. A guide can follow a sequence of calls through several heights of vegetation before a torch reveals a single animal."],
  "providencia-reef": [{ 3: "Lagoon", 4: "Outer reef" }, "san-andres/3", "The view that joins the dives",
    "From the Peak on Providencia, several apparently separate patches of shallow water resolve into a long coastal system. A diver remembers the details of a few metres of reef. The high view supplies the distances between those encounters and the channels that connect them."],
  "quito-walk": [{ 2: "Market", 4: "Façades", 7: "Doorways" }],
  "basilica-towers": [{ 2: "Nave", 5: "Spire", 7: "Vaults" }],
  "brutalist-quito": [{ 2: "CIESPAL", 3: "Theatre", 6: "Formwork" }],
  "teleferiqo": [{ 3: "Viewpoint", 4: "Páramo" }, "quito/4", "A tower seen from the cable",
    "CIESPAL seems to balance a block of offices on a single stem. A cable pylon also gathers forces from far beyond the width of its base. In both structures the small patch of ground occupied by the support disguises the reach of the engineering above it."],
  "otavalo-market": [{ 1: "Livestock", 3: "Textiles", 6: "Clothing" }],
  "cuicocha-rim": [{ 3: "Ridge", 6: "Islands", 7: "Wildlife" }],
  "cotopaxi-refuge": [{ 2: "Lake", 5: "Refuge" }, "cotopaxi/4", "Following the water past the park gate",
    "At the visitor centre the diagram worth remembering is the one that connects the ice cap to the valleys. In 1877 the eruption sent mudflows down three principal drainage systems. A bridge lost far from the summit belonged to the history of the same ice visible above the refuge."],
  "quilotoa-loop": [{ 3: "Chugchilán", 5: "Crater" }, "quilotoa/7", "The painter’s route through the hills",
    "A Tigua painter can lift the ground behind a house to show the fields, the next ridge and the celebration in the village beyond. After several days on foot, you know exactly how much climbing can disappear into a narrow band of colour."],
  "quilotoa-day": [{ 3: "Canyon", 5: "Shore" }, "quilotoa/3", "The villages behind the view",
    "At Isinliví the fields and houses occupy a patch of gentler ground between steep valleys. From the crater edge such patches look almost continuous. A day spent reaching the rim by road can disguise how thoroughly the tributaries of the Toachi divide the farms below."],
  "hat-workshop": [{ 2: "Weaving", 4: "Blocking" }, "cuenca/7", "Where the export earnings went",
    "The Crespo Toral house above the Tomebamba gives a sense of the wealth circulating in Cuenca during the export boom. A fine hat could pass through several households before it reached a merchant. A grand urban façade tells us more about who controlled the sale than who did the weaving."],
  "cajas-route-1": [{ 3: "Polylepis", 5: "Lakes" }, "cajas/6", "A walk with a different destination",
    "At Paredones the foundations beside the old route recall travellers who crossed this country to reach the coast. Where a modern walking circuit seeks variety, a carrier with a load needed a predictable surface, a place to rest and the shortest manageable route out of the wind."],
  "ingapirca-trip": [{ 3: "Pilaloma", 5: "Temple", 7: "Stonework" }],
  "fragmentos": [{ 2: "Steel", 4: "Courtyard" }, "bogota/6", "A monument below the feet",
    "On Plaza de Bolívar a pedestal raises a single figure above the crowd. At Fragmentos the metal of surrendered weapons lies under the visitor’s own weight. Doris Salcedo made the act of crossing a floor part of the work of remembering the conflict."],
  "mambo": [{ 1: "Brick", 4: "Light" }, "bogota/0", "The museum and the apartments",
    "At Torres del Parque, Salmona gave people outside the building a route through its grounds. At the museum the moving spectator is inside. Each turn can bring an unfamiliar work into view. The architecture depends on what happens between one destination and the next."],
  "casa-de-la-memoria": [{ 3: "Exhibition", 4: "Testimony" }, "medellin/3", "Who has the right to tell a story?",
    "In Comuna Thirteen, residents can challenge a guide’s account of their neighbourhood in the very street under discussion. A recorded testimony in the museum travels without its speaker. The circumstances in which someone agreed to speak deserve a place alongside the words themselves."],
  "mamm": [{ 2: "Foundry", 5: "Stairs" }, "medellin/5", "Two museums with working pasts",
    "The Museum of Antioquia occupies a former city hall. Here at the Museum of Modern Art, a foundry supplied the first galleries. A room once sized for machinery gives a curator different possibilities from one designed for the daily business of municipal government."],
  "museo-nacional": [{ 4: "Ceramics", 5: "Gold" }, "quito/7", "An object in two possible rooms",
    "At the Casa del Alabado, a sequence of domestic rooms creates intimate encounters with precolonial objects. A national museum asks a single object to take its place in a much longer chronology. The neighbours chosen for it in a display case can change the story it tells."],
};
