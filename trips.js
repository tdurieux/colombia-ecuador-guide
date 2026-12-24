// Things to do: id, title, place, type, hours, effort (1 easy, 2 moderate, 3 hard), price in US dollars per person
// (null = not known), price as published, book ahead (1 = yes), text, meeting point, source
const DO = [
["salmona-tour","Salmona architecture tour","bogota","Architecture",9,1,null,"COP 728,000–960,000 per group",1,"All the major buildings in one day, with the foundation that keeps the architect's archive. Weekdays only.","Arrange with the foundation","https://www.fundacionrogeliosalmona.org/visitas-guiadas-recorridos-1-5-pers/obra-completa"],
["candelaria-walk","Old Bogotá and the Gold Museum","bogota","Culture",4,1,2,"Gold Museum COP 21,000",0,"García Márquez centre, Plaza de Bolívar and the colonial streets, ending with the gold.","Plaza de Bolívar","https://www.banrepcultural.org/bogota/museo-del-oro"],
["monserrate","Monserrate at sunset","bogota","Views",2,1,12,"COP 35,000 return (2026)",0,"The audio walk describes sunset. For the shared trip try a clear morning by funicular or cable car.","Lower station, Carrera 2 Este","https://monserrate.co/es/horarios-y-tarifas/"],
["salt-cathedral","Zipaquirá Salt Cathedral","zipaquira","Architecture",5,1,38,"COP 125,000",1,"A nave as tall as a real cathedral, 180 metres underground.","Parque de la Sal, Zipaquirá","https://bogotaturismo.com/catedral-de-sal-zipaquira-precios-como-llegar/"],
["cocora-loop","Cocora Valley full loop","cocora","Hike",6,2,18,"About COP 60,000 at the gates, cash",0,"River, swinging bridges, hummingbirds, then the wax palms. 12–15 km.","Jeeps leave from Salento square",""],
["coffee-farm","Coffee farm visit","salento","Food",2,1,null,"COP 70,000",0,"Pick, pulp, dry, roast and drink, near Salento.","Finca El Ocaso, near Salento","https://web.fincaelocasosalento.com/coffee-tour-tradicional/"],
["hot-springs","A day at San Vicente hot springs","santa-rosa","Relax",7,1,27,"from COP 90,000",1,"Pools, steam cabins and a warm river in cloud forest.","San Vicente Reserva Termal","https://termalessanvicente-asoaturquindio.com/"],
["riosucio-carnival","The Devil's last day","riosucio","Festival",4,1,0,"Free",0,"The calabash parade at 10:00 on 6 January, with guarapo in the square. Next one in 2029.","Parque de La Candelaria, Riosucio","https://www.infobae.com/colombia/2026/12/11/riosucio-caldas-se-prepara-para-seis-dias-de-cuadrillas-rituales-y-la-entrada-del-diablo-del-carnaval-esta-es-la-programacion-de-su-fiesta-bianual/"],
["comuna-13","Comuna 13 with a local guide","medellin","Culture",4,1,19,"from $19",1,"Escalators, murals, street food and a cable car, with someone who grew up there.","San Javier metro station","https://www.getyourguide.com/colombia-l168994/guided-tours-tc1144/"],
["metrocable","Cable car to Parque Arví","medellin","Views",4,1,null,"Metro ticket plus the Arví cable car",0,"Over the rooftops of the hillside districts, then into the forest.","Acevedo metro station",""],
["penol","Climb the Peñol rock","guatape","Hike",8,2,9,"COP 30,000–35,000, cash",0,"About 740 steps, then lunch and painted houses in Guatapé.","North bus terminal, Medellín","https://www.exoticca.com/es/blog/piedra-del-penol/"],
["camino-real","Camino Real to Guane","barichara","Hike",3,1,0,"Free",0,"An old stone path between two villages, about 5.5 km and mostly downhill.","Calle 1a and Carrera 10, Barichara",""],
["earth-workshops","Barichara craft workshops","barichara","Architecture",2,1,null,"Donation or small fee",0,"Rammed earth, stone, paper from the fique plant.","Fundación Escuela Taller",""],
["chicamocha-hike","Down into Chicamocha canyon","chicamocha","Hike",7,3,null,"Ask your hotel for a guide",1,"From Los Santos to the near-empty village of Jordán, 885 metres lower. Hot, with no shade. Sleep near Los Santos the night before.","Los Santos",""],
["chicamocha-park","Chicamocha park and cable car","chicamocha","Views",6,1,null,"COP 105,000 with the cable car (2026)",0,"Over the canyon and back by cable car, with viewpoints on the rim.","Parque Nacional del Chicamocha","https://parquesdesantander.com/"],
["cartagena-walk","Old town and Getsemaní walk","cartagena","Culture",3,1,null,"Tip the guide",1,"Beyond Colombia’s English walk covers the walled city and Getsemaní. Meet at Botero’s sculpture for the 10:00 tour.","Plaza Santo Domingo","https://www.beyondcolombia.com/tours/free-walking-tour-cartagena-getsemani/"],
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
["teleferiqo","TelefériQo cable car","quito","Views",3,2,null,"$9",0,"To 3,947 metres. Leave it until day three.","TelefériQo base station","https://teleferico.com.ec/horarios-y-tarifas/"],
["otavalo-market","Otavalo Saturday market","otavalo","Culture",4,1,0,"Free",0,"The great Andean textile market. Go early.","Plaza de los Ponchos","https://quitotrips.com/otavalo-ecuador/"],
["cuicocha-rim","Cuicocha crater rim","otavalo","Hike",5,2,null,"Free or small fee",0,"All the way around a volcanic lake, at over 3,000 metres.","Cuicocha visitor centre",""],
["cotopaxi-refuge","Cotopaxi refuge","cotopaxi","Hike",9,3,null,"Shared tours from $73",1,"Loose sand and thin air to about 4,860 metres, then the lagoon.","Day tour from Quito","https://naturegalapagos.com/ecuador-tours/quito-tours/"],
["quilotoa-loop","Quilotoa Loop","quilotoa","Hike",72,3,null,"Pay for beds and meals",1,"Three days from village to village, ending at the crater lake.","Latacunga bus terminal","https://wheelytyred.com/south-america/ecuador/best-places-to-stay-in-quilotoa-independent-loop-accommodation-guide/"],
["quilotoa-day","Quilotoa in a day","quilotoa","Hike",12,2,67,"$67",1,"Market, canyon and crater with a group. For if the trail is too wet.","Pick-up in Quito","https://naturegalapagos.com/ecuador-tours/quito-tours/"],
["hat-workshop","Panama hat workshop","cuenca","Culture",1,1,0,"Museum $1",0,"See toquilla straw become a hat.","Calle Larga, Cuenca",""],
["cajas-route-1","Cajas, Route 1","cajas","Hike",4,2,null,"Guide required if you do not know the trails",0,"Lakes, moorland and paper-barked trees at almost 4,000 metres.","Toreadora visitor centre",""],
["ingapirca-trip","Ingapirca sun temple","ingapirca","Architecture",6,1,2,"$2",1,"The curved Inca wall. Closed Monday and Tuesday.","Day trip from Cuenca",""]
];

// Allow for connections through Bogotá in the flight budget.
const FACTS = {
four:{start:"Bogotá",end:"Cartagena",people:4,effort:2,flights:3,ph:"cocora",for:["You want the coffee hills and the Caribbean in one trip","You like walking through cities with a local guide","You want two nights on an island"],not:"Take the short palm trail in wet weather. Guatapé is a full day out."},
two:{start:"Cartagena",end:"Bogotá",people:2,effort:2,flights:8,ph:"quilotoa",for:["You like Andean markets and architecture","You want flexibility around the mountain weather","You prefer a daylight drive through Santander"],not:"Check roads before each mountain trip and skip Carnival if advice to avoid crowds persists."},
trek:{start:"Barranquilla",end:"Bogotá",people:2,effort:3,flights:1,ph:"ciudad-perdida",for:["You prefer four days on the trail to Barichara","You can walk for hours in heat and humidity"],not:"An alternative for two only. Confirm safety, insurance and park access before changing the inland route."}
};
FACTS.all = {start:"Bogotá",end:"Bogotá",people:2,effort:2,flights:FACTS.four.flights + FACTS.two.flights,ph:"cocora",for:["Four travel together until 17 January","Two fly to Ecuador and back, then travel through Santander","You enjoy architecture, walks and local food"],not:"Leave room for rough seas and changes to mountain roads. The Sierra trek is a separate alternative."};

// The optional fifth field identifies tasks specific to one part of the trip.
const TODO = [
["health","Ask a travel clinic about yellow fever now. Check park rules and the ten-day lead time.","2026-12-23","#rosario"],
["nye","Reserve dinner in Chapinero for New Year’s Eve","2026-12-23","#eat/bogota","four"],
["air4","Check Bogotá–Pereira, Pereira–Medellín (EOH) and Medellín (MDE)–Cartagena for four","2026-12-23","#trip-four","four"],
["salento","Reserve Salento 3–7 January and Medellín 7–11 January for four","2026-12-23","#salento","four"],
["coast","Cartagena for four on 11–13 and 15–17 January, then one room for two on the 17th","2026-12-23","#cartagena","four"],
["rosario","Island hotel and return boat, 13–15 January","2026-12-26","#rosario","four"],
["andes","Check flights to Ecuador on 18 January and back on 4 February. Book Latacunga, Cuenca and both Quito airport stays.","2026-12-26","#trip-two","two"],
["reserve","Hold cancellable Barranquilla rooms for 4–10 February","2026-12-26","#barranquilla","two"],
["insurance","Check altitude, trekking, evacuation and disruption cover","2026-12-28","#plan"],
["checkmig","Check Colombia entry formalities for arrival on 31 December","2026-12-29","https://www.migracioncolombia.gov.co/","four"],
["finca","Arrange the 5 January finca tour and afternoon driver to Filandia","2026-12-30","#coffee-farm","four"],
["guatape-bus","Check the early Guatapé bus for four and how to secure the return","2027-01-05","https://www.sotrasanvicente.com/guatape/","four"],
["cartagena-tour","Confirm the 10:00 Cartagena walk for four on 12 January","2027-01-05","https://www.beyondcolombia.com/tours/free-walking-tour-cartagena-getsemani/","four"],
["ecuador","Review Ecuador travel advice and road access. Pack US dollars for Ecuador.","2027-01-14","https://www.ecu911.gob.ec/consulta-de-vias/","two"],
["santander","Arrange Bucaramanga, the canyon driver and the onward car to Villa de Leyva","2027-01-16","#barichara","two"],
["ingapirca","Reserve Ingapirca for Sunday 31 January","2027-01-24","#ingapirca","two"],
["carnival-check","Decide on Carnival. If crowd warnings persist, extend Cuenca and Quito or use Bogotá.","2027-01-31","#trip-two","two"],
["salmona23","Reserve the Salmona tour for Tuesday 23 February","2027-01-31","#salmona-tour","two"],
["reentry","Check Colombia entry formalities for the return from Ecuador","2027-01-31","https://www.migracioncolombia.gov.co/","two"],
["sierra","Only for the trek alternative, reconfirm access, security and refunds","2027-02-08","#trip-trek","trek"],
["canyon","Check Pescadero and water supply in Barichara","2027-02-10","#chicamocha","two"]
];
const tasksFor = route => TODO.filter(t => !t[4] || !["four", "two", "trek"].includes(route) || t[4] === route);
const PACK = {
"Papers":["Passport, and a photo of it on your phone","Yellow fever certificate","Insurance policy and emergency number","Proof of onward travel","Bank cards from two different banks"],
"Hiking":["Boots or trail shoes, already worn in","Light rain jacket","Warm layer and hat for the mountains","Small backpack with a rain cover","Water bottle and purification tablets","Head torch","Walking poles, if you use them"],
"Heat and sea":["Swimsuit and quick towel","High-factor sunscreen","Insect repellent","Sandals that can get wet","Long, light trousers and sleeves for the jungle","Dry bag for the boats"],
"Health":["Your own medicines, in the original boxes","Rehydration salts","Plasters and blister pads","Altitude advice from your doctor"],
"Useful":["For buses, pack a warm layer, water and a snack in your hand luggage","Power adapter: types A and B in both countries","Power bank","Small padlock","Earplugs, for Getsemaní and roosters"]
};
const SAY = [
["How much is it?","¿Cuánto cuesta?"],["The bill, please.","La cuenta, por favor."],["Is this road safe today?","¿Está segura esta vía hoy?"],["Is the road open?","¿Está abierta la vía?"],["Is it better to go by bus or by plane?","¿Es mejor ir en bus o en avión?"],["Can you call me a taxi, please?","¿Me puede pedir un taxi, por favor?"],["The set lunch, please.","El menú del día, por favor."],["I do not eat meat.","No como carne."],["I am allergic to…","Soy alérgico a… / Soy alérgica a…"],["I need a doctor.","Necesito un médico."],["I feel sick from the altitude.","Me siento mal por la altura."],["Leave me alone, thank you.","No, gracias. Déjeme tranquilo."]
];
