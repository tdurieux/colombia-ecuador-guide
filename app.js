{
const VER = (document.currentScript?.src.match(/\?v=\d+/) || [""])[0]; // the same version for the files loaded later
const $ = i => document.getElementById(i), main = $("main"), enc = encodeURIComponent;
const by = Object.fromEntries(PLACES.map(p => [p.id, p])), musBy = Object.fromEntries(MUSEUMS.map(m => [m.id, m])), doBy = Object.fromEntries(DO.map(d => [d[0], d])), eatBy = Object.fromEntries(EAT.map(e => [e[0], e]));
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt() + ";");
const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const full = p => p.n.replace(/ \(.*\)/, "") + ", " + p.c;
const gm = q => "https://www.google.com/maps/search/?api=1&query=" + enc(q);
const a = (u, t, c) => u ? `<a href="${esc(u)}"${ext(u)}${c ? ` class="${c}"` : ""}>${t}</a>` : t;
const day = s => new Date(s + "T12:00");
const dateFormats = new Map();
const nice = (s, options = { day: "numeric", month: "long" }) => {
  const key = JSON.stringify(options);
  if (!dateFormats.has(key)) dateFormats.set(key, new Intl.DateTimeFormat("en-GB", options));
  return dateFormats.get(key).format(day(s));
};
const iso = (d = new Date) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
const saved = new Set(store.get("saved", [])), done = new Set(store.get("done", []));
const st = { q: "", find: "", where: "all", musT: "all", eatL: "0", stayL: "0", trip: ROUTES[store.get("trip2", "all")] ? store.get("trip2", "all") : "all", type: "All", len: "any", eff: "0", city: "all", kind: "all", savedOnly: "", order: "trip", mus: "all", eat: "all", stay: "all", eatT: "all", stayT: "all", eatR: "", eatF: "", stayR: "", b: { trip: "all", people: 2, room: 90, food: 35, hop: 80, extra: 10, rate: 3300 } };
const framed = (() => { try { return self !== top; } catch { return true; } })();

if (framed) document.documentElement.classList.add("framed");

/* pieces */
// A picture box. Until its photo loads it shows the altitude on the colour of its climate band.
// With map = true (one per page) it shows a close-up of the map instead.
const home = id => by[id] ? id : by[id.split("/")[0]] ? id.split("/")[0] : doBy[id]?.[2] || musBy[id]?.p || "bogota";
const zid = h => zoneOf(h).id, label = h => ALT[h] < 100 ? "Sea level" : ALT[h].toLocaleString("en-US") + " m";
// places have their own drawing in art/, sights and activities get one by kind
const draw1 = id => by[id] ? `<img class="ar" src="art/${id}.svg" alt="" loading="lazy" width="600" height="400">` : Art.box("sight", id.includes("/") ? GUIDE[id.split("/")[0]]?.sights[+id.split("/")[1]]?.kind || "viewpoint" : KIND[id] || (musBy[id] ? "museum" : "viewpoint"), zid(home(id)), id);
const pic = (id, _, o = "", badge = 1) => { const h = home(id); return `<div class="pic z-${zid(h)}" data-ph="${id}" ${o}>${draw1(id)}${badge ? `<b class="alt">${label(h)}</b>` : ""}</div>`; };
// A chapter keeps the drawing of its place until its own photo is there: the sights in the guide load later.
const chapterPic = (place, photo) => pic(place, 0, "", 0).replace(`data-ph="${place}"`, `data-ph="${photo}"`);
const picE = (set, e, inCard = false) => {
  const key = "venue/" + e[0], photos = Photos.get(key);
  const [type, icon] = (set === "eat" ? EATS : STAYS)[e[6].type];
  const badge = inCard ? "" : `<span class="bdg">${ico(icon)}${esc(type)}</span>`;
  if (!photos.length) return `<div class="pic z-${zid(e[1])}">${Art.box(set, e[6].type, zid(e[1]), e[0])}${badge}</div>`;
  const captioned = photos.some(p => p[4] !== "hotel");
  return `<div class="venue-pair">${photos.map((p, i) => {
    const label = Photos.venueLabel(p[4]);
    return `<figure><div class="pic" data-ph="${esc(key)}" data-i="${i}" data-alt="${esc(e[0])} · ${label}">${i ? badge : ""}</div>
      ${captioned && (!inCard || p[4] === "example" || p[4] === "area") ? `<figcaption class="venue-note ${p[4]}">${label}</figcaption>` : ""}</figure>`;
  }).join("")}</div>`;

};
const band = id => { const z = zoneOf(home(id)); return `<span class="al z-${z.id}">${metres(ALT[home(id)] ?? 0)}</span>`; };
const heart = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21S3 15 3 8.5A5 5 0 0 1 12 5.600 5 5 0 0 1 21 8.500C21 15 12 21 12 21Z"/></svg>`;
const sv = (id, n) => `<button type="button" class="sv" data-s="${id}" aria-pressed="${saved.has(id)}" aria-label="Save ${esc(n)}">${heart}</button>`;
const eff = n => `<span class="eff" role="img" aria-label="Effort ${n} of 3">${[1, 2, 3].map(i => `<i class="${i <= n ? "on" : ""}"></i>`).join("")}</span>`;
const hrs = h => h >= 48 ? Math.round(h / 24) + " days" : h >= 7 ? "Full day" : h + (h == 1 ? " hour" : " hours");
const spans = (L, month = "long") => { const o = [], fmt = t => nice(t, { day: "numeric", month }); L.forEach(t => { const l = o.at(-1); if (l && day(t) - day(l[1]) < 9e7) l[1] = t; else o.push([t, t]); }); return o.map(([x, y]) => x == y ? fmt(x) : x.slice(0, 7) == y.slice(0, 7) ? `${day(x).getDate()}–${fmt(y)}` : `${fmt(x)} – ${fmt(y)}`).join(", "); };
const whenOf = p => { if (!Plan.changed()) return p.when; const L = Plan.days.map((d, i) => d.p == p.id || d.h == p.id ? Plan.date(i) : 0).filter(Boolean); return L.length ? spans(L) : "Not in your plan"; };
const tagIco = p => p.k.map(k => `<span title="${k}">${ico(k)}</span>`).join("");
function audioLink(id, mode = "") {
  if (typeof AUDIO === "undefined" || typeof GUIDE === "undefined") return "";
  const visit = AUDIO.visits?.[id];
  if (visit) return AudioGuide.link("visit", id, visit.title, mode);
  if (by[id] && !AUDIO.places?.[id]) return "";
  if (by[id]) return AudioGuide.link("place", id, by[id].n, mode);
  const museum = musBy[id];
  const [place, index] = museum
    ? [museum.p, GUIDE[museum.p].sights.findIndex(s => s.m === id)] : id.split("/");
  const sight = GUIDE[place]?.sights[index];
  return sight && AUDIO.sights[place + "/" + index] ? AudioGuide.link("sight", place + "/" + index, sight.n, mode) : "";
}

const cardHeading = (href, title, id) => `<div class="card-heading"><h3>${a(href, esc(title))}</h3>${audioLink(id)}</div>`;
const placeCard = p => `<article class="card">${pic(p.id)}${sv(p.id, p.n)}${cardHeading("#" + p.id, p.n, p.id)}<p>${esc(p.one)}</p><p class="m"><span class="tis">${tagIco(p)}</span>${esc(whenOf(p))}</p></article>`;
const planBtn = (ref, n, icon = "plus") => `<button type="button" class="padd" data-plan="${esc(ref)}" aria-label="Add to a day: ${esc(n)}">${ico(icon)}Add to a day</button>`;
const doCard = d => { const p = by[d[2]]; return `<article class="card">${pic(d[0], 0, `data-fb="${d[2]}"`)}${d[8] ? '<span class="tag">Book ahead</span>' : ""}${sv(d[0], d[1])}${cardHeading("#" + d[0], d[1], d[0])}<p>${esc(p.n)} · ${d[3]}</p><p class="m"><span class="tis">${ico(TYPES[d[3]] || "do")}</span>${hrs(d[4])} · ${eff(d[5])} · ${esc(d[7])}</p></article>`; };
const musCard = m => `<article class="card">${pic(m.id, 0, `data-fb="${m.p}"`)}${sv(m.id, m.n)}${cardHeading("#" + m.id, m.n, m.id)}<p>${esc(m.one)}</p><p class="m"><span class="tis">${ico(KIND[m.id] || "museum")}</span>${esc(by[m.p].n)} · ${esc(m.fee)}</p></article>`;
const TYPES = { Architecture: "arch", Culture: "culture", Views: "view", Hike: "hike", Food: "eat", Relax: "relax", Festival: "party", Sea: "sea", Wildlife: "wildlife" };
// Editorial sources can cover a whole region. Only use a venue's own page or listing for its name.
const venueUrl = e => e[6].web || (isRental(e) ? e[5] : gm(e[6].q));
const menuLink = e => e?.[6].menu ? a(e[6].menu, ico("source") + `Menu<span class="sr"> of ${esc(e[0])}</span>` + (e[6].menuNote ? ` <small>(${esc(e[6].menuNote)})</small>` : ""), "lnkc") : "";
const BOOKED = STAY.filter(e => e[6].booked);
const bookedOn = (id, date) => BOOKED.find(e => e[1] === id && date >= e[6].booked[0] && date < e[6].booked[1]);
// The dates a place still needs a bed for.
const openStays = (p, route) => staysFor(p, route).filter(([start]) => !bookedOn(p.id, start));
const isRental = e => e[5]?.startsWith("https://www.airbnb.com/rooms/");
const availability = (e, n = openStays(by[e[1]])[0]) => {
  if (isRental(e)) return e[5] + (n ? `?check_in=${n[0]}&check_out=${n[1]}&adults=${n[2]}` : "");
  if (e[5]?.startsWith("https://www.booking.com/hotel/")) return e[5].split("?")[0] + stayQ(n).replace(/^&/, "?");
  return "https://www.booking.com/searchresults.html?ss=" + enc(e[6].q) + stayQ(n);
};
const photoSearch = q => "https://www.google.com/search?udm=2&q=" + enc(q);
const priceLevel = level => level ? `<b class="price-level" aria-label="Price level ${level} of 4">${"$".repeat(level)}<i>${"$".repeat(4 - level)}</i></b>` : "";
const stayRates = e => {
  const [name, id, , , rate, source, { booked, level }] = e;
  const provider = isRental(e) ? "Airbnb" : "Booking.com";
  const dates = booked ? [booked] : openStays(by[id]);
  const link = stay => {
    const url = booked ? source : availability(e, stay);
    const label = stay ? stayDates(...stay) : "Check rates";
    const hint = `${booked ? "Booked" : "Check availability"} on ${provider} for ${name}${stay ? ", " + label : ""}${stay?.[2] ? ", " + stay[2] + " guests" : ""}`;
    return `<a href="${esc(url)}"${ext(url)} title="${esc(hint)}" aria-label="${esc(hint)}">${booked ? "Booked · " : ""}${label}${ico("outbound")}</a>`;
  };
  return `<p class="stay-rates">${ico(booked ? "check" : "stay")}<span>${dates.length ? dates.map(link).join("") : link()}${rate ? `<b>${esc(rate)}</b>` : priceLevel(level)}</span></p>`;
};
const foodActions = (name, x) => {
  const menuLabel = esc(`Menu for ${name}${x.menuNote ? " (" + x.menuNote + ")" : ""}`);
  return `<div class="food-actions">
    ${x.menu ? `<a class="food-menu" href="${esc(x.menu)}"${ext(x.menu)} title="${menuLabel}" aria-label="${menuLabel}">${ico("source")}</a>` : ""}
    <button type="button" class="food-plan" data-plan="eat:${esc(name)}" title="Add to a day" aria-label="Add to a day: ${esc(name)}">${ico("calendarPlus")}</button>
  </div>`;
};
const venueCard = (set, e) => {
  const [name, id, , , , source, x] = e, food = set === "eat";
  const description = food ? e[2] : e[3], tip = food ? e[3] : x.tip;
  const notes = [tip, x.old && "Not checked again in December 2026."].filter(Boolean).join(" ");
  const timed = food && /\d:\d\d|\b(open|opens|closed|closes|hours|daily|weekdays?|weekends?|mon(day)?|tue(sday)?|wed(nesday)?|thu(rsday)?|fri(day)?|sat(urday)?|sun(day)?)\b/i.test(tip);
  const map = gm(x.q);
  const address = a(map, ico("pin") + `<span><span class="sr">Map of ${esc(name)}, </span>${esc(x.area || Profile.short(by[id].n))}</span>`);
  const url = venueUrl(e);
  const citation = source && source !== url
    ? `<a class="venue-source" href="${esc(source)}"${ext(source)} title="Source" aria-label="Source for ${esc(name)}">${ico("source")}</a>` : "";
  const [category, icon] = (food ? EATS : STAYS)[x.type], photosUrl = photoSearch(x.q);
  const prose = esc(description.trimEnd());
  return `<article class="fc ${food ? "food-card" : "stay-card"}" data-place="${id}" data-type="${x.type}" data-price="${venuePrice(set, e)}">
    <div class="venue-media">
      ${picE(set, e, true)}
      <div class="venue-meta">
        <span>${ico(icon)}${esc(category)}${x.rare ? `<span class="rare" title="Worth a detour">${ico("star")}<span class="sr">Worth a detour</span></span>` : ""}</span>
        ${x.friend ? `<span class="friend-tag">${ico("heart")}Friends’ pick</span>` : ""}
        <a class="more-photos" href="${esc(photosUrl)}"${ext(photosUrl)} aria-label="More photos of ${esc(name)}" title="More photos">${ico("photo")}<span>Photos</span></a>
      </div>
    </div>
    <div class="fb">
      <div class="venue-title">
        <h3>${a(url, esc(name) + (url !== map ? ico("outbound") : ""))}</h3>
        ${food ? foodActions(name, x) : ""}
      </div>
      <div class="venue-details">
        <p class="fm">${address}${food ? priceLevel(e[4]) : ""}</p>
        ${!food ? stayRates(e) : x.dish ? `<p class="fd">${ico("eat")}<span><span class="sr">What to order: </span>${esc(x.dish)}</span></p>` : ""}
        ${notes ? `<p class="ft">${ico(timed ? "clock" : "info")}${esc(notes)}</p>` : ""}
        <p>${citation ? prose.replace(/\S+$/, word => `<span class="cited-word">${word} ${citation}</span>`) : prose}</p>
      </div>
    </div>
  </article>`;
};
// Show the booked stay and the dining plan's venues before other recommendations.
const plannedMeals = new Set(Object.values(PICKS).flatMap(plan => plan.list.map(meal => eatBy[meal[3]]).filter(Boolean)));
const venueOrder = (p, q) => Number(!!q[6].friend) - Number(!!p[6].friend)
  || Number(!!q[6].booked) - Number(!!p[6].booked)
  || Number(plannedMeals.has(q)) - Number(plannedMeals.has(p))
  || (q[6].rare || 0) - (p[6].rare || 0);
const venuePrice = (set, e) => set === "eat" ? e[4] : e[6].level || 0;
function venueFilters(set, entries) {
  const types = set === "eat" ? EATS : STAYS;
  const counts = new Map();
  entries.forEach(e => counts.set(e[6].type, (counts.get(e[6].type) || 0) + 1));
  const options = Object.keys(types).filter(k => counts.has(k))
    .map(k => `<option value="${k}">${esc(types[k][0])} (${counts.get(k)})</option>`).join("");
  const levels = [...new Set(entries.map(e => venuePrice(set, e)))].filter(Boolean).sort();
  const prices = levels.map(n => `<option value="${n}">${n === 1 ? "$ only" : "Up to " + "$".repeat(n)}</option>`).join("");
  return `${counts.size > 1 ? `<select data-category aria-label="${set === "eat" ? "Restaurant" : "Accommodation"} type"><option value="">All types</option>${options}</select>` : ""}
    ${levels.length > 1 ? `<select data-price-limit aria-label="Maximum price level"><option value="">Any price</option>${prices}</select>` : ""}`;
}

function venueList(set, entries, local = true) {
  if (!entries.length) return "";
  const city = entries[0][1], id = `venues-${set}-${city}`;
  const label = set === "eat" ? "restaurants" : "stays";
  const name = `${label} in ${esc(by[city].n)}`;
  const controls = entries.length > 1 ? `<div class="venue-tools">
    ${local && entries.length > 2 ? venueFilters(set, entries) : ""}
    <output aria-label="Visible ${name}"></output>
    <div class="venue-nav">
      <button type="button" data-step="-1" aria-controls="${id}" aria-label="Previous ${name}" disabled>${chevron}</button>
      <button type="button" data-step="1" aria-controls="${id}" aria-label="Next ${name}">${chevron}</button>
      <button type="button" data-grid aria-pressed="false" aria-controls="${id}" aria-label="Grid view for ${name}" title="Grid view">
        <svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/></svg>
      </button>
    </div>
  </div>` : "";
  return `<venue-shelf>${controls}
    <div class="fgrid" id="${id}" role="group" aria-label="${name}">${entries.map(e => venueCard(set, e)).join("")}</div>
    ${local ? `<div class="venue-empty" hidden>No matches. <button type="button" data-reset>Clear filters</button></div>` : ""}
  </venue-shelf>`;
}

// Shelves can arrive with the article or in a later batch of guide results.
// Keep the original cards in order so map pins and open galleries stay linked.
customElements.define("venue-shelf", class extends HTMLElement {
  connectedCallback() {
    this.grid = this.querySelector(".fgrid");
    this.tools = this.querySelector(".venue-tools");
    if (!this.tools) return;
    this.cards = [...this.grid.children];
    this.matchesCount = this.cards.length;
    this.prev = this.querySelector('[data-step="-1"]');
    this.next = this.querySelector('[data-step="1"]');
    this.output = this.querySelector("output");
    // The first layout changes the height of the observed grid by several
    // screens. Set its column count before observers and scroll restoration.
    this.layout();
    this.resize = new ResizeObserver(() => {
      if (this.grid.clientWidth !== this.layoutWidth) {
        cancelAnimationFrame(this.resizeFrame);
        this.resizeFrame = requestAnimationFrame(() => this.layout());
      }
    });
    this.resize.observe(this.grid);
    this.grid.onscroll = () => this.updatePosition();
    this.tools.onclick = event => {
      const button = event.target.closest("button");
      if (!button) return;
      if (button.hasAttribute("data-grid")) {
        const expanded = this.classList.toggle("show-grid");
        button.setAttribute("aria-pressed", expanded);
        button.title = expanded ? "Horizontal view" : "Grid view";
        this.layout();
      } else {
        const index = Math.round(this.grid.scrollLeft / this.stride) + Number(button.dataset.step);
        this.grid.scrollTo({ left: index * this.stride, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      }
    };
    this.tools.onchange = () => this.filterCards();
    const reset = this.querySelector("[data-reset]");
    if (reset) reset.onclick = () => {
      this.tools.querySelectorAll("select").forEach(s => s.value = "");
      this.filterCards();
      this.tools.querySelector("select").focus();
    };
  }
  disconnectedCallback() { this.resize?.disconnect(); cancelAnimationFrame(this.resizeFrame); }
  filterCards() {
    const kind = this.querySelector("[data-category]")?.value;
    const limit = Number(this.tools.querySelector("[data-price-limit]")?.value || 0);
    this.matchesCount = 0;
    for (const card of this.cards) {
      const { type, price } = card.dataset;
      card.hidden = !!((kind && type !== kind) || (limit && !(price > 0 && price <= limit)));
      if (!card.hidden) this.matchesCount++;
    }
    this.querySelector(".venue-empty").hidden = !!this.matchesCount;
    this.grid.scrollLeft = 0;
    this.layout();
  }
  layout() {
    const width = this.grid.clientWidth;
    if (!width) return;
    this.layoutWidth = width;
    this.perView = width >= 944 ? 3 : width >= 622 ? 2 : 1;
    const more = this.matchesCount > this.perView;
    this.classList.toggle("has-more", more);
    this.tools.hidden = !more && !this.tools.querySelector("select");
    this.sliding = more && !this.classList.contains("show-grid");
    if (this.sliding) {
      const first = this.grid.querySelector(".fc:not([hidden])");
      this.stride = first.getBoundingClientRect().width + parseFloat(getComputedStyle(this.grid).columnGap);
    }
    this.updatePosition();
  }
  updatePosition() {
    let text = this.matchesCount === 1 ? "1 result" : `${this.matchesCount} results`;
    if (this.sliding) {
      const left = this.grid.scrollLeft;
      const start = Math.max(0, Math.min(this.matchesCount - this.perView, Math.round(left / this.stride)));
      const range = this.perView === 1 ? start + 1 : `${start + 1}–${start + this.perView}`;
      text = `${range} / ${this.matchesCount}`;
      this.prev.disabled = left < 1;
      this.next.disabled = left + this.grid.clientWidth >= this.grid.scrollWidth - 1;
    }
    if (this.output.value !== text) this.output.value = text;
  }
});
// A change of party size also starts a new booking, even at the same hotel.
const staysFor = (p, route = "all") => {
  const stays = [], rows = DAY[route] || DAY.all;
  rows.forEach(([start, , hotel], i) => {
    if (hotel !== p.id) return;
    const guests = sleepersOn(start);
    const end = rows[i + 1]?.[0] || Plan.date(i + 1);
    const last = stays.at(-1);
    // Someone joining stays in the same booking.
    if (last && last[1] === start && last[2] <= guests) { last[1] = end; last[2] = guests; }
    else stays.push([start, end, guests]);
  });
  return stays;
};
const nights = p => staysFor(p)[0];
const stayDates = (start, end) => { const short = { day: "numeric", month: "short" }; return `${start.slice(0, 7) === end.slice(0, 7) ? day(start).getDate() : nice(start, short)}–${nice(end, short)}`; };
const stayQ = n => n ? `&checkin=${n[0]}&checkout=${n[1]}&group_adults=${n[2]}&no_rooms=${Math.ceil(n[2] / 2)}` : "";
const friendLi = ([name, note, link]) => `<li><b>${link ? a(/^(#|https:)/.test(link) ? link : gm(link), esc(name)) : esc(name)}</b>${note ? `<small>${esc(note)}</small>` : ""}</li>`;
const picks = id => {
  const plan = PICKS[id];
  if (!plan) return "";
  const days = [];
  for (const [date, meal, people, name, area, why, check, links] of plan.list) {
    const last = days.at(-1);
    if (last?.date !== date || last.people !== people) days.push({ date, people, meals: [] });
    const e = eatBy[name], x = e?.[6];
    const map = x ? gm(x.q) : /\d/.test(area) ? gm(`${name}, ${area.split(",")[0]}, ${full(by[id])}`) : "";
    const title = x?.web ? a(x.web, esc(name) + ico("outbound")) : esc(name);
    const actions = x?.menu ? [["Menu", x.menu], ...links] : links;
    const html = `<li class="pick-meal">
      <div class="pick-venue">
        <span class="pick-label">${esc(meal)}</span>
        <h4>${title}${x?.friend ? `<span class="pick-friend" title="Friends’ pick">${ico("heart")}<span class="sr">Friends’ pick</span></span>` : ""}</h4>
        ${map ? a(map, ico("pin") + `<span><span class="sr">Map of ${esc(name)}, </span>${esc(area)}</span>`, "pick-location") : `<span class="pick-location">${esc(area)}</span>`}
      </div>
      <div class="pick-copy">
        <p>${esc(why)}</p>
        ${check ? `<p class="pick-note">${esc(check)}</p>` : ""}
        ${actions.length ? `<div class="pick-links">${actions.map(([label, url]) => a(url, esc(label) + `<span class="sr"> for ${esc(name)}</span>` + ico("outbound"))).join("")}</div>` : ""}
      </div>
    </li>`;
    days.at(-1).meals.push(html);
  }
  const range = stayDates(days[0].date, days.at(-1).date);
  return `<details class="picks">
    <summary><strong>${esc(plan.title)}</strong><span>${range} · ${plan.list.length} meals</span>${chevron}</summary>
    <p class="pick-intro">${esc(plan.about)}</p>
    <ol>${days.map(({ date, people, meals }) => `<li class="pick-day">
      <div class="pick-when"><time datetime="${date}">${nice(date, { weekday: "short", day: "numeric", month: "short" })}</time><span>${people} people</span></div>
      <ol>${meals.join("")}</ol>
    </li>`).join("")}</ol>
    <p class="pick-foot">${ico("info")}<span>${esc(plan.closed)}</span></p>
  </details>`;
};
const guideLi = g => `<li><b>${a(g[3], esc(g[0]))}</b><small>${esc(g[2])}</small></li>`;
const book = p => {
  const stays = staysFor(p);
  if (!stays.length) return "";
  return `<ul class="stay-searches">${stays.map(stay => {
    const [start, end, guests] = stay;
    const dates = stayDates(start, end), ours = bookedOn(p.id, start);
    if (ours) return `<li class="ours"><div><b>${dates}</b><span>${guests} guests</span></div><span>${ico("check")}Booked</span>${a(ours[5], esc(ours[0].replace(/ \(.*/, "")) + ico("outbound"))}</li>`;
    const link = (url, name) => a(url, `${name}${ico("outbound")}<span class="sr"> for ${esc(p.n)}, ${dates}, ${guests} guests</span>`);
    return `<li>
      <div><b>${dates}</b><span>${guests} guests</span></div>
      ${link(`https://www.airbnb.com/s/${enc(full(p).replace(/, /g, "--"))}/homes?checkin=${start}&checkout=${end}&adults=${guests}`, "Airbnb")}
      ${link(`https://www.booking.com/searchresults.html?ss=${enc(full(p))}${stayQ(stay)}`, "Booking.com")}
    </li>`;
  }).join("")}</ul>`;
};
const chips = (k, o, ic) => `<div class="row sc">${Object.entries(o).map(([v, t]) => `<button type="button" class="chip" data-k="${k}" data-v="${esc(v)}" aria-pressed="${st[k] == v}">${ic?.[v] ? ico(ic[v]) : ""}${esc(t)}</button>`).join("")}</div>`;
const sel = (k, label, o) => `<select id="f-${k}" data-k="${k}" aria-label="${label}">${Object.entries(o).map(([v, t]) => { const o = (v, t) => `<option value="${esc(v)}"${st[k] == v ? " selected" : ""}>${esc(t)}</option>`; return typeof t == "object" ? `<optgroup label="${esc(v)}">${Object.entries(t).map(q => o(...q)).join("")}</optgroup>` : o(v, t); }).join("")}</select>`;
const cities = L => Object.fromEntries([["all", "All cities"], ...PLACES.filter(p => L.some(e => (e.p || e) == p.id)).map(p => [p.id, p.n])]);
const crumb = (...l) => `<p class="crumb">${l.map(([h, t]) => a(h, esc(t))).join(" / ")}</p>`;

/* trips */
const span = r => [DAY[r][0][0], DAY[r].at(-1)[1] || DAY[r].at(-1)[0]];
const nDays = r => { const [x, y] = span(r); return Math.round((day(y) - day(x)) / 864e5) + 1; };
const tripCard = r => { const R = ROUTES[r], F = FACTS[r]; return `<article class="trip">${pic(F.ph, by[F.ph].art)}<div><h3 class="d">${a("#trip-" + r, esc(R.n))}</h3><p><b>${nDays(r)} days</b> · ${esc(F.start)} to ${esc(F.end)} · ${eff(F.effort)}</p><p>${esc(R.note)}</p></div></article>`; };
const idxOn = (r, t) => DAY[r].findIndex(d => t >= d[0] && t <= (d[1] || d[0]));
function soon() { const t = iso(), r = ["all"].find(r => idxOn(r, t) >= 0), left = TODO.filter(x => !done.has(x[0])).sort((x, y) => x[2] < y[2] ? -1 : 1), n = left[0];
  if (r) return `<a class="soon" href="#now"><b>Today: ${esc(ROUTES[r].days[idxOn(r, t)][1])}</b><span>Open today's plan</span></a>`;
  const c = Math.round((day(DAY.all[0][0]) - day(t)) / 864e5); if (c < 0 && !n) return "";
  return `<a class="soon" href="#plan"><b>${c > 0 ? c + (c == 1 ? " day" : " days") + " to go" : "Trip planner"}</b><span>${n ? `Next: ${esc(n[1])}, by ${nice(n[2])}` : "Everything is booked"}</span></a>`; }

const V = {};
V.home = () => ({});

// the plan of one entry: for the whole trip one day from the planner, for the other versions every date it covers
const scheduledDays = (r, i) => { const x = DAY[r][i], L = []; for (let z = day(x[0]); iso(z) <= (x[1] || x[0]); z.setDate(z.getDate() + 1)) L.push(...PP.plan(iso(z), ROUTES[r].days[i][2])); return L; };
const plansOf = (r, i) => {
  if (r === "all") {
    const L = Plan.steps(i);
    return L.length ? [{ p: Plan.days[i].p, L, ...Plan.extra(i) }] : [];
  }
  return scheduledDays(r, i).map(([p, , d]) => ({ p: p.id, L: PP.own(p.id, d.steps), rain: d.rain, cost: d.cost })).filter(o => o.L.length);
};
// chapters: the written ones while the order is as planned, else one per stop
const chaps = () => { if (!Plan.changed()) return CHAPTERS; const o = []; Plan.days.forEach((d, i) => { const k = d.h || d.p; if (!o.length || o.at(-1)[3] != k && d.p != o.at(-1)[3]) o.push([Profile.short(by[k].n), i, peopleOn(Plan.date(i)) === 2 ? 2 : 5, k]); }); return o; };
// The same chapters for the shorter trips, counted from their own first day.
const chaptersOf = r => r === "all" ? chaps() : r === "trek" ? TREK_CHAPTERS
  : CHAPTERS.map(([n, i, ...rest]) => [n, DAY[r].findIndex(d => d[0] === DAYS[i][0]), ...rest]).filter(c => c[1] >= 0);
const chapterAt = (r, i) => Math.max(0, chaptersOf(r).findLastIndex(c => c[1] <= i));
const dayHash = (r, i) => "day-" + (r === "all" ? "" : r + "-") + i;
// "7–10 January", or "29 January – 3 February"
const chapterDates = (r, from, to, month = "long") => {
  const f = DAY[r][from][0], l = DAY[r][to][0], same = f.slice(0, 7) === l.slice(0, 7), full = { day: "numeric", month };
  return f === l ? nice(f, full) : same ? nice(f, { day: "numeric" }) + "–" + nice(l, full) : nice(f, full) + " – " + nice(l, full);
};
// What to do next, at the top of the overview: the tasks due first, then during the trip the plan of the day.
const listed = L => L.length < 2 ? L.join("") : L.slice(0, -1).join(", ") + " and " + L.at(-1);
const away = t => Math.round((day(t) - day(iso())) / 864e5);
const dueCount = () => {
  const late = t => away(t[2]) < 0, open = TODO.filter(t => !done.has(t[0]) && t[4] !== "trek"), next = open.filter(t => !late(t)).map(t => t[2]).sort()[0];
  const n = open.filter(late).length, m = open.filter(t => t[2] === next).length, left = next && away(next);
  return [n && `<b>${n} ${n === 1 ? "task" : "tasks"} overdue</b>`,
    next && `${m} due ${left === 0 ? "today" : left === 1 ? "tomorrow" : "on " + nice(next, { day: "numeric", month: "long" })}`]
    .filter(Boolean).join(" · ") || "Every task is done";
};
const nextUp = () => {
  const i = idxOn("all", iso()), wait = away(DAY.all[0][0]);
  if (i < 0 && wait <= 0) return "";
  const all = a("#plan", `All ${TODO.length} tasks ${ico("next")}`, "ov-all");
  if (i >= 0) {
    const d = DAY.all[i], R = ROUTES.all.days[i], next = ROUTES.all.days[i + 1];
    return `<section class="ov-next" aria-label="Today"><div><p class="edition">Day ${i + 1} of ${nDays("all")}</p><h2>${nice(iso(), { weekday: "long", day: "numeric", month: "long" })}</h2><p id="ov-due">${dueCount()}</p>${all}</div>
      <div class="ov-today"><h3>${a("#now", esc(R[1]))}</h3>${DAY_LINES[d[6]] ? `<p>${esc(DAY_LINES[d[6]])}</p>` : ""}
      ${R[4] ? `<p class="ov-way">${ico("trip")}${esc(R[4])}</p>` : ""}
      <div class="row">${a("#now", `Open today’s plan ${ico("next")}`, "btn")}${next ? `<span>Tomorrow: ${esc(next[1])}</span>` : ""}</div></div></section>`;
  }
  const tasks = TODO.filter(t => !done.has(t[0]) && t[4] !== "trek").sort((x, y) => x[2] < y[2] ? -1 : x[2] > y[2] ? 1 : 0).slice(0, 3);
  const when = t => { const n = away(t); return n < 0 ? `<time class="late">Overdue, ${nice(t, { day: "numeric", month: "short" })}</time>` : `<time>${n === 0 ? "Today" : n === 1 ? "Tomorrow" : nice(t, { day: "numeric", month: "short" })}</time>`; };
  return `<section class="ov-next" aria-label="Next tasks"><div><h2>${wait} ${wait === 1 ? "day" : "days"} to go</h2><p id="ov-due">${dueCount()}</p>${all}</div>
    ${tasks.length ? `<ul>${tasks.map(t => `<li><input type="checkbox" id="c-${t[0]}" data-c="${t[0]}" aria-label="Done: ${esc(t[1])}"><span>${a(t[3], esc(t[1]))}</span>${when(t[2])}</li>`).join("")}</ul>` : ""}</section>`;
};
// The overview follows edits to the itinerary, including its dates and chapter breaks.
// Chapters in the same country with the same people form one part of the trip.
V.overview = () => {
  const chapters = chaps(), today = idxOn("all", iso()), count = TODO.filter(t => done.has(t[0])).length;
  const quick = (url, icon, title, caption) => a(url, `${ico(icon)}<span><b>${esc(title)}</b><small>${esc(caption)}</small></span>${ico("next")}`);
  const parts = [];
  chapters.forEach(([title, from, who, id, photo = id], j) => {
    const to = (chapters[j + 1]?.[1] ?? DAY.all.length) - 1, country = by[id].c;
    if (parts.at(-1)?.country !== country || parts.at(-1).who !== who) parts.push({ country, who, from, cards: [] });
    const part = parts.at(-1), names = [...new Set(ROUTES.all.days.slice(from, to + 1).flatMap(d => d[2]))].map(k => Profile.short(by[k].n)).filter(n => !title.includes(n) && !(n === "Rosario" && title.includes("Isla Grande"))); // one of the Rosario islands
    part.to = to;
    part.cards.push(`<a class="ov-chapter z-${zid(id)}" href="#day-${from}">
      ${chapterPic(id, photo)}
      <small><b>${String(j + 1).padStart(2, "0")}</b>${esc(chapterDates("all", from, to))}</small>
      <h4>${esc(title)}</h4>
      ${names.length ? `<p>Also ${esc(listed(names))}</p>` : ""}</a>`);
  });
  const route = parts.map((p, k) => {
    const again = parts.findIndex(q => q.country === p.country) < k, five = p.who === 5;
    const note = Plan.changed() ? `${p.who} people` : five ? "Four of us on New Year’s Eve and five from 1 January. Three fly home on 17 January." : "Two of us";
    return `<section class="ov-part"><header><h3>${esc(p.country)}${again ? " again" : ""}</h3><p><b>${esc(chapterDates("all", p.from, p.to))}</b>${note}</p></header>
      <div class="ov-grid">${p.cards.join("")}</div></section>`;
  }).join("");
  return `<div class="ov-cover"><div class="w">
    <div><p class="edition">${esc(ROUTES.all.d)} · ${nDays("all")} days</p>
    <h1>Colombia<br><em>&amp;</em> Ecuador</h1>
    <div class="row"><a class="btn" href="#trip-all">View trip ${ico("next")}</a><a href="#home" data-mt="all">${ico("map")}Route map</a></div></div>
    <img src="art/andes-strip.svg" alt="" width="760" height="216">
  </div></div>
  <div class="w">
    ${nextUp()}
    <nav class="ov-quick" aria-label="Trip shortcuts">
      ${quick("#now", "today", today < 0 ? "Today" : "Today in " + Profile.short(by[Plan.days[today].p].n), today < 0 ? "Day plan, bookings and money" : ROUTES.all.days[today][1])}
      ${quick("#transport", "fly", "Transport", `${T.legTally().n} of ${T.legTally().of} journeys booked`)}
      ${quick("#plan", "check", "Checklist", count + " of " + TODO.length + " tasks complete")}
      ${quick("#booklet-all", "print", "Travel booklet", "Read or print the guide")}
    </nav>
    <section class="ov-route"><div class="row"><h2>Along the route</h2><a href="#guide">Travel guide ${ico("next")}</a></div>
    ${route}</section>
  </div>`;
};

// The itinerary and the daily travel tools share a single Trip navigation.
const tripChoices = r => {
  const routes = Object.entries(ROUTES);
  const short = { all: "Full trip", four: "For five", two: "For two", trek: "Lost City" };
  return `<div class="trip-options" role="group" aria-label="Choose a trip">
    ${routes.map(([k, q]) => `<a href="#trip-${k}"${k === r ? ' aria-current="page"' : ""}>${esc(q.s)}</a>`).join("")}
  </div>
  <label class="trip-picker"><span aria-hidden="true">${short[r]}</span>
    <select data-hop aria-label="Choose a trip">${routes.map(([k, q]) => `<option value="#trip-${k}"${k === r ? " selected" : ""}>${esc(q.s)}</option>`).join("")}</select>
  </label>`;
};
const tripNav = (r, tab = "now") => `<div class="w"><nav class="section-nav trip-nav" aria-label="Trip">
  <a href="#trip-${r || "all"}"${r ? ' aria-current="page"' : ""}>${ico("trip")}Itinerary</a>
  <a href="#transport"${!r && tab === "transport" ? ' aria-current="page"' : ""}>${ico("fly")}Transport</a>
  <a href="#now"${!r && tab === "now" ? ' aria-current="page"' : ""}>${ico("today")}Today</a>
  ${r ? tripChoices(r) : ""}
  <a class="btn b" href="#planner">${ico("edit")}Edit ${!r || r === "all" ? "trip" : "main trip"}</a>
</nav></div>`;

// A day without a sight of its own takes the next photo of its place. When those run out it has none.
const used = new Set;
const dayPic = (r, i, id, plans) => {
  const g = plans.flatMap(o => o.L).filter(s => !/^(Optional|Only)\b/.test(s.t)).map(s => DP.sight(s.r)).find(q => q && q.s.kind && !used.has(q.id + "/" + q.n));
  const fresh = !i || ROUTES[r].days[i - 1][2].at(-1) !== id;
  if (g && !(fresh && !used.has(id + "@0"))) {
    used.add(g.id + "/" + g.n);
    return `<div class="pic z-${zid(g.id)}" data-ph="${g.s.m || g.id + "/" + g.n}">${Art.box("sight", g.s.kind, zid(g.id), g.id + "/" + g.n)}</div>`;
  }
  const n = [0, 1].find(n => !used.has(id + "@" + n) && (!n || Photos.get(id).length > n));
  if (n == null) return "";
  used.add(id + "@" + n);
  return pic(id, 0, `data-i="${n}"`, 0);
};
// One recording for each day: its activity, else a sight not yet offered on an earlier day, else the place.
// Among the sights, take the one the title and sentence of the day talk about.
const offered = new Set;
const dayAudio = (r, i, plans) => {
  const sights = plans.flatMap(o => o.L).filter(s => !/^(Optional|Only)\b/.test(s.t)).map(s => DP.sight(s.r)).filter(Boolean).map(q => q.id + "/" + q.n);
  const about = norm(ROUTES[r].days[i][1] + " " + (DAY_LINES[DAY[r][i][6]] || "")).split(/[^a-z0-9]+/).filter(w => w.length > 3);
  const score = k => { const [p, n] = k.split("/"); return norm(GUIDE[p].sights[n].n).split(/[^a-z0-9]+/).filter(w => about.includes(w)).length; };
  sights.sort((a, b) => score(b) - score(a));
  const ref = [...DAY[r][i][3], ...sights].find(k => !offered.has(k) && audioLink(k)) || ROUTES[r].days[i][2].at(-1);
  offered.add(ref);
  return audioLink(ref, "named");
};
const chevron = '<svg class="ic chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
const walkSummary = (title, duration, count, stats = "") => `<summary class="wkh">
  <h3>${esc(title)}</h3>
  <span class="walk-stats"><span>${ico("clock")}${esc(duration)}</span>${stats}</span>
  <small>${count} stops</small>${chevron}
</summary>`;
// Choose photos and narration in itinerary order, even when a deep link
// opens the last chapter first. Only the chapters visited need card DOM.
const dayMedia = [];
function mediaFor(r, i) {
  while (dayMedia.length <= i) {
    const n = dayMedia.length, plans = plansOf(r, n);
    dayMedia.push({ plans, picture: dayPic(r, n, ROUTES[r].days[n][2].at(-1), plans), audio: dayAudio(r, n, plans) });
  }
  return dayMedia[i];
}
const dayHTML = (r, i, t, big) => {
  const d = ROUTES[r].days[i], x = DAY[r][i], p = by[d[2].at(-1)], night = by[x[2]], today = idxOn(r, t) === i;
  const prev = i ? by[DAY[r][i - 1][2] || ROUTES[r].days[i - 1][2].at(-1)] : by[ROUTES[r].origin] || null;
  const own = r === "all" && Plan.days[i].s;
  const line = own ? "" : DAY_LINES[x[6]] || (prev === p ? "" : p.one);
  const lodging = night && STAY.some(e => e[1] === night.id);
  const overnight = night && a((lodging ? "#stay/" : "#") + night.id,
    (x[0] === "2027-01-17" ? "Two stay in " : "Sleep in ") + esc(Profile.short(night.n))) + (bookedOn(night.id, x[0]) ? ` · ${a(bookedOn(night.id, x[0])[5], esc(bookedOn(night.id, x[0])[0].replace(/ \(.*/, "")))}, booked` : "");
  // The journeys of the original route. An edited trip has other dates.
  const legs = r === "trek" || Plan.changed() ? [] : LEGS.filter(l => l.d === x[0] && !l.easy);
  const directions = d[4] && !/flight|fly|boat/i.test(d[4]) && prev && prev !== p
    ? a(`https://www.google.com/maps/dir/?api=1&origin=${enc(full(prev))}&destination=${enc(full(p))}`, "Directions") : "";
  const travel = d[4] && d[4].split(/\.\s/)[0].replace(/\.$/, "");
  const fact = (icon, label, content) => content
    ? `<div><dt>${ico(icon)}<span class="sr">${label}</span></dt><dd>${content}</dd></div>` : "";
  const { plans, picture, audio } = mediaFor(r, i), steps = plans.reduce((n, o) => n + o.L.length, 0);
  const facts = [
    fact("pin", "Guide", d[2].map(k => a("#" + k, esc(by[k].n) + " guide")).join(", ")),
    fact("trip", "Travel", [travel !== d[4] && esc(d[4]), directions].filter(Boolean).join(" · ")),
    fact("do", "To do", x[3].map(k => a("#" + k, esc(doBy[k][1]))).join(", ")),
    fact("eat", "Eat", x[4].filter(k => eatBy[k]).map(k => a(venueUrl(eatBy[k]), esc(k)) + (eatBy[k][6].menu ? ` (${a(eatBy[k][6].menu, "menu")})` : "")).join(", "))
  ].join("");

  return `<article class="dy${big && picture ? " dy-lead" : picture ? "" : " dy-plain"}${today ? " now" : ""}" id="d-${i}" data-i="${i}">
    <header class="day-cover">
      <p class="day-date"><time datetime="${x[0]}">${esc(d[0])}</time>${today ? "<b>Today</b>" : ""}</p>
      <h3>${esc(d[1])}</h3>
    </header>
    ${picture}
    ${line ? `<p class="day-line">${esc(line)}</p>` : ""}
    <div class="day-places">
      ${overnight ? `<div>${ico("stay")}<span>${overnight}</span></div>` : ""}
      ${travel || legs.length ? `<div>${ico("trip")}<span>${esc(travel || "")}${legs.length ? `${travel ? " · " : ""}<a href="#transport-${legs[0].id}">${legs.every(l => legDone(l, done)) ? "Booked, see details" : "Book transport"}</a>` : ""}</span></div>` : ""}
    </div>
    ${audio}
    <details class="day-more" id="more-${i}">
      <summary>${steps ? "Hour by hour" : "Notes"}${steps ? `<small>${plans.map(o => DP.range(o.L)).join(", ")}</small>` : ""}${chevron}<span class="sr">, ${esc(d[1])}</span></summary>
      ${x[5] ? `<p class="tip">${ico("info")}<span>${esc(x[5])}</span></p>` : ""}
      ${plans.map(o => DP.card({ ...o, trip: true })).join("")}
      <dl class="day-facts">${facts}</dl>
    </details>
  </article>`;
};

// The chapter strip and chapter headings are also the navigation targets.
const chapterStrip = r => `<nav class="chapters" aria-label="Chapters"><div class="w"><p class="heights">${ZONES.map(z => `<span class="z-${z.id}">${z.n} <small>${z.id === "cold" ? "above 3,000" : "to " + z.to.toLocaleString("en-US")} m</small></span>`).join("")}<span class="by-plane"><svg viewBox="-10.5 -10.5 21 21" aria-hidden="true">${Profile.badge()}</svg>Flight</span></p><div class="chapter-scroll"><div class="chapter-strip" style="--n:${chaptersOf(r).length}"><div class="heroprof"><div data-prof="hero"></div></div><ol>${chaptersOf(r).map(([n, i, , ph, photo = ph], k, C) => {
  const to = (C[k + 1]?.[1] ?? DAY[r].length) - 1;
  return `<li><a href="#${dayHash(r, i)}" data-chapter="${k}" class="z-${zid(ph)}">${chapterPic(ph, photo)}<small>${esc(chapterDates(r, i, to, "short"))}</small><b>${esc(n)}</b></a></li>`;
}).join("")}</ol></div></div></div></nav>`;
const chapterHead = (r, k) => {
  const C = chaptersOf(r), [name, from, who, ph] = C[k], to = (C[k + 1]?.[1] ?? DAY[r].length) - 1;
  const places = [...new Set(ROUTES[r].days.slice(from, to + 1).flatMap(d => d[2]))];
  const turn = (c, label, icon) => c ? `<a class="hopb" href="#${dayHash(r, c[1])}" aria-label="${label}: ${esc(c[0])}" title="${esc(c[0])}">${ico(icon)}</a>` : "";
  return `<header class="chapter-head z-${zid(ph)}" id="chapter-${k}" data-ch="${k}" hidden>
    <div><p class="edition">Chapter ${k + 1} of ${C.length} · ${esc(chapterDates(r, from, to))}${r === "all" ? ` · ${who === 5 ? "five of us" : "two of us"}` : ""}</p>
    <h2 tabindex="-1">${esc(name)}</h2>
    <p class="chapter-places">${places.map(id => `<span>${a("#" + id, esc(Profile.short(by[id].n)))} <small>${metres(ALT[id] ?? 0)}</small>${audioLink(id, "icon")}</span>`).join("")}</p></div>
    <div class="hop">${turn(C[k - 1], "Previous chapter", "back")}<button type="button" class="hopb wd" data-cal="${r}">${ico("today")}<span>Go to a day</span></button>${turn(C[k + 1], "Next chapter", "next")}</div>
  </header>`;
};
const chapterDays = (r, k, t) => {
  const C = chaptersOf(r), from = C[k][1], to = C[k + 1]?.[1] ?? DAY[r].length, days = [];
  for (let i = from; i < to; i++) days.push(i);
  const best = days.filter(i => HIGHLIGHTS.has(DAY[r][i][6]));
  if (!best.length) best.push(from);
  return `<div class="chapter-days" data-ch="${k}" hidden><p class="chn"><b>${k + 1}</b>${esc(C[k][0])}</p>${days.map(i => dayHTML(r, i, t, best.includes(i))).join("")}</div>`;
};
const chapterTurn = (r, k) => {
  const C = chaptersOf(r);
  return `<nav class="nx" data-ch="${k}" aria-label="More chapters" hidden>${[[k - 1, "Previous"], [k + 1, "Next"]].map(([j, label]) => C[j]
    ? `<a class="z-${zid(C[j][3])}" href="#${dayHash(r, C[j][1])}"><small>${label} · ${esc(chapterDates(r, C[j][1], (C[j + 1]?.[1] ?? DAY[r].length) - 1))}</small><b>${esc(C[j][0])}</b></a>` : "").join("")}</nav>`;
};
let dayAt = 0; // the day whose chapter is open
function ensureChapter(r, k) {
  const days = main.querySelector(".dys");
  if (days.querySelector(`[data-ch="${k}"]`)) return;
  const next = [...days.children].find(el => +el.dataset.ch > k);
  if (next) next.insertAdjacentHTML("beforebegin", chapterDays(r, k, iso()));
  else days.insertAdjacentHTML("beforeend", chapterDays(r, k, iso()));
  const chapter = next ? next.previousElementSibling : days.lastElementChild;
  Photos.fill(chapter);
  Art.fill(chapter);
  Shots.arm(chapter);
  PP.relatedPhotos(chapter);
}
function showChapter(r, k) {
  const C = chaptersOf(r), from = C[k][1], to = (C[k + 1]?.[1] ?? DAY[r].length) - 1;
  ensureChapter(r, k);
  main.querySelectorAll("[data-ch]").forEach(e => { e.hidden = +e.dataset.ch !== k; });
  main.querySelectorAll("[data-chapter]").forEach(e => {
    const on = +e.dataset.chapter === k, list = e.closest(".chapter-scroll");
    e.toggleAttribute("aria-current", on);
    if (on) list.scrollLeft = e.offsetLeft - (list.clientWidth - e.offsetWidth) / 2;
  });
  X.tripChapter(from, to, k);
}
// Open the chapter of a day and go to it. The first day of a chapter starts at the chapter's title.
function openDay(r, i, y) {
  i = Math.min(Math.max(0, i), DAY[r].length - 1);
  const k = chapterAt(r, i), turned = k !== chapterAt(r, dayAt), first = chaptersOf(r)[k][1] === i;
  dayAt = i;
  if (turned) {
    showChapter(r, k);
    AudioGuide.updateLinks();
  }
  if (y != null) return scrollTo({ top: y, behavior: "instant" });
  const target = $(first ? "chapter-" + k : "d-" + i);
  target.scrollIntoView({ behavior: "instant", block: "start" });
  if (first) target.querySelector("h2").focus({ preventScroll: true });
}
const trip = r => {
  const R = ROUTES[r], F = FACTS[r], t = iso(), C = chaptersOf(r), S = Profile.stops(r);
  const acts = [...new Set(DAY[r].flatMap(d => d[3]))].map(k => doBy[k]);
  const hi = S.reduce((x, s) => s.m > x.m ? s : x), lo = S.reduce((x, s) => s.m < x.m ? s : x);
  const zs = ZONES.filter(z => S.some(s => zoneAt(s.m) == z)).reverse();
  const note = (id, title, about, body) => `<details class="note-row" id="${id}"><summary><b>${title}</b><span>${about}</span>${chevron}</summary><div>${body}</div></details>`;
  used.clear(); offered.clear(); dayMedia.length = 0;
  return tripNav(r) + `<div class="hero"><div class="w trip-tools">
    <h1><span class="sr">${esc(R.n)} · </span>${esc(R.d)} <span>· ${nDays(r)} days</span></h1>
    <div class="row"><a href="#home" data-mt="${r}">${ico("map")}Route map</a>
      <details class="trip-more"><summary>Save or print${chevron}</summary><div>${framed ? "" : `
        <button type="button" data-dl="ics" data-r="${r}">${ico("today")}Add to calendar</button>
        <button type="button" data-dl="kml" data-r="${r}">${ico("map")}Google My Maps file</button>`}
        <button type="button" data-print>${ico("print")}Printed booklet</button></div></details>
    </div>
  </div>
<div class="w"><p class="sub trip-party">${r === "all" && Plan.changed() ? 'This is your saved itinerary. To restore the suggested route, choose <a href="#planner">Edit trip</a> and then Start again.' : esc(R.note)}</p></div></div>
${chapterStrip(r)}
<div class="w">${C.map((_, k) => chapterHead(r, k)).join("")}</div>
<section id="t-days" class="scrolly"><div class="w"><div class="dys">${chapterDays(r, chapterAt(r, dayAt), t)}</div><div class="dmap"><div class="tmap" data-tmap="${r}"></div></div></div></section>
<div class="w chapter-turn">${C.map((_, k) => chapterTurn(r, k)).join("")}</div>
<section class="tint" id="t-notes"><div class="w"><h2>Planning notes</h2>
${note("t-know", "Before you book", "Earthquake, travel advice and yellow fever", `<ul class="ok"><li><b>10 August 2026: a magnitude 7.4 earthquake</b> hit western Colombia. The coffee region is open again, but some churches and hotels are not. Ask yours before you pay. ${a("https://en.wikipedia.org/wiki/2026_Colombian_earthquake", "What happened")}</li><li>Read the UK advice for ${a("https://www.gov.uk/foreign-travel-advice/colombia", "Colombia")} ${r === "all" || r === "two" ? "and " + a("https://www.gov.uk/foreign-travel-advice/ecuador", "Ecuador") + " " : ""}again before each leg.</li><li>Check yellow fever requirements with a travel clinic now. Allow at least 10 days before park entry if required.</li><li>${a("https://diplomatie.belgium.be/fr/pays/colombie/voyager-en-colombie-conseils-aux-voyageurs/derniere-mise-jour-en-colombie", "Check advice on crowds")} before either carnival. Skip parades if the warning persists.</li>${r == "two" || r == "all" ? `<li>Review ${a("https://diplomatie.belgium.be/fr/pays/equateur/voyager-en-equateur-conseils-aux-voyageurs/derniere-mise-jour-en-equateur", "Ecuador travel advice")} on 14 January and ${a("https://www.ecu911.gob.ec/consulta-de-vias/", "road closures")} before each move. Keep Quito as a base if the mountain roads are closed.</li><li>Decide by 31 January. If skipping Carnival, stay in Cuenca through 6 February, fly to Quito on the 7th and continue to Bucaramanga on the 11th.</li><li>${a("#trip-trek", "The Lost City alternative")} replaces the inland finish only if access is confirmed.</li>` : r == "trek" ? "<li>Confirm security, access and refunds on 8 February. Do not rely on Tayrona reopening on the 16th.</li>" : "<li>11 January is a public holiday in Colombia. Allow extra time for the airport.</li>"}<li>Choose bookings you can change or cancel.</li></ul><p style="margin-top:18px">${a("#plan", "Open the checklist", "btn")}</p>`)}
${note("t-pack", "What to wear", "By altitude, from " + metres(lo.m).toLowerCase() + " to " + metres(hi.m), `<p class="sub">Temperature here depends far more on height than on the season. This trip crosses ${["", "one band", "two bands", "three bands", "four bands"][zs.length]}.</p><div class="bands">${zs.map(z => `<div class="bnd z-${z.id}"><h3>${z.n}</h3><p><b>${z.t}</b><br>${z.id == "cold" ? "Above 3,000 m" : z.from ? `${z.from.toLocaleString("en-US")}–${z.to.toLocaleString("en-US")} m` : "Below 1,000 m"}</p><p>${z.wear}</p><p class="bp">${[...new Set(S.filter(s => zoneAt(s.m) == z).map(s => s.id))].map(k => a("#" + k, esc(Profile.short(by[k].n)))).join(", ")}</p></div>`).join("")}</div>`)}
${note("t-in", "What it covers", acts.length + " things to do", `<p class="sub">${acts.length} things to do. “Book ahead” marks the ones that fill up.</p><div class="grid">${acts.map(doCard).join("")}</div>`)}
${note("t-cost", "What it could cost", "Rooms, food, transport and tickets", budget(r))}
${note("t-fit", "Is this trip right for you?", "Effort, flights and what to expect", `<ul class="ok">${F.for.map(x => `<li>${esc(x)}</li>`).join("")}</ul><ul class="ok no"><li>${esc(F.not)}</li></ul><dl class="facts"><div><dt>Highest</dt><dd>${esc(Profile.short(hi.name))}, ${metres(hi.m)}</dd></div><div><dt>Lowest</dt><dd>${esc(Profile.short(lo.name))}, ${metres(lo.m).toLowerCase()}</dd></div><div><dt>Flights inside</dt><dd>${F.flights}</dd></div><div><dt>Effort</dt><dd>${eff(F.effort)} ${["", "Easy", "Average", "Demanding"][F.effort]}</dd></div></dl>`)}
</div></section>`;
};

/* things, places, museums, eat, stay */
/* the bar with filters, the same on every list. It stays in sight while you scroll */
const DEF = { guide: { where: "all", kind: "all", savedOnly: "", order: "trip" }, things: { type: "All", len: "any", eff: "0", city: "all" }, museums: { mus: "all", musT: "all" }, eat: { eat: "all", eatT: "all", eatR: "", eatF: "", eatL: "0" }, stay: { stay: "all", stayT: "all", stayR: "", stayL: "0" } };
const tripIds = () => [...new Set(Plan.days.flatMap(d => [d.p, d.h]).filter(Boolean))];
const inP = (v, id) => v == "all" || v == id || (v === "four" || v === "two" ? DAY[v].some((d,i) => d[2] === id || ROUTES[v].days[i][2].includes(id)) : by[id].trip === v) || (v == "trip" ? tripIds().includes(id) : by[id].c == v);
const says = (...t) => { const w = norm(st.find).split(/\s+/).filter(Boolean); if (!w.length) return true; const x = norm(t.join(" ")); return w.every(v => x.includes(v)); };
const regions = {
  trip: "On our trip", four: ROUTES.four.s, two: ROUTES.two.s, later: "For another time",
  Colombia: "All of Colombia", Ecuador: "All of Ecuador"
};
function where(entries) {
  const counts = {};
  for (const entry of entries || []) {
    const id = entry.p || entry;
    counts[id] = (counts[id] || 0) + 1;
  }
  const options = { all: "Everywhere", ...regions };
  for (const country of ["Colombia", "Ecuador"]) {
    const places = PLACES.filter(p => p.c === country && (!entries || counts[p.id])).sort((a, b) => a.n.localeCompare(b.n, "es"));
    options["Places in " + country] = Object.fromEntries(places.map(p => [
      p.id, entries ? `${Profile.short(p.n)} (${counts[p.id]})` : p.n
    ]));
  }
  return options;
}
const activeFilters = page => Object.entries(DEF[page]).some(([key, value]) => st[key] != value);
function fbar(page, top, picks, n, all) {
  const count = page === "guide" ? n + (n === 1 ? " place" : " places") : n === all ? n : `${n} of ${all}`;
  return `<div class="fbar" id="guide-filters"><div class="w">${top}
    <div class="row frow">${picks}<span role="status">${count}</span>
    ${st.find || activeFilters(page) ? `<button type="button" class="lnk" data-clear="${page}">Clear filters</button>` : ""}</div>
    <div class="filter-actions">${page === "things" ? a(guideHash("museums", st.city), "Museum and church guides") : ""}
      <button type="button" class="btn" data-done-filters>Done</button></div>
  </div></div>`;
}
const NONE = '<div class="w nores"><p>Nothing matches. Clear a filter to see more.</p></div>';

// Keep the location when switching between the index and the detailed lists.
let mapView = false, filtersOpen = false;
const guideKeys = { guide: "where", things: "city", eat: "eat", stay: "stay", museums: "mus" };
const guideHash = (key, place) =>
  "#" + key + (key === "guide" && st.kind === "drawings" ? "/drawings" : "")
  + (place === "all" ? "" : "/" + place) + (mapView ? "/map" : "");
function syncGuideLocation() {
  const key = guideKeys[view];
  if (!key) return;
  try { history.replaceState(history.state, "", guideHash(view, st[key])); } catch {}
}
// The map gets every result immediately. Mount the cards in reading order
// without making the first screen wait for hundreds of offscreen photographs.
function cardResults(head, rows, groups, wrap, target) {
  const page = { head, rows, body: "" };
  if (mapView) return page;
  const batches = [];
  let batch = [], count = 0;
  for (const group of groups) {
    batch.push(group);
    count += group.count;
    if (count >= (batches.length ? 16 : 6)) {
      batches.push(batch);
      batch = [];
      count = 0;
    }
  }
  if (batch.length) batches.push(batch);
  const html = items => items.map(item => item.html()).join("");
  page.body = wrap(html(batches.shift() || []));
  if (batches.length) page.more = { target, batches, html };
  return page;
}
const cardGroup = (item, render) => ({ count: 1, html: () => render(item) });
function mapControls() {
  return `<div class="map-controls">
    <button class="filter-toggle" type="button" aria-controls="guide-filters" aria-label="Filters" aria-expanded="${filtersOpen}" data-active="${activeFilters(view)}">${ico("filter")}</button>
    <button class="resize-map" type="button" aria-label="${mapView ? "Show cards" : "Expand map"}" aria-controls="exmap" aria-expanded="${mapView}">
      ${ico(mapView ? "list" : "map")}<span>${mapView ? "Show cards" : "Expand map"}</span>
    </button>
  </div>`;
}
const categories = [["guide", "Places", "pin"], ["things", "Do", "do"], ["eat", "Eat", "eat"], ["stay", "Sleep", "stay"]];
function guideHead(key, top, picks, n, all) {
  const location = st[guideKeys[key]];
  const available = ([k]) => !by[location] || k === key || (k !== "eat" && k !== "stay") ||
    (k === "eat" ? EAT : STAY).some(e => e[1] === location);
  const tabs = categories.filter(available).map(([k, label, icon]) =>
    `<a href="${guideHash(k, location)}"${key === k ? ' aria-current="page"' : ""}>${ico(icon)}${label}</a>`).join("");
  const museums = key === "things" ? a(guideHash("museums", location), ico("museum") + "Museum and church guides", "museum-index") : "";
  const types = top ? `<div class="guide-types">${top}${museums}</div>` : "";
  return `<section class="first guide-head"><div class="w">
    <h1 class="sr">Travel guide</h1>
    <nav class="section-nav" aria-label="Guide categories">${tabs}</nav>
    ${fbar(key, types, picks, n, all)}
    ${mapControls()}
  </div></section>`;
}
// Include the local sights from each long guide once, alongside the activity and museum listings.
const localSights = id => typeof GUIDE === "undefined" ? [] : (GUIDE[id]?.sights || []).flatMap((s, i) =>
  s.m && musBy[s.m] ? [] : [{ s, i, id }]);
const sightMatches = ({ s, id, i }) => !st.find || says(by[id].n, s.n, s.lead, s.t, s.kind, GuideEdition.search(id + "/" + i));
const sightCard = ({ s, i, id }) => `<article class="card">${pic(id + "/" + i)}
  ${cardHeading(PV.href(id, i), s.n, id + "/" + i)}<p>${esc(by[id].n)}</p>
  <p class="m">${esc([s.time, s.fee].filter(Boolean).join(" · "))}</p></article>`;
// Keep each visit intact when there is more than one stay in a place.
function guideDates() {
  const dates = new Map();
  Plan.days.forEach((d, i) => {
    for (const id of new Set([d.p, d.h])) {
      if (!id) continue;
      if (!dates.has(id)) dates.set(id, []);
      dates.get(id).push(Plan.date(i));
    }
  });
  return dates;
}

function guidePicks(p, filtered) {
  const id = p.id;
  const placeMatch = !filtered || says(p.n, p.c);
  if (filtered && st.kind === "drawings") {
    const sights = (typeof GUIDE !== "undefined" && GUIDE[id]?.sights || [])
      .map((s,i) => ({s,i,id})).filter(v => GuideEdition.get(id + "/" + v.i)?.after && (placeMatch || sightMatches(v)));
    return {drawings:true, sights, museums:[], activities:[], eat:[], stay:[]};
  }
  const venues = list => list.filter(e => e[1] === id && (placeMatch || says(p.n, e[0], e[2], e[3], e[6].dish || "", e[6].area || "")));
  return {
    activities: DO.filter(d => d[2] === id && (placeMatch || says(p.n, d[1], d[3], d[9]))),
    museums: MUSEUMS.filter(m => m.p === id && (placeMatch || says(p.n, m.n, m.one, MK[mk(m)], GuideEdition.search(m.id)))),
    sights: localSights(id).filter(v => placeMatch || sightMatches(v)),
    eat: venues(EAT), stay: venues(STAY)
  };
}
function guideStop(p, dates, expanded, picks) {
  const id = p.id;
  const counts = {
    things: picks.activities.length + picks.museums.length + picks.sights.length,
    eat: picks.eat.length, stay: picks.stay.length
  };
  if (picks.drawings) {
    return `<article class="guide-stop guide-drawings z-${zoneOf(id).id}">
      <h2><a href="#${id}" class="guide-place">${esc(p.n)}</a></h2>
      ${picks.sights.map(v => GuideEdition.preview(id,v.i)).join("")}</article>`;
  }
  const sections = categories.slice(1).map(([key, title, icon]) => {
    if (!counts[key]) return "";
    const link = a(guideHash(key, id), `${ico(icon)}${title}<small>${counts[key]}</small>${expanded ? ico("next") : ""}`);
    if (!expanded) return link;
    const items = key === "things" ? [
      ...picks.activities.map(d => [d[1], "#" + d[0], d[0]]),
      ...picks.museums.map(m => [m.n, "#" + m.id, m.id]),
      ...picks.sights.map(({ s, i }) => [s.n, PV.href(id, i), id + "/" + i])
    ] : picks[key].map(e => [e[0], venueUrl(e)]);
    return `<div class="guide-group"><h3>${link}</h3><div>${items.map(([name, url, ref]) => ref ? `<div class="guide-activity">${a(url, esc(name))}${audioLink(ref, "icon")}</div>` : a(url, esc(name))).join("")}</div></div>`;
  }).join("");
  if (!sections && !says(p.n, p.c, p.one, p.k.join(" "), p.todo.join(" "), p.option?.title || "", placeReading.get(id))) return "";
  const zone = zoneOf(id);
  return `<article class="guide-stop z-${zone.id}">
    <div class="guide-summary">
      ${pic(id, "", "", 0)}
      <div class="guide-copy">
        <h2><a class="guide-place" href="#${id}"><span>${esc(p.n)}</span></a></h2>
        <div class="guide-meta"><span>${esc(p.c)}</span>${ico("peak")}${label(id)}${audioLink(id)}</div>
        <p>${esc(p.one)}</p>
      </div>
    </div>
    ${sv(id, p.n)}
    ${dates ? `<div class="guide-dates">${ico("today")}${esc(spans(dates, "short"))}</div>` : p.option ? `<div class="guide-dates">${ico("clock")}${esc(p.when)}</div>` : ""}
    ${sections ? `<div class="guide-links" role="group" aria-label="Recommendations for ${esc(p.n)}">${sections}</div>` : ""}
  </article>`;
}

const placeReading = new Map();
V.guide = () => {
  const dates = guideDates(), expanded = st.kind === "drawings" || !!(by[st.where] || st.find.trim());
  const ids = [...new Set([...dates.keys(), ...PLACES.map(p => p.id)])];
  const places = ids.map(id => by[id]).filter(p => inP(st.where, p.id)
    && (st.kind === "all" || st.kind === "drawings" || p.k.includes(st.kind)) && (!st.savedOnly || saved.has(p.id)));
  const byName = (a, b) => a.c.localeCompare(b.c) || a.n.localeCompare(b.n, "es");
  if (st.order === "name") places.sort(byName);
  if (st.order === "height") places.sort((a, b) => ALT[b.id] - ALT[a.id] || byName(a, b));
  const rows = places.map(p => {
    const picks = guidePicks(p, true);
    if (picks.drawings && !picks.sights.length) return null;
    // When searching, a match can be in a recommendation or the place itself.
    const html = mapView && !st.find.trim() ? null : guideStop(p, dates.get(p.id), expanded, picks);
    return { p, picks, zone: zoneOf(p.id), html };
  }).filter(row => row && row.html !== "");
  const filters = sel("where", "Country, trip or place", where())
    + sel("kind", "Interest", { all: "All interests", ...CATS, drawings: "Drawings" })
    + sel("order", "Order places by", { trip: "Trip order", name: "Country A–Z", height: "Highest first" })
    + `<button type="button" class="chip" aria-label="Saved places" data-k="savedOnly" data-v="${st.savedOnly ? "" : 1}" aria-pressed="${!!st.savedOnly}">${ico("heart")}<span>Saved</span></button>`;
  const head = guideHead("guide", "", filters, rows.length, PLACES.length);
  const pins = rows.map(({ p, picks }) => ({ ...X.rowOf.Place(p, label(p.id)), picks }));
  if (mapView) return { head, rows: pins, body: "" };
  const cards = rows.map(({ zone, html }, i) => {
    if (st.order !== "height" || rows[i - 1]?.zone === zone) return html;
    return `<div class="guide-band z-${zone.id}"><h2>${zone.n}</h2><b>${zone.t}</b><p>${esc(zone.wear)}</p></div>${html}`;
  });
  const empty = st.savedOnly && !PLACES.some(p => saved.has(p.id))
    ? '<div class="w nores"><p>Use the heart on a place to save it here.</p></div>' : NONE;
  const page = cardResults(head, pins, cards.map(html => ({ count: 1, html: () => html })),
    content => content ? `<div id="plist" class="w guide-index${expanded ? " expanded" : ""}">${content}</div>` : empty, "#plist");
  if (!expanded) page.cacheIndex = cards.join("");
  return page;
};

V.things = () => { const TY = { All: "All", Museum: "Museums", ...Object.fromEntries([...new Set(DO.map(d => d[3]))].map(t => [t, t])), Saved: "Saved" }, L = DO.filter(d => (st.type == "All" || (st.type == "Saved" ? saved.has(d[0]) : d[3] == st.type)) && inP(st.city, d[2]) && (st.eff == "0" || d[5] <= +st.eff) && (st.len == "any" || (st.len == "s" ? d[4] <= 3 : st.len == "h" ? d[4] > 3 && d[4] < 7 : st.len == "d" ? d[4] >= 7 && d[4] < 24 : d[4] >= 48)) && says(d[1], d[3], d[9], by[d[2]].n));
  // The guided visits take at most two hours and have no effort rating.
  const visits = MUSEUMS.filter(m => (st.type == "All" || (st.type == "Saved" ? saved.has(m.id) : st.type == "Museum" && mk(m) == "museum"))
    && inP(st.city, m.p) && (st.len == "any" || st.len == "s") && st.eff == "0" && says(m.n, m.one, MK[mk(m)], by[m.p].n));
  const local = by[st.city] && st.type === "All" && st.len === "any" && st.eff === "0" ? localSights(st.city).filter(sightMatches) : [];
  const head = guideHead("things", chips("type", TY, { All: "do", Museum: "museum", ...TYPES, Saved: "heart" }), sel("city", "Where", where()) + sel("len", "Length", { any: "Any length", s: "Up to 3 hours", h: "Half a day", d: "Full day", m: "Several days" }) + sel("eff", "Effort", { 0: "Any effort", 1: "Easy only", 2: "Easy or moderate" }), L.length + visits.length + local.length, DO.length + MUSEUMS.length + local.length);
  const rows = [...L.map(d => X.rowOf.Do(d)), ...visits.map(X.rowOf.Museum), ...local.map(X.rowOf.Sight)];
  const groups = [...L.map(d => cardGroup(d, doCard)), ...visits.map(m => cardGroup(m, musCard)), ...local.map(v => cardGroup(v, sightCard))];
  return cardResults(head, rows, groups, cards =>
    `<section class="flist"><div class="w"><h2 class="sr">Activities</h2><div class="grid" id="dolist">${cards || "<p>Nothing matches. Clear a filter to see more.</p>"}</div></div></section>${T.walks(id => inP(st.city, id))}`, "#dolist");
};
const MK = { museum: "Museums", church: "Churches", building: "Buildings", fort: "Fortresses", ruin: "Ruins", library: "Libraries" }, mk = m => MK[KIND[m.id]] ? KIND[m.id] : "museum";
V.museums = () => { const has = new Set(MUSEUMS.map(mk)), L = MUSEUMS.filter(m => inP(st.mus, m.p) && (st.musT == "all" || mk(m) == st.musT) && says(m.n, m.one, by[m.p].n)); const head = `<section class="first museum-head"><div class="w"><div class="row"><a href="${guideHash("things", st.mus)}">Things to do</a>${mapControls()}</div><h1>Museums and churches</h1><p class="lead">What each one is about, and what to look for inside.</p></div></section>${fbar("museums", chips("musT", { all: "All", ...Object.fromEntries(Object.entries(MK).filter(([k]) => has.has(k))) }, { all: "do", ...Object.fromEntries(Object.keys(MK).map(k => [k, k])) }), sel("mus", "Where", where(MUSEUMS)), L.length, MUSEUMS.length)}`;
  return cardResults(head, L.map(X.rowOf.Museum), L.map(m => cardGroup(m, musCard)), cards =>
    `<section class="flist"><div class="w"><h2 class="sr">List</h2><div class="grid">${cards || "<p>Nothing matches. Clear a filter to see more.</p>"}</div></div></section>`, ".flist .grid");
};
const filt = (L, k) => { const T = k == "eat" ? EATS : STAYS, ty = st[k + "T"], lv = +st[k + "L"], base = L.filter(e => inP(st[k], e[1]) && (!st[k + "R"] || e[6].rare) && (k != "eat" || !st.eatF || e[6].friend) && (!lv || (venuePrice(k, e) > 0 && venuePrice(k, e) <= lv)) && says(e[0], e[2], e[3], e[6].dish || "", e[6].area || "", e[6].friend ? "friends pick" : "", T[e[6].type][0], by[e[1]].n)), cnt = {}; base.forEach(e => cnt[e[6].type] = (cnt[e[6].type] || 0) + 1); const out = base.filter(e => ty == "all" || e[6].type == ty), on = new Set(tripIds()); out.sort(venueOrder);
  const groups = new Map();
  for (const e of out) {
    if (!groups.has(e[1])) groups.set(e[1], []);
    groups.get(e[1]).push(e);
  }
  const order = [...new Set([...on, ...PLACES.map(p => p.id)])].filter(id => groups.has(id));
  const head = guideHead(k, chips(k + "T", { all: `All ${base.length}`, ...Object.fromEntries(Object.entries(T).filter(([t]) => cnt[t] || t == ty).map(([t, v]) => [t, `${v[0]} ${cnt[t] || 0}`])) }, { all: k == "eat" ? "eat" : "stay", ...Object.fromEntries(Object.entries(T).map(([t, v]) => [t, v[1]])) }), `${sel(k, "Where", where(L.map(e => e[1])))}${sel(k + "L", "Price", { 0: "Any price", 1: "$ only", 2: "Up to $$", 3: "Up to $$$" })}<button type="button" class="chip" data-k="${k}R" data-v="${st[k + "R"] ? "" : 1}" aria-pressed="${!!st[k + "R"]}">${ico("star")}Worth a detour</button>${k == "eat" ? `<button type="button" class="chip" data-k="eatF" data-v="${st.eatF ? "" : 1}" aria-pressed="${!!st.eatF}">${ico("heart")}Friends’ picks</button>` : ""}`, out.length, L.length);
  const rows = order.flatMap(id => groups.get(id).map(k === "eat" ? X.rowOf.Eat : X.rowOf.Stay));
  const browsing = !st.find.trim() && ty === "all" && !lv && !st[k + "R"] && !(k === "eat" && st.eatF);
  const cities = order.map(id => {
    const entries = groups.get(id), place = by[id];
    return { count: entries.length, html: () => {
      const stays = k === "stay" && on.has(id) ? book(place) : "";
      const dates = stays ? "" : `<small>${on.has(id) ? esc(whenOf(place)) : "Not on your route"}</small>`;
      return `<section class="fsec"><div class="w"><h2>${a("#" + id, esc(place.n))}${dates}</h2>
        ${stays}${k === "eat" && browsing ? picks(id) : ""}
        ${venueList(k, entries, false)}
      </div></section>`;
    } };
  });
  return cardResults(head, rows, cities, html => html || NONE, ".guide-results");
};
V.eat = () => filt(EAT, "eat");
V.stay = () => filt(STAY, "stay");
// a change of filter: draw again, keep the bar and focus where they were
function refresh() { const e = document.activeElement, d = e?.dataset || {}, key = e?.id && e.matches("select") ? "#" + e.id : d.k ? `[data-k="${d.k}"][data-v="${CSS.escape(d.v || "")}"]` : "", y = scrollY, x = main.querySelector(".fbar .sc")?.scrollLeft; draw(!y);
  const f = main.querySelector(".first"), top = f ? f.offsetTop + f.offsetHeight - parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hh")) + 1 : y; scrollTo({ top: Math.min(y, top), behavior: "instant" }); const s = main.querySelector(".fbar .sc"); if (s && x) s.scrollLeft = x;
  const n = key && main.querySelector(key) || (d.k ? main.querySelector(`[data-k="${d.k}"]`) : null); if (n) n.focus({ preventScroll: true }); }

/* moving between places and days */
const hop = p => { const T = tripIds(), i = T.indexOf(p.id), go = (id, w, ic) => id ? `<a class="hopb" href="#${id}" aria-label="${w}: ${esc(by[id].n)}" title="${w}: ${esc(by[id].n)}">${ico(ic)}</a>` : "", opt = id => `<option value="${id}"${id == p.id ? " selected" : ""}>${esc(Profile.short(by[id].n))}</option>`;
  return `<div class="hop">${i > 0 ? go(T[i - 1], "Stop before", "back") : ""}<select data-hop aria-label="Go to another place"><optgroup label="On our trip">${T.map(opt).join("")}</optgroup><optgroup label="Other places">${PLACES.filter(q => !T.includes(q.id)).map(q => opt(q.id)).join("")}</optgroup></select>${i >= 0 ? go(T[i + 1], "Next stop", "next") : ""}<button type="button" class="hopb wd" data-show="${p.id}">${ico("map")}<span>On the map</span></button></div>`; };
let spyO; const spy = () => { spyO?.disconnect(); const L = [...main.querySelectorAll(".tabs a[data-to]")]; if (!L.length) return; spyO = new IntersectionObserver(E => E.forEach(e => { if (!e.isIntersecting) return; L.forEach(l => { const on = l.hash.slice(1) == e.target.id; l.toggleAttribute("aria-current", on); if (on) { const b = l.parentNode; b.scrollTo({ left: l.offsetLeft - b.offsetLeft - 40, behavior: "smooth" }); } }); }), { rootMargin: "-28% 0px -70% 0px" }); L.forEach(l => { const t = $(l.hash.slice(1)); t && spyO.observe(t); }); };

/* one page each */
const spot = id => SPOT[id] || (by[id] && id != "san-felipe-visit" ? [by[id].lat, by[id].lon] : null);
const items = [...PLACES.map(p => ({ kind: "Place", id: p.id, place: p.id, name: p.n, sub: p.one, lat: p.lat, lon: p.lon, q: full(p) })), ...DO.filter(d => SPOT[d[0]]).map(d => ({ kind: "To do", id: d[0], place: d[2], name: d[1], sub: by[d[2]].n + ", " + hrs(d[4]), lat: SPOT[d[0]][0], lon: SPOT[d[0]][1], q: d[10] + ", " + by[d[2]].c })), ...MUSEUMS.map(m => ({ kind: "Museum", id: m.id, place: m.p, name: m.n, sub: m.open, lat: SPOT[m.id][0], lon: SPOT[m.id][1], q: m.n + ", " + full(by[m.p]) }))];
const tripWith = id => ["all", "trek"].find(r => ROUTES[r].days.some(d => d[2].includes(id)));
const coordinates = p => [Math.abs(p.lat).toFixed(2) + "° " + (p.lat < 0 ? "S" : "N"), Math.abs(p.lon).toFixed(2) + "° " + (p.lon < 0 ? "W" : "E")].join("  ·  ");
const cover = (id, n, one, up, facts, {webCover:photo,inlineCover} = GuideEdition.get(id) || {}) => `<div class="cover${inlineCover ? " inline-cover" : ""}${n.length > 13 ? " long" : ""}${facts ? "" : " big"} z-${zoneOf(home(id)).id}">${inlineCover ? "" : `<div class="cph" data-ph="${photo?.key || id}"${photo ? " data-study-photo" : ""}${doBy[id] ? ` data-fb="${home(id)}"` : ""} data-eager="1" data-credit="1" data-alt="${esc(photo?.alt || n)}">${draw1(id)}</div>`}<div class="w"><p class="crumb">${up.map(([h, t]) => a(h, esc(t))).join(" / ")}${by[id] ? " / " + esc(by[id].c) : ""}</p><div class="ct"><h1>${esc(n)}</h1>${sv(id, n)}</div><p class="lead">${esc(one)}</p><div class="cover-meta">${audioLink(id, "hero")}${FieldGuide.archiveButton(id)}${by[id] ? `<p class="coordinates">${coordinates(by[id])}</p>` : ""}</div>${facts || ""}</div></div>`;
/* plan */
const splitBudget = r => r === "all" && !st.b.touched;
function cost(r) {
  const b = st.b, mixed = splitBudget(r);
  // The 17th is a shared day. Only the continuing pair need a room that night.
  let rooms = r === "two" ? Math.ceil(b.people / 2) : 0, meals = 0, tickets = 0;
  for (const [date, , sleep, activities] of DAY[r]) {
    const people = mixed ? (peopleOn(date)) : b.people;
    meals += people;
    if (sleep) rooms += Math.ceil((mixed ? sleepersOn(date) : people) / 2);
    for (const id of activities) tickets += (doBy[id][6] || 0) * people;
  }
  const flights = mixed ? FACTS.four.flights * FACTS.four.people + FACTS.two.flights * 2 : FACTS[r].flights * b.people;
  return [["Rooms", rooms * b.room], ["Food", meals * b.food], ["Flights inside", flights * b.hop], ["Activities", tickets], ["Taxis, buses", meals * b.extra]];
}
const usd = n => "$" + Math.round(n).toLocaleString("en-US");
const bars = r => { const c = cost(r), t = c.reduce((s, x) => s + x[1], 0), m = Math.max(...c.map(x => x[1]), 1);
  const total = splitBudget(r) ? usd(t) + " total" : usd(t / st.b.people) + " each";
  const group = splitBudget(r) ? "Four on 31 December, five through 17 January, then two. One room on the night of the 17th." : usd(t) + " for " + st.b.people + "." + (r === "two" ? " Includes the extra night in Cartagena on 17 January." : "");
  return `<p class="d big">${total}</p><p class="sub">${group} Excludes flights from home. Adjust the estimates above. Only activities with a published price are included.</p><div class="cost">${c.map(([n, v]) => `<div><span>${n}</span><span><i style="width:${Math.max(1, v / m * 100)}%"></i></span><b>${usd(v)}</b></div>`).join("")}</div>`; };
const budget = r => { const f = (k, l) => `<label for="b-${k}">${l}<input id="b-${k}" data-b="${k}" type="number" min="${k === "people" ? 1 : 0}" inputmode="numeric" ${k === "people" && splitBudget(r) ? 'placeholder="5 → 2"' : `value="${st.b[k]}"`}></label>`; if (!st.b.touched) st.b.people = FACTS[r].people; return `<div class="form" data-r="${r}" style="margin-top:16px">${f("people", "People")}${f("room", "Room per night, $")}${f("food", "Food per person a day, $")}${f("hop", "One flight, $")}${f("extra", "Taxis per person a day, $")}</div><div id="bars" style="margin-top:22px">${bars(r)}</div>`; };
V.plan = () => { const n = TODO.filter(t => done.has(t[0])).length, box = (id, t, x = "") => `<label for="c-${id}"><input type="checkbox" id="c-${id}" data-c="${esc(id)}"${done.has(id) ? " checked" : ""}><span>${t}</span>${x}</label>`;
  return `<section class="first"><div class="w"><h1>Book and prepare</h1><p class="lead" id="cn">${n} of ${TODO.length} done. Ticks are kept on this device only.</p><div class="bar"><i id="cb" style="width:${n / TODO.length * 100}%"></i></div><div class="chk">${TODO.map(t => box(t[0], a(t[3], esc(t[1])) + (t[4] === "two" ? " · For two" : ""), `<time>${nice(t[2], { day: "numeric", month: "short" })}</time>`)).join("")}</div></div></section>
<section class="tint"><div class="w"><h2>Budget</h2><div class="row" style="margin-top:14px">${Object.entries(ROUTES).map(([k, r]) => `<button type="button" class="chip" data-bt="${k}" aria-pressed="${st.b.trip == k}">${esc(r.s)}</button>`).join("")}</div>${budget(st.b.trip)}
<h3 style="margin-top:34px">Pesos to dollars</h3><div class="form" style="max-width:640px;margin-top:8px"><label for="x-cop">Colombian pesos<input id="x-cop" type="number" min="0" value="100000"></label><label for="x-rate">Pesos for $1 (check today's rate)<input id="x-rate" type="number" min="1" value="${st.b.rate}"></label><label for="x-usd">US dollars<input id="x-usd" readonly value="${(1e5 / st.b.rate).toFixed(2)}"></label></div><p class="sub">Ecuador uses US dollars.</p></div></section>
<section><div class="w"><h2>Packing list</h2><div class="cols" style="margin-top:20px">${Object.entries(PACK).map(([g, l]) => `<div class="grp"><h3 class="d">${g}</h3><div class="chk">${l.map(t => box("p-" + norm(t).replace(/[^a-z]+/g, "-").slice(0, 28), esc(t))).join("")}</div></div>`).join("")}</div></div></section>
<section class="tint"><div class="w"><h2>Useful Spanish</h2><ul class="say cols" style="margin-top:16px">${SAY.map(([e, s]) => `<li class="grp" style="margin:0"><b lang="es">${esc(s)}</b><small>${esc(e)}</small><button type="button" class="btn b" data-copy="${esc(s)}">Copy</button></li>`).join("")}</ul></div></section>
<section><div class="w two" style="margin-top:0"><div><h2>Safety and weather</h2><ul class="ok"><li>Bogotá, Medellín, the coffee region, Barichara and Cartagena are outside the UK's warning areas.</li><li>Use daylight transfers with trusted drivers. Recheck crowd advice before attending Carnival.</li><li>Taxis by app or called by the hotel. Never leave a drink.</li><li>From our friends: keep a low profile and leave fancy things out of sight. Stay in visited areas and don't wander alone. Use Uber often, because it is cheap, and avoid rush hour. People are very friendly, so enjoy it.</li><li>Coffee region: open again after the earthquake of 10 August 2026. Ask each hotel, and stay out of fenced buildings.</li><li>Ecuador: a state of emergency covers ${a("https://www.elcomercio.com/actualidad/seguridad/noboa-estado-excepcion-siete-provincias-ecuador/", "seven provinces near the coast")} for 60 days from 15 December. Quito, Otavalo, Cotopaxi and Cuenca are not in it.</li><li>Ecuador: more rain is possible in ${a("https://www.teleamazonas.com/actualidad/noticias/ecuador/fenomeno-nino-ecuador-2027-pronostico-lluvias-136333/", "February and March")}.</li></ul><ul class="ok no"><li>Avoid Ecuador's mainland coast and land travel between the two countries.</li><li>Check first: Santa Marta, Tayrona, Ciudad Perdida and Leticia.</li><li>Leave out for now: San Agustín and Tatacoa, because of attacks in Huila.</li></ul></div><aside><dl><dt>Colombia</dt><dd>Emergency 123</dd><dt>Ecuador</dt><dd>Emergency 911</dd><dt>UK advice</dt><dd>${a("https://www.gov.uk/foreign-travel-advice/colombia", "Colombia")}, ${a("https://www.gov.uk/foreign-travel-advice/ecuador", "Ecuador")}</dd><dt>Roads</dt><dd>${a("https://www.ecu911.gob.ec/consulta-de-vias/", "Ecuador, live")}</dd></dl></aside></div></section>
<section class="tint"><div class="w"><h2>Guides and further reading</h2><ul class="li cols" style="margin-top:16px">${GUIDES.map(guideLi).join("")}</ul></div></section>`; };

/* on the road */
const T = Travel({ walkSummary, $, esc, a, gm, full, by, doBy, store, iso, day, nice, framed, items, idxOn, saved, done, draw: () => draw(), file: (...x) => file(...x), profiles: () => X.profiles(), today: t => { const i = Plan.days.findIndex((_, i) => Plan.date(i) == t); return i < 0 ? "" : DP.card({ p: Plan.days[i].p, L: Plan.steps(i), ...Plan.extra(i) }); } });
V.now = () => tripNav() + T.views.now();
V.transport = () => tripNav(0, "transport") + T.views.transport();
const X = Explore({ toDay: i => toDay(i), chapters: r => chaptersOf(r).map(c => c[1]),
  guidePicks, audioLink, finishResults: () => finishResults?.(),
  filterCity(id) {
    const key = guideKeys[view];
    if (!key || st[key] === id) return false;
    st[key] = id;
    syncGuideLocation();
    refresh();
    return true;
  },
  loadGuides: () => loadGuides(), sightHref: (id, i) => PV.href(id, i), venueUrl, availability, picE, $, esc, a, gm, full, by, doBy, st, saved, pic, sv, eff, hrs, nice, day, iso, spot, T, store, soon, search: q => find(q) });

const DP = DayPlan({ venueUrl, menuLink, esc, a, gm, full, by, audioLink });
// Keep the original text shared by search, the booklet and narration intact.
// Split long reading paragraphs only at a sentence boundary near the middle.
const guideSentences = typeof Intl.Segmenter === "function" && new Intl.Segmenter("en", { granularity: "sentence" });
function guideProse(paragraphs) {
  return paragraphs.map(text => {
    let split = 0;
    if (guideSentences && text.length > 390) {
      const centre = text.length / 2;
      for (const { index } of guideSentences.segment(text)) {
        if (index < centre * .55 || index > centre * 1.45) continue;
        // Keep initials with surnames and quoted passages together.
        const before = text.slice(0, index).trimEnd();
        if (/(?:^|\s)\p{Lu}\.$/u.test(before) || before.split('"').length % 2 === 0 ||
            before.lastIndexOf("“") > before.lastIndexOf("”")) continue;
        if (Math.abs(index - centre) < Math.abs(split - centre)) split = index;
      }
    }
    const parts = split ? [text.slice(0, split).trimEnd(), text.slice(split)] : [text];
    return parts.map(part => `<p>${esc(part)}</p>`).join("");
  }).join("");
}
const PV = Visit({ guideProse, cardHeading, esc, a, gm, full, by, doBy, musBy, cover, chevron, metres, hrs, planBtn, DP, nice, pic, zid, doCard, musCard, placeCard });
const PP = PlacePage({ walkSummary, guideProse, explorer: X, audioLink, PV, hop, DP, whenOf, nights, picks, venueList, venueOrder, planBtn, zid, $, esc, a, gm, full, by, musBy, day, nice, pic, cover, guideLi, friendLi, book, doCard, musCard, placeCard, hrs, eff, T, framed });

const Bd = Board({ $, esc, a, gm, by, full, day, nice, hrs, framed, D: DP, draw: () => draw() });
V.planner = () => Bd.view();

/* search */
const IX = [...Object.keys(ROUTES).map(r => ["Trip", ROUTES[r].n, ROUTES[r].note, "#trip-" + r, ROUTES[r].days.map(d => d[1]).join(" ")]), ...PLACES.map(p => ["Place", p.n, p.one, "#" + p.id, [p.c, p.when, p.k, p.guide, p.todo, p.tip].flat().join(" ")]), ...DO.map(d => ["To do", d[1], by[d[2]].n + ". " + d[9], "#" + d[0], d[3] + " tour activity"]), ...MUSEUMS.map(m => ["Museum", m.n, by[m.p].n + ". " + m.one, "#" + m.id, m.g + m.look.join(" ")]), ...EAT.map(e => ["Restaurant", e[0], by[e[1]].n + ". " + e[2], "#" + e[1], e[3] + (e[6].friend ? " friends pick" : "") + " dinner lunch food eat"]), ...STAY.map(e => ["Hotel", e[0], by[e[1]].n + ". " + e[3], "#" + e[1], e[2] + " stay sleep hotel"]), ...GUIDES.map(g => ["Guide", g[0], g[2], g[3], (g[1] ? by[g[1]].n : "") + " tour guide"]), ...Object.entries(FRIENDS).flatMap(([id, groups]) => groups.flatMap(([group, items]) => items.map(([name, note]) => ["From friends", name, by[id].n + ". " + (note || group), "#" + id, group + " friend recommendation"]))), ...WALKS.map(w => ["Walk", w[1], w[3].join(", "), "#things", "self-guided walking route map"]), ...[["Transport", "Flights, buses, drivers and boats, with booking links", "#transport"], ["Shared costs", "Split what the group spends"], ["Bookings", "Hotel addresses, and a card for the taxi driver"], ["Money converter", "Pesos, dollars and euros"], ["Emergency numbers", "123 in Colombia, 911 in Ecuador"], ["Weather and today's plan", "Forecast for where you are today"], ["Offline and backup", "Save photos and your data"]].map(([n, s, h = "#now"]) => ["Tool", n, s, h, (h === "#transport" ? "flight plane bus driver transfer boat reservation " : "") + "tool phone taxi rate currency ambulance police"])].map(r => [...r, norm(r[1]), norm(r.slice(0, 3).join(" ") + " " + r[4])]);
function find(q) { const w = norm(q.trim()).split(/\s+/).filter(Boolean), at = {}; if (!w.length) return [];
  // Some venues are listed at two stops. Keep the stop with the search result.
  const key = (kind, name, place) => kind + name + (kind === "Restaurant" || kind === "Hotel" ? place : "");
  const put = r => at[key(r.kind, r.t, "#" + r.p)] = r; PLACES.forEach(p => put(X.rowOf.Place(p))); DO.forEach(d => put(X.rowOf.Do(d))); MUSEUMS.forEach(m => put(X.rowOf.Museum(m))); EAT.forEach(e => put(X.rowOf.Eat(e))); STAY.forEach(e => put(X.rowOf.Stay(e)));
  const has = (x, t) => x[6].includes(t) || /^[a-z]{3,}s$/.test(t) && new RegExp("\\b" + t.slice(0, -1) + "\\b").test(x[6]);
  return IX.filter(x => w.every(t => has(x, t))).map(x => [w.reduce((s, t) => s + (x[5].startsWith(t) ? 6 : x[5].includes(t) ? 4 : norm(x[2]).includes(t) ? 2 : 1), 0) + (x[0] == "Place" ? .5 : 0), x]).sort((p, q) => q[0] - p[0]).slice(0, 60).map(([, x]) => at[key(x[0], x[1], x[3])] ? { ...at[key(x[0], x[1], x[3])], r: "" } : { k: "x:" + x[0] + x[1], kind: x[0], t: x[1], sub: x[2], href: x[3] }); }
// Guide lists use the header search in place. Explicit map actions still use setQ.
let typing; const setQ = (q, now) => { st.q = q; $("q").value = q; $("qx").hidden = !q; clearTimeout(typing); if (view != "home") { location.hash = "home"; return; } now ? X.ask() : typing = setTimeout(() => X.ask(), 140); };
const searchLabels = {
  guide: "Search the guide", things: "Search things to do", eat: "Search restaurants",
  stay: "Search stays", museums: "Search museums and churches"
};
function syncSearch() {
  const input = $("q");
  input.placeholder = searchLabels[view] || "Search the guide";
  input.setAttribute("aria-label", input.placeholder);
  const value = searchLabels[view] ? st.find : view === "home" ? st.q : "";
  if (input.value !== value) input.value = value;
  $("qx").hidden = !value;
}
function searchInput(q, now) {
  if (!searchLabels[view]) return setQ(q, now);
  st.find = q;
  clearTimeout(typing);
  if (now) refresh();
  else {
    $("qx").hidden = !q;
    typing = setTimeout(refresh, 180);
  }
}
$("q").oninput = e => { loadGuides(); searchInput(e.target.value); };
$("q").onkeydown = e => {
  if (e.isComposing) return;
  if (e.key === "Escape") { e.preventDefault(); searchInput("", true); }
  if (e.key === "Enter") { searchInput(e.target.value, true); e.target.blur(); }
};
$("qx").onclick = () => { searchInput("", true); $("q").focus(); };
document.addEventListener("click", e => { const b = e.target.closest("[data-ask]"); if (b) { setQ(b.dataset.ask == "Our trip" ? "" : b.dataset.ask, 1); if (!GMap.split.matches) scrollTo({ top: 0, behavior: "instant" }); } });

/* files */
const file = (n, t, s) => { const l = document.createElement("a"); l.href = URL.createObjectURL(new Blob([s], { type: t })); l.download = n; l.click(); setTimeout(() => URL.revokeObjectURL(l.href), 5e3); };
const dls = { ics(r) { const D = s => s.replace(/-/g, ""), T = s => s.replace(/([\\;,])/g, "\\$1").replace(/\n/g, "\\n"), next = s => { const d = day(s); d.setDate(d.getDate() + 1); return iso(d); };
  const L = ROUTES[r].days.flatMap((d, i) => { const x = DAY[r][i]; return ["BEGIN:VEVENT", `UID:${r}-${x[0]}@colombia-ecuador-guide`, "DTSTAMP:20261223T180000Z", "DTSTART;VALUE=DATE:" + D(x[0]), "DTEND;VALUE=DATE:" + D(next(x[1] || x[0])), "SUMMARY:" + T(d[1]), "DESCRIPTION:" + T([d[3], (r == "all" ? Plan.steps(i) : scheduledDays(r, i).flatMap(([, , d]) => d.steps)).map(q => [q.at, q.t].filter(Boolean).join(" ")).join("\n"), d[4] && "Travel: " + d[4], x[3].length && "To do: " + x[3].map(k => doBy[k][1]).join("; "), x[4].length && "Eat: " + x[4].join("; "), x[5] && "Tip: " + x[5]].filter(Boolean).join("\n")), ...(x[2] ? ["LOCATION:" + T(full(by[x[2]]))] : []), "END:VEVENT"]; });
  const fold = l => { const o = []; let s = "", n = 0; for (const ch of l) { const b = new TextEncoder().encode(ch).length; if (n + b > 73) { o.push(s); s = " "; n = 1; } s += ch; n += b; } o.push(s); return o.join("\r\n"); };
  file(`trip-${r}.ics`, "text/calendar", ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Colombia Ecuador guide//EN", ...L, "END:VCALENDAR"].map(fold).join("\r\n") + "\r\n"); },
kml(r) { const ids = [...new Set(ROUTES[r].days.flatMap(d => d[2]))].map(i => by[i]); file(`trip-${r}.kml`, "application/vnd.google-earth.kml+xml", `<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>${esc(ROUTES[r].n)}</name>${ids.map(p => `<Placemark><name>${esc(p.n)}</name><description>${esc(p.when + ". " + p.one)}</description><Point><coordinates>${p.lon},${p.lat}</coordinates></Point></Placemark>`).join("")}</Document></kml>`); } };

/* events */
const pageIcons = { overview: "world", "trip-all": "trip", guide: "map", plan: "check", "booklet-all": "source" };
const menuToggle = $("menu-toggle");
const menuOpen = () => menuToggle.getAttribute("aria-expanded") === "true";
function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
}
menuToggle.onclick = () => setMenu(!menuOpen());
$("nav").addEventListener("click", () => setMenu(false));
for (const event of ["pointerdown", "focusin"]) {
  document.addEventListener(event, e => {
    if (menuOpen() && !e.target.closest("#menu-toggle,#nav")) setMenu(false);
  });
}
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && menuOpen()) {
    setMenu(false);
    menuToggle.focus({ preventScroll: true });
  }
});
matchMedia("(width < 740px), (max-width:1000px) and (height <= 500px)").addEventListener("change", () => setMenu(false));
addEventListener("hashchange", () => setMenu(false));
document.querySelector(".skip").onclick = e => { e.preventDefault(); main.focus(); main.scrollIntoView(); };
function showComparison(city) {
  if (city !== "bogota") return FieldGuide.openArchive(city);
  const request = visit;
  loadGuides().then(() => {
    if (visit !== request || view !== city) return;
    const button = main.querySelector(".cover-meta [data-archive]");
    if (button && typeof GuideArt !== "undefined" && typeof AUDIO !== "undefined") AudioGuide.compare(city, button);
    else FieldGuide.openArchive(city);
  });
}
main.addEventListener("click", e => {
  const link = e.target.closest('a[href^="#day-"]'), open = main.querySelector(".trip-more[open]");
  if (link && link.hash === location.hash && tripKey()) { e.preventDefault(); openDay(tripKey(), +link.hash.match(/\d+$/)[0]); }
  if (open && !e.target.closest(".trip-more summary")) open.open = false;
});
// A footer link to the open page goes back to its top.
document.querySelector("body>footer").addEventListener("click", e => {
  if (e.target.closest("a")?.hash === location.hash) scrollTo({ top: 0, behavior: "instant" });
});
document.addEventListener("keydown", e => {
  const open = e.key === "Escape" && main.querySelector(".trip-more[open]");
  if (open) { open.open = false; open.querySelector("summary").focus(); }
});
main.addEventListener("click", e => { const mt = e.target.closest("[data-mt]"); if (mt) { st.trip = mt.dataset.mt; st.q = ""; } const t = e.target.closest("button,a[data-to]"); if (!t) return; const d = t.dataset;
  if ("to" in d) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    finishArticle?.();
    const target = $(d.to || t.hash.slice(1));
    if (d.to) target?.focus({preventScroll:true});
    target?.scrollIntoView();
  }
  else if (d.archive) showComparison(d.archive);
  else if (d.s) { saved.has(d.s) ? saved.delete(d.s) : saved.add(d.s); store.set("saved", [...saved]); main.querySelectorAll(`[data-s="${d.s}"]`).forEach(b => b.setAttribute("aria-pressed", saved.has(d.s))); if (view == "things" && st.type == "Saved" || view === "guide" && st.savedOnly) draw(); }
  else if (d.k) { st[d.k] = d.v; refresh(); }
  else if (d.clear) { Object.assign(st, DEF[d.clear]); st.find = ""; syncGuideLocation(); refresh(); }
  else if ("doneFilters" in d) { closeGuideFilters(); main.querySelector(".filter-toggle").focus(); }
  else if (t.classList.contains("filter-toggle")) {
    filtersOpen = !filtersOpen;
    t.setAttribute("aria-expanded", filtersOpen);
  }
  else if (t.classList.contains("resize-map")) {
    const list = $("exlist"), top = list.getBoundingClientRect().top;
    const items = [...list.querySelectorAll("[data-pin],.rw")];
    const index = items.findIndex(el => el.getBoundingClientRect().bottom > top + 8);
    filtersOpen = false;
    mapView = !mapView;
    syncGuideLocation();
    draw(index <= 0);
    main.querySelector(".resize-map").focus({ preventScroll: true });
    if (index > 0) {
      const row = $("exlist").querySelectorAll("[data-pin],.rw")[index];
      if (row) $("exlist").scrollTop += row.getBoundingClientRect().top - $("exlist").getBoundingClientRect().top;
    }
  }
  else if (d.show) X.show(d.show);
  else if (d.goday) toDay(+d.goday, d.date);
  else if (d.cal) DayCal.open(d.cal, view == "now" ? T.day() : iso(), toDay);
  else if ("all" in d) { const l = [...main.querySelectorAll("details.day")], o = l.some(x => !x.open); l.forEach(x => x.open = o); t.textContent = o ? "Close all days" : "Open all days"; }
  else if (d.dl) dls[d.dl](d.r);
  else if ("print" in d) location.hash = "booklet-" + bookOf();
  else if (d.bt) { st.b.trip = d.bt; st.b.touched = 0; const y = scrollY; draw(); scrollTo({ top: y, behavior: "instant" }); }
  else if (d.copy) navigator.clipboard.writeText(d.copy).then(() => { t.textContent = "Copied"; setTimeout(() => t.textContent = "Copy", 1500); }, () => { t.textContent = "Select it"; }); });
function closeGuideFilters() {
  filtersOpen = false;
  main.querySelector(".filter-toggle")?.setAttribute("aria-expanded", "false");
}
document.addEventListener("pointerdown", e => {
  if (filtersOpen && !e.target.closest(".filter-toggle,.fbar")) closeGuideFilters();
});
document.addEventListener("keydown", e => {
  if (filtersOpen && e.key === "Escape") {
    closeGuideFilters();
    main.querySelector(".filter-toggle")?.focus();
  }
});
main.addEventListener("change", e => { const d = e.target.dataset; if (d.k) { st[d.k] = e.target.value; if (guideKeys[view] === d.k || d.k === "kind") syncGuideLocation(); refresh(); } if ("hop" in d) location.hash = e.target.value;
  if (d.c) { e.target.checked ? done.add(d.c) : done.delete(d.c); store.set("done", [...done]); const n = TODO.filter(t => done.has(t[0])).length;
    if ($("ov-due")) { $("ov-due").innerHTML = dueCount(); main.querySelector('.ov-quick a[href="#plan"] small').textContent = `${n} of ${TODO.length} tasks complete`; return; }
    $("cn").textContent = `${n} of ${TODO.length} done. Ticks are kept on this device only.`; $("cb").style.width = n / TODO.length * 100 + "%"; } });
main.addEventListener("input", e => { const d = e.target.dataset; if (d.b) { st.b[d.b] = Math.max(d.b == "people" ? 1 : 0, +e.target.value || 0); if (d.b === "people") st.b.touched = !!e.target.value; $("bars").innerHTML = bars(e.target.closest("[data-r]").dataset.r); }
  if (/^x-(cop|rate)$/.test(e.target.id)) { st.b.rate = +$("x-rate").value || 1; $("x-usd").value = ((+$("x-cop").value || 0) / st.b.rate).toFixed(2); } });
let shutAgain = [];
addEventListener("beforeprint", () => {
  finishArticle?.();
  finishResults?.();
  const r = tripKey();
  if (r) chaptersOf(r).forEach((_, k) => ensureChapter(r, k));
  shutAgain = [...main.querySelectorAll("details:not([open])")];
  shutAgain.forEach(x => x.open = true);
  Art.all(main);
  GMap.stills(main);
});
addEventListener("afterprint", () => { shutAgain.forEach(x => x.open = false); shutAgain = []; });

/* add something to a day of the plan */
main.addEventListener("click", e => { const b = e.target.closest("[data-plan]"); if (!b) return; const r = b.dataset.plan, m = /^sight:([\w-]+)\/(\d+)$/.exec(r), g = m && GUIDE[m[1]].sights[+m[2]], q = r.startsWith("do:") && doBy[r.slice(3)], w = r.startsWith("eat:") && EAT.find(e => e[0] === r.slice(4) && e[1] === b.closest(".fc").dataset.place), pid = m ? m[1] : q ? q[2] : w[1], name = g ? g.n : q ? q[1] : w[0], here = Plan.days.map((d, i) => d.p == pid ? i : -1).filter(i => i >= 0), d = document.createElement("dialog"); d.className = "nm";
  d.innerHTML = `<form method="dialog"><h2>${esc(name)}</h2><label for="pd-day">Day<select id="pd-day">${here.length ? `<optgroup label="Days in ${esc(Profile.short(by[pid].n))}">${here.map(i => `<option value="${i}">${Plan.label(Plan.date(i))}, ${esc(Plan.title(i))}</option>`).join("")}</optgroup>` : ""}<optgroup label="Other days">${Plan.days.map((x, i) => here.includes(i) ? "" : `<option value="${i}">${Plan.label(Plan.date(i))}, ${esc(Profile.short(by[x.p].n))}</option>`).join("")}</optgroup></select></label><label for="pd-at">Time<input id="pd-at" type="time" value="${w ? "19:30" : "10:00"}"></label><p class="sub">${here.length ? "" : "You have no day in this place yet."}</p><div class="row"><button class="btn" value="ok">Add</button><button class="btn b" value="" formnovalidate>Cancel</button></div></form>`;
  d.onclose = () => { if (d.returnValue == "ok") { Plan.add(+d.querySelector("#pd-day").value, { at: d.querySelector("#pd-at").value || "12:00", min: w ? 90 : q ? Math.min(600, q[4] * 60) : 75, k: w ? "eat" : q ? (q[3] == "Hike" ? "hike" : "tour") : "see", t: name, r, m: ALT[pid], q: g ? g.q : w ? w[6].q : q[10] + ", " + by[pid].c }); b.innerHTML = ico("check") + "In your plan"; } d.remove(); }; document.body.append(d); d.showModal(); });

/* routing */
const NAV = [["overview", "Overview"], ["trip-all", "Trip"], ["guide", "Guide"], ["plan", "Checklist"], ["booklet-all", "Booklet"]], OLD = { places: "guide", food: "eat", sleep: "stay", top: "home", itineraries: "trip-all", guides: "plan", before: "plan", map: "guide/map" };
// a day on the trip page, from the calendar, a link like #day-12, or another page
const toDay = (i, t) => {
  if (view === "now") return T.showDay(t);
  if (view === "planner") { Bd.show(i); return; }
  const r = tripKey() || "all", h = dayHash(r, i);
  if (location.hash.slice(1) === h) openDay(r, i); else location.hash = h;
};
const tripKey = () => view.startsWith("trip-") && ROUTES[view.slice(5)] ? view.slice(5) : "";
let view = "overview"; const T0 = document.title;
// the printed booklet is a file of its own, loaded when somebody opens it
let Bk = null, bkFiles = 0, toPaper = false; const loadBook = () => bkFiles ||= Promise.all([loadGuides(), new Promise((ok, no) => { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "booklet.css" + VER; l.onload = ok; l.onerror = no; document.head.append(l); }), ...["booklet.js", "booklet-map.js", "booklet-figures.js", "photos/print.js"].map(file => new Promise((ok, no) => { const s = document.createElement("script"); s.src = file + VER; s.onload = ok; s.onerror = no; document.head.append(s); }))]).then(() => { Bk = Booklet({ a, gm, venueUrl, availability, esc, by, full, whenOf, staysFor: openStays, PP, DP, done, framed }); }, () => { bkFiles = 0; throw 0; });
async function paperBook(k) { const key = ROUTES[k] || by[k] || k == "choice" ? k : "all"; try { await loadBook(); } catch { if (view.startsWith("booklet")) main.innerHTML = '<div class="w" style="padding-block:60px"><p>The booklet could not load. Check the connection and open it again.</p></div>'; return; } if (view != "booklet" + (k ? "-" + k : "") && view != "booklet") return; main.innerHTML = Bk.html(key); Bk.mount(main.querySelector(".bk-page")); if (toPaper) { toPaper = false; Bk.press(); } }
const bookOf = () => view.startsWith("trip-") ? view.slice(5) : by[view] ? view : view == "planner" ? "all" : "";
addEventListener("keydown", e => { if (!(e.metaKey || e.ctrlKey) || e.altKey || e.key.toLowerCase() != "p" || framed) return; if (view.startsWith("booklet") && Bk) { e.preventDefault(); Bk.press(); } else if (bookOf()) { e.preventDefault(); toPaper = true; location.hash = "booklet-" + bookOf(); } });
// Build the long lists below the story after the cover and map have painted.
// A section link or print command can demand them immediately.
let finishArticle, finishResults;
addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "f") {
    finishArticle?.();
    finishResults?.();
  }
});
function afterPaint(task) {
  requestAnimationFrame(() => {
    if (window.requestIdleCallback) requestIdleCallback(task, { timeout: 100 });
    else setTimeout(task, 0);
  });
}
function appendResults({ target, batches, html }, restore) {
  const container = $("exlist").querySelector(target);
  let pin = container.querySelectorAll(".guide-stop,.card,.fc").length;
  function append(all = false) {
    if (finishResults !== finish || !container.isConnected) return;
    const template = document.createElement("template");
    template.innerHTML = html(all ? batches.splice(0).flat() : batches.shift());
    const fragment = template.content;
    fragment.querySelectorAll(".guide-stop,.card,.fc").forEach(card => { card.dataset.pin = pin++; });
    Photos.fill(fragment);
    Art.fill(fragment);
    Shots.arm(fragment, main);
    PP.relatedPhotos(fragment);
    AudioGuide.updateLinks(fragment);
    container.append(fragment);
    if (!batches.length) finishResults = null;
    else afterPaint(() => append());
  }
  const finish = finishResults = () => append(true);
  if (restore) finish();
  else afterPaint(() => append());
}
function draw(fromTop = false) {
  finishArticle = finishResults = null;
  let sections;
  const h = view, r = h.startsWith("trip-") && ROUTES[h.slice(5)] ? h.slice(5) : 0, x = by[h] || musBy[h];
  const v = PV.at(h);
  const page = v ? PV.sight(v) : /^sight-/.test(h) ? `<div class="w" style="padding-block:60px"><p>Opening the guide…</p></div>` : h.startsWith("booklet") ? `<div class="w" style="padding-block:60px"><p>Laying out the pages…</p></div>` : V[h] ? V[h]() : r ? trip(r) : by[h] ? PP.html(by[h], fromTop ? build => { sections = build; } : null) : musBy[h] ? PV.museum(musBy[h]) : doBy[h] ? PV.activity(doBy[h]) : V.home();
  const reading = !!(v || by[h] || musBy[h] || doBy[h]);
  document.body.classList.toggle("reading", reading);
  if (reading || h === "home" || guideKeys[h]) X.render(page, reading);
  else main.innerHTML = page;
  if (reading) {
    GuideLinks.article(main, h);
    if (!sections && by[h]) GuideLinks.details(main, h);
  }
  const name = v ? v.s.n : x ? x.n : doBy[h] ? doBy[h][1] : r ? ROUTES[r].n : h == "home" ? "Route map" : NAV.find(n => n[0] == h)?.[1] || ({ museums: "Museums", things: "Do", eat: "Eat", stay: "Sleep", now: "Today", transport: "Transport", planner: "Edit trip" }[h] || ""); document.title = name ? name + " · " + T0 : T0;
  const bk = h.startsWith("booklet"); if (bk) paperBook(h.slice(8)); else Bk?.stop();
  const cur = bk ? "booklet-all" : r || h === "now" || h === "transport" || h === "planner" ? "trip-all"
    : h === "home" || guideKeys[h] || by[h] || v || musBy[h] || doBy[h] ? "guide" : h;
  if (!$("nav").children.length) $("nav").innerHTML = NAV.map(([i, t]) => `<a href="#${i}">${ico(pageIcons[i])}${t}</a>`).join("");
  for (const link of $("nav").children) {
    if (link.hash === "#" + cur) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  document.body.classList.toggle("home", h === "home"); document.body.classList.toggle("browsing", !!guideKeys[h]); document.body.classList.toggle("guide-map", mapView); syncSearch(); Photos.fill(main); GMap.stills(main); T.mount(main);
  const guideMap = X.mount();
  X.tripMap(r);
  X.profiles(r);
  if (r) showChapter(r, chapterAt(r, dayAt));
  PP.mount(main, guideMap, reading && (v?.p || by[home(h)]), v || musBy[h] || doBy[h]);
   h == "planner" ? Bd.mount() : Bd.stop(); Art.fill(main); spy(); Shots.arm(main); PV.mount(h, main); if (typeof AudioGuide != "undefined") AudioGuide.mount(main, guideMap, T);
  if (page.more) appendResults(page.more, !fromTop || listSpots[visit]);
  if (sections) {
    const article = main.querySelector(".reading-body .pp");
    const complete = finishArticle = () => {
      if (finishArticle !== complete || !article.isConnected) return;
      finishArticle = null;
      article.insertAdjacentHTML("beforeend", sections());
      GuideLinks.details(article, h);
      if (h === "bogota" && pendingReading) openReading();
      Photos.fill(article);
      GMap.stills(article);
      T.mount(article);
      Art.fill(article);
      Shots.arm(article);
      spy();
      if (typeof AudioGuide != "undefined") AudioGuide.mount(main, guideMap, T);
    };
    afterPaint(complete);
  }
}
// The Bogotá supplements live in the deferred part of the destination page.
let pendingReading;
function openReading() {
  const {editionTo:id,editionFocus:focus} = pendingReading;
  pendingReading = null;
  const panel = $(id === "bogota-walks" ? "p-walk" : "edition-" + id);
  if (!panel) return;
  panel.open = true;
  const target = focus && panel.querySelector("#" + CSS.escape(focus)) || panel;
  for (let d = target.closest("details"); d; d = d.parentElement.closest("details")) d.open = true;
  target.scrollIntoView({block:"start"});
}
main.addEventListener("click", e => {
  const link = e.target.closest("a[data-edition-to]");
  if (!link || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  pendingReading = link.dataset;
  if (view === "bogota") {
    e.preventDefault();
    finishArticle?.();
    if (pendingReading) openReading();
  }
});
// Back returns to where you were on the page, a new link starts at the top
try { history.scrollRestoration = "manual"; } catch {}
let visit = 0, visits = Date.now(); const spots = {}; addEventListener("scroll", () => { spots[visit] = scrollY; }, { passive: true });
let priorFilters;
// In the split layout the guide scrolls inside its own pane. Restore it
// before the return snapshot so the title lands back on the same card.
const listSpots = {};
function go() {
  if (guideKeys[view] && $("exlist")) listSpots[visit] = $("exlist").scrollTop;
  try { if (!history.state?.n) history.replaceState({ n: ++visits }, ""); visit = history.state.n; } catch { visit = ++visits; } clearTimeout(typing); if (location.hash.length > 1 && loadGuides) loadGuides(); let h = ""; try { h = decodeURIComponent(location.hash.slice(1)); } catch {} if (h.startsWith("planner-")) { Bd.receive(h.slice(8)); h = "planner"; } const gd = /^day-(?:(all|four|two|trek)-)?(\d+)$/.exec(h); let start = gd ? +gd[2] : -1; const leg = /^transport-([\w-]+)$/.exec(h)?.[1]; if (leg) { h = "transport"; if (view === h && $("leg-lists")) return T.showLeg(leg); }
  if (gd) {
    h = "trip-" + (gd[1] || "all");
    // Another day of the trip on screen: turn to its chapter without drawing the page again.
    if (h === view && $("t-days")) return openDay(tripKey(), start, spots[visit]);
  }
  const figure = h.endsWith("/figure");
  if (figure) h = h.slice(0,-7);
  h = OLD[h] || h || "overview";
  const archive = FieldGuide.archiveCity(h);
  if (archive) h = archive;
  const drawings = /^guide\/drawings(?:\/|$)/.test(h);
  if (drawings) h = h.replace("guide/drawings","guide");
  const listing = /^(guide|things|eat|stay|museums)(?:\/(?!map$)([a-zA-Z-]+))?(\/map)?$/.exec(h);
  const place = listing?.[2] || "all";
  const valid = listing && (place === "all" || by[place] || Object.hasOwn(regions, place));
  filtersOpen = false;
  mapView = !!(valid && listing[3]);
  if (valid) h = listing[1];
  st.find = "";
  if (priorFilters) {
    Object.assign(st, priorFilters);
    priorFilters = null;
  }
  if (valid && place !== "all") {
    priorFilters = Object.fromEntries(Object.keys(DEF[h]).map(k => [k, st[k]]));
    Object.assign(st, DEF[h], { [guideKeys[h]]: place });
  } else if (valid) st[guideKeys[h]] = "all";
  if (valid && h === "guide") {
    if (drawings) st.kind = "drawings";
    else if (st.kind === "drawings") st.kind = "all";
  }
  view = /^sight-/.test(h) || /^booklet(-|$)/.test(h) || V[h] || by[h] || musBy[h] || doBy[h] || (h.startsWith("trip-") && ROUTES[h.slice(5)]) ? h : "home"; const y = spots[visit], r = tripKey();
  if (r) {
    if (start < 0) start = idxOn(r, iso()); // on the road the trip opens at today
    dayAt = Math.min(Math.max(0, start), DAY[r].length - 1);
  }
  const resetScroll = y || scrollY;
  draw(!y);
  if (resetScroll) scrollTo({ top: y || 0, behavior: "instant" });
  if (figure && y == null) {
    // A cold link may land before the manuscript has loaded and replaced the shell.
    const entry = visit;
    loadGuides().then(() => document.fonts.ready).then(() => {
      if (entry !== visit) return;
      const drawing = main.querySelector("#reading-sheet");
      if (!drawing) return;
      drawing.focus({preventScroll:true});
      drawing.scrollIntoView({block:"start",behavior:"instant"});
    });
  }
  if (listSpots[visit] && $("exlist")) $("exlist").scrollTop = listSpots[visit];
  if (r && start >= 0 && y == null) openDay(r, dayAt);
  if (archive) showComparison(archive);
  if (leg && y == null) T.showLeg(leg);
}
// A place may also appear in recommendations below the fold.
function transitionCard(hash) {
  const href = `[href="${CSS.escape(hash)}"]`;
  for (const link of main.querySelectorAll(`a${href}:is(.guide-place,.card h3 a,.sg-heading a,.ov-chapter,.nx a,.chapter-places a,.guide-activity a)`)) {
    const title = link.matches(".ov-chapter") ? link.querySelector("h4")
      : link.matches(".nx a") ? link.querySelector("b") : link.closest("h2,h3") || link;
    const rect = title.getBoundingClientRect();
    if (rect.width && rect.bottom > 0 && rect.top < innerHeight) return { title, photo: link.closest(".guide-summary,.card,.sg")?.querySelector(".pic") };
  }
}
function transitionPage() {
  return {
    title: main.querySelector(".cover h1, .chapter-head:not([hidden]) h2, .ov-cover h1, .first h1:not(.sr)"),
    photo: main.querySelector(".cover>.cph")
  };
}
// Inside the atlas, animate the live text and photo after routing. Keep the
// map, audio visuals and the full-card link in their final positions.
const guideMotion = [];
function animatePage(previous, opening) {
  const target = opening ? transitionPage() : transitionCard(previous);
  if (!target?.title) return;
  const title = target.title.querySelector(".guide-place > span") || target.title;
  const photo = target.photo?.querySelector(":scope > img:not(.ar)");
  const ease = "cubic-bezier(.2,.8,.25,1)";
  const enter = (el, from, duration) => {
    if (el) guideMotion.push(el.animate([from, {}], { duration, easing: ease }));
  };
  if (opening) {
    enter(title, { transform: "translateY(10px) scale(.94)", opacity: .73 }, 210);
    enter(main.querySelector(".cover .lead, .first .lead, .chapter-head:not([hidden]) .chapter-places"), { transform: "translateY(6px)", opacity: .75 }, 180);
  } else {
    // Don't transform headings that contain a stretched link on other cards.
    enter(title, title.matches("span") ? { transform: "translateY(-5px)", opacity: .65 } : { opacity: .65 }, 180);
  }
  if (photo && !target.photo.querySelector(".ag-inline")) {
    enter(photo, { scale: opening ? 1.075 : 1.045 }, 260);
  }
}
function navigate(event) {
  for (const animation of guideMotion.splice(0)) animation.cancel();
  document.querySelectorAll("dialog[open]").forEach(d => d.close());
  const previous = new URL(event.oldURL).hash, from = view;
  const dayJump = tripKey() && location.hash.startsWith("#day-");
  go();
  // Never wait on a document snapshot, decoding, or a previous animation.
  if (!Element.prototype.animate || document.hidden || dayJump ||
      !matchMedia("screen and (prefers-reduced-motion:no-preference)").matches ||
      view.startsWith("booklet") || view === "home" || FieldGuide.archiveCity(location.hash.slice(1))) return;
  if (guideKeys[view] && guideKeys[from]) return;
  animatePage(previous, !guideKeys[view]);
}
addEventListener("hashchange", navigate);
document.addEventListener("gmfail", () => { if (view != "home") draw(); });
document.addEventListener("photos", () => { if (by[view]) PP.fillGallery(main, by[view]); Photos.fill(main); GMap.stills(main); Shots.arm(main); PV.mount(view, main); });
addEventListener("claude:export", e => { if ($("plist")) e.detail.setRows("#plist", PLACES.map(p => ({ Place: p.n, Country: p.c, When: whenOf(p), Guide: p.guide.join(" "), Highlights: p.todo.join("; "), "Getting there": p.how, "Good to know": p.tip, Price: p.fee || "", Saved: saved.has(p.id) ? "yes" : "", "Google Maps": gm(full(p)) }))); if ($("dolist")) e.detail.setRows("#dolist", DO.map(d => ({ Activity: d[1], Place: by[d[2]].n, Type: d[3], Time: hrs(d[4]), Price: d[7], Details: d[9], Start: d[10], Link: d[11], Saved: saved.has(d[0]) ? "yes" : "" })).concat(MUSEUMS.map(m => ({ Activity: m.n, Place: by[m.p].n, Type: MK[mk(m)], Time: m.time, Price: m.fee, Details: m.one, Start: m.n, Link: m.src || "", Saved: saved.has(m.id) ? "yes" : "" })))); });
window.claude?.hot?.snapshot(() => ({ ...st }));
// The long guides are a separate file, fetched once the first screen is up
let guides = 0; const loadGuides = () => guides ||= Promise.all(["field/edition-data.js", "guides.js", "place-essays.js", "editorial.js", "visits.js", "sights.js", "audio.js", "audio-art.js", "audio-studies.js"].map(f => new Promise((ok, no) => { const l = document.createElement("script"); l.src = f + VER; l.onload = ok; l.onerror = () => { guides = 0; no(); }; document.head.append(l); })).concat(AudioGuide.files())).then(() => {
  // Index the same article on its canonical page, including museum aliases.
  GuideEdition.applyDays();
  GuideLinks.init();
  const articleText = id => {
    const key = GuideLinks.get(id)?.id || id;
    return [GuideEdition.search(id) || GuideEdition.search(key), ...(SIGHT[key]?.facts || []).flat()].join(" ");
  };
  for (const row of IX) {
    const id = row[3].slice(1);
    if (row[0] !== "Place") {
      if (ONE[id]) row[6] += " " + norm([ONE[id].lead, ONE[id].intro[0], articleText(id)].join(" "));
      continue;
    }
    const text = GuideEdition.search(id);
    placeReading.set(id, text);
    row[6] += " " + norm(text);
  }
  completeAudioGuides();
  addGuideStudies(AUDIO, GuideArt.plates);
  for (const k in SIGHT) { const [p, i] = k.split("/"), s = GUIDE[p]?.sights[i]; if (s && !s.wiki?.length && SIGHT[k].wiki) s.wiki = SIGHT[k].wiki; }
  PLACES.forEach(p => { const g = GUIDE[p.id]; if (!g) return; const add = (kind, t, sub, more, h = "#" + p.id) => IX.push([kind, t, sub, h, more, norm(t), norm([kind, t, sub, more].join(" "))]); g.sights.forEach((s, i) => s.m || add(s.kind === "museum" ? "Museum" : "Sight", s.n, p.n + ". " + (s.lead || s.t), s.t + " " + s.look + " " + articleText(p.id + "/" + i), `#sight-${p.id}-${i}`)); g.walks.forEach(w => add("Walk", w.n, p.n + ". " + w.h, w.route.map(q => q.n).join(" ") + " hike walk")); g.eat.forEach(e => add("Dish", e.n, p.n + ". " + e.t, "food eat")); });
  if (view == "home") X.guidesReady();
  if (view === "guide" || view === "things" || view === "museums") refresh();
  if (by[view] || musBy[view] || doBy[view] || view.startsWith("sight-") || view.startsWith("trip-") || view == "now" || view == "planner") { const y = scrollY, open = [...main.querySelectorAll("details[id][open]")].map(e => e.id); draw(); open.forEach(id => { const e = $(id); if (e) e.open = true; }); scrollTo({ top: y, behavior: "instant" }); } }, () => {});
const start = d => { Object.assign(st, d && d.b ? d : {}); go(); Photos.start(); by[view] ? loadGuides() : setTimeout(loadGuides, 5000); };
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data);
if (!framed && "serviceWorker" in navigator && /^https:/.test(location.protocol)) navigator.serviceWorker.register("sw.js").catch(() => {});
if (!framed) { const l = document.createElement("link"); l.rel = "manifest"; l.href = "manifest.webmanifest"; const i = document.createElement("link"); i.rel = "apple-touch-icon"; i.href = "icon-192.png"; document.head.append(l, i); }
window.GUIDE_OK = 1;
}
