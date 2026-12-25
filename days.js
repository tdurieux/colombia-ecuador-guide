// Four arrive on 31 December, a fifth joins on 1 January, and two continue after 17 January.
const peopleOn = date => date < "2027-01-01" ? 4 : date < "2027-01-18" ? 5 : 2;
// Beds follow the night: only the pair sleeps in Cartagena on the 17th.
const sleepersOn = date => date === "2027-01-17" ? 2 : peopleOn(date);
// One row per date for the planner, trip tabs, atlas, calendar and booklet.
// [date, visit, title, sleep, activities, meals, note, travel, alternatives]
const DAYS = [
["2026-12-31","bogota","New Year’s Eve in La Candelaria","bogota",[],[],"Casa Villalba is booked for four nights. Reserve dinner nearby and buy food for tomorrow, when most shops are closed.","Van or two taxis from the airport, about 35 min",[]],
["2027-01-01","bogota","A gentle walk through Chapinero","bogota",[],["Herbívoro"],"The fifth traveller joins today. The old town empties on New Year’s Day, so take a taxi north and be back before dark. Start around Calle 67 in Quinta Camacho. Keep it short at altitude. Save El Virrey and Parque de la 93 for another day if holiday closures or tiredness get in the way.","Two taxis or a larger car, then on foot",[]],
["2027-01-02","bogota","Museo Botero and La Candelaria","bogota",[],["La Tierrita del Berriondo","Mesa Franca"],"Try Monserrate early only in clear weather if everyone feels well. Skip the hill if the queue threatens the free Museo Botero visit. Keep to busy streets. After dark, take a car door to door.","Funicular or cable car, taxi and walking",[]],
["2027-01-03","bogota","Gold and the Usaquén flea market","bogota",[],["Catación Pública"],"The Gold Museum is free on Sundays. The flea market runs on Sundays from 9:00 to about 17:30. Ride back before dark and pack for the morning flight.","On foot to the museum, then two taxis to Usaquén, 45 min or more each way",[]],
["2027-01-04","salento","Into the coffee hills","salento",[],[],"Book a van with room for five and luggage. Stay in Salento all three nights, close to the morning jeeps.","Fly Bogotá to Pereira, then 1 h by car. Allow 5–6 h total",[]],
["2027-01-05","cocora","Wax palms and the hummingbirds at Acaime","salento",["cocora-loop"],["Etnia Arte y Sabor"],"Allow 4–5 h for the forest loop or 5–7 h with the Acaime spur and a hot drink. Check the trail locally. In mud, take the short palm path or swap this day with the 6th.","Willys jeep from Salento around 07:00, 30 min each way",[]],
["2027-01-06","filandia","Coffee at El Ocaso and basketry in Filandia","salento",["coffee-farm"],["Helena Adentro"],"Visit the finca near Salento first. Have lunch in Filandia and return before dark. If rain spoiled Cocora yesterday, go today instead. The hot springs at Santa Rosa take the whole day and would replace this one.","Car to Filandia, 45–60 min each way",["cocora","santa-rosa"]],
["2027-01-07","medellin","From Salento to Laureles","medellin",[],[],"Check the baggage allowance and airport codes. If the flight does not work, take a daylight bus or driver from Salento and allow 6–8 h. Save the café walk for another day if delayed.","Car to Pereira and flight to Olaya Herrera (EOH), 4–5 h total",[]],
["2027-01-08","guatape","By bus to El Peñol and Guatapé","medellin",["penol"],[],"Arrive early at Terminal del Norte, counter 14. Ask for La Piedra and secure a mid-afternoon return. Pack water, a snack and a warm layer. Skip the boat if the bus is late.","Sotrasanvicente bus, 2–3 h each way. COP 25,000 each way per person at last check.",[]],
["2027-01-09","medellin","Comuna 13, the cable car and Provenza","medellin",["comuna-13"],["Mondongo's","Sambombi"],"Stay with a neighbourhood guide around Comuna 13. Ride Line J if operating. For a night out, go together to Provenza and arrange the ride home. Stay in Laureles for a quieter evening.","Metro, Metrocable and a booked car for dinner",[]],
["2027-01-10","medellin","Botero and the Botanical Garden","medellin",[],[],"Visit Plaza Botero in daylight. Museo de Antioquia opens at 10:00 on Sundays. Leave the afternoon flexible.","Metro or taxi",[]],
["2027-01-11","cartagena","Straight to the Caribbean","cartagena",["wall-sunset"],[],"Reyes is a public holiday. Allow extra time for José María Córdova airport. Walk the walls at sunset if on time.","Direct flight Medellín (MDE) to Cartagena (CTG), 5–6 h total",[]],
["2027-01-12","cartagena","Cartagena’s walled city and Getsemaní","cartagena",["cartagena-walk"],["La Cocina de Pepina"],"Confirm the 10:00 English walk with Beyond Colombia. Meet at the Botero sculpture on Plaza Santo Domingo and bring cash to tip. Ask about enslavement, resistance and the city’s African heritage.","Three hours on foot, then lunch and a shaded break",[]],
["2027-01-13","rosario","Morning launch to Isla Grande","rosario",[],[],"Confirm your hotel’s authorised pier. Leave large bags in Cartagena. If sailings stop, stay on the mainland and consider a guided Palenque visit.","Hotel boat, about 1 h afloat and 2–3 h total",[]],
["2027-01-14","rosario","Reef at first light","rosario",["rosario-snorkel"],[],"Snorkel with a guide if the sea permits. Keep the rest of the day free. The two continuing to Quito should recheck Ecuador travel advice and roads.","",[]],
["2027-01-15","cartagena","Return by boat to Cartagena","cartagena",[],[],"The afternoon crossing can be rough. Keep essentials dry, wear a life jacket and follow the crew’s instructions. Respect port closures. Keep dinner flexible and the 16th free of onward travel.","Boat, about 1 h plus boarding",[]],
["2027-01-16","cartagena","San Felipe and the last dinner together","cartagena",["san-felipe-visit"],["Celele"],"Visit the fort at opening and keep the afternoon free. This is also the spare day for a delayed crossing.","Taxi and on foot",[]],
["2027-01-17","cartagena","Three fly home, two stay in Cartagena","cartagena",[],[],"Three depart from CTG. Allow the airline’s full reporting time. Keep one room for the two continuing to Ecuador tomorrow.","Airport taxi, allow 30–45 min for pickup and traffic",[]],

["2027-01-18","quito","Two fly to Ecuador","quito",[],[],"Fly from Cartagena to Quito with a connection in Bogotá. Book both flights on one ticket. Arrange airport pickup and take two quiet days at 2,850 m.","Fly Cartagena via Bogotá to Quito, 8–11 h total",[]],
["2027-01-19","quito","Plaza Grande to San Francisco","quito",["quito-walk"],["Mercado Central"],"Keep the guided walk short and in daylight.","On foot and by taxi",[]],
["2027-01-20","quito","La Compañía and the Basilica","quito",["basilica-towers"],[],"Skip the towers if still adjusting to the altitude.","Taxi and on foot",[]],
["2027-01-21","quito","Guayasamín and modern Quito","quito",["brutalist-quito"],[],"Only consider the TelefériQo if well acclimatised and skies are clear.","Prearranged taxi",[]],
["2027-01-22","otavalo","North before market day","otavalo",[],[],"Arrive in daylight and sleep near Plaza de Ponchos for an early start.","Bus or car from Quito, 2–3 h",[]],
["2027-01-23","otavalo","Saturday market and Peguche weavers","otavalo",["otavalo-market"],[],"Browse early, then arrange a visit with a weaving family.","On foot and by taxi",[]],
["2027-01-24","otavalo","Cuicocha, then back to Quito","quito",[],[],"Take a short viewpoint walk instead of the full rim. Return to Quito before dark.","Driver via Cuicocha, 3–4 h on the road",[]],
["2027-01-25","cotopaxi","Cotopaxi’s lagoon on the way south","latacunga",[],[],"Check the park and road before leaving Quito. Choose Limpiopungo if clear and skip the high refuge. Sleep lower in Latacunga.","Guided transfer, 7–9 h with stops",[]],
["2027-01-26","quilotoa","Quilotoa from the rim","latacunga",[],[],"Check for slides with a local guide. Stay on the rim and return in daylight. Keep tomorrow free if today is wet.","Car from Latacunga, 2–3 h each way",[]],
["2027-01-27","latacunga","A spare day in the highlands","latacunga",[],[],"Use the best weather for Quilotoa. If dry, arrange a village walk with pickup. Otherwise rest or move north early.","Local driver if needed",["quilotoa"]],
["2027-01-28","tababela","North to Quito airport","tababela",[],[],"Stay in Tababela near the terminal to protect tomorrow’s flight. Confirm the hotel shuttle. Saquisilí market is on Thursday, near the road north. Go before 10:00.","Car from Latacunga, 2–3 h",[]],
["2027-01-29","cuenca","Along the Tomebamba","cuenca",[],["Tiesto's"],"A slow afternoon on the river after the flight.","Fly Quito to Cuenca, 55 min in the air and 3–4 h total",[]],
["2027-01-30","cuenca","The cathedral and a toquilla hat workshop","cuenca",["hat-workshop"],["Mercado 10 de Agosto"],"Leave time for the markets between the cathedral and the river.","On foot",[]],
["2027-01-31","ingapirca","Sunday at the sun temple","cuenca",["ingapirca-trip"],[],"Reserve the visit and check the road. Decide whether to attend Carnival before changing hotels or buying seats.","Car from Cuenca, about 2 h each way",[]],
["2027-02-01","cajas","Lakes in the páramo","cuenca",["cajas-route-1"],[],"Check park access and the road from Cuenca. Use a guide and swap with tomorrow for better weather.","Car, about 1 h each way",[]],
["2027-02-02","cuenca","Pumapungo and a free afternoon","cuenca",[],[],"If the road to Cajas is closed, stay in the city.","On foot",[]],
["2027-02-03","tababela","A night by Quito airport","tababela",[],[],"Fly early to allow for disruption. If skipping Carnival, stay in Cuenca through the 6th and fly to Quito on the 7th.","Fly Cuenca to Quito, then hotel shuttle",[]],

["2027-02-04","barranquilla","Fly back to Colombia","barranquilla",[],[],"Connect in Bogotá for Barranquilla if attending Carnival, or compare the cheaper way through Medellín on the Transport page. If advice to avoid crowds persists, skip Carnival. Extend Cuenca and Quito or use Bogotá, then fly to Bucaramanga on the 11th.","Fly Quito via Bogotá on one ticket, 8–11 h total",[]],
["2027-02-05","barranquilla","A day in reserve","barranquilla",[],["Manuel"],"Rest after the journey. Check the gate on your tickets and agree on a meeting point.","",[]],
["2027-02-06","barranquilla","Battle of Flowers","barranquilla",["battle-of-flowers"],[],"Vía 40 at 11:00 if attending. Choose shade and carry little.","",[]],
["2027-02-07","barranquilla","Gran Parada de Tradición","barranquilla",["gran-parada"],[],"The traditional dances start at noon. Pick this parade if choosing only one.","",[]],
["2027-02-08","barranquilla","Rest or the comparsas","barranquilla",[],[],"For the optional Lost City trip, check insurance, security, access and refund terms today.","",[]],
["2027-02-09","barranquilla","Last day of Carnival","barranquilla",[],[],"Joselito’s mock funeral is at 15:00. Tomorrow is free, so there is no need to pack tonight.","",[]],
["2027-02-10","barranquilla","A slow day after Carnival","barranquilla",[],[],"Everyone flies out today and fares are high, so stay one more night. Check in for tomorrow’s flight and add your bags online.","",[]],
["2027-02-11","bucaramanga","An evening flight to Bucaramanga","bucaramanga",[],[],"Leave your bags at the hotel after check-out and set off for the airport around 16:30. Check the Pescadero road and the water supply in Barichara before tomorrow’s drive.","Fly direct to Bucaramanga (BGA) around 19:15, 1 h 10 in the air",[]],
["2027-02-12","chicamocha","Through Chicamocha to Barichara","barichara",[],[],"Stop for a canyon view. The whole park takes another 5–6 h. If the road is disrupted, fly to Bogotá and extend Villa de Leyva.","Morning driver, 3–4 h plus stops",[]],
["2027-02-13","barichara","Churches, paper and rammed earth","barichara",["earth-workshops"],["Elvia Cocina Local"],"Reserve a paper or building workshop in advance.","On foot",[]],
["2027-02-14","barichara","Camino Real to Guane","barichara",["camino-real"],["Shambalá"],"Leave early, carry water and return by local bus or taxi. Confirm tomorrow’s driver and the road via Barbosa.","Walk 2–3 h downhill, then ride back",[]],
["2027-02-15","villa-de-leyva","South to Villa de Leyva","villa-de-leyva",[],[],"Start in daylight and keep the evening free. No return to Bucaramanga.","One-way driver via San Gil and Barbosa, 5–7 h",[]],
["2027-02-16","villa-de-leyva","Casa Terracota and Ráquira pottery","villa-de-leyva",["casa-terracota"],[],"Arrange a workshop and return driver ahead of time.","Local car",[]],
["2027-02-17","villa-de-leyva","First light on Plaza Mayor","villa-de-leyva",[],[],"Walk the whitewashed streets before the day visitors arrive.","On foot",[]],
["2027-02-18","villa-de-leyva","A quiet day in the countryside","villa-de-leyva",[],[],"Check the road south. Return to Bogotá early if conditions look uncertain.","",[]],
["2027-02-19","bogota","Back to Bogotá","bogota",[],[],"Travel in the morning. Keep the first evening quiet.","Car or bus, 4–5 h with traffic",[]],
["2027-02-20","bogota","Goldwork and the stories behind it","bogota",["candelaria-walk"],[],"Give the Gold Museum a full morning now that the pair are back in Bogotá. Check gallery access before setting out. If closed, walk the historic centre by daylight.","Taxi and on foot",[]],
["2027-02-21","bogota","Market morning and a long lunch","bogota",[],["Plaza de La Perseverancia"],"If the pair missed Monserrate in January, try an early ride only in clear weather with a short queue. Otherwise start at La Perseverancia and leave the afternoon free.","Taxi and optional funicular or cable car",[]],
["2027-02-22","zipaquira","A day underground, or a day off","bogota",["salt-cathedral"],[],"Zipaquirá is optional. Skip it if you need a rest.","Car from Bogotá, 5–7 h return including the visit",[]],
["2027-02-23","bogota","A full day with Rogelio Salmona","bogota",["salmona-tour"],["El Chato"],"Reserve the foundation’s weekday tour for 09:00–18:00. For a shorter day, pair Torres del Parque with Virgilio Barco Library.","Guided city circuit",[]],
["2027-02-24","bogota","Home from Bogotá","",[],[],"Keep the day clear. Aim to reach El Dorado three hours before departure or earlier if the airline requests it.","Allow 60–90 min to BOG",[]]
];

// The Sierra itinerary replaces the inland finish for two, beginning in Barranquilla.
const TREK_DAYS = [
["2027-02-10","santa-marta","To Santa Marta for the briefing","santa-marta",[],[],"Only go with confirmed access, insurance and an authorised operator.","Daytime van from Barranquilla, 2–3 h plus pickup"],
["2027-02-11","ciudad-perdida","Into the foothills","ciudad-perdida",["lost-city"],[],"Three nights in camps with the group.","4×4 and on foot"],
["2027-02-12","ciudad-perdida","Through the river valley","ciudad-perdida",[],[],"Follow the guide at river crossings.","On foot"],
["2027-02-13","ciudad-perdida","Teyuna and the terraces","ciudad-perdida",[],[],"Start early for the climb.","On foot"],
["2027-02-14","ciudad-perdida","Out to the coast","santa-marta",[],[],"No onward connections today.","Walk and 4×4"],
["2027-02-15","santa-marta","Rest and laundry","santa-marta",[],[],"Confirm park opening, entry and visitor insurance before leaving town.",""],
["2027-02-16","tayrona","Tayrona if open","santa-marta",["tayrona-walk"],[],"The 2027 reopening is unconfirmed. Visit once on the 16th or 17th, returning to Santa Marta.","Car, 1–1½ h each way"],
["2027-02-17","santa-marta","A spare day on the coast","santa-marta",[],[],"If the park stays closed, consider flying inland early.",""],
["2027-02-18","bogota","Fly back to Bogotá","bogota",[],[],"Leave extra time for the airport.","Flight from Santa Marta"],
["2027-02-19","bogota","An easy day at altitude","bogota",[],[],"Rest before travelling north.",""],
["2027-02-20","villa-de-leyva","North to Villa de Leyva","villa-de-leyva",[],[],"Take the morning bus.","Bus or car, 4–5 h"],
["2027-02-21","villa-de-leyva","Clay and cobbled streets","villa-de-leyva",["casa-terracota"],[],"Visit Casa Terracota.","On foot and by taxi"],
["2027-02-22","bogota","Return to Bogotá","bogota",[],[],"Come back in daylight.","Bus or car, 4–5 h"],
...DAYS.slice(-2)
];

const ROUTES = {}, DAY = {};
function addRoute(key, n, s, d, note, rows) {
  const format = new Intl.DateTimeFormat("en-GB", { weekday:"short", day:"numeric", month:"short" });
  ROUTES[key] = { n, s, d, note, days: rows.map(([date, id, title, sleep, , , , travel]) =>
    [format.format(new Date(date + "T12:00")).replace(",", ""), title, [id], "", travel]) };
  DAY[key] = rows.map(([date, id, title, sleep, activities, meals, tip]) =>
    [date, "", sleep, activities, meals, tip, id + "|" + date]);
}
const split = DAYS.findIndex(d => d[0] === "2027-01-18");
addRoute("all","Two months, two countries","The whole trip","31 December – 24 February","Four arrive on 31 December and a fifth joins on 1 January. Everyone stays in Colombia until three fly home from Cartagena on 17 January. The remaining two make one visit to Ecuador, flying in on 18 January and back to Colombia on 4 February.",DAYS);
addRoute("four","Colombia for five","Colombia for five","31 December – 17 January","Four arrive on 31 December and a fifth joins on 1 January. Three fly home from Cartagena on 17 January. The other two stay one more night.",DAYS.slice(0,split));
DAY.four.at(-1)[2] = ""; // The remaining room on the 17th is for the pair only.
addRoute("two","Ecuador and back to Colombia","Extension for two","18 January – 24 February","Only the two staying until 24 February fly to Quito on 18 January. Spend 17 nights in Ecuador, then fly back to Colombia on 4 February. Continue to Barranquilla if conditions allow.",DAYS.slice(split));
addRoute("trek","The Lost City instead of Santander","Lost City alternative","10–24 February","Optional finish for two from Barranquilla. Confirm security and access before replacing the inland route. Tayrona is a conditional day trip.",TREK_DAYS);

ROUTES.two.origin = "cartagena";
ROUTES.trek.origin = "barranquilla";

// Chapters start on a date so a change of destination cannot shift later headings.
// Each title says where you are: it stands alone on the chapter cards. A photo other than the place's own comes last.
const CHAPTERS = [
["New Year in Bogotá","2026-12-31",5,"bogota"],
["Salento and the coffee hills","2027-01-04",5,"cocora"],
["Medellín and Guatapé","2027-01-07",5,"medellin"],
["Cartagena and Isla Grande","2027-01-11",5,"cartagena"],
["Quito and Otavalo","2027-01-18",2,"quito","quito/1"],
["Cotopaxi and Quilotoa","2027-01-25",2,"cotopaxi"],
["Cuenca and the Cajas lakes","2027-01-29",2,"cuenca"],
["Carnival in Barranquilla","2027-02-04",2,"barranquilla"],
["Barichara and Chicamocha","2027-02-11",2,"barichara"],
["Villa de Leyva","2027-02-15",2,"villa-de-leyva"],
["Last days in Bogotá","2027-02-19",2,"bogota","bogota/7"]
].map(([name,date,who,place,photo]) => [name,DAYS.findIndex(d => d[0] === date),who,place,photo || place]);

// The Lost City alternative has chapters of its own. Indexes count from its first day.
const TREK_CHAPTERS = [
["Hike to the Lost City","2027-02-10",2,"ciudad-perdida"],
["Santa Marta and Tayrona","2027-02-15",2,"tayrona"],
["Bogotá and Villa de Leyva","2027-02-18",2,"villa-de-leyva"]
].map(([name,date,who,photo]) => [name,TREK_DAYS.findIndex(d => d[0] === date),who,photo]);

// One sentence for each day on the Trip page, keyed by place and original date so it follows a day that moves.
const DAY_LINES = {
"bogota|2026-12-31":"Settle into Casa Villalba, stock up on water and grapes, then see in midnight with twelve wishes.",
"bogota|2027-01-01":"Brick houses and leafy side streets in Quinta Camacho, at an easy pace now that all five of you are here.",
"bogota|2027-01-02":"Botero’s portraits, Plaza de Bolívar and the brick curves of the García Márquez centre, then the terraces of Torres del Parque.",
"bogota|2027-01-03":"The Muisca raft in the Gold Museum, then stalls and a coffee tasting in the old village of Usaquén.",
"salento|2027-01-04":"Fly to Pereira, drive into the hills and walk Calle Real to the foot of the lookout.",
"cocora|2027-01-05":"Hanging bridges, hummingbirds if the spur is open, then down through the wax palms.",
"filandia|2027-01-06":"Follow the coffee from cherry to cup at El Ocaso, then meet Filandia’s basket makers.",
"medellin|2027-01-07":"A travel day by way of Pereira, ending with coffee between the two parks of Laureles.",
"guatape|2027-01-08":"Climb the rock for the view over the reservoir, then wander Guatapé’s painted streets and waterfront.",
"medellin|2027-01-09":"Comuna 13 with a guide from the neighbourhood, a ride on the cable car and an evening in Provenza.",
"medellin|2027-01-10":"Botero’s sculptures on the plaza, his paintings in the museum and the timber canopy of the Orquideorama.",
"cartagena|2027-01-11":"Fly to the coast, let the heat pass and walk the ramparts at sunset.",
"cartagena|2027-01-12":"Three hours on foot through the walled city and Getsemaní, and the history of slavery and resistance that shaped them.",
"rosario|2027-01-13":"A boat past the twin forts of Bocachica, a swim off the jetty and glowing plankton after dark.",
"rosario|2027-01-14":"Snorkel before breakfast, read in a hammock, then drift through the mangroves by canoe.",
"cartagena|2027-01-15":"One more swim and a slow breakfast before the afternoon boat back to the city.",
"cartagena|2027-01-16":"The fortress at opening time, a free afternoon and a last dinner for five.",
"cartagena|2027-01-17":"Goodbyes for three of you. The other two get ready for Quito.",
"quito|2027-01-18":"A long day by way of Bogotá, then an early dinner at 2,850 metres.",
"quito|2027-01-19":"Plaza Grande with a local guide, the church of San Francisco and lunch in the market.",
"quito|2027-01-20":"Gold leaf at La Compañía, then the Basilica, and its towers if you feel up to the climb.",
"quito|2027-01-21":"From CIESPAL to the sculptural concrete of La Dolorosa, with an afternoon at Guayasamín’s Capilla del Hombre.",
"otavalo|2027-01-22":"North by road to find the plaza before tomorrow’s market fills it.",
"otavalo|2027-01-23":"Textiles on Plaza de Ponchos early in the morning, then a visit to a weaving family in Peguche.",
"otavalo|2027-01-24":"A short walk above Cuicocha’s crater lake, an early lunch and the road back to Quito.",
"cotopaxi|2027-01-25":"A gentle walk by the Limpiopungo lagoon if the sky is clear, on the way down to Latacunga.",
"quilotoa|2027-01-26":"Stand on the crater rim and watch the lake change colour.",
"latacunga|2027-01-27":"Nothing fixed. A second chance at Quilotoa, a village walk or a rest.",
"tababela|2027-01-28":"A drive north to sleep close to the airport before tomorrow’s flight.",
"cuenca|2027-01-29":"Fly past the volcanoes, see the blue domes of the New Cathedral and stroll along Calle Larga.",
"cuenca|2027-01-30":"The cathedral, the market stalls and a workshop where toquilla straw becomes a hat.",
"ingapirca|2027-01-31":"Through highland pasture to an unhurried hour at the curved Temple of the Sun.",
"cajas|2027-02-01":"Walk from Laguna Toreadora into a grove of papery red trees, then stop for grilled trout.",
"cuenca|2027-02-02":"Inca terraces and an aviary at Pumapungo, then the river path back to the Escalinata.",
"tababela|2027-02-03":"A short flight north and a quiet night near the airport.",
"barranquilla|2027-02-04":"Back to Colombia by way of Bogotá and down to the Caribbean coast.",
"barranquilla|2027-02-05":"The 1920s villas of El Prado, masks and queens’ gowns at the Carnival museum, then a long rest.",
"barranquilla|2027-02-06":"Floats, bands and folklore troupes along Vía 40 in Carnival’s great parade.",
"barranquilla|2027-02-07":"Cumbia, congo, garabato and mapalé from noon, in the parade for traditional dance.",
"barranquilla|2027-02-08":"A slow breakfast, two hours of dance troupes and the riverfront as the wind picks up.",
"barranquilla|2027-02-09":"A quiet day, with the closing festivities if advice allows and you still have the energy.",
"barranquilla|2027-02-10":"Sleep in, then coffee on the patio of the Hotel El Prado once the city has gone quiet.",
"bucaramanga|2027-02-11":"A last lunch on the coast and a short evening flight. The canyon waits for daylight.",
"chicamocha|2027-02-12":"Pause on the canyon rim, then reach Barichara in time for lunch.",
"barichara|2027-02-13":"Sandstone churches, rammed-earth walls and an afternoon paper workshop.",
"barichara|2027-02-14":"Walk the cobbled Camino Real downhill to Guane, then ride back to a free afternoon.",
"villa-de-leyva|2027-02-15":"A long drive by way of San Gil, with late light on Plaza Mayor if you arrive in time.",
"villa-de-leyva|2027-02-16":"A whole house fired as one piece of clay, then an afternoon with a potter in Ráquira.",
"villa-de-leyva|2027-02-17":"Cross Plaza Mayor before the visitors arrive, then take a long lunch off the square.",
"villa-de-leyva|2027-02-18":"A country walk if the tracks are dry, and time to do very little.",
"bogota|2027-02-19":"A quiet day to settle back in at 2,600 metres.",
"bogota|2027-02-20":"A full morning of gold and the Muisca raft, then lunch near Parque Santander.",
"bogota|2027-02-21":"Fruit stalls and a long lunch at La Perseverancia market.",
"zipaquira|2027-02-22":"Follow the Stations of the Cross underground to the great nave of the Salt Cathedral.",
"bogota|2027-02-23":"Salmona’s buildings with the foundation that keeps his archive, then dinner at El Chato.",
"bogota|2027-02-24":"A clear day for the airport and the flight home.",
"santa-marta|2027-02-10":"Along the coast by van for the briefing before the trek.",
"ciudad-perdida|2027-02-11":"A ride into the foothills, the first hours on foot and a night in camp.",
"ciudad-perdida|2027-02-12":"Up the valley with the guide, crossing the river on the way.",
"ciudad-perdida|2027-02-13":"An early climb to the terraces of Teyuna, the Lost City.",
"ciudad-perdida|2027-02-14":"The walk out, and a proper bed on the coast.",
"santa-marta|2027-02-15":"Clean clothes and nowhere to be.",
"tayrona|2027-02-16":"Jungle, boulders and beaches, if the park has reopened.",
"santa-marta|2027-02-17":"A free day by the sea, or a head start inland.",
"bogota|2027-02-18":"Fly from the coast back up to the highlands.",
"villa-de-leyva|2027-02-20":"The morning bus north to the cobbled streets of Villa de Leyva.",
"villa-de-leyva|2027-02-21":"Casa Terracota, a whole house fired as one piece of clay.",
"bogota|2027-02-22":"Back to the capital in daylight."
};
// The days to look forward to, one or two in a chapter. They get the large photograph.
const HIGHLIGHTS = new Set([
"bogota|2027-01-02","cocora|2027-01-05","guatape|2027-01-08","cartagena|2027-01-12","rosario|2027-01-14",
"quito|2027-01-19","otavalo|2027-01-23","quilotoa|2027-01-26","ingapirca|2027-01-31","cajas|2027-02-01",
"barranquilla|2027-02-06","chicamocha|2027-02-12","barichara|2027-02-14","villa-de-leyva|2027-02-16","bogota|2027-02-23",
"ciudad-perdida|2027-02-13","tayrona|2027-02-16","villa-de-leyva|2027-02-21"
]);
