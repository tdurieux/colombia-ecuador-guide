// The controls here share the existing guide player and its two clocks.
// Nearby guides uses a single position fix. Only the suggestions stay in the open panel.
const FieldGuide = (() => {
  const notebook = "guide.audio.notebook";
  const archives = {
    bogota: { route:"bogota/1890", label:"Compare maps", period:"1890 and today", icon:"map" },
    manizales: { route:"manizales/cathedral", label:"Compare cathedrals", period:"Before and after 1926", icon:"photo" }
  };
  function archiveButton(city) {
    if (!Object.hasOwn(archives, city)) return "";
    const { label, period, icon } = archives[city];
    return `<button type="button" class="ag-archive-open" data-archive="${city}"${city === "manizales" ? ' aria-haspopup="dialog"' : ""}>
      ${ico(icon)}<span>${label}</span><small>${period}</small></button>`;
  }
  const archiveCity = route => Object.keys(archives).find(id => archives[id].route === route);
  let book = { passages: [], visited: [] };
  try {
    const saved = JSON.parse(localStorage.getItem(notebook));
    if (Array.isArray(saved?.passages) && Array.isArray(saved.visited)) book = saved;
  } catch {}
  const clock = t => Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0");
  const keyOf = row => row.kind + "/" + row.id;
  const txt = s => String(s).replace(/[&<>"]/g, c => "&#" + c.charCodeAt(0) + ";");

  function destinations() {
    const list = [];
    for (const [id, guide] of Object.entries(GUIDE)) {
      guide.sights.forEach((s, i) => {
        const ll = s.ll || SPOT[s.m];
        const key = id + "/" + i;
        if (ll && AUDIO.sights[key]) list.push({ kind:"sight", id:key, title:s.n, ll });
      });
    }
    for (const [id, item] of Object.entries(AUDIO.visits)) {
      if (SPOT[id]) list.push({ kind:"visit", id, title:item.title, ll:SPOT[id] });
    }
    return list;
  }

  function bind(state, api) {
    const { el, item, track, title } = state;
    const here = { kind:el.dataset.agKind, id:el.dataset.agId, title };
    const city = item.city || here.id.split("/")[0];
    const $ = sel => el.querySelector(sel);
    const study = $(".ag-study"), message = $(".ag-field-status");
    const play = $("[data-ag-play]");
    let disposed = false, extra, limit;
    const time = () => state.cue ?? state.media?.currentTime ?? state.time ?? 0;
    const status = (text, action) => {
      message.hidden = !text;
      message.querySelector("span").textContent = text || "";
      const button = message.querySelector("button");
      button.textContent = action?.label || "";
      button.hidden = !action;
      button.onclick = action?.run || null;
    };
    const recorded = () => !!track && !state.voice?.value && !state.fallback;
    const toggle = () => play?.click();
    function reset() {
      limit = null;
      status("");
    }
    function tick(t) {
      if (disposed || !state.playing || state.paused || !recorded() || state.loading) return;
      if (limit && t >= limit - .025) {
        const end = limit;
        reset();
        toggle();
        api.seek(end, false);
        status("Chapter complete", { label:"Play next chapter", run:toggle });
        return true;
      }
    }
    function selectionStatus() {
      if (!limit) return status("");
      status("Stops after this chapter", {
        label:"Continue automatically", run:() => { limit = null; status(""); }
      });
    }
    function excerpt(idx) {
      api.start(idx);
      limit = track?.starts[idx+1];
      selectionStatus();
    }
    const length = i => clock(Math.round((track.starts[i+1] ?? track.duration) - track.starts[i]));
    const options = $(".ag-lengths");
    if (track) {
      options.innerHTML = '<button type="button">Introduction · '+length(0)+'</button><button type="button">Full guide · '+clock(Math.round(track.duration))+'</button>';
      options.firstChild.onclick = () => excerpt(0);
      options.lastChild.onclick = () => api.start(0);
    }

    // Only one options page is visible. Browsing it never changes the narration.
    const more = $(".ag-more"), menu = $(".ag-menu");
    const back = $('[data-ag-panel="scene"] span');
    let activePage;
    function page(button, heading, content) {
      const section = document.createElement("section");
      section.className = "ag-sheet";
      section.id = more.id + "-" + button.dataset.page;
      section.hidden = true;
      section.innerHTML = `<h3 tabindex="-1">${txt(heading)}</h3>${content}`;
      more.append(section);
      button.setAttribute("aria-controls", section.id);
      button.onclick = () => {
        activePage = { section, button, scroll:more.scrollTop };
        menu.hidden = true;
        section.hidden = false;
        back.textContent = "Options";
        more.scrollTop = 0;
        section.firstElementChild.focus({preventScroll:true});
      };
      return section;
    }
    function backToMenu(restoreFocus = true) {
      if (!activePage) return false;
      const { section, button, scroll } = activePage;
      activePage = null;
      endExtra();
      section.hidden = true;
      menu.hidden = false;
      back.textContent = "Back";
      more.scrollTop = scroll;
      if (restoreFocus) button.focus({preventScroll:true});
      return true;
    }

    const notebookEl = $(".ag-notebook");
    const nearbyId = $(".ag-more").id + "-nearby";
    notebookEl.innerHTML = `<button type="button" class="ag-action" data-mark>
        <svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4Z"/></svg>
        <span>Save passage</span><small></small></button>
      <small role="status"></small>
      <button type="button" class="ag-action" data-find-nearby aria-controls="${nearbyId}">${ico("near")}Find nearby guides<small>Within 1 km</small></button>
      <div id="${nearbyId}" class="ag-local" aria-live="polite"></div>
      <button type="button" class="ag-action" data-page="notebook">${ico("library")}Notebook<small></small></button>
      <button type="button" class="ag-action" data-page="chapters">
        <svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18M3 10h10M3 15h7M3 20h7M15 13l6 4-6 4z"/></svg>
        Play one chapter<small>${item.chapters.length} chapters</small>
      </button>`;
    const bookLink = $('[data-page="notebook"]');
    const bookPage = page(bookLink, "Notebook", '<div class="ag-book"></div><small role="status"></small>');
    const single = page($('[data-page="chapters"]'), "Play one chapter",
      '<p class="ag-hint">Choose a chapter. Playback stops when it ends.</p><div class="ag-subjects"></div>');
    item.chapters.forEach((c,i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "ag-single";
      b.setAttribute("aria-label", "Play only chapter " + (i+1) + " · " + c.t);
      b.innerHTML = `<small>${String(i+1).padStart(2,"0")}</small><span>${txt(c.t)}</span>
        ${track ? "<small>"+length(i)+"</small>" : ""}
        <svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="none" d="M6 4v16l13-8Z"/></svg>`;
      b.onclick = () => excerpt(i);
      single.querySelector(".ag-subjects").append(b);
    });
    const findNearby = $("[data-find-nearby]");
    const nearest = $(".ag-local");
    let request = 0, nearby = [];
    function clearNearby() {
      request++;
      nearby = [];
      findNearby.disabled = false;
      nearest.replaceChildren();
    }
    function suggest(location) {
      const { latitude, longitude, accuracy } = location.coords;
      const ll = [latitude, longitude];
      const choices = destinations().filter(r => keyOf(r) !== keyOf(here))
        .map(row => ({...row, distance:api.travel.km(ll, row.ll)})).filter(r => r.distance <= 1)
        .sort((a,b) => a.distance - b.distance).slice(0, 4);
      if (accuracy > 500) {
        nearest.textContent = "Location too imprecise. Try again outside.";
        return;
      }
      const distance = r => r.distance < .02 ? "Under 20 m" : api.travel.far(r.distance);
      nearby = choices;
      nearest.innerHTML = choices.length ? '<small>Straight-line distances</small>' + choices.map((r,i) =>
        `<div class="ag-note-row"><button type="button" data-nearby="${i}">${txt(r.title)}<small>Listen · ${distance(r)}</small></button>
          <a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${r.ll.join(",")}" aria-label="Map of ${txt(r.title)}">Map ↗</a></div>`).join("") : "No other guides within 1 km.";
    }
    nearest.onclick = e => {
      const b = e.target.closest("[data-nearby]");
      if (b) api.open(nearby[b.dataset.nearby]);
    };
    findNearby.onclick = () => {
      clearNearby();
      const id = request;
      findNearby.disabled = true;
      nearest.textContent = "Finding nearby guides…";
      const fail = err => {
        if (id !== request) return;
        findNearby.disabled = false;
        nearest.textContent = err?.code === 1 ? "Location is blocked in your browser." : "Position unavailable. Try again outside.";
      };
      try {
        navigator.geolocation.getCurrentPosition(location => {
          if (id !== request) return;
          findNearby.disabled = false;
          suggest(location);
        }, fail, {maximumAge:30000, timeout:20000, enableHighAccuracy:true});
      } catch { fail(); }
    };

    const notes = FIELD_NOTES.filter(n => n.places.includes(here.id));
    const links = item.sources || [];
    const media = notes.map(n => ({...n, file:"field/"+n.key+".mp3",
      url:n.url || AUDIO.places[n.places[0]].sources[n.source][1]}));
    if (city === "galapagos") media.push({
      title:"A Galápagos penguin calls", file:"field/penguin.mp3", text:"Field recording · 16 July 2025. Listen for the repeated calls over the water.",
      credit:"E bailey · CC0 · Audio from video", url:"https://commons.wikimedia.org/wiki/File:Gal%C3%A1pagos_Penguin_calling,_16_July_2025_-_Spheniscus_mendiculus.webm"
    });
    if (city === "leticia") {
      for (const [key, title, source] of [
        ["potoo", "Song of the common potoo", "Common_Potoo_(Nyctibius_griseus)_(W1CDR0000523_BD1).ogg"],
        ["screamer", "Calls of the horned screamer", "Horned_Screamer_(Anhima_cornuta)_(W1CDR0000523_BD3).ogg"]
      ]) media.push({
        title, file:"field/"+key+".mp3",
        text:"Amacayacu National Park, Colombia · August 1988. A 32-second excerpt, level adjusted and faded.",
        credit:"Richard Ranft · © The British Library Board", licence:"https://creativecommons.org/licenses/by/4.0/",
        url:"https://commons.wikimedia.org/wiki/File:"+source
      });
    }
    const visuals = [...el.querySelectorAll(".ag-studies button")];
    study.innerHTML = `${archiveButton(city)}
      ${media.map((n,i)=>`<button type="button" class="ag-action" data-page="clip-${i}">${ico("source")}<span>${txt(n.title)}</span><small>${n.key ? "Field note" : "Recording"}</small></button>`).join("")}
      ${links.length ? `<button type="button" class="ag-action" data-page="sources">${ico("source")}Sources and further reading</button>` : ""}
      ${visuals.length ? '<h4>Visual studies</h4>' + visuals.map((b,i)=>'<button type="button" class="ag-study-item" data-visual="'+i+'">'+b.innerHTML+'</button>').join("") : ""}`;
    media.forEach((n,i) => page($(`[data-page="clip-${i}"]`), n.title, `
        <button type="button" data-clip="${i}">${n.key ? "Listen to field note · Rowan (AI)" : "Play field recording"}</button>
        <p>${txt(n.text)}</p><a target="_blank" rel="noopener" href="${txt(n.url)}">${txt(n.credit)} ↗</a>
        ${n.licence ? '<a target="_blank" rel="noopener" href="'+n.licence+'">CC BY 4.0 ↗</a>' : ""}`));
    if (links.length) page($('[data-page="sources"]'), "Sources and further reading",
      links.map(([name,url])=>'<a target="_blank" rel="noopener" href="'+txt(url)+'">'+txt(name)+' ↗</a>').join(""));
    if ($(".ag-archive-open")) $(".ag-archive-open").onclick = () => {
      const cue = $('[data-ag-draw="jimenezPlan"]');
      if (cue) cue.click(); else openArchive(city);
    };
    study.querySelectorAll("[data-visual]").forEach(b => b.onclick = () => visuals[b.dataset.visual].click());
    function endExtra() {
      if (!extra) return;
      const {audio, button, label} = extra;
      extra = null;
      audio.pause();
      button.textContent = label;
      button.removeAttribute("data-playing");
      systemPlayer();
    }
    more.querySelectorAll("[data-clip]").forEach(button => button.onclick = () => {
      const again = extra?.button === button;
      endExtra();
      if (again) return;
      reset();
      if (state.playing && !state.paused) toggle();
      const audio = new Audio(media[button.dataset.clip].file);
      extra = { audio, button, label:button.textContent };
      systemPlayer();
      button.setAttribute("data-playing", "");
      button.textContent = "Stop listening";
      audio.onended = () => { if (extra?.audio === audio) endExtra(); };
      audio.play().catch(() => {
        if (extra?.audio !== audio) return;
        endExtra();
        status("Clip unavailable. The text is still available.");
      });
    });
    more.querySelectorAll("[data-clip]").forEach(button => {
      const plate = GuideArt.plates[media[button.dataset.clip].plate];
      if (!plate) return;
      const frame = document.createElement("div");
      frame.className = "ag-note-plate";
      button.after(frame);
      GuideArt.mount(frame, plate).draw(1);
    });

    const passageTime = () => state.currentStamp ? Number(state.currentStamp.dataset.agTime)
      : track?.cues[state.idx].findLast(s => s <= time() + .025) ?? 0;
    function updatePassage() {
      const t = passageTime();
      const saved = book.passages.some(r => keyOf(r) === keyOf(here) && r.time === t);
      const mark = $("[data-mark]");
      mark.querySelector("span").textContent = saved ? "Saved" : "Save passage";
      mark.querySelector("small").textContent = clock(t) + " · " + item.chapters[state.idx].t;
      mark.classList.toggle("saved", saved);
    }
    function renderBook() {
      const visited = book.visited.some(r => keyOf(r) === keyOf(here));
      const rows = (items, kind) => items.map((row,i) =>
        `<div class="ag-note-row"><button type="button" data-entry="${kind}" data-i="${i}">${txt(row.title)}
          <small>${kind === "passages" ? clock(row.time)+" · "+txt(row.label) : "Open guide"}</small></button>
          <button type="button" aria-label="Remove ${txt(row.title)}" data-remove="${kind}" data-i="${i}">×</button></div>`).join("");
      updatePassage();
      bookLink.querySelector("small").textContent = [
        book.passages.length && book.passages.length + " saved",
        book.visited.length && book.visited.length + " visited"
      ].filter(Boolean).join(" · ");
      bookPage.querySelector(".ag-book").innerHTML = `
        <button type="button" class="ag-action" data-been aria-pressed="${visited}">${ico("pin")}<span>${txt(title)}</span><small>${visited ? "✓ Visited" : "Mark visited"}</small></button>
        ${book.passages.length ? '<h4>Saved passages</h4>'+rows(book.passages,"passages") : ""}
        ${book.visited.length ? '<h4>Visited</h4>'+rows(book.visited,"visited") : ""}
        <small class="ag-hint">${book.passages.length ? "Saved on this device." : "Choose Save passage in Options to bookmark the paragraph you’re listening to."}</small>`;
    }
    function changeBook(e) {
      const button = e.target.closest("button");
      if (!button) return;
      const d = button.dataset;
      let info = "";
      if (d.entry) {
        const row = book[d.entry][d.i];
        if (!api.open(row, d.entry === "passages" ? row.time : null)) {
          bookPage.querySelector("[role=status]").textContent = "This guide is unavailable.";
        }
        return;
      }
      if (d.remove) book[d.remove].splice(+d.i,1);
      else if ("been" in d) {
        const i = book.visited.findIndex(r=>keyOf(r)===keyOf(here));
        if (i < 0) book.visited.unshift(here);
        else book.visited.splice(i,1);
      } else if ("mark" in d) {
        const idx = state.idx;
        const t = passageTime();
        const label = item.chapters[idx].t;
        book.passages = book.passages.filter(r=>keyOf(r)!==keyOf(here)||r.time!==t);
        book.passages.unshift({...here, time:t, label});
      }
      try { localStorage.setItem(notebook, JSON.stringify(book)); }
      catch { info = "Browser storage unavailable. Saved for this session only."; }
      renderBook();
      const source = "mark" in d ? notebookEl : bookPage;
      source.querySelector("[role=status]").textContent = info;
      if (source === bookPage) bookPage.querySelector("[data-been]").focus({preventScroll:true});
    }
    $("[data-mark]").onclick = changeBook;
    bookPage.onclick = changeBook;
    renderBook();

    // Register only supported hardware actions. Unsupported actions throw
    // individually on some mobile browsers.
    const session = navigator.mediaSession;
    const handlers = {
      play: () => { if (!state.playing || state.paused) toggle(); },
      pause: () => { if (state.playing && !state.paused) toggle(); },
      previoustrack: api.previous,
      nexttrack: () => api.step(state.idx + 1),
      seekto: e => api.seek(e.seekTime),
      seekbackward: e => api.seek(time() - (e.seekOffset || 10)),
      seekforward: e => api.seek(time() + (e.seekOffset || 10))
    };
    let sessionTitle;
    function systemPlayer() {
      if (!session) return;
      const chapter = !disposed && state.playing && recorded() && !extra ? item.chapters[state.idx].t : "";
      if (sessionTitle === chapter && sessionTitle !== undefined) {
        if (chapter) session.playbackState = state.paused ? "paused" : "playing";
        return;
      }
      if (sessionTitle === undefined && !chapter) return;
      sessionTitle = chapter;
      for (const [action,handler] of Object.entries(handlers)) {
        try { session.setActionHandler(action, chapter ? handler : null); } catch {}
      }
      try {
        session.playbackState = chapter ? state.paused ? "paused" : "playing" : "none";
        session.metadata = chapter ? new MediaMetadata({ title:chapter, artist:title, album:"Colombia & Ecuador" }) : null;
      } catch {}
    }
    return {
      tick, reset, updatePassage, endExtra, backToMenu,
      finishSpeech(idx) {
        if (!limit || limit !== track.starts[idx+1]) return false;
        reset();
        api.hold(idx+1);
        status("Chapter complete", { label:"Play next chapter", run:toggle });
        return true;
      },
      panel(which) {
        backToMenu(false);
        if (which === "more") updatePassage();
        else {
          clearNearby();
          endExtra();
        }
      },
      update() {
        options.hidden = !track;
        if (!state.playing) reset();
        if (state.playing && !state.paused) {
          endExtra();
          if (!limit) status("");
        }
        systemPlayer();
      },
      destroy() {
        disposed = true;
        clearNearby();
        reset();
        endExtra();
        systemPlayer();
      }
    };
  }

  const planMarkup = `<div class="ag-reveal">
        <div class="ag-old-map"></div>
        <div class="ag-then"><img src="field/bogota-1890.jpg" alt="1890 street plan of Bogotá"></div>
        <span class="ag-plan-loading" role="status">Loading 1890 plan…</span>
        <i></i>
      </div>
      <label>1890<input aria-label="Reveal historical view" type="range" min="0" max="100" value="50">Today</label>`;

  // Both layers use the same 1100 × 900 crop. Leave the engraved river
  // untouched and trace the avenue on the street layer alone.
  const riverMarkup = () => `<div class="ag-reveal ag-river">
    <div class="ag-present">
      <img src="field/bogota-streets.svg" alt="Today's street plan of central Bogotá">
      <svg viewBox="0 0 1100 900" aria-hidden="true">
        <path d="M289 316 L376 308 Q449 293 490 308 Q515 315 560 343 L614 376.5 L670 411 Q699 430 720 435 L840 458"/>
        <path class="ag-river-leg" d="M614 376.5 L670 411 Q699 430 720 435 L840 458"/>
        <circle cx="614" cy="376.5" r="10"/>
      </svg>
      <span>Av. Jiménez</span>
    </div>
    <div class="ag-then"><img src="field/bogota-river.webp" alt="The San Francisco River on the 1890 plan"><span><b>San Francisco </b>River</span></div>
    <i></i>
    <label><span>1890</span><input aria-label="Reveal historical view" type="range" min="0" max="100" value="50"><span>Today</span></label>
    <a target="_blank" rel="noopener" href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a>
    <button type="button" class="ag-plan-full" aria-label="Enlarge historical comparison">${ico("full")}</button>
  </div>`;

  // The range and enlarged comparison share a single divider. Position is a
  // function of the spoken passage, so a seek or speed change needs no timer.
  function planReveal(onManual) {
    const views = new Set();
    let split = 50, manual = false, dragging = false;
    function show(value) {
      if (value === split) return;
      split = value;
      for (const draw of views) draw(value);
    }
    function follow(progress, street) {
      if (dragging || progress == null) return;
      const ease = t => t * t * (3 - 2 * t);
      const ramp = (from, to) => ease(Math.max(0, Math.min(1, (progress - from) / (to - from))));
      // Start on today's street, reveal the river as it is named, then
      // leave both sides visible for the comparison at the end.
      const target = 50 + 26 * ramp(.46, .61) - 26 * ramp(.68, .92);
      for (const draw of views) draw.marker?.(street);
      if (!manual) show(target);
    }
    function connect(container) {
      const range = container.querySelector("input");
      const river = container.querySelector(".ag-river");
      const path = container.querySelector(".ag-river-leg");
      const dot = path?.nextElementSibling;
      const length = path?.getTotalLength?.();
      function draw(value) {
        if (range.disabled) return;
        container.style.setProperty("--split", value.toFixed(2) + "%");
        river?.toggleAttribute?.("data-early", value < 43);
        river?.toggleAttribute?.("data-late", value > 66);
        river?.toggleAttribute?.("data-today", value < 17);
        river?.toggleAttribute?.("data-past", value > 83);
        if (range.valueAsNumber !== Math.round(value)) range.value = Math.round(value);
      }
      if (length) draw.marker = progress => {
        const point = path.getPointAtLength(length * (progress ?? 0));
        dot.setAttribute("cx", point.x);
        dot.setAttribute("cy", point.y);
      };
      views.add(draw);
      draw(split);
      range.oninput = () => {
        manual = true;
        show(range.valueAsNumber);
        onManual?.();
      };
      range.onpointerdown = e => {
        dragging = true;
        range.setPointerCapture(e.pointerId);
      };
      range.onlostpointercapture = () => {
        dragging = false;
      };
      return () => { views.delete(draw); dragging = false; };
    }
    return { connect, follow, reset() { manual = false; show(50); } };
  }

  function openArchive(city, reveal) {
    const plan = city === "bogota";
    const dialog = document.createElement("dialog");
    dialog.className = "ag-archive";
    const old = GUIDE_PHOTOS["audio/old-church"][0], modern = GUIDE_PHOTOS["manizales/4"][0];
    const credit = p => `<a href="${txt(p[2])}" target="_blank" rel="noopener">${txt(p[1])} ↗</a>`;
    dialog.setAttribute("aria-label", plan ? "Bogotá in 1890 and today" : "Manizales cathedral comparison");
    dialog.innerHTML = `<header><strong>${plan ? "Bogotá · 1890 and today" : "Manizales · Two cathedrals"}</strong>
      <button type="button" aria-label="Close comparison">×</button></header>
      ${plan ? planMarkup :
      `<div class="ag-archive-pair">
        <figure><img src="${old[0]}" alt="Timber cathedral with paired towers"><figcaption>Before 1926 · Timber</figcaption></figure>
        <figure><img src="${modern[0]}" alt="Concrete cathedral with a central spire"><figcaption>2007 · Concrete</figcaption></figure>
      </div>`}
      <p>${plan ? "Drag the slider to see where the river ran beneath today’s Avenida Jiménez. The alignment is approximate." :
        "Look above the three entrance arches. Two towers framed the old façade. After the 1926 fire, the new cathedral shifted the emphasis to a single central spire."}</p>
      <small>${plan ? '<a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:AGHRC_(1890)_-_Plano_de_Bogot%C3%A1.jpg">Agustín Codazzi · Atlas of Colombia, 1890 · Public domain ↗</a>' : credit(old)+" · "+credit(modern)+' · <a href="'+modern[5]+'" target="_blank" rel="noopener">Licence</a>'}</small>`;
    document.body.append(dialog);
    dialog.showModal();
    let map;
    dialog.querySelector("button").onclick = () => dialog.close();
    dialog.onclose = () => {
      map?.stop();
      dialog.remove();
      if (location.hash === "#" + archives[city].route) history.replaceState(history.state, "", "#" + city);
    };
    if (plan) map = mountPlan(dialog, false, reveal);
    return dialog;
  }

  // The atlas is georeferenced offline with GDAL (scripts/bogota-plan.sh).
  // Drawn uses the same linear latitude/longitude coordinates as the raster.
  function mountPlan(container, inline = false, reveal = planReveal()) {
    if (inline) container.innerHTML = riverMarkup();
    const range = container.querySelector("input");
    const host = container.querySelector(".ag-old-map");
    const img = container.querySelector(".ag-then img");
    const loading = container.querySelector(".ag-plan-loading");
    const disconnect = reveal.connect(container);
    let enlarged;
    if (inline) container.querySelector(".ag-plan-full").onclick = () => {
      enlarged = openArchive("bogota", reveal);
    };
    function ready() {
      if (img.naturalWidth) loading?.remove();
      else {
        if (inline) {
          container.querySelector(".ag-reveal").replaceWith(document.createTextNode("Map unavailable"));
          return;
        }
        range.disabled = true;
        loading.textContent = "1890 plan unavailable";
      }
    }
    img.onload = img.onerror = ready;
    if (img.complete) ready();
    if (inline) {
      const streets = container.querySelector(".ag-present img");
      streets.onerror = () => container.classList.add("ag-street-error");
      if (streets.complete && !streets.naturalWidth) streets.onerror();
      return {
        get enlarged() { return !!enlarged?.open; },
        stop() { enlarged?.close(); disconnect(); }
      };
    }
    let map;
    function align() {
      const box = map?.box();
      if (!box || !host.clientWidth) return;
      const [south,west,north,east] = box;
      const x = host.clientWidth/(east-west), y = host.clientHeight/(north-south);
      img.style.transform = "matrix("+[x/100000,0,0,y/100000,(-74.082-west)*x,(north-4.609)*y].join(",")+")";
    }
    map = GMap.make(host,{plain:true,street:true,quiet:true,page:true,fitLimit:1600,onTransform:align});
    const core = [{lat:4.597,lon:-74.0795},{lat:4.604,lon:-74.0705}];
    // Show the present avenue on the modern half only. The historic river
    // remains visible as printed in the original plan.
    const line = typeof AUDIO === "undefined" ? [] : GMap.featureLine(AUDIO.features.jimenez.line);
    map.set([],{core,line,pad:8,instant:true});
    align();
    return {
      get enlarged() { return !!enlarged?.open; },
      stop() { enlarged?.close(); disconnect(); map.stop(); }
    };
  }
  return { bind, archiveButton, archiveCity, openArchive, mountPlan, planReveal };
})();
