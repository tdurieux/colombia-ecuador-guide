// The long guides, one per place. Shape: story, sights, walks, days, eat, around, climate, safe, tips, src.
// Numbers in "s" point to "src". Written and checked in December 2026.
const GUIDE = {
"bogota": {
  story: [
    "The Spanish founded Bogotá in 1538 on land of the Muisca people, at the foot of the eastern hills. The old quarter, La Candelaria, grew as a tight grid of low houses with thick earth walls, clay roof tiles and inner courtyards. In April 1948 the politician Jorge Eliécer Gaitán was murdered and riots burned much of the centre. Offices and wide roads took the place of many old blocks.",
    "Rogelio Salmona, born in Paris in 1929 and raised here, left after those riots and drew for Le Corbusier for about ten years. He came back and went another way. He took local brick, curves, ramps and thin lines of water, and gave the ground level back to people on foot. His work runs from the 1960s to the García Márquez centre, which opened after his death in 2007."
  ],
  sights: [
    {"n":"Torres del Parque","t":"Three brick apartment towers by Salmona, designed and built from 1964 to 1970. They curve around the old bullring and step down like a hillside, so many homes get a terrace and a view. The stairs and gardens between them work as a public way from the hill down to Independence Park.","look":"The towers narrow in steps as they rise, so each one has a different outline from every side.","open":"Outside: any time in daylight. Flats are private","fee":"Free outside","time":"1 hour","q":"Torres del Parque, Carrera 5, Bogotá, Colombia","s":[0,1],"ll":[4.6137,-74.0668],"wiki":["es:Torres del Parque"]},
    {"n":"Centro Cultural Gabriel García Márquez","t":"Salmona's last big work in the old town, dated 2004–2008. Round courtyards are cut into a full city block, and ramps lead you up without a clear front or back. Inside are a large bookshop, a library and rooms for shows. Mexico's state publisher helped to pay for it.","look":"Go up to the roof terrace: the dome and towers of the cathedral become part of the building's view.","open":"Check before you go; shut or limited on 1 January","fee":"Check","time":"45 minutes","q":"Centro Cultural Gabriel García Márquez, Calle 11, Bogotá, Colombia","s":[0,1],"ll":[4.597,-74.0742]},
    {"n":"Virgilio Barco Library","t":"A public library from 1999–2001, set low in a park behind grass banks. You enter by going down, past channels of water, and the traffic disappears. The plan turns around a large curved reading room. Ramps carry you from the ground to the roof, so the building is also a walk.","look":"From the roof, find Monserrate and Guadalupe: the openings and paths keep bringing the hills into view.","open":"Check before you go, above all on 2 January","fee":"Check; the park side can be seen from outside","time":"1.5 hours","q":"Biblioteca Pública Virgilio Barco, Bogotá, Colombia","s":[0,1,2],"ll":[4.6568,-74.0884],"wiki":["en:Virgilio Barco Library"]},
    {"n":"General Archive of the Nation","t":"The country's papers are kept in this brick building by Salmona, dated 1988–1992, just south of Plaza de Bolívar. It is his most closed work outside and one of his calmest inside. A round courtyard is cut into a square block, and thin brick screens filter the high sun.","look":"Stand in the middle of the round court and look at the floor pattern, then at the thin brick screens around it.","open":"Weekdays are the best chance; check visitor access","fee":"Check","time":"45 minutes","q":"Archivo General de la Nación, Carrera 6, Bogotá, Colombia","s":[0],"wiki":["en:General Archive of the Nation (Colombia)"]},
    {"n":"Postgraduate building, National University","t":"Salmona's building for the Human Sciences faculty stands on the large campus west of the centre. Red brick rooms are arranged around courts, with a round form at the heart. Shallow water reflects the walls and the sky. It is a working faculty, so you see how people really use his spaces.","look":"Follow the narrow water channels: they lead you through the courts and link inside to outside.","open":"Term days; ask your guide about campus entry","fee":"Check","time":"45 minutes","q":"Edificio de Posgrados de Ciencias Humanas, Universidad Nacional, Bogotá, Colombia","s":[0,1]},
    {"n":"Museo del Oro","t":"The Gold Museum is the best place to start with Colombia before the Spanish. Go straight to the upper floors while they are quiet, then come down. It stands on Parque Santander, a few minutes on foot from La Candelaria. The central bank closes it on 1 January, but 2 January is not on its closure list.","look":"Compare the tiny wax-cast details with the flat hammered pieces: two ways of working metal, from different peoples.","open":"Tue–Sat from 9:00, Sun from 10:00. Closed Mon and 1 Jan. Check closing time","fee":"Check; small fee","time":"1.5–2 hours","q":"Museo del Oro, Parque Santander, Bogotá, Colombia","s":[3,4],"ll":[4.6019,-74.072],"m":"museo-del-oro","wiki":["en:Gold Museum, Bogotá"]},
    {"n":"Plaza de Bolívar","t":"The main square has held power since the city began. The cathedral and the small Sagrario chapel are on the east side, the stone Capitol on the south, the courts on the north and the city hall on the west. For an architect it is a short lesson: four sides, four centuries, one hard, sloping floor.","look":"Look between the columns of the Capitol: you see through the building into its courtyard.","open":"Always open; go by day","fee":"Free","time":"30 minutes","q":"Plaza de Bolívar, Bogotá, Colombia","s":[8],"ll":[4.5981,-74.076]},
    {"n":"Monserrate","t":"The white church on the hill above the centre stands more than 3,100 metres above the sea. Cable car and funicular go up from the same station. Until 11 January 2027 the hill has Christmas lights from 17:30. Go up before sunset, see the grid by day, then wait for the lights of the city.","look":"From the top you can read the city: low clay roofs of La Candelaria first, then the towers, then the flat plain.","open":"Lights to 11 Jan: 17:30–23:59, tickets to 22:00 (Sun and holidays 20:00). Else check","fee":"COP 35,000 return from 17:30; Sun by day COP 21,000","time":"2 hours","q":"Estación Monserrate teleférico y funicular, Bogotá, Colombia","s":[5],"ll":[4.6057,-74.0555],"wiki":["en:Monserrate Sanctuary"]},
    {"n":"Museo Botero","t":"Free museum of the central bank, in a colonial house with a green courtyard. It is good for the first hours back at altitude: short rooms, benches, and no need to see everything. The bank's other art rooms and the old mint are joined to it, so one visit can become three.","look":"Walk through to the modern art building behind and compare how old house and new white rooms are joined by courtyards.","open":"Mon, Wed–Sat 9–19, Sun 10–17. Closed Tue and 1 Jan (check)","fee":"Free","time":"1–1.5 hours","q":"Museo Botero, Calle 11, Bogotá, Colombia","s":[3,4],"ll":[4.5966,-74.0731],"m":"museo-botero","wiki":["en:Museo Botero"]},
    {"n":"Eje Ambiental, Avenida Jiménez","t":"The San Francisco river runs in a pipe under this street, which is why it curves in a city of straight lines. Salmona's project brought the idea of the river back as a chain of shallow pools stepping down the hill. It is also the edge between La Candelaria and the modern centre.","look":"The bend of the street is the bend of the old river, not a planner's choice.","open":"Always open; go by day","fee":"Free","time":"30 minutes","q":"Eje Ambiental, Avenida Jiménez, Bogotá, Colombia","s":[1],"ll":[4.6015,-74.0697]}
  ],
  walks: [
    {"n":"Old centre: from the round courts to the gold","h":"3 hours with one museum","grade":1,"start":"Centro Cultural García Márquez, Calle 11","route":[{"n":"García Márquez centre","t":"Start on the ramps and go up to the roof.","ll":[4.597,-74.0742]},{"n":"Plaza de Bolívar","t":"Walk downhill along Calle 11. Cross the square and look back at the hills.","ll":[4.5981,-74.076]},{"n":"Museo Botero","t":"Go back up Calle 11. Free, and good for a rest at this altitude.","ll":[4.5966,-74.0731]},{"n":"Eje Ambiental","t":"Walk north through La Candelaria to the curved street with pools.","ll":[4.6015,-74.0697]},{"n":"Gold Museum","t":"Follow the water downhill to Parque Santander.","ll":[4.6019,-74.072]}],"know":"Go by day, on main streets, and keep your phone in a pocket. The streets rise toward the hills, so walk slowly. Skip this walk on 1 January, when the museums are shut.","s":[1,3,4]},
    {"n":"Brick walk: MAMBO to Torres del Parque","h":"1.5–2 hours","grade":1,"start":"MAMBO, Calle 24, near Carrera 7","route":[{"n":"MAMBO","t":"Salmona's museum of modern art, worked on from 1971 to 1988. See how skylights shape the roof.","ll":[4.61,-74.0693]},{"n":"Independence Park","t":"Cross into the park and walk uphill under the trees."},{"n":"Bullring","t":"The round brick ring was there first. Salmona's towers bend around it.","ll":[4.6131,-74.0681]},{"n":"Torres del Parque","t":"Climb the public steps between the towers. Look back at each landing.","ll":[4.6137,-74.0668]},{"n":"La Perseverancia market","t":"Walk a few blocks north for lunch, then take a taxi."}],"know":"Best from late morning to mid-afternoon. The towers are homes: stay on the steps and gardens, keep your voice low, and do not enter lobbies without a resident or guide.","s":[0,1]}
  ],
  days: [
    {"d":"2027-01-01","n":"A quiet holiday and thin air","steps":[{"at":"15:00","t":"From the airport, take an authorised taxi or an app car. Traffic is light on this public holiday."},{"at":"16:30","t":"Short, flat walk near the hotel. No hills and no alcohol yet: you are at 2,600 metres."},{"at":"18:30","t":"Early dinner near the hotel. Confirm the table before you fly, since many kitchens stay shut today."},{"at":"20:30","t":"Drink water and sleep. All central bank museums, the Gold Museum too, are closed today."}]},
    {"d":"2027-01-02","n":"Salmona and gold, for four","steps":[{"at":"09:00","t":"García Márquez centre: ramps, round courts and the roof. Then one block down to Plaza de Bolívar.","i":1},{"at":"10:30","t":"Gold Museum. Saturday hours apply today. Begin on the upper floors.","i":5},{"at":"13:00","t":"Taxi to La Perseverancia market for lunch. Check first that it opens this holiday weekend."},{"at":"14:15","t":"Walk through Torres del Parque, from the bullring up the public steps.","i":0},{"at":"15:30","t":"Taxi to Virgilio Barco. If the library is shut, walk around its water and grass banks.","i":2},{"at":"17:30","t":"Taxi to Monserrate for the lights. Tickets are sold until 22:00 on Saturday. Go slowly at the top.","i":7}]},
    {"d":"2027-02-18","n":"Back up from the coast","steps":[{"at":"13:00","t":"Land from Santa Marta. You were at sea level this morning, so keep the afternoon easy."},{"at":"15:00","t":"Museo Botero, with a rest in the courtyard.","i":8},{"at":"16:15","t":"Walk along Eje Ambiental, downhill, following the buried river.","i":9},{"at":"17:15","t":"If you feel well and the sky is clear, take the cable car up Monserrate for sunset.","i":7},{"at":"20:00","t":"Dinner in Chapinero, by taxi."}]},
    {"d":"2027-02-19","n":"The Salmona day","steps":[{"at":"08:30","t":"Meet the guide. Start at the General Archive, where a weekday gives the best chance to go in.","i":3},{"at":"10:00","t":"García Márquez centre again, now with the guide to explain how the courts and ramps work.","i":1},{"at":"11:30","t":"Torres del Parque. Ask the guide about seeing inside one tower.","i":0},{"at":"14:00","t":"National University campus and the postgraduate building.","i":4},{"at":"15:45","t":"Virgilio Barco Library. End on the roof as the hills change colour.","i":2},{"at":"20:00","t":"Dinner at El Chato, if you booked it for tonight."}]}
  ],
  eat: [
    {"n":"Ajiaco","t":"Chicken soup with three kinds of potato, corn and the herb guasca. You add cream, capers and avocado. It is the city's Sunday lunch."},
    {"n":"Chocolate santafereño","t":"Hot chocolate with bread and a piece of white cheese. People drop the cheese in the cup and lift it out soft. Old cafés in La Candelaria serve it all day."},
    {"n":"Changua","t":"Breakfast soup of milk, egg, spring onion and coriander, with old bread. Many visitors find it strange, and many locals love it."},
    {"n":"Obleas","t":"Two large thin wafers with arequipe, a milk caramel. Sold from street carts near the main squares."}
  ],
  around: "Use an app car or a taxi called by the hotel for longer trips and after dark. The old centre is good on foot by day. TransMilenio, the red bus with its own lanes, is quick but very full at rush hours; it needs a card. Fares can change in January, so check the price then. Leave an hour for any trip across town on a weekday.",
  climate: {"lo":7,"hi":20,"rain":1,"t":"Both visits fall in the drier part of the year. Days are mild, nights are cold, and the sun at 2,600 metres burns quickly. Bring layers, a light rain jacket and sun cream. In a dry El Niño season, forest fires on the hills can close paths and bring smoke."},
  safe: "On 1 January the centre is empty and the city's eastern hill trails are closed, so stay near the hotel. On other days, walk in La Candelaria and the centre by daylight, on busy streets, and leave by taxi. Phone theft is the usual problem: step into a shop to use a map. The city warns of a higher fire risk this season because of El Niño. At 2,600 metres, headache and short breath are common on day one.",
  tips: [
    "Visit the big Salmona buildings on Friday 19 February. On Saturday 2 January some may be shut after the holiday, so enjoy them from outside.",
    "Colombia has proposed four Salmona works for Unesco's world heritage list. Ask your guide which ones and what may change.",
    "Going up Monserrate on foot is free, but the last start is before 16:00. The cable car is the easier choice in your first days.",
    "The central bank's libraries and Casa Republicana are closed on 2 and 3 January. Its museums are a separate matter.",
    "Look at the brick close up. Salmona used special shapes for edges, screens and gutters, so corners are not simply cut."
  ],
  src: [
    ["Rogelio Salmona, Wikipedia","https://en.wikipedia.org/wiki/Rogelio_Salmona"],
    ["Salmona in Bogotá, Artchitectours","https://www.artchitectours.com/bogota-salmona/"],
    ["Virgilio Barco Library, Wikipedia","https://en.wikipedia.org/wiki/Virgilio_Barco_Library"],
    ["Closures December 2026 and January 2027, Banco de la República","https://banrep.gov.co/es/noticias/horarios-atencion-publico-diciembre-2026"],
    ["Museum hours and prices (2021), City of Bogotá","https://bogota.gov.co/mi-ciudad/cultura-recreacion-y-deporte/horarios-y-precios-de-entrada-los-museos-de-bogota-foto"],
    ["Monserrate prices and hours, Christmas 2026, La Kalle","https://lakalle.bluradio.com/noticias/bogota/cuanto-vale-subir-a-monserrate-a-ver-luces-esta-navidad-2026-tarifas-horarios-y-recorrido-so35"],
    ["Year-end closures in the eastern hills, City of Bogotá","https://bogota.gov.co/mi-ciudad/habitat/2026-12/cierres-operativos-en-los-cerros-orientales-de-bogota-en-el-fin-de-ano"],
    ["Four Salmona works proposed to Unesco, Blu Radio","https://www.bluradio.com/sociedad/cultura/colombia-postula-cuatro-obras-del-arquitecto-rogelio-salmona-como-patrimonio-de-la-unesco-cb20"],
    ["La Candelaria, Wikipedia","https://es.wikipedia.org/wiki/La_Candelaria"]
  ]
},
"zipaquira": {
  story: [
    "Salt made this town. The Muisca took it from the hill and traded it across the plain long before the Spanish came. Later the miners dug inside, and they cut a small altar in the rock to pray before each shift. A first large underground church opened in 1954. It lay in working mine tunnels, water and movement made it unsafe, and it was closed in the early 1990s.",
    "The church you visit is a second one, lower down in the same mountain. It was opened in December 1995, after a competition won by the architect Roswell Garavito Pearl. Miners and sculptors cut it from grey halite, which is rock salt. The plan uses mine logic: a long tunnel, side rooms, then three tall halls that stand for birth, life, and death with resurrection."
  ],
  sights: [
    {"n":"The nave and the great cross","t":"The route ends in three high halls side by side, joined by narrow gaps in the rock. The large cross on the end wall draws every eye. Walls stay rough and black-grey, with white lines of salt. Architects will like how four huge round columns are simply mountain that nobody removed.","look":"The cross looks solid and seems to float. It is really a hollow cut into the wall, with light inside.","open":"Daily 9:00–16:40","fee":"In the main ticket","time":"40 minutes","q":"Catedral de Sal de Zipaquirá, Zipaquirá, Colombia","s":[0],"ll":[5.0188,-74.0092],"wiki":["en:Salt Cathedral of Zipaquirá"]},
    {"n":"The Stations of the Cross","t":"Fourteen small spaces open off the long tunnel down, one for each moment in the last day of Jesus. There are almost no figures. Each station uses only a cross, a few kneeling blocks and a change of level or light. Take them slowly: they teach your eyes to read the bigger halls.","look":"Compare how the cross changes: sometimes it stands, sometimes it is cut away and only the empty shape stays.","open":"Daily 9:00–16:40","fee":"In the main ticket","time":"40 minutes","q":"Catedral de Sal de Zipaquirá, Zipaquirá, Colombia","s":[0]},
    {"n":"The dome and the choir balcony","t":"After the last station the tunnel opens under a round dome cut into the roof. Close by, a balcony gives the first view down into the main hall. This is the turning point of the route: from narrow and low to very high, in only a few steps.","look":"Stand under the centre of the dome and look straight up. The coloured light hides how far away the rock is.","open":"Daily 9:00–16:40","fee":"In the main ticket","time":"15 minutes","q":"Catedral de Sal de Zipaquirá, Zipaquirá, Colombia","s":[0]},
    {"n":"The Water Mirror","t":"A shallow pool of very salty water lies still at the end of a side tunnel. It shows the cut ceiling so clearly that the floor seems to drop away. People often take a moment to see that it is water. It is part of all the ticket types.","look":"The edge of the pool, where salt crystals form a white line.","open":"Daily 9:00–16:40","fee":"In the main ticket","time":"10 minutes","q":"Espejo de Agua, Catedral de Sal de Zipaquirá, Colombia","s":[0]},
    {"n":"The Miner's Route","t":"A small group walks through dark side tunnels with helmets and a guide, and tries a miner's tools on the salt wall. It shows the work that made the space. Skip it if you dislike tight or dark places. You buy it on top of a Basic or Standard ticket.","look":"The marks of picks and drills in the walls, and compare them with the smooth cuts in the church.","open":"Daily with the mine; ask for the next start","fee":"COP 13,000 extra; included in Premium","time":"45 minutes","q":"Ruta del Minero, Catedral de Sal de Zipaquirá, Colombia","s":[0]},
    {"n":"Old town square","t":"The main square is a few minutes by taxi from the mine. It has a large stone church, a grand town hall and houses with wooden balconies. Gabriel García Márquez went to boarding school in this cold town in the 1940s, far from his warm Caribbean home. Have lunch near here, not at the mine.","look":"The church front is heavy, plain stone, unlike the white churches of the coast: this was a town with salt money.","open":"Always open","fee":"Free","time":"45 minutes","q":"Plaza Principal, Zipaquirá, Colombia","s":[1],"wiki":["en:Zipaquirá Cathedral"]}
  ],
  walks: [
    {"n":"Down into the salt","h":"2–2.5 hours","grade":1,"start":"Entrance to the mine, Parque de la Sal","route":[{"n":"Tunnel mouth","t":"Pick up the audio guide, which is in every ticket. Let your eyes get used to the dark."},{"n":"Fourteen stations","t":"The tunnel goes down gently. Stop in each side room."},{"n":"Dome","t":"Look up, then go to the balcony for the first view of the main hall."},{"n":"Main nave","t":"Take the steps down to the floor and walk through all three halls."},{"n":"Water Mirror","t":"Look for the still pool before you leave the lower level."},{"n":"Way out","t":"The way back goes uphill to the entrance. Leave time and breath for it."}],"know":"The floor can be uneven and damp, so wear closed shoes and bring a jacket. The mine is far below ground: not a good idea if closed spaces frighten you. Allow at least two hours before the 16:40 closing time.","s":[0]}
  ],
  days: [
    {"d":"2027-01-02","n":"Salt instead of brick","steps":[{"at":"07:15","t":"Leave Bogotá by car. The holiday weekend can fill the northern road later in the morning."},{"at":"09:00","t":"Be at the ticket desk when it opens. Walk the stations before the big groups come.","i":1},{"at":"10:00","t":"The nave, the great cross and the hollow light behind it.","i":0},{"at":"10:45","t":"Water Mirror, then the Miner's Route if you want to use a pick.","i":3},{"at":"12:30","t":"Taxi to the old square. Lunch and a slow walk under the balconies.","i":5},{"at":"14:30","t":"Drive back to Bogotá in daylight. An evening on Monserrate is still possible."}]}
  ],
  eat: [
    {"n":"Fritanga","t":"A shared plate of grilled and fried meats, sausage, small yellow potatoes and corn cake. Good for four people at lunch in town."},
    {"n":"Cuajada con melao","t":"Soft fresh cheese with dark cane syrup. A common dessert in the cold towns of the high plain."},
    {"n":"Aguapanela con queso","t":"Hot water with raw cane sugar, served with cheese. The right drink after two hours underground."}
  ],
  around: "A car with driver from Bogotá is the simple choice for four people: agree the price and the waiting time first. Public buses go from the north of Bogotá to Zipaquirá, and the tourist train runs only on some days, so check its calendar. In town, the mine is a short taxi ride or an uphill walk from the main square. Check fares on the day.",
  climate: {"lo":6,"hi":19,"rain":1,"t":"Early January is usually dry and sunny on the high plain, with a cold start to the day. Rain hardly matters because the visit is underground. The mine stays cool all year, so take the same jacket you wear in the early morning."},
  safe: "The church is open every day from 9:00 to 16:40 and I found no closure notice for January 2027. The holiday weekend brings crowds, which matters in narrow tunnels. The visit is a long walk down and then back up at 2,600 metres on your first full day at altitude, so go slowly. If you have heart or breathing trouble, or fear closed spaces, choose the Bogotá plan.",
  tips: [
    "Choose the Basic ticket. It already has the church, the audio guide, the short films and the Water Mirror.",
    "Go through the film and shop area quickly on the way in, and give your time to the stations and the nave.",
    "Turn your phone light off in the nave and wait a minute. The surface of the salt shows better.",
    "If only two of you want salt, split the day. The others can keep the Bogotá plan and meet you for dinner."
  ],
  src: [
    ["Tickets and hours, Salt Cathedral (official)","https://www.catedraldesal.gov.co/en/tarifas/"],
    ["Zipaquirá Salt Cathedral, Nomado Travel","https://www.nomadotravel.app/es/attractions/catedral-de-sal-zipaquira"],
    ["Entry to the Salt Cathedral, Civitatis","https://www.civitatis.com/es/zipaquira/entrada-catedral-sal-zipaquira/"]
  ]
},
"santa-rosa": {
  story: [
    "Santa Rosa de Cabal was founded in 1844 by settlers moving south from Antioquia. They cut farms out of the forest on the western side of the central mountains, and the town became a market for coffee, cattle and food. It still works that way: Willys jeeps wait at the market square to carry people and goods up to the farms.",
    "The hot water comes from the volcanic mountains above: rain sinks in, is heated underground and returns in the side valleys. At one place it was led into pools beside a waterfall. At San Vicente, further up, the pools lie in the forest along a warm river. The earthquake of 10 August 2026 damaged 2,692 homes in the municipality, so visitors' money is needed this season."
  ],
  sights: [
    {"n":"Termales San Vicente","t":"The far one, in the forest: kilometre 17 on the road towards Los Nevados, 35–45 minutes by car from town. It has seven warm pools of 37–39 °C, two steam cabins, a bubble pool and a warm river. Choose it for quiet and trees.","look":"Follow the warm river itself, not only the built pools: it is what makes this site different.","open":"Mon–Fri 8–23; high season 8–15 or 16–23","fee":"COP 90,000, 135,000 or 190,000 by pass","time":"6–7 hours","q":"Termales San Vicente, Santa Rosa de Cabal, Risaralda, Colombia","s":[0,2]},
    {"n":"Termales de Santa Rosa: the Ecoparque","t":"The near one, with the waterfall: about 10 km from town. This is the public bathing site of the larger complex, at the Santa Helena waterfall. It is easier to reach than San Vicente and gets busy. In January you buy a fixed time slot.","look":"How close the waterfall comes down beside pools filled from hot springs.","open":"Daily 6:30–23:30; high season in three slots","fee":"From COP 114,000; child 91–120 cm COP 76,000","time":"4–5 hours","q":"Ecoparque Termales de Santa Rosa de Cabal, Risaralda, Colombia","s":[1,2]},
    {"n":"Termales de Santa Rosa: the hotel side","t":"The same complex as the Ecoparque, but with its own ticket and its own pool, near the San Miguel waterfall. Day guests can buy a pass. Hotel guests use the pool from 7:00 to 23:30 without time slots.","look":"Check the word on your ticket before you pay: Ecoparque and Hotel are sold separately.","open":"Hotel guests 7–23:30; day pass, check","fee":"Day pass from COP 134,000 (page also says 88,000)","time":"4–5 hours","q":"Hotel Termales Santa Rosa de Cabal, Risaralda, Colombia","s":[1,2]},
    {"n":"Birds and forest at the Termales","t":"The Termales complex sells guided activities beside the pools, among them birdwatching and a forest walk. This is a good use of the early morning, before the pools fill. Ask about it when you book your slot.","look":"Go early: birds are most active in the first hours of light, when the pools are still quiet.","open":"By booking; check times","fee":"Birdwatching COP 40,000","time":"Check when booking","q":"Termales Santa Rosa de Cabal, Risaralda, Colombia","s":[1]},
    {"n":"Market square and its Willys jeeps","t":"Old Willys jeeps still link the town market with the mountain farms, and some go up to San Vicente. Come in the morning, when they are loaded. It shows you the working town behind the hot springs.","look":"The painted details and at how much load fits on one small jeep.","open":"Mornings are best","fee":"Free to look; ask the fare","time":"30 minutes","q":"Plaza de mercado, Santa Rosa de Cabal, Risaralda, Colombia","s":[0]}
  ],
  walks: [

  ],
  days: [
    {"d":"2027-01-03","n":"Arrive and drop the bags","steps":[{"at":"11:30","t":"Car from Pereira airport. Santa Rosa is about 20 minutes from Pereira by road, the hotel a little further."},{"at":"12:30","t":"Lunch in town: try the local chorizo."},{"at":"13:30","t":"Look at the market square and the jeeps.","i":4},{"at":"14:45","t":"Leave for Filandia, a little over an hour by car."}]},
    {"d":"2027-01-05","n":"A day in warm water","steps":[{"at":"07:00","t":"Drive up to San Vicente, 35–45 minutes from town. The shuttle does not run on Tuesdays."},{"at":"08:00","t":"Enter with the first slot, 8–15, and start with the pools.","i":0},{"at":"11:30","t":"Warm river and steam cabins. Rest after each hour in hot water.","i":0},{"at":"13:00","t":"Lunch on site: you may not bring food in."},{"at":"15:00","t":"First slot ends. Drive down, or stay if you booked a cabin."},{"at":"18:00","t":"Early dinner. Pack tonight: the drive to Riosucio is long."}]}
  ],
  eat: [
    {"n":"Chorizo santarrosano","t":"The town's own pork sausage, grilled and served with arepa, a flat maize cake. You find it in simple places in town."},
    {"n":"Aguapanela with cheese","t":"Hot raw-sugar water with white cheese in it. Good after the pools, when the air is cold."}
  ],
  around: "Choose one hot spring site for the day. Termales is about 10 km from town. San Vicente is 35–45 minutes by car. Its shuttle leaves at 9:00 and returns at 17:00 only on Wednesday, Friday, Saturday and Sunday. On Tuesday take a car, or ask for a jeep at the market square.",
  climate: {"lo":13,"hi":23,"rain":2,"t":"Early January is fairly dry, but the springs are higher, cooler and often in cloud. Rain does not spoil a day in warm water. The walk from pool to changing room is cold, so bring a towel, sandals and a dry warm layer."},
  safe: "The earthquake of 10 August 2026 damaged many homes here. The Santa Rosa springs receive visitors again (17 December). San Vicente sells tickets, but we found no separate statement after the earthquake: write on WhatsApp first. Stay no longer than 60 minutes at a time in the hot pools. Ruiz volcano was on yellow alert in late November, so follow local instructions.",
  tips: [
    "Check the name before you pay: San Vicente and Termales de Santa Rosa are different places with different tickets.",
    "In high season tickets are for a slot. Book San Vicente's 8–15 slot for the longest day.",
    "Bring your own towel, and swimwear that is not cotton.",
    "San Vicente's WhatsApp is 318 358 9009. Only Claro phones have signal up there.",
    "Lockers at Termales cost COP 20,000, which you get back when you leave."
  ],
  src: [
    ["Termales San Vicente: prices and transport 2026","https://termalessanvicente-asoaturquindio.com/"],
    ["Termales Santa Rosa de Cabal: prices and hours (18 December 2026)","https://termales.com.co/tarifas-y-horarios/"],
    ["Termales de Santa Rosa de Cabal, Termales de Colombia","https://termalesdecolombia.com/termales-santa-rosa-de-cabal/"],
    ["Nevado del Ruiz keeps its alert level, 90 Minutos (26 November 2026)","https://90minutos.co/vida-moderna/ecologia/nevado-del-ruiz-mantiene-alerta-sgc-26-11-2026/"],
    ["Pereira waits for tourists (17 December 2026), Publimetro","https://www.publimetro.co/estilo-vida/2026/12/17/pereira-sigue-de-pie-y-espera-a-los-turistas-estas-vacaciones-son-una-oportunidad-para-apoyar-su-recuperacion/"],
    ["Pereira airport back to 100% operation, Área Cúcuta","https://www.areacucuta.com/el-aeropuerto-internacional-matecana-avanza-en-su-reconstruccion-tras-el-terremoto-del-10-de-agosto-y-recupera-el-100-de-su-operacion/"]
  ]
},
"filandia": {
  story: [
    "Families from Antioquia, the mountain region to the north, cleared these hills in the late 19th century and founded Filandia in 1878. They built with what grew around them: guadua, a giant bamboo, for the frame, with mud and straw pressed over it. This wall is called bahareque. Coffee paid for the painted doors and balconies, and coffee picking needed baskets, so weaving became the second trade of the town.",
    "On 10 August 2026 an earthquake of magnitude 7.4 hit the region. Bahareque is light and bends better than brick, but it is not proof against damage. Many old-style homes in Filandia were hurt in their structure, and the main streets showed cracks. The town stands and receives visitors again. Expect some props, fences and repairs between the coloured fronts."
  ],
  sights: [
    {"n":"Parque Central","t":"The main square is the living room of the town. Coloured houses with balconies stand on all sides, with snack kiosks and old bars at street level. Take a table for the last hour of light and watch the evening start.","look":"Look up at the wooden balconies: the fronts share one style, but the woodwork changes from house to house.","open":"Always","fee":"Free","time":"45 minutes","q":"Parque Principal, Filandia, Quindío, Colombia","s":[0,1]},
    {"n":"Calle del Tiempo Detenido","t":"The name means Street of Stopped Time. It lies just north of the square and is known for its row of old houses in the Antioquian style, with painted doors, window frames and balconies. It is short, so walk it slowly, once up and once down.","look":"Compare the colours: doors, frames and lower wall are often painted in different shades on the same house.","open":"Street always open; respect any barriers","fee":"Free","time":"30 minutes","q":"Calle del Tiempo Detenido, Filandia, Quindío, Colombia","s":[0]},
    {"n":"Weavers of Barrio San José","t":"In this quarter, on the road out to Quimbaya, many families make baskets, trunks, bags and lamps by hand. You see the work itself, not only the shop. Buying here puts money straight into the maker's hand, which matters this season.","look":"Ask which fibre you are holding: weavers use wicker, forest vines and the fibre of the banana stem.","open":"Check before you go; Sunday may be quiet","fee":"Free","time":"30 minutes","q":"Barrio San José, Filandia, Quindío, Colombia","s":[0]},
    {"n":"Church of María Inmaculada, from outside","t":"The church on the square dates from 1905, with bahareque walls and cedar and walnut wood inside. After the earthquake the town church was closed because of damage indoors. We found no news that it is open again, so plan to see only the front.","look":"From the square, compare its size with the houses: both use the same light way of building.","open":"Closed in August 2026; reopening not confirmed","fee":"Free from outside","time":"10 minutes","q":"Templo María Inmaculada, Filandia, Quindío, Colombia","s":[0,2]},
    {"n":"Barbas Bremen reserve","t":"A forest reserve of about 1,200 hectares near town, known for howler monkeys in the Barbas river canyon and for birds. It needs about half a day, so it does not fit on 3 January. Keep it for a longer stay.","look":"Listen before you look: howler monkeys are usually heard long before they are seen.","open":"Check before you go; ask a local guide","fee":"Check","time":"Half a day","q":"Reserva Barbas Bremen, Filandia, Quindío, Colombia","s":[0]}
  ],
  walks: [
    {"n":"Square, old street and weavers","h":"1–1.5 hours with stops","grade":1,"start":"Parque Central","route":[{"n":"Parque Central","t":"Start with a coffee on the square and look at the church front."},{"n":"Calle del Tiempo Detenido","t":"Walk north from the square and along the old houses."},{"n":"Barrio San José","t":"Leave the centre on the Quimbaya road and look for open workshops. Then walk back to the square."}],"know":"Town streets, no guide needed. Stay out of buildings with signs or barriers, and do not stand under damaged balconies. The lookout tower further along the road is closed.","s":[0,2,3]}
  ],
  days: [
    {"d":"2027-01-03","n":"Evening in Filandia","steps":[{"at":"14:45","t":"Leave Santa Rosa by car. Allow a little over an hour, more in holiday traffic."},{"at":"16:00","t":"Go to the weavers in San José first, while there is daylight.","i":2},{"at":"16:45","t":"Walk Calle del Tiempo Detenido in the low light.","i":1},{"at":"17:30","t":"Coffee on the square for the last light. The sun sets soon after 18:00.","i":0},{"at":"18:30","t":"Dinner. Come early: tables may not be bookable in high season."},{"at":"21:00","t":"Meet the driver you booked for the way back to Santa Rosa."}]}
  ],
  eat: [
    {"n":"Marranitas","t":"Balls of fried green plantain filled with pork crackling. A classic starter of the region, good to share."},
    {"n":"Torta de pan","t":"A soft, sweet cake made from old bread. Have it with black coffee."},
    {"n":"Cazuela de fríjoles","t":"A deep bowl of beans with meat and other toppings. It is a full meal."}
  ],
  around: "The centre is small and easy to do on foot. Pereira is about 45 minutes away by car and Armenia about 40 minutes. Buses run to Armenia from the town, but not for a late dinner. For the evening, book one driver both ways.",
  climate: {"lo":13,"hi":23,"rain":2,"t":"Early January is one of the drier times of the year, but a shower can come on any afternoon. Days are mild and evenings are cool at 1,900 metres. Bring a light jacket for dinner and a small umbrella."},
  safe: "The lookout tower, Mirador Colina Iluminada, is closed since the earthquake of 10 August 2026 and may be demolished. The town church was closed too, and we could not confirm that it is open. Stay out of marked buildings and away from cracked walls. The evening road is dark by 18:30, so use a driver you booked.",
  tips: [
    "Do not pay a driver or tour for the lookout tower. It was still closed in the last report we found.",
    "Book one driver for the whole evening, including the wait during dinner.",
    "Buy a basket in San José, not on the square, if you want to meet the maker.",
    "Bring cash for snacks and weavers."
  ],
  src: [
    ["Filandia, El Viajecafetero","https://www.elviajecafetero.com/filandia-quindio/"],
    ["The economic effect of the earthquake on Salento and Filandia, Crónica del Quindío","https://cronicadelquindio.com/quindio/el-sismo-economico-que-sacude-al-turismo-de-salento-y-filandia/"],
    ["Filandia after the earthquake, Crónica del Quindío","https://cronicadelquindio.com/quindio/filandia-se-levanta-tras-el-sismo-solidaridad-y-accion-inmediata-ante-la-emergencia/"],
    ["Mirador Colina Iluminada: call to stop demolition (30 September 2026), Colombia.com","https://www.colombia.com/turismo/noticias/mirador-colina-iluminada-filandia-piden-frenar-demolicion-605113"],
    ["How Salento, Filandia and Quimbaya are after the earthquake, Pulzo","https://www.pulzo.com/nacion/como-quedaron-salento-filandia-quimbaya-pueblos-turisticos-terremoto-PP5274825"]
  ]
},
"salento": {
  story: [
    "Salento began with a road. In 1830 Simón Bolívar crossed the Quindío pass, on the old route between Popayán and Bogotá, and ordered it improved. Political prisoners did much of the work after a civil war, and received land for it. The settlement was founded on 5 January 1842 in the valley at Boquía. Around 1854 a flood of the Quindío river destroyed it, and the survivors rebuilt higher up.",
    "In 1865 it became Villa de Nueva Salento, after a region in southern Italy. Later the main road moved elsewhere, and that isolation saved many houses of bahareque, mud on a bamboo and timber frame. Part of the centre has been on the UNESCO list since 2011. The earthquake of 10 August 2026 affected 166 homes here, but nobody died and the town stayed open to visitors."
  ],
  sights: [
    {"n":"Calle Real","t":"Carrera 6, the main street, runs from the square towards the lookout. It has the best row of bahareque houses in town, now mostly craft shops and cafés. In January it is crowded by late morning, so see the fronts early or after the day visitors leave.","look":"Look above the shop signs: the balconies and roof edges show the old houses better than the ground floor.","open":"Always; shops keep their own hours","fee":"Free","time":"45 minutes","q":"Calle Real, Salento, Quindío, Colombia","s":[0]},
    {"n":"Finca El Ocaso","t":"A working coffee farm near town with a clear tour of 90 minutes. You walk through the plants, see how the bean is pulped, dried, stored and hulled, and end with coffee made in a cloth filter. Groups have at most 30 people.","look":"Ask to see the compost station, where the waste of the coffee fruit goes back to the soil.","open":"English 9, 11, 13, 16; Spanish 10, 12, 14, 15","fee":"COP 70,000; ages 7–12 less","time":"1.5 hours","q":"Finca El Ocaso, Salento, Quindío, Colombia","s":[1]},
    {"n":"Mirador Alto de la Cruz","t":"A lookout above the end of Calle Real. You climb 250 steps, or go up by the road. From the top you see the roofs of the town below you and green hills all around.","look":"The steps are also a prayer route: count the Stations of the Cross as you climb.","open":"Check locally; go in daylight","fee":"Free","time":"40 minutes","q":"Mirador Alto de la Cruz, Salento, Quindío, Colombia","s":[0]},
    {"n":"Plaza de Bolívar and church","t":"The square is where the day starts and ends. The Willys jeeps for Cocora leave from here, and the trout restaurants stand around it. Engineers checked the church after the earthquake: plaster and paint suffered, but the reinforced structure did not.","look":"Watch how the jeeps are loaded: people, bags and farm goods share the same small vehicle.","open":"Square always; church, check","fee":"Free","time":"20 minutes","q":"Plaza de Bolívar, Salento, Quindío, Colombia","s":[0,2]},
    {"n":"Boquía, the first Salento","t":"The valley where the Boquía stream meets the Quindío river, below the town. The first settlement stood here until the flood of about 1854. Little of it is left, but the place explains why the town of today sits higher up.","look":"Compare the height of the river with the ridge where the town stands now.","open":"Always","fee":"Free","time":"30 minutes","q":"Boquía, Salento, Quindío, Colombia","s":[0]}
  ],
  walks: [
    {"n":"Square to the lookout","h":"1–1.5 hours with stops","grade":1,"start":"Plaza de Bolívar","route":[{"n":"Plaza de Bolívar","t":"Start at the church and the jeep stand."},{"n":"Calle Real","t":"Walk up Carrera 6 between the painted houses."},{"n":"The 250 steps","t":"Climb slowly: the town is at about 1,900 metres."},{"n":"Mirador Alto de la Cruz","t":"Rest and look at the roofs. Come down by the road if your knees prefer it."}],"know":"No guide needed. Bring water and a rain jacket, and go up in daylight. Respect barriers at buildings still under repair.","s":[0,2]}
  ],
  days: [
    {"d":"2027-01-04","n":"Jeep, valley, coffee","steps":[{"at":"07:15","t":"Arrive on the square and queue for a jeep to Cocora.","i":3},{"at":"15:00","t":"Back from the loop. Quick late lunch on the square.","i":3},{"at":"16:00","t":"English coffee tour at El Ocaso, the last of the day. Leave Salento in good time.","i":1},{"at":"17:45","t":"Return to town. Walk Calle Real as the day visitors leave.","i":0},{"at":"19:00","t":"Dinner, then the car back to Santa Rosa."}]}
  ],
  eat: [
    {"n":"Trout with patacón","t":"Trout with a large, flat, fried green plantain. Several restaurants around the square serve it."},
    {"n":"Coffee from a cloth filter","t":"Coffee made slowly through a cloth bag, the old farm way. You drink it at the end of the farm tour."},
    {"n":"Aguapanela","t":"Hot water with raw cane sugar, often served with a piece of white cheese to drop in."}
  ],
  around: "The town is small enough to do on foot. Willys jeeps to Cocora leave from the square: 20–30 minutes, about COP 5,000–7,000 each way. A taxi to Cocora costs about COP 25,000–35,000 one way. Ask at the jeep stand about a ride to the coffee farms.",
  climate: {"lo":13,"hi":22,"rain":2,"t":"January is among the drier months, but this is a green mountain town and showers are normal. Mornings are usually the clearest part of the day. Evenings are cool, so carry a jumper and a rain jacket on the same day."},
  safe: "Salento stayed open after the earthquake of 10 August 2026, with no general limits on tourism. Some buildings may still have barriers: do not go in. The road to Cocora was reported under repair this autumn and could close for a time. We found no December report on it, so ask the jeep drivers. Confirm that your hotel is open.",
  tips: [
    "If the loop runs late, note that the last English coffee tour is at 16:00 and the last Spanish one at 15:00.",
    "Take out cash before you come. Cocora gates take cash only.",
    "See Calle Real after 17:00, when the tour groups go home.",
    "Write to El Ocaso the day before to confirm the 16:00 tour."
  ],
  src: [
    ["Salento, Quindío, Wikipedia","https://en.wikipedia.org/wiki/Salento,_Quind%C3%ADo"],
    ["Coffee tour tradicional, Finca El Ocaso","https://web.fincaelocasosalento.com/coffee-tour-tradicional/"],
    ["State of Salento after the earthquake (31 August 2026), Kawa Salento","https://kawasalento.com/2026/08/31/estado-de-salento-despues-del-terremoto/"],
    ["Salento and Valle de Cocora, Safe Transfers Colombia","https://safetransferscolombia.com/salento-valle-de-cocora/"],
    ["Valle de Cocora: routes, prices, transport, Backpacktrip","https://backpacktrip.cz/es/valle-de-cocora-colombia/"],
    ["The economic effect of the earthquake on Salento and Filandia, Crónica del Quindío","https://cronicadelquindio.com/quindio/el-sismo-economico-que-sacude-al-turismo-de-salento-y-filandia/"]
  ]
},
"cocora": {
  story: [
    "Cocora is the upper valley of the Quindío river, on the edge of Los Nevados, the high volcano park. Its wax palms once stood inside thick cloud forest. Farmers cut that forest for cattle and left the palms, so tall bare trunks now stand in open grass. The view people come for is therefore partly a loss: young palms need shade and protection from cows to grow.",
    "The wax palm became Colombia's national tree by law in 1985. Its name comes from the wax on the trunk, which people used to scrape off for candles. The land is still private farmland, not a public park. This is why you pay several owners at several gates, why the paths cross pasture, and why some young palms now stand behind fences."
  ],
  sights: [
    {"n":"Bosque de Palmas and its two lookouts","t":"The open slope with the tall wax palms, on the farm La Esperanza. The two lookouts are included in the ticket. On the anticlockwise loop you reach it last, coming down from above, with the valley in front of you.","look":"Fenced groups of small palms: these are the next generation, kept safe from cows.","open":"Trails about 7–18 daily; one guide says from 8","fee":"COP 30,000, cash","time":"1–1.5 hours","q":"Bosque de Palmas, Valle de Cocora, Salento, Quindío, Colombia","wiki":["en:Cocora Valley"],"s":[0,1]},
    {"n":"River path and hanging bridges","t":"The first part of the loop leaves the pasture and follows the Quindío river into cloud forest. You cross the water several times on narrow hanging bridges. It is cool, green and muddy, and very different from the famous palm slope.","look":"The trees beside the water: moss, ferns and other plants cover almost every branch.","open":"With the loop; start in the morning","fee":"COP 6,000–10,000 at Finca El Portón, cash","time":"1.5–2 hours","q":"Valle de Cocora puentes colgantes, Salento, Quindío, Colombia","s":[0,2]},
    {"n":"Acaime hummingbird house","t":"A small private reserve in the forest, on a side path from the loop. Hummingbirds come very close here, and the ticket includes a hot drink. It adds a steep half hour up, and you walk back the same way to the junction.","look":"Sit still near a feeder: the birds chase each other away, and you soon see who is in charge.","open":"Check before you go","fee":"COP 20,000–30,000 with a hot drink, cash","time":"45 minutes, plus the side path","q":"Reserva Natural Acaime, Salento, Quindío, Colombia","s":[0,2]},
    {"n":"Finca La Montaña","t":"The highest point of the loop, at about 2,860 metres. The path up from the river is the hardest part of the day. From here the way goes down to the palms, so the hard work is over when you arrive.","look":"Look back over the forest you have just climbed through, before the path turns to the palms.","open":"With the loop","fee":"Check; no separate ticket found","time":"20 minutes","q":"Finca La Montaña, Valle de Cocora, Salento, Quindío, Colombia","s":[0,3]},
    {"n":"Photo parks: La Vida Bella and La Mano","t":"Two private photo gardens, each with its own ticket. They are built for pictures and are not part of the walk. Skip them if you do the loop: the real slope is better.","look":"Read the sign at each gate, so you pay only for the place you want.","open":"Check before you go","fee":"COP 15,000–20,000 each, optional","time":"30 minutes","q":"La Mano, Valle de Cocora, Salento, Quindío, Colombia","s":[0]}
  ],
  walks: [
    {"n":"The full loop, anticlockwise","km":13,"h":"5–7 hours","grade":2,"start":"Jeep stop in Cocora, blue gate on the right","route":[{"n":"Cocora jeep stop and blue gate","t":"About 2,400 m. Turn right through the blue gate. Rent rubber boots here if it has rained.","km":0},{"n":"River and hanging bridges","t":"About 1.5 hours beside and over the river. Cross each bridge one person at a time."},{"n":"Junction for Acaime","t":"Choose here: the side path to Acaime climbs steeply for about 30 minutes."},{"n":"Acaime","t":"Hummingbirds and a hot drink. Then walk back down to the junction."},{"n":"Finca La Montaña","t":"About 2,860 m, the top. About 1 hour from Acaime. Follow signs for La Montaña, not Estrella de Agua."},{"n":"Second lookout","t":"About 2,500 m. A wide view over the palms."},{"n":"Bosque de Palmas and jeep stop","t":"Walk down between the palms. From La Montaña to the jeeps takes 1.5–2.5 hours.","km":13}],"know":"Sources give 12–15 km and 600–760 m of climbing. No guide needed for the loop. Bring water, food, a rain jacket and an offline map. Turn back from the river if it is high after heavy rain. Be in the jeep queue by 16:00.","s":[0,2,3]}
  ],
  days: [
    {"d":"2027-01-04","n":"The full loop","steps":[{"at":"06:00","t":"Leave Santa Rosa by car with breakfast in a bag."},{"at":"07:30","t":"Jeep from Salento square to Cocora, 20–30 minutes."},{"at":"08:00","t":"Blue gate, then the river and the bridges.","i":1},{"at":"10:15","t":"Acaime. Skip it if you are slower than planned.","i":2},{"at":"12:00","t":"Finca La Montaña, the top. Eat your lunch here.","i":3},{"at":"13:15","t":"Down through the palms, then a jeep by about 14:30 for the coffee tour.","i":0}]}
  ],
  eat: [
    {"n":"Hot chocolate or aguapanela with cheese","t":"A hot, sweet drink with white cheese that you put in the cup. The usual stop is Acaime, where a drink comes with the ticket."},
    {"n":"Trout","t":"The local fish, with fried plantain. Food in the valley costs more than in town."}
  ],
  around: "Willys jeeps start from Salento square between about 6:30 and 7:30. The ride takes 20–30 minutes and costs about COP 5,000–7,000 each way. The last ones back leave between 17:30 and 18:30, sometimes earlier. Ask the driver in the morning. A taxi costs about COP 25,000–35,000 one way; private parking is COP 15,000–20,000.",
  climate: {"lo":9,"hi":19,"rain":2,"t":"January is one of the drier months, but cloud and rain can come in after midday, and the forest path is often muddy. It is colder and windier at La Montaña. Start early, wear layers and keep a dry top in your bag."},
  safe: "The valley stayed open after the earthquake of 10 August 2026. The road from Salento was under repair this autumn and may close; we found no December report, so ask first. Heavy rain makes the river rise and the path beside it dangerous: then do only the palm slope. Bridges are slippery and phone signal is weak. The high moorland above needs a certified guide.",
  tips: [
    "Carry at least COP 100,000 each in small notes for the gates and the jeeps.",
    "Budget about COP 52,000 for the loop with jeeps, or COP 72,000 with Acaime. Prices differ between sources.",
    "Rubber boots are for rent at the car park and in Salento.",
    "Stay on the path through the farms and close each gate behind you."
  ],
  src: [
    ["Valle de Cocora: routes, prices, transport (13 October 2026), Backpacktrip","https://backpacktrip.cz/es/valle-de-cocora-colombia/"],
    ["Cocora Valley, Wikipedia","https://en.wikipedia.org/wiki/Cocora_Valley"],
    ["Hiking guide to Valle del Cocora, BucketListly","https://www.bucketlistly.blog/posts/hiking-valle-del-cocora-salento-colombia-guide"],
    ["Cocora Valley hike (October 2026), Inca Trail Reservations","https://incatrailreservations.com/trail/cocora-valley-hike/"],
    ["Salento and Valle de Cocora, Safe Transfers Colombia","https://safetransferscolombia.com/salento-valle-de-cocora/"],
    ["State of Salento after the earthquake (31 August 2026), Kawa Salento","https://kawasalento.com/2026/08/31/estado-de-salento-despues-del-terremoto/"]
  ]
},
"manizales": {
  story: [
    "Settlers from Antioquia founded Manizales in 1849 on a narrow ridge. Coffee money made it rich. Then three fires, in 1922, 1925 and 1926, burned much of the centre. For the new cathedral the city chose a design by the French architect Julien Polty. The Italian firm Papio and Bonarda began in 1928 and poured concrete around iron, using bamboo scaffolding, to make Gothic shapes that would not burn.",
    "Fire was not the only danger. An earthquake in 1962 destroyed one tower, and its replacement opened in 1990. On 10 August 2026 another earthquake broke the north-east tower, which now leans over the nave, held by a bracing system. It weighs about 450–500 tonnes and must be taken down in pieces. Studies and permits alone are planned to take about eight months."
  ],
  sights: [
    {"n":"Nevado del Ruiz: Brisas to Valle de las Tumbas","t":"The only part of the Ruiz volcano that visitors may enter. The gate at Brisas is at 4,100 metres and the limit is Valle de las Tumbas at 4,450 metres. You see ash fields and high moorland. Nobody may go to the snow or the crater.","look":"Watch how the plants get smaller and then almost stop as the road climbs from Brisas.","open":"Daily limit on visitors; check the day before","fee":"Foreigners COP 68,000, plus 22,000 and 5,000","time":"Full day from Manizales","q":"Brisas, Parque Nacional Natural Los Nevados, Colombia","s":[2,3,4]},
    {"n":"Recinto del Pensamiento","t":"A nature park east of the centre with the round guadua bamboo pavilion that Simón Vélez designed in 1999, linked to Expo 2000 in Hanover. You visit on a guided walk of 2–2.5 hours in Spanish. We could not confirm its state after the earthquake, so call first.","look":"Stand under the pavilion roof and follow one bamboo pole from the ground to the roof edge.","open":"Call first. Listed: Tue–Fri 9, 13; Sat–Sun 9, 11, 13, 15","fee":"COP 35,000 (April 2026)","time":"2.5 hours","q":"Recinto del Pensamiento, Manizales, Caldas, Colombia","s":[1]},
    {"n":"Cathedral, from outside only","t":"A Gothic form in reinforced concrete by Julien Polty, begun in 1928. Do not plan to go in or climb: the north-east tower broke in August 2026 and leans over the nave. From behind the barriers you can still read the building and the rescue work.","look":"The bracing around the north-east tower, which carries a load of about 450–500 tonnes.","open":"Do not plan a visit inside; tower climb not possible","fee":"Free from outside","time":"20 minutes","q":"Catedral Basílica de Manizales, Colombia","ll":[5.0677,-75.5174],"wiki":["es:Catedral basílica de Nuestra Señora del Rosario (Manizales)"],"s":[0,5]}
  ],
  walks: [

  ],
  days: [
    {"d":"","n":"The volcano road","steps":[{"at":"05:30","t":"Leave Manizales with a licensed tour. Eat lightly and drink water."},{"at":"08:30","t":"Brisas gate at 4,100 metres. Pay and register.","i":0},{"at":"09:30","t":"Up to Valle de las Tumbas, 4,450 metres. Move slowly.","i":0},{"at":"12:00","t":"Start down before the afternoon cloud."}]},
    {"d":"","n":"Bamboo and concrete, only if confirmed","steps":[{"at":"08:30","t":"Drive from Pereira, about 1.5 hours, after calling Recinto del Pensamiento."},{"at":"10:30","t":"See the damaged cathedral from outside the barriers.","i":2},{"at":"13:00","t":"Guided walk to the bamboo pavilion. No tours are listed for Monday.","i":1},{"at":"16:00","t":"Drive back to Pereira or Santa Rosa."}]}
  ],
  eat: [
    {"n":"Aguapanela with cheese","t":"Hot raw-sugar water with white cheese, a good drink on the cold road to the volcano."},
    {"n":"Bandeja paisa","t":"A full plate of beans, rice, meat, egg, plantain and avocado, common in the whole region. One plate is enough for two."}
  ],
  around: "The centre can be walked, but the streets are steep, and streets near the cathedral may be closed. Take a taxi to Recinto del Pensamiento; the bus is much cheaper but can take up to an hour. The road to the volcano has number-plate limits on some days, so a licensed tour is simpler.",
  climate: {"lo":12,"hi":21,"rain":2,"t":"January is one of the drier months, with cool evenings and cloud on many afternoons. At Brisas and above it is close to freezing with strong wind, even in sun. Clear views are most likely early in the morning."},
  safe: "The cathedral was badly damaged on 10 August 2026: stay outside the barriers. Nevado del Ruiz is an active volcano, on yellow alert (level III) in the last bulletin we found, for 17–23 November. It could rise quickly to orange or red, so check sgc.gov.co the day before. At 4,100–4,450 metres healthy people can get ill: go down if you have a headache or feel sick.",
  tips: [
    "For this trip, stay in Santa Rosa. The main sight for architects cannot be entered, and the fair fills the city.",
    "If you want one day here, it could replace the hot springs on 5 January.",
    "Old pages still sell the cathedral tower climb. Do not book it.",
    "The snow and crater are closed from every side. Refuse any guide who offers them."
  ],
  src: [
    ["Corredor Polaco (written before the earthquake), Archdiocese of Manizales","https://arquidiocesisdemanizales.com/corredor-polaco-catedral-de-manizales/"],
    ["Recinto del Pensamiento (updated September 2026), Nomadic Niko","https://nomadicniko.com/colombia/manizales/recinto-del-pensamiento/"],
    ["Los Nevados: last closure of 2026, Parques Nacionales Naturales","https://www.parquesnacionales.gov.co/sala-prensa/pnn-los-nevados-inicia-su-ultimo-cierre-temporal-del-2026/"],
    ["Los Nevados fees 2026, La Patria","https://www.lapatria.com/medioambiente/parque-nacional-natural-los-nevados-estas-son-las-tarifas-2026-para-ingresar-al"],
    ["Nevado del Ruiz keeps its alert level, 90 Minutos (26 November 2026)","https://90minutos.co/vida-moderna/ecologia/nevado-del-ruiz-mantiene-alerta-sgc-26-11-2026/"],
    ["Rebuilding the cathedral tower (21 December 2026), 724 Noticias","https://724noticias.com.co/2026/12/21/reconstruccion-torre-catedral-manizales-20-mil-millones/"]
  ]
},
"riosucio": {
  story: [
    "Riosucio began as two places that did not like each other. Quiebralomo was a mining village. La Montaña was an indigenous one. They argued over land near the hill called Ingrumá until two priests brought them together in 1819. Each side kept its own square and its own church, only about a block apart. That is why this small mountain town still has two centres.",
    "A festival for the Three Kings started here in January 1827, with masks, dances and mocking verses. The Devil became its emblem in 1915. He is not the devil of the church: he stands for the union of the two villages and gives people leave to laugh at power. About 20 costumed groups prepare new songs over two years. Colombia recognised the carnival as national heritage in 2011."
  ],
  sights: [
    {"n":"Calabash parade","t":"At 10:00 on the last day people honour the calabazo, the dried gourd from which guarapo is shared. Guarapo is fermented cane juice, and tasting is part of the parade. Go for this hour: people are awake, the light is good, and the evening crowd has not come yet.","look":"The gourd is treated like a person: tonight it gets its own funeral, before the Devil goes.","open":"Wed 6 January 2027, 10:00","fee":"Street event. Check","time":"1 hour","q":"Riosucio, Caldas, Colombia","s":[0]},
    {"n":"San Sebastián square","t":"One of the two rival squares, on the side of the old mining village. At 11:00 the guarapo is ceremonially blessed here, and at 16:00 a cultural programme starts on the stage. Come straight after the parade and find a place near the front.","look":"Count the steps to the other square: about one block separates two villages that kept apart.","open":"Guarapo ceremony 11:00, stage programme 16:00","fee":"Free square","time":"1 hour","q":"Parque San Sebastián, Riosucio, Caldas, Colombia","s":[0,1]},
    {"n":"The Devil's effigy","t":"The huge figure of the Devil enters town on the night of 2 January and watches over the feast from one of the squares. You see him on his last day. At midnight a small copy filled with gunpowder is burned. The big one is spared, because only his rule ends.","look":"What he holds and wears, and ask someone from a costumed group what it means this time.","open":"On show in a square until the closing night","fee":"Free","time":"20 minutes","q":"Parque de la Candelaria, Riosucio, Caldas, Colombia","s":[0,1]},
    {"n":"La Candelaria square","t":"The other centre of town, and the stage for the ending. A farewell act takes place here at 13:00. After dark come songs at 19:00, the burial of the calabash at 23:00, the Devil's will read aloud at 23:30, and the fire at midnight. You will be in Medellín by then.","look":"Compare the two squares and church fronts: each side built its own and kept it after the union.","open":"Farewell act 13:00, closing rites from 22:00","fee":"Free square","time":"45 minutes","q":"Parque de la Candelaria, Riosucio, Caldas, Colombia","s":[0,1]},
    {"n":"Cerro Ingrumá","t":"The steep green hill above the town. The two villages argued over the land near it, and the carnival bullring and night concerts carry its name. You do not need to climb it on this day. See it from the street, and let it explain the map.","look":"Look up between the houses: the hill is the easiest way to know where you are.","open":"View from the street","fee":"Free","time":"5 minutes","q":"Cerro Ingrumá, Riosucio, Caldas, Colombia","s":[0,1]}
  ],
  walks: [
    {"n":"Between the two squares","h":"30–60 minutes in the crowd","grade":1,"start":"San Sebastián square","route":[{"n":"San Sebastián square","t":"Parade, guarapo and the first stage."},{"n":"The block between","t":"Costumed groups and music move through the short street. Masks are easy to see here."},{"n":"La Candelaria square","t":"The second stage, where the Devil says goodbye at night."}],"know":"Agree a clear meeting point with the driver outside the centre, and a time as well as a place. Phones can fail in a crowd. Keep away from any fenced or cracked building.","s":[0,1]}
  ],
  days: [
    {"d":"2027-01-06","n":"Morning with the calabash","steps":[{"at":"06:45","t":"Leave Santa Rosa with the driver, after a call about the road. From Pereira it takes about 2.5–3 hours."},{"at":"09:30","t":"Park outside the centre and agree where and when to meet."},{"at":"10:00","t":"Calabash parade and guarapo tasting.","i":0},{"at":"11:00","t":"Blessing of the guarapo in San Sebastián square.","i":1},{"at":"12:00","t":"See the Devil and the second square, then an early lunch.","i":2},{"at":"13:15","t":"Leave for Medellín, about 4 hours, to arrive around sunset."}]}
  ],
  eat: [
    {"n":"Guarapo","t":"Fermented cane juice, sour and a little fizzy, drunk from a calabash. It tastes light, but it is alcohol."},
    {"n":"Sancocho","t":"A big soup with meat, plantain, cassava and potato, common at Colombian street feasts."}
  ],
  around: "On foot only: the two squares are about a block apart. Expect closed streets around them, and let the car wait outside the centre. By road it is about 2.5–3 hours from Pereira and about 4 hours to Medellín, when the road is clear.",
  climate: {"lo":15,"hi":25,"rain":2,"t":"Riosucio is a mountain town at about 1,800 metres, with mild days and cool nights. Early January is usually among the drier weeks, but a shower is possible. Bring a hat, a thin rain jacket and shoes that can get dirty."},
  safe: "The carnival is on: a full programme was published on 10–11 December 2026. But the earthquake of 10 August 2026 hit this region, and the town declared a public calamity. We could not confirm how badly the churches were hurt, or that the whole road to Medellín is free of closures. Call about the road the evening before. In the crowd, keep phones in a front pocket. The driver must not drink. Animals run in the bullring, so stay out of it.",
  tips: [
    "Eat before 12:30. A parade to the bullring forms at 14:30 and the streets fill.",
    "Ask people in costume before you take a close photo.",
    "Agree the leaving time with the driver before you arrive. After 13:30 you lose daylight on the road.",
    "Dial #767 on a Colombian phone to ask the police about road closures.",
    "To see the burning you must sleep in town. That needs a room booked long before."
  ],
  src: [
    ["Infobae: full programme of the 2027 carnival (10–11 December 2026)","https://www.infobae.com/colombia/2026/12/11/riosucio-caldas-se-prepara-para-seis-dias-de-cuadrillas-rituales-y-la-entrada-del-diablo-del-carnaval-esta-es-la-programacion-de-su-fiesta-bianual/"],
    ["Wikipedia (Spanish): Carnaval de Riosucio","https://es.wikipedia.org/wiki/Carnaval_de_Riosucio"],
    ["Municipality of Riosucio: Decree 097, public calamity after the earthquake","https://riosucio-caldas.gov.co/normatividad/decreto-097-declara-calamidad-publica-en-riosucio-por-sismo/"],
    ["Wikipedia: 2026 Colombian earthquake","https://en.wikipedia.org/wiki/2026_Colombian_earthquake"]
  ]
},
"medellin": {
  story: [
    "Medellín fills a narrow valley. Factories, mostly textile mills, drew people from the countryside in the twentieth century, and the flat land by the river ran out. Newcomers built their own brick houses on the slopes, often without streets, water or a bus. By the 1980s the formal city lay below and the self-built one hung above it, and the drug war was fought hardest up there.",
    "The metro opened in 1995 along the valley floor. In 2004 the first cable car line for daily commuters, Line K, tied the north-eastern slope to it. Under mayor Sergio Fajardo and the architect Alejandro Echeverri, the city then put its best new buildings in its poorest districts: libraries, schools and parks. Later, fenced water tanks became small neighbourhood squares, called UVAs. The idea has a name, social urbanism."
  ],
  sights: [
    {"n":"Metrocable Line K to Santo Domingo","t":"The clearest lesson in how the city works. You leave the metro at Acevedo and glide for about 9 minutes over brick roofs, stairs and football pitches. It is ordinary public transport, so the ride is part of the normal metro fare. Go after the morning rush and let commuters board first.","look":"Look down at the small squares and paths around each pylon and station: they were built together with the cable.","open":"Mon–Sat 4:30–23, Sun and holidays 8:30–22","fee":"Normal metro fare: COP 4,400 single, 3,820 with own card","time":"45 minutes up and back","q":"Estación Santo Domingo Metrocable, Medellín, Colombia","ll":[6.2931,-75.5418],"s":[0]},
    {"n":"Parque Biblioteca Santo Domingo Savio (former Biblioteca España)","t":"Giancarlo Mazzanti's three dark, rock-like blocks opened in 2007 and became the symbol of the new Medellín. Then the facade failed and the city closed them in 2015. After 11 years, two blocks reopened in June 2026 and the third, an auditorium, was delivered in October. For an architect it is both a great idea and a warning.","look":"Compare the outside with photos from 2007: the skin of the building was the part that went wrong.","open":"Open again since June 2026. Check hours before you go","fee":"Check","time":"45 minutes","q":"Parque Biblioteca Santo Domingo Savio, Medellín, Colombia","s":[1,2,3],"wiki":["en:Biblioteca de España (Medellín)"]},
    {"n":"Orquideorama, Botanical Garden","t":"A roof for orchids by Plan B Arquitectos and JPRCR Arquitectos, from 2006. Tall steel stems open into hexagons lined with timber, like a group of trees. Each one is a separate unit, so the roof could grow piece by piece. You stand in shade, but air and rain still pass.","look":"Stand in the middle of one stem: it is hollow, and works as a patio that brings rain to the plants.","open":"Check before you go","fee":"Check","time":"1 hour","q":"Orquideorama, Jardín Botánico de Medellín, Colombia","ll":[6.2709,-75.564],"wiki":["en:Botanical Garden of Medellín","es:Jardín botánico de Medellín"],"s":[4]},
    {"n":"Comuna 13, from San Javier station","t":"Outdoor escalators, opened in 2011, climb through a hillside of brick houses that was a war zone around 2002. Murals tell that story, block by block. Take a guide who grew up here, because the walls mean little without the names. Metro Line B brings you to San Javier, where most walks start.","look":"The orange roofs over the escalators are easy to follow from below, so you can see how the line turns with the slope.","open":"Streets always open. Go in daylight","fee":"Streets free. Guide: check","time":"2.5–3 hours","q":"Escaleras eléctricas Comuna 13, Medellín, Colombia","ll":[6.2567,-75.6135],"s":[5]},
    {"n":"Plaza Botero and Palacio de la Cultura","t":"The striped palace beside the bronze Boteros is the work of the Belgian architect Agustín Goovaerts, from 1925. He gave a tropical city a Gothic revival seat of government in black and white brick, with domes on top. It was never finished as he drew it.","look":"Walk round the outside of the palace: one side is plain, where the building stopped before the plan was complete.","open":"Square always open. Palace: check","fee":"Square free. Palace: check","time":"45 minutes","q":"Palacio de la Cultura Rafael Uribe Uribe, Medellín, Colombia","ll":[6.2525,-75.5684],"s":[3],"wiki":["en:Botero Plaza"]},
    {"n":"Museo de Antioquia","t":"The other half of the square: the former city hall, with Botero's gift to his home town upstairs and Débora Arango's angry, brave paintings close by. With only one full day in the city, pick this museum if it rains, and leave the others for another trip.","look":"Go to an upper window: you see the bronze figures and the striped palace in one view.","open":"Mon–Sat 10–17:30, not rechecked. Check before you go","fee":"COP 40,000 for foreigners, not rechecked","time":"1.5–2 hours","q":"Museo de Antioquia, Medellín, Colombia","ll":[6.2524,-75.5695],"m":"museo-de-antioquia","s":[3]},
    {"n":"Parque Explora and Parque de los Deseos","t":"Two public works beside Universidad station. Alejandro Echeverri's science museum is four big red boxes lifted off the ground, so the street runs on below them. Across the road, Felipe Uribe de Bedout made a sloping paved square where people sit and lie down in the evening.","look":"Go under the red boxes: the open space below them is as important as the rooms above.","open":"Square always open. Museum: check","fee":"Square free. Museum: check","time":"45 minutes outside","q":"Parque Explora, Medellín, Colombia","ll":[6.2706,-75.5656],"s":[3]},
    {"n":"Centro de Desarrollo Cultural de Moravia","t":"One of the last works of Rogelio Salmona, the master of Bogotá brick. It is a small arts centre in a district that grew beside the old city rubbish dump. Rooms sit around patios with water and planting, and ramps lead you up slowly. People from the district use it every day.","look":"Follow the ramps and thin lines of water: Salmona used both to slow you down as you enter.","open":"Check before you go","fee":"Check","time":"45 minutes","q":"Centro de Desarrollo Cultural de Moravia, Medellín, Colombia","s":[3,6]},
    {"n":"Parque Biblioteca León de Greiff (La Ladera)","t":"The quieter library park by Giancarlo Mazzanti, on a hill where a prison once stood. Separate boxes turn to face the city and are joined by a curved passage, and their roofs are used as terraces. Go here if you want to see his idea without the repair story.","look":"The roofs are public steps and seats, so the building also works as a viewpoint over the centre.","open":"Check before you go","fee":"Check","time":"45 minutes","q":"Parque Biblioteca León de Greiff La Ladera, Medellín, Colombia","s":[3]},
    {"n":"Cable Line L to Parque Arví","t":"A second cable goes on from Santo Domingo, over the ridge and for 4.6 km into upland forest. It takes about 15 minutes, and the change from roofs to trees is sudden. At the top there are guided forest walks. It needs half a day, so on 8 January it means dropping Comuna 13 or the centre.","look":"Watch the moment you cross the ridge: the last houses stop and the forest begins.","open":"Wed–Mon from 9 (Sun 8:30), last car back 18. Closed Tue","fee":"COP 26,700 each way for foreigners. Guided walk COP 30,000","time":"Half a day","q":"Estación Arví Metrocable, Santa Elena, Medellín, Colombia","s":[0]}
  ],
  walks: [
    {"n":"New public buildings in the north","h":"1.5–2 hours","grade":1,"start":"Universidad station, metro Line A","route":[{"n":"Parque de los Deseos","t":"Start on the sloping square and look back at the metro line.","ll":[6.2685,-75.566]},{"n":"Parque Explora","t":"Walk below the red boxes by Alejandro Echeverri.","ll":[6.2706,-75.5656]},{"n":"Botanical Garden and Orquideorama","t":"Cross into the garden and rest under the timber hexagons.","ll":[6.2709,-75.564]},{"n":"Centro Cultural de Moravia","t":"Take a short taxi, or walk north by day, to Salmona's brick patios."}],"know":"Flat and easy. Do it by day. We could not confirm the hours of the garden and the Moravia centre, so check both the evening before.","s":[3,4,6]},
    {"n":"The old centre in brick","h":"1–1.5 hours","grade":1,"start":"Parque Berrío station, metro Line A","route":[{"n":"Plaza Botero","t":"Bronze figures in front of the former city hall.","ll":[6.2524,-75.5688]},{"n":"Palacio de la Cultura","t":"Goovaerts' striped Gothic revival palace from 1925.","ll":[6.2527,-75.5682]},{"n":"Metropolitan Cathedral","t":"A huge Romanesque-style brick church by Émile Charles Carré. Work began in 1875 and took almost 50 years.","ll":[6.2548,-75.5637]}],"know":"Go by day, when offices and shops are open. Keep phones and cameras away between stops. After dark, leave by taxi. Check that the cathedral is open inside after the August earthquake.","s":[3]}
  ],
  days: [
    {"d":"2027-01-06","n":"Arrive from Riosucio","steps":[{"at":"13:15","t":"Leave Riosucio by car. Allow about 4 hours, more with holiday traffic or road works."},{"at":"17:30","t":"Reach Medellín around sunset and check in."},{"at":"19:30","t":"Easy dinner near the hotel. Tomorrow starts early, for the rock at Guatapé."}]},
    {"d":"2027-01-08","n":"From the slope to the centre","steps":[{"at":"08:45","t":"Metro Line A to Acevedo, then Line K up to Santo Domingo.","i":0},{"at":"09:30","t":"See the reopened library blocks from outside, and inside if the doors are open.","i":1},{"at":"11:00","t":"Back down to Universidad station for the Orquideorama and the red boxes of Explora.","i":2},{"at":"12:45","t":"Parque Berrío station: Plaza Botero, the striped palace and lunch.","i":4},{"at":"14:45","t":"Metro Line B to San Javier. Meet your local guide for Comuna 13.","i":3},{"at":"18:00","t":"Leave Comuna 13 before dark. Dinner at Mercado del Río."}]}
  ],
  eat: [
    {"n":"Bandeja paisa","t":"Beans, rice, minced meat, pork crackling, egg, plantain, avocado and arepa on one plate. It is lunch, not dinner, and one is enough for two people."},
    {"n":"Mondongo","t":"A thick tripe soup with potato and coriander. You add banana, avocado and lime yourself."},
    {"n":"Buñuelo with coffee","t":"A round, salty cheese fritter sold hot in bakeries, best in the morning."},
    {"n":"Fruit at the Minorista market","t":"Ask for lulo, guanábana and zapote as juice, with water or with milk."}
  ],
  around: "The metro is simple and fast. A single ride costs COP 4,400, or COP 3,820 with a personal Cívica card, and Line K is included. You can also tap a Visa or Mastercard. Line L to Arví has its own, higher fare. Use app taxis at night and up steep streets.",
  climate: {"lo":17,"hi":27,"rain":2,"t":"Early January is one of the drier times of the year, warm by day and mild at night. A short afternoon storm is still possible. Thunder or strong wind can stop the cable cars for a while, so ride them in the morning."},
  safe: "The 7.4 earthquake of 10 August 2026 broke roofs and walls on the edge of the city. We found no notice of a sight closed because of it, but could not check each building. In Comuna 13 stay on the main route with your guide and leave before dark. Around Plaza Botero, watch for phone thieves. At night the main risk is drugged drinks. UK advice of 18 December 2026 warns about Urabá and Bajo Cauca, not Medellín.",
  tips: [
    "Do not try Arví and Comuna 13 on the same day. Line K alone already gives you the view.",
    "Tuesday is the closed day for Line L and Arví. Your free day, 8 January, is a Friday.",
    "Put money for the whole day on one metro card, or tap a bank card.",
    "Ask the library staff what changed in the repair. The district waited 11 years for it.",
    "For a UVA, ask your guide which one is open and near. They are old water tank sites turned into public terraces."
  ],
  src: [
    ["How to get to Parque Arví on Metrocable Line L (12 December 2026)","https://colombiamove.com/blog/en/como-llegar-parque-arvi-metrocable-linea-l/"],
    ["Alcaldía de Medellín: Parque Biblioteca Santo Domingo Savio (22 October 2026)","https://www.medellin.gov.co/es/sala-de-prensa/noticias/el-parque-biblioteca-santo-domingo-savio-vuelve-a-ser-un-simbolo-de-encuentro-cultura-y-esperanza-para-medellin/"],
    ["El Espectador: the former Biblioteca España reopens","https://www.elespectador.com/colombia/medellin/tras-11-anos-cerrada-la-antigua-biblioteca-espana-reabre-sus-puertas-en-medellin/"],
    ["Culture Trip: Medellín's architectural landmarks","https://theculturetrip.com/south-america/colombia/articles/tour-medellins-architectural-landmarks/"],
    ["ArchDaily: Orquideorama, Plan B Arquitectos + JPRCR Arquitectos","https://www.archdaily.com/832/orquideorama-plan-b-architects-jprcr-architects"],
    ["El Colombiano: metro hours, Christmas 2026 and New Year","https://www.elcolombiano.com/inicio/cambios-horario-metro-de-medellin-navidad-2026-AE44400077"],
    ["ARQA: Centro de Desarrollo Cultural Moravia","https://arqa.com/editorial/medellin-r/centro-de-desarrollo-cultural-moravia"],
    ["UK travel advice: Colombia, regional risks (18 December 2026)","https://www.gov.uk/foreign-travel-advice/colombia/regional-risks"],
    ["Wikipedia: 2026 Colombian earthquake","https://en.wikipedia.org/wiki/2026_Colombian_earthquake"]
  ]
},
"guatape": {
  story: [
    "The rock is far older than the lake. It is granite that cooled underground about 65 million years ago, and stayed standing while softer ground around it wore away. In July 1954 Luis Eduardo Villegas López, Pedro Nel Ramírez and Ramón Díaz climbed it in five days, fixing wooden poles to the wall. The staircase that people use today is folded into the long crack in the rock.",
    "In the 1970s a hydroelectric dam flooded the valley. The old town of El Peñol went under water and its people moved to a new one. Guatapé lost farmland but kept its streets, and turned to boats and visitors. Its house fronts carry zócalos, painted cement reliefs along the lower wall. They protect the wall from rain and knocks, and a town rule now protects them."
  ],
  sights: [
    {"n":"Piedra del Peñol","t":"A bare granite dome about 200 metres high, with a staircase of a little over 700 steps folded into its only big crack. The climb takes 15–30 minutes at a calm pace. The top is at about 2,135 metres, and the view shows how the flooded hills became islands.","look":"On the west face, find the huge white G and one stroke of a U. Guatapé began to paint its name, and people from El Peñol stopped it.","open":"Go early. Check hours before you go","fee":"COP 35,000 for foreigners. Bring cash","time":"1.5 hours","q":"Piedra del Peñol, Guatapé, Antioquia, Colombia","ll":[6.2195,-75.1792],"wiki":["en:El Peñón de Guatapé","es:Piedra del Peñol"],"s":[0,1]},
    {"n":"Calle del Recuerdo and the zócalos","t":"The street everyone photographs, stepped and full of colour. Zócalos are shallow reliefs on the lower third of the house fronts, made in cement and then painted. Subjects include fishing, birds, flowers, boats and plain geometry. Early in the day, before the groups, it is easy to read them house by house.","look":"Some panels show the work of the family or shop behind the door. Try to guess before you read the sign.","open":"Always open","fee":"Free","time":"45 minutes","q":"Calle del Recuerdo, Guatapé, Antioquia, Colombia","s":[0]},
    {"n":"Main square and white church","t":"The square is the centre of daily life, with a white church on one side and painted houses around it. Sit here after the rock. The streets one block behind the waterfront are calmer, and lunch there costs less than beside the lake.","look":"Compare the zócalos here with those on Calle del Recuerdo: some have simple shapes, others whole scenes.","open":"Square always open. Church: check","fee":"Free","time":"30 minutes","q":"Parque Principal, Guatapé, Antioquia, Colombia","ll":[6.2326,-75.1587],"s":[0]},
    {"n":"Malecón and a boat on the reservoir","t":"The malecón is the lakeside walk, and boats leave from it. A shared boat of 8–15 people takes 45–90 minutes. A private one is charged by the hour, so for four people the cost can be close. From the water you see drowned hills and the rock from far away.","look":"A bare band of earth along the shore: it shows how far the dam operators have let the water drop.","open":"Daytime. Agree time and price first","fee":"Shared COP 20,000–35,000 each. Private 100,000–150,000 an hour","time":"1–1.5 hours","q":"Malecón de Guatapé, Antioquia, Colombia","ll":[6.2338,-75.1592],"s":[0]},
    {"n":"Site of the old town of El Peñol","t":"The town drowned by the dam lies under part of the lake. One local guide says the old church tower usually shows in January and February, when the water is lower. Ask at the pier if there is anything to see now before you pay for a longer trip.","look":"Ask the boatman to show where the old square was, and where the families went.","open":"Seen from the boat. Ask at the pier","fee":"Part of the boat trip","time":"Part of the boat trip","q":"Viejo Peñol, El Peñol, Antioquia, Colombia","s":[0]}
  ],
  walks: [
    {"n":"Up the rock","h":"1–1.5 hours with time on top","grade":2,"start":"Ticket office at the foot of the rock","route":[{"n":"Foot of the stairs","t":"Buy the ticket here. Look up at the zigzag before you start.","ll":[6.2195,-75.1792]},{"n":"Shrine of the Virgin","t":"A small shrine about halfway up, and a good place to stop for breath."},{"n":"Top","t":"Viewing terraces at about 2,135 metres. Look in every direction before you go down."}],"know":"Step numbers are painted in yellow. Counts differ between 708 and 740. Bring water, sun cream and a hat. Stay off if there is lightning.","s":[0,1]},
    {"n":"Round the painted town","h":"30–60 minutes","grade":1,"start":"The malecón","route":[{"n":"Malecón","t":"Start by the water and check the boat times.","ll":[6.2338,-75.1592]},{"n":"Main square","t":"White church, benches and coffee.","ll":[6.2326,-75.1587]},{"n":"Calle del Recuerdo","t":"The stepped street with the densest colour. Come back by a side street, where it is quieter."}],"know":"Flat apart from a few steps. You can cross the whole town on foot in about half an hour. Take care on wet steps.","s":[0]}
  ],
  days: [
    {"d":"2027-01-07","n":"Rock first, then the town","steps":[{"at":"06:30","t":"Leave Medellín by car or from the north bus terminal. Allow up to 2 hours."},{"at":"08:30","t":"Climb the rock before the groups and the heat.","i":0},{"at":"10:30","t":"Mototaxi or car to town, then read the zócalos street by street.","i":1},{"at":"12:30","t":"Trout lunch one block back from the water.","i":2},{"at":"13:45","t":"Boat on the lake, about one hour.","i":3},{"at":"15:30","t":"Drive back and rest. Tomorrow is a full day in the city."}]}
  ],
  eat: [
    {"n":"Trucha","t":"Trout, fried or with garlic sauce, with rice, salad and a flat fried plantain. Lunch costs about COP 30,000–50,000."},
    {"n":"Bandeja paisa","t":"The big plate of beans, rice, meat, egg and plantain. Better after the climb than before it."}
  ],
  around: "A mototaxi, a small three-wheeled taxi, between the rock and town costs about COP 5,000. In town you walk. The bus from Medellín's north terminal costs about COP 15,000 and the first leaves at 5:30. Tell the driver if you want the rock, not the town. Last buses back leave around 19:00.",
  climate: {"lo":13,"hi":23,"rain":2,"t":"January is in the drier part of the year, but clouds can still build after lunch. It is about 400 metres higher than Medellín and feels cooler, above all on the boat. Bring a light jacket, and sun cream for the bare rock."},
  safe: "We found no report of earthquake damage or closure here after 10 August 2026, and a local guide updated on 17 November describes normal visits. The usual problem is stolen phones on the crowded stairs. The steps are steep and narrow: hold the rail, and wait below in heavy rain or thunder. On the boat, ask for a life jacket and wear it. Do not swim near boats or the dam.",
  tips: [
    "Tell the driver to go to the rock first, not the town. An hour later the stairs can have a queue.",
    "Bring cash. Not every ticket window, mototaxi or boat takes cards.",
    "Skip the zipline at the foot: under a minute, for nearly the price of the climb.",
    "With four people, ask the price of a private boat before you buy shared tickets."
  ],
  src: [
    ["Guatapé guide, updated 17 November 2026","https://colombiamove.com/blog/es/guatape-colombia-travel-guide/"],
    ["Wikipedia: El Peñón de Guatapé","https://en.wikipedia.org/wiki/El_Pe%C3%B1%C3%B3n_de_Guatap%C3%A9"],
    ["Wikipedia: 2026 Colombian earthquake","https://en.wikipedia.org/wiki/2026_Colombian_earthquake"]
  ]
},
"jardin": {
  story: [
    "Jardín was founded in the 1860s by families from older Antioquia towns who moved south to open new land. They brought a simple plan: a square, a church, and long houses of earth and timber with balconies and inner patios. Coffee paid for the painted doors and chairs. Because no main road passes through, much of that town is still in daily use.",
    "The basilica changed the scale. It is a neo-Gothic church in dark cut stone, at the end of a square of low, bright houses. The earthquake of 10 August 2026 damaged it inside, and buildings nearby as well. Jericó, over the hills, grew in the same period on steeper ground. It is the birthplace of Laura Montoya, Colombia's first saint. The earthquake left its mark on streets there too."
  ],
  sights: [
    {"n":"Main square, with the basilica from outside","t":"A square of flowers, painted chairs and coffee tables, closed at one end by the grey neo-Gothic basilica. The contrast is the point: dark stone against turquoise, yellow and red. The church was damaged inside in August 2026. We could not confirm that it is open, so plan to see only the outside.","look":"The painted chairs belong to different cafés: each has its own colours and pictures.","open":"Square open. Church: damaged, treat as closed until you hear more","fee":"Free","time":"1 hour","q":"Parque Principal El Libertador, Jardín, Antioquia, Colombia","ll":[5.5987,-75.8194],"s":[0,1,2,3]},
    {"n":"Cock-of-the-rock at Jardín de Rocas","t":"A small private reserve outside the centre where bright red male birds gather to call and dance for the females. The end of the day is the usual time to go. Sources disagree about the distance and the fee, so ask at your hotel, and ask if the reserve opened again after the earthquake.","look":"Listen before you look: the males grunt and squeal, and the sound shows you which tree to watch.","open":"Late afternoon is best. Check before you go","fee":"Check, sources disagree","time":"2 hours","q":"Reserva Natural Jardín de Rocas, Jardín, Antioquia, Colombia","s":[0,1]},
    {"n":"La Garrucha and the Cristo Rey side","t":"La Garrucha is a simple cable box that carries people over a stream gorge to the town. A newer cable car crosses the valley, and Cristo Rey is the viewpoint on the hill. Ask in town which of the two runs. The fare here is from before the earthquake.","look":"From the viewpoint, see how large the stone church looks beside the low houses.","open":"Check that they run before you go","fee":"Cable car COP 8,000 return (June 2026). La Garrucha: check","time":"2 hours","q":"La Garrucha, Jardín, Antioquia, Colombia","s":[0,1]},
    {"n":"Cueva del Esplendor","t":"A waterfall drops through a hole in the roof of a cave. It is about 3 hours on foot from town, or 50 minutes by jeep, 30 minutes on a path and a steep 20 minutes down. Visits are in groups only. We could not confirm that the cave is open after the earthquake, so do not go without a guide's word.","look":"Look up at the round hole: daylight comes in by the same way as the water.","open":"Groups only. Confirm with a guide that it is open","fee":"Entry COP 15,000 (June 2026). Jeep or horse extra","time":"Half to full day","q":"Cueva del Esplendor, Jardín, Antioquia, Colombia","s":[0,1]}
  ],
  walks: [
    {"n":"La Herrera path and La Garrucha","h":"1.5–2 hours","grade":1,"start":"Main square, Jardín","route":[{"n":"Main square","t":"Leave with water and small cash.","ll":[5.5987,-75.8194]},{"n":"La Herrera path","t":"A country path. A small waterfall, Cascada del Amor, is about 20 minutes away on foot."},{"n":"La Garrucha","t":"After about an hour of walking, ride the cable box over the gorge and back to town."}],"know":"The path is slippery after rain. Ask in town first if the path is clear and La Garrucha runs. If not, do not start.","s":[0]},
    {"n":"Up to Cristo Rey","h":"2 hours up and down","grade":2,"start":"Calle 11 with Carrera 2","route":[{"n":"Edge of town","t":"The climb starts where the street ends."},{"n":"Café Jardín","t":"A coffee stop about 15 minutes on foot from the viewpoint."},{"n":"Cristo Rey","t":"The viewpoint over town, church and coffee hills."}],"know":"About 1 hour up by the short way, 1.5 hours by the La Salada path. Go in the morning, and ask first if the path is clear.","s":[0]}
  ],
  days: [
    {"d":"","n":"Arrive, square and birds","steps":[{"at":"08:00","t":"Bus from Medellín's south terminal, about 4 hours."},{"at":"12:30","t":"Trout lunch, then the square and the church from outside.","i":0},{"at":"15:30","t":"Go to Jardín de Rocas and wait for the birds, if your hotel says it is open.","i":1},{"at":"19:00","t":"Coffee or aguardiente, an aniseed spirit, on the painted chairs."}]},
    {"d":"","n":"Hill and path","steps":[{"at":"08:00","t":"Climb to Cristo Rey while it is cool."},{"at":"12:30","t":"Lunch in town and a rest."},{"at":"15:00","t":"La Herrera path and La Garrucha, if dry and running.","i":2}]}
  ],
  eat: [
    {"n":"Trout","t":"Farmed around town. Roadside places charge about COP 22,000–28,000."},
    {"n":"Calentado","t":"Breakfast of yesterday's beans and rice, fried together, with egg and arepa. About COP 12,000 at a café by the square."},
    {"n":"Local coffee","t":"Grown on the slopes you see. Ask for a filter coffee, not only the small black tinto."}
  ],
  around: "On foot in town, with tuk-tuks for the hills. Buses from Medellín cost about COP 45,000 and take about 4 hours. Jericó is about 3 hours away: taxi to Andes, then a chiva, an open wooden bus, with two departures a day. From Pereira, go by bus to Riosucio and then by chiva.",
  climate: {"lo":12,"hi":23,"rain":2,"t":"Mid-December to mid-March is one of the two sunnier times of the year. Mornings can be cold, around 12 °C, and days are mild. Rain still comes some afternoons, so do paths in the morning and carry a jacket."},
  safe: "The earthquake of 10 August 2026 damaged the basilica inside and buildings around it, and loose stone fell in the centre. We found no confirmed date when the church opened again. Jericó also had damage in its streets. Ask your hotel in both towns what is open, and do not enter fenced buildings. The road has fog, blind curves and a single-lane part near Puente Iglesias after rain, so travel by day.",
  tips: [
    "For the two-month trip this could replace Ciudad Perdida and Tayrona, 10–17 February, if the Sierra Nevada is unsafe.",
    "Call your hotel first and ask three things: the church, the bird reserve and the road.",
    "Bring cash. The bank machine on the square can be empty at weekends, and many places take no cards.",
    "Come on a weekday for silence, or on Saturday morning for the farmers' market."
  ],
  src: [
    ["Tom Plan My Trip: Jardín","https://www.tomplanmytrip.com/es/blog-colombia/destinos/antioquia/jardin/"],
    ["Destination.com: Medellín and Jardín weekend (6 June 2026)","https://www.destination.com/guides/medellin-jard-n-june-trout-route-antioquia-cloud-forest-fonda-weekend"],
    ["El Colombiano: earthquake damage in Antioquia (11 August 2026)","https://www.elcolombiano.com/antioquia/terremoto-imagenes-danos-antioquia-oriente-suroeste-LD39815925"],
    ["Wikipedia: 2026 Colombian earthquake","https://en.wikipedia.org/wiki/2026_Colombian_earthquake"],
    ["Telemedellín: the church of Jardín and streets of Jericó after the earthquake","https://telemedellin.tv/asi-quedo-iglesia-jardin-y-calles-jerico-terremoto/"]
  ]
},
"barichara": {
  story: [
    "People tell that in 1705 an image of the Virgin appeared on a stone here. Captain Francisco Pradilla y Ayerbe is named as the founder, and the place became a parish in 1750. The builders used what lay under their feet: yellow earth for the walls, clay for the roof tiles, sandstone for the streets and churches. The older people of the area, the Guane, had already made paths along the edge of the high plain.",
    "In the mid-1900s a new main road passed the town by, and the years of political violence cut it off further. So the old streets stayed. In 1975 the centre became a National Monument, and around that time reporters and President Alfonso López Michelsen came to see it. Restoring houses gave the earth builders work again. Groups such as the Fundación Tierra Viva defended the craft, and since 2005 rammed earth is on the town's own heritage list."
  ],
  sights: [
    {"n":"Camino Real to Guane","t":"An old stone path (Camino Real means royal road) from the edge of Barichara down to the small village of Guane. The Guane people made it first. The German trader Geo von Lengerke had it rebuilt in the 1860s, and it was repaired again in 1996. You walk between dry stone walls with the Suárez valley beside you.","look":"The paving itself: these are uneven old stones laid by hand, not a modern footpath.","open":"Open path; go early for the cool","fee":"Check","time":"1.5–2.5 hours one way","q":"Camino Real Barichara Guane, Barichara, Santander, Colombia","ll":[6.6389,-73.2247],"s":[0,1,2]},
    {"n":"The earth houses of the old centre","t":"Tapia pisada means earth beaten hard with a heavy wooden tool inside a wooden mould. The mould then moves along and up. People say these walls keep rooms cool. The skill lives in families: Ramón Atuesta learned it from his, and Nilson Romero has made clay roof tiles for over 30 years.","look":"Find a wall where the lime has come off: the flat layers of beaten earth show like lines in a cake.","open":"Always","fee":"Free","time":"1–2 hours","q":"Parque Principal de Barichara, Barichara, Santander, Colombia","s":[3,4,5],"wiki":["en:Barichara"]},
    {"n":"Cathedral of the Immaculate Conception","t":"The big sandstone church on the main square, dated 1838 by the newspaper El Heraldo. It is the one building that breaks the low line of white houses, so you can see it from most streets. Come once in the morning and once near sunset, when the light is low and warm.","look":"Compare materials: the church shows its bare yellow stone, while the houses around it hide their earth under white lime.","open":"Check before you go","fee":"Check","time":"30 minutes","q":"Catedral de la Inmaculada Concepción, Barichara, Santander, Colombia","ll":[6.6357,-73.223],"s":[3,1]},
    {"n":"Escuela Taller Barichara","t":"A workshop school that teaches young people the trades that keep the town standing. For the architect it is the best place to ask how old methods are taught today, and where cement and iron are slipping in. Write or ask your hotel first, because your visit falls on a Sunday.","look":"Ask to see the wooden mould and the rammer: the whole building method depends on these two simple tools.","open":"Not confirmed for Sundays; ask ahead","fee":"Check","time":"1 hour","q":"Fundación Escuela Taller Barichara, Barichara, Santander, Colombia","s":[4,6]},
    {"n":"Taller de Papel, the paper workshop","t":"A group of women make paper by hand from local plants: fique (a tough plant whose fibre is also used for sacks and rope), pineapple leaves and tobacco. You can take a tour of the steps, and also try to make a sheet yourself.","look":"Hold a finished sheet against the light: the long plant fibres are still visible in it.","open":"Check before you go","fee":"Check","time":"45 minutes","q":"Taller de Papel de Fique, Fundación San Lorenzo, Barichara, Santander, Colombia","s":[1,7]},
    {"n":"Santa Bárbara chapel and the Park of the Arts","t":"The stone chapel stands at the highest point of the town, at the end of a steep walk up. Close to it is the Parque de las Artes Jorge Delgado Sierra, an open-air park of stone sculpture. Together they show both sides of the local stone trade: building and carving.","look":"Turn round at the top: from here the town is one field of clay roofs with a single stone church.","open":"Check before you go","fee":"Check","time":"1 hour","q":"Capilla de Santa Bárbara, Barichara, Santander, Colombia","s":[1]},
    {"n":"Guane: church, fossils and an earth workshop","t":"The end of the walk is a tiny village with a square, the church of Santa Lucía and a small museum with sea fossils, Guane pottery and mummies. The present church is from 1786. At the Casa Taller de la Tierra, Santiago Rivero and Lina Pieruccini work with coloured sand and make small models of earth walls.","look":"The fossils are sea animals, found high in the mountains: this land was once under water.","open":"Museum hours not confirmed; ask at the square","fee":"Check","time":"1–1.5 hours","q":"Parque Principal de Guane, Barichara, Santander, Colombia","s":[1,2,3]},
    {"n":"Salto del Mico viewpoint","t":"A natural rock edge at the side of town with a wide view over the canyon of the Suárez river. This is the simple answer to where to go at sunset. It is a cliff, not a built terrace, so stay back from the edge and take a light for the way home.","look":"The river below is the Suárez, not the Chicamocha: the second canyon is the one you see on Monday.","open":"Outdoors; go before dark","fee":"Check","time":"45 minutes","q":"Mirador Salto del Mico, Barichara, Santander, Colombia","s":[1,3]}
  ],
  walks: [
    {"n":"Camino Real: Barichara to Guane","km":5.5,"h":"1.5–2.5 hours","grade":1,"start":"The signs at the edge of Barichara, near the Piedra de Bolívar","route":[{"n":"Trailhead","t":"Signs explain the path and its rules. Barichara lies at about 1,310 m.","km":0,"ll":[6.6389,-73.2247]},{"n":"The first slope","t":"The steepest part comes at once, down off the ridge. Take it slowly."},{"n":"Two road crossings","t":"The path meets the road early on, then again about 10 minutes later."},{"n":"Farms","t":"One or two farms may sell cold drinks. Do not count on it; carry water."},{"n":"Guane square","t":"Church, museum and shade. Buses back leave from here.","km":5.5}],"know":"No guide needed. Almost all downhill to Guane, so do it in this direction. The stones are slippery when wet. A visitor in 2018 found an hourly bus back from the square, about 20 minutes; check today's last bus before you start, or call a tuk-tuk.","s":[0,1,2,3]},
    {"n":"Earth and stone: a walk through town","h":"2 hours with stops","grade":1,"start":"The main square","route":[{"n":"Cathedral and square","t":"Start with bare stone, then turn to the white earth houses.","ll":[6.6357,-73.223]},{"n":"The side streets","t":"Look for worn walls, stone door frames and deep roof edges that keep rain off the earth."},{"n":"Santa Bárbara chapel","t":"A steep climb to the highest point of town."},{"n":"Park of the Arts","t":"Stone sculptures in the open air, close to the chapel."},{"n":"Cemetery","t":"Many graves are carved in the local stone."},{"n":"Salto del Mico","t":"End at the canyon edge for the last light."}],"know":"The streets are steep and paved with stone slabs. Wear shoes with grip. The order can change: ask at your hotel for the shortest way between the last stops.","s":[1,3]}
  ],
  days: [
    {"d":"2027-01-09","n":"Arrive and look up at the walls","steps":[{"at":"10:30","t":"Leave Bucaramanga airport by car. Allow 3 to 3.5 hours, more on a holiday weekend."},{"at":"14:30","t":"Arrive, drop bags, rest. Ask the hotel to call the workshops for Sunday."},{"at":"16:00","t":"First slow walk: the square and the earth houses.","i":1},{"at":"17:15","t":"Walk to the canyon edge for sunset.","i":7},{"at":"19:30","t":"Dinner at Elvia Cocina Local. Book; this is a holiday weekend."}]},
    {"d":"2027-01-10","n":"The royal path, then the craft","steps":[{"at":"07:00","t":"Start the Camino Real while it is cool. Two litres of water each.","i":0},{"at":"09:30","t":"Guane: church, museum if open, and the earth workshop.","i":6},{"at":"11:30","t":"Bus or tuk-tuk back. Lunch and a rest in the hot hours."},{"at":"15:00","t":"Paper workshop or Escuela Taller, whichever has agreed to open on Sunday.","i":4},{"at":"16:45","t":"Up to Santa Bárbara and the sculpture park.","i":5},{"at":"19:00","t":"Dinner at Shambalá, then early to bed: Monday starts before dawn."}]}
  ],
  eat: [
    {"n":"Hormigas culonas","t":"Large roasted ants, salty and crisp, sold in small bags. They are gathered in the rainy season, so in January you may only find stored ones."},
    {"n":"Cabrito con pepitoria","t":"Young goat, roasted or stewed, with a dry rice dish made from the inner parts. It is the Sunday lunch of the region."},
    {"n":"Mute santandereano","t":"A thick soup of corn, vegetables and meat. One bowl is a full meal."},
    {"n":"Sabajón and cane juice in Guane","t":"Sabajón is a sweet, creamy drink with alcohol. Guane is the usual place to try it, after the walk and not before."}
  ],
  around: "Everything in town is on foot, on steep stone streets. Tuk-tuks, called motocarros, wait near the square; ask the price before you get in. Buses to San Gil cover 22 km in about 45 minutes. From San Gil towards Barichara they leave every 20–30 minutes. For Guane, check the bus times on the square.",
  climate: {"lo":18,"hi":28,"rain":1,"t":"January is in the drier part of the year. Mornings are fresh, midday sun is strong and the stone streets give back the heat. Walk before 10:00 and after 16:00. Nights are mild, so a thin jacket is enough."},
  safe: "The real risks here are small: heat, sunburn and a twisted ankle on uneven stone. The Camino Real gets slippery when wet and has little help nearby, so go in a group and by daylight. The viewpoints are natural cliffs. We did not find a current official security report for the town itself; ask your hotel if the path is fine that week.",
  tips: [
    "Buy small paper goods or a stone piece from the maker. Machine-cut stone is also sold; ask how it was made.",
    "Ask builders where the earth comes from. The old test is to press a handful and see if it holds.",
    "If the path to Guane is too short for you, another old path leads to Cabrera, about 7 km and 2 hours.",
    "Take cash in small notes. Workshops, tuk-tuks and farms on the path may not take cards."
  ],
  src: [
    ["Komoot: Camino Real, Barichara to Guane","https://www.komoot.com/highlight/4016463"],
    ["Calendario de Colombia: Guide to Barichara","https://www.calendariodecolombia.com/turismo/guia-para-visitar-barichara-y-que-hacer-en-el-pueblo-mas-bonito-de-colombia"],
    ["Nomadic Niko: Camino Real (2018)","https://nomadicniko.com/2018/06/25/camino-real/"],
    ["El Heraldo: Barichara, born from the earth (2022)","https://www.elheraldo.co/sociedad/2022/04/17/barichara-un-destino-cultural-nacido-de-la-tierra-902019/"],
    ["Universidad de los Andes: Tourism, heritage and crafts in Barichara","https://cienciassociales.uniandes.edu.co/opca/articulo/turismo-patrimonio-y-ofi-cios-artesanos-un-escenario-de-tensiones-para-la-nueva-barichara"],
    ["Radio Nacional: Building with earth in Barichara (2020)","https://www.radionacional.co/noticias/cultura/construccion-tierra-baricharra-santander"],
    ["Vanguardia: Barichara and its Escuela Taller (column)","https://www.vanguardia.com/opinion/columnistas/jose-manuel-acevedo/barichara-y-su-escuela-taller-MEVL439027"],
    ["UPB Bucaramanga: Women, paper and art","https://plataforma.bucaramanga.upb.edu.co/acontecer/mujeres-papel-y-arte"],
    ["Tom Plan My Trip: Chicamocha canyon and the path to Cabrera","https://www.tomplanmytrip.com/es/canon-de-chicamocha-santander-colombia/"]
  ]
},
"chicamocha": {
  story: [
    "The Chicamocha river cut this canyon through dry mountains, and people had to find ways across it. The Guane made the first path, to reach their ceremonial places near today's Los Santos. The Spanish rebuilt it as a zigzag for mules, with stone paving, side walls and an even slope of about 15 percent. Villages grew where a loaded mule needed to rest. Jordán, at the bottom by the river, was one of them.",
    "In the 1800s tobacco and other goods left Santander this way. The German trader Geo von Lengerke pushed for better roads, and in 1864 a hanging bridge about 90 metres long opened at Jordán. David McCormick, an Irishman, designed it. Travellers paid to cross. When traffic moved to modern roads, Jordán lost its purpose and most of its people. A local newspaper counted 56 in the village centre. The national park with its cable car is a separate, much newer place."
  ],
  sights: [
    {"n":"The stone path from Los Santos to Jordán","t":"A mule road from colonial times, about 3 metres wide, that drops nearly 900 m from the plateau to the river. It is the strongest walk of this trip for anyone who likes how things are built: the bends, the walls and the slope were all planned for loaded animals.","look":"At the bends, see how the paving and the low side walls hold the road on the slope and lead water away.","open":"Open path; start at first light","fee":"Check","time":"Up to 3 hours down","q":"Camino Real Los Santos Jordán, Los Santos, Santander, Colombia","s":[0,1]},
    {"n":"Jordán village","t":"A few streets, a church and a square at 425 m, with very few people living in the centre. It was once a stop on a busy trade road. Now it is mostly quiet and very hot. There are a couple of simple places to sleep and eat, so it can also be a base for a second day.","look":"Count the closed houses around the square: the size of the village still shows how busy the road once was.","open":"Always; food only if you order ahead","fee":"Free","time":"1 hour","q":"Parque Principal, Jordán, Santander, Colombia","s":[0,1]},
    {"n":"The bridge at Jordán","t":"In 1864 a hanging bridge opened here, about 90 m long, planned by the Irishman David McCormick and built over roughly five years. It was a toll bridge, and the local paper calls it the first in the country. It explains why there is a village in such a hot place.","look":"Ask your guide which parts belong to the first bridge and which were added later.","open":"Outdoors","fee":"Check","time":"20 minutes","q":"Puente de Lengerke, Jordán, Santander, Colombia","s":[0,1]},
    {"n":"Cable car across the canyon","t":"This is in the Parque Nacional del Chicamocha, also called Panachi, not in Jordán. The cabins go down to the river side and up to the Mesa de Los Santos, the plateau opposite. It shows the depth of the canyon with no walking at all, and it is the better choice if somebody is unwell.","look":"Look down for thin pale lines on the slopes: many are old foot and mule paths.","open":"Park: Wed–Sun and holidays, from 9 or 10 to 18","fee":"COP 86,000 with park entry (late 2025)","time":"20–40 minutes one way","q":"Teleférico Parque Nacional del Chicamocha, Aratoca, Santander, Colombia","s":[2,1]},
    {"n":"The viewpoints of the national park","t":"The park sits on the rim beside the main road between San Gil and Bucaramanga. It is a leisure park more than a nature reserve, with viewpoints, a small Guane museum, goats, ostriches and a water park. Come for the view; you can skip the rest without losing much.","look":"From the rim, compare the two sides: dry, bare slopes below and a flat green plateau on top.","open":"Wed–Sun and holidays, from 9 or 10 to 18","fee":"COP 48,000 adult (late 2025)","time":"1–2 hours","q":"Parque Nacional del Chicamocha, Aratoca, Santander, Colombia","wiki":["en:Chicamocha National Park"],"s":[2,4],"ll":[6.7898,-73.004]},
    {"n":"Monument to the people of Santander","t":"A very large group of bronze figures inside the national park, by the sculptor Luis Guillermo Vallejo. It tells of the Comuneros, the ordinary people of this region who rose against Spanish taxes in 1781. The style is loud and dramatic, and it gives you the local pride in one look.","look":"The tools and simple clothes: these are farmers and workers, not generals.","open":"With the park: Wed–Sun and holidays, from 9 or 10 to 18","fee":"In the park ticket","time":"20 minutes","q":"Monumento a la Santandereanidad, Parque Nacional del Chicamocha, Santander, Colombia","s":[2]}
  ],
  walks: [
    {"n":"Los Santos to Jordán and back up","km":11,"h":"Up to 3 hours down, about 4 hours up","grade":3,"start":"Los Santos, main square","prof":[[0,1310],[5.5,425],[11,1310]],"route":[{"n":"Los Santos","t":"On the plateau at 1,310 m. Fill all water bottles here.","km":0},{"n":"The zigzags","t":"Paved bends with a steady slope. There is very little shade."},{"n":"Jordán and the bridge","t":"The bottom, at 425 m. Rest inside in the hot hours, or meet your car here.","km":5.5},{"n":"Los Santos again","t":"Nearly 900 m of climbing. Only for late afternoon, or after a night in Jordán.","km":11}],"know":"Our advice: walk down only, and book a car to wait in Jordán. The climb back at midday is dangerous, because it can reach 42 °C at the bottom. Take 3–4 litres of water each, salt, hat and long sleeves. The drawing joins the known heights at top and bottom; the real path has many bends. Do not plan on the bus from Jordán; no timetable was found.","s":[0,1]}
  ],
  days: [
    {"d":"2027-01-11","n":"Across the canyon","steps":[{"at":"08:15","t":"Leave Barichara by car. It is a public holiday, so expect traffic."},{"at":"10:30","t":"Cable car first, before the queues grow. The park should be open today; call the day before.","i":4},{"at":"13:00","t":"Lunch on the rim: this is the region of roast and dried goat."},{"at":"14:30","t":"Viewpoints and a slow last look down to the river."},{"at":"16:00","t":"Drive back. Pack tonight: tomorrow starts with the road to the airport."}]}
  ],
  eat: [
    {"n":"Cabro or cabrito","t":"Goat, roasted, stewed or dried. Goats are the main farm animal on these dry slopes, and roadside places near the park cook them."},
    {"n":"Pepitoria","t":"A dry rice dish with chopped goat inner parts and herbs, served beside the meat. Ask for it separately if you are not sure."},
    {"n":"Arepa santandereana","t":"A thin yellow corn cake with ground pork crackling in the dough. Good food to carry on the walk."}
  ],
  around: "The two places are not next to each other. The national park is on the main road between San Gil and Bucaramanga. Los Santos and Jordán are reached by smaller roads; between those two a car needs about 10 minutes for 5.7 km. A daily bus from Jordán to Aratoca may exist; we found no timetable. Hire a car with driver.",
  climate: {"lo":22,"hi":35,"rain":1,"t":"January is dry. On the rim it is warm and windy. At the bottom it is a different climate: midday can reach 42 °C and the rock gives off heat. Everything on foot must be finished by about 11:00."},
  safe: "Heat is the danger, not people. At the bottom it can reach 42 °C at midday, there is little shade, and the way out is nearly 900 m up. Turn back early if anyone has a headache, feels sick or stops sweating. Go with a guide. We found no official word that the river is safe for swimming, so stay out of it. Weather or repairs can stop the cable car.",
  tips: [
    "Call the park the day before to ask about the cable car: 321 205 0097. Early 2025 repairs closed it for two weeks.",
    "The park is normally closed on Mondays and Tuesdays. 11 January works only because it is a public holiday.",
    "Expect queues on the holiday Monday, both for the cable car and on the road to Bucaramanga.",
    "The longer route between Jordán and Villanueva is 16 km with 1,200 m of climbing. Leave it out in this heat."
  ],
  src: [
    ["Vanguardia: The story behind the old path of Jordán Sube (2021)","https://www.vanguardia.com/santander/region/la-historia-que-esconde-el-legendario-camino-de-jordan-sube-en-santander-BC3567461"],
    ["Tom Plan My Trip: Chicamocha canyon","https://www.tomplanmytrip.com/es/canon-de-chicamocha-santander-colombia/"],
    ["Infobae: What to do in the Chicamocha canyon in one day (Nov 2025)","https://www.infobae.com/colombia/2025/11/05/canon-del-chicamocha-esto-es-lo-que-puedes-hacer-en-este-majestuoso-lugar-en-un-solo-dia/"],
    ["UPB Bucaramanga: Cable car maintenance dates (2025)","https://plataforma.bucaramanga.upb.edu.co/acontecer/telefericos-de-panachi-y-el-santisimo-estaran-fuera-de-servicio-en-estas-fechas"],
    ["Wikipedia: Chicamocha National Park","https://en.wikipedia.org/wiki/Chicamocha_National_Park"],
    ["Civitatis: Chicamocha canyon hike from Barichara","https://www.civitatis.com/ar/barichara/senderismo-canon-chicamocha/"],
    ["Parques de Santander: opening hours","https://parquesdesantander.com/"]
  ]
},
"cartagena": {
  story: [
    "Pedro de Heredia founded the city in 1533 beside a deep, sheltered bay. Pirates came soon after. When Francis Drake took the town in 1586, Spain sent the Italian engineer Bautista Antonelli to plan proper defences. Building went on for two hundred years, much of it by enslaved Africans. Antonio de Arévalo finished the ring in the 1790s. The walls are coral stone cut from the sea bed, set in lime.",
    "Inside, rich merchants built high houses around a patio, with a shop or store below and a balcony above. Poorer streets such as Getsemaní have low houses with one big window. After independence the port went quiet, and that saved the old town. Money came back around 1900 and brought plaster ornament, domes and the garden suburb of Manga. Bocagrande's towers came later. UNESCO listed the port, walls and monuments in 1984."
  ],
  sights: [
    {"n":"Castillo de San Felipe","t":"A hill turned into a machine for guns. The small first fort went up in the 1650s. Arévalo wrapped the rest around it a century later. Start at the top and walk down through the platforms and tunnels, so that you see how each level protects the one above.","look":"Find the small triangular fort at the very top: it is the oldest part, and everything lower is later.","open":"Daily. Opens 7:00 or 8:00, closes 17:00–18:00; sources differ","fee":"COP 36,000 full price in 2025. Check for 2027","time":"1.5 hours","q":"Castillo de San Felipe de Barajas, Cartagena, Bolívar, Colombia","ll":[10.4225,-75.5391],"m":"san-felipe","s":[0,2,3],"wiki":["en:Castillo San Felipe de Barajas"]},
    {"n":"The walls and Las Bóvedas","t":"The ring of walls is a wide, free walkway with sea wind. Bastions stick out like arrowheads, so that guns could cover the wall on both sides. At the north-east end, Las Bóvedas is a row of vaulted stores with an arcade in front, the last big work of the Spanish engineers.","look":"Put your face close to the stone: you can see pieces of coral and shell in the blocks.","open":"Public space, open all day","fee":"Free","time":"1–1.5 hours","q":"Las Bóvedas, Cartagena, Bolívar, Colombia","ll":[10.4287,-75.5466],"s":[1]},
    {"n":"Colonial houses around Plaza de la Aduana","t":"The best place to read a rich merchant's house. The tall yellow Casa del Marqués del Premio Real has a stone doorway, an entrance hall, an arcade opening to the patio, and balconies on several levels. The square was the customs yard, and the biggest open space in the old town.","look":"Follow the axis from the street door through the hall to the patio: it pulls air through the house.","open":"Square always open; houses from outside","fee":"Free","time":"30 minutes","q":"Plaza de la Aduana, Cartagena, Bolívar, Colombia","ll":[10.4225,-75.5499],"s":[1]},
    {"n":"Palacio de la Inquisición","t":"The Holy Office worked in Cartagena from 1610, but this palace is late colonial. Behind the famous door is a full example of the local house type: entrance, patio, broad stair, long balconies upstairs. Go for the building as much as for the displays.","look":"Before you go in, compare the heavy stone doorway with the light timber balconies beside it.","open":"Mon–Sat 9–18, Sun 10–16 on the site; check before you go","fee":"COP 25,000 in 2025","time":"1 hour","q":"Museo Histórico de Cartagena Palacio de la Inquisición, Cartagena, Colombia","ll":[10.4232,-75.5515],"m":"museo-historico","s":[0,1],"wiki":["es:Palacio de la Inquisición (Cartagena de Indias)"]},
    {"n":"San Pedro Claver","t":"Jesuit church and cloister, close to the harbour where slave ships unloaded. The front is plain coral stone with two towers. The dome is far younger: the French architect Gaston Lelarge gave the city several of these in the early 1900s. The cloister, thick with trees, is the coolest place in the centre.","look":"On the square outside, small scrap-iron figures by Edgardo Carmona show people at everyday work.","open":"Tue–Sun 10–16:30","fee":"COP 28,000 for foreigners","time":"1 hour","q":"Santuario San Pedro Claver, Cartagena, Colombia","ll":[10.4218,-75.551],"m":"san-pedro-claver","s":[0,1],"wiki":["es:Iglesia de San Pedro Claver (Cartagena)"]},
    {"n":"Museo del Oro Zenú","t":"A short, free stop with cold air, which matters at midday. It covers the people who farmed the wet plains south of Cartagena before the Spanish came. Use it as the pause between the Inquisition palace and lunch.","look":"Compare the cast gold with woven patterns: the metalworkers borrowed from basket making.","open":"Tue–Sat 9–17, Sun 10–15. Closed Monday","fee":"Free","time":"40 minutes","q":"Museo del Oro Zenú, Cartagena, Colombia","ll":[10.4235,-75.5509],"m":"oro-zenu","s":[0]},
    {"n":"Museo de Arte Moderno","t":"Modern painting from the Caribbean coast in old port stores beside the wall. It is open later than most museums, so it suits the hot hours after lunch. The rooms were made for goods, not for art, and the thick masonry is half of the visit.","look":"Look up at the arches and beams, and see how little the old store was changed.","open":"Tue–Fri 11–18, Sat–Sun 11–17. Closed Monday","fee":"COP 25,000 in 2025","time":"45 minutes","q":"Museo de Arte Moderno de Cartagena, Cartagena, Colombia","ll":[10.4216,-75.5506],"m":"mam-cartagena","s":[0]},
    {"n":"Convento de San Diego","t":"A former convent on the quietest of the old squares, now the city's school of fine arts. It has pointed arches at the main door and columns cut from single stones. After independence it was a prison, a nautical school, a power plant and an asylum.","look":"Touch one of the columns at the entrance: each is a single piece of stone, not a stack of blocks.","open":"Working school. Check before you go","fee":"Check","time":"20 minutes","q":"Plaza de San Diego, Cartagena, Bolívar, Colombia","ll":[10.4272,-75.5484],"s":[1]},
    {"n":"Convento de La Popa","t":"A white convent on the only real hill, behind the fort. Come for the flowered patio with its two levels of arches, and for the one view that explains the city: old town, bay, lagoons and the long sand strip of Bocagrande.","look":"From the terrace, trace the line of the old walls, then find San Felipe standing between you and the town.","open":"Daily 8:00–17:15","fee":"COP 14,000 in 2025","time":"1 hour","q":"Convento de La Popa, Cartagena, Colombia","ll":[10.4195,-75.525],"s":[0]},
    {"n":"Fuerte de San Fernando, Bocachica","t":"The fort that guarded the narrow sea entrance to the bay, on Tierra Bomba island. It was built after the British attack of 1741 destroyed an older one. It is quieter than San Felipe, and free. You need a boat, so keep it for a spare half day.","look":"Look across the channel for the second battery: ships had to pass between two sets of guns.","open":"Daily 7–18 in 2025","fee":"Free; boat extra","time":"Half a day","q":"Fuerte de San Fernando de Bocachica, Tierra Bomba, Cartagena, Colombia","s":[0,5]}
  ],
  walks: [
    {"n":"Old town for architects","h":"2–3 hours with stops","grade":1,"start":"Torre del Reloj, the clock tower gate","route":[{"n":"Torre del Reloj","t":"The old main gate. The clock and its tower are later than the wall.","ll":[10.4229,-75.5493]},{"n":"Plaza de la Aduana","t":"Merchant houses with stone doors and long balconies.","ll":[10.4225,-75.5499]},{"n":"San Pedro Claver","t":"Plain stone church front and a later dome. Iron figures on the square.","ll":[10.4218,-75.551]},{"n":"Plaza de Bolívar","t":"Shade, the Inquisition palace and the gold museum.","ll":[10.4233,-75.5512]},{"n":"Santo Domingo","t":"One of the oldest churches, with a heavy leaning tower.","ll":[10.4238,-75.5527]},{"n":"Teatro Adolfo Mejía","t":"A theatre of 1911 inside a former convent church.","ll":[10.426,-75.5519]},{"n":"Plaza de San Diego","t":"The former convent, now an art school. Sit down here.","ll":[10.4272,-75.5484]},{"n":"Las Bóvedas","t":"Climb the wall here and go back along it at sunset.","ll":[10.4287,-75.5466]}],"know":"Start at 16:00 and end on the wall. Sunset is about 18:00 in mid-January. There is no shade on the walls. Carry water and keep your phone away from the road.","s":[1]}
  ],
  days: [
    {"d":"2027-01-12","n":"Arrive and see the sea","steps":[{"at":"09:00","t":"Leave the canyon for Bucaramanga airport. About 3 hours by car, then 1 hour in the air."},{"at":"16:00","t":"Bags in Getsemaní. Change into light clothes and drink water."},{"at":"17:00","t":"Walk to the wall by Santo Domingo. Sunset is just before 18:00.","i":1},{"at":"19:30","t":"Dinner at La Cocina de Pepina. Pack a small bag for the islands tonight."}]},
    {"d":"2027-01-15","n":"Back from the islands","steps":[{"at":"12:30","t":"Boat arrives. Drop bags, shower, light lunch."},{"at":"14:45","t":"San Pedro Claver. It closes at 16:30.","i":4},{"at":"16:15","t":"Museo de Arte Moderno, a few steps away. Open until 18:00 on Friday.","i":6},{"at":"18:30","t":"Getsemaní: painted streets first, then a seat on Plaza de la Trinidad."},{"at":"20:00","t":"Dinner at Celele. Book well ahead."}]},
    {"d":"2027-01-16","n":"Fort, museums, walls","steps":[{"at":"08:00","t":"San Felipe at opening, top first, before the stone gets hot.","i":0},{"at":"10:30","t":"Inquisition palace: door, patio, stair.","i":3},{"at":"11:45","t":"Gold museum on the same square, free and cool.","i":5},{"at":"13:00","t":"Lunch at Espíritu Santo, then rest until the heat drops."},{"at":"16:00","t":"Old town walk, starting with the merchant houses.","i":2},{"at":"17:15","t":"Up on the wall at Las Bóvedas. Sunset about 18:00.","i":1}]},
    {"d":"2027-01-17","n":"One last view, then goodbyes","steps":[{"at":"08:00","t":"Taxi up to La Popa for the view that explains the city.","i":8},{"at":"10:00","t":"San Diego square and its former convent. Coffee outside.","i":7},{"at":"12:00","t":"Last lunch for four. The airport is 10–15 minutes away."},{"at":"16:30","t":"For the two who stay: quiet streets of Manga, with villas from around 1900."}]}
  ],
  eat: [
    {"n":"Arepa de huevo","t":"A corn cake fried, opened, filled with a raw egg and fried again. Buy it hot from a street stall in Getsemaní in the morning or at night."},
    {"n":"Mote de queso","t":"Thick soup of yam and salty coast cheese. Found in places that cook food of the region, not on tourist squares."},
    {"n":"Posta negra","t":"Beef cooked slowly in a dark, sweet sauce, with coconut rice and fried plantain. The Sunday dish of the city."},
    {"n":"Cocadas","t":"Coconut sweets, sold under the arches of Portal de los Dulces by the clock tower."}
  ],
  around: "Old town and Getsemaní are small and flat: walk. San Felipe is a short walk from Getsemaní, but there is no shade, so take a taxi at midday. Always take a taxi to La Popa. Agree the fare before you get in. Island boats leave from Muelle de La Bodeguita, just outside the walls.",
  climate: {"lo":24,"hi":31,"rain":1,"t":"January is dry season. Trade winds from the north-east make the wall pleasant in the evening and the sea rough. The sun is strong from 10:00 to 16:00. Plan outside sights before and after, and museums or sleep between."},
  safe: "Most trouble here is about money: menus without prices, boat trips with extras, and sellers who put something in your hand and then ask for payment. Ask the price first, every time. Do not walk up the road to La Popa. Late at night keep to busy streets in Getsemaní and take a taxi between areas. Swim only where a green flag flies.",
  tips: [
    "Church doors open for mass. Go just before evening mass to see interiors that are shut or ticketed in the day.",
    "Architects: the convention centre between Getsemaní and the bay, by Germán Samper's firm, opened in 1982 on the site of the old market.",
    "Door knockers were a sign of family and trade. Large lizards, lions and fish are on the grand houses.",
    "Colonial windows have turned wooden bars. Iron bars usually mean a later, republican change.",
    "Friday and Saturday nights are loud in Getsemaní. Ask for a room at the back."
  ],
  src: [
    ["El Universal: places to visit in Cartagena, hours and prices 2025","https://www.eluniversal.com.co/turismo/2025/01/10/que-lugares-visitar-en-cartagena-de-indias-horarios-y-tarifas-2025/"],
    ["El Universal: Cartagena's most impressive architecture (April 2026)","https://www.eluniversal.com.co/cartagena/2026/04/05/estos-escenarios-revelan-la-arquitectura-mas-impresionante-de-cartagena-y-pocos-los-conocen/"],
    ["El Universal: free entry day at San Felipe (August 2026)","https://www.eluniversal.com.co/cartagena/2026/08/30/hoy-hay-entrada-gratis-al-castillo-de-san-felipe-en-cartagena-requisitos-y-agenda/"],
    ["San Felipe Castle 2026, travel blog","https://www.machupicchu.org/san-felipe-castle-cartagena-2026-castillo-de-san-felipe-de-barajas.htm"],
    ["DIMAR: Muelle La Bodeguita, authorised pier","https://www.dimar.mil.co/muelle-la-bodeguita-lugar-autorizado-para-el-transporte-publico-de-pasajeros-hacia-las-islas-del"],
    ["Nomado: Cartagena islands guide","https://www.nomadotravel.app/es/guides/cartagena-islands-guide"]
  ]
},
"rosario": {
  story: [
    "These islands are old coral reefs. They grew under water, then rose above the sea and became flat, sharp, grey rock with a thin skin of soil. That is why there are few long beaches: most sand is a small pocket between rock and mangrove. Around them the living reef continues. Colombia made it a national park in 1977, mainly to protect what is under the water, not the land.",
    "Black fishing and farming families from Barú used the islands for generations. From the middle of the 20th century, rich families from the cities built holiday houses, often on tiny islands of their own. So you will see villas with private piers next to a simple village. On Isla Grande the community of Orika fought in court for its right to the land and won. Many guides and small hotels there belong to it."
  ],
  sights: [
    {"n":"The reefs around the islands","t":"Shallow coral close to the islands, with parrotfish, angelfish, moray eels, and sometimes eagle rays and green turtles. Go with a boat and a local guide in the first hours of the day, when the wind is lower and the day boats have not come yet.","look":"Listen under water: the scraping sound is parrotfish biting algae off the coral. Their waste becomes white sand.","open":"Early morning is best; depends on the sea","fee":"Park fee and guide extra. Check","time":"2 hours","q":"Islas del Rosario, Cartagena, Bolívar, Colombia","s":[0,1],"wiki":["en:Rosario Islands"]},
    {"n":"Mangrove lagoons","t":"Quiet green water behind the reef, closed in by mangrove. Young reef fish grow up between the roots. Go by kayak or canoe without a motor. On dark nights tiny living things in some lagoons give a blue light when you move the water.","look":"The roots just below the surface: sponges, oysters and small crabs live on them.","open":"Any time by day; light only on dark nights","fee":"Check with your hotel","time":"1.5 hours","q":"Isla Grande, Islas del Rosario, Cartagena, Colombia","ll":[10.178,-75.738],"s":[0]},
    {"n":"Oceanario, San Martín de Pajarales","t":"A sea aquarium on its own small island, with open pools for sharks and reef fish and a research side. It also keeps dolphins and offers contact with them. Some visitors do not want to support that. Decide before you board, because many boat trips stop here.","look":"See how the pools are open to the sea and use its water, not closed tanks.","open":"Check before you go","fee":"Check","time":"45–60 minutes","q":"Oceanario Islas del Rosario, San Martín de Pajarales, Colombia","s":[0,1]},
    {"n":"The Bocachica forts from the boat","t":"The usual route to the islands leaves the bay through the narrow gap called Bocachica. The San Fernando fort stands low on the Tierra Bomba side. It was built after the British attack of 1741. Even if you do not stop, this explains how Cartagena closed its door.","look":"Look on both sides of the channel: the guns of two forts crossed here.","open":"Fort daily 7–18 in 2025; you pass by boat","fee":"Free","time":"5 minutes in passing","q":"Fuerte de San Fernando de Bocachica, Tierra Bomba, Colombia","s":[2]},
    {"n":"Playa Blanca, Barú","t":"The long white beach that most day tours sell together with the islands. It can also be reached by road. The sand is good, but expect crowds, loud music and many sellers in January. You sleep on the islands, so you lose nothing if you miss it.","look":"Walk away from the main landing area: the beach gets quieter with every hundred metres.","open":"Daytime visit; check rules before you go","fee":"Check","time":"Half a day","q":"Playa Blanca, Barú, Cartagena, Colombia","s":[0]}
  ],
  walks: [

  ],
  days: [
    {"d":"2027-01-13","n":"Boat out, dark water at night","steps":[{"at":"07:30","t":"Be at Muelle de La Bodeguita with your hotel's boat name, passport and cash for the port tax."},{"at":"08:30","t":"Boats leave between 8:00 and 10:00. Look for the forts at the bay mouth.","i":3},{"at":"11:00","t":"Settle in. Shade and water while the day boats are here."},{"at":"16:00","t":"The islands get quiet. Swim, or paddle in the mangrove lagoon.","i":1},{"at":"18:00","t":"Sunset, then dinner at your hotel."},{"at":"22:45","t":"The moon has just set: best hour for the glowing lagoon, with a local guide.","i":1}]},
    {"d":"2027-01-14","n":"Reef early, then nothing","steps":[{"at":"07:00","t":"Snorkel with a guide before the wind and the day boats.","i":0},{"at":"10:00","t":"Late breakfast, hammock, book."},{"at":"15:30","t":"Walk the paths of Isla Grande to the village of Orika."},{"at":"17:45","t":"Last swim. Ask your hotel which boat you are on tomorrow, and at what time."}]}
  ],
  eat: [
    {"n":"Fried fish with coconut rice","t":"The island lunch: a whole fish, dark sweet coconut rice, fried plantain and salad. Ask what was caught that day."},
    {"n":"Lobster, with a question first","t":"Beach sellers offer it everywhere. Small ones and those with eggs should stay in the sea. If the size looks wrong, take fish."},
    {"n":"Fresh coconut","t":"Drink the water, then ask the seller to cut it open for the flesh."}
  ],
  around: "On Isla Grande you go on foot along sandy paths; there are no cars. Between islands you need a small boat, arranged by the hotel. Shared boats from Cartagena cost about USD 15–30 return in a 2026 guide. Day boats go back in the middle of the afternoon. If you miss the last one, a private boat is expensive.",
  climate: {"lo":25,"hi":30,"rain":1,"t":"Dry and sunny. This is also the season of strong trade winds. Early hours are usually calmest, and waves grow through the day. Clear water depends on the wind. Sunset is at about 18:00. The moon sets near 22:40 on 13 January and 23:30 on the 14th."},
  safe: "The crossing is the main risk. Wind and waves can be hard in January, and the port authority can delay or stop small boats. Wear a fastened life jacket and refuse a full or unlit boat. Do not cross in the dark. Swim away from boat lanes, because drivers may not see you. Wear shoes on rock: there are sea urchins. Do not count on a doctor on the islands.",
  tips: [
    "Leave from La Bodeguita only. The port authority names it as the authorised pier for these islands. Say no to street sellers with other docks.",
    "Do not touch or stand on coral. Wear a long-sleeved swim shirt instead of a lot of sun cream; use only reef-safe cream.",
    "Before you pay, ask if the port tax and park fee are included. They are often charged on top, in cash.",
    "Bring cash, insect repellent, a torch and medicine. Put everything in a dry bag for the crossing.",
    "If you want the glow, take the first night. The moon sets earlier on the 13th."
  ],
  src: [
    ["Nomado: Islas del Rosario National Park","https://www.nomadotravel.app/en/attractions/islas-del-rosario-national-park"],
    ["Nomado: Cartagena islands guide","https://www.nomadotravel.app/es/guides/cartagena-islands-guide"],
    ["El Universal: Cartagena hours and prices 2025","https://www.eluniversal.com.co/turismo/2025/01/10/que-lugares-visitar-en-cartagena-de-indias-horarios-y-tarifas-2025/"],
    ["DIMAR: Muelle La Bodeguita, authorised pier","https://www.dimar.mil.co/muelle-la-bodeguita-lugar-autorizado-para-el-transporte-publico-de-pasajeros-hacia-las-islas-del"]
  ]
},
"santa-marta": {
  story: [
    "Rodrigo de Bastidas founded Santa Marta in 1525, and it is the oldest Spanish city in Colombia that still stands. He chose a deep, sheltered bay below the Sierra Nevada, where the Tairona people made gold. The Spanish wanted that gold, and war with the Tairona lasted most of the century. The town stayed small. Pirates attacked it often, and Cartagena took the trade and the big stone walls.",
    "Simón Bolívar, who led the fight for independence, died on a farm outside the city in December 1830. Around 1900 a railway and the banana trade brought money, and many houses in the centre got new fronts. Later, coal and containers kept the port busy. In recent decades the old streets were repaired for visitors. So the centre is a mix: white church, low colonial houses, republican fronts, and cranes behind the beach."
  ],
  sights: [
    {"n":"Old centre and Parque de los Novios","t":"A small grid of streets between the sea and the white cathedral, easy to see on foot in two hours. Go in the late afternoon, when the heat drops and the square fills. Belgium's travel advice counts the sights here as safe in principle, and says to keep out of the poorer districts.","look":"The tomb of Rodrigo de Bastidas, who founded the city, is inside the cathedral.","open":"Always; best after 16:00","fee":"Free","time":"2 hours","q":"Catedral Basílica de Santa Marta, Santa Marta, Colombia","ll":[11.2434,-74.211],"s":[1]},
    {"n":"The bay and the seafront","t":"The seafront path follows the town beach, with fishing boats on one side and the port on the other. It is a place to walk and watch, not the best place to swim. In December 2026 the beaches were quiet, because many visitors cancelled after the armed strike.","look":"The rocky island in the bay is El Morro, which once had a fort and now has a lighthouse.","open":"Always; go before dark or stay where it is busy","fee":"Free","time":"1 hour, at sunset","q":"Camellón Rodrigo de Bastidas, Santa Marta, Colombia","s":[0]},
    {"n":"Taganga and Playa Grande","t":"Taganga is a fishing village in a round bay with dry, bare hills. A path along the cliff leads to Playa Grande. France asks for special care here because of attacks and theft. Go in daylight, take no valuables, and come back by boat or before sunset, not after it.","look":"Notice how dry it is: cactus grows here, while the jungle of Tayrona is only a few hills away.","open":"In daylight only","fee":"Free; boat fare: check","time":"Half a day","q":"Taganga, Santa Marta, Colombia","ll":[11.2672,-74.1905],"s":[2],"wiki":["en:Taganga"]},
    {"n":"Minca","t":"A village in the hills behind the city, known for coffee, birds and cooler air. It is a possible day trip on the 15th if you still have energy. Conflict monitors say violence inside Minca is rare, but armed groups have attacked tour transport companies in the region. Ask your hotel that morning.","look":"The coffee grows under tall trees, and that shade is why there are so many birds.","open":"Village always open; go by day","fee":"Free","time":"Half a day to a day","q":"Minca, Santa Marta, Magdalena, Colombia","s":[3]}
  ],
  walks: [

  ],
  days: [
    {"d":"2027-02-10","n":"Museum and trek briefing","steps":[{"at":"10:00","t":"Bus from Barranquilla, about 2 hours. It is the day after Carnival, so book your seats"},{"at":"12:30","t":"Leave your bags and have lunch in the old centre"},{"at":"14:30","t":"Gold museum in the customs house, about 1 hour. Check today's hours first"},{"at":"16:30","t":"See the trek operator: road, park opening, refunds, what to pack"},{"at":"18:00","t":"Sunset on the seafront","i":1},{"at":"19:30","t":"Early dinner around Parque de los Novios","i":0}]},
    {"d":"2027-02-14","n":"Back from the mountains","steps":[{"at":"17:00","t":"Arrive from El Mamey. Shower, and give your wet clothes to a laundry"},{"at":"19:30","t":"Dinner close to your hotel. It is Sunday, so check which kitchens are open","i":0}]},
    {"d":"2027-02-15","n":"A slow Monday","steps":[{"at":"09:30","t":"Late breakfast. The gold museum is usually closed on Monday"},{"at":"11:00","t":"Taxi to Taganga for the bay and Playa Grande, without valuables","i":2},{"at":"15:30","t":"Taxi back, well before dark"},{"at":"16:30","t":"Check that Tayrona opens tomorrow. Buy water, fruit and cash for the park"},{"at":"18:00","t":"Walk in the old centre when it cools down","i":0}]}
  ],
  eat: [
    {"n":"Cayeye","t":"Green bananas, boiled and mashed with butter, with salty white cheese on top. It is the local breakfast and comes from the banana region next door."},
    {"n":"Fish with coconut rice","t":"Fried or grilled fish with sweet brown rice and flat fried plantain. Good at lunch in Taganga."},
    {"n":"Ceviche and shrimp cocktail","t":"Seafood in lime or a pink sauce, sold in small cups. Choose a busy place, because of the heat."}
  ],
  around: "The old centre is flat and small, so walk by day. Use a taxi ordered by your hotel or an app at night and for Taganga; agree the fare first. Vans to Tayrona leave from the public market and cost about COP 15,000–18,000. Travel on the coast road by day only.",
  climate: {"lo":23,"hi":32,"rain":1,"t":"February is dry, sunny and windy. Strong wind from the mountains can blow for days, with dust in the streets and waves in the bay. It is very hot from 11:00 to 15:00. Plan the museum or a rest for those hours, and walk early or late."},
  safe: "The city itself is calmer than the mountains. After security forces killed a leader of the Sierra's armed group, an armed strike closed shops and roads in September 2026, and a soldier died in Guachaca, on the coast road, in October. Hotels were only 33–34% full after it. Belgium (16 December) sees the tourist areas as safe in principle. France warns of attacks and theft in Taganga.",
  tips: [
    "Visit the gold museum on Wednesday the 10th. The 15th is a Monday, when it is usually closed.",
    "Leave your big bag at the hotel during the trek and get a receipt for it.",
    "Do not walk the Taganga cliff path at sunset, although many guides suggest it. Do it before 15:00.",
    "Have a plan B ready: decide with the operator by the evening of the 10th if the trek starts."
  ],
  src: [
    ["La Libertad: tourism and fear, 22 December 2026","https://diariolalibertad.com/2026/12/22/santa-marta-enfrenta-una-temporada-turistica-marcada-por-la-violencia-y-el-temor-en-la-sierra-nevada/"],
    ["Belgium: travel advice, safety in Colombia","https://diplomatie.belgium.be/nl/landen/colombia/reizen-naar-colombia-reisadvies/algemene-veiligheid-colombia"],
    ["France: conseils aux voyageurs, Colombie","https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs/conseils-par-pays-destination/colombie/"],
    ["ACLED: violence near tourist destinations, 9 September 2026","https://acleddata.com/report/escalating-violence-threatens-some-colombias-most-visited-travel-destinations"],
    ["Seguimiento: attack in Guachaca, 23 October 2026","https://seguimiento.co/la-samaria/autoridades-activan-pmu-en-guachaca-tras-ataque-armado-de-las-acsn-90190"],
    ["Colombia Move: Tayrona guide, van and taxi fares","https://colombiamove.com/blog/es/tayrona-national-park-colombia-guide/"]
  ]
},
"ciudad-perdida": {
  story: [
    "People of the Tairona culture began to build Teyuna around the year 800, several centuries before Machu Picchu. They had no flat land, so they made it. They cut into a steep ridge above the Buritaca river, held the earth back with stone walls, and laid out round platforms joined by paths and stairs. Wooden houses with palm roofs stood on these platforms. The wood is gone, so today you see only the stone floors.",
    "The town emptied after the Spanish conquest, and forest covered it. Grave robbers found it in the early 1970s and sold gold and pottery from its tombs. Archaeologists reached it in 1976 and spent years clearing and repairing the terraces. The four peoples of the Sierra Nevada say they always knew the place. It lies in the Kogui-Malayo-Arhuaco reserve, and the national heritage body, ICANH, runs it with their traditional authorities in mind."
  ],
  sights: [
    {"n":"The terraces of Teyuna","t":"Round stone platforms climb a narrow ridge with forest on all sides. Each one was the floor of a house or a meeting place. For an architect, the interest is in the ground: the walls, steps and drains are the building. The highest group has the wide view that you know from photos.","look":"The rings of stone set into the grass, which mark where the walls of round wooden houses stood.","open":"7:00–15:00, on open days only","fee":"COP 75,000; ask if your tour includes it","time":"About 3 hours","q":"Ciudad Perdida Teyuna, Santa Marta, Magdalena, Colombia","ll":[11.038,-73.9252],"wiki":["en:Ciudad Perdida"],"s":[0,1]},
    {"n":"The stone stairs","t":"About 1,200 old steps go from the river up to the first terraces. They are narrow, uneven and often wet. The climb takes 40 to 60 minutes at a steady pace. Going down is harder than going up, so keep your hands free and take your time.","look":"The steps are much shorter than a modern foot, so most people walk down them sideways.","open":"With your guide, 7:00–15:00","fee":"Part of the park entry","time":"40–60 minutes up","q":"Ciudad Perdida Teyuna, Santa Marta, Magdalena, Colombia","s":[2,3]},
    {"n":"Buritaca river crossings","t":"On the second day the path crosses the Buritaca several times. In dry weather you walk through the water or use a bridge. After rain the river rises fast, and the guide decides if and where you cross. This is also the river where groups cool down after walking.","look":"Watch the colour of the water: brown and fast means rain higher up, even when your sky is blue.","open":"With your guide only","fee":"Free","time":"On days 2 and 3","q":"Río Buritaca, Santa Marta, Magdalena, Colombia","s":[3]},
    {"n":"Mutanzhi, a Kogui village","t":"The path passes this Kogui settlement just before the first crossing of the Buritaca. People live here, so it is a home and not an exhibition. You usually see it from the path. Your guide can tell you what the families accept, and when to keep walking.","look":"The houses are round, with earth walls and roofs of dry palm or grass, like the houses that once stood at Teyuna.","open":"Seen from the path","fee":"Free","time":"15 minutes","q":"Mutanzhi, Sierra Nevada de Santa Marta, Colombia","s":[2]},
    {"n":"Wiwa camp","t":"The second camp on the route is the middle point of the trek. You stop here for lunch on day 2 and sleep here on day 3. If you want an easier trip, the five-day version also sleeps here on day 2, which cuts the longest day in half.","look":"You pass here twice, so leave nothing behind at lunch on day 2 that you will want before day 3.","open":"With your group","fee":"Included in the trek","time":"Lunch on day 2, night on day 3","q":"Campamento Wiwa, Ciudad Perdida, Magdalena, Colombia","s":[3]},
    {"n":"The first hill","t":"About 25 minutes after the start there is a place to swim. Then comes a steep climb of about 45 minutes, mostly in the sun, and a long way down to the first camp. Many people find this the hardest hour because of the heat and not the distance.","look":"The steep path is bare clay: dusty when dry and very slippery after a shower.","open":"With your guide only","fee":"Free","time":"Afternoon of day 1","q":"El Mamey (Machete Pelao), Santa Marta, Magdalena, Colombia","s":[3]}
  ],
  walks: [
    {"n":"Lost City trek, 11–14 February","km":48.5,"h":"4 days","grade":3,"start":"El Mamey, also called Machete Pelao, by 4x4 from Santa Marta","route":[{"n":"El Mamey","t":"Day 1, 7–8 km. Lunch and start. A swimming place comes after about 25 minutes, then 45 minutes of steep climbing.","km":0},{"n":"Camp 1 (Adán or Ricardito)","t":"First night, at the end of a long descent.","km":7.5},{"n":"Mutanzhi","t":"Day 2, 14.7 km in all, the longest day. You pass this Kogui village just before the first river crossing.","km":13.7},{"n":"Wiwa camp, lunch","t":"About half of day 2. The path crosses the Buritaca several times.","km":15},{"n":"Camp 3 (Paraíso or Paso Lorenzo)","t":"Second night, about 1 km from the site.","km":22.2},{"n":"Teyuna","t":"Day 3, 13.6 km in all. Climb 1,200 steps, visit with the guide, then walk back down the valley.","ll":[11.038,-73.9252],"km":23.2},{"n":"Wiwa camp, night","t":"Third night.","km":35.8},{"n":"El Mamey","t":"Day 4, 12.7 km. The same hills in the other direction, lunch, then the car to Santa Marta.","km":48.5}],"know":"You must go with an authorised agency and a certified guide. The path has few signs. Distances come from one walker's guide; operators give about 46 km. We found no reliable heights for the camps, so there is no profile. Carry the yellow fever certificate.","s":[2,3,4]}
  ],
  days: [
    {"d":"2027-02-11","n":"Into the foothills, 7–8 km","steps":[{"at":"07:00","t":"Call the operator before you leave: is the road open, and is the park open on the 13th?"},{"at":"08:00","t":"4x4 from Santa Marta to El Mamey"},{"at":"12:00","t":"Lunch in El Mamey, then start walking"},{"at":"13:30","t":"Swim, then the steep climb of about 45 minutes","i":5},{"at":"17:00","t":"Reach camp 1, dinner, early sleep"}]},
    {"d":"2027-02-12","n":"The long day, 14.7 km","steps":[{"at":"06:00","t":"Start early, before the heat"},{"at":"08:30","t":"Pass Mutanzhi. Ask before any photo","i":3},{"at":"09:00","t":"First crossing of the Buritaca","i":2},{"at":"11:30","t":"Lunch at Wiwa camp","i":4},{"at":"16:30","t":"Reach camp 3, about 1 km from the site"}]},
    {"d":"2027-02-13","n":"Teyuna, then back, 13.6 km","steps":[{"at":"06:00","t":"Climb the 1,200 steps with a small bag. Your guide sets the start time","i":1},{"at":"07:00","t":"The park opens. Walk the terraces with the guide","i":0},{"at":"10:30","t":"Down the steps, slowly, and back to camp 3 for your bags"},{"at":"12:30","t":"Walk down the valley"},{"at":"16:30","t":"Night at Wiwa camp","i":4}]},
    {"d":"2027-02-14","n":"Out to the road, 12.7 km","steps":[{"at":"06:00","t":"Leave Wiwa camp and cross the river again","i":2},{"at":"09:30","t":"Rest and drink near camp 1 before the last climb"},{"at":"13:00","t":"Lunch in El Mamey"},{"at":"14:30","t":"4x4 back to Santa Marta, before dark"}]}
  ],
  eat: [
    {"n":"Camp meals","t":"Cooks travel with the group or work in the camps. Expect rice, beans, plantain, and chicken or fish. Tell the operator before the trek if you eat no meat."},
    {"n":"Agua de panela","t":"Water with raw cane sugar, hot or cold, often with lime. It is a good drink after a hot climb."},
    {"n":"Fresh fruit","t":"Guides cut pineapple, watermelon or orange at rest stops. Eat it, because you lose a lot of water and salt."}
  ],
  around: "There is no road after El Mamey. You walk, and you carry your own bag. Mules can carry bags on part of the route, but not every tour includes them, so ask for the price first. The 4x4 from Santa Marta follows the coast road east, the same road that armed groups have blocked.",
  climate: {"lo":18,"hi":30,"rain":1,"t":"February is in the dry season, the best time for this trek. Days are hot and very humid, and nights at the camps feel cool when your clothes are wet. A shower is still possible. Expect dust on the hills, lower rivers and more walkers than in the wet months."},
  safe: "Not certain for February. Armed groups fight here. In September 2026 the national parks service stopped field trips in the Sierra; on 23 October a soldier was killed in Guachaca, on the access road. The site reopened on 16 October. The UK (18 December) says go only on an organised tour. France accepts guided treks. The 2027 calendar of 17 December sets no dates for this site and leaves them for later, so ask your operator to confirm in writing. Decide again on 8–10 February.",
  tips: [
    "Ask the operator in writing: what do you refund if the road is blocked, the park closes or your government changes its advice?",
    "Get the yellow fever vaccine at least 10 days before. Bring the paper certificate, in a plastic bag.",
    "Pack two sets of clothes: one for walking, wet every day, and one dry set only for the night.",
    "Ask if the COP 75,000 park entry, insurance and return transport are in the price.",
    "Check that your own travel insurance pays for this region and for rescue on foot or by helicopter."
  ],
  src: [
    ["ICANH: Teyuna, opening hours and fees","https://www.icanh.gov.co/parques-icanh/parque-arqueologico-teyuna/horarios-y-tarifas"],
    ["ICANH: Teyuna reopens on 16 October 2026","https://www.icanh.gov.co/prensa/actualidad-icanh/el-parque-arqueologico-nacional-teyuna-ciudad-perdida-reabrira-al-publico-el-16-de-octubre-de-2026"],
    ["Santa Marta Travel: Ciudad Perdida trek 2026","https://santamarta.travel/guia/ciudad-perdida-teyuna-guia-completa-del-trek-2026"],
    ["Uncornered Market: Lost City trek guide","https://uncorneredmarket.com/lost-city-trek-colombia/"],
    ["UK travel advice: Colombia, regional risks","https://www.gov.uk/foreign-travel-advice/colombia/regional-risks"],
    ["France: conseils aux voyageurs, Colombie","https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs/conseils-par-pays-destination/colombie/"],
    ["Belgium: travel advice, safety in Colombia","https://diplomatie.belgium.be/nl/landen/colombia/reizen-naar-colombia-reisadvies/algemene-veiligheid-colombia"],
    ["Vanguardia: activities stopped in the Sierra Nevada","https://www.vanguardia.com/colombia/2026/09/25/tayrona-mantiene-restricciones-y-suspenden-actividades-en-la-sierra-nevada-de-santa-marta/"],
    ["Seguimiento: attack in Guachaca, 23 October 2026","https://seguimiento.co/la-samaria/autoridades-activan-pmu-en-guachaca-tras-ataque-armado-de-las-acsn-90190"],
    ["ICANH: opening hours and planned closures 2027","https://www.icanh.gov.co/prensa/actualidad-icanh/horarios-de-atencion-y-cierres-programados-2027"],
    ["Expotur: is Colombia safe, with trek prices","https://expotur-eco.com/en/is-colombia-safe-to-visit/"]
  ]
},
"tayrona": {
  story: [
    "Here the Sierra Nevada, the highest coastal mountains in the world, runs straight into the Caribbean. Its last hills form a row of deep bays with dry forest in the west and wet jungle in the east. The big round boulders on the beaches are very old rock from the mountain. Rain, salt and heat have worn off their corners over a very long time, and the sea has washed away the earth around them.",
    "The Tairona lived on this coast before the Spanish came, and they left stone paths and terraces in the forest. Colombia made the area a national park in the 1960s. For the four indigenous peoples of the Sierra Nevada it is still sacred land. The park therefore closes three times a year, by agreement with them, so that the land can rest. Your visit starts just after one of these closures."
  ],
  sights: [
    {"n":"La Piscina","t":"The name means the swimming pool. A line of rocks in front of the beach breaks the waves, so the water is usually calm. It is the one beach that our source clearly recommends for swimming. It lies about 20 minutes on foot after Arrecifes, on the way to Cabo San Juan.","look":"From the sand, follow the line of white foam out at sea: it shows the rocks that protect you, and where to stop.","open":"Park hours; check before you go","fee":"Park entry","time":"2 hours","q":"Playa La Piscina, Parque Tayrona, Santa Marta, Colombia","s":[0]},
    {"n":"Cabo San Juan del Guía","t":"Two small bays meet at a rock with a wooden hut on top. It is the most famous view in the park and the busiest place. Swimming depends on the day. Look at the flags, ask the lifeguard, and stay out if the sea is rough.","look":"Climb to the hut on the rock: one side of the sand can be calm while the other has waves.","open":"Park hours; check before you go","fee":"Park entry","time":"2–3 hours","q":"Cabo San Juan del Guía, Parque Tayrona, Santa Marta, Colombia","s":[0],"wiki":["es:Parque nacional natural Tayrona"]},
    {"n":"Arrecifes","t":"A long, open beach with huge boulders, and the first main beach on the path from Cañaveral. Never swim here, not even up to your knees. The currents are strong, change without warning, and people drown. Come for the view and the sound, and swim 20 minutes further on.","look":"Smooth, darker lanes between the breaking waves: a current like that pulls out to sea.","open":"Park hours; check before you go","fee":"Park entry","time":"30 minutes","q":"Playa Arrecifes, Parque Tayrona, Santa Marta, Colombia","s":[0]},
    {"n":"Cañaveral","t":"This is the start of the path to the beaches, inside the El Zaino gate. You can fill your water bottles here. From this point it takes about 90 minutes on foot to Arrecifes, through forest and over boulders. It is also the last easy place to turn round.","look":"Stand still for five minutes in the first forest: monkeys show themselves by falling leaves before you see them.","open":"Park hours; check before you go","fee":"Park entry","time":"30 minutes","q":"Cañaveral, Parque Tayrona, Santa Marta, Colombia","s":[0,1]},
    {"n":"Playa Cristales","t":"A quieter beach in another part of the park. The water is reasonable for swimming when the sea is calm, and not when there is wind. It is not on the Cabo San Juan path, so it needs a day of its own. Ask at the gate how to reach it.","look":"Look from above before you go in: on a calm day you can see the change from sand to rock under the water.","open":"Park hours; check before you go","fee":"Park entry; boat fare: check","time":"Half a day","q":"Playa Cristal, Parque Tayrona, Santa Marta, Colombia","s":[0]},
    {"n":"Playa Brava","t":"A wild beach with few people, for walkers who want space more than a swim. Swimming is difficult here because of the open sea. In September 2026 the park listed it among the areas under special watch, so ask the rangers first and do not go alone.","look":"Compare the waves with La Piscina: this is what the coast looks like with no rocks in front of it.","open":"Ask the rangers first","fee":"Park entry","time":"A full day","q":"Playa Brava, Parque Tayrona, Santa Marta, Colombia","s":[0,1]}
  ],
  walks: [
    {"n":"Cañaveral to Cabo San Juan","h":"About 2 hours each way","grade":2,"start":"Cañaveral, inside the El Zaino gate","route":[{"n":"El Zaino gate","t":"Show your booking, passport and yellow fever certificate. Pay for the insurance here."},{"n":"Cañaveral","t":"Fill your bottles. The path starts here."},{"n":"Arrecifes","t":"About 90 minutes from Cañaveral. Look, but do not go into the water."},{"n":"La Piscina","t":"About 20 minutes more. The best place to swim."},{"n":"Cabo San Juan","t":"The double bay and the hut on the rock. Swim only if the flags allow it."}],"know":"Ask at the gate about guide rules. Take 2 litres of water each. Turn back by 14:00 if you are not sleeping in the park. Swim only at beaches where the park allows it. No reliable distances or heights were found, so none are given.","s":[0,2]}
  ],
  days: [
    {"d":"2027-02-16","n":"Reopening day: the short version","steps":[{"at":"07:00","t":"Check the park's own channels, then leave Santa Marta by van. The ride takes 35–60 minutes"},{"at":"08:30","t":"El Zaino gate: booking, passports, certificates, insurance for each day"},{"at":"09:30","t":"Fill bottles and start walking","i":3},{"at":"11:15","t":"Arrecifes, for photos only","i":2},{"at":"11:45","t":"Swim and eat your lunch at La Piscina","i":0},{"at":"14:00","t":"Walk back, or go to your bed for the night"}]},
    {"d":"2027-02-17","n":"Cabo San Juan early","steps":[{"at":"07:30","t":"Start as early as the gate allows, with 2 litres of water each"},{"at":"10:00","t":"Cabo San Juan before the day visitors","i":1},{"at":"12:30","t":"Back to La Piscina for a long swim","i":0},{"at":"14:00","t":"Start the walk back"},{"at":"16:30","t":"Dinner near your hotel. Do not travel on the coast road after dark"}]}
  ],
  eat: [
    {"n":"Fried fish with coconut rice","t":"Whole fish, sweet brown rice, plantain and salad. Simple places on the path and near the gate serve it at lunch."},
    {"n":"Arepa de huevo","t":"A corn cake fried with an egg inside, the breakfast of this coast. Buy it hot by the road before you enter."},
    {"n":"Coconut water","t":"Sold cold in the nut. Good on the path, where the heat is the main problem."}
  ],
  around: "Vans from the public market in Santa Marta to El Zaino cost about COP 15,000–18,000 and take 35–50 minutes. A taxi costs about COP 70,000–90,000. The other gate used for this side of the park is Calabazo. Inside, you walk. In September 2026 entry needed a confirmed booking; the report left Calabazo out of this rule without saying why, so ask.",
  climate: {"lo":23,"hi":32,"rain":1,"t":"Mid-February is dry, sunny and windy. The wind makes the walk nicer but the sea rougher, so some days no open beach is good for swimming. Shade on the path helps, but the air is humid. The sun on the sand is very strong from 10:00 to 15:00."},
  safe: "The park closed twice in 2026 because of armed groups: in February and again in June. In September it stayed open with limits. In December few people came: about 20 at Calabazo on the 10th, not the usual 110. France calls the Tayrona area safe but warns of strong currents. Belgium and the UK do not name the park. Check on the 15th. In the water: never swim at Arrecifes.",
  tips: [
    "Book online before you go and keep the confirmation on your phone and on paper. The signal in the park is weak.",
    "Insurance for rescue and medical help is compulsory. You buy it at the ticket office, for each day.",
    "Bring the yellow fever certificate. France says parks require it; a June 2026 guide says it is only recommended.",
    "Leave plastic bags, straws, disposable cutlery and speakers in Santa Marta. The park does not allow them.",
    "Keep 18 February free of early flights: a road block on the coast road can cost you half a day."
  ],
  src: [
    ["Colombia Move: Tayrona guide, updated 9 December 2026","https://colombiamove.com/blog/es/tayrona-national-park-colombia-guide/"],
    ["Vanguardia: Tayrona keeps restrictions, 25 September 2026","https://www.vanguardia.com/colombia/2026/09/25/tayrona-mantiene-restricciones-y-suspenden-actividades-en-la-sierra-nevada-de-santa-marta/"],
    ["Calendario de Colombia: Tayrona entry rules, June 2026","https://www.calendariodecolombia.com/noticia/parque-tayrona-modifica-sus-requisitos-de-ingreso-estas-son-las-nuevas-tarifas-y-restricciones-para-turistas-nwvswv"],
    ["Expotur: Tayrona closure dates 2027","https://expotur-eco.com/en/is-colombia-safe-to-visit/"],
    ["ACLED: violence near tourist destinations, 9 September 2026","https://acleddata.com/report/escalating-violence-threatens-some-colombias-most-visited-travel-destinations"],
    ["La Libertad: tourism and fear, 22 December 2026","https://diariolalibertad.com/2026/12/22/santa-marta-enfrenta-una-temporada-turistica-marcada-por-la-violencia-y-el-temor-en-la-sierra-nevada/"],
    ["France: conseils aux voyageurs, Colombie","https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs/conseils-par-pays-destination/colombie/"],
    ["Belgium: travel advice, safety in Colombia","https://diplomatie.belgium.be/nl/landen/colombia/reizen-naar-colombia-reisadvies/algemene-veiligheid-colombia"],
    ["UK travel advice: Colombia, regional risks","https://www.gov.uk/foreign-travel-advice/colombia/regional-risks"]
  ]
},
"barranquilla": {
  story: [
    "Barranquilla has no colonial centre. It grew in the 19th century as the river and sea port of Colombia, and goods, steamships and people came in here: Germans, Italians, Syrians, Lebanese, Jews. In the 1920s the American developer Karl Parrish laid out El Prado, with wide green streets, front gardens and villas in every style the owners had seen abroad. The great hotel of the area opened in 1930.",
    "The carnival is older than the modern city. Dances came down the Magdalena from river villages, and the city gave them a street. The Battle of Flowers began in 1903, to celebrate the end of a civil war. UNESCO listed the carnival in 2003. Since 1991 the big parades have run on Vía 40, the industrial avenue by the river. The 2027 carnival honours the writer Gabriel García Márquez, born a hundred years ago."
  ],
  sights: [
    {"n":"Battle of Flowers (Batalla de Flores)","t":"Saturday 6 February, Vía 40. The biggest day: decorated floats, the queen, famous singers, and dance groups between them. It is long, loud and hot, with gaps in the parade. Take seats for this one, because the crowd is thickest here.","look":"Watch the groups on foot between the floats: each keeps the steps and costume of its own village or quarter.","open":"Sat 6 Feb. In 2026 it began at 10:30; 2027 hour not published","fee":"Free to stand; stand seats through TuBoleta, check price","time":"5–6 hours","q":"Cumbiódromo Vía 40, Barranquilla, Atlántico, Colombia","s":[1,2,3]},
    {"n":"Gran Parada de Tradición","t":"Sunday 7 February, Vía 40. No pop stars and few floats: this is the day for cumbia, congo, garabato and mapalé, danced by groups that prepare all year. In 2027 it is 60 years old. If you have energy for only one full parade, choose this one.","look":"In the garabato dance, look for the figure with the hooked stick: it is a fight between life and death.","open":"Sun 7 Feb. In 2026 it began at 10:30; check the 2027 hour","fee":"Free to stand; stand seats through TuBoleta, check price","time":"4–5 hours","q":"Cumbiódromo Vía 40, Barranquilla, Atlántico, Colombia","s":[1,2,3]},
    {"n":"Gran Parada de Comparsas","t":"Monday 8 February, Vía 40. Comparsas are dance groups with new choreography and bright costumes, less bound by tradition. It is a good day for photos. The orchestra festival is on the same day; its place and hour were not in the sources read.","look":"Compare with Sunday: the music is newer, and whole groups move as one block.","open":"Mon 8 Feb. In 2026 it began at 11:30; check the 2027 hour","fee":"Free to stand; stand seats through TuBoleta, check price","time":"4 hours","q":"Cumbiódromo Vía 40, Barranquilla, Atlántico, Colombia","s":[0,2,3]},
    {"n":"The burial of Joselito Carnaval","t":"Tuesday 9 February. Joselito is the spirit of the party. He dies on the last day and is carried through the streets by fake widows who cry, scream and flirt. It is street theatre, small, close and very funny. No stands are needed.","look":"The widows: many are men in black dresses, and they will try to pull you into the family.","open":"Tue 9 Feb. In 2026: 16:00, Carrera 54 with Calle 59","fee":"Free","time":"2 hours","q":"Carrera 54 con Calle 59, Barranquilla, Colombia","s":[0,3]},
    {"n":"King Momo parade on Calle 17","t":"The parade of the south of the city, for the people who live there, with sound trucks and local artists. In 2026 it was on Saturday afternoon, at the same time as the Battle of Flowers. Go only with someone from the city, and go back by taxi.","look":"The families on the pavement: they are as dressed up as the parade.","open":"In 2026: Sat 14:00, from Carrera 33. 2027 hour not confirmed","fee":"Free","time":"2 hours","q":"Calle 17 con Carrera 33, Barranquilla, Colombia","s":[1,3]},
    {"n":"Crowning of the carnival queen and king","t":"Friday 5 February, in the Metropolitano stadium. A large show the night before the parades, with music and dance about the theme of the year. You are in the city and free that evening, but the Saturday is long. Choose one or the other to do well.","look":"The queen's dances are a short lesson in the styles you will see on Sunday.","open":"Fri 5 Feb, evening. Check the hour","fee":"Check","time":"3–4 hours","q":"Estadio Metropolitano Roberto Meléndez, Barranquilla, Colombia","s":[0,1]}
  ],
  walks: [

  ],
  days: [
    {"d":"2027-02-04","n":"A long travel day","steps":[{"at":"08:00","t":"Cuenca to Barranquilla through Quito and Bogotá. Keep bags small and connections long."},{"at":"20:00","t":"Taxi to the hotel. The airport is 30–40 minutes from the north of the city."},{"at":"21:30","t":"Something light to eat near the hotel, and sleep."}]},
    {"d":"2027-02-05","n":"El Prado before the noise","steps":[{"at":"08:00","t":"Walk El Prado: 1920s villas in Moorish, classical and art deco styles, big trees, Hotel El Prado."},{"at":"10:30","t":"The concrete cathedral, María Reina, on Plaza de la Paz."},{"at":"12:30","t":"Lunch. Buy a hat, a cheap shirt, water and foam goggles."},{"at":"16:00","t":"Rest. Check your stand entrance and the way there on foot."},{"at":"19:00","t":"Dinner at Manuel, or the crowning at the stadium. Not both.","i":5}]},
    {"d":"2027-02-06","n":"Battle of Flowers","steps":[{"at":"07:30","t":"Large breakfast. Leave passports, cards and jewellery in the hotel safe."},{"at":"09:00","t":"Go to Vía 40 on foot or by taxi before the streets close."},{"at":"10:30","t":"Parade starts, if the hour is like 2026. Drink water all day.","i":0},{"at":"16:00","t":"Leave a little before the end, to miss the crush at the exits."},{"at":"20:00","t":"Quiet dinner, or street music near your hotel."}]},
    {"d":"2027-02-07","n":"The day of the dances","steps":[{"at":"09:00","t":"Breakfast, sun cream, clean clothes you can lose."},{"at":"10:30","t":"Gran Parada de Tradición: cumbia, congo, garabato, mapalé.","i":1},{"at":"15:30","t":"Back to the hotel. Pool, shower, sleep."},{"at":"19:30","t":"Sancocho de guandú for dinner, the soup of these days."}]},
    {"d":"2027-02-08","n":"Half a parade, half a rest","steps":[{"at":"11:30","t":"Gran Parada de Comparsas. Watch two hours standing, without seats.","i":2},{"at":"14:00","t":"Late lunch away from Vía 40."},{"at":"17:00","t":"Walk on the Malecón del Río, the new river front. Sunset is at about 18:05."}]},
    {"d":"2027-02-09","n":"Joselito dies","steps":[{"at":"10:00","t":"Slow morning. Pack for the Sierra: dry shoes, small bag."},{"at":"13:00","t":"Lunch, and confirm tomorrow's bus to Santa Marta."},{"at":"15:30","t":"The burial of Joselito. In 2026 it started at 16:00.","i":3},{"at":"19:00","t":"Early dinner. Tomorrow is a travel day."}]}
  ],
  eat: [
    {"n":"Sancocho de guandú","t":"Thick soup of pigeon peas, salted meat, yam and ripe plantain. This is the carnival dish, sold in homes, markets and restaurants all week."},
    {"n":"Butifarra with bollo","t":"Small round pork and beef sausages with lime and boiled corn dough. Street sellers knock on the metal pot so that you hear them."},
    {"n":"Arroz de lisa","t":"Rice cooked with lisa, a salted grey fish, and served with sour cream and yuca. A cheap, good lunch from street stalls."},
    {"n":"Raspao","t":"Crushed ice with fruit syrup and condensed milk. You will want one on Vía 40."}
  ],
  around: "Stay in El Prado or the north, so that you can walk to Vía 40. During parades the streets around it are closed, and the city advises against private cars. Order a taxi with an app, from a hotel or a mall, and expect to wait. The airport is 30–40 minutes from the north.",
  climate: {"lo":24,"hi":32,"rain":1,"t":"Dry, sunny and windy: the trade winds are strong in February. There is almost no shade on Vía 40, so a roofed stand is worth the money. Drink water before you are thirsty. Evenings are warm, with a good breeze. Sunset is at about 18:05."},
  safe: "The usual problem is theft in the crowd. More than 2,600 police worked at the 2026 Battle of Flowers, and there are checks at the entrances. Carry a photo of your passport, a little cash and an old phone under your clothes. Expect foam and flour in the face. Buy sealed drinks from official sellers only. The south and the old centre at night are not for visitors alone.",
  tips: [
    "Buy stand seats now. Sales opened on 18 December 2026, only through TuBoleta. Do not buy from resellers: false tickets are an old problem.",
    "Choose seats for Saturday and Sunday. Stand for free on Monday.",
    "Ask for the shaded side when you choose your stand. Take ear plugs.",
    "Architects: the cathedral is by the Italian Angelo Mazzoni, known for his railway stations. Go when the sun is in the stained glass.",
    "Join in: people will offer foam, flour and a dance step. Smile and say yes once, and the day gets easier."
  ],
  src: [
    ["Emisora Atlántico: Carnival 2027 programme","https://emisoraatlantico.com.co/local/carnaval/carnaval-de-barranquilla-2027-esta-es-la-programacion-oficial-de-la-fiesta/"],
    ["Blu Radio: Carnival 2027 honours García Márquez (7 December 2026)","https://www.bluradio.com/regiones/caribe/carnaval-de-barranquilla-2027-rendira-homenaje-a-gabriel-garcia-marquez-conozca-la-programacion-rg10"],
    ["The Rio Times: Barranquilla Carnival 2027 dates and tickets","https://www.riotimesonline.com/barranquilla-carnival-2027-dates-parades-2026/"],
    ["Publimetro: 2026 parade hours and advice","https://www.publimetro.co/barranquilla/2026/02/12/mas-temprano-saldran-los-tres-desfiles-centrales-del-carnaval-de-barranquilla-conozca-recomendaciones/"],
    ["El Heraldo: 2,600 police at the Battle of Flowers 2026","https://www.elheraldo.co/atlantico/2026/02/14/policia-despliega-mas-de-2600-uniformados-para-blindar-la-batalla-de-flores-en-la-via-40/"]
  ]
},
"villa-de-leyva": {
  story: [
    "The town was founded in 1572 and named after Andrés Díaz Venero de Leyva, head of the Spanish government in Bogotá. This dry valley grew wheat for the colony, and mills and convents followed. Then the soil grew tired, plant disease hit the wheat, and the money left. Few people had reason to build something new, so the low white houses stayed. The state protected the town in 1954.",
    "The houses are simple: thick earth walls, lime wash, clay tiles and green wooden balconies around a courtyard. The ground is older and stranger. More than 100 million years ago this was sea floor, and farmers still find shells and bones of sea reptiles. You see fossils set in walls and floors. The same clay feeds the potters of Ráquira and one very odd modern house."
  ],
  sights: [
    {"n":"Plaza Mayor","t":"A huge, slightly sloping floor of rough stone with a small fountain and nothing else. The houses are low, so the sky and the dry hills do the work that towers do in other towns. See it twice: at first light, when it is empty, and in the evening, when people sit on the church steps.","look":"Stand in a corner and look across: the ground is not flat, and the white edge of houses follows the slope.","open":"Always open","fee":"Free","time":"30 minutes, twice","q":"Plaza Mayor, Villa de Leyva, Boyacá, Colombia","s":[0,1],"ll":[5.6331,-73.5245],"wiki":["en:Villa de Leyva"]},
    {"n":"Casa Terracota","t":"The architect Octavio Mendoza shaped this house by hand from local clay and baked it in place, so walls, roof, stairs, beds and even the kitchen are one piece of pottery. No straight lines. Some visitors think of Gaudí. The better question for an architect is technical: how do you fire a whole house?","look":"The bathrooms: bright pieces of broken tile cover parts of the brown clay.","open":"Listed as daily 8:30–17:30; check","fee":"Check","time":"1–1.5 hours","q":"Casa Terracota, Villa de Leyva, Boyacá, Colombia","s":[0,1]},
    {"n":"Ráquira","t":"A small town that lives from pottery, about 40 minutes by car. The painted main street sells a lot of the same goods, so go past it to the workshops, where you can see clay turned, dried and fired. Horses, pots and hanging bells are the classic pieces.","look":"Little clay horses are the old local form. Look for ones with uneven, hand-pressed details.","open":"Shops by day; ask for a working potter","fee":"Free to walk around","time":"1.5 hours","q":"Ráquira, Boyacá, Colombia","s":[1],"ll":[5.5385,-73.6325]},
    {"n":"La Candelaria monastery","t":"A quiet monastery in the dry hills outside Ráquira, begun by Augustinian monks in 1604 and still in use. A local guide calls it the oldest country monastery in Colombia. White arcades surround a flower courtyard. Near it are caves where the first monks are said to have lived.","look":"In the cloister, compare the bright flower court with the deep shade under the arcade: the plan is made for this dry heat.","open":"Check before you go, Monday too","fee":"Check","time":"1 hour","q":"Convento de La Candelaria, Ráquira, Boyacá, Colombia","s":[1]},
    {"n":"Santo Ecce Homo","t":"A Dominican convent founded in 1620, alone in open land about 16 km from town. It is built from what the ground gave: earth, wood, and stone full of old sea life. Come late in the afternoon, when the light is low in the cloister and most groups have gone.","look":"Look down. Spiral shells of ammonites, sea animals from long ago, are set in the paving.","open":"Listed as daily 9–18; check","fee":"Check","time":"1 hour","q":"Convento del Santo Ecce Homo, Sutamarchán, Boyacá, Colombia","s":[0,1]},
    {"n":"Museo El Fósil","t":"A farmer's family found this sea reptile in 1977, and the village built a museum around it, so the skeleton lies where it was found. It is a nearly complete Kronosaurus, a hunter with a very large head. The room is simple and a visit is short, but the size stays with you.","look":"The tail end is missing, so imagine the full animal longer than what you see.","open":"Listed as daily 7–18; check","fee":"Check","time":"40 minutes","q":"Museo Comunitario El Fósil, Villa de Leyva, Boyacá, Colombia","s":[0,1]},
    {"n":"El Infiernito","t":"A Muisca place for watching the sun, with about fifty standing stones in rows. The Spanish gave it its name, Little Hell, because they feared what it meant. It lies among fields, about an hour on foot from town. Some large stones are clearly shaped as male symbols of new life.","look":"Two long rows of short stones run side by side. They were set to follow the path of the sun.","open":"Check before you go","fee":"Check","time":"45 minutes","q":"Parque Arqueológico de Monquirá El Infiernito, Villa de Leyva, Colombia","s":[0,1],"ll":[5.6474,-73.5587],"wiki":["en:El Infiernito"]},
    {"n":"Casa Museo Acuña","t":"The house of the painter Luis Alberto Acuña, on the main square. He filled its courtyard with Muisca gods and wall paintings in the middle of a colonial town. It is small, personal and a little wild. Go for the garden court as much as for the paintings.","look":"In the courtyard murals, Muisca myths meet the fossils and animals of this valley.","open":"Listed as daily 9–18; check","fee":"Check","time":"40 minutes","q":"Casa Museo Luis Alberto Acuña, Plaza Mayor, Villa de Leyva, Colombia","s":[0],"ll":[5.6333,-73.5247]}
  ],
  walks: [
    {"n":"Up to the El Santo viewpoint","h":"1–1.5 hours, up and down","grade":2,"start":"Edge of town, on the hill side; ask the hotel for the path to El Santo","route":[{"n":"Edge of town","t":"Start at first light. Follow the white arrows painted on the rocks."},{"n":"Rock steps","t":"Steep, with parts where you use your hands. Dry stones roll under your feet."},{"n":"The statue","t":"About 30 minutes up. You see the square as a pale empty box in the brown town."}],"know":"Wear shoes with grip and take water, since there is no shade. Do not go when rocks are wet. Come down before the late morning heat. Go in company and leave valuables at the hotel.","s":[0,1]},
    {"n":"Town walk: earth walls and sea stones","h":"1.5–2 hours","grade":1,"start":"Plaza Mayor","route":[{"n":"Plaza Mayor","t":"Begin at the fountain and cross to the church corner.","ll":[5.6331,-73.5245]},{"n":"Casa Acuña","t":"On the square itself. See the courtyard first.","ll":[5.6333,-73.5247]},{"n":"Plazuela del Carmen","t":"A small square with a convent and a church, a short walk uphill."},{"n":"Casa Nariño","t":"House of Antonio Nariño, a leader of independence who died in this town in 1823."},{"n":"Plaza del Mercado","t":"The Saturday market of farmers, from 5:00 to 16:00."}],"know":"The round stones are hard on ankles, so wear flat shoes. Look for fossils in the walls as you go. Evenings are windy and cold. Some small museums open only at weekends.","s":[0,1]}
  ],
  days: [
    {"d":"2027-02-20","n":"Market day and the empty square","steps":[{"at":"07:00","t":"Bus from Bogotá's north terminal, or a car. Plan 3.5–4 hours and leave before the weekend traffic."},{"at":"11:30","t":"Drop the bags and go to the Saturday market. It ends at 16:00, so do this first."},{"at":"15:00","t":"Casa Museo Acuña, on the square.","i":7},{"at":"16:00","t":"Town walk toward Carmen and Casa Nariño, looking for fossils in the walls."},{"at":"18:00","t":"Sit on the church steps as the light goes. Bring a jacket for the wind.","i":0}]},
    {"d":"2027-02-21","n":"First light, clay and bones","steps":[{"at":"06:00","t":"Plaza Mayor before anyone comes. This is the hour for photographs.","i":0},{"at":"06:45","t":"Climb to El Santo while it is cool. Follow the white arrows."},{"at":"09:45","t":"Casa Terracota, 20 minutes on foot from the square. Arrive before the Sunday groups.","i":1},{"at":"14:00","t":"Taxi to El Fósil. Ask the driver to wait.","i":5},{"at":"15:00","t":"On to the standing stones of El Infiernito, if open.","i":6},{"at":"17:30","t":"Most weekend visitors have left. Have dinner on a quiet square."}]},
    {"d":"2027-02-22","n":"Monday in the country","steps":[{"at":"09:00","t":"Car with driver for the day. Ráquira first, 40 minutes away. Find a potter at work.","i":2},{"at":"11:00","t":"La Candelaria monastery. Ask the hotel to phone first, because it is Monday.","i":3},{"at":"13:00","t":"Lunch in Sutamarchán, the sausage town, on the way back."},{"at":"15:00","t":"Santo Ecce Homo, with fossils in the floor and low sun in the cloister.","i":4},{"at":"18:00","t":"Last evening in the square. On a Monday you may have it almost alone.","i":0}]}
  ],
  eat: [
    {"n":"Longaniza of Sutamarchán","t":"Smoked pork sausage from the next town, with small potatoes and arepa. Roadside grills there cook it all day."},
    {"n":"Cuchuco con espinazo","t":"Thick wheat soup with pork backbone, beans and potato. It comes from the time when this valley grew grain."},
    {"n":"Arepa boyacense","t":"Sweet corn cake filled with fresh cheese, baked until soft. Best warm, for breakfast or on the road."},
    {"n":"Boyacá wine","t":"A few small vineyards grow grapes in the dry hills around town. Ask for a local glass with dinner and judge for yourself."}
  ],
  around: "The town is small and you walk everywhere, on hard round stones. For places outside, hire a taxi or driver for half a day and agree the price with stops and waiting included. Agencies on Carrera 9 rent bicycles, which suit El Fósil, just under 5 km away. Buses to Ráquira are few and change often, so do not depend on them for the return.",
  climate: {"lo":10,"hi":24,"rain":1,"t":"February is dry, sunny and warm by day, in a valley that is half desert. The sun is strong at 2,100 metres. Nights are cold and windy, so take a jacket to dinner. The land looks brown now, not green, and paths are dusty."},
  safe: "Check Iguaque before you plan it. The lake hike has been closed by order of the parks service in recent years, and I could not confirm that it is open now. El Niño also raises the fire risk this season. The town itself is calm. On the El Santo path the danger is loose, steep rock. In the dry valley, carry water and a hat, and do not go far on foot in the middle of the day.",
  tips: [
    "You arrive on a Saturday, the busiest day. Take the market then, and keep the square for sunrise and for Monday night.",
    "Museums can close on Monday. The fossil museum on the edge of town is listed as Tuesday to Sunday.",
    "Wear shoes with thick soles in town. The stones of the square hurt in sandals.",
    "If Iguaque is open, it is a 5–7 hour hike to more than 3,500 metres. Give it a full day and drop Ráquira.",
    "Carry cash for small museums and the country sights."
  ],
  src: [
    ["Villa de Leyva, Wikivoyage","https://en.wikivoyage.org/wiki/Villa_de_Leyva"],
    ["Villa de Leyva guide (updated December 2026), Tom Plan My Trip","https://www.tomplanmytrip.com/travel-to-colombia/destinations-in-colombia/boyaca-santander/villa-de-leyva/"],
    ["Temporary closure of Iguaque, National Parks","https://www.parquesnacionales.gov.co/sala-prensa/parques-nacionales-naturales-ordena-el-cierre-temporal-del-santuario-de-fauna-y-flora-iguaque/"],
    ["Villa de Leyva, Wikipedia","https://en.wikipedia.org/wiki/Villa_de_Leyva"]
  ]
},
"leticia": {
  story: [
    "Leticia began as a Peruvian river post in 1867. A treaty of 1922 gave Colombia a narrow strip of land down to the Amazon, so that the country could reach the great river. In 1932 armed Peruvians took the town back, and the two countries fought a short war before Colombia got it again in 1934. That is why the border here is a strange shape, and why three countries meet in one small port.",
    "Leticia and Tabatinga in Brazil are now one town with two languages. Wood, tin roofs and concrete stand side by side, and boats matter more than roads. Upstream, Puerto Nariño took another way. Most people there are Tikuna, Cocama or Yagua. The village has no cars, only footpaths, and it is known for sorting its waste and collecting its rainwater. Houses stand on posts, because the river can rise by many metres in a year."
  ],
  sights: [
    {"n":"Puerto Nariño","t":"A village of footpaths on the Loretoyacu river, about two hours by public boat from Leticia. Stay here and not in Leticia if you want quiet. It is the base for boat trips to Lake Tarapoto, where pink river dolphins feed. Go out early or late, with a local boatman.","look":"Many houses stand on posts, with the marks of old high water on the wood.","open":"Always; boats run by day only","fee":"Visitor charge: check on arrival","time":"2 nights","q":"Puerto Nariño, Amazonas, Colombia","ll":[-3.7703,-70.3831],"s":[0]},
    {"n":"San Martín de Amacayacu","t":"A Tikuna community that receives guests in family lodges, such as Casa Gregorio. One lodge in our source has no electricity and no running water. You walk in the forest with people who live from it, and your money stays in the village. Arrange it before you travel, because there is little signal.","look":"Ask about the painted cloth made from tree bark, a craft that Tikuna families still make.","open":"By arrangement","fee":"Check with the lodge","time":"A day or a night","q":"San Martín de Amacayacu, Amazonas, Colombia","s":[0]},
    {"n":"Mocagua and the Maikuchiga foundation","t":"A riverside village about an hour and a half by boat from Leticia. The Maikuchiga foundation cares for monkeys and sloths taken from the illegal animal trade. It is a better choice than Isla de los Micos, an island where visitors feed monkeys, which our source tells people to avoid.","look":"Many house fronts in the village are painted with an animal or plant.","open":"Book ahead","fee":"Check","time":"Half a day","q":"Mocagua, Leticia, Amazonas, Colombia","s":[0]},
    {"n":"The parakeets of Parque Santander","t":"At dusk thousands of small green parakeets fly into the trees of the main square to sleep. The noise is so strong that you must raise your voice. It costs nothing and it is the best first evening in the town. Be there before the sun goes down.","look":"Watch the sky and not the trees: the groups turn over the square several times before they land.","open":"Every day at dusk","fee":"Free","time":"45 minutes","q":"Parque Santander, Leticia, Amazonas, Colombia","s":[0]},
    {"n":"Ethnographic museum","t":"A small, free museum in the centre about the peoples of the Colombian Amazon, with masks, tools and pottery. See it before you visit a community, because it helps you ask better questions. It is also a cool, quiet place for an hour when the town is too hot.","look":"The masks and suits of bark cloth, which are worn at a Tikuna feast when a girl becomes a woman.","open":"Closed Sunday; check hours","fee":"Free","time":"1 hour","q":"Museo Etnográfico del Hombre Amazónico, Leticia, Colombia","s":[0]},
    {"n":"Mundo Amazónico and Tanimboca","t":"Two private nature parks on the only road out of Leticia, which is less than 30 km long. Mundo Amazónico, at km 7, shows useful plants on easy paths. Tanimboca, at km 11, has forest walks. Both work well for a half day when you have a flight later.","look":"At km 7, compare the small garden plots with the forest beside them: people here grow many plants together.","open":"Check before you go","fee":"Check","time":"3 hours","q":"Mundo Amazónico, Leticia, Amazonas, Colombia","s":[0]},
    {"n":"Santa Rosa, Peru","t":"An island village across the water, about 10 minutes by boat from Leticia. People go for lunch, mainly for Peruvian ceviche. It is a simple way to feel that the border here is only a river. Take your passport, and come back before dark.","look":"In late February the river is high, so check how close the water comes to the houses on posts.","open":"By day","fee":"Boat fare: check","time":"2–3 hours","q":"Santa Rosa de Yavarí, Loreto, Peru","s":[0]}
  ],
  walks: [

  ],
  days: [
    {"d":"2027-02-23","n":"Down to the river","steps":[{"at":"10:00","t":"Flight from Bogotá, about 2 hours. Sit by the window for the forest"},{"at":"12:30","t":"Pay the tourist tax on arrival. Have cash ready"},{"at":"14:30","t":"Buy boat seats for tomorrow. Buy repellent and take out cash"},{"at":"17:15","t":"Parakeets in Parque Santander","i":3},{"at":"19:00","t":"Dinner: river fish near the centre"}]},
    {"d":"2027-02-24","n":"Upstream to Puerto Nariño","steps":[{"at":"07:00","t":"Go to the boats at Isla de la Fantasía. Three leave each day; ask for the times"},{"at":"10:00","t":"Arrive in Puerto Nariño and walk the footpaths","i":0},{"at":"15:00","t":"Small boat to Lake Tarapoto for dolphins, with a life jacket"},{"at":"18:30","t":"Long sleeves and repellent before sunset, then dinner in the village"}]},
    {"d":"2027-02-25","n":"Forest with the Tikuna","steps":[{"at":"07:30","t":"Boat to San Martín de Amacayacu, arranged the day before","i":1},{"at":"09:00","t":"Forest walk with a community guide. Rubber boots are normal in this season"},{"at":"12:30","t":"Lunch in the village"},{"at":"18:30","t":"Night walk with a guide: frogs, spiders, insects. Never go without one"}]},
    {"d":"2027-02-26","n":"Monkeys, then back to town","steps":[{"at":"08:00","t":"Boat down to Mocagua, booked with the foundation and the boatman","i":2},{"at":"09:30","t":"Visit with Maikuchiga. Do not touch or feed the animals"},{"at":"14:00","t":"Continue to Leticia by day"},{"at":"17:00","t":"Rest, and sunset by the river"}]},
    {"d":"2027-02-27","n":"Last morning, then Bogotá","steps":[{"at":"09:00","t":"Ethnographic museum. It is Saturday; it closes on Sunday","i":4},{"at":"10:30","t":"Plants at Mundo Amazónico, km 7, if your flight is in the afternoon","i":5},{"at":"15:00","t":"Fly to Bogotá and sleep there, one night before the flight home"}]}
  ],
  eat: [
    {"n":"Pirarucú","t":"One of the largest river fish in the world, with firm white meat. People have it grilled, or raw in lime as ceviche."},
    {"n":"Mojojoy","t":"The fat larva of a palm beetle, grilled or fried, sometimes filled. Markets and some restaurants sell it."},
    {"n":"Amazon fruit ice cream","t":"Small shops make ice cream from local fruit. Try copoazú, a sour relative of cocoa."},
    {"n":"Ceviche in Santa Rosa","t":"The Peruvian side is the place for this lunch. Go early and come back by day."}
  ],
  around: "In Leticia you walk or take a tuk-tuk; Tabatinga in Brazil is about 20 minutes away. Three companies share the public boats to Puerto Nariño: three trips a day from Isla de la Fantasía, about 2 hours. Local people use them daily, so book ahead. Puerto Nariño is all on foot. Fares: check before you go.",
  climate: {"lo":22,"hi":31,"rain":3,"t":"Late February is hot, wet and humid, with strong showers on many days. The high-water season runs from November to May. The river enters parts of the forest, so you see more by boat or canoe and walk less, on wet paths. There are also more mosquitoes than in August to October."},
  safe: "Belgium (16 December 2026) advises against non-essential travel to Amazonas, except to Leticia and Puerto Nariño. France, on an undated page, lists the whole department as 'only if essential', so ask your insurer. Mosquitoes can carry malaria, dengue and yellow fever. Get the yellow fever vaccine 10 days before and ask a travel doctor about malaria tablets. Fever within two months: see a doctor. Do not cross to Tabatinga late at night.",
  tips: [
    "Do not buy a very cheap tour from someone in the street. Book with the community or a known agency.",
    "Leave out Isla de los Micos. Feeding wild monkeys for photos is bad for them.",
    "Ask for a life jacket on every boat, also on a short dolphin trip.",
    "Take enough cash to Puerto Nariño, and a small torch: family lodges may have no power.",
    "Sleep under a net and cover arms and legs from late afternoon."
  ],
  src: [
    ["Tom Plan My Trip: Leticia guide, updated 16 November 2026","https://www.tomplanmytrip.com/es/blog-colombia/destinos/amazonas-region/leticia/"],
    ["Belgium: travel advice, safety in Colombia","https://diplomatie.belgium.be/nl/landen/colombia/reizen-naar-colombia-reisadvies/algemene-veiligheid-colombia"],
    ["France: conseils aux voyageurs, Colombie","https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs/conseils-par-pays-destination/colombie/"]
  ]
},
"san-andres": {
  story: [
    "English Puritans settled Providencia around 1630 and brought enslaved Africans. Pirates used it later. The families who stayed are the Raizal people: mostly Protestant, with their own Creole language and family names from Britain. The islands joined Colombia after independence. In 1953 San Andrés became a duty-free port. Shops, concrete hotels and people from the mainland followed, and Raizal families became a minority on their own island.",
    "Providencia said no to that model and stayed small, with wooden houses, steep green hills and no large hotels. On 16 November 2020 hurricane Iota passed almost directly over it and damaged nearly every building. The state put up new houses quickly, but residents criticised their quality and design. Six years later the press still describes the rebuilding as unfinished. Visitors are welcome, and their money matters."
  ],
  sights: [
    {"n":"The reef in McBean Lagoon park","t":"Providencia sits inside a very long barrier reef, and this national park covers part of it. Divers and snorkellers go out in small local boats. The parts of the park outside the Crab Cay works are open for diving, snorkelling and boat trips.","look":"From the boat, see how the colour changes in steps: pale sand, brown coral, then deep blue at the reef edge.","open":"Open areas only; book ahead with the park","fee":"Park fee. Check","time":"Half a day","q":"Parque Nacional Natural Old Providence McBean Lagoon, Providencia, Colombia","s":[1]},
    {"n":"Crab Cay (Cayo Cangrejo)","t":"A tiny green rock in very clear, shallow water, with a short climb to a view of the whole reef. It was closed from 18 September to 17 December 2026 while a new pier was built. Reopening was planned but not promised, so ask before you plan a day around it.","look":"From the top, look back at Providencia: you see the whole volcanic island at once.","open":"Reopening planned after 17 Dec 2026. Check","fee":"Park fee. Check","time":"2–3 hours","q":"Cayo Cangrejo, Providencia, Colombia","s":[0,1],"wiki":["es:Cayo Cangrejo","en:Crab Cay"]},
    {"n":"Park trails, mangroves and birds","t":"The park also has land: dry forest on a low hill and mangroves by the lagoon. Marked parts are open for walking and birdwatching. It is a good morning when the wind is too strong for the reef. Go with a local guide, who will know what the hurricane changed.","look":"Young mangroves planted or grown back since the storm, next to grey dead trunks.","open":"Open areas only; book ahead with the park","fee":"Check","time":"2 hours","q":"Old Providence McBean Lagoon, Maracaibo, Providencia, Colombia","s":[1]}
  ],
  walks: [

  ],
  days: [
    {"d":"2027-02-23","n":"To San Andrés","steps":[{"at":"07:00","t":"Leave Villa de Leyva early for Bogotá airport, 3–4 hours by road."},{"at":"13:00","t":"Buy the tourist card at the airline desk before you board. Keep it until you leave the islands."},{"at":"17:30","t":"Land in San Andrés. Sleep here: do not plan Providencia for the same day."}]},
    {"d":"2027-02-24","n":"The small plane","steps":[{"at":"09:00","t":"About 20 minutes by plane to Providencia. The catamaran takes about 3 hours and can be rough."},{"at":"12:00","t":"Lunch, then ask your host three things: sea forecast, Crab Cay, scooter."},{"at":"16:30","t":"Southwest Bay for a swim and the sunset, at about 18:30."}]},
    {"d":"2027-02-25","n":"Reef day","steps":[{"at":"08:00","t":"Boat to the reef with a local guide, early for calmer water.","i":0},{"at":"11:00","t":"Crab Cay, if it is open again.","i":1},{"at":"14:00","t":"Fish lunch and a slow afternoon."}]},
    {"d":"2027-02-26","n":"The Peak","steps":[{"at":"06:30","t":"Walk up The Peak, the highest point, with a local guide. Take water; the path is steep and often muddy."},{"at":"11:30","t":"Back down, shower, rest."},{"at":"15:30","t":"Cross the wooden bridge to Santa Catalina, a small island without cars."}]},
    {"d":"2027-02-27","n":"Back to San Andrés","steps":[{"at":"08:00","t":"Mangroves and birds before the flight, if it leaves in the afternoon.","i":2},{"at":"13:00","t":"Fly to San Andrés today, not tomorrow. Wind can cancel small planes and boats."},{"at":"17:00","t":"Walk the sea front. Last rondón."}]},
    {"d":"2027-02-28","n":"Home through Bogotá","steps":[{"at":"08:00","t":"Morning flight to Bogotá. Have your tourist card ready at the airport."},{"at":"14:00","t":"Leave at least four hours in Bogotá before the flight home."}]}
  ],
  eat: [
    {"n":"Rondón","t":"Fish, conch, yam, breadfruit and dumplings cooked slowly in coconut milk. Order it in the morning: it is made for the day, not for the minute."},
    {"n":"Crab","t":"Black land crab is the pride of Providencia, as soup or in its shell. Hunting stops in the breeding months, so ask if it is legal and in season."},
    {"n":"Coconut pie and johnny cake","t":"Sold from houses and small stalls. The bread is made with coconut milk."}
  ],
  around: "Fly from San Andrés to Providencia in about 20 minutes, or take the catamaran, about 3 hours. Check days and prices before you go. On Providencia one road goes around the island; people rent scooters or golf carts. San Andrés also has buses along its ring road. Wear a helmet and do not drive after dark.",
  climate: {"lo":25,"hi":29,"rain":1,"t":"February is in the dry season, warm day and night. The trade wind still blows, so the open sea can be rough and some dives are cancelled. Put the reef early in your stay, to have a second chance. Sunset is at about 18:30."},
  safe: "Providencia is open, but rebuilding after hurricane Iota is not finished. Expect gaps in water, power, internet and health care, and buy insurance that covers medical flights. Beaches often have no lifeguard, and currents run in channels and on the open side: ask locally before you swim. San Andrés is busier: watch your bag, and take care with rented scooters.",
  tips: [
    "The tourist card cost COP 153,000 a person in 2026. The price goes up each January. The card also covers Providencia.",
    "Bring cash for Providencia. Machines are few, and cards need a connection.",
    "Greet people in English or Spanish before you ask anything. It matters here.",
    "Reef or Amazon? In February both are possible. Choose the islands for rest, Leticia for guided days in the forest.",
    "On San Andrés, see the wooden First Baptist Church on the hill called La Loma: Raizal building, far from the shops."
  ],
  src: [
    ["El País: Crab Cay closed until December 2026","https://www.elpais.com.co/colombia/zona-natural-y-turistica-de-providencia-y-santa-catalina-permanecera-cerrada-hasta-diciembre-por-obras-de-adecuacion-cual-2535.html"],
    ["Travel and Tour World: Crab Cay closure and Providencia","https://www.travelandtourworld.com/news/article/9r2ej8w4ykws/"],
    ["El País: San Andrés tourist card 2026","https://www.elpais.com.co/turismo/nuevo-precio-de-la-tarjeta-de-turismo-en-san-andres-para-2026-es-obligatoria-para-entrar-0527.html"],
    ["Cambio: Providencia six years after Iota (December 2026, headline only)","https://cambiocolombia.com/pais/articulo/2026/12/a-seis-anos-del-huracan-iota-la-reconstruccion-de-providencia-sigue-sin-garantizar-los-derechos-del-pueblo-raizal"]
  ]
},
"guatavita": {
  story: [
    "The lake lies in a round bowl high above the plain. For the Muisca it was a holy place, and gold pieces were thrown in as gifts. The Spanish heard of this and wanted the gold. In the 1580s a trader named Antonio de Sepúlveda had a deep notch cut in the rim to let water out. The wall fell and killed workers. Later companies tried again and also found little.",
    "The town of Guatavita is a younger story. The Tominé reservoir covered the old town in the 1960s, and people moved to a new one built at one time: white walls, clay tiles, arches and small squares. Chingaza, to the south-east, is about water too. Its wet high moorland, called páramo, holds cloud and rain like a sponge, and much of Bogotá's drinking water comes from there."
  ],
  sights: [
    {"n":"Lake Guatavita","t":"A guided group walks up through low forest to the rim and looks down on the round green lake. Guides tell the Muisca story on the way. You go with a guide of the regional park body, CAR, on fixed paths only. Swimming is not part of the visit: you stay on the rim.","look":"Find the V-shaped cut in the rim. It was made by people who tried to drain the lake for gold.","open":"Tue–Sun 9–16, last entry about 15:00. Closed Mon (Tue after a holiday Mon)","fee":"About COP 28,000 for foreign visitors, cash only","time":"2 hours","q":"Laguna del Cacique Guatavita, Sesquilé, Colombia","s":[0,1],"ll":[4.9769,-73.7753],"wiki":["en:Lake Guatavita"]},
    {"n":"New Guatavita town","t":"A whole town planned at once in the 1960s, when the old one went under the reservoir. It is worth an hour for the architect: is this a copy of a colonial town, or a modern project in white paint? Walk the arcades and the small bullring, then have lunch.","look":"Notice that walls, roofs and arches all have the same age and detail. In a real old town they never match.","open":"Streets always open; shops busiest at weekends","fee":"Free","time":"1 hour","q":"Plaza principal, Guatavita, Cundinamarca, Colombia","s":[0]},
    {"n":"Chingaza National Park","t":"High moorland between about 3,000 and 3,800 metres, with lakes, moss and thousands of frailejones, plants with a thick trunk and soft grey leaves. Entry is by reservation and numbers are small. Deer are common, and very lucky visitors see a spectacled bear. For hikers this is the stronger choice of the two.","look":"Touch nothing, but look at the frailejón leaves: their fine hairs catch drops from the fog.","open":"By reservation. Entry about 7:00–12:30, out before 16:00","fee":"About COP 78,500 for foreign visitors; car about COP 21,000","time":"A full day","q":"Parque Nacional Natural Chingaza, Piedras Gordas, La Calera, Colombia","s":[2,3]}
  ],
  walks: [
    {"n":"The rim of Lake Guatavita","h":"About 2 hours","grade":2,"start":"CAR visitor entrance, above Sesquilé","route":[{"n":"Entrance","t":"Pay in cash and wait for a group. Groups leave every 15 to 20 minutes."},{"n":"Forest path","t":"The guide stops to explain the Muisca story. Steps, roots and uneven ground."},{"n":"Steep last part","t":"A short, hard climb to the rim. You feel the altitude here, so stop when you need to."},{"n":"Rim viewpoint","t":"The whole round lake below you, with the cut in the far wall. Then follow the guide down."}],"know":"A guide is required and is in the price. No food, drinks, pets or drones. No card payment, because there is no signal. The lake is at about 3,100 metres.","s":[0,1]}
  ],
  days: [
    {"d":"","n":"The lake on the way to Villa de Leyva","steps":[{"at":"07:30","t":"Leave Bogotá north with a car and driver, bags in the car. This could fit Saturday 20 February."},{"at":"09:15","t":"Join one of the first groups at the lake. Bring cash and a warm layer.","i":0},{"at":"11:45","t":"New Guatavita for coffee and a look at the planned town.","i":1},{"at":"13:30","t":"Drive on north to Villa de Leyva. You will miss its Saturday market."}]},
    {"d":"","n":"A day in Chingaza","steps":[{"at":"05:30","t":"Leave Bogotá with a registered operator. The last part of the road is unpaved."},{"at":"07:30","t":"Enter at the control post. The clearest hours are usually before 9:00.","i":2},{"at":"08:30","t":"Walk with the guide on the route that is open that day. Go slowly above 3,000 metres."},{"at":"13:00","t":"Lunch that you brought with you. Take all rubbish back."},{"at":"15:00","t":"Head out. You must leave before 16:00."}]}
  ],
  eat: [
    {"n":"Trout","t":"Farmed in the cold water of this area and served fried or with garlic in the town restaurants."},
    {"n":"Canelazo","t":"A hot drink of cane sugar, cinnamon and aguardiente, an anise spirit. Common in cold towns. Keep it for after the walk."},
    {"n":"Cuajada con melao","t":"Fresh soft cheese with dark cane syrup, sold in many places on the main square."}
  ],
  around: "Both places need a car or a tour. For the lake, buses go from Bogotá's north terminal to Guatavita town, then you need a taxi for the last part. By car it takes 1.5–2 hours. For Chingaza there is no reliable public transport, and visitors without their own car must go with a registered operator. The drive takes 1.5–2.5 hours each way.",
  climate: {"lo":4,"hi":16,"rain":1,"t":"February is in the drier season, but the high moorland makes its own weather. Expect about 4–15 °C in Chingaza, with fog from mid-morning, wind and strong sun. Bring a rain jacket, a warm layer, gloves and sun cream. After heavy rain the park roads get difficult."},
  safe: "Both are listed as open, but I found no official notice dated this month, so confirm in the week before. Chingaza needs a booking at least 3 days ahead. El Niño raises the fire risk this season; in February 2024 ten national parks were closed for that reason, so have another plan. The lake is about 3,100 metres high and Chingaza reaches 3,800. Coming from sea level on 18 February, wait two nights and turn back if headache gets worse.",
  tips: [
    "Pick one, not both. They look close on a map, but the mountain roads are slow.",
    "For the hike, choose Chingaza. For the story and a short walk, choose the lake. See the gold raft in Bogotá first.",
    "Do not go to the lake on Monday 22 February: it is closed that day.",
    "What it could replace: the lake can take the place of Villa de Leyva's Saturday market. Chingaza needs a full extra day in Bogotá.",
    "Write to reservas.chingaza@parquesnacionales.gov.co, or let a registered operator book. Weekends fill first."
  ],
  src: [
    ["Lake Guatavita, Nomado Travel","https://www.nomadotravel.app/es/attractions/laguna-de-guatavita"],
    ["Advice for visiting the lake (January 2026), City of Bogotá","https://bogota.gov.co/mi-ciudad/ambiente/recomendaciones-para-visitar-la-laguna-guatavita-y-sesquile"],
    ["Chingaza, Nomado Travel","https://www.nomadotravel.app/es/attractions/parque-nacional-natural-chingaza"],
    ["Registered operators, Chingaza (2025), National Parks","https://www.parquesnacionales.gov.co/wp-content/uploads/2025/07/AGENCIAS-AVALADAS-PARQUE-NACIONAL-NATURAL-CHINGAZA.pdf"],
    ["Ten national parks close for El Niño (February 2024), Infobae","https://www.infobae.com/colombia/2024/02/02/diez-parques-nacionales-naturales-cerraran-temporalmente-por-el-fenomeno-de-el-nino/"],
    ["Year-end fire warning, City of Bogotá","https://bogota.gov.co/mi-ciudad/habitat/2026-12/cierres-operativos-en-los-cerros-orientales-de-bogota-en-el-fin-de-ano"]
  ]
},
"san-agustin": {
  story: [
    "In these hills near the source of the Magdalena river, people flattened the tops, buried their leaders in stone chambers and covered them with earth. In front they set carved guardians of volcanic stone: part human, part jaguar, bird or snake. Most of the large works date from about the first to the eighth century. Then the building stopped. Forest covered the mounds, and nobody wrote down who the makers were.",
    "The Spanish friar Juan de Santa Gertrudis described the statues in the 1750s and thought they were the devil's work. The German researcher Konrad Theodor Preuss dug here in 1913 and 1914 and took a number of statues to Berlin, which Colombians still ask to have back. The state later bought land to protect the sites. UNESCO listed them in 1995, in three separate parts: San Agustín, Alto de los Ídolos and Alto de las Piedras."
  ],
  sights: [
    {"n":"San Agustín archaeological park","t":"The main site, just outside the town. Paths join several flat-topped burial areas called mesitas, where statues still stand in front of the tombs. There is also a forest path lined with statues, and a stream bed carved with figures. A guide helps a lot, because signs say little about meaning.","look":"At the Fuente de Lavapatas, look for snakes and lizards cut into the rock where the stream runs over them.","open":"8–15 (August 2026 notice); check closed days","fee":"COP 75,000 foreign visitors (2026)","time":"Half a day","q":"Parque Arqueológico San Agustín, San Agustín, Huila, Colombia","s":[0,1],"wiki":["en:San Agustín Archaeological Park"]},
    {"n":"Alto de los Ídolos and Alto de las Piedras","t":"Two smaller sites near the town of Isnos, on the other side of the Magdalena gorge. Alto de los Ídolos is a wide, horseshoe-shaped hill with tall statues and stone coffins. Alto de las Piedras is small and quiet. Both belong to the same World Heritage listing as the main park.","look":"At Alto de las Piedras find the Doble Yo, or double self: one body carrying a second animal figure on its back.","open":"8–16 (August 2026 notice); check closed days","fee":"COP 75,000 foreign visitors (2026); ask if one ticket covers both parks","time":"Half a day with the drive","q":"Parque Arqueológico Alto de los Ídolos, Isnos, Huila, Colombia","s":[0,1]},
    {"n":"El Tablón and La Chaquira","t":"Two places outside the ticketed parks, often joined in one walk or horse ride. El Tablón keeps a small group of statues. La Chaquira is different: the figures are cut straight into big rocks on the edge of the gorge, high above the river. The view alone is worth the way.","look":"The main figure at La Chaquira raises both hands and faces the open valley, not the path.","open":"Check before you go","fee":"Check","time":"2–4 hours","q":"La Chaquira, San Agustín, Huila, Colombia","s":[2]},
    {"n":"Estrecho del Magdalena","t":"Here Colombia's longest river, wide enough for ships further north, is pressed into a narrow slot between rocks. It is a short stop on jeep tours. The water is fast and deep and the rock is wet, so look from a safe distance and do not try to jump or swim.","look":"The rock edges are polished smooth by high water, which shows how far the river can rise.","open":"Outdoors, by daylight","fee":"Check","time":"30 minutes","q":"Estrecho del Magdalena, San Agustín, Huila, Colombia","s":[2]}
  ],
  walks: [

  ],
  days: [
    {"d":"","n":"The main park","steps":[{"at":"08:00","t":"Be at the gate when it opens, with a guide.","i":0},{"at":"12:30","t":"Lunch in town. The park closes at 15:00."},{"at":"14:00","t":"Walk or ride to El Tablón and La Chaquira.","i":2},{"at":"17:30","t":"Back in town before dark."}]},
    {"d":"","n":"Across the gorge by jeep","steps":[{"at":"08:00","t":"Leave with a local driver, after asking about the road that morning."},{"at":"08:45","t":"Short stop where the river narrows.","i":3},{"at":"10:30","t":"Alto de los Ídolos, then Alto de las Piedras.","i":1},{"at":"16:00","t":"Return in daylight."}]}
  ],
  eat: [
    {"n":"Asado huilense","t":"Pork marinated for a long time with herbs and bitter orange, then slow-roasted. It is the feast dish of the Huila region."},
    {"n":"Achiras","t":"Small, dry, crisp cheese biscuits made with the starch of the achira plant. Sold in bags all over Huila."},
    {"n":"Coffee from Huila","t":"The farms around San Agustín and Pitalito grow some of the country's most prized beans. Ask for a filter coffee, not the sweet tinto."}
  ],
  around: "The main park is just outside town, a short taxi or bus ride away. The other sites are spread over the hills on both sides of the gorge, so people join a jeep tour for the day or hire horses for the near ones. Ask your hotel for today's prices and for a guide with a licence.",
  climate: {"lo":13,"hi":24,"rain":2,"t":"At about 1,650 m, days are mild and nights are cool. January and February are usually among the drier months, but showers can come at any time and the grass paths get slippery. Bring a rain jacket and shoes with grip."},
  safe: "Not advised for this trip at the moment. Huila saw several attacks in late 2026: a car bomb at the toll on the edge of Neiva on 15 November, buses burned on regional roads, and a bomb in Campoalegre on 12 December. The report we read does not name San Agustín itself, but the road from Neiva crosses this region. Never come through the Cauca mountains.",
  tips: [
    "On paper it fits 23–28 February, in place of the Amazon or the islands. With the news as it is, choose one of those.",
    "The park agency asks visitors to check with local authorities and road line #767 before travelling.",
    "To see statues without the risk, look for San Agustín pieces in the Bogotá museums.",
    "If things improve, fly to Pitalito instead of Neiva. It cuts out most of the road."
  ],
  src: [
    ["ICANH: Ticket prices 2026, San Agustín, Ídolos and Tierradentro","https://www.icanh.gov.co/wp-content/uploads/2025/12/1.9-Actualizacion-tarifas-IPC-San-Agustin-Idolos-y-Tierradentro_VB26.11.25-1.pdf"],
    ["ICANH: Advice for visiting the parks (25 August 2026)","https://www.icanh.gov.co/wp-content/uploads/2026/08/Circular-2026180000000084-Recomendaciones-visita-parques.pdf"],
    ["Colombia Travel: San Agustín","https://colombia.travel/es/san-agustin"],
    ["Vanguardia: New bomb attack raises concern in Huila (12 December 2026)","https://www.vanguardia.com/colombia/2026/12/12/nuevo-ataque-con-explosivos-aumenta-la-preocupacion-en-el-huila/"],
    ["La Silla Vacía: Two toll stations attacked in Huila and Meta","https://www.lasillavacia.com/en-vivo/dos-peajes-fueron-atacados-con-explosivos-en-huila-y-meta/"]
  ]
},
"tatacoa": {
  story: [
    "Long before the Andes reached their present height, this was a wet lowland with rivers, turtles, crocodiles and early monkeys. Their bones lie in layers of clay and sand about 12 million years old. Scientists have worked here for a century, and the area, called La Venta, is one of the best known fossil sites in South America. The village of Villavieja lives from this and from visitors.",
    "The mountains on both sides now stop much of the rain. When a storm does come, water cuts quickly into the soft ground, and that makes the maze of ridges. The colours are the soil itself: iron turns the clay red at Cuzco, while the layers at Los Hoyos are grey. With few lights around and the equator close, the night sky became the second reason to come."
  ],
  sights: [
    {"n":"Cuzco, the red maze","t":"The part that everyone has seen in photos: low red ridges and deep gullies, with cactus on top. A path leads down from the road among them. The ground is soft, so small changes come with every heavy rain. Go at sunrise or late afternoon, when shadows show the shapes.","look":"Hard round lumps and small columns stand out where softer clay has washed away around them.","open":"Outdoors; go at sunrise or before sunset","fee":"Check","time":"1–1.5 hours","q":"Desierto de la Tatacoa sector Cuzco, Villavieja, Huila, Colombia","s":[0]},
    {"n":"Los Hoyos, the grey valley","t":"About 30 minutes from Cuzco the ground turns grey and the shapes become softer and stranger. The path ends near a pool fed by natural water, where people cool down. It is a good second walk for the early morning, before the ground gets too hot to enjoy.","look":"Notice the sharp change in colour from the red side: you have moved to another layer of old clay.","open":"Outdoors; pool times: check","fee":"Check","time":"1.5–2 hours","q":"Los Hoyos, Desierto de la Tatacoa, Villavieja, Huila, Colombia","s":[0]},
    {"n":"Stargazing at an observatory","t":"Observatories here give evening talks and let you look through telescopes. So close to the equator, stars of both the northern and the southern sky can be seen in one night. Talks are normally in Spanish, so ask before if you need English.","look":"Give your eyes 20 minutes without a phone screen. The Milky Way then shows clouds and dark gaps.","open":"Evenings with clear sky; book ahead","fee":"Check","time":"2 hours","q":"Observatorio Astronómico de la Tatacoa, Villavieja, Huila, Colombia","s":[0,3]},
    {"n":"Valle de los Xilópalos","t":"A quieter valley where pieces of fossil wood lie on the ground: old trunks turned to stone. The walk needs some fitness and a local guide, because the way is not clear. It is the best part for anyone who finds Cuzco too busy.","look":"The lines of the wood grain, still visible in the stone. Taking any piece is not allowed.","open":"With a guide; check","fee":"Check","time":"2–3 hours","q":"Valle de los Xilópalos, Villavieja, Huila, Colombia","s":[0]}
  ],
  walks: [

  ],
  days: [
    {"d":"","n":"Red evening, dark sky","steps":[{"at":"14:00","t":"Arrive in Villavieja by road from Neiva, about one hour."},{"at":"16:15","t":"Walk the red maze as the heat drops.","i":0},{"at":"18:15","t":"Early dinner near the observatories."},{"at":"19:00","t":"Star talk with telescopes, if the sky is clear.","i":2}]},
    {"d":"","n":"Grey morning","steps":[{"at":"05:30","t":"Sunrise over the red ridges.","i":0},{"at":"07:00","t":"Los Hoyos, then the pool.","i":1},{"at":"10:30","t":"Back in the shade before the hot hours. Leave for Neiva."}]}
  ],
  eat: [
    {"n":"Chivo","t":"Goat, roasted, stewed or in pepitoria (with rice and inner parts). It is the usual lunch at the simple places in the desert."},
    {"n":"Achiras","t":"Crisp little biscuits of cheese and achira starch, typical of Huila."},
    {"n":"Cactus sweets","t":"Soft sweets made from local cactus, sold by families around Villavieja."}
  ],
  around: "From Villavieja, tuk-tuks take small groups and pick-up trucks take larger ones to Cuzco, Los Hoyos and the observatories. You can also rent a bicycle, but only for the early morning. Agree the price for the whole round, with waiting time. Neiva is about one hour away on a paved road; Bogotá is 5–6 hours by car.",
  climate: {"lo":23,"hi":35,"rain":1,"t":"January and February are mostly dry and very hot. Between 10:00 and 16:00 there is nothing sensible to do outside. Nights stay warm. Clouds can hide the stars even in dry weeks, so two nights give a better chance than one."},
  safe: "Not advised for this trip at the moment. A car bomb hit the toll at the edge of Neiva on 15 November 2026, drones attacked the police station of Aipe, across the river from Villavieja, in October, and a bomb went off in Campoalegre on 12 December. We found no report from the desert itself, but you must pass through this area. On the paths, heat is the danger: carry two litres of water each.",
  tips: [
    "It would cost two days of 23–28 February. The Amazon or the islands are a better use of them this time.",
    "Villa de Leyva, already on your route, also has dry land and big fossils. Look there instead.",
    "If you go one day, choose the nights around a new moon. In 2027 one falls on 6 February.",
    "Stay on marked paths and tell your hotel which way you go. The gullies look alike."
  ],
  src: [
    ["Calendario de Colombia: Guide to the Tatacoa desert 2026","https://www.calendariodecolombia.com/turismo/guia-para-visitar-el-desierto-de-la-tatacoa-en-2026-mejores-planes-y-recomendaciones-de-viaje"],
    ["Vanguardia: New bomb attack raises concern in Huila (12 December 2026)","https://www.vanguardia.com/colombia/2026/12/12/nuevo-ataque-con-explosivos-aumenta-la-preocupacion-en-el-huila/"],
    ["La Silla Vacía: Two toll stations attacked in Huila and Meta","https://www.lasillavacia.com/en-vivo/dos-peajes-fueron-atacados-con-explosivos-en-huila-y-meta/"],
    ["RTVC Noticias: Tatacoa, home of the stars","https://www.rtvcnoticias.com/colombia/el-desierto-de-la-tatacoa-el-hogar-de-las-estrellas"]
  ]
},
"mompox": {
  story: [
    "Mompox was founded in 1540 on an arm of the Magdalena, the river that was the main road of the colony. Goods and gold between Cartagena and the interior stopped here, safe from pirates. Merchants and religious orders paid for churches and long, low houses with thick walls, tiled roofs and big iron window grilles. The town grew along the water, so it is long and narrow.",
    "Later the river changed. This arm filled with silt, and by the late 19th century large boats used the other one, past Magangué. Trade left, and few people had money to rebuild. So the old streets stayed. UNESCO listed the town in 1995. A long bridge over the Magdalena, opened in 2020, ended the need for a car ferry, but Mompox is still far from anything."
  ],
  sights: [
    {"n":"Calle Real del Medio and the filigree workshops","t":"The middle of the three long streets that follow the river, with the best run of houses. Goldsmiths work here in small rooms and are happy to show how they twist silver and gold wire into lace. Buy from the maker, not from a shop in Cartagena.","look":"Watch the solder: the wire is filled into a frame, then joined with powder and one short flame.","open":"Workshops keep their own hours. Check","fee":"Free to look","time":"1.5 hours","q":"Calle Real del Medio, Mompox, Bolívar, Colombia","s":[0]},
    {"n":"The river front, La Albarrada","t":"A raised street beside the water, built to hold back floods. This was the port. Stairs still go down to a river that is now quiet. Come in the last hour of light, when families bring chairs outside and the heat drops.","look":"Notice how high the street stands above the water: it is a flood wall as much as a walk.","open":"Always open","fee":"Free","time":"1 hour","q":"Albarrada de Mompox, Mompox, Bolívar, Colombia","s":[0]},
    {"n":"The old centre and its churches","t":"About 600 colonial houses and a line of churches, each with its own small square to the river. Santa Bárbara is the odd one: an eight-sided tower with a balcony around it, like nothing else in Colombia. Look at it from outside if the door is shut.","look":"On Santa Bárbara, look for the plaster plants, fruit and lions on the tower.","open":"Churches mostly open around mass. Check","fee":"Free","time":"2 hours","q":"Iglesia de Santa Bárbara, Mompox, Bolívar, Colombia","s":[1]}
  ],
  walks: [

  ],
  days: [
    {"d":"","n":"One full day, two nights","steps":[{"at":"06:30","t":"Walk the river front before the heat.","i":1},{"at":"08:30","t":"Churches and houses, ending at Santa Bárbara.","i":2},{"at":"12:00","t":"Lunch, then sleep. Nothing happens here from 12:00 to 15:30."},{"at":"15:30","t":"Filigree workshops on Calle Real del Medio.","i":0},{"at":"17:30","t":"Back to the river for the last light.","i":1}]}
  ],
  eat: [
    {"n":"Queso de capa","t":"Soft white cheese pulled into thin layers, sometimes with guava inside. Sold in the street and in small shops."},
    {"n":"Fruit wine","t":"Sweet home-made wine from tamarind, banana or corozo, a small red palm fruit. Shops let you taste it."},
    {"n":"River fish","t":"Bocachico, a bony river fish, fried or in coconut, with rice and yuca."}
  ],
  around: "Everything is on three flat streets by the river: go on foot, by hired bicycle, or in a motorcycle taxi when it is hot. From Cartagena, a direct bus or car takes about 6–8 hours over the Roncador bridge. Satena flies to Mompox from Bogotá and Medellín; check the days.",
  climate: {"lo":23,"hi":34,"rain":1,"t":"January and February are dry, with low river water. It is hotter than the coast because there is no sea wind. See things before 10:00 and after 16:00. Boat trips in the wetlands can be shorter when the water is low."},
  safe: "The town itself has a tourist police presence. The road is the question: southern Bolívar has armed groups, and foreign ministries warn about parts of it. Before you book, check the exact route against your government's map and ask the hotel about the last week. Drive only by day. Flying from Bogotá avoids the road, if the flight days fit.",
  tips: [
    "It could replace Villa de Leyva (20–22 February): both are white colonial towns, but this one is hot, on a river and has far fewer visitors.",
    "Do not try it as a day trip from Cartagena. Two nights is the least that makes sense.",
    "Take a room with air conditioning, and ask if the hotel has its own generator.",
    "The Holy Week processions here go back to 1564. In February you see the town without them, half asleep."
  ],
  src: [
    ["Moving to Colombia: Mompox travel guide","https://colombiamove.com/blog/mompox-colombia-travel-guide/"],
    ["La República: Mompox, the town with 600 colonial houses","https://www.larepublica.co/ocio/conozca-a-mompox-el-pueblo-con-600-casas-coloniales-y-escenario-del-festijazz-3952179"],
    ["Policía Nacional: more tourist security in Mompox","https://www.policia.gov.co/noticia/policia-refuerza-seguridad-turistica-en-mompox"]
  ]
},
"cocuy": {
  story: [
    "This is a long wall of rock and ice in the eastern Andes, above the farming towns of El Cocuy and Güicán. The national park dates from 1977 and covers about 306,000 hectares. Its highest top, Ritacuba Blanco, is over 5,300 m. The ice is shrinking, so the edge where the paths end keeps moving higher. Below the ice grow frailejones, tall plants with soft furry leaves that live only in the high, wet Andes.",
    "For the U'wa people, whose land lies on these mountains, the snow is sacred. After protests against tourism, the park changed its rules in 2017. Only three day walks are open, and all stop at the edge of the ice. Climbing, camping and the famous round tour of the range are banned. The result is a very controlled visit: an office, a talk, a guide, a gate and a fixed time to turn back."
  ],
  sights: [
    {"n":"Púlpito del Diablo path","t":"The Devil's Pulpit is a huge square block of rock standing in front of the ice. The path from Lagunillas passes a string of lakes and then climbs over bare rock. It is the shortest of the three walks, but it starts at about 4,000 m, so it still feels hard.","look":"Watch the change from soft frailejón plants to naked rock scraped smooth by old ice.","open":"Entry 5–9, out by 18 (2017 rules)","fee":"COP 102,500 foreign visitors, 4 days (2025)","time":"A full day","q":"Púlpito del Diablo, Sierra Nevada del Cocuy, Boyacá, Colombia","s":[0,1]},
    {"n":"Laguna Grande de la Sierra","t":"A large lake below a half circle of white peaks. The way there and back is 19.6 km, the longest of the three, and ends at the ice of Pico Cóncavo. It suits strong walkers who are already used to height. Many people turn round at the lake, and that is still a full day.","look":"Several peaks stand around one lake, so you see more ice from here than on the other two walks.","open":"Entry 5–9, out by 18 (2017 rules)","fee":"Same ticket for all three walks","time":"A full, long day","q":"Laguna Grande de la Sierra, El Cocuy, Boyacá, Colombia","s":[0,1]},
    {"n":"Ritacuba path","t":"The walk to the edge of the ice on Ritacuba Blanco, the highest mountain of the range. It is 14 km there and back and starts at about 4,000 m. It has the smallest daily number of visitors, 49 in the 2017 rules, so this one fills first.","look":"Near the end you walk on rock that was under ice not long ago; the surface is pale and has few plants.","open":"Entry 5–9, out by 18 (2017 rules)","fee":"Same ticket for all three walks","time":"A full day","q":"Ritacuba Blanco, Güicán de la Sierra, Boyacá, Colombia","s":[0,1]},
    {"n":"The towns of El Cocuy and Güicán","t":"Two quiet mountain towns where every visit begins. The park offices are here, for the ticket, the insurance check and the talk. You also need two or three days at this height before the big walk, so plan to enjoy the streets, the market and short walks around town.","look":"In El Cocuy the houses share one colour rule: white walls with green wood and trim.","open":"Park office hours: check","fee":"Free","time":"1–2 days to get used to the height","q":"Parque Principal, El Cocuy, Boyacá, Colombia","s":[0,1]}
  ],
  walks: [
    {"n":"Lagunillas to the Púlpito del Diablo","km":7.8,"h":"A full day at this height","grade":3,"start":"Lagunillas gate, 4,015 m","route":[{"n":"Lagunillas gate","t":"The checkpoint, at 4,015 m. Show your receipt before 09:00."},{"n":"Sisuma cabin","t":"The marked start of the park path, near the lakes."},{"n":"El Hotelito","t":"An old camp place on the way. Camping is no longer allowed."},{"n":"Edge of the ice","t":"The end. Turn back by 13:00 at the latest and do not step on the snow."}],"know":"Distance is there and back, as given by El Espectador. Guide required, with no more than six visitors each. Park rules ask everybody to be off the high ground by 13:00.","s":[0,1]},
    {"n":"Laguna Grande de la Sierra","km":19.6,"h":"A full day, start at 5:00","grade":3,"start":"La Esperanza checkpoint, 3,582 m","route":[{"n":"La Esperanza","t":"The checkpoint, at 3,582 m."},{"n":"La Cuchumba","t":"The park path begins here."},{"n":"Laguna Grande","t":"The large lake. A good place to turn back if you are slow or feel the height."},{"n":"Edge of Pico Cóncavo","t":"The end of the open path, at the ice."}],"know":"Distance is there and back. Only after two or three nights at height. If you are not at the lake by late morning, turn back.","s":[0,1]}
  ],
  days: [
    {"d":"","n":"Get used to the height","steps":[{"at":"08:30","t":"Park office: ticket, insurance, talk. Take your passport.","i":3},{"at":"10:30","t":"Meet your guide and check shoes and rain clothes."},{"at":"14:00","t":"Easy walk near town. Drink a lot, no alcohol."},{"at":"20:00","t":"Early night. If you have a headache, wait one more day."}]},
    {"d":"","n":"Walk to the Púlpito","steps":[{"at":"04:30","t":"Drive to Lagunillas with your guide."},{"at":"06:00","t":"Pass the gate and start slowly.","i":0},{"at":"11:00","t":"Time to turn back if the ice edge is still far."},{"at":"13:00","t":"Everybody must be on the way down from the ice edge."},{"at":"16:00","t":"Back at the gate, well before the 18:00 limit."}]}
  ],
  eat: [
    {"n":"Hot soup and potatoes","t":"Mountain food here is thick soup with potato, corn or beans. Order your walking breakfast the night before."},
    {"n":"Agua de panela","t":"Hot water with raw cane sugar, often with cheese. Farmhouses give it to walkers against the cold."}
  ],
  around: "The trail gates are far above the towns, and there is no regular bus that we could confirm. Guides usually arrange a car or jeep; agree the price for the whole group first. Sleeping on a farm near the gate saves an early drive. Mobile signal is weak, so download maps and tell your hotel your plan.",
  climate: {"lo":6,"hi":18,"rain":1,"t":"January and February are the drier months and the usual season for walking here. The numbers are for the towns. On the paths it is near freezing at dawn, with strong sun and cold wind, and weather can turn in an hour."},
  safe: "Height is the main risk: walks start near 4,000 m. If someone gets a strong headache, vomits or is confused, go down at once. The park advises pregnant women, people over 65 and people with heart or lung problems not to go up. Rescue insurance is required. Do not cross to the eastern side or into Arauca. The park has been closed for a time before, so confirm it is open.",
  tips: [
    "It could replace the last days, 23–28 February, right after Villa de Leyva. You need five or six days, all of them.",
    "Buy insurance that names mountain rescue at this height. Many normal travel policies stop lower.",
    "Ask to see the guide's registration. Only guides registered with the park system count.",
    "Book the Ritacuba walk first: it has the lowest daily limit."
  ],
  src: [
    ["El Espectador: Guide to walking in El Cocuy (June 2025)","https://www.elespectador.com/turismo/guia-completa-para-hacer-senderismo-parque-nacional-natural-el-cocuy/"],
    ["Parques Nacionales: Rules for visitors, annex (April 2017)","https://old.parquesnacionales.gov.co/portal/wp-content/uploads/2017/04/Anexo-resolucion-cocuy-3-de-abril-9-pm.pdf"],
    ["Parques Nacionales: El Cocuy tourism note (2024)","https://www.parquesnacionales.gov.co/wp-content/uploads/2024/07/Cocuy.pdf"],
    ["Parques Nacionales: Resolution 551 of 2025, entry fees","https://www.parquesnacionales.gov.co/wp-content/uploads/2026/02/RESOLUCION-551-DE-2025-ACTUALIZA-EL-VALOR-DERECHOS-DE-INGRESO-Y-SERVICIOS-COMPLEMENTARIOS-A-LAS-AREAS-PROTEGIDAS.pdf"],
    ["La FM: Temporary closure of El Cocuy park","https://www.lafm.com.co/colombia/ordenan-cierre-temporal-de-parque-nacional-el-cocuy"]
  ]
},
"nuqui": {
  story: [
    "Nuquí is a small town at a river mouth on the Gulf of Tribugá. Forested hills rise straight behind the beach, and no road crosses them, so everything comes by plane or by boat. Most people are Afro-Colombian, and Emberá communities live up the rivers. Fishing, rice, coconut and plantain fed the coast long before the first visitor.",
    "Many houses are timber and stand on posts, because the tide and the rivers rise. The beaches are dark, and at low tide they become very wide. Humpback whales come here from the far south each year to give birth in warm water, and that season built the few lodges. For decades people have argued about a deep-water port in the gulf."
  ],
  sights: [
    {"n":"Nuquí town and its beach","t":"With Bahía Solano, the only part of this coast that UK travel advice still accepts, and only if you fly in. A small grid of streets, timber houses and a long dark beach by the river mouth. Outside whale season it is a working town, not a resort, and half a day is enough to see it.","look":"Go at low tide: the sea draws back a long way and leaves a wide floor of hard, dark sand.","open":"Always open","fee":"Ask about a visitor tax on arrival","time":"Half a day","q":"Nuquí, Chocó, Colombia","ll":[5.7096,-77.2707],"s":[0]},
    {"n":"Whales, July to October only","t":"Humpbacks come close to shore with their calves, and boats go out to see them. In January and February they are not here. This is the main reason to come, and the main reason to wait for another trip.","look":"In season, watch for small calves close beside their mothers.","open":"About July to October, not in January or February","fee":"Check","time":"Half a day","q":"Avistamiento de ballenas, Nuquí, Chocó, Colombia","s":[0]},
    {"n":"Termales and its hot spring (not advised now)","t":"A village down the coast with a warm spring beside the forest, and waves for surfers. You reach it by boat from Nuquí. The UK advises against travel along the coast outside the town, so do not plan it while that advice stands. It can also affect your travel insurance.","look":"The pools are in the forest behind the village, not on the beach.","open":"Check before you go","fee":"Check","time":"Full day with the boat","q":"Termales, Nuquí, Chocó, Colombia","s":[0]},
    {"n":"Utría National Park (not advised now)","t":"A long, calm inlet between forested hills, with mangroves, on the coast between Nuquí and Bahía Solano. It is reached by boat over open sea. The same UK warning covers this coast. If the advice changes, ask the national parks office whether the park is open.","look":"The inlet is sheltered: you feel the change from ocean swell to flat water.","open":"Check with Parques Nacionales","fee":"Check","time":"Full day","q":"Parque Nacional Natural Utría, Chocó, Colombia","s":[0]}
  ],
  walks: [

  ],
  days: [
    {"d":"","n":"Another year: arrive in whale season","steps":[{"at":"09:00","t":"Morning flight in, with the rest of the day free in case it is late."},{"at":"12:00","t":"Fish lunch in town, then ask your hotel about sea and safety.","i":0},{"at":"15:30","t":"Beach walk near low tide. Check the tide table first."}]},
    {"d":"","n":"Another year: whale morning","steps":[{"at":"07:00","t":"Boat trip with a registered guide and life jackets, July to October.","i":1},{"at":"12:00","t":"Lunch and shade. Rain is common."},{"at":"16:00","t":"Pack in waterproof bags. Keep one spare day before any other flight."}]}
  ],
  eat: [
    {"n":"Fresh fish with coconut rice","t":"The catch of the day, fried or in coconut sauce, with patacón, which is flat fried plantain."},
    {"n":"Borojó juice","t":"A thick, sour brown fruit from the Chocó forest, mixed with milk or water and sugar."}
  ],
  around: "You walk in town. Everything else is by small open boat, on the tide and when the sea allows. SATENA has a page for flights to Nuquí and added flights from Cali in July 2025. We could not confirm days and prices from Medellín for early 2027, so check before you plan.",
  climate: {"lo":23,"hi":30,"rain":3,"t":"Hot, humid and one of the wettest coasts in the world. The first months of the year are often described as less wet, but expect rain at any time. We found no official sea forecast for these dates. Rain and wind can delay small planes and boats."},
  safe: "Not a good choice for January–February 2027. On 18 December 2026 the UK advised against all but essential travel to Chocó. The towns of Nuquí and Bahía Solano are exceptions, but only by air, with no travel inland or along the coast out of town. The earthquake of 10 August 2026 had its centre in Chocó. We could not confirm damage in Nuquí or the state of its airport. Swim only where locals say it is safe: currents are strong.",
  tips: [
    "It could only replace the Amazon or San Andrés, 23–28 February. Either is a better choice for that week.",
    "Read your insurance policy first: many stop where government advice says do not travel.",
    "If you come another year, choose July to October, and leave two spare days for weather.",
    "Bring all the cash you need and a dry bag, and ask a travel clinic about malaria."
  ],
  src: [
    ["UK travel advice: Colombia, regional risks (updated 18 December 2026)","https://www.gov.uk/foreign-travel-advice/colombia/regional-risks"],
    ["Wikipedia: 2026 Colombian earthquake","https://en.wikipedia.org/wiki/2026_Colombian_earthquake"],
    ["El Colombiano: light plane leaves the runway at Nuquí (24 February 2026)","https://www.elcolombiano.com/colombia/accidente-avion-pista-aeropuerto-nuqui-choco-pasajeros-ilesos-AK33823344"],
    ["SATENA: Nuquí","https://satena.com/en/vuelos-nacionales/nuqui"],
    ["Colombia.com: SATENA adds flights to Nuquí from Cali, July 2025","https://www.colombia.com/turismo/noticias/vuelos-a-nuqui-desde-cali-aerolinea-satena-523981"]
  ]
},
"quito": {
  story: [
    "The Spanish founded Quito in 1534 on the ruins of an Inca town, on a narrow shelf below the Pichincha volcano. The religious orders took the best plots and built for two centuries. San Francisco began in 1536. The Jesuits worked on La Compañía from 1605 to 1765. Local artists carved cedar, covered it in gold leaf and gave European saints Andean faces. Earthquakes and eruptions broke towers, so many are shorter than first planned.",
    "The modern city grew north. Karl Kohn from Prague and Otto Glass brought European modernism around 1950. Then oil money arrived in the 1970s, and concrete came with it. Milton Barragán, Oswaldo de la Torre and Ovidio Wappenstein left it bare and cut it into heavy, sculpted shapes. Today the developer Uribe Schwarzkopf hires foreign offices such as BIG and Safdie for towers near La Carolina park. You can see all three periods in one week."
  ],
  sights: [
    {"n":"La Compañía de Jesús","t":"The Jesuit church took 160 years, from 1605 to 1765. The front is dark, carved volcanic stone. Behind it, almost every surface is gilded wood and plaster. Go in the late morning, when the old town is awake and the light from the dome is stronger. A guided visit is usually part of the ticket.","look":"Count the ten side altars, then find the statue of Mariana de Jesús, Quito's own saint, at the high altar.","open":"Mon–Sat from about 9:30, Sun afternoon only. Check","fee":"$5–6, guides disagree","time":"45 minutes","q":"Iglesia de la Compañía de Jesús, Quito, Ecuador","ll":[-0.2208,-78.5138],"m":"compania","s":[3],"wiki":["en:Church of La Compañía, Quito"]},
    {"n":"San Francisco: church, square and museum","t":"The Franciscans began here in 1536. The church stands on a long stone terrace that solves the slope of the square, so the steps are also a place to sit and watch. The carved and gilded interior mixes several centuries. The museum in the cloister holds religious art of the Quito School.","look":"The two towers look too small: they fell after an eruption in 1582 and were rebuilt in 1893 at half their height.","open":"Museum daily 9–17. Church may close at midday","fee":"Church free, museum about $6","time":"1.5 hours","q":"Iglesia y Convento de San Francisco, Quito, Ecuador","ll":[-0.2202,-78.5153],"m":"san-francisco","s":[3],"wiki":["en:Basilica and Convent of San Francisco, Quito"]},
    {"n":"Basílica del Voto Nacional","t":"A Gothic church built more than 400 years after the Gothic age. Work began in the late 19th century and is still not officially finished. The towers are 115 metres high and you can climb inside them: stairs first, then steep ladders. Do this on day three, not on day one, because you are at 2,850 metres.","look":"The gargoyles are not dragons but Ecuadorian animals.","open":"Check before you go","fee":"One guide says $1; towers may cost extra","time":"1.5 hours","q":"Basílica del Voto Nacional, Quito, Ecuador","ll":[-0.2149,-78.5075],"s":[3],"wiki":["en:Basilica del Voto Nacional"]},
    {"n":"Capilla del Hombre and Guayasamín's house","t":"Two buildings on one hill in Bellavista. The painter Oswaldo Guayasamín planned the chapel with the architect Handel Guayasamín. Work ran from 1995 to 2002, so he did not see it finished. The house and studio are from the 1970s, by Gustavo and Diego Guayasamín: white walls and patios, a modern version of a colonial farmhouse.","look":"Compare the two: the house is white, low and domestic, the chapel is closed stone that hides most of its volume.","open":"Mon–Sat about 9:30–16:45, guides disagree. Check","fee":"$8–10, guide included","time":"2 hours","q":"La Capilla del Hombre, Quito, Ecuador","wiki":["en:La Capilla del Hombre"],"m":"capilla-del-hombre","s":[0,3,4]},
    {"n":"CIESPAL","t":"A centre for journalism and communication studies, by Milton Barragán and Ovidio Wappenstein, 1972–1979. One thick concrete core rises from the ground and carries the office floors above it, like a trunk with a crown. It is the clearest structural idea in Quito, and you understand it in one look from the street.","look":"Stand close to the base and look up: the floors hang out over you without columns at the edge.","open":"Outside any time. Inside: ask at the door","fee":"Free from the street","time":"20 minutes","q":"CIESPAL, Quito, Ecuador","s":[1]},
    {"n":"Templo Nacional La Dolorosa","t":"Milton Barragán built this church in two phases, 1970 and 1978. Folded concrete walls rise together to a peak, so from the street it reads as a mountain more than as a church. Barragán was also a sculptor, and it shows. Low sun makes the folds of the concrete easier to read, so come in the morning.","look":"Walk all the way round: the outline changes completely from each side.","open":"Around mass times. Check before you go","fee":"Free","time":"30 minutes","q":"Templo Nacional La Dolorosa, Quito, Ecuador","s":[2],"ll":[-0.1857,-78.4964]},
    {"n":"Teatro Politécnico","t":"Oswaldo de la Torre's theatre of 1965, on the campus of the Escuela Politécnica Nacional. The hall is a heavy concrete body that pushes out over the ground with little visible support. It is earlier than most of the city's famous concrete. Critics compare it with Marcel Breuer's Begrisch Hall in New York.","look":"Stand beside the overhang and look for what holds it up: very little touches the ground.","open":"Campus on weekdays; bring ID and ask at the gate","fee":"Free from outside","time":"30 minutes","q":"Teatro Politécnico, Escuela Politécnica Nacional, Quito, Ecuador","s":[0,1]},
    {"n":"Edificio Artigas and the Atrium","t":"Two private buildings by Milton Barragán, ten years apart. Artigas, 1972, is raw concrete used like sculpture on an ordinary street. The Atrium, designed in 1982, steps down in terraces around a large inner hall, with shops on the ground floor. Together they show how he moved from solid mass to shared space.","look":"If the porter lets you into the Artigas lobby, find the wooden handrail against the rough concrete.","open":"Private. Street view, lobby only if invited","fee":"Free from the street","time":"40 minutes for both","q":"Edificio Artigas, Quito, Ecuador","s":[0]},
    {"n":"New towers at La Carolina: IQON","t":"The new Quito stands around La Carolina park. IQON, by the Danish office BIG for the developer Uribe Schwarzkopf, was finished in 2022. It is a curved stack of concrete boxes, each turned a little to give every flat a terrace. The same developer has built with Moshe Safdie, Jean Nouvel and Philippe Starck.","look":"The trees on the terraces: the roots grow in deep concrete planters that you can read on the front.","open":"Private flats. See it from the park","fee":"Free from the street","time":"30 minutes","q":"IQON, Quito, Ecuador","s":[1]},
    {"n":"TelefériQo cable car","t":"The cabins climb about 1,100 metres in 10 minutes, to a station at 4,050 metres on the side of Pichincha. Stay near the station: paths, viewpoints and grassland are enough. The trail on to the Rucu Pichincha summit is another matter. People have died of cold there, and robberies are reported.","look":"From above you see why the city has this shape: very long, very thin, pressed between two ridges.","open":"Check before you go","fee":"About $8.50 for foreign visitors. Check","time":"2–3 hours","q":"TelefériQo Quito, Quito, Ecuador","s":[3,5],"wiki":["en:TelefériQo"]}
  ],
  walks: [
    {"n":"Old town, from the top down","h":"3–4 hours with visits","grade":1,"start":"Basílica del Voto Nacional","route":[{"n":"Basílica","t":"Start high, so that most of the walk is downhill. Climb the towers first or save them.","ll":[-0.2149,-78.5075]},{"n":"Plaza Grande","t":"The main square, with the president's palace, the cathedral and shoe-shiners in the shade."},{"n":"Cathedral","t":"Go round the corner to the entrance on Calle Venezuela. General Sucre's tomb is inside.","ll":[-0.2205,-78.5127]},{"n":"La Compañía","t":"One street away. Look at the stone front before you go in to the gold.","ll":[-0.2208,-78.5138]},{"n":"San Francisco","t":"Sit on the steps of the terrace. The museum entrance is beside the church.","ll":[-0.2202,-78.5153]},{"n":"La Ronda","t":"A narrow street of restored houses and workshops. It is quiet by day and wakes up on weekend evenings."}],"know":"Go by day and carry little. Pickpockets work in the old town. From La Ronda take a taxi that a restaurant calls for you, not one from the street.","s":[3,5]},
    {"n":"Avenida Patria in concrete","h":"1 hour","grade":1,"start":"Casa de la Cultura, beside El Ejido park","route":[{"n":"Casa de la Cultura","t":"The round, mirrored home of the national museum. Planned in the 1940s, finished only in the 1970s."},{"n":"CFN tower","t":"Ovidio Wappenstein's state bank, large and strict. Sources date it 1977 or 1980."},{"n":"Hotel Hilton Colón","t":"Also Wappenstein, built in stages in the 1960s and 1970s. The lobby is open, so go in for a coffee."},{"n":"COFIEC","t":"Wappenstein again, 1970s. Three works by one architect on one avenue."}],"know":"Do it in working hours, when the pavements are busy. Avoid El Ejido park after dark.","s":[0,1,2]}
  ],
  days: [
    {"d":"2027-01-18","n":"Arrive and breathe","steps":[{"at":"14:00","t":"Land after the change in Bogotá. Drink water and take a booked taxi, 45–60 minutes to the old town."},{"at":"16:00","t":"Check in and rest for an hour. You came from sea level, so feeling tired is normal."},{"at":"17:00","t":"Slow walk to the terrace of San Francisco for the last light. No stairs today.","i":1},{"at":"19:00","t":"Early, light dinner close to the hotel. No alcohol on the first night."}]},
    {"d":"2027-01-19","n":"Gold and cloisters","steps":[{"at":"10:00","t":"San Francisco museum and church, before the midday break.","i":1},{"at":"12:00","t":"Lunch at Mercado Central, by taxi if you feel the altitude."},{"at":"14:30","t":"La Compañía with the guide who comes with the ticket.","i":0},{"at":"16:00","t":"Hot chocolate on Plaza Grande, then rest."}]},
    {"d":"2027-01-20","n":"Towers and La Ronda","steps":[{"at":"09:30","t":"Basílica: climb the towers while the sky is still clear.","i":2},{"at":"11:30","t":"Walk down to the cathedral. The entrance is on Calle Venezuela."},{"at":"14:00","t":"Casa del Alabado. One guide says it opens only in the afternoon on Wednesdays, so call first."},{"at":"18:30","t":"Canelazo, a hot cinnamon drink, on La Ronda. Taxi back, even for a short distance."}]},
    {"d":"2027-01-21","n":"Concrete day by taxi","steps":[{"at":"09:00","t":"Templo La Dolorosa in the morning light. Agree an hourly price with one driver.","i":5},{"at":"10:00","t":"CIESPAL. Ask at the door if you may see the entrance hall.","i":4},{"at":"11:00","t":"Teatro Politécnico on its campus. Bring your ID.","i":6},{"at":"12:15","t":"Edificio Artigas and the Atrium, then lunch nearby.","i":7},{"at":"15:00","t":"Avenida Patria on foot: four big buildings in one hour."},{"at":"17:00","t":"La Carolina park, for IQON in low sun.","i":8}]},
    {"d":"2027-01-22","n":"High view, then Guayasamín","steps":[{"at":"09:00","t":"TelefériQo early, before the clouds. Warm jacket, slow steps, stay near the station.","i":9},{"at":"12:00","t":"Back down for lunch."},{"at":"13:45","t":"Guayasamín's house first, then the Capilla del Hombre. Last visitors go in mid-afternoon.","i":3},{"at":"17:00","t":"Pack a small bag. Tomorrow you leave early for the Otavalo market."}]}
  ],
  eat: [
    {"n":"Locro de papa","t":"Thick potato soup with cheese and avocado. It is the right food for the first cold evening."},
    {"n":"Canelazo","t":"A hot drink of cinnamon, sugar, fruit juice and cane spirit, sold on La Ronda at night. Ask for it without alcohol while you adapt."},
    {"n":"Corvina with ceviche","t":"Fried sea bass with a small lime and onion salad, a classic lunch at Mercado Central."},
    {"n":"Hornado","t":"Slow-roasted pork with potato cakes called llapingachos. A market dish, best before 14:00."}
  ],
  around: "Walk in the old town by day. The metro, opened in 2023, runs north to south and stops at San Francisco. For the modern buildings take one taxi for the morning. Use taxis called by your hotel. In a yellow taxi, check the registration sticker and cameras, and see that the meter starts at zero.",
  climate: {"lo":9,"hi":19,"rain":2,"t":"Mornings are often bright, and clouds and showers build after lunch. Do views and towers before noon, museums later. The sun at this height burns in minutes even when the air is cool. It is dark by about 18:30 all year."},
  safe: "The state of emergency of 15 December covers seven provinces near the coast for 60 days. Pichincha, with Quito, is not one of them, and we found no curfew. Rules change quickly, so check again. Real risks here are theft in the old town and bus stations, and short kidnappings from taxis stopped in the street. Do not walk the Rucu Pichincha trail alone.",
  tips: [
    "La Compañía can arrange night visits by phone. Ask your hotel to call a few days before.",
    "Barragán's Templo de la Patria is half buried in the hillside below Pichincha, with a ceramic mural by Eduard Kingman. Add it by taxi.",
    "Olga Fisch's shop is in her own house of 1952, by Otto Glass. Good crafts, and a curved wooden stair.",
    "At bus stations, never let a helper put your bag in the rack above. Keep it on your knees.",
    "At 2,850 metres each breath holds almost 30% less oxygen than at sea level. Headache that gets worse means rest, not a tower."
  ],
  src: [
    ["Century of styles: modern architecture in Quito, Design Hotels","https://www.designhotels.com/culture/architecture/century-of-styles-modern-architecture-in-quito/"],
    ["Four Days in Quito, PIN-UP Magazine","https://archive.pinupmagazine.org/articles/article-quito-ecuador-architecture-development-natalia-torija-nieto"],
    ["Modernism in Quito, Ecuador: 1955–1980, Docomomo US","https://docomomo-us.org/news/modernism-in-quito-ecuador-1955-1980"],
    ["Best Sights in Quito, Fodor's","https://www.fodors.com/world/south-america/ecuador/quito/things-to-do/sights"],
    ["La Capilla del Hombre, Wikipedia","https://en.wikipedia.org/wiki/La_Capilla_del_Hombre"],
    ["Ecuador: safety and security, UK Foreign Office","https://www.gov.uk/foreign-travel-advice/ecuador/safety-and-security"],
    ["State of emergency for 60 days in seven provinces, El Comercio","https://www.elcomercio.com/actualidad/seguridad/noboa-estado-excepcion-siete-provincias-ecuador/"]
  ]
},
"otavalo": {
  story: [
    "People here were weavers and traders before the Incas came. The Spanish then forced them to work in textile mills called obrajes, and the cloth was sold across the Andes. After the land reforms of the 20th century, many Otavalo families bought their own looms and began to sell for themselves, first in the town and then around the world. The market you see is their business, not a show for visitors.",
    "The land is volcanic. Imbabura stands on one side of the valley and Cotacachi on the other. At the foot of Cotacachi, a great eruption about 3,000 years ago emptied the ground, which fell in and left a hole three kilometres wide. Water filled it and made Cuicocha. Later, thick lava pushed up from below and formed the two wooded islands. Gas still rises through the water, so the volcano is asleep, not dead."
  ],
  sights: [
    {"n":"Cuicocha rim path","t":"The Gorky Campuzano path goes right round the crater, about 14 kilometres, always above 3,000 metres. You walk on the edge, with the dark lake on one side and farms and volcanoes on the other. It is well marked. The length and the height make it a real day out, not a stroll.","look":"Orchids and low, thick-leaved shrubs grow on the inner wall, where the lake keeps the air damp.","open":"Check before you go; register at the guard post","fee":"Usually free, small fee possible","time":"4–5 hours","q":"Laguna de Cuicocha, Cotacachi, Ecuador","ll":[0.303,-78.364],"s":[0],"wiki":["en:Cuicocha"]},
    {"n":"Plaza de los Ponchos market","t":"On Saturday the stalls leave the square and fill the streets around it. You find ponchos, blankets, hats, bags and a lot of factory cloth beside the handmade pieces. Start with one slow round without buying. Then go back to the two or three sellers who told you who made the work.","look":"Turn the cloth over: handwoven tapestry has small irregular joins and loose ends on the back.","open":"Every day, biggest on Saturday from early morning","fee":"Free","time":"2–3 hours","q":"Plaza de los Ponchos, Otavalo, Ecuador","ll":[0.2313,-78.2611],"s":[0]},
    {"n":"Boat between the islands","t":"A motor boat goes round the two islands in the crater, Teodoro Wolf and Yerovi. From the water you see the height of the walls, which the path hides. The boat stops where volcanic gas comes up. It is a good end to the walk, or a replacement if the rim is in cloud.","look":"Lines of small bubbles on calm water: this is gas from the volcano below.","open":"By day, when enough people wait. Check","fee":"Check","time":"20–30 minutes","q":"Muelle Laguna de Cuicocha, Cotacachi, Ecuador","s":[0]},
    {"n":"Weavers of Peguche","t":"Peguche is a village at the edge of Otavalo where families weave at home. In a workshop you can see the whole line of work: washing and spinning the wool, colouring it with plants and insects, and weaving on a wooden loom. Buying here pays the maker directly. A short path in the wood nearby goes to a waterfall.","look":"Ask to see the backstrap loom, tied round the weaver's own body, which is older than the Spanish floor loom.","open":"Workshops keep their own hours. Ask your hotel to call","fee":"Free, people hope you buy","time":"1.5 hours","q":"Peguche, Otavalo, Ecuador","s":[0]},
    {"n":"Cotacachi town","t":"The town on the way down from the lake lives from leather. The main street is a line of shops with bags, belts and jackets. It is calmer than Otavalo and has a clean, quiet main square, so it is the right place for a late lunch after the rim.","look":"On a clear evening, look for the volcano Cotacachi above the roofs.","open":"Shops daily, usually until early evening","fee":"Free","time":"1.5 hours","q":"Cotacachi, Imbabura, Ecuador","ll":[0.3009,-78.2644],"s":[0]}
  ],
  walks: [
    {"n":"Round the Cuicocha crater","km":14,"h":"4–5 hours","grade":2,"start":"Guard post at the lake","route":[{"n":"Guard post","t":"Write your names in the book. Ask about landslides and about closed parts of the path.","km":0},{"n":"The first climb","t":"The path goes up and down along the rim. Go slowly: the air is thin and the day is long."},{"n":"Above the islands","t":"The two islands lie below you, with the narrow channel between them."},{"n":"The far side","t":"Views open to the valley and to Imbabura. The volcano Cotacachi is close behind you."},{"n":"Back to the lake","t":"The loop ends near the boats and the cafés. A pre-booked taxi is safest for the way down.","km":14}],"know":"Start by 8:00, because rain usually comes after lunch. Carry two litres of water, food, a rain jacket and sun cream. There is nothing to buy on the way. Leave the ridge at once if you hear thunder. Go as a pair or with a guide.","s":[0,1]}
  ],
  days: [
    {"d":"2027-01-23","n":"Saturday market","steps":[{"at":"06:30","t":"Leave Quito with a booked driver. The road takes about two hours."},{"at":"08:45","t":"Leave the bags at the hotel and go straight to Plaza de los Ponchos.","i":1},{"at":"12:30","t":"Lunch in the food market: roast pork, corn and potatoes."},{"at":"15:00","t":"Taxi to Peguche. Visit one weaver and walk to the waterfall.","i":3},{"at":"18:30","t":"Early dinner. Buy water and food for the walk tomorrow."}]},
    {"d":"2027-01-24","n":"Round the crater","steps":[{"at":"07:15","t":"Taxi to the lake, about 30 minutes. Agree the return trip now."},{"at":"08:00","t":"Register at the guard post and start the rim path.","i":0},{"at":"13:00","t":"Finish, eat something warm, then take the boat if the lake is calm.","i":2},{"at":"15:00","t":"Stop in Cotacachi for leather shops and a late lunch.","i":4},{"at":"17:30","t":"Back at the hotel. Pack for Cotopaxi, with warm clothes on top."}]}
  ],
  eat: [
    {"n":"Carne colorada","t":"Pork or beef coloured red with achiote seed, with corn, potatoes and avocado. It is the dish of Cotacachi."},
    {"n":"Bizcochos with queso de hoja","t":"Dry, buttery biscuits with salty string cheese wrapped in a leaf. People stop for them in Cayambe, on the road from Quito."},
    {"n":"Chicha del yamor","t":"A drink made from several kinds of corn. Its real season is the September festival, but some places serve it all year."}
  ],
  around: "Otavalo is small and flat, so you walk. For Cuicocha take a taxi, about 30 minutes. The cheaper way is a bus to Cotacachi or Quiroga and then a taxi or pick-up. Few cars wait at the lake in the afternoon, so book the way back. We could not confirm fares.",
  climate: {"lo":8,"hi":20,"rain":2,"t":"Mild days, cold nights, and mornings that are usually drier than afternoons. On the rim it can feel close to freezing in wind and cloud. Take a hat for the sun and a real rain jacket. If Sunday starts in cloud, wait an hour before you decide."},
  safe: "Imbabura is not in the state of emergency of 15 December, and we found no curfew. On the rim the risks are lightning, fast cloud and height: you are above 3,000 metres for hours. Do not swim in Cuicocha. It is cold, very deep and gives off volcanic gas. Landing on the islands is forbidden. Watch your bag on market day.",
  tips: [
    "Bring small dollar notes. Nobody in the market likes to change a twenty.",
    "Bargain gently on machine-made cloth. For handmade work, ask how many days it took, then decide.",
    "If you want the market before the crowds, sleep in Otavalo on Friday the 22nd instead of in Quito.",
    "Ask before you photograph people. Many say no, and buying something first changes the conversation."
  ],
  src: [
    ["Lac Cuicocha, Guide du Routard","https://www.routard.com/fr/guide/ameriques/equateur/cordillere-des-andes/lac-cuicocha"],
    ["Ecuador: safety and security, UK Foreign Office","https://www.gov.uk/foreign-travel-advice/ecuador/safety-and-security"],
    ["State of emergency for 60 days in seven provinces, El Comercio","https://www.elcomercio.com/actualidad/seguridad/noboa-estado-excepcion-siete-provincias-ecuador/"]
  ]
},
"cotopaxi": {
  story: [
    "Cotopaxi is built from its own eruptions: layers of lava, ash and loose stone, one on top of the other, which give the cone its even shape. Ice covers the top. That mix is the danger. In 1877 an eruption melted part of the ice, and mudflows ran down the valleys and destroyed much of Latacunga. Such a flow is called a lahar, and it is still the main risk for the towns below.",
    "The plain around the cone is páramo, the cold, wet grassland of the high Andes. Its soil holds water like a sponge and feeds the rivers of the valleys. The national park dates from 1975. The latest active period, in 2022 and 2023, was mostly gas and fine ash. Climbing stopped for a time and opened again step by step. The volcano is quiet now, but scientists watch it every day."
  ],
  sights: [
    {"n":"The cone from the plain","t":"The summit is 5,897 metres high and about 2,000 metres above the plain where you stand. The view is the main reason to come, and it lasts only as long as the clouds allow. Mornings are best. If you sleep in the park, look out at first light, before breakfast.","look":"Dark lines run down through the ice: old ash and paths of melted snow.","open":"Park gates 8–15 daily, leave by 17","fee":"Free","time":"As long as the sky is clear","q":"Volcán Cotopaxi, Ecuador","ll":[-0.6806,-78.4378],"s":[0,1],"wiki":["en:Cotopaxi"]},
    {"n":"José Rivas refuge","t":"A mountain hut at about 4,860 metres, where climbers sleep before the summit. From the car park it is only one kilometre, but steep, on loose volcanic sand. Most people need 45–60 minutes. You can buy lunch and something hot, and sit with people who will climb through the night.","look":"Look back at the car park: the cars show how short the walk was and how slowly you did it.","open":"Reach the gate before 15:00","fee":"Free to walk up; lunch about $7","time":"2 hours with a rest","q":"Refugio José Rivas, Cotopaxi, Ecuador","ll":[-0.6638,-78.4375],"s":[0,1]},
    {"n":"Laguna Limpiopungo","t":"A shallow lake at 3,800 metres, between Cotopaxi and the broken old volcano Rumiñahui. A boardwalk follows the shore. It is flat, and a good test before you go higher: if you feel ill here, do not go up to the refuge. Water birds use the lake, and wild horses often graze nearby.","look":"On a still morning the whole cone stands upside down in the water.","open":"Park gates 8–15 daily, leave by 17","fee":"Free","time":"1 hour","q":"Laguna de Limpiopungo, Cotopaxi, Ecuador","ll":[-0.6147,-78.4745],"s":[0]},
    {"n":"Spring and viewpoint path","t":"A signposted path of six kilometres leads from Limpiopungo past a natural spring and a viewpoint to the north gate. It takes about 90 minutes and has no big climb. This is the place to feel the páramo: cushion plants, wet ground, wind and very few people.","look":"Clear water comes straight out of the ground here: snow and rain that passed through the volcanic rock.","open":"Park gates 8–15 daily, leave by 17","fee":"Free","time":"1.5 hours one way","q":"Control Norte, Parque Nacional Cotopaxi, Ecuador","s":[0]},
    {"n":"Visitor centre","t":"A small, free exhibition on the volcano, the animals and the plants of the park. Give it twenty minutes on the way in. Ask the staff about the road to the refuge and the wind today, before you decide how high to go.","look":"Ask a ranger which valleys the mudflows of 1877 followed. You will drive through one of them.","open":"Daily 8–15","fee":"Free","time":"20–30 minutes","q":"Centro de Visitantes, Parque Nacional Cotopaxi, Ecuador","s":[0]},
    {"n":"The north road by El Pedregal","t":"Most cars use the south gate, Control Caspi, near the main highway. The north gate, reached from Machachi through El Pedregal, is quieter and more beautiful. The road is rougher, so take it with a driver who knows it. Ask the park about the state of the road first.","look":"Watch the farm fields give way to páramo, the open high grassland, as you climb.","open":"Gate 8–15 daily","fee":"Free","time":"45 minutes from Machachi","q":"El Pedregal, Machachi, Ecuador","s":[0,2]}
  ],
  walks: [
    {"n":"Car park to the refuge","km":2,"h":"45–60 minutes up, less coming down","grade":3,"start":"Refuge car park, about 4,600 m","prof":[[0,4600],[1,4860],[2,4600]],"route":[{"n":"Car park","t":"Put on every layer before you leave the car. The wind is strong and cold.","km":0},{"n":"The sand slope","t":"Take the zigzag, not the straight line. Ten slow steps, then breathe.","km":0.5},{"n":"Refuge","t":"Sit down, drink something hot and check how you feel. Do not stay for hours.","km":1},{"n":"Down again","t":"The straight line in soft sand is quick and easy for the knees.","km":2}],"know":"The air here holds about 45% less oxygen than at sea level. Headache, sickness or a strange walk means turn round now. The ice starts at about 5,000 metres. Going onto it needs a certified guide, registration and equipment.","s":[0,1]},
    {"n":"Limpiopungo to the north gate","km":6,"h":"1.5 hours","grade":1,"start":"Limpiopungo car park, 3,800 m","route":[{"n":"Limpiopungo","t":"Start on the boardwalk by the lake.","km":0,"ll":[-0.6147,-78.4745]},{"n":"Natural spring","t":"Water comes up from under the lava. Do not drink it untreated."},{"n":"Viewpoint","t":"Cotopaxi, Rumiñahui and the open plain together."},{"n":"North gate","t":"Ask your driver to wait here. There is no regular transport back.","km":6}],"know":"Flat, but at 3,800 metres you walk slower than you think. No shelter from rain or lightning. Be out of the park by 17:00.","s":[0]}
  ],
  days: [
    {"d":"2027-01-25","n":"From the market to the volcano","steps":[{"at":"06:30","t":"Leave Otavalo with a driver. Through Quito it takes about four hours."},{"at":"10:45","t":"Gate and visitor centre. Show your ID and ask about the refuge road.","i":4},{"at":"11:30","t":"Limpiopungo: a flat hour, to see how you feel at 3,800 metres.","i":2},{"at":"13:15","t":"If you feel well and the sky is calm, drive up and walk to the refuge.","i":1},{"at":"16:00","t":"Drive down to your lodge. Drink a lot and eat lightly."},{"at":"18:00","t":"Last light on the cone. Set an alarm for 6:00, the best view of all.","i":0}]}
  ],
  eat: [
    {"n":"Chugchucaras","t":"The big plate of Latacunga: fried pork, crackling, corn, potatoes and plantain. Eat it after the volcano, not before."},
    {"n":"Allullas with queso de hoja","t":"Round, dry biscuits with fresh string cheese. Sellers offer them along the highway near Latacunga."},
    {"n":"Coca or herb tea","t":"Lodges and the refuge serve it hot. It warms you and makes you drink, but it does not replace going slowly."}
  ],
  around: "Come with a car and driver, best a 4x4. Moon says visitors with their own 4x4 may drive the marked tracks; ask at the gate about normal cars. The buses on the main highway leave you at the turn-off, far from everything. At the gates, pick-up trucks and guides offer tours. One travel guide gives $25 a person for two, about three hours.",
  climate: {"lo":1,"hi":11,"rain":2,"t":"Cold, windy and quick to change. January can bring clear early mornings and then cloud, hail or snow on the upper road by midday. At the refuge it is close to freezing even in sun. Bring gloves, hat, windproof jacket and sunglasses."},
  safe: "In August 2026 the Geophysical Institute called the volcano calm, with low activity. Check igepn.edu.ec and the park that morning, because access can close at short notice. The height is the bigger risk: at the refuge you breathe about 45% less oxygen than at sea level. If you are ill, go down at once. Cotopaxi province is not in the state of emergency of 15 December, and we found no curfew.",
  tips: [
    "Park entry is free. Ignore older guides that still give $10. You pay only for guides, transport and food.",
    "Do the lake first and the refuge second. Your body gets one more hour to adapt.",
    "If you arrive after 13:00, skip the refuge and enjoy the plain. The gate closes at 15:00 and the upper road is slow.",
    "The south gate sometimes closes for local races and holidays. Then use the north gate.",
    "If you hire a bike for the way down, test both brakes before you leave the car park."
  ],
  src: [
    ["Visiting Ecuador's Cotopaxi National Park, Moon Travel Guides","https://www.moontravelguides.com/travel/trip-ideas/visiting-ecuadors-cotopaxi-national-park/"],
    ["Cotopaxi permits and logistics, Global Summit Guide (4 October 2026)","https://globalsummitguide.com/mountains-cotopaxi-andes-ecuador-permits-logistics/"],
    ["Cotopaxi park closes one gate for a holiday, Vistazo (7 August 2026)","https://www.vistazo.com/actualidad/2026-08-07-parque-nacional-cotopaxi-cerrara-temporalmente-accesos-estas-son-fechas-horarios-feriado-turismo-ecuador-GE11151575"],
    ["Ecuador: safety and security, UK Foreign Office","https://www.gov.uk/foreign-travel-advice/ecuador/safety-and-security"],
    ["State of emergency for 60 days in seven provinces, El Comercio","https://www.elcomercio.com/actualidad/seguridad/noboa-estado-excepcion-siete-provincias-ecuador/"]
  ]
},
"quilotoa": {
  story: [
    "Quilotoa is what is left of a volcano that emptied itself about 800 years ago. The top fell in and rain slowly filled the hole. Minerals in the water give the green and blue colours, and gas still rises near the shore. The same eruption covered the land around with thick, pale ash. Rivers cut through it easily, and that is why the Toachi canyon on your walk is so deep and its walls so straight.",
    "The villages are Kichwa farming communities. Families grow potatoes, beans, barley and lupin on slopes so steep that they look impossible. For a long time the lake was far from everything. Then small inns opened in Chugchilán and Isinliví, and walkers began to connect the villages on the old paths that people used to reach fields and markets. The route you walk is still their road, so you meet children, sheep and dogs."
  ],
  sights: [
    {"n":"Crater from the village edge","t":"You come over the last rise and the ground simply ends. The lake lies far below, about three kilometres from side to side, with walls almost all the way round. On this route you see it only at the end of day three, at 3,914 metres, and that is the reason to walk in this direction.","look":"Wait ten minutes: when a cloud passes, the water changes from grey to green and back.","open":"Always open","fee":"A few dollars at the lake. Check","time":"1 hour","q":"Mirador Laguna del Quilotoa, Ecuador","ll":[-0.8648,-78.9152],"s":[0,1]},
    {"n":"Down to the water","t":"A wide, sandy path goes from the village to the shore. Down is quick, up is slow and steep, and both are above 3,400 metres. Kayaks are for hire at the bottom. Go down only if you still have strength for the climb and at least two hours of daylight.","look":"Near the shore, small bubbles rise through the clear water: gas from the volcano.","open":"Daylight only","fee":"Path free; kayak price: check","time":"2–2.5 hours","q":"Laguna del Quilotoa, Ecuador","ll":[-0.859,-78.904],"s":[0,1]},
    {"n":"Toachi canyon","t":"You go down to the Toachi river and climb out on the other side, on day two and again in a smaller form on day three. The walls are pale volcanic ash, cut straight by the water. The way out of the canyon before Chugchilán is the hardest hour of the second day.","look":"Layers in the canyon wall: each band is ash from a different moment of the eruptions.","open":"Daylight only","fee":"Free","time":"Part of the walk","q":"Cañón del Toachi, Chugchilán, Ecuador","s":[0,1]},
    {"n":"Isinliví","t":"A small village on a green shelf at about 2,900 metres, the end of the first day. There is a church, a square, a few shops and good walkers' inns. Arrive by mid-afternoon and you still have time to sit outside, stretch and look at the mountains.","look":"The village is known for wood carving. Ask at your inn if a workshop is open.","open":"Always open","fee":"Free","time":"An evening","q":"Isinliví, Cotopaxi, Ecuador","s":[0,1]},
    {"n":"Chugchilán","t":"One main street on the side of the canyon, at about 3,200 metres. This is your second night and the last village before the crater. Everybody at dinner is walking the same route, so you hear what the path is like today. Sleep early: the third day is the hard one.","look":"From the edge of the village you can follow with your eyes the slope that you will climb tomorrow.","open":"Always open","fee":"Free","time":"An evening","q":"Chugchilán, Cotopaxi, Ecuador","s":[0,1]}
  ],
  walks: [
    {"n":"Day 1: Sigchos to Isinliví","km":12,"h":"about 4 hours","grade":2,"start":"Sigchos, about 2,850 m","prof":[[0,2850],[6,2550],[12,2900]],"route":[{"n":"Sigchos, 2,850 m","t":"Buy fruit and water. The first signs are at the edge of the town.","km":0},{"n":"Cornfields","t":"An easy path goes down between farms. Follow the red and yellow signs."},{"n":"Concrete bridge, about 2,550 m","t":"The lowest part of the day. Rest here, because the climb comes next."},{"n":"Isinliví, 2,900 m","t":"A steady climb to the village. Aim to arrive before 16:00.","km":12}],"know":"A good first day: the climb is only about 300 metres. Still, the air has nearly 30% less oxygen than at sea level. Heights are rounded, and the place of the low point on the drawing is approximate.","s":[0,1]},
    {"n":"Day 2: Isinliví to Chugchilán","km":13,"h":"5–6 hours","grade":2,"start":"Isinliví, about 2,900 m","prof":[[0,2900],[6,2700],[13,3200]],"route":[{"n":"Isinliví, 2,900 m","t":"Leave by 8:00. Clouds often come in after lunch.","km":0},{"n":"Toachi river, about 2,700 m","t":"Down through farms to the water, then along the valley."},{"n":"Log bridge","t":"Cross here after an open field. If the water is high, go back and ask. Do not wade."},{"n":"Top of the canyon","t":"A steep climb, then a viewpoint where a local painter often sells his work."},{"n":"Chugchilán, 3,200 m","t":"The last part follows the road into the village.","km":13}],"know":"Guides give 11 or 13 km. The hard part is the climb out of the canyon, late in the day, when you are tired. Heights are rounded, and the river's place on the drawing is approximate.","s":[0,1]},
    {"n":"Day 3: Chugchilán to Quilotoa","km":12,"h":"5–6 hours","grade":3,"start":"Chugchilán, about 3,200 m","prof":[[0,3200],[4,3050],[9,3900],[12,3914]],"route":[{"n":"Chugchilán, 3,200 m","t":"Start by 7:30 with two litres of water. The first part is flat.","km":0},{"n":"Sign at the shale wall","t":"Go right, as the sign says. The other way leads to a sheer shale wall."},{"n":"La Moya","t":"The last small village. Stay on the canyon edge, then cross a small river."},{"n":"Crater rim, about 3,900 m","t":"The big climb ends here and the lake appears all at once.","km":9},{"n":"Quilotoa village, 3,914 m","t":"Three kilometres along the rim. The path is narrow in places: slow down in wind or fog.","km":12}],"know":"About 975 m up and 200 m down. At the top the air holds about 40% less oxygen than at sea level, so stop often. In fog or thunder take a truck from Chugchilán instead. Heights between the villages are approximate.","s":[0,1]}
  ],
  days: [
    {"d":"2027-01-26","n":"Sigchos to Isinliví","steps":[{"at":"07:30","t":"Leave Cotopaxi by car for Latacunga. Leave your big bag at a hotel there."},{"at":"09:00","t":"Bus from Latacunga to Sigchos, 1.5–2 hours. Ask for the next departure the day before."},{"at":"11:15","t":"Early lunch in Sigchos, then start walking."},{"at":"15:45","t":"Arrive in Isinliví. Ask your inn about landslides and the river.","i":3}]},
    {"d":"2027-01-27","n":"Through the canyon","steps":[{"at":"08:00","t":"Leave with a packed lunch and a map saved on the phone."},{"at":"10:30","t":"Toachi river and the log bridge. Rest in the shade.","i":2},{"at":"12:30","t":"Steep climb out of the canyon, slowly, before the rain."},{"at":"14:30","t":"Arrive in Chugchilán. Hot shower, dry socks, early dinner.","i":4}]},
    {"d":"2027-01-28","n":"Up to the lake","steps":[{"at":"07:30","t":"Leave Chugchilán. This is the hardest day: 975 metres up."},{"at":"11:30","t":"The crater rim. Put on a jacket before you stop."},{"at":"13:00","t":"Quilotoa village. Lunch, tea and the view.","i":0},{"at":"14:30","t":"Down to the water only if you feel strong and the sky is clear.","i":1},{"at":"17:30","t":"Book a truck or taxi for tomorrow: Cuenca day starts early."}]}
  ],
  eat: [
    {"n":"Sopa de quinua","t":"Quinoa soup with potato and cheese. Most inns begin dinner with it."},
    {"n":"Habas and choclo with cheese","t":"Broad beans and large white corn, boiled and eaten with fresh cheese. The farmers' lunch on the path."},
    {"n":"Canelazo","t":"Hot cinnamon and sugar cane drink, sold at the crater edge against the wind. Take it without alcohol at this height."}
  ],
  around: "Buses go from Latacunga to Sigchos, 4–6 a day, 1.5–2 hours. From Isinliví and Chugchilán there are few buses, so a pick-up truck is the way out: ask your inn. From Quilotoa take a shared truck to Zumbahua, then a bus to Latacunga. From there to Quito the bus takes 90 minutes and costs $2–4.",
  climate: {"lo":4,"hi":14,"rain":3,"t":"Expect sun and cold wind in the morning and rain in the afternoon, more likely than usual in this season. Mud makes the canyon slopes slippery and slow. Start early each day, keep one full set of dry clothes, and take poles. Nights at the crater are close to freezing."},
  safe: "The air is very thin. At the crater, 3,914 metres, each breath holds about 40% less oxygen than at sea level. Bad headache, vomiting or confusion means go down, by truck, the same day. Do not swim in the lake: it is cold, deep and volcanic. After heavy rain, paths can slide and the river can rise. Cotopaxi province is not in the state of emergency of 15 December, and we found no curfew.",
  tips: [
    "Bring all the cash you need in small notes. There is no cash machine on the route.",
    "Save the route on your phone before Latacunga. Your inn can also give you a paper map.",
    "Dogs come out at farms. Bend down as if to pick up a stone, and most of them stop.",
    "Keep the 29th simple: truck to Zumbahua, bus, airport. Do the lake on the 28th or not at all.",
    "Ask for the Shalalá lookout, a wooden platform over the crater on another part of the rim. A good short trip by truck."
  ],
  src: [
    ["Quilotoa Loop guide, Much Better Adventures (January 2026)","https://www.muchbetteradventures.com/magazine/quilotoa-loop-guide/"],
    ["Hiking the Quilotoa Loop, Goats on the Road","https://goatsontheroad.com/quilotoa-loop"],
    ["Ecuador: safety and security, UK Foreign Office","https://www.gov.uk/foreign-travel-advice/ecuador/safety-and-security"],
    ["State of emergency for 60 days in seven provinces, El Comercio","https://www.elcomercio.com/actualidad/seguridad/noboa-estado-excepcion-siete-provincias-ecuador/"]
  ]
},
"cuenca": {
  story: [
    "Three towns lie on top of each other here. The Cañari lived by these rivers first. The Inca took the valley and built Tomebamba, a royal city, above the water at Pumapungo. The Spanish founded Cuenca in 1557, with a straight street grid around one square, and reused cut Inca stone in their walls. Thick earth walls, tiled roofs and inner courtyards come from that time.",
    "In the 19th century, trade in bark for medicine and in straw hats made some families rich. They looked to France and put moulded fronts, iron balconies and painted tin ceilings on old courtyard houses. This is called the republican style. In the 1950s the Uruguayan architect Gilberto Gatto Sobral brought concrete, glass and open ground floors to the main square. The town hall lost for his building is still missed."
  ],
  sights: [
    {"n":"New Cathedral (Catedral de la Inmaculada)","t":"The large brick church on the main square, begun in the 1880s to a plan by Juan Bautista Stiehle, a monk who was also a builder. It mixes round Romanesque arches with Gothic windows. The three blue domes are the sign of the city. Go inside too: the size surprises after the narrow streets.","look":"The two front towers stop short: they were never built to their planned height.","open":"Check before you go","fee":"Check","time":"1 hour","q":"Catedral de la Inmaculada Concepción, Cuenca, Ecuador","ll":[-2.8975,-79.005],"s":[0],"wiki":["en:New Cathedral of Cuenca"]},
    {"n":"El Barranco and the Tomebamba river","t":"The old town ends at a steep bank above the river. Houses stand on its edge: one or two floors on Calle Larga, several more on the river side. Stairs lead down to a grass path by the water. It shows better than any museum how the city fits its land.","look":"From the far bank, count the floors below street level that you cannot see from Calle Larga.","open":"Always","fee":"Free","time":"1–2 hours","q":"El Barranco, Cuenca, Ecuador","s":[1]},
    {"n":"Museo Pumapungo and Inca ruins","t":"Rooms about the peoples of Ecuador, then a 4,000 square metre park with real Inca remains, water canals, native plants and rescued birds. See the house first, then walk down through the terraces to the river side. The ruins are mostly low walls, so read the plan before you go out.","look":"Follow the canal line: it shows how much of the Inca design was about water.","open":"Tue–Fri 8–17, Sat–Sun and holidays 10–16","fee":"Free","time":"2–3 hours","q":"Museo Pumapungo, Cuenca, Ecuador","ll":[-2.9067,-78.9969],"wiki":["en:Pumapungo Museum"],"m":"pumapungo","s":[1]},
    {"n":"Palacio Municipal (town hall)","t":"Gilberto Gatto Sobral's town hall of 1954, right by the old square. Five linked blocks of about 3,080 square metres: a tall tower, a long low block and a raised council hall with glass sides. A clear modern plan placed among colonial and French-style neighbours.","look":"Find the thin joints where one block stops and the next begins: the building is five separate structures.","open":"Outside at any time","fee":"Free","time":"20 minutes","q":"Municipio de Cuenca, Sucre y Benigno Malo, Cuenca, Ecuador","ll":[-2.8981,-79.0049],"s":[0]},
    {"n":"Museo del Sombrero de Paja Toquilla (hat museum)","t":"A working hat shop with a small museum. A guide explains each step, from the raw straw to the finished hat, and people weave and shape hats while you watch. Toquilla is the plant fibre used for the so-called Panama hat, which has always come from Ecuador.","look":"Hold a hat to the light and look at the rings in the crown: more and tighter rings mean more work.","open":"Mon–Fri 9–18:30, Sat 9–17, Sun 9–15","fee":"USD 1, students USD 0.50","time":"45 minutes","q":"Museo del Sombrero de Paja Toquilla, Calle Larga 10-41, Cuenca, Ecuador","ll":[-2.9009,-79.0065],"s":[1,2]},
    {"n":"Old Cathedral (Catedral Vieja, El Sagrario)","t":"The low white church across the square dates from 1557, the year the Spanish city was founded. It was the main church until the new one took over, and it now works as a museum and concert room. Face it from the steps of the New Cathedral to compare two centuries of ambition.","look":"At the base of the outer walls there are cut stones taken from the Inca city.","open":"Check before you go","fee":"Check","time":"45 minutes","q":"Catedral Vieja, Iglesia del Sagrario, Cuenca, Ecuador","ll":[-2.8977,-79.0037],"s":[0,3],"wiki":["en:Old Cathedral of Cuenca"]},
    {"n":"Casa de la Cultura","t":"Gatto Sobral's second building in the centre, from 1955, one year after the town hall. It fills parts of two blocks, cut in two by Presidente Córdova street. Seen after the town hall, it shows the same architect solving a harder site.","look":"The bridge over the street that joins the two halves.","open":"Outside at any time","fee":"Free","time":"15 minutes","q":"Casa de la Cultura Núcleo del Azuay, Cuenca, Ecuador","ll":[-2.8985,-79.004],"s":[0]},
    {"n":"Museo Remigio Crespo Toral","t":"A republican house on the river edge, now the city museum. It holds the city archive, colonial objects, paintings and Cañari and Inca finds. The house is as good a reason to come as the collection: you see how a rich family lived above the river.","look":"The founding act of Cuenca is on the third floor.","open":"Mon–Fri 9–16:45, Sat–Sun and holidays 9–17","fee":"Check","time":"1 hour","q":"Museo Remigio Crespo Toral, Calle Larga 7-27, Cuenca, Ecuador","ll":[-2.9014,-79.0036],"s":[1]},
    {"n":"CIDAP craft centre","t":"The inter-American centre for crafts, close to the river stairs. Small changing shows of textiles, pottery, festival masks and other handmade work from Latin America. A good place to learn what is well made before you buy anything in the market.","look":"Compare the masks with the festival costumes at Pumapungo.","open":"Mon–Fri 8–17, Sat 8–16:30, closed Sun","fee":"Check","time":"30 minutes","q":"CIDAP, Hermano Miguel, Cuenca, Ecuador","s":[1]},
    {"n":"Homero Ortega hat workshop","t":"A family hat maker with its own museum, near the bus terminal. The hat museum in the centre is small and calm; here you see hats made in larger numbers. Go to one of the two, not both, unless hats are your subject.","look":"The rows of wooden and metal moulds, one for each head size and shape.","open":"Check before you go","fee":"Check","time":"1 hour","q":"Homero Ortega, Cuenca, Ecuador","s":[4]}
  ],
  walks: [
    {"n":"Five centuries around one square","h":"2 hours with stops","grade":1,"start":"Parque Calderón, the main square","route":[{"n":"Old Cathedral","t":"Start at the low white church of 1557. Look at the reused Inca stones near the ground.","ll":[-2.8977,-79.0037]},{"n":"New Cathedral","t":"Cross the square. Step back under the trees to see all three domes.","ll":[-2.8975,-79.005]},{"n":"Flower market","t":"Behind the cathedral, on a very small square in front of the Carmen convent. Best before noon.","ll":[-2.8981,-79.006]},{"n":"Town hall, 1954","t":"Gatto Sobral's five blocks. Stand across the street to see the tower and the long low block together.","ll":[-2.8981,-79.0049]},{"n":"Casa de la Cultura, 1955","t":"Find the bridge that joins the two halves above the street.","ll":[-2.8985,-79.004]},{"n":"Museo Remigio Crespo Toral","t":"A republican house. From its river side you see why the city stops here.","ll":[-2.9014,-79.0036]}],"know":"Easy and paved. On Sunday the streets are quiet but many doors are closed. Saturday morning works best.","s":[0,1]},
    {"n":"The river edge","h":"1–2 hours","grade":1,"start":"Top of the Escalinata stairs, Calle Larga and Hermano Miguel","route":[{"n":"Escalinata","t":"Wide stairs from the old town down to the water. The craft centre CIDAP is near the bottom."},{"n":"South bank path","t":"Cross and walk with the current. Look back at the hanging houses."},{"n":"Puente Roto (broken bridge)","t":"Stone arches of a bridge that a flood cut in 1950. You can walk out on what is left."},{"n":"Pumapungo","t":"The green terraces of the Inca city rise on the north bank. Go round to the street entrance to visit.","ll":[-2.9067,-78.9969]}],"know":"Go by day. After heavy rain the river rises fast and the grass path can be under water: use the street above instead.","s":[1,5]}
  ],
  days: [
    {"d":"2027-01-29","n":"Arrive and slow down","steps":[{"at":"15:00","t":"Land from Quito. Take a registered taxi to the centre and drop the bags."},{"at":"16:30","t":"Main square: the blue domes in late light.","i":0},{"at":"17:30","t":"Walk Calle Larga along the edge of the old town.","i":1},{"at":"19:00","t":"Early dinner. Book the Cajas guide for Monday and buy Ingapirca tickets online for Sunday."}]},
    {"d":"2027-01-30","n":"Architecture on foot","steps":[{"at":"09:00","t":"Old Cathedral and its Inca stones.","i":5},{"at":"10:00","t":"New Cathedral, then the flower market behind it.","i":0},{"at":"11:30","t":"Town hall by Gatto Sobral, 1954.","i":3},{"at":"12:00","t":"Casa de la Cultura, 1955, and its bridge.","i":6},{"at":"14:30","t":"The republican house of Museo Remigio Crespo Toral.","i":7}]},
    {"d":"2027-02-02","n":"The Inca city and the river","steps":[{"at":"09:00","t":"Pumapungo: first the rooms, then the ruins and the bird garden.","i":2},{"at":"12:30","t":"Lunch near Calle Larga."},{"at":"14:30","t":"River walk from the broken bridge to the Escalinata stairs.","i":1},{"at":"16:00","t":"Craft centre by the stairs, open until 17:00.","i":8}]},
    {"d":"2027-02-03","n":"Hats, and a spare day","steps":[{"at":"09:30","t":"Hat museum: watch the work and try one on.","i":4},{"at":"11:30","t":"Second workshop near the bus terminal, if you want more. Call first.","i":9},{"at":"13:00","t":"Market lunch in the centre."},{"at":"15:00","t":"Pack, and check tomorrow's flight to Colombia."}]}
  ],
  eat: [
    {"n":"Mote pillo","t":"Large boiled corn kernels fried with egg, onion and milk. A Cuenca breakfast, often with fresh cheese and black coffee."},
    {"n":"Hornado with llapingachos","t":"Slow-roast pork with fried potato cakes. Look for it upstairs in the markets around noon."},
    {"n":"Locro de papas","t":"Thick potato and cheese soup with avocado. Good on a cold evening after Cajas."},
    {"n":"Canelazo","t":"Hot drink of cinnamon, sugar and cane spirit, sold on cool evenings. You can ask for it without alcohol."}
  ],
  around: "The old centre is small and almost flat: walk it. Use a taxi for the airport, the bus terminal and evenings, booked by your hotel or by radio. Buses to Cajas leave from the Terminal Terrestre, a short taxi ride north-east of the centre. For Ingapirca, a car with driver for the day saves time.",
  climate: {"lo":10,"hi":21,"rain":2,"t":"Mornings are often clear and afternoons cloudy with rain. Walk and visit churches early, keep museums for after lunch. Nights are cool, so bring a jacket. El Niño is expected to peak in January 2027 and heavy rain is possible, so keep the day trips flexible."},
  safe: "The UK advice of 16 December 2026 warns against travel to provinces such as Guayas, Manabí and Esmeraldas; it does not name Azuay there. Its warnings for the whole country still apply: do not take a taxi from the street, because short kidnappings for bank cash are common, and avoid buses after dark. Come by plane: on 18 December the main road from the north was closed between Alausí, Chunchi and Cañar.",
  tips: [
    "Put Cajas on a Monday: Pumapungo is closed that day, so you lose less in town.",
    "Ingapirca opens only Wednesday to Sunday. Go on Sunday 31 January and keep Wednesday 3 February as the second chance.",
    "Calle Larga has the best museums and the river view. Walk it from west to east.",
    "Ask at the cathedral door if the terrace beside the domes is open. We could not confirm hours or price.",
    "Do not fold a fine hat into your bag for weeks. Ask the shop for a travel box."
  ],
  src: [
    ["Universidad del Azuay: thesis on the Palacio Municipal de Cuenca (1954)","https://dspace.uazuay.edu.ec/bitstream/datos/14463/1/19941.pdf"],
    ["El Mercurio: six museums to visit in Cuenca (June 2026)","https://elmercurio.com.ec/?p=1260338"],
    ["Trip.com: Museo del Sombrero de Paja Toquilla, address","https://www.trip.com/travel-guide/attraction/cuenca/museo-del-sombrero-de-paja-toquilla-38722309/"],
    ["El Mercurio: nativity scene in the Old Cathedral (December 2026)","https://elmercurio.com.ec/cuenca/2026/12/10/borrador-automatico-pesebre-catedral-antigua-cuenca-navidad-2026/"],
    ["Atlas Obscura: Homero Ortega workshop and museum","https://atlasobscura.com/places/homero-ortega-workshop-and-museum"],
    ["UK travel advice: Ecuador, safety and security (updated 16 December 2026)","https://www.gov.uk/foreign-travel-advice/ecuador/safety-and-security"],
    ["Teleamazonas: roads closed in Ecuador, 18 December 2026","https://www.teleamazonas.com/actualidad/noticias/ecuador/vias-cerradas-emergencias-ecuador-vial-136373/"],
    ["Primicias: El Niño should peak in January 2027, UN warns","https://www.primicias.ec/internacional/fenomeno-elnino-intensidad-maxima-enero2027-onu-lluvias-ecuador-140025/"]
  ]
},
"cajas": {
  story: [
    "Ice made this place. During the last ice age, glaciers covered the high ground west of Cuenca. They scraped the rock into bowls and steps, and when they melted, water stayed in every hollow. The result is hundreds of lakes at different heights, linked by short streams. The park runs from about 3,200 to 4,500 metres, and its high line divides water going to the Pacific from water going to the Amazon.",
    "The grassland around the lakes is called páramo: high, wet moor that holds rain like a sponge and lets it out slowly. Much of Cuenca's tap water starts here, which is why the city's own water company, ETAPA, looks after the park. In sheltered spots stand small woods of polylepis, a tree with red bark that peels like paper. In 2024 forest fires burned part of the park, and one valley is still closed to recover."
  ],
  sights: [
    {"n":"Laguna Toreadora","t":"The large lake beside the visitor centre and the start of most trails. A path goes round it in about 1.5 to 2 hours, with little climbing. If you have a headache, or the cloud is low, do this one and stop. It still shows you lakes, moor and red-barked trees.","look":"The small hummingbirds that feed at the orange chuquiragua flowers, even in cold wind.","open":"Entry 8–16:30","fee":"One guide says free, an older one USD 10; check","time":"2 hours","q":"Laguna Toreadora, Parque Nacional Cajas, Cuenca, Ecuador","ll":[-2.7815,-79.2245],"s":[0,1,2]},
    {"n":"Polylepis wood on Route 1","t":"A low, twisted wood at about 3,920 metres, near the start of Route 1. The trees are among the few in the world that grow this high. Inside it is quiet, dark and wet, with roots across the path. Go slowly, because the roots are slippery.","look":"Touch the bark: it comes off in thin sheets that protect the tree from frost.","open":"Entry 8–16:30","fee":"Same as Toreadora; check","time":"30 minutes","q":"Bosque de Polylepis, Laguna Toreadora, Parque Nacional Cajas, Ecuador","s":[1],"ll":[-2.7731,-79.2204]},
    {"n":"Tres Cruces","t":"The high point where the main road crosses the line between two oceans. Water on one side ends in the Pacific, on the other in the Atlantic by way of the Amazon. A short climb from the road gives a wide view over the lakes, good when time or legs are short.","look":"The crosses recall travellers who died of cold on the old mule path to the coast.","open":"Entry 8–16:30; register first","fee":"Same as Toreadora; check","time":"45 minutes","q":"Mirador Tres Cruces, Parque Nacional Cajas, Ecuador","s":[0]},
    {"n":"Cerro San Luis","t":"The rocky top above Toreadora, 4,264 metres, on the green trail. It is steep and takes about 3 hours. The reward is the whole pattern of lakes seen from above. Only for a dry, clear day, with a guide, after some days at height.","look":"From the top, notice how the lakes sit in steps, each spilling into the next.","open":"Entry 8–16:30","fee":"Same as Toreadora; check","time":"3 hours","q":"Cerro San Luis, Parque Nacional Cajas, Ecuador","s":[0,2]},
    {"n":"García Moreno trail","t":"A marked trail of moderate effort, named after a president who wanted a road from Cuenca to the coast here. It follows part of the old way through the moor. With the nearby nature and history trail, it takes 2 to 3.5 hours. Quieter than Route 1.","look":"Watch for flat, laid stones: these are parts of the old travellers' path.","open":"Entry 8–16:30","fee":"Same as Toreadora; check","time":"2–3.5 hours","q":"Sendero García Moreno, Parque Nacional Cajas, Ecuador","s":[0]}
  ],
  walks: [
    {"n":"Route 1, pink and white signs","km":4.8,"h":"About 3 hours","grade":2,"start":"Toreadora visitor centre, 3,947 m","route":[{"n":"Visitor centre","t":"Register, ask about fog, take the map. Height 3,947 m.","km":0,"ll":[-2.7815,-79.2245]},{"n":"Polylepis wood","t":"Low red-barked trees at 3,923 m. Wet roots, so take short steps.","km":1.2},{"n":"Small cave","t":"A rock shelter at 3,924 m, a good place to put on a rain jacket.","km":1.5},{"n":"Bridge","t":"From here, at 3,864 m, the path goes down past several lakes.","km":2.7},{"n":"Park limit sign","t":"Height 3,754 m. The road is now close.","km":3.9},{"n":"Main road","t":"The trail ends at 3,723 m, not at the car park. Wait here for the bus or your driver.","km":4.8}],"know":"It is not a loop. Agree the pick-up place first. The path drops about 220 m in all, but the height makes it tiring. Rubber boots are a good idea.","s":[1],"prof":[[0,3947],[1.2,3922],[1.5,3924],[2.7,3864],[3.9,3754],[4.8,3723]]},
    {"n":"Cerro San Luis, green trail","h":"About 3 hours","grade":3,"start":"Toreadora visitor centre, 3,947 m","route":[{"n":"Visitor centre","t":"Start by 9:00. Turn back if cloud covers the top.","ll":[-2.7815,-79.2245]},{"n":"Steep slope","t":"Grass, then rock. You will need your hands in places."},{"n":"Summit","t":"4,264 m, about 320 m above the start. Lakes in every direction."}],"know":"Not in fog, wind, thunder or rain. Lightning has killed walkers on Ecuador's mountains. Go with a guide.","s":[2,1,3]},
    {"n":"Avilahuayco, orange trail","h":"Ask at the visitor centre","grade":3,"start":"Toreadora visitor centre, 3,947 m","route":[{"n":"Visitor centre","t":"Tell the rangers which way you are going.","ll":[-2.7815,-79.2245]},{"n":"Small lake","t":"The path passes a small lake at the foot of the hill."},{"n":"Summit","t":"4,209 m, a little lower than San Luis and less visited."}],"know":"The last part is steep. The same rules as for San Luis: guide, dry weather, early start.","s":[2]}
  ],
  days: [
    {"d":"2027-02-01","n":"Lakes at almost 4,000 metres","steps":[{"at":"07:00","t":"Leave Cuenca with your guide. Look at the sky and the road list first."},{"at":"08:15","t":"Register at Toreadora. Drink tea and walk slowly for 15 minutes.","i":0},{"at":"08:45","t":"Route 1: into the polylepis wood.","i":1},{"at":"11:45","t":"End at the main road. The driver picks you up."},{"at":"12:15","t":"Drive up to Tres Cruces for the view, if it is clear.","i":2},{"at":"13:15","t":"Trout lunch on the road down. Back in Cuenca by 15:30."}]}
  ],
  eat: [
    {"n":"Trout (trucha)","t":"Fried or grilled whole, with potatoes and salad. Roadside places between the park and Cuenca serve it."},
    {"n":"Agua de frescos","t":"Hot or warm infusion of mountain herbs and flowers. Good after a wet walk."}
  ],
  around: "Alianza buses from Cuenca's Terminal Terrestre to Toreadora take about 70 minutes and cost about USD 3. Tell the driver where to stop. For the return you wave down a bus on the main road, with no shelter. A guide with a car is easier, and useful because Route 1 ends away from the start.",
  climate: {"lo":0,"hi":10,"rain":3,"t":"Expect cloud, rain and sudden fog, with the best chance of clear sky before noon. It can feel like freezing in the wind. Wear layers, a real rain jacket, hat and gloves. Monday 1 February is the plan, but swap with Tuesday 2 February if that looks drier."},
  safe: "Fog is the danger: people have got lost here. The park's rule, as reported in April 2026, is a guide for anyone who does not know the trails, so take one. Always register, stay on marked paths, and turn back if you have a bad headache or feel sick. The Llaviucu valley is closed after the 2024 fires. Landslides can close the Cuenca–Molleturo road.",
  tips: [
    "Do not make this your first day at height. After Quito and Quilotoa you will be ready.",
    "Do not enter after 16:30 or start a trail after noon. Fog often comes with the afternoon.",
    "Download a map, but still register. The rangers do not accept an app in its place.",
    "No fires, no pets, no short cuts. The moss takes years to grow back.",
    "Car parking at Toreadora is small. Arrive near 8:00."
  ],
  src: [
    ["El Mercurio: Cajas National Park, routes and advice (April 2026)","https://elmercurio.com.ec/cuenca/2026/04/04/parque-nacional-cajas-rutas-recorridos-y-recomendaciones-para-turistas/"],
    ["Packing Up the Pieces: Cajas Route 1 map and heights","https://www.packing-up-the-pieces.com/maps-routes/hiking-cajas-national-park-map/"],
    ["SummitPost: Parque Nacional Cajas","https://summitpost.org/parque-nacional-cajas/607753"],
    ["UK travel advice: Ecuador, safety and security (updated 16 December 2026)","https://www.gov.uk/foreign-travel-advice/ecuador/safety-and-security"],
    ["Teleamazonas: roads closed in Ecuador, 18 December 2026","https://www.teleamazonas.com/actualidad/noticias/ecuador/vias-cerradas-emergencias-ecuador-vial-136373/"]
  ]
},
"ingapirca": {
  story: [
    "The Cañari used this hill before the Inca did. They counted time by the moon and buried important people here, at the place now called Pilaloma. In the 15th century the Inca came north from Peru and took the region. They did not clear everything away. They built beside the older place and made it part of their own sacred site, on the royal road between Cusco and Quito.",
    "The main building is an oval platform made with the Inca's finest stonework: blocks cut to fit with no mortar, each with a slightly rounded face. Elsewhere on the site the walls are plain field stone set in mud, because not every room needed that care. After the Spanish conquest, people carried many good stones away for houses and farms. That is why so much is now only a ground plan."
  ],
  sights: [
    {"n":"Temple of the Sun","t":"The oval platform on the highest point, with a small two-part room on top. Most Inca buildings are rectangles, so this curve is rare. Walk all the way round it before you climb. The wall leans in a little as it rises, which helps it stand in earthquakes.","look":"Try to see a gap between two blocks of the curved wall: the joints are dry, with no mortar.","open":"Wed–Sun 8–16:30, holidays 9–16:30","fee":"USD 2, included in the site ticket","time":"40 minutes","q":"Complejo Arqueológico Ingapirca, Cañar, Ecuador","s":[0],"ll":[-2.5486,-78.8719],"wiki":["en:Ingapirca"]},
    {"n":"Pilaloma","t":"The oldest part, near the entrance: a rounded group of low walls around a Cañari burial place. An upright stone marks the grave of an important woman, buried with other people and many objects. It helps to see this first, because the Inca temple was built as an answer to it.","look":"The single standing stone in the middle of the courtyard.","open":"Wed–Sun 8–16:30","fee":"In the site ticket","time":"15 minutes","q":"Pilaloma, Ingapirca, Cañar, Ecuador","s":[0]},
    {"n":"Storerooms and living quarters","t":"Long rows of foundations and round pits between the entrance and the temple. Food and goods were kept here for priests, officials and travellers on the Inca road. The rooms are gone, but the plan is easy to read from the path above.","look":"Compare the rough stone here with the temple wall: two qualities of work for two kinds of building.","open":"Wed–Sun 8–16:30","fee":"In the site ticket","time":"20 minutes","q":"Ingapirca ruinas, Cañar, Ecuador","s":[0]},
    {"n":"Inca's Face (Cara del Inca)","t":"A natural rock cliff below the ruins that looks like a face from the side. The path goes down behind the temple through farmland, then back up. Come for the green valley and the view back to the temple more than for the rock.","look":"Stand to one side, not in front: the nose and forehead only appear in profile.","open":"Ask at the gate if the path is open","fee":"Check","time":"Check at the gate","q":"Cara del Inca, Ingapirca, Cañar, Ecuador","s":[0]},
    {"n":"Site museum","t":"A small room at the entrance with Cañari and Inca pots, tools and a model of the site. Ten minutes with the model first makes the low walls outside much easier to understand. It is also the place to wait if a shower passes.","look":"On the model, find how the oval lines up along its length from east to west.","open":"Wed–Sun 8–16:30; check the room itself","fee":"Check","time":"20 minutes","q":"Museo de Sitio Ingapirca, Cañar, Ecuador","s":[0]}
  ],
  walks: [
    {"n":"Round the ruins and down to the Inca's Face","h":"Check at the gate","grade":1,"start":"Ticket office","route":[{"n":"Pilaloma","t":"Begin with the older Cañari part and its standing stone."},{"n":"Storerooms","t":"Follow the path past the foundations and round pits."},{"n":"Temple of the Sun","t":"Circle the oval wall, then climb to the top room."},{"n":"Inca's Face","t":"Go down behind the temple to the rock, then climb back. This part is slippery after rain."}],"know":"The site is at about 3,150 metres with no shade and little shelter. Bring a rain jacket, sun cream and water. Skip the lower path in mud or fog.","s":[0]}
  ],
  days: [
    {"d":"2027-01-31","n":"Sunday at the sun temple","steps":[{"at":"08:00","t":"Leave Cuenca with a driver. Ask about the road to Cañar before you go."},{"at":"10:15","t":"Site museum and its model.","i":4},{"at":"10:45","t":"Pilaloma, then the storerooms.","i":1},{"at":"11:30","t":"Temple of the Sun. Walk round it slowly.","i":0},{"at":"12:30","t":"Path to the Inca's Face, if it is dry and open.","i":3},{"at":"14:00","t":"Lunch in the village, then drive back to Cuenca before dark."}]}
  ],
  eat: [
    {"n":"Cuy","t":"Roast guinea pig, a feast food of the highlands, served with potatoes and corn. Order early: it takes time to cook."},
    {"n":"Mote with fresh cheese","t":"Boiled large corn, eaten with cheese and hot sauce. Sold in simple places near the ruins and in Cañar town."}
  ],
  around: "A car with driver is the simple choice: about 2 hours each way, and you choose when to stop. Buses run from the Terminal Terrestre in Cuenca, but check the return time that same morning. On the site you walk everywhere. Tickets cost USD 2 and online bookings are let in first.",
  climate: {"lo":6,"hi":16,"rain":2,"t":"Late January is in the rainy season, with clouds often building after noon. Go in the morning. The hill is open to the wind and feels colder than Cuenca, and in the sun you burn fast at this height. Bring layers and a rain jacket."},
  safe: "The road is the main question. On 18 December 2026 the Alausí–Chunchi–Cañar road was closed. That part lies north of Cañar town, and the same report named no closure between Cuenca and Cañar. Landslides change this in a day, so ask your driver and look at the ECU 911 road list that morning. Travel only by daylight.",
  tips: [
    "The site is closed on Monday and Tuesday. If Sunday fails, Wednesday 3 February is your only other day.",
    "Buy online at reservas.patrimoniocultural.gob.ec and upload the payment receipt. The ticket office sells only what space is left.",
    "See Pilaloma first and the temple last. The story then runs in the right order.",
    "Bring small dollar notes for the ticket office and the village."
  ],
  src: [
    ["Government of Ecuador (INPC): entry to the Ingapirca archaeological site","https://www.gob.ec/inpc/tramites/solicitud-ingreso-museos-sitio-areas-arqueologica-complejo-arqueologico-ingapirca"],
    ["El Mercurio: Ingapirca tickets are bought online","https://elmercurio.com.ec/cuenca/2025/02/27/boletos-ingapirca-compra-en-linea/"],
    ["Rome2Rio: Cuenca to Ingapirca","https://www.rome2rio.com/s/Cuenca/Ingapirca"],
    ["Teleamazonas: roads closed in Ecuador, 18 December 2026","https://www.teleamazonas.com/actualidad/noticias/ecuador/vias-cerradas-emergencias-ecuador-vial-136373/"],
    ["UK travel advice: Ecuador, safety and security (updated 16 December 2026)","https://www.gov.uk/foreign-travel-advice/ecuador/safety-and-security"]
  ]
},
"banos": {
  story: [
    "Baños stands on a shelf of old lava between the Tungurahua volcano and the deep gorge of the Pastaza river. Heat from the volcano warms the springs that gave the town its name: baños means baths. Pilgrims came first, to a Virgin believed to protect the town from eruptions. The church they paid for is built of dark volcanic stone, and paintings inside tell of fires, falls and escapes.",
    "The town lies at about 1,800 metres, where the cold highlands drop to the Amazon forest. Warm wet air rises up the gorge and hits the mountains, so rivers fall over the edge in one waterfall after another. The volcano was active from 1999 to 2016, and at the start of that time everyone had to leave the town for months. Afterwards visitors came back for rafting, cycling and swings."
  ],
  sights: [
    {"n":"Pailón del Diablo","t":"The strongest waterfall in the area, near the village of Río Verde. The water falls into a round rock bowl, which gives it the name Devil's Cauldron. Steps and a low passage in the rock bring you very close. Loud, wet and worth the trip alone.","look":"Two entrances lead to two different views. Ask which one is open before you pay.","open":"Check before you go","fee":"Check","time":"2 hours","q":"Pailón del Diablo, Río Verde, Baños, Ecuador","s":[0],"wiki":["en:Pailón del Diablo"]},
    {"n":"Waterfall road (Ruta de las Cascadas)","t":"The road from Baños towards Puyo follows the gorge past many falls. People cycle it mostly downhill to Río Verde and come back by truck. It is also a main road with trucks and rock falls. Do it only when the road is dry and reported open.","look":"Side paths let bikes go round the tunnels. Never ride through a dark tunnel.","open":"Check the road first","fee":"Free; bike hire extra","time":"Half a day","q":"Ruta de las Cascadas, Baños de Agua Santa, Ecuador","s":[0,2]},
    {"n":"Basilica of the Virgin of Holy Water","t":"The large church in the middle of town, in dark volcanic stone with two towers. Inside, big paintings show accidents and eruptions that people say they survived thanks to the Virgin. You learn more about life under a volcano here than in any museum.","look":"Read the captions under the paintings: each gives a name, a date and a disaster.","open":"Check before you go","fee":"Check","time":"30 minutes","q":"Basílica de Nuestra Señora del Rosario de Agua Santa, Baños, Ecuador","s":[3]},
    {"n":"Casa del Árbol","t":"A small tree house on the hill above town, first a place to watch the volcano, with a swing over the slope. On a clear morning you see Tungurahua straight ahead. In cloud you see only the swing, so wait for good weather before going up.","look":"The volcano's side for the dark lines left by lava and mud flows.","open":"Check before you go","fee":"Check","time":"2 hours with transport","q":"Casa del Árbol, Baños de Agua Santa, Ecuador","s":[3]}
  ],
  walks: [

  ],
  days: [
    {"d":"","n":"One dry day in the gorge","steps":[{"at":"08:00","t":"Ask at the hotel if the Baños–Puyo road is open and dry."},{"at":"08:30","t":"Up to Casa del Árbol while the volcano is clear.","i":3},{"at":"11:30","t":"Down the gorge by truck or bike to Río Verde.","i":1},{"at":"12:30","t":"Pailón del Diablo, then lunch in the village.","i":0},{"at":"16:00","t":"Back in town: the basilica and its paintings.","i":2}]}
  ],
  eat: [
    {"n":"Melcocha","t":"Soft sugar-cane candy. Makers pull it by hand on hooks in the shop doors, so you see it made."},
    {"n":"Sugar-cane juice","t":"Pressed fresh at stands in town, often with a little lime."}
  ],
  around: "The town is small enough to walk. Open trucks called chivas and local buses go to the waterfalls, and taxis go up to Casa del Árbol. Agree the price first. From Quito the bus takes about 3.5 hours. It would replace two of the days at Cotopaxi and Quilotoa, not Cuenca.",
  climate: {"lo":13,"hi":22,"rain":2,"t":"Milder than Quito, with showers at any hour because the Amazon is close. A dry morning can turn wet by noon. Rain brings strong waterfalls, but also falling rock on the gorge road. In an El Niño year, plan nothing here that you cannot cancel."},
  safe: "Not advised for this trip unless the weather is steady. The Baños–Puyo road has a record of landslides: it was closed at Río Verde in June 2026 and blocked by rocks in December 2025. The national report of 18 December 2026 named no closure in Tungurahua, but a national El Niño emergency is in force. Check adventure companies' gear and never swim below the falls.",
  tips: [
    "If you come, give it one night and one full day. One dry morning is what you need.",
    "Wear shoes that can get wet at Pailón del Diablo. A thin rain jacket is not enough.",
    "Do not count on Baños as a way to the Amazon in January or February. The road beyond can close within an hour."
  ],
  src: [
    ["Teleamazonas: news on the Baños–Puyo road","https://www.teleamazonas.com/etiqueta/via-banos-puyo/"],
    ["Teleamazonas: roads closed in Ecuador, 18 December 2026","https://www.teleamazonas.com/actualidad/noticias/ecuador/vias-cerradas-emergencias-ecuador-vial-136373/"],
    ["UK travel advice: Ecuador, safety and security (updated 16 December 2026)","https://www.gov.uk/foreign-travel-advice/ecuador/safety-and-security"],
    ["Primicias: Baños de Agua Santa among the beautiful towns chosen by a travel magazine","https://www.primicias.ec/entretenimiento/banos-agua-santa-ciudades-bellas-mundo-revista-lujo-conde-nast-traveler-turismo-130221/"]
  ]
},
"mindo": {
  story: [
    "Mindo lies where the Andes fall towards the Pacific. Warm, wet air from the coast climbs the slope, cools and becomes cloud. The forest lives in that cloud: moss, ferns and orchids cover every branch. In two hours from Quito you go down about 1,600 metres, from cold grassland to bananas. So many heights so close together explain why so many kinds of birds live here.",
    "For most of the 20th century people here cut wood and kept cattle. In the 1980s and 1990s local people and conservation groups began to protect the forest, and visitors with binoculars followed. The town still has a few simple streets, now with hostels, bird gardens and small chocolate makers. Houses are mostly wood and concrete with metal roofs, because everything has to stand up to rain."
  ],
  sights: [
    {"n":"Dawn walk with a bird guide","t":"Birds are active in the first two hours of light, and a local guide finds them by sound. You may see toucans, tanagers and trogons before breakfast. Without a guide you mostly hear them. This is the one thing that is worth the drive, so book it before you come.","look":"Watch one fruiting tree for ten minutes instead of walking on: the birds come to you.","open":"From about 6:00, by booking","fee":"Check","time":"3–4 hours","q":"Mindo, Pichincha, Ecuador","s":[0]},
    {"n":"Hummingbird gardens","t":"Several gardens and lodges hang out sugar water, and dozens of hummingbirds come at once, often to an arm's length. It works in light rain too. Sit still near one feeder and let them forget you. An hour here gives better photos than a whole day in the forest.","look":"They fight all the time: one small male often guards a whole feeder against bigger birds.","open":"Check before you go","fee":"Check","time":"1 hour","q":"Jardín de colibríes, Mindo, Ecuador","s":[0]},
    {"n":"Tarabita and waterfalls","t":"The tarabita is an open metal basket on a cable that carries you across a forested valley. Paths on the other side lead to a group of waterfalls. The paths are steep and slippery, and in a wet month parts can be closed. Ask in town on the same day.","look":"From the middle of the cable you look down on the tops of the trees, where most of the plants grow.","open":"Check before you go","fee":"Check","time":"3 hours","q":"Tarabita de Mindo, Mindo, Ecuador","s":[0]},
    {"n":"Chocolate workshop","t":"Small makers in the town show the way from cacao fruit to bar: fermenting, drying, roasting and grinding. You taste at every step, and it is all under a roof. That makes it the right plan for a rainy afternoon.","look":"Taste the raw bean first: it is bitter and a little sour, and nothing like chocolate.","open":"Tours by the hour. Check","fee":"Check","time":"1–1.5 hours","q":"Chocolate tour, Mindo, Ecuador","s":[0]}
  ],
  walks: [

  ],
  days: [
    {"d":"","n":"Day trip from Quito, only after dry days","steps":[{"at":"05:30","t":"Check that the road is open, then leave Quito by car."},{"at":"07:30","t":"Meet your bird guide while the forest is still loud.","i":0},{"at":"11:00","t":"Late breakfast and an hour with the hummingbirds.","i":1},{"at":"13:00","t":"Chocolate workshop, or the cable basket if it is dry.","i":3},{"at":"15:00","t":"Drive back, so that you pass the slide areas in daylight."}]}
  ],
  eat: [
    {"n":"Trout","t":"From local ponds, grilled or fried, with rice and plantain. Most simple restaurants in town have it."},
    {"n":"Local chocolate","t":"Dark bars and hot chocolate made in the town from Ecuadorian cacao."}
  ],
  around: "By car it is about two hours from Quito on the Calacalí–La Independencia road. Direct buses also run, about two hours. In the town you walk. Pick-up taxis take you to the gardens and to the cable basket. We could not confirm bus times or fares.",
  climate: {"lo":16,"hi":25,"rain":3,"t":"Warm and very wet. January and February are in the rainy season, and in this El Niño season even more rain is possible on the western slope. Mornings are the best chance. Bring rubber boots or old shoes, a rain jacket and insect repellent."},
  safe: "Not a good choice for January 2027. The road from Quito, Calacalí–La Independencia, is often cut by landslides: one closed it completely at km 36 in February 2026. A national El Niño emergency began on 13 December for 90 days. Check the road with ECU 911 on the day and never drive it in the dark or in heavy rain. Do not swim in rivers after rain.",
  tips: [
    "It could replace 20 January in Quito, if the days before were dry. Do not give up Cotopaxi for it.",
    "If the road is closed, do not try the Alóag–Santo Domingo road as a way round. It has the same landslides.",
    "Sleep one night if you go at all: the birds are at dawn, and the road from Quito in the dark is the worst part."
  ],
  src: [
    ["Landslide closes the Calacalí–La Independencia road at km 36, Vistazo (14 February 2026)","https://www.vistazo.com/actualidad/nacional/2026-02-14-derrumbe-bloquea-via-calacali-independencia-km-36-inicio-feriado-carnaval-ecuador-FP10681646"],
    ["Total closure of Calacalí–La Independencia after a landslide, Teleamazonas","https://www.teleamazonas.com/actualidad/noticias/ecuador/cierre-total-calacali-independencia-sabado-deslizamiento-tierra-134435/"],
    ["New slides on the Alóag–Santo Domingo road, Extra","https://www.extra.ec/noticia/quito/via-aloag-santo-domingo-paso-controlado-nuevos-deslaves-tres-kilometros-166323.html"],
    ["Ecuador: safety and security, UK Foreign Office","https://www.gov.uk/foreign-travel-advice/ecuador/safety-and-security"]
  ]
},
"chimborazo": {
  story: [
    "Chimborazo is a sleeping volcano. Its last eruption was around the year 550. For a long time Europeans thought it was the highest mountain in the world. In June 1802 Alexander von Humboldt, Aimé Bonpland and Carlos Montúfar tried to climb it without special gear and turned back at about 5,875 metres. Humboldt then drew the mountain with its plants placed by height, a picture that shaped modern ecology.",
    "The English climber Edward Whymper reached the top on 4 January 1880. People doubted him, so he did it again the same year by another side. The two huts carry the names of Whymper and his guide Carrel. Local ice cutters, called hieleros, have long brought blocks of glacier ice down to the markets of Riobamba and Guaranda. Wild vicuñas, small cousins of the llama, live on the dry land around the mountain."
  ],
  sights: [
    {"n":"Carrel Hut","t":"The lower hut, at 4,850 metres, where the road ends. For most people this is already the highest place they have ever stood. The ground is red and grey volcanic sand with almost no plants. Even walking to the door makes you breathe hard.","look":"Near the hut, stones and plaques remember climbers who died on the mountain.","open":"With a tour operator only","fee":"Check","time":"45 minutes","q":"Refugio Carrel, Chimborazo, Ecuador","s":[0,1]},
    {"n":"Whymper Hut","t":"The upper hut, at 5,000 metres, reached on foot from the Carrel Hut. The climb is only 150 metres, but the thin air makes it slow. The glacier starts above. This is the end for walkers: beyond it you need a guide and ice gear.","look":"Look up for the change from brown rock to blue ice. The ice edge has moved higher over the years.","open":"With a tour operator only","fee":"Check","time":"Check with your guide","q":"Refugio Whymper, Chimborazo, Ecuador","s":[0,1]},
    {"n":"Vicuña reserve","t":"A wide, dry, sandy plain around the volcano, protected for vicuñas, llamas and alpacas. Vicuñas have the finest wool of all and live in small family groups. You often see them from the road, with the white summit behind.","look":"One male usually stands apart and watches while the others eat.","open":"With a tour operator only","fee":"Check","time":"1 hour","q":"Reserva de Producción de Fauna Chimborazo, Ecuador","s":[0,1]}
  ],
  walks: [
    {"n":"Between the two huts","h":"Check with your guide","grade":2,"start":"Carrel Hut, 4,850 m","route":[{"n":"Carrel Hut","t":"4,850 m. Rest and drink before you start."},{"n":"Sandy slope","t":"A wide path in loose volcanic sand. Take very short steps and stop often."},{"n":"Whymper Hut","t":"5,000 m. Stay a short time, then go down."}],"know":"Go with an operator. Turn back with a headache, sickness or confusion. Snow, wind and lightning come fast. Do not go above the upper hut.","s":[0,1]}
  ],
  days: [
    {"d":"","n":"A morning at 5,000 metres","steps":[{"at":"07:00","t":"Leave Riobamba with a registered tour operator."},{"at":"08:30","t":"Slow drive through the vicuña plain.","i":2},{"at":"09:30","t":"Carrel Hut: tea, and half an hour to get used to the height.","i":0},{"at":"10:15","t":"Walk up to the Whymper Hut, if everyone feels well.","i":1},{"at":"12:30","t":"Drive down for a late lunch in Riobamba."}]}
  ],
  eat: [
    {"n":"Hornado of Riobamba","t":"Slow-roast whole pig with corn and potato cakes, eaten in the market at lunch time."},
    {"n":"Rompenucas","t":"Fruit juice with ice from the mountain, sold in Riobamba's market. The ice is not treated, so drink it only if your stomach is strong."}
  ],
  around: "From Riobamba it is about an hour by car to the lower hut. There is no reason to go alone: entry is through a tour operator. It would replace Cotopaxi and one Quilotoa day. You could not go on south by road, because the way past Alausí was closed in December.",
  climate: {"lo":-4,"hi":6,"rain":2,"t":"At the huts it is near freezing by day and well below at night. December and January are counted among the better climbing months, but cloud can cover the top for days. Bring winter clothes, gloves, sunglasses and strong sun cream."},
  safe: "You cannot simply drive up. After a deadly avalanche in 2021, the reserve is open only to tour operators and accredited climbing clubs, which must register by email at least 5 days before (UK advice, 16 December 2026). It is illegal to climb a glacier mountain without an accredited guide. At 5,000 metres altitude sickness is a real risk: sleep several nights above 2,500 metres first and go down at once if you feel ill.",
  tips: [
    "Ask the operator to show you the reserve registration before you pay.",
    "Cotopaxi is already on the route and gives a similar view of a high volcano. Choose one.",
    "Book for the morning. Clouds usually close the summit later in the day.",
    "Drink water all morning and eat little and often. A heavy breakfast feels bad at this height."
  ],
  src: [
    ["Wikipedia: Chimborazo","https://en.wikipedia.org/wiki/Chimborazo"],
    ["UK travel advice: Ecuador, safety and security (updated 16 December 2026)","https://www.gov.uk/foreign-travel-advice/ecuador/safety-and-security"],
    ["Teleamazonas: roads closed in Ecuador, 18 December 2026","https://www.teleamazonas.com/actualidad/noticias/ecuador/vias-cerradas-emergencias-ecuador-vial-136373/"]
  ]
},
"galapagos": {
  story: [
    "The islands are the tops of volcanoes that rose from the sea floor, far from any land. The western ones, Isabela and Fernandina, are young and still erupt. The eastern ones are older and lower. Everything that lives here came by air or by sea and then changed, island by island. Charles Darwin saw this in 1835, and it helped him to explain how species develop.",
    "Sailors and whalers later took thousands of giant tortoises as food, and goats and rats did more harm. Ecuador made the islands a national park in 1959. Today people live on only four islands, and visitors must follow marked paths, often with a park guide. Three cold and warm sea currents meet here. When El Niño warms the water, fish leave and sea animals go hungry. Past El Niño years showed this clearly."
  ],
  sights: [
    {"n":"Tortuga Bay, Santa Cruz","t":"A long white beach reached by a paved path through cactus from Puerto Ayora. Black marine iguanas rest on the sand. The first beach has strong currents and is not for swimming. Walk on to the calm bay behind the rocks to get in the water.","look":"Lines in the sand with a tail mark in the middle were made by marine iguanas.","open":"Check before you go","fee":"In the park fee","time":"Half a day","q":"Tortuga Bay, Puerto Ayora, Galápagos, Ecuador","ll":[-0.7637,-90.339],"s":[0],"wiki":["en:Tortuga Bay"]},
    {"n":"Kicker Rock (León Dormido), San Cristóbal","t":"The remains of a volcanic cone, split in two, standing alone in the sea. Day boats go there to snorkel in the channel between the walls, with turtles, rays and often sharks. The water is deep and there can be a current, so you need to swim well.","look":"From the south the rock looks like a sleeping lion, which is its Spanish name.","open":"Day boats, sea permitting","fee":"Check with the boat","time":"1 day","q":"León Dormido, Kicker Rock, San Cristóbal, Galápagos, Ecuador","ll":[-0.7785,-89.5187],"s":[0,1]},
    {"n":"Charles Darwin Research Station","t":"The science centre at the edge of Puerto Ayora, with the park's tortoise breeding work next door. You see young tortoises raised to go back to their own islands. A good first stop, because it explains the rules and the problems before you meet the animals.","look":"Compare the shells: domed ones come from wet islands, raised saddle shapes from dry ones.","open":"Check before you go","fee":"Check","time":"1–2 hours","q":"Charles Darwin Research Station, Puerto Ayora, Galápagos, Ecuador","ll":[-0.7427,-90.3037],"s":[0]},
    {"n":"Santa Cruz highlands","t":"Green, misty farmland above the dry coast, where giant tortoises walk free. Private farms let visitors in to see them on the grass and in the mud pools. The trip from Puerto Ayora is short and often includes a walk in a lava tunnel.","look":"Stay behind the animal and listen: when it pulls in its head, the air goes out with a hiss.","open":"Check before you go","fee":"Farms charge; check","time":"Half a day","q":"El Chato Tortoise Reserve, Santa Cruz, Galápagos, Ecuador","s":[0]}
  ],
  walks: [

  ],
  days: [
    {"d":"","n":"First day on Santa Cruz","steps":[{"at":"07:00","t":"Airport in Quito: buy the transit card before check-in, with the biosafety form done."},{"at":"12:00","t":"Land at Baltra. Pay the park fee in cash."},{"at":"14:00","t":"Stop in the highlands for the tortoises on the way across.","i":3},{"at":"17:30","t":"Puerto Ayora: watch pelicans and sea lions at the fish market."}]},
    {"d":"","n":"Beach and tortoise science","steps":[{"at":"08:00","t":"Walk to Tortuga Bay before the heat. Swim only in the calm bay.","i":0},{"at":"13:00","t":"Lunch and rest in Puerto Ayora."},{"at":"15:00","t":"Darwin station and the young tortoises.","i":2}]}
  ],
  eat: [
    {"n":"Encebollado","t":"Fish soup with cassava and pickled onion, a coast breakfast that is common in the ports."},
    {"n":"Fresh tuna and wahoo","t":"Grilled at evening street tables in Puerto Ayora. Do not order lobster outside its legal season."}
  ],
  around: "Island-hopping means hotels in port towns, day boats, and small ferries between islands. It costs less and you can change plans, but ferries are rough and far islands stay out of reach. A cruise sails at night and lands at wild places early, but costs more and fixes your days. For a first visit on a budget, choose island-hopping.",
  climate: {"lo":23,"hi":30,"rain":3,"t":"January and February are the hot, wet season: strong sun, warm sea and short heavy showers. In this El Niño year expect more rain and warmer water than normal, and less food for sea animals. Flights and boats may be late or cancelled."},
  safe: "We advise waiting for another year. The UK (16 December 2026) warns of El Niño floods and disruption, and a national emergency started on 13 December. It also names serious boat accidents, a high tsunami risk and volcanic activity. Check life jackets before any boat leaves. The open beach at Tortuga Bay is dangerous for swimming.",
  tips: [
    "Bring USD 200 per adult in clean notes for the park fee, paid on arrival. Children under 12 pay USD 100.",
    "The transit card costs USD 20 at the airport in Quito or Guayaquil, before check-in. Keep it for the way out.",
    "Fill in the biosafety declaration online 48–72 hours before the flight.",
    "It could only replace the days from Cotopaxi to Cuenca, 25 January to 3 February. Anything shorter than a week is not worth the fees."
  ],
  src: [
    ["Galapagosisland.net: entry requirements (27 November 2026)","https://galapagosisland.net/galapagos-entry-requirements-2026"],
    ["UK travel advice: Ecuador, safety and security (updated 16 December 2026)","https://www.gov.uk/foreign-travel-advice/ecuador/safety-and-security"],
    ["Primicias: El Niño should peak in January 2027, UN warns","https://www.primicias.ec/internacional/fenomeno-elnino-intensidad-maxima-enero2027-onu-lluvias-ecuador-140025/"],
    ["Government of Galápagos: Galápagos fee","https://www.gobiernogalapagos.gob.ec/galapagos-fee/"]
  ]
}
};
