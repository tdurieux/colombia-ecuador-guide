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
  const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt() + ";"), BOX = ".cover>.cph,.mos .pic,.sg .pic,.dy>.pic,.vgal .pic,.venue-pair .pic,.city-photos .pic";
  const list = root => { const seen = new Set, out = []; root.querySelectorAll(BOX).forEach(b => { if (b.closest(".venue-pair") && !root.matches?.(".venue-pair")) return; const id = b.dataset.ph, P = Photos.list(id).length ? Photos.list(id) : Photos.list(b.dataset.fb), name = b.dataset.alt || b.closest(".cover")?.querySelector("h1")?.textContent || "", one = !b.matches(".cph") || !P.length;
      (P.length ? one ? [P[(+b.dataset.i || 0) % P.length]] : P : [null]).forEach(p => { const k = p ? p[0] : "art" + id; if (seen.has(k)) return; seen.add(k); out.push({ p, name, box: b }); }); }); return out; };
  function open(root, box) { const L = list(box?.closest(".venue-pair,.city-photos") || root); if (!L.length) return; const d = document.createElement("dialog"), hit = Photos.list(box?.dataset.ph)[+box?.dataset.i || 0]; let i = Math.max(0, L.findIndex(s => s.box == box || hit && s.p?.[0] == hit[0])), x0 = null; d.className = "shots"; d.setAttribute("aria-label", "Photos");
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
  // a small button on every picture, and a larger one on the cover
  const arm = root => root.querySelectorAll(BOX).forEach(b => { const c = b.matches(".cph") ? b.parentNode : b; if (c.querySelector(":scope>.zoomb")) return; const t = document.createElement("button"); t.type = "button"; t.className = "zoomb"; const n = (b.dataset.alt || c.querySelector("h1")?.textContent || "picture") + (b.closest(".venue-pair") ? " · photo " + (+b.dataset.i + 1) : ""); t.setAttribute("aria-label", (b.matches(".cph") ? "Photos of " : "See in big: ") + n); t.innerHTML = ico("full") + (b.matches(".cph") ? "<span>Photos</span>" : ""); t.onclick = e => { e.stopPropagation(); e.preventDefault(); open(root, b); }; c.append(t); if (!b.matches(".cph")) b.addEventListener("click", e => { if (!e.target.closest("a,button")) open(root, b); }); });
  return { arm, open };
})();

/* the page of one thing: a sight, an activity or a museum */
const Visit = x => {
  const { esc, a, gm, full, by, doBy, musBy, cover, aside, metres, hrs, eff, planBtn, T, spot, DP, nice, pic, zid, doCard, musCard, placeCard } = x;
  const G = id => typeof GUIDE == "undefined" ? null : GUIDE[id], ONE_ = id => typeof ONE == "undefined" ? null : ONE[id], SI = id => typeof SIGHT == "undefined" ? null : SIGHT[id];
  // who, when, made of; and what the makers wanted
  const facts = v => v?.facts?.length ? `<dl class="vft">${v.facts.map(([k, t]) => `<div><dt>${esc(k)}</dt><dd>${esc(t)}</dd></div>`).join("")}</dl>` : "", idea = v => v?.intent ? `<h2>The idea behind it</h2><p>${esc(v.intent)}</p>` : "";
  const href = (pid, i) => { const s = G(pid)?.sights[i]; return s?.m && musBy[s.m] ? "#" + s.m : `#sight-${pid}-${i}`; };
  const at = h => { const m = /^sight-([a-z-]+)-(\d+)$/.exec(h), s = m && by[m[1]] && G(m[1])?.sights[+m[2]]; return s ? { p: by[m[1]], i: +m[2], s } : null; };
  // the days of the plan when you are there
  const inPlan = test => Plan.days.map((d, i) => test(i) ? `<a href="#day-${i}">${esc(Plan.label(Plan.date(i)))}</a>` : 0).filter(Boolean).join(", ") || "Not yet";
  const gallery = (id, n) => { const L = Photos.list(id), c = Math.min(5, L.length - 1); return `<div data-vgal="${esc(id)}" data-n="${esc(n)}">${c > 0 ? `<div class="vgal v${c}">${[...Array(c)].map((_, i) => `<div class="pic" data-ph="${esc(id)}" data-i="${i + 1}" data-list="1" data-credit="1" data-alt="${esc(n)}"></div>`).join("")}</div>` : ""}</div>`; };
  const body = o => { const g = o.g; return `<div class="txt vis">${g.intro.map((t, i) => `<p${i ? "" : ' class="big-s"'}>${esc(t)}</p>`).join("")}${o.mid || ""}
${g.steps?.length ? `<h2>${o.steps}</h2><ol class="vst">${g.steps.map((s, i) => `<li><b>${i + 1}</b><div><h3>${esc(s.n)}${s.min ? `<small>${s.min < 60 ? s.min + " min" : (Math.round(s.min / 30) / 2 + " h").replace(".5", "½").replace("0½", "½")}</small>` : ""}</h3><p>${esc(s.t)}</p></div></li>`).join("")}</ol>` : ""}
${g.look?.length ? `<h2>Look closer</h2><ul class="vlk">${g.look.map(t => `<li>${ico("view")}<span>${esc(t)}</span></li>`).join("")}</ul>` : ""}
${g.know?.length ? `<h2>Know before you go</h2><dl class="vkn">${g.know.map(([k, t]) => `<div><dt>${esc(k)}</dt><dd>${esc(t)}</dd></div>`).join("")}</dl>` : ""}
${g.short ? `<p class="vsh">${ico("rain")}<span><b>Short of time, or bad weather?</b> ${esc(g.short)}</span></p>` : ""}${g.pair ? `<p class="vsh">${ico("walk")}<span><b>Goes well with</b> ${esc(g.pair)}</span></p>` : ""}
${o.more || ""}${g.unsure?.length ? `<p class="vun"><b>Not confirmed:</b> ${esc(g.unsure.join(" "))}</p>` : ""}${g.src?.length ? `<p class="vsr">Sources: ${g.src.map(([t, u]) => a(u, esc(t))).join(", ")}</p>` : ""}</div>`; };
  const near = (p, skip) => { const S = G(p.id)?.sights || [], n = S.length; return S.map((s, i) => i == skip ? "" : `<article class="card"><div class="pic z-${zid(p.id)}" data-ph="${s.m && !s.wiki ? s.m : p.id + "/" + i}">${Art.box("sight", s.kind || "viewpoint", zid(p.id), p.id + "/" + i)}</div><h3>${a(href(p.id, i), esc(s.n))}</h3><p>${esc(/^.*?[.!?](?=\s|$)/.exec(s.t)?.[0] || s.t)}</p>${x.audioLink(p.id + "/" + i)}</article>`).filter(Boolean); };
  const turn = (S, i, f) => `<nav class="nx" aria-label="Other sights">${[[i - 1, "Sight before"], [i + 1, "Next sight"]].map(([k, t]) => S[k] ? `<a href="${f(k)}"><small>${t}</small><b>${esc(S[k].n)}</b></a>` : "").join("")}</nav>`;

  const KW = { church: "Church", museum: "Museum", square: "Square", street: "Streets", building: "Building", ruin: "Ruins", fort: "Fortress", market: "Market", library: "Library", viewpoint: "Viewpoint", peak: "Peak", volcano: "Volcano", lake: "Lake", river: "River", waterfall: "Waterfall", hotspring: "Hot springs", beach: "Beach", island: "Island", reef: "Reef", forest: "Forest", trail: "Trail", cave: "Underground space", village: "Village", park: "Park", wildlife: "Wildlife", festival: "Festival", workshop: "Workshop", farm: "Farm", monument: "Monument" };
  const sight = ({ p, i, s }) => { const g = G(p.id), id = p.id + "/" + i, ref = `sight:${p.id}/${i}`, w = g.walks.find(w => w.route.some(r => r.n.length > 4 && s.n.includes(r.n))), S = Plan.days.flatMap((d, k) => Plan.steps(k).filter(q => q.r == ref).map(q => [k, q]));
    const v = SI(id), G1 = { intro: [s.t], look: [s.look, ...(v?.look || [])].filter(Boolean), unsure: v?.unsure, know: [...(v?.know || []), ["Open", s.open], ["Price", s.fee], ["Time you need", s.time], ["Weather", g.climate.t], ["Getting around", g.around], ["Safety", g.safe]].filter(q => q[1]), src: [...(v?.src || []), ...(s.s || []).map(k => g.src[k]).filter(Boolean)].filter((q, k, L) => L.findIndex(r => r[1] == q[1]) == k) }, mid = (v ? facts(v) + `<h2>The story</h2>` + v.story.map(t => `<p>${esc(t)}</p>`).join("") + idea(v) : "");
    const more = S.length ? `<h2>In your plan</h2><ul class="vpl">${S.map(([k, q]) => `<li><a href="#day-${k}">${esc(Plan.label(Plan.date(k)))}, ${q.at}</a><p>${esc(q.t)}</p>${q.why ? `<p class="sub">${esc(q.why)}</p>` : ""}</li>`).join("")}</ul>` : w ? `<h2>On foot</h2><p>It is a stop on the walk “${esc(w.n)}”, ${esc(w.h)}. ${a("#" + p.id, "See the walk")}</p>` : "";
    return `${cover(id, s.n, s.lead || `${KW[s.kind] || "A sight"} in ${p.n.replace(/ \(.*\)/, "")}, ${p.c}.`, [s.kind === "museum" ? ["#things", "Things to do"] : ["#guide", "Guide"], ["#" + p.id, p.n]], [["Open", esc(s.open)], ["Price", esc(s.fee)], ["Time", esc(s.time)], ["Altitude", metres(ALT[p.id])]])}<div class="w">${gallery(id, s.n)}<div class="two">${body({ g: G1, more, mid })}${aside([["Where", a("#" + p.id, esc(p.n))], ["In your plan", inPlan(k => Plan.steps(k).some(q => q.r == ref))]], planBtn(ref, s.n) + (s.url ? a(s.url, "Website", "btn b") : "") + T.openIn(s.q, s.ll || spot(s.m) || [p.lat, p.lon]))}</div>${turn(g.sights, i, k => href(p.id, k))}</div><section><div class="w"><h2>More to see in ${esc(p.n)}</h2><div class="grid" style="margin-top:18px">${near(p, i).join("")}</div></div></section>`; };

  const activity = d => { const p = by[d[2]], g = ONE_(d[0]) || { intro: [d[9], p.guide[0]], know: [["Good to know", p.tip]] };
    return `${cover(d[0], d[1], d[9], [["#things", "Things to do"], ["#" + p.id, p.n]], [["Time needed", hrs(d[4])], ["Effort", eff(d[5]) + " " + ["", "Easy", "Moderate", "Hard"][d[5]]], ["Price", esc(d[7])], ["Altitude", metres(ALT[p.id])], ["Booking", d[8] ? "Book ahead" : "Just turn up"]])}<div class="w">${gallery(d[0], d[1])}<div class="two">${body({ g, steps: "Step by step" })}${aside([["Meet or start", esc(d[10])], ["In your trip", inPlan(i => DAY.all[i][3].includes(d[0]))], ["Getting there", esc(p.how)]], planBtn("do:" + d[0], d[1]) + (d[11] ? a(d[11], "Prices and details", "btn b") : "") + T.openIn(d[10] + ", " + p.c, spot(d[0]) || spot(p.id)))}</div></div><section><div class="w"><h2>Also here and nearby</h2><div class="grid" style="margin-top:18px">${DO.filter(o => o != d).map(o => [Math.hypot(by[o[2]].lat - p.lat, by[o[2]].lon - p.lon), o]).sort((q, r) => q[0] - r[0]).slice(0, 3).map(q => doCard(q[1])).join("")}${placeCard(p)}</div></div></section>`; };

  const museum = m => { const p = by[m.p], S = G(m.p)?.sights || [], i = S.findIndex(s => s.m == m.id), s = S[i], ref = `sight:${m.p}/${i}`, g = ONE_(m.id) || { intro: [m.g], look: m.look }, v = i < 0 ? null : SI(m.p + "/" + i);
    return `${cover(m.id, m.n, m.one, [["#things", "Things to do"], ["#museums", "Museums"], ["#" + p.id, p.n]], [["City", esc(p.n)], ["Open", esc(m.open)], ["Entry", esc(m.fee)], ["Time", esc(m.time)]])}<div class="w">${gallery(m.id, m.n)}<div class="two">${body({ g, steps: "Room by room", mid: (v ? facts(v) + `<h2>The story</h2>` + v.story.map(t => `<p>${esc(t)}</p>`).join("") + idea(v) : "") })}${aside([["City", a("#" + p.id, esc(p.n))], ["In your plan", i < 0 ? "" : inPlan(k => Plan.steps(k).some(q => q.r == ref))], ["Open", esc(m.open)], ["Entry", esc(m.fee)], ["Time", esc(m.time)], ["Source", m.src ? a(m.src, "Hours and price") : "Not checked online"]], (i < 0 ? "" : planBtn(ref, m.n)) + T.openIn(m.n + ", " + full(p), spot(m.id)))}</div></div><section><div class="w"><h2>More in ${esc(p.n)}</h2><div class="grid" style="margin-top:18px">${near(p, i).slice(0, 7).join("") || MUSEUMS.filter(o => o.p == m.p && o != m).slice(0, 3).map(musCard).join("")}${placeCard(p)}</div></div></section>`; };

  // more photos of this one thing, asked for when its page opens
  const mount = (h, main) => { const v = at(h), d = doBy[h], m = musBy[h]; if (!v && !d && !m) return; const id = v ? v.p.id + "/" + v.i : h, p = v ? v.p : by[d ? d[2] : m.p], n = v ? v.s.n : d ? d[1] : m.n, wiki = [...(v?.s.wiki || []), ...(ONE_(h)?.wiki || [])];
    Photos.plenty(id, { pages: wiki, name: n, town: p.n.replace(/ \(.*\)/, "") }).then(ok => { const g = main.querySelector("[data-vgal]"); if (ok && g?.dataset.vgal == id) { g.outerHTML = gallery(id, n); Photos.fill(main); Shots.arm(main); } }); };
  return { sight, activity, museum, at, href, mount };
};
