// Shared by the website and booklet. Introduce the whole place here.
// Keep visits, construction details and directions in the individual sight guides.
// Each passage is [chapter, paragraph, optional caption], indexed from zero.
// Use false for a passage whose recording illustrates a different detail.
const PLACE_ESSAYS = {
  "bogota": {
    lead: "Colombia’s capital stretches along the foot of the Eastern Cordillera, with a succession of neighbourhood centres spreading west across the plain.",
    intro: [
      "Two people walking the same number of blocks in Bogotá can have very different journeys. A carrera follows the foot of the Eastern Cordillera for kilometres. Turn into a calle in the old centre and the pavement soon turns to steps. The slope gives the capital a remarkably consistent sense of direction, even where the mountains disappear behind the buildings.",
      "La Candelaria is the seat of government and a university district. On weekdays the streets fill between lectures and at lunchtime. Further north, Chapinero has its own concentration of offices, shops and restaurants. A journey between the two passes through several versions of the capital."
    ],
    passages: [
      [2,0],
      [2,4,"Teusaquillo. Brick gables and windows on the flank of a house mark a break with the enclosed courtyard block."],
      [5,0,"Ciudad Bolívar’s cable links the hillside to the transport network below."],
      [4,0,"The stepped silhouette of Torres del Parque breaks a large housing commission into three distinct volumes."]
    ],
    sections: [
      ["The high plain","The Muisca farmed and traded across the Bogotá savanna long before the Spanish foundation of 1538. Streams descending from the mountains supplied the early town. Avenida Jiménez follows the course of one of them, the Río San Francisco. Out on the plain, the problem was often an excess of water. From the air, a chain of wetlands still marks the western side of the metropolis."],
      ["From courtyard to front garden","In the old centre, adjoining houses present a continuous wall to the street. Much of the daylight comes from within the block. In early twentieth-century Teusaquillo the relationship is reversed. Houses stand back behind small gardens, and windows in the side walls give a glimpse of how much land a single household once occupied."],
      ["Six towns join the capital","In 1954 Bogotá incorporated Usaquén, Suba, Engativá, Fontibón, Bosa and Usme. The decision brought extensive farmland and six established towns inside the district. Their old squares explain a peculiarity of Bogotá today. After kilometres of apartment buildings and busy roads, a street can end in what feels like the centre of a small town."],
      ["A changing skyline","Brick is common to very different ways of building here. In some districts a family adds a storey as money allows, leaving reinforcing bars projecting above the roof. Elsewhere a developer assembles several house plots for a single apartment block. At Torres del Parque, a public stair still takes pedestrians uphill through the heart of a housing development."]
    ],
    sources: [
      ["Bogotá · From the Muisca settlements to the modern capital","https://bogota.gov.co/mi-ciudad/cultura-recreacion-y-deporte/historia-de-bogota-recorrido-por-la-historia-de-la-ciudad-de-bogota"],
      ["IDPC · Urban heritage of Teusaquillo","https://idpc.gov.co/pemp/plan-especial-de-manejo-y-proteccion-de-teusaquillo"],
      ["Bogotá · The growth of Usaquén","https://bogota.gov.co/mi-ciudad/usaquen/historia-del-poblamiento-de-usaquen"]
    ]
  },
  "zipaquira": {
    lead: "A market town on the northern Bogotá savanna, Zipaquirá owes its fortunes to a hill of salt.",
    intro: [
      "A loaded cart leaving the salt workings had gravity on its side. Below the hill lay a market town, then the open roads of the Bogotá savanna. The climb back through Zipaquirá brings the economics of that short journey into focus. Commercial streets give way to a hillside from which generations of workers removed the means of paying for them.",
      "Two cathedrals can cause some confusion. The diocesan cathedral stands on the main square, among shops and civic buildings. The underground sanctuary belongs to a much longer story of work on the hillside."
    ],
    passages: [
      [0,0,"The present entrance to the salt workings sits above a town built on the trade in brine."],
      [0,1],
      [4,0,"Salt brought a market and civic institutions to the square below the mine."]
    ],
    sections: [
      ["Salt before the mine","For Muisca producers the raw material was brine. They boiled off the water in pottery vessels and traded the resulting solid cakes across the highlands. Making salt on this scale also required a supply of clay, a community of potters and enough fuel to keep the fires going."],
      ["What the potters left","At El Muelle, archaeologists identified vessels made with fragments of crushed pottery mixed into fresh clay. Their abundance is one of the best indications of the scale of production. Other shapes, made with a different mixture, appear better suited to storage. Almost everything else in this chain of work could be carried away or dissolved."],
      ["A town on the trade routes","The salt trade brought carriers, merchants and public officials to Zipaquirá. The size of the central square makes sense in a town that served a large rural hinterland. Behind the formal stone fronts, tiled roofs cover deep plots with space for yards, stores and lodgings."]
    ],
    sources: [
      ["Carlos Niño Murcia · Zipaquirá and its salt works","https://carlosninomurcia.com/wp-content/uploads/2019/04/tal_inv_zipaquira.pdf#page=96"],
      ["Boletín Museo del Oro · Clays and the heat of salt production","https://publicaciones.banrepcultural.org/index.php/bmo/article/download/7069/7315#page=9"],
      ["Biblioteca Digital de Bogotá · Photograph of a brine furnace","https://www.bibliotecadigitaldebogota.gov.co/resources/2088841/"]
    ]
  },
  "santa-rosa": {
    lead: "Santa Rosa de Cabal is a trading town halfway between the coffee farms of Risaralda and the high forests of the Central Cordillera.",
    intro: [
      "On the road between Pereira and Manizales, Santa Rosa de Cabal looks like a convenient break in the journey. Its own geography runs across that road. One end of the town gathers produce from the farms. At the other, narrow valleys lead up into the wet folds of the cordillera and the hot springs.",
      "In town, the busiest hours come early. Farm vehicles arrive with produce and leave with passengers, provisions and tools. By the time visitors set out for the baths, much of the morning’s business is done."
    ],
    passages: [
      [2,0,"Santa Rosa grew along the route between Manizales and Pereira."],
      [3,0],
      [5,0,"The thermal springs draw visitors up the valleys above Santa Rosa."]
    ],
    sections: [
      ["A farming frontier","Settlers from Antioquia established Santa Rosa in 1844. They cleared land for pasture and crops on the western flank of the range. As coffee became a cash crop, the farms needed a town where a grower could sell a harvest and buy the food the family no longer grew."],
      ["Trade under cover","The arrival of the railway in 1925 put Santa Rosa on a larger circuit. A decade later a purpose-built market hall occupied a former football ground. Both buildings needed a generous roof and a clear floor, one for goods in transit and the other for rows of small traders."],
      ["Up the valleys","At higher elevations the breaks in the tree cover grow smaller. Guesthouses, bathing pools and paths occupy shelves of ground between steep banks and running water. A change of level that needs only a few steps on one side of a building may call for a substantial retaining wall on the other."]
    ],
    sources: [
      ["Santa Rosa de Cabal · Plaza de Mercado","https://santarosadecabalrisaralda.micolombiadigital.gov.co/sites/santarosadecabalrisaralda/content/files/001204/60190_manual-de-operaciones-turisticas--municipio-de-santa-rosa-de-cabal2025.pdf#page=36"],
      ["Santa Rosa de Cabal · Railway station","https://santarosadecabalrisaralda.micolombiadigital.gov.co/sites/santarosadecabalrisaralda/content/files/001204/60190_manual-de-operaciones-turisticas--municipio-de-santa-rosa-de-cabal2025.pdf#page=44"],
      ["Gonzalo Duque Escobar · The gauge of the Caldas railway","https://filedn.com/ld7H5po5QNfB2tIYyyCQhm7/Gonzalo-public/PDF/Del%20antiguo%20Ferrocarril%20de%20Caldas%20al%20Tren%20de%20Cercan%C3%ADas%20para%20el%20Eje%20Cafetero.pdf#page=4"]
    ]
  },
  "filandia": {
    lead: "Filandia stands high on a divide in Quindío. The centre is only a few streets wide, with open views over coffee country on either side.",
    intro: [
      "The upper floor of a house in Filandia can have two horizons. At the front, the next balcony is close enough for a conversation across the street. At the back, the land falls away so quickly that the eye travels across a succession of coffee farms. The town fits a remarkably regular plan onto a very narrow ridge.",
      "The town still serves the surrounding farms. On a working morning, bundles and sacks come through the same narrow doors that open later for coffee and lunch."
    ],
    passages: [
      [1,0,"The church marks the square where the old routes meet."],
      [2,1],
      [0,0]
    ],
    sections: [
      ["The mule road","In 1878 settlers from Antioquia laid out the town on a route used by mule trains. A stopping place had to accommodate travellers, their animals and the goods they carried. A long plot with a street entrance and a yard behind it suited an inn as well as a family house."],
      ["Timber and earth","Much of the older fabric is bahareque. A frame of timber and guadua bamboo carries the tiled roof, while a lattice holds the earthen infill. Wide eaves keep rain off the walls. The same lengths of timber recur at intervals along the street, giving even a row of independently built houses a common rhythm."],
      ["A house of two climates","Local accounts give an old wayside inn this name. Guests remembered a cold entrance on the street and a warm rear gallery facing the Cauca valley. The afternoon sun made the back of the house the place to sit, some distance from the formal rooms overlooking the road."]
    ],
    sources: [
      ["UNESCO · Coffee Cultural Landscape of Colombia","https://whc.unesco.org/en/list/1121"],
      ["Quindío heritage collection · Filandia, its old names and wayside inns","https://quindio.gov.co/home/docs/items/item_189/2019/Inicio_cultura/LISTADO_DOCUMENTOS_CENTRO_DE_DOCUMENTACION_DEL_PATRIMONIO_CULTURAL/Referencias_visuales_del_paisaje_cultural_desde_El_Mirador_Colina_Iluminada_de_Filandia.pdf#page=19"]
    ]
  },
  "salento": {
    lead: "Salento looks down on the Quindío River from a shoulder of the mountains west of the main Andean pass.",
    intro: [
      "An old mountain crossing explains why a town given over to walkers sits where the main road no longer goes. Below Salento lies Boquía, beside the river. Above it the path to the pass continues east. The branch into the Cocora Valley now carries much of the traffic that once went over the cordillera.",
      "Most visitors arrive in the square, where jeeps wait for passengers. A block or two off the shopping street the noise subsides and the gaps between houses open onto steep gardens."
    ],
    passages: [
      [1,0,"The river valley offered a way into the mountains and a difficult site for a town."],
      [2,1,"Plaza de Bolívar occupies the higher ground chosen for the new settlement."],
      [3,0]
    ],
    sections: [
      ["Crossing the cordillera","In 1830 Simón Bolívar called for improvements to the Quindío crossing on the long journey between Popayán and Bogotá. Keeping the track open meant maintaining bridges, clearing slips and supplying men and animals far from a large settlement. The first community here grew up around that work."],
      ["A move uphill","The earliest settlement occupied lower ground at Boquía, close to the water but exposed to flooding. After a flood around 1854, families moved up to the present site. The town took the name Villa de Nueva Salento in 1865. Its compact grid fits on the little shelf of land available before the streets begin to climb again."],
      ["When traffic moved on","Rail and road engineers chose gentler gradients lower down the valley. Through traffic increasingly bypassed Salento, leaving much of the old commercial centre intact. Tourism has brought trade back into the deep, narrow houses. A single shopfront can now lead to a sequence of dining rooms and a terrace at the back."]
    ],
    sources: [
      ["Salento municipality · Illustrated history of Boquía","https://salentoquindio.micolombiadigital.gov.co/sites/salentoquindio/content/files/000388/19353_historia-ilustrada-libro-final--cc.pdf#page=35"],
      ["Turismo Quindío · The Camino Nacional and railway","https://turismoquindio.com/municipios/salento/"],
      ["Municipality of Salento · Boquía and Barcinales","https://observatorio.quindio.gov.co/images/Herramientas_Planificacion_Territorial/Planes_Desarrollo/SALENTO_2020_2023.pdf#page=45"]
    ]
  },
  "cocora": {
    lead: "The upper Quindío valley runs from the farms above Salento into the cloud forest below Los Nevados.",
    intro: [
      "A wax palm offers a surprisingly good measure of distance. The trees nearest the road rise clean out of the grass. Across the valley, a line of apparently much shorter palms marks another fold of the hillside. Beyond the pasture the trunks vanish into forest, leaving just the crowns above the canopy.",
      "Cocora is also cattle country. Fences, farm tracks and isolated stands of trees record decades of decisions about where to graze animals and where to leave the forest standing."
    ],
    passages: [
      [2,0,"The tall palms survive above pasture cleared of the surrounding forest."],
      [3,0],
      [1,0,"The woodland near Acaime gives a sense of the cover young palms need."]
    ],
    sections: [
      ["A forest tree in a field","The Quindío wax palm grows naturally among other trees. When farmers cleared the slopes, some mature palms survived the felling. Others were still low rosettes at the time and put up their trunks later. Two neighbouring palms of similar height can therefore have lived through quite different clearances."],
      ["The next generation","An adult can stand in full sun for decades. A seedling has far better prospects in the damp shade of a woodland edge, beyond the reach of grazing cattle. A narrow strip of scrub beside a stream may hold more young palms than a whole hillside of pasture."],
      ["Seven views over time","Researchers photographed the upper valley from seven positions in 1988 and returned in 2012. Within the 26.4 hectares visible in both sets of photographs the count fell from 585 palms to 469. Most of the losses came among the tallest trees. The figures apply to that small area, where the outline of the valley had scarcely changed."]
    ],
    sources: [
      ["Colombia Forestal · Repeat photography of the upper Cocora Valley","https://revistas.udistrital.edu.co/index.php/colfor/article/view/3959/"],
      ["PLOS ONE · How wax palms survived forest clearance in the Andes","https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0074139"]
    ]
  },
  "manizales": {
    lead: "Manizales occupies a succession of narrow ridges on the western side of the Central Cordillera, high above the coffee farms of Caldas.",
    intro: [
      "The most useful plan of Manizales would show the ridges first and the roads second. At the crest, a broad avenue has room for shops on both sides. One street away the ground can drop an entire storey across the depth of a house. From below, the back of a modest building takes on the proportions of a tenement.",
      "Founded in 1849, the city grew wealthy trading coffee. Banks, warehouses and public offices competed for space on the crest, while houses extended down the flanks on tall timber supports."
    ],
    passages: [
      [0,0,"At Chipre the side of the ridge drops away beside the street."],
      [4,0,"The cathedral gave the rebuilt city a landmark visible from the surrounding ridges."],
      [3,0,"The timber tower at Herveo once carried a cable across the coffee country."]
    ],
    sections: [
      ["Building on a slope","A light frame of wood and bamboo could be assembled in stages on uneven ground. Builders carried the street floor straight out over the slope and fitted additional rooms underneath. From the next ridge, the backs of these houses form a much taller city than the one seen from the pavement."],
      ["After the fires","Fires in the 1920s destroyed large parts of the commercial centre. Some owners rebuilt in reinforced concrete. Others gave a light structure a more imposing face with pressed metal cladding. A deep cornice or a row of pilasters could be folded from thin sheet and fastened to a frame."],
      ["The cost of freight","The aerial freight line to Mariquita crossed some 72 kilometres of mountain country. Coffee went out and heavy materials, including cement, could come back. For a city facing the expense of reconstruction, what could be carried over the mountains mattered as much as what could be made locally."]
    ],
    sources: [
      ["Academia Caldense de Historia · Impronta, no. 19","https://filedn.com/ld7H5po5QNfB2tIYyyCQhm7/Gonzalo-public/Repositorio%20Revista%20Impronta%20ACH/Academia%20Caldense%20de%20Historia-%20Revista%20Impronta%2019%20de%202021.pdf#page=188"],
      ["Universidad Nacional de Colombia · The El Cable industrial complex","https://agenciadenoticias.unal.edu.co/detalle/el-cable-tradicion-y-tecnica-hechas-patrimonio-1"]
    ]
  },
  "riosucio": {
    lead: "Riosucio is a mountain town in western Caldas with two parish centres and a long tradition of public satire.",
    intro: [
      "Riosucio offers the unusual pleasure of arriving in the centre twice. A church, a square and a ring of shops make an entirely convincing small town. A short walk brings you to another. The ground between San Sebastián and La Candelaria has been the most consequential piece of real estate in the town.",
      "Most days the two centres share the ordinary business of the town. Every other January, during Carnival, they become stages for a running commentary on local affairs."
    ],
    passages: [
      [1,0,"Cerro Ingrumá rises above both of the town’s historic centres."],
      [3,0,"The calabash procession takes carnival into the streets between the plazas."],
      [4,1,"The Devil acquires a new likeness for each edition of the carnival."]
    ],
    sections: [
      ["An agreement over land","The mining settlement of Quiebralomo and the Indigenous community of La Montaña disputed land for years. In 1819 two parish priests brokered an agreement that brought the communities together. Each retained its own parish and gathering place, an arrangement that still determines the shape of the centre."],
      ["A festival in print and in public","Epiphany festivities began in 1827. The writing starts well before the processions. Proclamations and satirical verses circulate among people who know the subjects of the jokes, and a speech from a balcony can turn a whole side of the square into an audience."],
      ["Politics indoors","The Teatro Cuesta, built in 1933 and 1934, gave Riosucio a large indoor meeting place. Its carved woodwork reflected the fashion for Egyptian motifs in theatres. Between performances it served as a political hall, where speakers including Jorge Eliécer Gaitán addressed the town."]
    ],
    sources: [
      ["Colombian Ministry of Culture · The carnival and its verse decrees","https://mincultura.gov.co/direcciones/patrimonio-y-memoria/Paginas/servicios-informacion/LRPCI/carnaval-de-riosucio.aspx"],
      ["Government of Caldas · Teatro Cuesta, designers and performers","https://www.caldas.gov.co/media/pdf/2014/infomunicipios/INFORMACION%20DE%20RIOSUCIO.pdf#page=24"]
    ]
  },
  "medellin": {
    lead: "Medellín is the largest of a chain of cities along the Aburrá Valley. From above, the built-up area seems to run almost unbroken from north to south.",
    intro: [
      "From an elevated train in Medellín, the floor of the Aburrá valley appears almost continuous. Factory roofs, sports grounds and warehouses occupy long strips beside the river. Turn to face the slopes and the scale changes abruptly. A whole neighbourhood fits into the folds between two streams, its roofs rising in steps.",
      "The difference between travelling along the valley and moving across it has shaped a century of growth."
    ],
    passages: [
      [1,2,"Bello, at the northern end of the valley, became a centre of textile production."],
      [5,0,"In Comuna 13, stairways connect streets at successive levels on the hill."],
      [4,0,"Line K crosses the grain of older paths up the eastern slope."]
    ],
    sections: [
      ["An industrial city","Textile mills drew workers from across Antioquia during the twentieth century. Factories, railways and warehouses took up large stretches of flat land. The price and scarcity of serviced plots pushed many newly arrived families towards the slopes, where they built a room or two at a time."],
      ["Streets made on foot","On the steeper hillsides a street may begin as a flight of steps between houses. Small shops open onto the landings. A stream in a deep fold of the hillside can separate two communities that appear almost contiguous from below. A footbridge here changes the journey to school, the market and the nearest bus stop."],
      ["The public investment of the 2000s","The metro opened in 1995. In the following decade the city began linking transport projects to schools, libraries, play spaces and improvements to local paths. The most useful measure of that work is often the last stretch home, between a station and a front door."]
    ],
    sources: [
      ["City of Medellín · 2006 report on the north-eastern urban project","https://www.medellin.gov.co/es/wp-content/uploads/2025/08/2-Informe-Gestion-2006.pdf#page=178"],
      ["Fundación Rogelio Salmona · Centro Cultural de Moravia","https://www.fundacionrogeliosalmona.org/proyectos/centro-cultural-moravia"],
      ["Centro de Desarrollo Cultural de Moravia · La Bermejala","https://centroculturalmoravia.org/palo-de-lluvia/inventario_bermejala/"]
    ]
  },
  "guatape": {
    lead: "Guatapé is a hill town in eastern Antioquia that acquired a waterfront within living memory.",
    intro: [
      "From the Piedra del Peñol the reservoir appears to have hundreds of little islands. Some turn out to be the ends of ridges, still attached to higher ground by a narrow neck. The same flooded topography gives Guatapé a waterfront whose twists and turns bear little relation to the straight streets behind it.",
      "The boat traffic, restaurants and weekend houses belong to a much younger economy than the small commercial centre above them."
    ],
    passages: [
      [0,0,"The reservoir turned the valleys below the Piedra into long inlets."],
      [1,1,"The malecón gives Guatapé a public front on the new shoreline."],
      [3,0,"At the Plazoleta, painted plinths continue from the fronts of buildings onto the steps."]
    ],
    sections: [
      ["A valley remade","In the 1970s, hydroelectric works flooded the valley. The new water level cut across field boundaries and roads. Farms that had shared a lane could find themselves on opposite sides of a long inlet. Getting to a neighbour’s house sometimes meant exchanging a short walk for a boat journey."],
      ["Two municipal histories","Guatapé kept its square and had to make a new edge to the town. El Peñol lost its centre altogether. The parish, council and residents’ organisations negotiated over the replacement, including where people would meet and trade. Replacing a town involved agreeing on a new piece of common ground as well as compensating individual owners."],
      ["The trade in colour","The decorated lower walls of Guatapé’s houses predate the lake by about half a century. As visitors began to arrive, a household custom became a way for whole streets to advertise themselves. The older shops still have remarkably narrow frontages compared with the terraces along the water."]
    ],
    sources: [
      ["Municipality of Guatapé · Changes in livelihood and the zócalos","https://www.municipiodeguatape.gov.co/publicaciones/145/historia-de-guatape/"],
      ["El Peñol · Municipal cultural plan and the 1969 agreement","https://elpenol-antioquia.gov.co/Transparencia/Normatividad/12%20ANEXO%20PLAN%20MUNICIPAL%20DE%20CULTURA%20EL%20PE%C3%91OL%202025-2035%20%282%29.pdf#page=45"],
      ["Municipality of El Peñol · Nel Rodríguez and the new parish church","https://elpenol-antioquia.gov.co/Transparencia/BancoDocumentos/Sentimiento%20Pe%C3%B1olense.pdf#page=11"],
      ["Museo Histórico El Peñol · Planning the replacement town","https://www.museohistoricoelpenol.com/cuarenta-anos-de-la-nueva-cabecera-urbana-municipal-de-el-penol/"]
    ]
  },
  "jardin": {
    lead: "Jardín and Jericó are service towns for the coffee farms of south-western Antioquia, each with a very different piece of mountain to build on.",
    intro: [
      "A chair carried out of a café in Jardín becomes part of the furniture of the town square. In Jericó, a steep street can serve as a grandstand over the roofs below. The two towns share a tradition of painted joinery and generous public rooms, each adjusted to a different patch of level ground.",
      "Both towns draw people in from scattered farms for business, church and an afternoon in the cafés. The most useful vantage point is often a chair beside the door."
    ],
    passages: [
      [2,0],
      [0,0,"The basilica rises above the ring of shopfronts and balconies around the plaza."],
      [4,0,"La Garrucha carries passengers directly across a break in the hillside."]
    ],
    sections: [
      ["The making of a centre","In the 1860s families from older settlements in Antioquia laid out Jardín around a large square. They could reserve the land for a church in a morning. Raising a building to match the size of the square took generations, a local quarry and a considerable collective effort to bring stone into town."],
      ["Rooms open to the square","Many of the cafés occupy the front room of a deep house. Wide double doors let the proprietor open most of the wall to the street. Tables advance under the eaves and into the open, where the arrangement of the chairs tells a newcomer which establishment serves them."],
      ["Across the ravines","Farmers could see the town from land that was awkward to reach with a load. Small aerial cables provided a direct route over the folds in the terrain. Their modest landings make more sense as extensions of the farm track than as stations on a public transport system."]
    ],
    sources: [
      ["Jardín · Materials and construction of the basilica","https://jardin.antioquia.in/Sitios-Turisticos/baslica-menor-la-inmaculada-concepcion"],
      ["Red de Pueblos Patrimonio · Jardín and its square","https://pueblospatrimonio.com.co/jardin/"],
      ["Semana · An operator describes La Garrucha","https://www.semana.com/turismo/articulo/la-garrucha-un-novedoso-transporte-artesanal-que-ahora-es-atractivo-turistico-en-antioquia/202542/"]
    ]
  },
  "barichara": {
    lead: "Barichara sits on a sandstone shelf in Santander, where a grid of steep streets comes to an abrupt end above the Suárez valley.",
    intro: [
      "One edge of Barichara has a view over a precipice. A few streets back, the horizon contracts to the underside of a tiled roof. The town owes much of its particular stillness to the distance between those two views, measured out in long runs of wall, deep doorways and sudden patches of shade.",
      "Much of the life of a block takes place out of sight. A row of modest doorways on the street can conceal gardens, workshops and several households."
    ],
    passages: [
      [0,0,"At Salto del Mico the plateau ends abruptly above the valley."],
      [2,1],
      [4,0,"The maintenance of the old centre depends on workshops that still teach the building trades."]
    ],
    sections: [
      ["A parish above the valley","Barichara became a parish around 1750. Paths across the plateau tied its market and churches to Guane and the surrounding farms. When the main highways of the twentieth century passed elsewhere, there was little pressure to widen the streets or replace entire blocks."],
      ["The depth of a plot","Houses share long side walls, leaving few opportunities for windows. A courtyard brings light and air into the middle of the property. Roofed passages along its edges allow a family to move between rooms in a downpour and give a craft worker a sheltered place with good daylight."],
      ["The work of keeping a town","Sandstone paving, rammed earth walls and clay roofs age at different rates. A broken tile can admit enough water to damage a much older wall. The survival of a whole street depends on small, frequent repairs and on having masons, carpenters and tile makers within reach."]
    ],
    sources: [
      ["Municipality of Barichara · Traditional earthen construction","https://baricharasantander.micolombiadigital.gov.co/sites/baricharasantander/content/files/000988/49358_tomo-ii-diagnostico-linea-base-pdm-barichara-2024.pdf#page=119"],
      ["Pueblos Patrimonio · Santa Bárbara’s materials and setting","https://pueblospatrimonio.com.co/barichara/atractivos/capilla-de-santa-barbara/"],
      ["Vanguardia · The roof project, December 2024","https://www.vanguardia.com/santander/guanenta/2024/12/12/tras-el-permiso-se-buscan-recursos-para-recuperar-la-capilla-santa-barbara-de-barichara/"]
    ]
  },
  "chicamocha": {
    lead: "The Chicamocha divides the high country of Santander into plateaux that seem close together until one tries to travel between them.",
    intro: [
      "From the rim of Chicamocha a village on the opposite side can look like a neighbour. The path between the two runs down through a succession of climates, crosses a river and climbs back into cultivated country. A bridge at the bottom of the gorge could matter more to a trader than a road along the top.",
      "Settlements at the top and bottom of the canyon had quite different reasons for being there. The plateau offered land to farm. The valley floor offered a way across."
    ],
    passages: [
      [2,0,"The river crossing drew paths down from both sides of the gorge."],
      [3,0],
      [4,0,"The cable traces a direct line between the rims of the canyon."]
    ],
    sections: [
      ["Trade through the gorge","In the nineteenth century tobacco and other goods left Santander on mule trains. Merchants including Geo von Lengerke financed improvements to the routes. A few kilometres of poor surface on a steep descent could hold up goods from a whole district."],
      ["Where travellers stopped","A river crossing concentrated traffic from several paths at one point. Animals needed water and rest, loads needed adjusting and travellers might have to wait. At Jordán those intervals were long enough to sustain a settlement with lodgings and trade."],
      ["Changing distances","Before a permanent bridge opened in 1864, a suspended rope crossing served the river. Much later an aerial cable linked high ground on either side of the canyon. The cabins pass high above the river that earlier travellers had to climb down to and wait to cross."]
    ],
    sources: [
      ["Destino Chicamocha · The bridge and toll at Jordán","https://destinochicamocha.com/a-donde-ir/puente-de-lengerke-jordan/"],
      ["Government of Santander · The earlier crossing at Jordán","https://santander.gov.co/publicaciones/2336/jordan-no-es-un-pueblo-del-oeste/"]
    ]
  },
  "cartagena": {
    lead: "Cartagena spreads around a sheltered Caribbean bay. The walled centre occupies a small part of a city built among islands, lagoons and narrow strips of sand.",
    intro: [
      "The Caribbean is almost invisible from many streets inside Cartagena’s walls. The city grew around a sheltered bay, with quays, markets and warehouses facing the water on the landward side. The open sea lies just beyond the ramparts. The short walk from one shore to the other crosses most of the old port’s working geography.",
      "Water has always been the quickest way to understand the distances here. A place directly opposite a quay may be a considerable journey by road."
    ],
    passages: [
      [1,0,"The clock gate marks the old passage between the harbour and the walled town."],
      [4,0,"Plaza de la Trinidad gives the narrow streets of Getsemaní a common meeting place."],
      [2,2,"At Las Bóvedas the thickness of the defences accommodates an entire row of vaulted rooms."]
    ],
    sections: [
      ["A port of empire","The Spanish founded Cartagena in 1533. Silver and other cargoes passed through on their way to Spain. The city also became a major point of forced arrival for enslaved Africans in Spanish America. The wealth concentrated around the harbour depended on labour in warehouses, households, workshops and building yards."],
      ["Different kinds of frontage","A merchant could keep goods and accounts on the ground floor and live upstairs around a shaded court. In Getsemaní, artisans and dock workers occupied smaller houses, often with a workshop opening directly to the pavement. The frequency of doors along a block still gives a sense of the different scales of trade."],
      ["Engineering the bay","The costliest public works extended far beyond the city walls. Engineers narrowed the choice of approaches to the port by laying a submerged barrier at Bocagrande and concentrating defences around Bocachica. The arrangement turned the geography of the whole bay into part of the fortress."]
    ],
    sources: [
      ["Escuela Taller Cartagena de Indias · The defences of Bocachica","https://fortificacionescartagena.com.co/es/servicios/reservas/fortificaciones-de-bocachica/"],
      ["UNESCO · Port, Fortresses and Group of Monuments, Cartagena","https://whc.unesco.org/en/list/285"],
      ["Escuela Taller Cartagena de Indias · The submerged barrier at Bocagrande","https://fortificacionescartagena.com.co/es/destination/escollera-de-bocagrande/"]
    ]
  },
  "rosario": {
    lead: "The Rosario archipelago lies off Cartagena, where shallow reefs break the swell before it reaches the small islands behind them.",
    intro: [
      "The Islas del Rosario begin below the waterline. The pale shelf around an island may extend far beyond the last strip of sand, then fall away into a dark channel. A boat approaching a house apparently straight ahead can make a considerable detour around that submerged edge.",
      "Isla Grande has the largest concentration of residents and services. Its most conspicuous buildings face the sea, while much of the island’s business goes on inland."
    ],
    passages: [
      [2,0,"Fishing and tourism share the sheltered waters of the archipelago."],
      [4,0,"The sea carries much of the traffic between neighbouring settlements."],
      [0,0]
    ],
    sections: [
      ["From fishing ground to holiday coast","Afro-Colombian families from Barú fished and cultivated the islands for generations. From the middle of the twentieth century, mainland families began building holiday houses along the shore. A landing and a patch of sheltered water became desirable parts of a private property."],
      ["Two ways of getting around","A boat calls at a succession of jetties. On foot the main connections run between homes, shops and community buildings. A guest arriving directly at a hotel can spend several days on the island without ever crossing the paths used by neighbours."],
      ["A roof in the dry season","Fresh water is expensive to bring from the mainland. Guttering gives a roof a second use. Ten millimetres of rain falling on forty square metres of roof yields up to four hundred litres before losses. How long that supply lasts depends on the capacity of the tank and how many people share it."]
    ],
    sources: [
      ["Parques Nacionales Naturales de Colombia · Orika and the park’s communities","https://old.parquesnacionales.gov.co/portal/wp-content/uploads/2020/10/planes-de-manejo-pnn-los-corales-del-rosario-y-san-bernardo.pdf#page=83"],
      ["Cartagena environmental observatory · Water supply in the archipelago","https://observatorio.epacartagena.gov.co/ftp-uploads/pub-irsb-plan-de-accion-integral-como-estrategia-de-administracion-de-los-baldios-de-los-archipielagos-de-nuestra-senora-del-rosario-y-san-bernardo.pdf#page=76"]
    ]
  },
  "santa-marta": {
    lead: "Santa Marta occupies a pocket of level ground between a Caribbean bay and the first slopes of the Sierra Nevada.",
    intro: [
      "A crane lifting a container and a bather walking into the sea can occupy the same view in Santa Marta. The port, the old commercial centre and the beach share a narrow margin of land below the Sierra Nevada. At the ends of the bay spurs of the mountains reach right down to the water.",
      "The coast changes abruptly on either side of town. Rocky headlands separate the smaller bays, while river valleys provide routes inland to cooler farming settlements."
    ],
    passages: [
      [2,4,"The customs house stands within sight of the ships its officials once received."],
      [3,0,"The Quinta de San Pedro Alejandrino was a working estate outside the old port."],
      [4,0,"The railway connected the harbour with the banana district."]
    ],
    sections: [
      ["A port and its hinterland","Rodrigo de Bastidas established the Spanish town in 1525 on a coast already connected to Indigenous settlements in the Sierra. For centuries the fortunes of the port depended as much on access to fresh water and agricultural land as on the quality of its anchorage."],
      ["Work beyond the town","On the old estates inland, water powered mills and irrigated crops. A sugar estate needed separate places for crushing cane, boiling the juice, storing supplies and housing workers. The shade trees and spacious residential quarters that survive give only a partial impression of the heat and noise of production."],
      ["The railway coast","Around the turn of the twentieth century a railway connected the port with the banana-growing district. Fruit had to reach a ship on time. Sidings, sheds and quays required long stretches of uninterrupted land and established a very different scale of building beside the small blocks of the old town."]
    ],
    sources: [
      ["Museo Bolivariano de Arte Contemporáneo · The sugar works","https://www.museobolivariano.org.co/laquinta/elingenio/"],
      ["Banco de la República · Early account of the Museo Tairona","https://publicaciones.banrepcultural.org/index.php/bmo/issue/view/350"]
    ]
  },
  "ciudad-perdida": {
    lead: "Teyuna, often called Ciudad Perdida, was one of a network of settlements in the river valleys of the Sierra Nevada de Santa Marta.",
    intro: [
      "The first impression of Teyuna is of a great deal of level ground. After the long approach along the Buritaca, the rarity of such a thing on this mountain is hard to miss. Almost every place where a household could set down a pot or spread out a mat had to be made and maintained.",
      "The forest is home to Indigenous communities today. The familiar name ‘Lost City’ describes how little the outside world knew about the site for much of its history."
    ],
    passages: [
      [0,0,"Retaining walls made a long series of level platforms on the ridge at Teyuna."],
      [1,0,"The upper terraces give a sense of the amount of ground a household needed."],
      [3,0]
    ],
    sections: [
      ["A settled mountain range","Occupation at Teyuna goes back to about AD 650. Archaeological surveys across the Sierra have recorded paths, cultivated ground and groups of dwellings at different elevations. The variety of growing conditions within a short distance gave communities good reason to maintain connections between valleys."],
      ["Making room for a household","On a ridge the first expense of building was the ground itself. Families needed dry, level places for cooking, meeting and sleeping. Durable stonework supported buildings of timber and thatch that could be renewed many times. A single platform may record a much longer occupation than any house that stood on it."],
      ["What excavation can recover","Looting in the twentieth century scattered objects and disturbed the floors in which they lay. For archaeologists, a hearth covered by a later floor or a drain extended beneath a neighbouring terrace can establish the order in which a settlement grew. An object sold on its own rarely preserves that evidence."]
    ],
    sources: [
      ["ICANH · Archaeological guide and site plan of Teyuna","https://publicaciones.icanh.gov.co/index.php/picanh/catalog/download/35/82/8?inline=1#page=60"],
      ["ICANH · Field surveys and conservation at Teyuna","https://www.icanh.gov.co/parques-icanh/parque-arqueologico-teyuna"]
    ]
  },
  "tayrona": {
    lead: "In Tayrona the lower ridges of the Sierra Nevada reach the Caribbean, dividing the coast into a series of small bays.",
    intro: [
      "A line drawn along the beaches gives a misleadingly short account of Tayrona. Granite headlands repeatedly turn the path inland. For a stretch the sea is audible through the trees, then a gap in the rocks frames another bay with its own patch of sand, fresh water and shade.",
      "The national park includes both land and sea. Its beaches are the most visited part of a territory that reaches much further into the mountains."
    ],
    passages: [
      [0,0],
      [2,0,"Paths connect inhabited areas across the wooded headlands of Tayrona."],
      [3,0,"The forest comes down almost to the beach at Cañaveral."]
    ],
    sections: [
      ["An inhabited coast","Tairona communities laid paths between settlements at different heights, linking fishing grounds with cultivated slopes. The surviving stretches of stone paving are particularly revealing at stream crossings and steep changes of level, where a route needed regular maintenance to remain usable through the rains."],
      ["Boundaries and belonging","The park was established in 1964. Its administrative limits cut across the ancestral territory of the Kogui, Wiwa, Arhuaco and Kankuamo peoples. A headland that marks the end of one beach for a visitor may have a close relationship to a sacred place far inland."],
      ["Building among the trees","Visitor accommodation brought a new type of building to the coast. At Cañaveral designers raised timber floors on posts of unequal length to fit the hillside. The conspicuous palm roofs belong to modern tourist lodgings and should be distinguished from archaeological evidence for earlier houses."]
    ],
    sources: [
      ["Parques Nacionales Naturales de Colombia · Chairama and the Línea Negra","https://old.parquesnacionales.gov.co/portal/wp-content/uploads/2018/07/PMPNNTayrona.pdf#page=56"],
      ["Parques Nacionales Naturales · Fernando Samper Salazar’s cabins","https://old.parquesnacionales.gov.co/portal/es/ecoturismo/parques/region-caribe/parque-nacional-natural-tayrona/servicios-ecoturisticos/"],
      ["Cañaveral Ecohabs · Timber construction and services","https://noland.travel/hotel/ecohabs-tayrona/"]
    ]
  },
  "barranquilla": {
    lead: "Barranquilla grew where the Magdalena approaches the Caribbean, within reach of both the Colombian interior and the shipping routes of the Atlantic.",
    intro: [
      "Barranquilla stands close enough to the Caribbean to owe its fortune to the sea, yet the great expanse of water at its edge is the Magdalena. Warehouses and wharves occupied the river frontage. The houses built with the proceeds of trade climbed into the breezier districts behind them.",
      "For a few days at Carnival the balance shifts. Residential streets become rehearsal grounds, front gardens fill with chairs and the traffic on the main avenues gives way to dancers."
    ],
    passages: [
      [2,0,"The pier at Puerto Colombia gave the river city an outlet on the open sea."],
      [3,0,"In El Prado, a strip of private garden separates house from pavement."],
      [4,0,"Vía 40 becomes a long outdoor theatre during carnival."]
    ],
    sections: [
      ["A port in two places","The nineteenth-century city prospered by transferring cargo between river steamers and ocean-going vessels. The difficult passage through the mouth of the Magdalena made a railway to the coast worthwhile. In 1871 trains began running to Sabanilla. Later the line reached the long pier at Puerto Colombia."],
      ["A new address","In the 1920s the Parrish brothers and their Colombian partners laid out El Prado for prosperous families. A garden separated each villa from the pavement. With windows on several sides and a shaded porch facing the street, the detached house offered a particularly comfortable way of living in the heat."],
      ["The river in the streets","The same traffic that brought merchandise down the Magdalena carried musicians, dances and festival customs between river towns. Barranquilla’s neighbourhood groups develop their own repertories over many months. The great processions bring that dispersed work together in public."]
    ],
    sources: [
      ["Universidad del Norte · Memorias de El Prado, Parrish archive","https://cacao.uninorte.edu.co/mvcc/exhibits/show/expo/presentacion"],
      ["Banco de la República · The Bolívar railway","https://www.banrepcultural.org/ferrocarriles/secciones/ferrocarril_bolivar.htm"]
    ]
  },
  "villa-de-leyva": {
    lead: "Villa de Leyva stands on the dry side of the Boyacá highlands, between a steep green ridge and an open basin of farms and pale, eroded hills.",
    intro: [
      "Crossing the Plaza Mayor of Villa de Leyva takes long enough for the scale of the town to change. From the middle, the surrounding houses form a low white strip against the mountains. At the far edge a timber column, a step and the depth of an arcade give the street a much more intimate measure.",
      "Beyond the last houses the road branches towards former mills, religious estates and some of the most important archaeological and fossil sites in the region."
    ],
    passages: [
      [1,0,false],
      [1,1],
      [2,0,"The house of Luis Alberto Acuña gives a public collection the intimate scale of a domestic court."]
    ],
    sections: [
      ["Before the Spanish town","At El Infiernito, in the rural district of Monquirá, rows of stones and open enclosures survive from before and during the Muisca occupation of the valley. Some archaeologists have proposed a calendar based on alignments with the sun. The precise use of the site remains debated, but its scale gives a sense of how much organised work went into shaping this landscape before 1572."],
      ["Wheat and water","The Spanish town developed as a centre for growing and milling wheat. In a dry valley the owner of a mill needed a reliable supply of water and a sufficient fall to drive a wheel. A modest channel running along a contour could determine the position of a substantial building."],
      ["The working courtyard","A broad gate allowed animals and goods to pass from the street into a yard. The covered galleries around it gave access to rooms and sheltered work from sun and rain. Many former houses now accommodate inns or restaurants. A dining terrace in the centre of a block often occupies the space where deliveries once arrived."]
    ],
    sources: [
      ["Boyacá tourism inventory · Molino de la Mesopotamia","https://situr.boyaca.gov.co/atractivo-turistico/molino-de-mesopotamia/"],
      ["Industrial heritage studies · The hydraulic mill at La Rosita","https://ticcih.org/wp-content/uploads/2024/01/2022-Libro-Arquitectura-Industrial-I.pdf#page=99"],
      ["Boyacá tourism observatory · Monquirá","https://situr.boyaca.gov.co/arqueologia-2/parque-arqueologico/"],
      ["Boletín Museo del Oro · The stone alignments","https://publicaciones.banrepcultural.org/index.php/bmo/article/download/7317/7585/0#page=3"]
    ]
  },
  "leticia": {
    lead: "Leticia is Colombia’s Amazon port, part of a border town that continues into Brazil and looks across the river towards Peru.",
    intro: [
      "A street runs out of Leticia and into the Brazilian town of Tabatinga. Across the water lies Peru. Three national administrations meet on a stretch of the Amazon where a channel, a landing place and sometimes an entire island can change position within a human lifetime.",
      "Upstream the river serves as the main street for a succession of much smaller communities. Puerto Nariño has paths where Leticia has traffic."
    ],
    passages: [
      [0,0],
      [2,0,false],
      [3,0,"In Puerto Nariño the route from the landing continues on foot."]
    ],
    sections: [
      ["A frontier drawn late","Leticia began as a Peruvian post in 1867. Under the Salomón–Lozano treaty of 1922, Colombia gained a narrow strip of land reaching the Amazon. The new border gave Bogotá access to the great river while cutting across trading relationships much older than any of the three republics."],
      ["A moving waterfront","The market can stay in one place all year. The landing cannot. As the water falls, the walk between a boat and the stalls lengthens across ground that was recently under water. When the river rises again the boats come almost to the buildings."],
      ["Three ways to build","On higher ground conventional streets and civic buildings are possible. Closer to the floodplain, timber posts carry an inhabited floor above the wet ground. A floating house takes the opposite approach. A raft of large logs rises with the river, and the connection to the bank has to move."]
    ],
    sources: [
      ["Arquine · La arquitectura anfibia del Amazonas","https://arquine.com/la-arquitectura-anfibia-del-amazonas/"],
      ["Banco de la República · The museum grounds","https://banrep.gov.co/es/comunicado-30-11-2015-2"]
    ]
  },
  "san-andres": {
    lead: "San Andrés and Providencia belong to Colombia but lie much closer to the coast of Nicaragua. Their maritime connections long predate regular flights from the mainland.",
    intro: [
      "The north end of San Andrés faces the Caribbean with a long row of hotels and shops. On Providencia the settlements follow a road around the foot of the hills. Between these two versions of island life lie a stretch of open sea and a long history of family and commercial ties.",
      "Raizal families share an English-based Creole language and a history of movement between these islands and other Caribbean ports."
    ],
    passages: [
      [2,0,"The First Baptist Church at La Loma recalls the island’s links with the English-speaking Caribbean."],
      [3,2],
      [4,0]
    ],
    sections: [
      ["A Caribbean trading world","English settlers reached Providencia in the seventeenth century and brought enslaved Africans to work on the island. Later generations made a living from farming, fishing and seafaring. Boats brought timber, tools and building ideas from as far away as the southern United States."],
      ["The household yard","An older Raizal home could consist of several small buildings. A separate kitchen kept cooking fires away from timber bedrooms. A covered passage connected the two, while gutters led rainwater into storage. On San Andrés, which lacks permanent rivers, the capacity of the cistern was a vital consideration."],
      ["The free port","Free port status in 1953 brought new businesses and a rapid increase in construction on San Andrés. Hotels and shops clustered near the beaches and airport. The contrast with the smaller settlements on Providencia dates in part from the very different effect of that decision on the two islands."]
    ],
    sources: [
      ["Raizales, una etnia por conocer · Kitchens and rainwater storage","https://www.redacademica.edu.co/sites/default/files/2023-09/Raizales_una_etnia_por_conocer_DIGITAL.pdf#page=90"],
      ["FONTUR · Island accounts of La Loma","https://fontur.com.co/sites/default/files/2026-04/03.%20Narrativas.pdf#page=21"]
    ]
  },
  "guatavita": {
    lead: "Guatavita sits on the eastern side of the Bogotá savanna, where cultivated hills rise towards the open páramo.",
    intro: [
      "There are two quite different bodies of water at Guatavita. The long, branching Tominé reservoir occupies a settled valley. Lake Guatavita, much smaller and high in the hills above it, was a place of Muisca offerings. Only the first has a submerged town beneath it.",
      "The modern settlement overlooks the first. The stories that brought European treasure seekers into this part of the Andes concern the second."
    ],
    passages: [
      [0,0,"The high rim encloses the ceremonial lake at Guatavita."],
      [2,2,"Tominé occupies the valley that held the old town."],
      [4,0,"The arcades around the new plaza were planned as a single composition."]
    ],
    sections: [
      ["A sacred landscape","For the Muisca, highland lakes were places of offering. Spanish accounts of ceremonies involving gold helped give rise to the legend of El Dorado. Objects recovered elsewhere in Muisca territory, including the celebrated raft from Pasca, show how widely the ritual use of gold extended."],
      ["The valley under water","The Spanish town dated from 1593. In the 1960s a reservoir project displaced its inhabitants and much of the farmland below. A new town had to provide homes, a parish centre, shops and public offices together, all on a slope above the future waterline."],
      ["An old appearance by design","The architects Llorente & Ponce de León used white walls, tiled roofs and arcades to give a new settlement a familiar appearance. They divided the civic centre among a succession of small squares at different levels. The short flights of steps between them tell more about the terrain than the uniform roof tiles suggest."]
    ],
    sources: [
      ["AIA Journal · The architects’ account of Guatavita, August 1969","https://www.usmodernist.org/AJ/AJ-1969-08.pdf#page=56"],
      ["Museo del Oro · The Muisca raft and its makers","https://enciclopedia.banrepcultural.org/Balsa_muisca"]
    ]
  },
  "san-agustin": {
    lead: "Around San Agustín the upper Magdalena cuts deeply into a green plateau of farms, narrow ridges and ancient burial grounds.",
    intro: [
      "A farm gate, a coffee plot and an ancient tomb can lie within a few minutes’ walk of one another around San Agustín. The upper Magdalena landscape gives little warning of the scale of the burial grounds dispersed across its ridges. Bringing the sculptures together in a park made them easier to see and their original distances harder to imagine.",
      "The name San Agustín also covers an archaeological region. The people who carved its stone figures left no known written account of what they called themselves."
    ],
    passages: [
      [1,0,"A stone figure and the entrance to a tomb in the archaeological park belong to the same composition."],
      [5,0,"At Lavapatas, water follows channels cut directly into the stream bed."],
      [3,0,"The altos preserve a different arrangement of tombs and platforms."]
    ],
    sections: [
      ["A landscape of burial","Several communities devoted considerable labour to making prominent places for the dead. They levelled hilltops, moved slabs of volcanic stone and raised earthen mounds. The open ground around a group of burials mattered too. People needed space to assemble and a route by which to approach."],
      ["Stone in different settings","Some carved figures belonged in dark chambers where very few people would have seen them. Elsewhere sculptors worked directly into a stream bed, cutting channels through which water still moves. The contrast suggests how much a carving’s original effect depended on its setting."],
      ["How the collection was made","An eighteenth-century friar described the figures in religious terms familiar to him. Later collectors and archaeologists moved many of them. Today a group displayed together may bring objects from quite separate ridges into a single clearing. Similarities of style are easier to see there than the relationships between neighbouring tombs."]
    ],
    sources: [
      ["UNESCO · San Agustín Archaeological Park","https://whc.unesco.org/en/list/744"],
      ["ICANH · The statue collection and Mesita A, pp. 28–29","https://www.icanh.gov.co/wp-content/uploads/2025/06/sanagustin_es.pdf#page=28"]
    ]
  },
  "tatacoa": {
    lead: "The Tatacoa occupies a dry pocket of the upper Magdalena valley between two Andean ranges.",
    intro: [
      "Villavieja faces the Magdalena. A short journey inland brings a remarkable change of scale. In the Tatacoa, a network of gullies small enough to cross on foot has the branching form of a river basin seen from the air. Colour gives the two best-known valleys their separate identities.",
      "A distant view suggests a continuous barren surface. Down among the folds are patches of thorn scrub, grazing animals and scattered farm buildings."
    ],
    passages: [
      [1,0,"The pale sediments of Los Hoyos belong to an earlier river landscape."],
      [0,0,"Water has cut narrow channels between the ridges of Cuzco."],
      [2,0,false]
    ],
    sections: [
      ["An earlier river plain","The La Venta fossil beds preserve evidence of a much wetter lowland. Rivers shifted across it, filling abandoned channels with sand and finer sediment. The remains of primates, bats and aquatic relatives of manatees give a sense of the variety of habitats that once lay close together."],
      ["A dry country cut by water","The mountains shelter the valley from much of the rain that falls on their outer slopes. When rain does reach the exposed ground, runoff concentrates quickly in the soft sediments. The narrow passages and steep ribs owe much of their shape to these brief flows."],
      ["From estate to parish","In 1775 officials agreed that an estate chapel at Villavieja could serve the parish. The grant provided for a square and a house for the priest. Records from 1795 describe walls of bahareque and a roof of thatch, familiar rural materials pressed into service for a new public centre."]
    ],
    sources: [
      ["Huila cultural heritage inventory · Capilla de Santa Bárbara","https://culturahuila.com/bien/70"],
      ["International Union of Geological Sciences · La Venta fossil beds","https://iugs-geoheritage.org/geoheritage_sites/the-la-venta-middle-miocene-neotropical-biome/"]
    ]
  },
  "mompox": {
    lead: "Mompox occupies the bank of a quiet branch of the Magdalena, in a low country of islands, channels and seasonal floods.",
    intro: [
      "A boat passing Mompox sees a succession of churches, gates, windows and landing places for an unusually long time. A pedestrian turning inland can leave the oldest part of town in a handful of blocks. The river gave a premium to frontage and almost none to a symmetrical plan.",
      "Along the river a series of small squares divides the centre into neighbourhoods. Each has a church and its own way down to the water."
    ],
    passages: [
      [0,0,"La Albarrada connects a succession of public spaces along the river."],
      [2,0],
      [5,0,"A journey by boat reveals how many channels lie beyond the town’s waterfront."]
    ],
    sections: [
      ["A chain of ports","Founded in 1540, Mompox prospered on the route between the Caribbean and the Colombian interior. Boats could tie up at several points along the town. Merchants had good reason to build close to a landing, and the long river frontage acquired much of the importance a single main square held elsewhere."],
      ["Living with the flood","A raised bank keeps the principal promenade above much of the seasonal rise. Below it, steps and sloping ground allow people to reach boats at different water levels. Above it, deeply shaded rooms and planted courts offer relief from the afternoon heat."],
      ["When the steamers left","By the late nineteenth century silting had diverted much of the steamer trade towards Magangué. The loss of business slowed redevelopment. The long houses and generous public spaces of a major trading town survived into a period when the river carried far less traffic."]
    ],
    sources: [
      ["UNESCO · The river plan of Santa Cruz de Mompox","https://whc.unesco.org/en/list/742/"],
      ["ArchDaily · The Albarrada public space project","https://www.archdaily.com/es/767328/proyecto-urbano-en-colombia-revitalizacion-albarrada-de-mompox"]
    ]
  },
  "cocuy": {
    lead: "El Cocuy and Güicán are farming towns on the western side of a high, ice-capped range in northern Boyacá.",
    intro: [
      "A gap between two tiled roofs in El Cocuy can frame a piece of white mountain. In nearby Güicán the approach to the high country begins from a different fold in the land. Between the two towns, cultivated slopes give way to grassland and eventually to the dark walls below the ice.",
      "The two centres supply the farms around them as well as visitors bound for the high valleys. A market street here is as likely to sell veterinary supplies as hiking gear."
    ],
    passages: [
      [0,0,"The two highland towns serve different approaches to the Sierra."],
      [2,0,"A glacial basin on the western side of the range."],
      [4,0]
    ],
    sections: [
      ["Town houses in the highlands","In El Cocuy the upper windows along Calle Real form a fairly regular row. Below, a wide opening might serve a workshop, a shop or a passage into a yard. This flexibility helped a compact town accommodate a surprising range of public uses, including a theatre."],
      ["Two faces of the range","The beds of quartzite tilt gently on the western side and end in abrupt cliffs to the east. Although more moisture arrives from the eastern plains, the western slopes offer more ground on which snow can accumulate and compact into ice."],
      ["A mountain with several boundaries","The national park overlaps U’wa territories. The high snowfields are sacred to the U’wa, who have contested unrestricted access to the summits. Glacier inventories trace another changing boundary. Successive surveys record the retreat of ice across rock that remained covered within living memory."]
    ],
    sources: [
      ["Boyacá tourism inventory · Teatro Boyacá and the Casa de la Cultura","https://situr.boyaca.gov.co/gutierrez/municipio-de-el-cocuy/"],
      ["Colombia Travel · Calle Real and the historic town","https://colombia.travel/es/el-cocuy"],
      ["IDEAM · Glacier surveys of the Cocuy and Güicán range","https://www.ideam.gov.co/nuestra-entidad/ecosistemas-e-informacion-ambiental/glaciares/nevado-del-cocuy"]
    ]
  },
  "nuqui": {
    lead: "Nuquí lies at a river mouth on the Gulf of Tribugá, between the Pacific and the forested hills of Chocó.",
    intro: [
      "An arrival by boat gives Nuquí a different front door at different hours of the day. A landing that brings passengers close to a house at high water may leave a long strip of exposed ground at low tide. The height of the floor and the length of the steps record that daily change.",
      "At low tide the dark beach provides a broad, firm path. A few hours later the same journey may lead behind the houses or require a boat."
    ],
    passages: [
      [2,0,"The beach forms one of the town’s principal public approaches."],
      [3,0],
      [0,0]
    ],
    sections: [
      ["A floor above the water","Timber posts lift houses above wet ground and allow water to pass underneath. A raised gallery can serve as work space, a place to receive neighbours and a sheltered route between rooms. Many of the most useful spaces have a roof and very little wall."],
      ["What a carpenter brings","Local carpenters describe making a bed or bench as taking it out of the wall. A crew can build the fittings and the enclosure from the same stack of boards. Where so much freight arrives by sea, it makes sense to ship timber flat and give it a use on site."],
      ["Gardens above ground","In Coquí an old canoe may find a second life as a raised bed for herbs. These small gardens, known as azoteas, keep plants above flooded soil and close to the kitchen. The community restaurant that opened in 2018 took its name, Zotea, from a familiar piece of domestic life."]
    ],
    sources: [
      ["M&M · Nuquí, un paraíso construido con madera","https://www.academia.edu/378627/Nuqu%C3%AD_Un_paraiso_constru%C3%ADdo_con_madera"],
      ["La Vanguardia · The gardens and kitchen of Coquí","https://www.lavanguardia.com/comer/sitios/20190101/453841234799/zotea-restaurante-colombia-selva-choco-leo-espinosa.html?facet=amp"],
      ["ACG Colombia · Coquí’s community school","https://acgcolombia.org/wp-content/uploads/2024/04/Guia-Coqui.pdf#page=32"]
    ]
  },
  "quito": {
    lead: "Quito runs along a high shelf beneath Pichincha. The city is narrow enough for the mountains to feel close and long enough for a journey across town to take much of the morning.",
    intro: [
      "A long journey through Quito can take place almost entirely in the shadow of Pichincha. The mountain holds one edge of the city steady while the ground on the other side repeatedly falls away into ravines. Within this narrow corridor, successive generations have had to decide which valleys to cross, which to fill and which to leave open.",
      "The historic centre remains a working part of the capital. Schoolchildren, traders and civil servants still cross its great religious squares on their way elsewhere."
    ],
    passages: [
      [0,0,"Calle Venezuela shows how a straight street negotiates the slope."],
      [1,1,"A raised terrace gives the church of San Francisco a level approach above the sloping plaza."],
      [4,0,"CIESPAL brought a new scale of building to the growing northern city."],
      [5,4,"La Carolina, at the northern end of the journey from San Francisco."]
    ],
    sections: [
      ["A difficult grid","The Spanish town of 1534 occupied ground already settled under the Inca. Streams had cut deep gullies across the shelf. Streets could be drawn straight on a plan, but carrying them across the ravines took bridges, retaining walls and, in time, substantial amounts of fill. Some of the steepest changes of level are hidden inside apparently regular blocks."],
      ["Land in the hands of the orders","Religious communities controlled large areas of the colonial centre. A church might occupy only the street edge of a property extending back through cloisters, workshops, gardens and living quarters. Indigenous and mestizo craftspeople trained and worked in these compounds, producing sculpture, paintings and furnishings for a market that extended well beyond Quito."],
      ["The shift north","As households with the means to move left the centre, garden suburbs grew along the valley floor. A generation later, offices and apartments began to take the place of villas. In La Mariscal a detached house converted into a restaurant can sit beside a concrete office block on a lot of almost identical width."],
      ["A longer public street","Along the broad avenues further north, an open ground floor could give pedestrians shelter under the building above. Architects working in reinforced concrete explored how far offices and assembly rooms might project over an entrance. The sheltered space outside the front door became a conspicuous part of the design."]
    ],
    sources: [
      ["Instituto Nacional de Patrimonio Cultural · San Francisco, una historia para el futuro","https://www.patrimoniocultural.gob.ec/wp-content/uploads/2023/03/LIBRO-SAN-FRANCISCO.pdf#page=19"],
      ["UNESCO · City of Quito","https://whc.unesco.org/en/list/2"],
      ["DOCOMOMO Ecuador · CIESPAL","https://docomomo.ec/edificio-ciespal/"]
    ]
  },
  "otavalo": {
    lead: "Otavalo is the trading centre of a high basin in northern Ecuador, with Imbabura on one side and Cotacachi on the other.",
    intro: [
      "A piece of cloth on a stall in Otavalo might have passed through several settlements before reaching the square. The looms, finishing workshops, shops and family houses scattered around the valley are as much a part of the market as the concrete canopies in the centre.",
      "On a busy market day the selling spreads into adjoining streets. When the stalls contract again, shops, workshops and transport offices give a better impression of how much trade continues throughout the week."
    ],
    passages: [
      [2,0,"On a handloom the spacing of the warp sets the first measure of the finished cloth."],
      [1,0,"A surviving wall of the Peguche textile works."],
      [3,0,"The stalls of the Plaza de los Ponchos create a second pattern of streets inside the square."]
    ],
    sections: [
      ["A long history of weaving","Textile production in the northern Andes predates the Inca. Under Spanish rule, large workshops known as obrajes concentrated labour and looms under one administration. Indigenous workers at Peguche were compelled to produce cloth under conditions very different from those of a household workshop."],
      ["From producer to merchant","The ability to travel with finished work gave Otavalo merchants access to buyers well beyond the valley. A family could divide its time between production at home and trading journeys abroad. The town became a place to find transport, materials and news of distant markets as well as a place to sell."],
      ["A square with room to change","In the 1950s traders still spread goods on dusty ground and rigged cloth over poles. A permanent structure arrived in 1972. Its success depends on how much of the square remains adaptable. A seller can change the size and direction of a stall in the course of a morning."]
    ],
    sources: [
      ["Universidad del Azuay · Market interviews and history","https://dspace.uazuay.edu.ec/bitstream/datos/9147/5/14791.pdf#page=43"],
      ["La Hora · Interview with project assistant Rikkert Wijk","https://www.lahora.com.ec/imbaburacarchi/Comerciantes-otavalenos-recibieron-al-constructor-de-la-x00027Plaza-de-Ponchosx00027-20061228-0399.html"],
      ["Otavalo.org · The Peguche textile works","https://otavalo.org/el-obraje-de-peguche/"],
      ["FLACSO Andes · Early textile production in the northern Andes","https://biblio.flacsoandes.edu.ec/libros/digital/58580.pdf#page=63"]
    ]
  },
  "cotopaxi": {
    lead: "Cotopaxi rises east of the main road between Quito and Latacunga, where the cultivated valley gives way to high grassland.",
    intro: [
      "Seen from the Pan-American Highway, Cotopaxi has the improbable regularity of a drawing made with a compass. From the plain below the refuge the symmetry breaks down. Ridges, fans of loose material and deeply cut channels give water and debris several quite distinct routes down the mountain.",
      "Lower down, estate walls, lanes and irrigation channels divide the land into much smaller pieces. These are among the oldest inhabited parts of the approach to the mountain."
    ],
    passages: [
      [2,0,"The high plain around Limpiopungo forms a natural passage between mountains."],
      [0,0,false],
      [1,0,"The channels descending from the cone carry water and debris far beyond the summit."]
    ],
    sections: [
      ["A road through the highlands","The corridor beside Cotopaxi carried travellers between the northern and southern Andes under Inca rule. Near Lasso later landowners incorporated Inca stone walls into their estates. An enclosure made for one system of government could provide a courtyard and rooms for another."],
      ["Water on the estates","Gravity did much of the work of distributing water. A channel taken off a stream upstream could follow the contour to a field or deliver a useful fall at a mill. Maintaining the intake and clearing the channel tied properties some distance apart to the same calendar of work."],
      ["The reach of an eruption","In 1877 hot volcanic material melted ice near the summit. Water mixed with ash and rock and travelled down existing river valleys as destructive flows known as lahars. The history of that eruption extends well beyond the open slopes, into farming districts and towns many kilometres downstream."]
    ],
    sources: [
      ["Arqueología Ecuatoriana · Pre-Hispanic occupation at Callo","https://downloads.arqueo-ecuatoriana.ec/ayhpwxgv/tesis/Vasquez_PrehispanicOccupationInCentralHightlandsEcuador.pdf#page=34"],
      ["Hacienda San Agustín de Callo · History of the estate","https://www.incahacienda.com/history-archaeology/?shb-currency=1"],
      ["Instituto Geofísico EPN · Reconstructing the 1877 mudflows","https://www.igepn.edu.ec/rove-funcionamiento/tag/1877"]
    ]
  },
  "quilotoa": {
    lead: "Quilotoa lies at the high end of a district of Kichwa farming villages cut through by the canyon of the Toachi.",
    intro: [
      "Two walks begin at the rim of Quilotoa. One follows the broken lip of the crater with the water constantly in view. The other turns away from the lake into a landscape of grazing ground, small fields and paths worn into the soft earth. Both routes involve considerably more climbing than their distances suggest.",
      "The villages of Isinliví and Chugchilán give the region much of its appeal as walking country. A day’s journey passes through land worked by the families who live along the route."
    ],
    passages: [
      [0,0,"The rim of Quilotoa interrupts the long slopes of the cultivated plateau."],
      [2,0,"In the Tigua countryside, steep paths link small plots on opposite sides of the valley."],
      [3,0]
    ],
    sections: [
      ["A broken plateau","A major eruption roughly eight centuries ago left the depression that now holds the lake. Volcanic debris filled stretches of the older drainage system. As the Toachi cut down through those deposits it exposed successive layers in the canyon walls."],
      ["Paths between fields","Potatoes, barley, broad beans and lupins occupy plots at different heights and exposures. The shortest route from a house to its fields may run directly down the slope. A path suitable for a loaded animal takes longer turns. Both kinds of route now form part of the network between village lodges."],
      ["A valley in a painting","In Tigua artists once painted festival scenes on drums. Stretching the same sheepskin over a rectangular frame gave them space to bring houses, animals, processions and distant peaks into one view. The first formal exhibition in Quito in 1979 introduced a wider public to these detailed accounts of rural life."]
    ],
    sources: [
      ["McGill Library · Land, labour and identity in Tigua painting","https://news.library.mcgill.ca/land-labour-and-identity-the-stories-told-by-tigua-folk-art/"],
      ["Escuela Politécnica Nacional · Geological sections of Quilotoa","https://bibdigital.epn.edu.ec/bitstream/15000/5631/1/Hall-Minard%20L.pdf#page=7"]
    ]
  },
  "cuenca": {
    lead: "Four rivers cross Cuenca, but the Tomebamba makes the clearest division in the city, between the high ground of the old centre and the newer districts to the south.",
    intro: [
      "A house on the edge of central Cuenca can have a front door at street level and several floors beneath it. The Tomebamba runs at the foot of the bank, well below the grid of the old town. A walk down one of the public stairways reveals the extraordinary depth concealed by a row of quite ordinary façades.",
      "Across the river the pace changes. Avenues curve between university buildings, parks and houses set back from the street."
    ],
    passages: [
      [1,0,"At Pumapungo, the remains of Tomebamba occupy the high bank above the river."],
      [3,1,"Woven toquilla straw linked Cuenca’s workshops with an international market."],
      [4,2,"The Tomebamba once marked the southern edge of the city centre."],
      [5,0,"The modern town hall carries the sheltered walk of Parque Calderón beneath its upper floors."]
    ],
    sections: [
      ["Successive capitals","The Cañari occupied the valley before the Inca established Tomebamba as a northern centre of imperial power. In 1557 Spanish founders set out a new grid nearby. Stone from the earlier city entered the fabric of the later one, and the two centres remain within walking distance of each other."],
      ["The export years","The trade in medicinal cinchona bark and later in toquilla hats financed extensive alterations to the centre. Wealthy families commissioned elaborate plaster fronts, iron balconies and decorated ceilings. Behind a fashionable new elevation the old sequence of entrance passage, courtyard and rear rooms often survived."],
      ["The river becomes central","For much of its history the Tomebamba marked an edge of the city. As building spread south, a small number of crossings had to carry increasing traffic. The flood of April 1950 swept away several bridges and exposed how closely the two banks had come to depend on each other."],
      ["Two scales of building","In the mid-twentieth century architects faced very different commissions on either side of the water. In the centre a new public building had to take its place in a continuous row of arcades. On more open land a campus could distribute the same amount of floor space among separate buildings and gardens."]
    ],
    sources: [
      ["Universidad del Azuay · El Barranco and the flood of 1950","https://dspace.uazuay.edu.ec/bitstream/datos/4412/1/10968.pdf#page=84"],
      ["UNESCO · The urban form of Santa Ana de los Ríos de Cuenca","https://whc.unesco.org/document/204/#page=47"],
      ["Universidad del Azuay · Plans and urban analysis of the Palacio Municipal","https://publicaciones.uazuay.edu.ec/flip/books/libro/uazuay-libro-164.pdf#page=65"]
    ]
  },
  "cajas": {
    lead: "West of Cuenca the road towards the Pacific crosses a high plateau of lakes, wet grassland and small woods tucked into folds of rock.",
    intro: [
      "A lake in Cajas can be close enough to reflect the ridge under your feet and still take a long time to reach. Glaciers left a succession of hollows separated by rock steps. Water fills some to the brim, seeps through the grass in others and disappears almost entirely under cushions of vegetation.",
      "At lower elevations the valleys widen and the first sheltered ground holds traces of farms and estate buildings."
    ],
    passages: [
      [0,0,"A series of rock basins holds water across the high ground of Cajas."],
      [2,0,"The route west from Cuenca crossed the divide on foot and by mule."],
      [3,0]
    ],
    sections: [
      ["A landscape left by ice","Glaciers cut hollows of different depths into the rock. When the ice withdrew, water collected behind the surviving rock thresholds. A stream may run only a short distance before spreading into another pool. The resulting chain of catchments supplies much of Cuenca’s water."],
      ["An old route to the coast","Traffic once crossed these heights between the Inca centre of Tomebamba and the Pacific lowlands. Traders could carry dried fish and valuable Spondylus shell uphill in relatively small loads. On the western descent at Paredones de Molleturo, stone buildings mark a place where travellers could stop between climates."],
      ["An estate in the mountains","The remains at Llaviucu include stone foundations, brick floors and walls, and timber roof structures. Local recollections differ over whether a brewery there reached commercial production in the 1950s. The difficulty of bringing supplies up the mountain appears in accounts of the venture even when the accounts disagree about the beer. The valley has been closed since the wildfires of 2024."]
    ],
    sources: [
      ["Molleturo parish · Paredones and regional exchange","https://www.gadparroquialmolleturo.gob.ec/azuay/wp-content/uploads/2016/02/Version-final-del-PDOT-21-01-2021.pdf#page=139"],
      ["ETAPA Cuenca · Cajas National Park topographic map","https://www.etapa.net.ec/wp-content/uploads/2024/04/Mapa_PNCajas_ETAPA.pdf#page=1"],
      ["Universidad de Cuenca · Oral histories of the Llaviucu estate","https://dspace-test.ucuenca.edu.ec/bitstream/123456789/32135/2/Trabajo%20de%20titulaci%C3%B3n_parte2.pdf#page=31"],
      ["Universidad de Cuenca · Survey of the surviving fabric","https://dspace-test.ucuenca.edu.ec/bitstream/123456789/32135/2/Trabajo%20de%20titulaci%C3%B3n_parte2.pdf#page=54"]
    ]
  },
  "ingapirca": {
    lead: "Ingapirca occupies a broad ridge in the southern Ecuadorian highlands, surrounded by farmland and the scattered houses of modern Cañar.",
    intro: [
      "At Ingapirca the part of a building most likely to survive is the part a visitor in its own day might scarcely have noticed. Foundations, thresholds and the first courses of masonry describe a settlement at ankle height. Above them, the great stone ellipse on the ridge commands a quite different kind of attention.",
      "The larger setting helps explain the choice of site. The ridge commands views across several approaches and offers enough level ground for groups of buildings to face one another."
    ],
    passages: [
      [0,0],
      [2,0,"The smaller rooms beside the ceremonial buildings served the daily needs of the complex."],
      [3,0]
    ],
    sections: [
      ["Cañari ground","At Pilaloma a standing stone marked a collective burial beneath a pavement of rounded stones. Ceramics, textiles and metal objects link the burial to Cañari traditions. The ground had acquired an enduring significance before Inca builders reorganised the ridge."],
      ["An imperial outpost","As the Inca extended their authority north, they needed places to accommodate officials, receive goods and hold ceremonies along the highland road. The range of construction at Ingapirca suggests a corresponding variety of uses. Carefully dressed stone was reserved for a small proportion of the settlement."],
      ["The missing storey","Most of the surviving walls stop close to the ground. Timber posts, earthen walling and pitched roofs would have accounted for much of the original volume. The width of a room gives a useful clue to the length of timber needed to cover it and the kind of space that could be kept clear inside."]
    ],
    sources: [
      ["Parish of Ingapirca · The ellipse and adjoining rooms","https://ingapirca.gob.ec/index.php/ct-menu-item-52/ct-menu-item-54"],
      ["Complejo Arqueológico Ingapirca · Pilaloma and the paved road","https://www.ingapirca.gob.ec/index.php/ct-menu-item-52/ct-menu-item-54"]
    ]
  },
  "banos": {
    lead: "Baños de Agua Santa stands on a narrow terrace above the Pastaza, at the point where the road from the Ecuadorian highlands drops towards the Amazon basin.",
    intro: [
      "On the narrow shelf occupied by Baños, water reaches town at several temperatures. It falls in a white sheet beside the houses, rises hot into the baths and runs east through a gorge deep enough to dictate the course of the road to the Amazon.",
      "Pilgrims, bathers and travellers bound for the lowlands have long shared the same small centre. Adventure tourism is the latest addition to that mixture."
    ],
    passages: [
      [1,0,"The baths at the foot of the waterfall gave the town a centre for visitors."],
      [5,0,"The road east follows the Pastaza past a succession of falls, including Manto de la Novia."],
      [4,0]
    ],
    sections: [
      ["A town of visitors","The sanctuary of the Virgin of Agua Santa brought people into the centre for worship. The springs drew them out towards the foot of the cliffs. Lodgings, places to eat and shops grew along the few streets between these two poles of public life."],
      ["The road east","Along the Pastaza there is rarely much room between the river and the rock face. Paths and roads have had to change banks, follow ledges or cut through projecting spurs. Short bridges across side ravines connect patches of useful land that would otherwise be hours apart."],
      ["Living with Tungurahua","A period of renewed activity led to the evacuation of Baños in October 1999. In the years that followed, residents of scattered settlements helped establish a radio network to report changes on the mountain. A valley that obstructed direct views of the summit could still contribute observations of its own."]
    ],
    sources: [
      ["Baños Travel · The basilica and the paintings of Enrique Mideros","https://www.banostravel.com/basilica"],
      ["University College London · Evacuation and return","https://discovery.ucl.ac.uk/id/eprint/1375352/1/infrastructure-impacts-management-and-adaptations-to-eruptions-at-volcan-tungurahua-ecuador-1999-2010.pdf#page=57"],
      ["Journal of Applied Volcanology · The Tungurahua observers","https://link.springer.com/article/10.1186/s13617-014-0011-9"]
    ]
  },
  "mindo": {
    lead: "Mindo lies below Quito on the Pacific side of the Andes, in a warm valley where the cloud often settles among the trees.",
    intro: [
      "The road down from Quito enters a band of cloud before reaching Mindo. Water gathers on branches, drips from leaves and runs through the village in streams. Under the canopy the change in altitude is easiest to appreciate by ear, as the calls of birds carry across the clearings.",
      "The impression of continuous forest from a lookout can be misleading. Some of the woodland has grown back on land that people still remember as pasture."
    ],
    passages: [
      [1,0],
      [3,0,false],
      [5,0,"Bird gardens bring some of the species counted in the surrounding forest into close view."]
    ],
    sections: [
      ["Routes beneath the canopy","Yumbo traders moved goods between the western lowlands and the Quito highlands along tracks known as culuncos. Traffic and erosion wore some of them deep into the soil. On an old stretch of path the banks can rise above a walker’s shoulders and the branches meet overhead."],
      ["From timber to conservation","Logging and cattle farming supported many local households through much of the twentieth century. The designation of the Mindo–Nambillo protected forest in 1988 changed the prospects for land that still held mature trees. Neighbouring owners could earn income from keeping a connected area of forest."],
      ["A working knowledge of birds","About a dozen people took part in Mindo’s first Christmas bird count in 1994. Repeated counts rely on people knowing which paths reach a particular elevation or patch of canopy. That detailed knowledge of small differences in habitat has become one of the town’s most valuable trades."]
    ],
    sources: [
      ["Quito Informa · The Yumbo trading paths","https://www.quitoinforma.gob.ec/2019/09/26/yumbadas-se-encuentran-en-el-camino-de-los-culuncos/"],
      ["Parish of Mindo · The protected forest boundary","https://mindo.gob.ec/pichincha/wp-content/uploads/2021/10/PDYOT-2021.pdf#page=75"],
      ["Asociación de Municipalidades Ecuatorianas · Mindo’s first bird count","https://repositorio.ame.gob.ec/municipio-san-miguel-los-bancos-apoya-al-conteo-navideno-las-aves-mindo/"]
    ]
  },
  "chimborazo": {
    lead: "Chimborazo stands apart from the main ridges of the Ecuadorian Andes, with a broad sweep of open country between the summit and the farms below.",
    intro: [
      "The closer the road comes to Chimborazo, the harder it becomes to judge the size of the mountain. On the high plain a vicuña, a refuge or a bend in the track supplies a rare measure of scale. The snow above may be several hours of climbing away.",
      "The volcano has meant very different things to the communities at its foot and to the generations of scientists who came here to measure it."
    ],
    passages: [
      [3,0],
      [1,0,"Vicuñas occupy the open grasslands above the cultivated slopes."],
      [2,1,"Humboldt’s section sets plants and communities at their respective heights on the mountain."]
    ],
    sections: [
      ["A market for ice","Before mechanical refrigeration, ice cutters climbed to the glacier, wrapped blocks in grass and carried them down by pack animal. The useful size of a load depended on how much would melt before it reached the market. The journey linked a changing edge of ice to a regular working day in Riobamba."],
      ["Highland settlements","In the parish of Calpi, land suitable for cultivation lies below the open grazing grounds. Houses, yards and small fields cluster along the approaches to the mountain. The restored chapel at La Moya records some two centuries of community life at this altitude."],
      ["A mountain on paper","In 1807 Alexander von Humboldt and Aimé Bonpland published a celebrated cross-section arranging plants by altitude. Their drawing brought observations from several mountains together on the profile of Chimborazo. Later scholars traced many specimens to Antisana, an important distinction for anyone using the picture to study changes in vegetation over time."]
    ],
    sources: [
      ["Riobamba · The journey of the hielero","https://riobamba.com.ec/en-ec/chimborazo/guano/personajes-tradicionales/ice-maker-chimborazo-abivogyip"],
      ["Instituto Nacional de Patrimonio Cultural · The chapel at La Moya","https://www.patrimoniocultural.gob.ec/wp-content/uploads/2023/05/14_CHIMBORAZO.pdf#page=43"],
      ["PNAS · Reconstructing Humboldt and Bonpland’s collections","https://pmc.ncbi.nlm.nih.gov/articles/PMC6601271/"]
    ]
  },
  "galapagos": {
    lead: "The Galápagos are a group of volcanic islands almost a thousand kilometres west of mainland Ecuador, with small port towns separated by long stretches of open water.",
    intro: [
      "The voyage between two Galápagos islands can be shorter than the climatic journey from a harbour to the farms above it. At the landing, lava lies exposed among scattered plants. Higher up, damp air catches on the slopes and supports a belt of cultivation largely invisible from the sea.",
      "The division between port and highlands has shaped settlement as powerfully as the distance between islands."
    ],
    passages: [
      [3,0],
      [4,2],
      [2,0,"Lonesome George at the research station in 2009, a reminder of the losses that preceded protection."]
    ],
    sections: [
      ["Ships and supplies","In the nineteenth century whaling crews and other passing sailors took giant tortoises aboard as a supply of fresh meat. Introduced animals and plants also travelled inland from the landing places. The ecological consequences lasted long after the ships departed."],
      ["A coast and a farm district","On Isabela, Antonio Gil founded Puerto Villamil on the coast in 1893 and later established Santo Tomás in the highlands. The two settlements served different needs. Boats and fishing required access to sheltered water, while dependable crops needed the moisture available higher up."],
      ["The limits of growth","The creation of the national park in 1959 left only a small share of the archipelago available for settlement. As tourism grew, demand for housing, water and freight concentrated in a handful of towns. Reusing construction materials has particular value on islands where even ordinary supplies may have made a long sea journey."]
    ],
    sources: [
      ["Galápagos Conservancy · Settlement of southern Isabela","https://www.galapagos.org/about_galapagos/the-islands/isabela-island/"],
      ["ECOGAL · Orientation and natural ventilation at Baltra","https://ecogal.aero/en/presidente-aleman-visita-aeropuerto-ecologico-de-galapagos-2/"],
      ["Arquitectura y Empresa · Reuse at the Galápagos terminal","https://arquitecturayempresa.es/noticia/aeropuerto-ecologico-galapagos-el-primero-ecologico-y-sostenible-del-mundo"]
    ]
  },
  "latacunga": {
    lead: "Latacunga is the market and administrative centre of a long agricultural valley south of Quito, between Cotopaxi and the western highlands.",
    intro: [
      "Cotopaxi enters Latacunga twice. Its summit appears above the roofs when the air clears. Pieces of the volcanic landscape are present every day in the pale stone of the walls, light enough for a mason to handle in surprisingly large blocks.",
      "Pale stone, arcades and low tiled roofs give the older streets a surprising consistency for a town that has had to rebuild so often."
    ],
    passages: [
      [1,0],
      [0,0,false],
      [4,0,"At the Casa de los Marqueses de Miraflores the arcades turn inwards to face a courtyard."]
    ],
    sections: [
      ["Building with pumice","The same volcanic activity that repeatedly damaged Latacunga supplied a distinctive building material. Gas bubbles trapped in cooling lava left a light, porous stone known locally as piedra pómez. Thick pieces could be cut into regular blocks without the weight of an equal volume of dense rock."],
      ["A milling district","The Monserrat mills, built in 1736, belonged to a valley economy of grain, water and animal transport. A mill needed a controlled fall of water and somewhere dry to hold the harvest. Channels and service yards occupied a considerable part of the site before a single sack went through the door."],
      ["Public life around the square","Along Parque Vicente León an arcade lets pedestrians pass from one address to the next under cover. The repeated openings also give the public buildings a common scale. In 1959 the municipality acquired the mills for cultural use, extending the town’s network of public rooms into a former workplace."]
    ],
    sources: [
      ["Universidad Técnica de Cotopaxi · Palacio Municipal","https://repositorio.utc.edu.ec/server/api/core/bitstreams/bec985ed-5672-403c-baaa-1b746a8137b0/content#page=59"],
      ["Latacunga municipal guide · La Merced and the volcano","https://turismo.latacunga.gob.ec/wp-content/uploads/2024/08/CONOCELATACUNGA2024-1.pdf#page=1"],
      ["Universidad Técnica de Cotopaxi · The Monserrat mills","https://repositorio.utc.edu.ec/server/api/core/bitstreams/8da43629-44be-46bf-b81b-dd8906b87916/content#page=70"]
    ]
  },
  "tababela": {
    lead: "Tababela occupies a plateau east of Quito, on the far side of the deep river valleys that separate the capital from its airport.",
    intro: [
      "From a plane on final approach the plateau at Tababela looks like a convenient piece of flat ground. At road level, deep cuts in the surrounding terrain explain why a runway can be easier to fit here than a direct route back to Quito.",
      "Away from the terminal, the parish still has the scale of a rural settlement. Houses, small hotels, cultivated plots and long estate walls follow the older roads."
    ],
    passages: [
      [2,1],
      [1,0,"The village square belongs to an older network of roads through the plateau."],
      [0,1,"Building the runway required a long, level strip above the river valleys."]
    ],
    sections: [
      ["Measuring the equator","In the eighteenth century the French Geodesic Mission needed an unusually long stretch of even ground to establish a baseline near the equator. From a measured distance and a set of angles, surveyors could calculate distances to points on mountains they could never have measured directly."],
      ["The estate boundaries","Tababela belonged to Yaruquí for centuries. The parish history names several haciendas whose lands later went into the airport, among them Guambi, San Agustín and La Compañía. The straight runway cuts across the much finer pattern of roads that once gave access to those properties."],
      ["Connecting the plateau","Finding a level site for aircraft left a difficult piece of civil engineering for passengers. The road from Quito has to negotiate two deep cuts in the plateau. At the Chiche the ground falls away so rapidly that the method used to support the outer bridge spans during construction could hardly serve at the centre."]
    ],
    sources: [
      ["Parish of Tababela · The survey and the former estates","https://tababela.gob.ec/?page_id=122"],
      ["Grupo Puentes · The San Pedro and Chiche crossings","https://www.grupopuentes.com/proyecto/puente-de-chiche/"],
      ["Universidad Central del Ecuador · Construction of the Chiche bridge","https://www.dspace.uce.edu.ec/bitstreams/7f118cd2-a292-4692-b378-395d17645f77/download#page=56"]
    ]
  },
  "bucaramanga": {
    lead: "Bucaramanga is the commercial capital of Santander, set on a high terrace above the broken country of the Río de Oro.",
    intro: [
      "A street in Bucaramanga can run level for several blocks and end in mid-air. The plateau on which the city grew has deeply indented edges. Bridges carry traffic from one tongue of land to the next, while the parks at the centre offer an almost effortless walk.",
      "The older commercial quarters, a succession of public parks and the apartment districts further east offer three quite different impressions of the city."
    ],
    passages: [
      [1,0,"Parque García Rovira marks the older civic centre."],
      [2,0,"Around Parque Santander, commerce and entertainment drew the centre eastwards."],
      [0,0]
    ],
    sections: [
      ["Houses behind walls","In the late eighteenth century a substantial town house might have little more than a doorway and a few windows facing the street. Behind thick walls of rammed earth, a passage led to a courtyard. Rooms opened onto its galleries, which kept the household in touch without exposing it to passing traffic."],
      ["A city of audiences","By the early twentieth century a growing commercial class could support a theatre on a metropolitan scale. The promoters of the Teatro Santander engaged George Carpentier, a French architect then working in Havana. His commission connected an inland city to a much wider Caribbean circuit of designers and performers."],
      ["Public space over the day","Parque Centenario serves two very different timetables. Arts classes bring students through the former college gates throughout the day. A performance brings a large crowd to the theatre doors almost at once. The open ground between the buildings gives both groups somewhere to wait in the shade."]
    ],
    sources: [
      ["Teatro Santander · History of the theatre","https://www.teatrosantanderbga.com/sobre-el-teatro"],
      ["Sociedad Colombiana de Arquitectos · Parque Centenario","https://sociedadcolombianadearquitectos.org/home/wp-content/uploads/2023/03/Bmanga400-prebases.pdf#page=9"],
      ["Instituto Municipal de Cultura y Turismo · Restoring the Casa de Bolívar","https://imct.gov.co/restaurado-el-museo-casa-de-bolivar/"]
    ]
  },
  "minca": {
    lead: "Minca sits in the first wooded folds of the Sierra Nevada above Santa Marta, close enough to the Caribbean for the coast to appear through gaps in the trees.",
    intro: [
      "The road from Santa Marta reaches a river crossing in Minca and divides into steep tracks to coffee farms. In a remarkably short distance, the port disappears from view and the air cools. Water falling through that same change in level once provided the power to process the harvest.",
      "The cool shade that draws visitors uphill also sustained a coffee district with close commercial ties to the port below."
    ],
    passages: [
      [1,0,"The wooded lower slopes of the Sierra Nevada around Minca."],
      [3,1],
      [2,0]
    ],
    sections: [
      ["Finding the coffee belt","Between about 1895 and 1915 a group of estates established coffee growing here on a large scale. It took several attempts to find suitable ground. Orlando Flye tried three other sites before planting at Cincinnati in 1898. A few hundred metres of elevation could change the prospects of a crop."],
      ["A factory on a hillside","A coffee mill can use the same stream twice. Water supplies power to machinery and carries fruit between stages of processing. Placing the receiving tanks high on the site lets gravity move a heavy harvest through the building towards the drying yards."],
      ["After the estates","In 1964 Colombia’s land reform institute took over 974 hectares of the Cincinnati estate. Other land passed to workers. The division of a large farm created new questions about access to springs, paths and machinery that a single owner had once controlled."]
    ],
    sources: [
      ["Museo de Minca · The coffee estates","https://museominca.org/cafe/"],
      ["Comunicaffè · Water power at La Victoria","https://www.comunicaffe.com/inside-the-colombian-coffee-plantation-thats-run-entirely-on-water/"],
      ["Banco de la República · The Flye family and Cincinnati","https://www.banrep.gov.co/sites/default/files/publicaciones/archivos/lbr_empresarios_caribe_colombianos.pdf#page=252"],
      ["Universidad del Magdalena · Coffee and migration in the Sierra Nevada","https://editorial.unimagdalena.edu.co/Content/ArchivosLibros/tempx1x2x3x4x5x6x7x8x9x0/librox1x2x3-4329/71d1e873b716cfbc41783987517f91ae.pdf#page=267"]
    ]
  },
  "rincon-del-mar": {
    lead: "Rincón del Mar occupies a narrow strip of coast between the Caribbean and the mangrove channels of Sucre.",
    intro: [
      "A house in Rincón del Mar may have a fishing boat drawn up outside one door and a path to the mangroves outside the other. The village occupies a strip of ground so narrow that the distance between the two shores can be measured in house plots.",
      "The sheltered water behind the village has a different pace. Small boats can take routes through the mangroves that have no equivalent on land."
    ],
    passages: [
      [0,0],
      [1,1],
      [2,0,false]
    ],
    sections: [
      ["A settlement of fishing families","Local oral histories describe the first Rincón as a ranchería, a group of temporary fishing shelters. Crews began to bring their families. A place selected for its landing now had to provide drinking water, space to cook and somewhere to keep supplies dry throughout the year."],
      ["Who uses the beach","Handlines take very little room ashore. A crew bringing in a net needs a much longer stretch of clear sand to lay it out and repair it. The same ground can be a workplace early in the morning and the busiest stretch of beach for visitors by midday."],
      ["The gaps between houses","As more of the waterfront fills with rooms and restaurants, the narrow passages become increasingly important. A break just wide enough to carry a catch inland may serve a whole group of households behind the first row of buildings."]
    ],
    sources: [
      ["Colombia Visible · Mundo Verde’s work in Rincón del Mar","https://colombiavisible.com/los-12-proyectos-ambientales-mas-destacados-de-colombia-visible-en-2022/"],
      ["CARSUCRE · Community nurseries and restoration","https://www.carsucre.gov.co/wp-content/uploads/2016/05/PAI-CARSUCRE-2020-2023.pdf#page=189"],
      ["Universidad de Córdoba · Oral histories of Rincón del Mar","https://repositorio.unicordoba.edu.co/bitstream/handle/ucordoba/1342/RECURSOS%20MARINOS-COSTEROS-DIGITAL.pdf?isAllowed=y&sequence=1#page=106"],
      ["Universidad de Córdoba · Fishing methods and livelihoods","https://repositorio.unicordoba.edu.co/bitstream/handle/ucordoba/1342/RECURSOS%20MARINOS-COSTEROS-DIGITAL.pdf?isAllowed=y&sequence=1#page=118"]
    ]
  },
  "palomino": {
    lead: "Palomino lies where a river from the Sierra Nevada reaches the open Caribbean, on the coastal road between Santa Marta and Riohacha.",
    intro: [
      "A bus leaves passengers in Palomino beside the shops and workshops of the coast road. The walk to the Caribbean leads through a second settlement of gardens, guesthouses and open-sided rooms. A third line, the river descending from the Sierra Nevada, meets the other two at an angle.",
      "The river, beach and highway draw quite different groups of people. The village has grown in the gaps between them, with family houses, small shops and guest accommodation often sharing a plot."
    ],
    passages: [
      [2,0,"The river brings cooler air down from the Sierra Nevada."],
      [3,2],
      [3,1]
    ],
    sections: [
      ["Shelter in a wet climate","A roof with a generous overhang adds useful space to even a small house. Cooking, mending and receiving visitors can take place outside the enclosed rooms. During a shower the dry strip along a frontage becomes one of the busiest parts of the street."],
      ["Building together","Community workshops in Palomino brought residents, designers and students together on projects ranging from household improvements to public gathering places. Making a model in the order of construction allowed people to discuss who could lift each piece and how it would be held before the next arrived."],
      ["A place to perform","At the Casa de la Cultura the community made land available for a covered stage. The problem was familiar from domestic verandas but considerably larger. A broad palm roof needed support across the front, precisely where an audience needed an uninterrupted view."]
    ],
    sources: [
      ["Inteligencias Colectivas · Building the roof at Palomino","https://inteligenciascolectivas.org/es/prototype/infraestructura-cubierta-en-palomino/"],
      ["Inteligencias Colectivas · La Sierrita and the stadium prototypes","https://inteligenciascolectivas.org/es/project/ic-palomino/"],
      ["Radio Nacional de Colombia · Palomino’s design workshops","https://www.radionacional.co/cultura/palomino-una-sociedad-en-construccion"]
    ]
  },
  "cali": {
    lead: "Cali spreads from the foothills of the Western Cordillera onto the wide, warm floor of the Cauca valley.",
    intro: [
      "On the slopes of San Antonio the roofs of Cali fall away towards the plain. The river cuts across the foot of the hill. Its bridges brought the commercial streets of the old centre into contact with a growing city of broad avenues, factories and residential districts.",
      "The city’s reputation for salsa rests on a large everyday economy of teachers, rehearsal rooms, record collectors and neighbourhood clubs. Much of that work happens long before the dance floors fill at night."
    ],
    passages: [
      [1,0,"The chapel of San Antonio overlooks the city from the western hillside."],
      [2,0,"The riverside boulevard forms a continuous pedestrian route through the centre."],
      [5,0,"Plaza Jairo Varela takes the music of Cali into a public square."]
    ],
    sections: [
      ["The edge of the old town","In 1746 a bequest gave the confraternity of San Antonio land on the hill above town. From the open ground in front of the chapel the fall of the streets is particularly clear. Downhill, small houses share walls and open into private patios behind the street rooms."],
      ["Commerce on the plain","The trading city of the twentieth century needed far more office space. By the early 1960s a bank could spread its public hall across much of a block and stack a slender tower of offices above it. The contrast between the broad base and the narrow upper floors remains visible along the commercial streets."],
      ["After dark","In the evening the distinction between an ordinary room and a place to dance can come down to furniture. Chairs move to the perimeter, the centre clears and open doors give people on the pavement a good idea of the music inside. A succession of small venues sustains an audience for very different ways of dancing."]
    ],
    sources: [
      ["Universidad del Valle · The lands of San Antonio","https://historiayespacio.univalle.edu.co/index.php/historia_y_espacio/article/download/5819/8058/15210#page=36"],
      ["Cali architectural heritage inventory · Capilla de San Antonio","https://idesc.cali.gov.co/download/bic_2014/BICN-20.pdf#page=1"],
      ["Municipality of Cali · Banco Cafetero alterations","https://idesc.cali.gov.co/download/bic_2014/BICM1-4.pdf#page=1"],
      ["Universidad del Valle · Tower, platform and garden","https://idesc.cali.gov.co/download/bic/BICM1-4.pdf#page=1"]
    ]
  },
  "la-guajira": {
    lead: "From Riohacha the Guajira peninsula extends far into the Caribbean, between the last foothills of the Sierra Nevada and a coast of shallow bays and exposed headlands.",
    intro: [
      "A roof casting a broad rectangle of shade can be the busiest room of a Wayuu household. From a distance the separate structures of a ranchería may look scattered. Up close, the routes between cooking, sleeping, weaving and receiving visitors give the settlement a precise domestic geography.",
      "Much of the peninsula is Wayuu territory. Family connections and the movement of goods extend across the international boundary with Venezuela."
    ],
    passages: [
      [2,2],
      [3,0,false],
      [1,1,"Gathering salt at Manaure on the Caribbean coast."]
    ],
    sections: [
      ["A dispersed household","In a ranchería a family’s activities occupy several structures. Sleeping rooms, cooking places and animal enclosures stand apart. Under the open roof of the enramada people can work, rest in hammocks and receive guests in the moving air. The space between buildings is part of the home."],
      ["Land and livestock","Low fences of upright sticks mark out quite different uses of apparently similar ground. A corral keeps goats together. A cultivated plot needs a fence to keep them out. The paths between the two lead on towards water and grazing land a considerable distance from the houses."],
      ["Salt on the coast","Wayuu workers gathered salt at Bahía Honda and Manaure and traded it with communities of the Sierra Nevada. At the hand-worked ponds, shallow banks divide the water into stages of increasing concentration. A few centimetres of difference in level can determine where the crystals form."]
    ],
    sources: [
      ["Biblioteca Virtual Miguel de Cervantes · Arquitectura wayúu en Manaure","https://www.cervantesvirtual.com/obra/arquitectura-wayuu-en-manaure-1266310/"],
      ["Banrepcultural · Wayuu accounts of salt gathering","https://babel.banrepcultural.org/digital/api/collection/p17054coll10/id/2806/download#page=280"],
      ["Banco de la República · The Manaure saltworks","https://www.banrep.gov.co/sites/default/files/publicaciones/archivos/DTSER35-Salinas.pdf#page=20"]
    ]
  }
};
