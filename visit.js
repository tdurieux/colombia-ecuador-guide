// Three things that open from anywhere: the calendar of the trip, the photos in big, and the page of one sight, activity or museum.

/* the trip as a calendar. A stay of several days is one bar */
const DayCal = (() => {
  const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt() + ";"), day = s => new Date(s + "T12:00"), iso = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"), by = Object.fromEntries(PLACES.map(p => [p.id, p]));
  // date -> { i: line in the list of days, p: place }
  const dates = r => { const o = {}; ROUTES[r].days.forEach((d, i) => { const x = DAY[r][i]; for (let t = day(x[0]); t <= day(x[1] || x[0]); t.setDate(t.getDate() + 1)) o[iso(t)] ||= { i, p: d[2].at(-1), t: d[1], fly: iso(t) == x[0] && /plane|fly|flight/i.test(d[4]) }; }); return o; };
  const html = (r, cur) => { const D = dates(r), K = Object.keys(D).sort(), a = day(K[0]), z = day(K.at(-1)), out = []; a.setDate(a.getDate() - (a.getDay() + 6) % 7); z.setDate(z.getDate() + (7 - z.getDay()) % 7);
    for (let t = new Date(a); t <= z; t.setDate(t.getDate() + 1)) { const s = iso(t), d = D[s], n = t.getDate(), w = (t.getDay() + 6) % 7, mon = n == 1 || !out.length || s == K[0] ? `<em>${t.toLocaleDateString("en-GB", { month: "short" })}</em>` : ""; if (!d) { out.push(`<span class="dcx"><b>${n}</b>${mon}</span>`); continue; }
      const at = k => { const q = new Date(t); q.setDate(q.getDate() + k); return D[iso(q)]?.p == d.p; }, L = w && at(-1), R = w < 6 && at(1); let run = 1; while (w + run < 7 && at(run)) run++;
      out.push(`<button type="button" data-goday="${d.i}" data-date="${s}" class="z-${zoneOf(d.p).id}${L ? " jl" : ""}${R ? " jr" : ""}"${s == cur ? ' aria-current="date"' : ""} aria-label="${esc(`${n}${mon ? " " + t.toLocaleDateString("en-GB", { month: "short" }) : ""}${L ? "" : " " + Profile.short(by[d.p].n)}, ${t.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}: ${d.t}, ${by[d.p].n}`)}" title="${esc(d.t)}"><b>${n}</b> ${mon} ${d.fly ? ico("fly") : ""}${L ? "" : `<span style="--run:${run}">${esc(Profile.short(by[d.p].n))}</span>`}</button>`); }
    return `<div class="dcal"><div class="dcw" aria-hidden="true">${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(w => `<span>${w}</span>`).join("")}</div><div class="dcg7">${out.join("")}</div></div>`; };
  const open = (r, cur, pick) => { const d = document.createElement("dialog"); d.className = "cald"; d.innerHTML = `<div class="row"><h2>Go to a day</h2><button type="button" class="btn b" data-x aria-label="Close">${ico("close")}</button></div>${html(r, cur)}`; d.onclick = e => { const b = e.target.closest("[data-goday]"); if (b) { d.close(); pick(+b.dataset.goday, b.dataset.date); } else if (e.target == d || e.target.closest("[data-x]")) d.close(); }; d.onclose = () => d.remove(); document.body.append(d); d.showModal(); (d.querySelector("[aria-current]") || d.querySelector("[data-goday]")).focus(); };
  return { html, open, dates };
})();

/* photos in big. Every picture on the page is in the list, so you can leaf through them */
const Shots = (() => {
  const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt() + ";"), BOX = ".edition-photo,.cover>.cph,.mos .pic,.sg .pic,.dy>.pic,.vgal .pic,.study-photo .pic,.venue-pair .pic,.city-photos .pic";
  // Annotated views must keep the original photograph even if an online search
  // finds a different view of the same building.
  const pictures = box => box?.classList.contains("edition-photo")
    ? [[box.querySelector("img").getAttribute("src"),box.dataset.credit,box.dataset.source]]
    : box?.hasAttribute("data-study-photo") ? GUIDE_PHOTOS[box.dataset.ph] : Photos.list(box?.dataset.ph);
  const list = root => { const seen = new Set, out = []; root.querySelectorAll(BOX).forEach(b => { if (b.closest(".venue-pair") && !root.matches?.(".venue-pair")) return; const id = b.dataset.ph, P = pictures(b).length ? pictures(b) : Photos.list(b.dataset.fb), name = b.dataset.alt || b.closest(".cover")?.querySelector("h1")?.textContent || "", one = !b.matches(".cph") || !P.length;
      (P.length ? one ? [P[(+b.dataset.i || 0) % P.length]] : P : [null]).forEach(p => { const k = p ? p[0] : "art" + id; if (seen.has(k)) return; seen.add(k); out.push({ p, name, box: b }); }); }); return out; };
  function open(root, box) { const L = list(box?.closest(".venue-pair,.city-photos") || root); if (!L.length) return; const d = document.createElement("dialog"), hit = pictures(box)[+box?.dataset.i || 0]; let i = Math.max(0, L.findIndex(s => s.box == box || hit && s.p?.[0] == hit[0])), x0 = null; d.className = "shots"; d.setAttribute("aria-label", "Photos");
    const show = () => {
      const s = L[i], p = s.p;
      const title = s.box.closest(".venue-pair")
        ? esc(s.box.dataset.ph.slice("venue/".length)) + `<small> · ${Photos.venueLabel(p[4])}</small>`
        : esc(s.name);
      d.innerHTML = `<div class="spic"></div><div class="scap"><b>${title}</b><span></span><i>${i + 1} / ${L.length}</i></div>${L.length > 1 ? `<button type="button" class="sgo p" data-go="-1" aria-label="Photo before">${ico("back")}</button><button type="button" class="sgo n" data-go="1" aria-label="Next photo">${ico("next")}</button>` : ""}<button type="button" class="sx" data-go="0" aria-label="Close">${ico("close")}</button>`;
      const frame = d.querySelector(".spic"), caption = d.querySelector(".scap span");
      const drawing = () => {
        if (!frame.isConnected) return;
        d.classList.remove("wait");
        const box = s.box.querySelector(".ar") ? s.box : root.querySelector(".cover .cph");
        if (!box) return;
        Art.all(box);
        const art = box.querySelector(".ar");
        frame.innerHTML = `<div class="sart">${art.tagName === "IMG" ? `<img src="${esc(art.getAttribute("src"))}" alt="">` : art.innerHTML}</div>`;
        caption.textContent = "Drawing";
      };
      if (p) {
        const img = new Image;
        img.alt = s.name;
        img.referrerPolicy = "no-referrer-when-downgrade";
        frame.append(img);
        d.classList.add("wait");
        caption.innerHTML = p[2] ? `<a href="${esc(p[2])}" target="_blank" rel="noopener">Photo: ${esc(p[1].replace(/^Photo: /, ""))}</a>` : esc(p[1]);
        img.onload = () => { if (frame.isConnected) d.classList.remove("wait"); };
        const preview = !s.box.matches(".cph") || p === Photos.list(s.box.dataset.ph)[0] ? s.box.querySelector(":scope > img:not(.ar)")?.currentSrc : "";
        Photos.loadImage(img, p, innerWidth * (devicePixelRatio || 1), drawing, preview);
      } else drawing();
      [1, -1].forEach(k => { const n = L[(i + k + L.length) % L.length]; if (n.p) new Image().src = Photos.size(n.p, Math.min(1920, innerWidth * (devicePixelRatio || 1))); }); };
    const go = k => { i = (i + k + L.length) % L.length; show(); (d.querySelector(`[data-go="${k}"]`) || d).focus(); };
    d.onclick = e => { const b = e.target.closest("[data-go]"); if (b) +b.dataset.go ? go(+b.dataset.go) : d.close(); else if (e.target.matches(".spic,dialog")) d.close(); }; d.onkeydown = e => { if (e.key == "ArrowRight") go(1); if (e.key == "ArrowLeft") go(-1); };
    d.onpointerdown = e => { x0 = e.clientX; }; d.onpointerup = e => { if (x0 != null && Math.abs(e.clientX - x0) > 60) go(e.clientX < x0 ? 1 : -1); x0 = null; }; d.onclose = () => d.remove(); document.body.append(d); show(); d.showModal(); (d.querySelector('[data-go="1"]') || d.querySelector(".sx")).focus(); }
  // The cover button sits beside its photo in the grid. Every photo is
  // also a tap target, except for credits and embedded audio controls.
  const arm = (root, gallery = root) => root.querySelectorAll(BOX).forEach(b => {
    const cover = b.matches(".cph"), host = cover ? b.parentNode : b;
    if (host.querySelector(":scope>.zoomb")) return;
    const t = document.createElement("button");
    t.type = "button";
    t.className = "zoomb";
    const name = b.dataset.alt || host.querySelector("h1")?.textContent || "picture";
    const number = b.closest(".venue-pair") ? " · photo " + (+b.dataset.i + 1) : "";
    t.setAttribute("aria-label", (cover ? "Photos of " : "Enlarge ") + name + number);
    t.innerHTML = ico("full") + (cover ? "<span>Photos</span>" : "");
    t.onclick = e => { e.stopPropagation(); e.preventDefault(); open(gallery, b); };
    host.append(t);
    b.addEventListener("click", e => {
      if (!e.target.closest("a,button,input,.ag-inline")) open(gallery, b);
    });
  });
  return { arm, open };
})();

/* the page of one thing: a sight, an activity or a museum */
// Inputs are escaped text. A schedule row groups its sessions and its own
// exception. A closing day or other general note belongs outside that group.
const VisitHours = (() => {
  const range = /\b\d{1,2}:\d{2}–\d{1,2}:\d{2}\b/g;
  const keepTimes = text => text.replace(range, '<span class="time-range">$&</span>');
  const day = /^(?:Daily|Mon|Tue|Wed|Thu|Fri|Sat|Sun|holidays|weekends|weekdays|Saturdays|non-holiday Mon)\b/i;

  // Separate clauses only at the top level, so a semicolon in a local
  // exception (e.g. alternative municipal hours) stays with its own day.
  function clauses(text) {
    const parts = [];
    let depth = 0, start = 0;
    for (let i = 0; i < text.length; i++) {
      if (text[i] === "(") depth++;
      if (text[i] === ")") depth--;
      if (depth || text[i+1] !== " " || (text[i] === ";" && /&#\d+$/.test(text.slice(0,i)))) continue;
      const next = text.slice(i+2);
      if (text[i] === ";" || (text[i] === "." && /^Closed\b/.test(next)) ||
          (text[i] === "," && day.test(next) && /\d:\d/.test(text.slice(start,i)))) {
        parts.push({text:text.slice(start,i), end:text.slice(i,i+2)});
        start = i+2;
      }
    }
    parts.push({text:text.slice(start), end:""});
    return parts;
  }

  function row(text) {
    const first = text.search(range);
    if (first < 1 || !day.test(text)) return null;
    const label = text.slice(0,first).trim();
    const [times, extra] = text.slice(first).split(/ (?=\([^()]*\)$)/);
    if (!times.split(/, | and | or /).every(t => t.replace(range, "") === "")) return null;
    return [label, times, extra?.slice(1,-1)];
  }

  function format(text, layout) {
    if (!/\d:\d/.test(text)) return text;
    const parts = clauses(text);
    const rows = [];
    let title = "", note = "";
    if (layout) {
      ({title, note} = layout);
      rows.push(...layout.rows);
    } else {
      for (const [i, part] of parts.entries()) {
        const entry = row(part.text);
        if (!entry) {
          note = parts.slice(i).map(p => p.text + p.end).join("");
          break;
        }
        rows.push(entry);
      }
    }
    if (!rows.length) {
      // Prose, event times and directions are not opening schedules.
      if (parts.length === 1) return keepTimes(text);
      note = parts.slice(1).map(p => p.text + p.end).join("");
      return keepTimes(parts[0].text) + '<span class="access-note">' + keepTimes(note) + '</span>';
    }
    return `<span class="visit-hours">
      ${title ? `<span class="hours-title">${title}</span>` : ""}
      ${rows.map(([days,times,extra]) => `<span class="hours-row"><span>${days}</span><strong>${keepTimes(times)}</strong>
        ${extra ? `<small>${keepTimes(extra)}</small>` : ""}</span>`).join("")}
    </span>${note ? `<span class="access-note">${keepTimes(note)}</span>` : ""}`;
  }
  return {format};
})();

const Visit = x => {
  const { guideProse, esc, a, gm, full, by, doBy, musBy, cover, chevron, metres, hrs, planBtn, DP, nice, pic, zid, doCard, musCard, placeCard } = x;
  const G = id => typeof GUIDE == "undefined" ? null : GUIDE[id], ONE_ = id => typeof ONE == "undefined" ? null : ONE[id], SI = id => typeof SIGHT == "undefined" ? null : SIGHT[id];
  // who, when, made of; and what the makers wanted
  const historyText = v => v ? `
    ${v.story?.length ? `<h2>The story</h2><div class="guide-prose">${guideProse(v.story)}</div>` : ""}
    ${v.intent ? `<h2>The idea behind it</h2><div class="guide-prose">${guideProse([v.intent])}</div>` : ""}` : "";
  const href = GuideEdition.sightHref;
  const at = h => { const m = /^sight-([a-z-]+)-(\d+)$/.exec(h), s = m && by[m[1]] && G(m[1])?.sights[+m[2]]; return s ? { p: by[m[1]], i: +m[2], s } : null; };
  // the days of the plan when you are there
  const inPlan = test => Plan.days.map((d, i) => test(i) ? `<a href="#day-${i}">${esc(Plan.label(Plan.date(i)))}</a>` : 0).filter(Boolean).join(" · ");
  const factIcons = {
    Time:"clock", Effort:"walk", Altitude:"peak", Booking:"ticket",
    Price:"money", Admission:"ticket", Entry:"ticket", Access:"hours", Open:"hours"
  };
  function visitFact([key, value, layout]) {
    const icon = factIcons[key];
    const short = ["Time","Effort","Altitude","Booking"].includes(key);
    const content = key === "Open" || key === "Access" ? VisitHours.format(value, layout) : value;
    return `<div class="${short ? "visit-stat" : "visit-detail"}${key === "Altitude" ? " visit-altitude" : ""}">
      <dt title="${esc(key)}">${icon ? ico(icon) : ""}<span${icon ? ' class="sr"' : ""}>${esc(key)}</span></dt>
      <dd>${content}</dd></div>`;
  }
  // Some tours start outside the destination or leave the pickup to the operator.
  // Search for a place, never for the pickup instructions or a guessed address.
  const departures = {
    "cocora-loop":"Plaza de Bolívar, Salento",
    penol:"Terminal del Norte, Medellín", "camino-real":"Calle 1a y Carrera 10, Barichara",
    "chicamocha-hike":"Los Santos, Santander", palenque:"Cartagena",
    "lost-city":"Santa Marta", "guatavita-lake":"Bogotá", "pink-dolphins":"Puerto Nariño",
    "providencia-reef":"Isla de Providencia", "cotopaxi-refuge":"Quito",
    "quilotoa-loop":"Terminal Terrestre, Latacunga", "quilotoa-day":"Quito",
    "ingapirca-trip":"Cuenca"
  };
  function meetingPoint(d, p, mapUrl) {
    const city = {"salmona-tour":"Bogotá", "amazon-night":"Leticia"}[d[0]];
    const place = city || d[10];
    const start = city || departures[d[0]];
    const query = start ? start + ", " + p.c : ACTIVITY_MAP[d[0]] || place + ", " + full(p);
    const link = a(mapUrl || gm(query),
      esc(place) + '<span class="sr"> on Google Maps</span>' + ico("outbound"), "visit-map");
    if (!city) return link;
    const instruction = d[0] === "salmona-tour" && d[11] ? a(d[11], esc(d[10]) + ico("outbound")) : esc(d[10]);
    return `<span class="meeting-instruction">${instruction}</span>${link}`;
  }
  // An activity has a meeting point and a price, each with its own action.
  function tourOverview(d, p, mapUrl) {
    const stats = [["Time", hrs(d[4])], ["Effort", ["", "Easy", "Moderate", "Hard"][d[5]]],
      ["Altitude", metres(ALT[p.id])], ["Booking", d[8] ? "Book ahead" : "Just turn up"]];
    const plan = inPlan(i => DAY.all[i][3].includes(d[0]));
    return `<div class="facts visit-overview">
      <div class="tour-summary">
        <dl class="tour-stats">${stats.map(visitFact).join("")}</dl>
        ${planActions(plan, "do:" + d[0], d[1])}
        <dl class="tour-details">
          <div><dt>${ico("money")}Price</dt>
            <dd>${d[11] && d[0] !== "salmona-tour" ? a(d[11], esc(d[7]) + '<span class="sr"> · View details</span>' + ico("outbound")) : esc(d[7])}</dd></div>
          <div><dt>${ico("pin")}Meeting point</dt><dd class="meeting-place">${meetingPoint(d, p, mapUrl)}</dd></div>
        </dl>
      </div>
    </div>`;
  }
  function planActions(plan, ref, name) {
    if (!plan && !ref) return "";
    return `<div class="visit-plan">
      ${plan ? `<div class="visit-dates" title="In your plan">${ico("today")}<span class="sr">In your plan</span>${plan}</div>` : ""}
      ${ref ? planBtn(ref, name, plan ? "plus" : "calendarPlus") : ""}
    </div>`;
  }
  function creditText(text) {
    // Keep compound names intact. Separate attributed later work or collaborators.
    const split = text.search(/; |, (?:with |led by |according to |as her |electrician)| under mayors /);
    if (split < 0) return esc(text);
    const note = text.slice(split).replace(/^[;,]? /, "");
    return esc(text.slice(0, split)) + `<span class="credit-note">${esc(note)}</span>`;
  }
  // Simple dates read as one line: Designed 2004 · Built 2005–2008 · Opened …
  function projectFact([key, text], credit = false) {
    if (key === "Built") {
      const dates = text.split("; ").map(s => s.match(/^(?:(Designed|built|opened) )?((?:from |(?:\d{1,2} )?[A-Z][a-z]+ )?\d{4}(?:–\d{4}| to \d{4})?)$/i));
      if (dates.every(Boolean)) {
        return `<div class="record-dates"><dt class="sr">Project dates</dt><dd>${dates.map(([,event = "Built", date]) =>
          `<span>${event[0].toUpperCase() + event.slice(1)} <b>${esc(date)}</b></span>`
        ).join(" ")}</dd></div>`;
      }
    }
    const label = key === "Architect" && text.includes(" and ") ? "Architects" : key;
    return `<div${credit ? ' class="record-credit"' : ""}><dt>${esc(label)}</dt><dd>${credit ? creditText(text) : esc(text)}</dd></div>`;
  }
  // The maker and dates lead. Every other fact stays in view below them.
  function projectFacts(facts) {
    if (!facts.length) return "";
    const maker = facts.find(([k]) => ["Architect", "Designed by", "Built by", "Artist", "Founded by"].includes(k));
    const date = facts.find(([k]) => ["Built", "Founded", "Opened"].includes(k));
    const lead = [maker, date].filter(Boolean);
    const rows = [...lead, ...facts.filter(row => !lead.includes(row))];
    return `<dl class="visit-record">${rows.map(row => projectFact(row, row === maker)).join("")}</dl>`;
  }
  function overview({ facts = [], visit, plan, ref, name, links, label, query }) {
    return `<div class="facts visit-overview visit-digest">
      ${projectFacts(facts)}
      <div class="visit-panel">
        <dl class="visit-info">${visit.map(visitFact).join("")}</dl>
        <div class="visit-links">
          ${a(links.map || gm(query), ico("pin") + '<span><span class="map-prefix">Google </span>Maps</span>', "visit-map")}
          ${links.site ? a(links.site, ico("world") + label, "visit-site") : ""}
        </div>
        ${planActions(plan, ref, name)}
      </div>
    </div>`;
  }
  const gallery = (id, n) => { const L = Photos.list(id), c = Math.min(5, L.length - 1); return `<div data-vgal="${esc(id)}" data-n="${esc(n)}">${c > 0 ? `<div class="vgal v${c}">${[...Array(c)].map((_, i) => `<div class="pic" data-ph="${esc(id)}" data-i="${i + 1}" data-list="1" data-credit="1" data-alt="${esc(n)}"></div>`).join("")}</div>` : ""}</div>`; };
  // Illustrations use the same local originals and vector plates as the player.
  // Enlarging a photo is separate from listening to the matching passage.
  const photograph = (key, caption, index = 0) => {
    const photo = GUIDE_PHOTOS[key]?.[index];
    if (!photo) return "";
    return `<figure class="study-photo">
      <div class="pic has" data-ph="${esc(key)}" data-i="${index}" data-study-photo data-done="1" data-alt="${esc(caption)}">
        <img loading="lazy" decoding="async" src="${esc(photo[0])}" alt="${esc(caption)}">
      </div>
      <figcaption>${esc(caption)} <small>${a(photo[2], esc(photo[1]))}</small></figcaption>
    </figure>`;
  };
  const sketch = (key, caption, id) => {
    if (GuidePlates.entries[id]?.study === key) return GuidePlates.render(id);
    return `<figure class="study-sketch">
      <div data-study="${esc(key)}"></div><figcaption>${esc(caption)}</figcaption>
    </figure>`;
  };

  // Pair the written section with its actual recorded passage. A chapter can
  // have several photographs, while some places have only a cover photograph.
  const reading = (kind, id, name, parts, v) => {
    const item = AUDIO[kind + "s"][id];
    const used = new Set([GUIDE_PHOTOS[item.photo || id]?.[0]?.[0]]);
    const tag = kind === "place" ? "h3" : "h2";
    const drawings = GuideArt.cues(item).filter(({plate}) => !plate.photo && (plate.views || plate.strokes));
    const figure = part => {
      if (part.caption === false) return "";
      if (part.photo) {
        const image = photograph(part.photo, part.caption);
        return part.detail ? `<div class="study-pair">${image}${photograph(part.detail, v.look[0])}</div>` : image;
      }
      if (part.drawing) return sketch(part.drawing, part.caption, id);
      const drawing = drawings.find(d => d.ch === part.chapter && (part.paragraph == null || d.index === part.paragraph));
      if (drawing) {
        const {key, plate} = drawing;
        part.paragraph = drawing.index;
        return plate.views ? `<div class="study-pair">${plate.views.map(view => photograph(view.photo, view.label)).join("")}</div>`
          : sketch(key, plate.description, id);
      }
      const chapter = item.chapters[part.chapter];
      for (const cue of chapter?.scenes || []) {
        const scene = AUDIO.scenes[cue.key];
        if (!scene?.photo) continue;
        const src = GUIDE_PHOTOS[scene.photo]?.[scene.index || 0]?.[0];
        if (!src || used.has(src) || (part.paragraph != null && cue.index !== part.paragraph)) continue;
        used.add(src);
        part.paragraph = cue.index;
        return photograph(scene.photo, part.caption || scene.name || scene.sightName, scene.index);
      }
      return "";
    };
    return `<article class="building-reading" aria-label="${esc(name)}">
      ${parts.map(input => {
        const part = {...input};
        const image = figure(part);
        const { heading, chapter, paragraph, related } = part;
        const target = related && GuideLinks.get(related);
        return `<div class="reading-part">
          <div class="reading-text"><${tag}>${esc(heading)}${duration(part.min)}</${tag}>
            <div class="guide-prose">${guideProse(part.text)}</div>
            ${chapter == null ? "" : AudioGuide.passage(kind, id, name, chapter, paragraph, item.chapters[chapter].t === heading ? "Listen" : "")}
            ${part.plans ? `<div class="reading-plans">${part.plans.map(([label, url]) => a(url, esc(label) + " ↗")).join("")}</div>` : ""}
            ${target ? a(target.href, esc(target.title) + " →", "guide-ref") : ""}
          </div>${image}
        </div>`;
      }).join("")}
    </article>`;
  };

  // The final recorded comparison was written for this pair of guides.
  // Use that short passage once, with a direct route to the other article.
  function addComparison(parts, item) {
    const last = item.chapters.at(-1);
    if (last.topic !== "Compare") return;
    const key = last.scenes?.[0]?.key;
    const target = GuideLinks.get(key) || GuideLinks.get(AUDIO.scenes[key]?.photo);
    parts.push({heading:last.t, text:[last.s], chapter:item.chapters.length - 1, related:target?.id});
  }

  const sightReading = (id, name, v) => {
    if (!v || !GuideLinks.get(id) || !AUDIO.sights[id]) return "";
    const notes = EDITORIAL.sights[id];
    if (v.reading) {
      const paragraphs = [...v.story, v.intent];
      return reading("sight", id, name, v.reading.map((part, i) => ({...part, text:[part.text || paragraphs[i]]})), v);
    }
    if (!notes) return "";
    const item = AUDIO.sights[id];
    const parts = [
      {heading:notes.heading, text:[notes.opening], chapter:0},
      {heading:notes.history, text:v.story, chapter:1},
      {heading:notes.focus, text:[v.intent, notes.detail], chapter:2}
    ];
    // A close-up or diagram sometimes belongs to the detail chapter.
    if (item.chapters.length > 4) {
      const detail = item.chapters[3];
      const study = GuideArt.cues(item).some(d => d.ch === 3 && !d.plate.photo);
      if (study || detail.scenes?.some(c => AUDIO.scenes[c.key].photo !== id)) {
        const observation = v.look.find(t => detail.s.includes(t)) || v.look[0];
        parts.push({heading:detail.t, text:[observation], chapter:3});
      }
    }
    addComparison(parts, item);
    return reading("sight", id, name, parts, v);
  };
  const visitReading = (id, name, g) => {
    if (!GuideLinks.get(id) || !AUDIO.visits[id]) return "";
    const notes = EDITORIAL.visits[id];
    if (!notes) return "";
    const parts = [{heading:notes.heading, text:[notes.opening, g.intro[0]], chapter:0}];
    const item = AUDIO.visits[id];
    g.steps.forEach(s => {
      const chapter = item.chapters.findIndex((c,j) => j > 0 && c.t === s.n);
      parts.push({heading:s.n, min:s.min, text:[s.t], chapter:chapter < 0 ? undefined : chapter});
    });
    const last = item.chapters.at(-1);
    const compare = last.topic === "Compare";
    parts.push({heading:notes.focus, text:[notes.detail], chapter:item.chapters.length - (compare ? 2 : 1)});
    addComparison(parts, item);
    return reading("visit", id, name, parts);
  };
  // Fallback for an unpublished guide without a written reading.
  const studies = (id, name, kind = "sight") => {
    const item = typeof AUDIO !== "undefined" && AUDIO[kind + "s"][id];
    if (!item || typeof GuideArt === "undefined") return "";
    const shown = new Set();
    return GuideArt.cues(item).map(({key, plate, ch, index}) => {
      if (shown.has(key) || plate.photo || (!plate.views && !plate.strokes)) return "";
      shown.add(key);
      const illustration = plate.views
        ? `<div class="study-pair">${plate.views.map(view => photograph(view.photo, view.label)).join("")}</div>`
        : sketch(key, plate.description, id);
      return `<div class="reading-study">${illustration}${AudioGuide.passage(kind, id, name, ch, index)}</div>`;
    }).join("");
  };
  const duration = min => min ? `<small>${min < 60 ? min + " min" : Math.floor(min / 60) + " h" + (min % 60 ? " " + min % 60 : "")}</small>` : "";
  const body = o => { const g = o.g; return `<div class="txt vis">${g.intro?.length ? `<div class="guide-prose">${guideProse(g.intro)}</div>` : ""}${o.mid || ""}
${g.steps?.length ? `<h2>${o.steps}</h2><ol class="vst">${g.steps.map((s, i) => `<li><b>${i + 1}</b><div><h3>${esc(s.n)}${duration(s.min)}</h3>${guideProse([s.t])}</div></li>`).join("")}</ol>` : ""}
${g.look?.length ? `<h2>Look closer</h2><ul class="vlk">${g.look.map(t => `<li>${ico("view")}<span>${esc(t)}</span></li>`).join("")}</ul>` : ""}
${g.know?.length ? `<h2>Know before you go</h2><dl class="vkn">${g.know.map(([k, t]) => `<div><dt>${esc(k)}</dt><dd>${guideProse([t])}</dd></div>`).join("")}</dl>` : ""}
${g.short ? `<p class="vsh">${ico("rain")}<span><b>Short of time, or bad weather?</b> ${esc(g.short)}</span></p>` : ""}${g.pair ? `<p class="vsh">${ico("walk")}<span><b>Goes well with</b> ${esc(g.pair)}</span></p>` : ""}
${o.more || ""}${o.local || ""}${g.unsure?.length ? `<p class="vun"><b>Not confirmed:</b> ${esc(g.unsure.join(" "))}</p>` : ""}${g.src?.length ? `<div class="essay-sources"><b>Sources</b><ul>${g.src.map(([t, u]) => `<li>${a(u, esc(t))}</li>`).join("")}</ul></div>` : ""}</div>`; };
  const near = (p, skip) => (G(p.id)?.sights || []).map((s, i) => {
    if (i === skip) return "";
    const id = p.id + "/" + i;
    return `<article class="card nearby-sight">
      <div class="pic z-${zid(p.id)}" data-ph="${s.m && !s.wiki ? s.m : id}">${Art.box("sight", s.kind || "viewpoint", zid(p.id), id)}</div>
      ${x.cardHeading(href(p.id, i), s.n, id)}
      <span class="nearby-meta">${ico(s.kind || "view")}${esc(KW[s.kind] || "Sight")} · ${esc(s.time)}</span>
      <p>${esc(s.lead || /^.*?[.!?](?=\s|$)/.exec(s.t)?.[0] || s.t)}</p>
    </article>`;
  }).filter(Boolean);
  const turn = (S, i, f) => `<nav class="nx" aria-label="Other sights">${[[i - 1, "Sight before"], [i + 1, "Next sight"]].map(([k, t]) => S[k] ? `<a href="${f(k)}"><small>${t}</small><b>${esc(S[k].n)}</b></a>` : "").join("")}</nav>`;

  const KW = { church: "Church", museum: "Museum", square: "Square", street: "Streets", building: "Building", ruin: "Ruins", fort: "Fortress", market: "Market", library: "Library", viewpoint: "Viewpoint", peak: "Peak", volcano: "Volcano", lake: "Lake", river: "River", waterfall: "Waterfall", hotspring: "Hot springs", beach: "Beach", island: "Island", reef: "Reef", forest: "Forest", trail: "Trail", cave: "Underground space", village: "Village", park: "Park", wildlife: "Wildlife", festival: "Festival", workshop: "Workshop", farm: "Farm", monument: "Monument" };
  const sight = ({ p, i, s }) => { const g = G(p.id), id = p.id + "/" + i, ref = `sight:${p.id}/${i}`, w = g.walks.find(w => w.route.some(r => r.n.length > 4 && s.n.includes(r.n))), S = Plan.days.flatMap((d, k) => Plan.steps(k).filter(q => q.r == ref).map(q => [k, q]));
    // Cards carry the short description. Open directly on the full history when available.
    const v = SI(id);
    const edited = GuideEdition.get(id);
    const links = { site:s.url };
    const feature = GuideEdition.article(id,"sight",s.n,links) || sightReading(id, s.n, v);
    const mid = feature ? "" : historyText(v) + studies(id, s.n);
    const G1 = {
      intro: edited || v?.story?.length ? [] : [s.t],
      look: edited ? [] : v?.look?.filter(t => !feature.includes(esc(t))) || [s.look].filter(Boolean),
      unsure: edited ? edited.uncertain : v?.unsure, know: edited ? edited.know : v?.know,
      src: edited ? [] : [...(v?.src || []), ...(s.s || []).map(k => g.src[k]).filter(Boolean)]
        .filter((q, k, L) => L.findIndex(r => r[1] == q[1]) == k)
    };
    const local = `<details class="srcs"><summary>Weather, transport and safety in ${esc(p.n)}</summary>
      <dl class="vkn">${[["Weather", g.climate.t], ["Getting around", g.around], ["Safety", g.safe]]
        .filter(([, text]) => text).map(([label, text]) => `<div><dt>${label}</dt><dd>${guideProse([text])}</dd></div>`).join("")}</dl>
    </details>`;
    const more = S.length ? `<h2>In your plan</h2><ul class="vpl">${S.map(([k, q]) => `<li><a href="#day-${k}">${esc(Plan.label(Plan.date(k)))}, ${q.at}</a><p>${esc(q.t)}</p>${q.why ? `<p class="sub">${esc(q.why)}</p>` : ""}</li>`).join("")}</ul>` : w ? `<h2>On foot</h2><p>It is a stop on the walk “${esc(w.n)}”, ${esc(w.h)}. ${a("#" + p.id, "See the walk")}</p>` : "";
    const visit = edited ? edited.facts.map(([k,t]) => [k,esc(t)]) : [["Time",esc(s.time)],["Price",esc(s.fee)],["Open",esc(s.open)]];
    if (s.schedule) {
      const access = visit.find(([key]) => key === "Access" || key === "Open");
      if (access) access.push({
        title:esc(s.schedule.title || ""), rows:s.schedule.rows.map(row => row.map(esc)), note:esc(s.schedule.note || "")
      });
    }
    visit.push(["Altitude", s.elevation ? "≈ " + metres(s.elevation) : metres(ALT[p.id])]);
    const summary = overview({ facts:v?.facts, visit, ref, name:s.n, links, label:"Website",
      plan:inPlan(k => Plan.steps(k).some(q => q.r == ref)), query:s.q });
    return `${cover(id, s.n, s.lead || `${KW[s.kind] || "A sight"} in ${p.n.replace(/ \(.*\)/, "")}, ${p.c}.`, [s.kind === "museum" ? ["#things", "Things to do"] : ["#guide", "Guide"], ["#" + p.id, p.n]], summary)}<div class="w">${feature || gallery(id, s.n)}${edited ? "" : GuidePlates.render(id, feature || mid)}<div class="visit-notes">${body({ g: G1, more, mid, local })}</div>${turn(g.sights, i, k => href(p.id, k))}</div><section><div class="w"><h2>More to see in ${esc(p.n)}</h2><div class="grid" style="margin-top:18px">${near(p, i).join("")}</div></div></section>`; };

  // Keep the practical route alongside a single reading, including museum aliases.
  const route = (id,g) => {
    const edited = GuideEdition.get(id);
    if (!edited) return null;
    const visit = edited.visits.find(v => v.n === (musBy[id]?.n || doBy[id]?.[1])) || edited.visits[0];
    return {...g, intro:[], look:[], src:[], unsure:edited.uncertain,
      steps:edited.html ? [] : visit ? visit.steps.map(([n,t],i) => ({n,t,min:g.steps?.[i]?.min})) : g.steps,
      know:visit?.notes || edited.know || g.know};
  };
  const activity = d => { const p = by[d[2]], g = ONE_(d[0]) || { intro: [d[9]] };
    const links = { site:d[11] };
    const feature = GuideEdition.article(d[0],"visit",d[1],links) || visitReading(d[0], d[1], g);
    const summary = tourOverview(d, p, links.map);
    return `${cover(d[0], d[1], g.lead || d[3] + " in " + p.n, [["#things", "Things to do"], ["#" + p.id, p.n]], summary)}<div class="w">${feature || gallery(d[0], d[1])}<div class="visit-notes">${body({ g: route(d[0],g) || (feature ? {...g, intro:[], steps:[]} : g), steps: "Step by step", mid: feature ? "" : studies(d[0], d[1], "visit") })}</div></div><section><div class="w"><h2>Also here and nearby</h2><div class="grid" style="margin-top:18px">${DO.filter(o => o != d).map(o => [Math.hypot(by[o[2]].lat - p.lat, by[o[2]].lon - p.lon), o]).sort((q, r) => q[0] - r[0]).slice(0, 3).map(q => doCard(q[1])).join("")}${placeCard(p)}</div></div></section>`; };

  const museum = m => { const p = by[m.p], S = G(m.p)?.sights || [], i = S.findIndex(s => s.m == m.id), s = S[i], ref = `sight:${m.p}/${i}`, g = ONE_(m.id) || { intro: [m.g], look: m.look }, v = i < 0 ? null : SI(m.p + "/" + i);
    const id = v ? m.p + "/" + i : m.id;
    const links = { site:m.src };
    const feature = GuideEdition.article(id,v ? "sight" : "visit",m.n,links) || (v ? sightReading(id, m.n, v) : visitReading(m.id, m.n, g));
    const visit = [["Time", esc(m.time)], ["Entry", esc(m.fee)], ["Open", esc(m.open)], ["Altitude", metres(ALT[m.p])]];
    if (!m.src) visit.push(["Source", "Not checked online"]);
    const summary = overview({ facts:v?.facts, visit, ref:i < 0 ? null : ref, name:m.n, links, label:"Hours and price",
      plan:i < 0 ? "" : inPlan(k => Plan.steps(k).some(q => q.r == ref)), query:m.n + ", " + full(p) });
    return `${cover(m.id, m.n, g.lead || m.one, [["#things", "Things to do"], ["#museums", "Museums"], ["#" + p.id, p.n]], summary)}<div class="w">${feature || gallery(m.id, m.n)}<div class="visit-notes">${body({ g: route(m.id,g) || (feature ? {...g, intro:[], steps:v ? g.steps : []} : g), steps: "Room by room", mid: feature ? "" : historyText(v) + (studies(m.id, m.n, "visit") || studies(m.p + "/" + i, m.n)) })}</div></div><section><div class="w"><h2>More in ${esc(p.n)}</h2><div class="grid" style="margin-top:18px">${near(p, i).slice(0, 7).join("") || MUSEUMS.filter(o => o.p == m.p && o != m).slice(0, 3).map(musCard).join("")}${placeCard(p)}</div></div></section>`; };

  // Place pages share the illustrations but have a separate photo gallery.
  const mount = (h, main) => {
    GuideEdition.mountFigures(main);
    for (const host of main.querySelectorAll(".building-reading [data-study]:empty,.reading-study [data-study]:empty")) {
      GuideArt.mount(host, GuideArt.plates[host.dataset.study]).draw(1);
    }
    const v = at(h), d = doBy[h], m = musBy[h];
    if (!v && !d && !m) return;
    const id = v ? v.p.id + "/" + v.i : h, p = v ? v.p : by[d ? d[2] : m.p], n = v ? v.s.n : d ? d[1] : m.n, wiki = [...(v?.s.wiki || []), ...(ONE_(h)?.wiki || [])];
    if (!main.querySelector("[data-vgal]")) return;
    Photos.plenty(id, { pages: wiki, name: n, town: p.n.replace(/ \(.*\)/, "") }).then(ok => { const g = main.querySelector("[data-vgal]"); if (ok && g?.dataset.vgal == id) { g.outerHTML = gallery(id, n); Photos.fill(main); Shots.arm(main); } }); };
  return { sight, activity, museum, at, href, mount, reading };
};
