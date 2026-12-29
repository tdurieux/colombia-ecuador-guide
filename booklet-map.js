// North-up, equidistant cylindrical projection on an A4 sheet. All geography,
// including the islands, uses the same Natural Earth data as the offline map.
const BookletMap = (box, stops, numberLink, style = "ink") => {
  const width = box.clientWidth, height = box.clientHeight;
  const mainland = stops.filter(p => p.id !== "galapagos");
  const island = stops.find(p => p.id === "galapagos");
  const ecuador = mainland.every(p => p.c === "Ecuador");
  if (!mainland.length && style !== "ink") style = "relief";
  const ink = style === "ink", graphite = style === "graphite", cutout = ink || style === "relief";
  box.className = "bk-mapbox " + style + (ink && !ecuador ? " mainland" : "");
  const outer = stops.some(p => p.id === "leticia" || p.id === "san-andres");
  if (ink && outer) box.classList.add("outer");
  // The cutout needs room for its cast shadow. The continuous sheets are
  // cropped to the mountains and coast, keeping every selected point in view.
  const [lon,lat,scale] = !mainland.length ? [-90.5,-.4,2000000] :
    ecuador ? (island ? [-80.35,-1,4400000] : [-78.4,-1.7,3750000]) :
    ink ? (outer ? [-75.88,4.1,7650000] : [-75.88,3.98,7400000]) :
    cutout ? [-74.32,3.95,8500000] : outer ? [-76.1,4.15,7400000] : [-77.1,4.15,6750000];
  const unit = 111320000 / scale * 96 / 25.4;
  const x = u => width/2 + (u-lon)*unit, y = v => height/2 + (lat-v)*unit;
  // Bring Galápagos closer to the mainland without changing its scale.
  const shift = island && mainland.length ? [width*(ecuador ? .21 : .15) - x(island.lon), height*.54 - y(island.lat)] : [0,0];
  const plate = (name,west,north,w,h,dx=0,dy=0) =>
    `<img class="bk-relief-map${name.startsWith("galapagos-") ? " island" : ""}" src="map/${name}" alt="" style="left:${x(west)+dx}px;top:${y(north)+dy}px;width:${w*unit}px;height:${h*unit}px">`;
  const background = ink ? plate("andes-ink.svg",-85,16,20,25) : graphite ?
    plate("andes-graphite.jpg",-85,15,18,22) + plate("andes-lines.svg",-85,15,18,22) :
    cutout ? plate("andes-relief.jpg",-85,16,20,25) : plate("andes-coast.webp",-85,15,18,22);
  // The tighter ink crop leaves most of Brazil beyond the trim.
  const region = ecuador && ink ? [
    ["Peru", -77.4, -4.48], ["Colombia", -76.12, 1.68], ["Ecuador", -77.49, -1.58]
  ] : ink ? [
    ["Panama",-80.95,8.48], ["Venezuela",-70.86,8.17], ["Peru",-74.7,-3.52],
    ["Colombia",-73.26,2.75], ["Ecuador",-77.14,-1.89], ["Brazil",-70.9,-4.98]
  ] : [
    ["Panama",-80.59,8.28], ["Venezuela",-68.98,7.63], ["Brazil",-68.14,-1.2],
    ["Peru",-74.72,-5.28], ["Colombia",-71.9,2.52], ["Ecuador",-77.14,-1.92]
  ];
  const countries = cutout && mainland.length ? region
    .filter(([,u,v]) => x(u)>55 && x(u)<width-55 && y(v)>36 && y(v)<height-36)
    .map(([name,u,v]) => {
      if (!ink || !["Colombia","Ecuador"].includes(name)) return `<text x="${x(u)}" y="${y(v)}">${name}</text>`;
      return `<g transform="translate(${x(u)} ${y(v)}) rotate(${name === "Colombia" ? -3 : 2})">
        <text class="bk-country">${name}</text><path d="M-36 8l70 -1" stroke="currentColor" stroke-width="2"/></g>`;
    }).join("") : "";
  const waters = !ecuador ? [["Pacífico", -81.05, 5.12], ["Mar Caribe", -77.83, 12.42]] :
    island && mainland.length ? [["Pacífico", -82.8, 2.2]] : [];
  let seas = ink ? waters.map(([name,u,v]) =>
    `<text class="bk-sea" x="${x(u)}" y="${y(v)}">${name}</text>`).join("") : "";
  if (ink && island) {
    seas += mainland.length
      ? `<text x="${x(island.lon)+shift[0]}" y="${y(-1.5)+shift[1]+24}">Galápagos</text>`
      : `<text class="bk-country" x="${width/2}" y="${height*.15}">Galápagos</text>`;
  }
  const geography = (mainland.length ? background : "")
    + (island ? plate(ink ? "galapagos-ink.svg" : "galapagos-relief.webp",-93,3,5,6,...shift) : "")
    + (ink ? `<img class="bk-map-frame" src="map/ink-frame.svg${mainland.length ? "" : "#ocean"}" alt="">` : "")
    + (countries || seas ? `<svg class="bk-geography" viewBox="0 0 ${width} ${height}" aria-hidden="true">${seas}${countries}</svg>` : "");

  // Offset only the type. Tight groups fan out from their actual positions.
  const offsets = {
    cartagena: [-17,-8], rosario: [-15,10], barranquilla: [-16,-9],
    "santa-marta": [-9,-17], tayrona: [15,-10], "ciudad-perdida": [16,9],
    medellin: [-10,-18], guatape: [17,-2], jardin: [-22,-16],
    barichara: [-16,4], bucaramanga: [14,-13], chicamocha: [18,4], cocuy: [16,3],
    "villa-de-leyva": [16,-4], bogota: [12,15], zipaquira: [-19,-7], guatavita: [16,-3],
    riosucio: [-26,1], manizales: [17,-8], "santa-rosa": [-27,3],
    filandia: [-22,17], salento: [0,32], cocora: [22,10],
    mindo: [-17,-6], quito: [-17,4], tababela: [16,-6], otavalo: [16,-6],
    quilotoa: [-16,0], cotopaxi: [16,-3], latacunga: [12,13], chimborazo: [-16,1],
    ingapirca: [15,-7], cajas: [-16,-4], cuenca: [14,10],
    leticia: [-16,-5], galapagos: [15,10]
  };
  const offshore = {
    cartagena: [-21,-7], rosario: [-21,9], barranquilla: [-15,-16],
    "santa-marta": [-9,-21], tayrona: [16,-19], "san-andres": [17,-7],
    nuqui: [-21,0], galapagos: [15,14]
  };
  const close = stops.filter(p => ["cocora","salento","filandia"].includes(p.id));
  const symbols = stops.map((p,i) => {
    const atSea = ink && offshore[p.id];
    const [dx,dy] = atSea || offsets[p.id] || [16,-3];
    const u = x(p.lon) + (p === island ? shift[0] : 0), v = y(p.lat) + (p === island ? shift[1] : 0);
    const length = Math.hypot(dx,dy);
    const leader = length > 19 ? `<i style="width:${length-11}px;transform:rotate(${Math.atan2(dy,dx)}rad)"></i>` : "";
    return `<li class="z-${zoneOf(p.id).id} ${close.length>2 && close.includes(p) ? "cluster" : ""}" style="left:${u}px;top:${v}px">${leader}<span style="left:${dx}px;top:${dy}px">${numberLink(p,i+1)}</span></li>`;
  }).join("");
  box.innerHTML = geography + `<ol>${symbols}</ol>`;
  const ratio = n => "1 : " + n.toLocaleString("en-US").replaceAll(",", " ");
  box.nextElementSibling.innerHTML = `
    ${ink ? `<svg viewBox="-62 -96 124 160" aria-label="North">
      <text y="-72" text-anchor="middle">N</text>
      <g fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round">
        <circle r="49" stroke-width="1.6"/><circle r="44" stroke-width="1.2"/>
        <path d="M-34-35 34 36M-34 34 34-34M0-61 9-9 57 0 9 9 0 59-9 9-58 0-9-9Z" fill="#116768"/>
        <path fill="currentColor" stroke="none" d="M0 0V-61L-9-9ZM0 0H57L9-9ZM0 0V59L9 9ZM0 0H-58L-9 9Z"/>
        <circle r="5" fill="#116768"/>
      </g></svg>` : `<svg viewBox="0 0 32 50" aria-label="North"><text x="16" y="11" text-anchor="middle">N</text>
      <g fill="none" stroke="currentColor"><circle cx="16" cy="33" r="13" stroke-width=".55"/>
      ${graphite ? '<circle cx="16" cy="33" r="15.7" stroke-width=".5" stroke-dasharray=".5 1"/><circle cx="16" cy="33" r="10.5" stroke-width=".35" stroke-dasharray="1 1"/>' : ""}
      <path d="M0 33h32M16 17v32" stroke-width=".55"/><path d="M16 17v16" stroke-width="2"/></g></svg>`}
    <span class="bk-scale-a4">${ratio(Math.round(scale/(ink ? .98 : 1)/10000)*10000)}</span>
    <span class="bk-scale-a5">${ratio(Math.round(scale*Math.SQRT2/(ink ? .98 : 1)/10000)*10000)}</span>`;
};

// A small piece of the same map for the opening page of a chapter: this place, and the ones around it.
const BookletLocator = (box, place, places, short) => {
  const w = box.clientWidth, h = box.clientHeight;
  const island = place.id === "galapagos";
  const unit = w / (island ? 4.6 : 3.8);
  // Keep the place off the exact centre when more of the book lies on one side of it.
  const near = places.filter(p => p !== place && (p.id === "galapagos") === island &&
    Math.abs(p.lon - place.lon) * unit < w * .8 && Math.abs(p.lat - place.lat) * unit < h * .8);
  const mean = key => near.length ? near.reduce((sum, p) => sum + p[key] - place[key], 0) / near.length : 0;
  const lean = (d, limit) => Math.max(-limit, Math.min(limit, d * .6));
  const lon = place.lon + lean(mean("lon"), .7), lat = place.lat + lean(mean("lat"), .8);
  const x = u => w / 2 + (u - lon) * unit, y = v => h / 2 + (lat - v) * unit;
  const [file, west, north, wide, high] = island ? ["galapagos-ink.svg", -93, 3, 5, 6] : ["andes-ink.svg", -85, 16, 20, 25];
  const px = w / 212, taken = [];
  const ctx = document.createElement("canvas").getContext("2d");
  const hit = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
  const dots = [place, ...near].map(p => [p, x(p.lon), y(p.lat)]).filter(([, u, v]) => u > 6 * px && u < w - 6 * px && v > 6 * px && v < h - 6 * px);
  dots.forEach(([p, u, v]) => { const r = (p === place ? 9 : 3.5) * px; taken.push([u - r, v - r, u + r, v + r]); });
  const marks = dots.map(([p, u, v]) => {
    const own = p === place, size = (own ? 11.5 : 8.8) * px, gap = (own ? 12 : 6) * px;
    ctx.font = `${own ? 700 : 560} ${size}px Archivo`;
    const name = short(p.n), long = ctx.measureText(name).width, up = size * .36;
    const spot = [[u + gap, v + up, "start"], [u - gap, v + up, "end"], [u, v - gap, "middle"], [u, v + gap + size * .8, "middle"]].find(([a, b, side]) => {
      const left = side === "start" ? a : side === "end" ? a - long : a - long / 2;
      const area = [left - px, b - size * .85, left + long + px, b + size * .25];
      if (area[0] < 4 * px || area[2] > w - 4 * px || area[1] < 4 * px || area[3] > h - 4 * px || taken.some(t => hit(t, area))) return false;
      return taken.push(area);
    });
    const dot = own
      ? `<circle cx="${u}" cy="${v}" r="${8 * px}" fill="none" stroke="#fffaf0" stroke-width="${1.6 * px}"/><circle cx="${u}" cy="${v}" r="${4.6 * px}" fill="#e2542a"/>`
      : `<circle cx="${u}" cy="${v}" r="${2.1 * px}" fill="#fffaf0"/>`;
    return dot + (spot ? `<text x="${spot[0]}" y="${spot[1]}" text-anchor="${spot[2]}" font-size="${size}" font-weight="${own ? 700 : 560}">${name}</text>` : "");
  });
  box.innerHTML = `<img src="map/${file}" alt="" style="left:${x(west)}px;top:${y(north)}px;width:${wide * unit}px;height:${high * unit}px">
    <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${short(place.n)} on the map">${marks.join("")}</svg>`;
};
