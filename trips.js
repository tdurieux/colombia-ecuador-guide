// Things to do: id, title, place, type, hours, effort (1 easy, 2 moderate, 3 hard), price in US dollars per person
// (null = not known), price as published, book ahead (1 = yes), text, meeting point, source
const DO = [
["salmona-tour","Salmona architecture tour","bogota","Architecture",9,1,null,"COP 728,000–960,000 per group",1,"All the major buildings in one day, with the foundation that keeps the architect's archive. Weekdays only.","Arrange with the foundation","https://www.fundacionrogeliosalmona.org/visitas-guiadas-recorridos-1-5-pers/obra-completa"],
["candelaria-walk","Old Bogotá and the Gold Museum","bogota","Culture",4,1,2,"Gold Museum about COP 10,000",0,"García Márquez centre, Plaza de Bolívar and the colonial streets, ending with the gold.","Plaza de Bolívar","https://www.banrepcultural.org/bogota/museo-del-oro"],
["monserrate","Monserrate at sunset","bogota","Views",2,1,12,"COP 35,000 return (2026)",0,"Up the mountain by cable car for the lights of the city coming on.","Lower station, Carrera 2 Este","https://monserrate.co/es/horarios-y-tarifas/"],
["salt-cathedral","Zipaquirá Salt Cathedral","zipaquira","Architecture",5,1,38,"COP 125,000",1,"A nave as tall as a real cathedral, 180 metres underground.","Parque de la Sal, Zipaquirá","https://bogotaturismo.com/catedral-de-sal-zipaquira-precios-como-llegar/"],
["cocora-loop","Cocora Valley full loop","cocora","Hike",6,2,18,"About COP 60,000 at the gates, cash",0,"River, swinging bridges, hummingbirds, then the wax palms. 12–15 km.","Jeeps leave from Salento square",""],
["coffee-farm","Coffee farm visit","salento","Food",2,1,null,"COP 70,000",0,"Pick, pulp, dry, roast and drink, near Salento.","Finca El Ocaso, near Salento","https://web.fincaelocasosalento.com/coffee-tour-tradicional/"],
["hot-springs","A day at San Vicente hot springs","santa-rosa","Relax",7,1,27,"from COP 90,000",1,"Pools, steam cabins and a warm river in cloud forest.","San Vicente Reserva Termal","https://termalessanvicente-asoaturquindio.com/"],
["riosucio-carnival","The Devil's last day","riosucio","Festival",4,1,0,"Free",0,"The calabash parade at 10:00 on 6 January, with guarapo in the square. Next one in 2029.","Parque de La Candelaria, Riosucio","https://www.infobae.com/colombia/2026/12/11/riosucio-caldas-se-prepara-para-seis-dias-de-cuadrillas-rituales-y-la-entrada-del-diablo-del-carnaval-esta-es-la-programacion-de-su-fiesta-bianual/"],
["comuna-13","Comuna 13 with a local guide","medellin","Culture",4,1,19,"from $19",1,"Escalators, murals, street food and a cable car, with someone who grew up there.","San Javier metro station","https://www.getyourguide.com/colombia-l168994/guided-tours-tc1144/"],
["metrocable","Cable car to Parque Arví","medellin","Views",4,1,null,"Metro ticket plus the Arví cable car",0,"Over the rooftops of the hillside districts, then into the forest.","Acevedo metro station",""],
["penol","Climb the Peñol rock","guatape","Hike",8,2,9,"COP 30,000–35,000, cash",0,"About 740 steps, then lunch and painted houses in Guatapé.","North bus terminal, Medellín","https://www.exoticca.com/es/blog/piedra-del-penol/"],
["camino-real","Camino Real to Guane","barichara","Hike",3,1,0,"Free",0,"An old stone path between two villages, about 5.5 km and mostly downhill.","Top of Calle 4, Barichara",""],
["earth-workshops","Barichara craft workshops","barichara","Architecture",2,1,null,"Donation or small fee",0,"Rammed earth, stone, paper from the fique plant.","Fundación Escuela Taller",""],
["chicamocha-hike","Down into Chicamocha canyon","chicamocha","Hike",7,3,null,"Ask your hotel for a guide",1,"From Los Santos to the near-empty village of Jordán, 885 metres lower. Hot, with no shade. Sleep near Los Santos the night before.","Los Santos",""],
["chicamocha-park","Chicamocha park and cable car","chicamocha","Views",6,1,null,"COP 105,000 with the cable car (2026)",0,"Over the canyon and back by cable car, with viewpoints on the rim.","Parque Nacional del Chicamocha","https://parquesdesantander.com/"],
["cartagena-walk","Old town and Getsemaní walk","cartagena","Culture",3,1,null,"See tour page",0,"The walled city and its liveliest quarter with a local guide.","Plaza de los Coches","https://www.getyourguide.com/en-au/colombia-l168994/black-history-culture-tours-tc2196/"],
["san-felipe-visit","San Felipe fortress at opening","cartagena","Architecture",2,1,12,"COP 38,000",0,"Tunnels and leaning walls before the heat.","Castillo de San Felipe","https://www.bootsnall.com/colombia/cartagena"],
["palenque","San Basilio de Palenque","cartagena","Culture",6,1,null,"See tour page",1,"The first free Black town in the Americas: language, drums and healing plants.","Pick-up in Cartagena","https://www.getyourguide.com/en-au/colombia-l168994/black-history-culture-tours-tc2196/"],
["wall-sunset","Sunset on the walls","cartagena","Views",1,1,0,"Free",0,"Walk the bastions from Santo Domingo towards San Diego.","Baluarte de Santo Domingo",""],
["rosario-snorkel","Snorkel and mangroves","rosario","Sea",3,1,null,"Ask your hotel",0,"Early, before the day boats come. Then the glowing lagoon at night.","Isla Grande",""],
["lost-city","Lost City trek","ciudad-perdida","Hike",96,3,564,"COP 1,860,000, all included",1,"Four days, about 46 km, 1,200 steps. Guide compulsory.","Operator's office, Santa Marta, 8:00","https://puntagallinastours.com/en/tour/lost-city-trek-4-days"],
["tayrona-walk","Tayrona to Cabo San Juan","tayrona","Hike",7,2,25,"COP 81,000 in low season",0,"Jungle, boulders and beaches. Swim at La Piscina; at Cabo San Juan only when the flags allow it.","El Zaino gate, opens about 8:00","https://parquetayrona.org/"],
["taganga-walk","Taganga and Playa Grande by boat","santa-marta","Sea",2,1,0,"Boat fare, ask",0,"A fishing village and the beach next door. Go by boat: thefts are reported on the cliff path.","Taganga sea front",""],
["battle-of-flowers","Battle of the Flowers","barranquilla","Festival",6,1,null,"Seats about COP 195,000 for three parades",1,"Carnival's great parade, Saturday 6 February at 11:00.","Vía 40, Barranquilla","https://www.alerta.com.co/entretenimiento/carnaval-de-barranquilla-2027-programacion-oficial-256153"],
["gran-parada","Gran Parada de Tradición","barranquilla","Festival",6,1,null,"Same seat ticket as Saturday",1,"Sunday at 12:00: the parade for traditional dance.","Vía 40, Barranquilla","https://www.alerta.com.co/entretenimiento/carnaval-de-barranquilla-2027-programacion-oficial-256153"],
["casa-terracota","Casa Terracota","villa-de-leyva","Architecture",2,1,null,"COP 37,000, or 45,000 with a guide (2026)",0,"A whole house modelled and fired as one piece of clay.","Just outside Villa de Leyva","https://casaterracota.com/tarifas/"],
["guatavita-lake","Lake Guatavita","guatavita","Hike",6,1,78,"COP 256,000 as a day tour",0,"The El Dorado lake. Closed on Monday.","Day tour from Bogotá","https://www.intrepidtravel.com/trips/ggssc"],
["pink-dolphins","Pink dolphins on Lake Tarapoto","leticia","Wildlife",4,1,null,"from $35 with an agency",0,"By small boat from Puerto Nariño.","Puerto Nariño",""],
["amazon-night","Amazon night walk","leticia","Wildlife",2,2,null,"from $20",0,"Frogs, tarantulas and the noise of the forest, with a guide.","Your lodge",""],
["providencia-reef","Providencia reef","san-andres","Sea",4,1,null,"Ask on the island",0,"Snorkel or dive one of the world's largest barrier reefs.","Providencia",""],
["quito-walk","Old Quito with a local guide","quito","Culture",3,1,0,"Free, tip-based",0,"Plazas, churches, chocolate and the market. Starts at 10:30.","Historic centre","https://communityadventures-ec.com/one-perfect-day-in-quito-the-ultimate-old-town-itinerary/"],
["basilica-towers","Climb the Basilica towers","quito","Views",1,2,6,"$4 towers, $2 church",0,"Iron ladders, gargoyles of Andean animals, and the best view of the old town.","Basílica del Voto Nacional","https://quitotrips.com/quito-old-town-guide/"],
["brutalist-quito","Brutalist Quito by taxi","quito","Architecture",3,1,10,"Taxi fares, estimated",0,"CIESPAL, Templo de la Dolorosa and the towers of the 1970s.","CIESPAL, Diego de Almagro","https://cae.org.ec/ciespal/"],
["teleferiqo","TelefériQo cable car","quito","Views",3,2,null,"$9",0,"To 4,050 metres. Leave it until day three.","TelefériQo base station","https://teleferico.com.ec/horarios-y-tarifas/"],
["otavalo-market","Otavalo Saturday market","otavalo","Culture",4,1,0,"Free",0,"The great Andean textile market. Go early.","Plaza de los Ponchos","https://quitotrips.com/otavalo-ecuador/"],
["cuicocha-rim","Cuicocha crater rim","otavalo","Hike",5,2,null,"Free or small fee",0,"All the way around a volcanic lake, at over 3,000 metres.","Cuicocha visitor centre",""],
["cotopaxi-refuge","Cotopaxi refuge","cotopaxi","Hike",9,3,null,"Shared tours from $73",1,"Loose sand and thin air to about 4,860 metres, then the lagoon.","Day tour from Quito","https://naturegalapagos.com/ecuador-tours/quito-tours/"],
["quilotoa-loop","Quilotoa Loop","quilotoa","Hike",72,3,null,"Pay for beds and meals",1,"Three days from village to village, ending at the crater lake.","Latacunga bus terminal","https://wheelytyred.com/south-america/ecuador/best-places-to-stay-in-quilotoa-independent-loop-accommodation-guide/"],
["quilotoa-day","Quilotoa in a day","quilotoa","Hike",12,2,67,"$67",1,"Market, canyon and crater with a group. For if the trail is too wet.","Pick-up in Quito","https://naturegalapagos.com/ecuador-tours/quito-tours/"],
["hat-workshop","Panama hat workshop","cuenca","Culture",1,1,0,"Museum $1",0,"See toquilla straw become a hat.","Calle Larga, Cuenca",""],
["cajas-route-1","Cajas, Route 1","cajas","Hike",4,2,null,"Guide required if you do not know the trails",0,"Lakes, moorland and paper-barked trees at almost 4,000 metres.","Toreadora visitor centre",""],
["ingapirca-trip","Ingapirca sun temple","ingapirca","Architecture",6,1,2,"$2",1,"The curved Inca wall. Closed Monday and Tuesday.","Day trip from Cuenca",""]
];

// Extra detail for each itinerary day, in the same order as ROUTES in data.js:
// [first date, last date, sleep in, [things to do], [restaurants], tip]
const DAY = {
four: [
["2026-12-31","","bogota",[],[],"Book tonight's dinner now: many kitchens close early."],
["2027-01-01","","bogota",["monserrate"],[],"Ask on the 31st which kitchens open today."],
["2027-01-02","","bogota",["candelaria-walk"],["La Puerta Falsa","Plaza de La Perseverancia"],"Zipaquirá takes most of a day, so choose."],
["2027-01-03","","santa-rosa",[],["Helena Adentro"],"Book the return taxi from Filandia before dinner."],
["2027-01-04","","santa-rosa",["cocora-loop","coffee-farm"],["Etnia Arte y Sabor"],"Be in Salento before 8:00."],
["2027-01-05","","santa-rosa",["hot-springs"],[],"Take a dry layer for the evening."],
["2027-01-06","","medellin",["riosucio-carnival"],[],"Ask the driver about road closures the evening before."],
["2027-01-07","","medellin",["penol"],[],"Climb before the coaches arrive."],
["2027-01-08","","medellin",["comuna-13"],["Mondongo's","Mercado del Río"],"Museo de Antioquia shuts at 17:30."],
["2027-01-09","","barichara",[],["Elvia Cocina Local"],"Sit on the right for the canyon view, and take water."],
["2027-01-10","","barichara",["camino-real","earth-workshops"],["Shambalá"],"Leave by 8:00; there is little shade."],
["2027-01-11","","barichara",["chicamocha-park"],[],"Public holiday, so expect queues. For the hike instead, sleep near Los Santos on the 10th."],
["2027-01-12","","cartagena",["wall-sunset"],["La Cocina de Pepina"],"Leave plenty of time for the road to the airport."],
["2027-01-13","","rosario",["rosario-snorkel"],[],"Pack light and leave big bags at your Cartagena hotel."],
["2027-01-14","","rosario",["rosario-snorkel"],[],""],
["2027-01-15","","cartagena",["cartagena-walk"],["Celele"],"Celele closes on Sunday: tonight or tomorrow."],
["2027-01-16","","cartagena",["san-felipe-visit","palenque","wall-sunset"],["Restaurante Espíritu Santo","Celele"],"Palenque and the fortress on one day is too much. Pick one."],
["2027-01-17","","",[],[],"The airport is 10–15 minutes from the old town."]],
trek: [
["2026-12-31","2027-01-07","medellin",["candelaria-walk","cocora-loop","hot-springs","riosucio-carnival","penol"],[],"See the main route for these days."],
["2027-01-08","","santa-marta",["comuna-13"],[],"Pack your trek bag tonight."],
["2027-01-09","","",["lost-city"],[],"Nights 1 to 3 are in camps, included in the price."],
["2027-01-10","","",[],[],"The longest day. Start at 5:00."],
["2027-01-11","","",[],[],"Go up early, before the heat."],
["2027-01-12","","tayrona",[],[],"Ask the operator to bring your big bag to Tayrona."],
["2027-01-13","","santa-marta",["tayrona-walk"],[],"Yellow fever certificate at the gate."],
["2027-01-14","","santa-marta",["taganga-walk"],[],""],
["2027-01-15","","cartagena",["wall-sunset"],["Celele"],"Travel by daylight."],
["2027-01-16","2027-01-17","cartagena",["san-felipe-visit","cartagena-walk"],["La Cocina de Pepina"],""]],
two: [
["2027-01-18","2027-01-22","quito",["quito-walk","basilica-towers","brutalist-quito","teleferiqo"],["Nuema","Mercado Central","Las Corvinas de Don Jimmy"],"Two slow days first, for the altitude."],
["2027-01-23","2027-01-24","otavalo",["otavalo-market","cuicocha-rim"],[],"Sleep in Otavalo on the 22nd too, if you want the market at dawn."],
["2027-01-25","","cotopaxi",["cotopaxi-refuge"],[],"The cone is clearest at sunrise."],
["2027-01-26","2027-01-28","quilotoa",["quilotoa-loop","quilotoa-day"],[],"Ask your inn about landslides before setting off."],
["2027-01-29","2027-02-03","cuenca",["cajas-route-1","hat-workshop","ingapirca-trip"],["Tiesto's","Café del Museo"],"Keep Cajas for the driest day."],
["2027-02-04","2027-02-05","barranquilla",[],[],"Two flights or more. Do not plan anything else."],
["2027-02-06","2027-02-09","barranquilla",["battle-of-flowers","gran-parada"],["Manuel"],"Carry almost nothing at the parades."],
["2027-02-10","2027-02-15","santa-marta",["lost-city","taganga-walk"],[],"Decide 48 hours before, once you know how the area is."],
["2027-02-16","2027-02-17","tayrona",["tayrona-walk"],[],"At the gate before 7:00."],
["2027-02-18","2027-02-19","bogota",["salmona-tour"],["El Chato"],"Book the tour for Friday the 19th."],
["2027-02-20","2027-02-22","villa-de-leyva",["casa-terracota"],[],"The first two days are a weekend, so it will be lively."],
["2027-02-23","","bogota",["salt-cathedral"],[],"Book the car in Villa de Leyva two days before."],
["2027-02-24","","",[],[],"Be at the airport three hours before the flight."]]
};
const FACTS = {
four:{start:"Bogotá",end:"Cartagena",people:4,effort:2,flights:3,ph:"cocora",for:["You like buildings as much as hikes","You want a real carnival, not a show","You would rather sleep on an island than visit it"],not:"Two early starts and a hot canyon walk. Skip the canyon and it becomes easy."},
trek:{start:"Bogotá",end:"Cartagena",people:4,effort:3,flights:2,ph:"ciudad-perdida",for:["Ciudad Perdida is the reason you came","You are happy walking 6–8 hours a day in heat","You can change plans at short notice"],not:"No spare days, and the area had an armed strike this autumn. Confirm with the operator."},
two:{start:"Quito",end:"Bogotá",people:2,effort:3,flights:7,ph:"quilotoa",for:["You have time and like to move slowly","You want high mountains, then the sea","You can decide late, when the roads are clear"],not:"Several days above 3,000 metres, in a wet season. Keep the bookings changeable."}
};

// Checklist: id, text, date, link
const TODO = [
["vax","Yellow fever vaccine, at least 10 days before the parks","2026-12-30","#tayrona"],
["nye","Reserve dinner in Bogotá for New Year's Eve","2026-12-23","#eat"],
["celele","Reserve Celele for 15 or 16 January","2026-12-23","#eat"],
["chato","Reserve El Chato in Bogotá","2026-12-23","#eat"],
["flights","Flights: Bogotá–Pereira, Medellín–Bucaramanga, Bucaramanga–Cartagena","2026-12-23",""],
["bari","Beds in Barichara, 9–12 January (holiday weekend)","2026-12-23","#barichara"],
["coffee","Beds near Santa Rosa, 3–6 January","2026-12-24","#santa-rosa"],
["rosario","Island hotel and boat, 13–15 January","2026-12-26","#rosario"],
["driver","Car with driver, Santa Rosa to Medellín through Riosucio, 6 January","2026-12-30","#riosucio"],
["seats","Carnival grandstand seats, only through TuBoleta: some stands are already sold out","2026-12-23","#barranquilla"],
["carnival","Room in Barranquilla, 4–10 February","2026-12-31","#barranquilla"],
["insurance","Insurance: Colombia and Ecuador, trekking, altitude, evacuation","2026-12-31",""],
["ecuador","Decide on Ecuador: check roads and advice","2027-01-14","https://estadovias.ec/"],
["salmona","Book the Salmona tour for Friday 19 February","2027-01-31","#bogota"],
["checkmig","Fill in Check-Mig for Colombia, 72 hours to 1 hour before each arrival","2026-12-29","https://www.migracioncolombia.gov.co/"],
["teyuna","Book the Lost City, 11–14 February: fewer places a day since April 2026. Ask in writing if it is open","2026-12-29","#ciudad-perdida"],
["trek","Last check on the Lost City: is the area calm?","2027-02-08","#ciudad-perdida"]
];
const PACK = {
"Papers":["Passport, and a photo of it on your phone","Yellow fever certificate","Insurance policy and emergency number","Proof of onward travel","Bank cards from two different banks, and some US dollars for Ecuador"],
"Hiking":["Boots or trail shoes, already worn in","Light rain jacket","Warm layer and hat for Quito, Cotopaxi and Cocora","Small backpack with a rain cover","Water bottle and purification tablets","Head torch","Walking poles, if you use them"],
"Heat and sea":["Swimsuit and quick towel","High-factor sunscreen","Insect repellent","Sandals that can get wet","Long, light trousers and sleeves for the jungle","Dry bag for the boats"],
"Health":["Your own medicines, in the original boxes","Rehydration salts","Plasters and blister pads","Altitude advice from your doctor"],
"Useful":["Power adapter: types A and B in both countries","Power bank","Small padlock","Earplugs, for Getsemaní and roosters"]
};
const SAY = [
["How much is it?","¿Cuánto cuesta?"],["The bill, please.","La cuenta, por favor."],["Is this road safe today?","¿Está segura esta vía hoy?"],["Is the road open?","¿Está abierta la vía?"],["Is it better to go by bus or by plane?","¿Es mejor ir en bus o en avión?"],["Can you call me a taxi, please?","¿Me puede pedir un taxi, por favor?"],["The set lunch, please.","El menú del día, por favor."],["I do not eat meat.","No como carne."],["I am allergic to…","Soy alérgico a… / Soy alérgica a…"],["I need a doctor.","Necesito un médico."],["I feel sick from the altitude.","Me siento mal por la altura."],["Leave me alone, thank you.","No, gracias. Déjeme tranquilo."]
];

// The whole trip is the first part with friends plus the second part for two. Change the parts, and this follows.
{ const { four, two, trek } = ROUTES; for (const k in ROUTES) delete ROUTES[k];
  Object.assign(ROUTES, { all: { n: "Two months, two countries", s: "The whole trip", d: "31 December – 24 February", note: "With friends from Bogotá to the Caribbean. Then the two of us: Ecuador's volcanoes, Carnival, the Sierra Nevada, and Bogotá again.", days: [...four.days, ...two.days] },
    four: { ...four, s: "With friends" }, two: { ...two, s: "Just the two of us" }, trek: { ...trek, s: "January with the Lost City" } });
  DAY.all = [...DAY.four, ...DAY.two];
  FACTS.all = { start: "Bogotá", end: "Bogotá", people: 2, effort: 3, flights: FACTS.four.flights + FACTS.two.flights, ph: "cotopaxi", for: ["You want brick, earth, gold and concrete in one trip", "You like to walk high, then rest by the sea", "You can change plans when a road or a mountain says no"], not: "Fifty-six days of moving is tiring. Keep the free days in Cuenca, on the islands and in Villa de Leyva really free." }; }

// The whole trip in chapters: name, first day in the list, number of people, photo
const CHAPTERS = [
["Brick at 2,600 metres", 0, 4, "bogota"],
["Coffee, a devil and Medellín", 3, 4, "cocora"],
["Earth and canyon", 9, 4, "barichara"],
["Cartagena and the islands", 12, 4, "cartagena"],
["Quito and the volcanoes", 18, 2, "cotopaxi"],
["Cuenca and the lakes", 29, 2, "cuenca"],
["Carnival", 35, 2, "barranquilla"],
["Sierra Nevada and Tayrona", 41, 2, "ciudad-perdida"],
["Brick, clay and salt", 49, 2, "villa-de-leyva"]
];
