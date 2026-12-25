// Field recordings, system media controls and the historical comparisons
// that share the guide player.
const FieldGuide = (() => {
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
  const txt = s => String(s).replace(/[&<>"]/g, c => "&#" + c.charCodeAt(0) + ";");

  function bind(state, api) {
    const { el, item, track, title } = state;
    const id = el.dataset.agId, city = item.city || id.split("/")[0];
    const $ = sel => el.querySelector(sel);
    const message = $(".ag-field-status"), play = $("[data-ag-play]");
    let disposed = false, extra;
    const time = () => state.cue ?? state.media?.currentTime ?? state.time ?? 0;
    const status = text => {
      message.hidden = !text;
      message.querySelector("span").textContent = text || "";
    };
    const recorded = () => !!track && !state.fallback;
    const toggle = () => play?.click();

    // Field notes and recordings follow the text, before the further reading.
    const media = FIELD_NOTES.filter(n => n.places.includes(id)).map(n => ({...n, file:"field/"+n.key+".mp3",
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
    if (media.length) {
      const notes = document.createElement("section");
      notes.className = "ag-clips";
      notes.innerHTML = "<b>Also listen</b>" + media.map((n,i) => `<details>
        <summary>${txt(n.title)}<small>${n.key ? "Field note" : "Recording"}</small></summary>
        <button type="button" data-clip="${i}">${n.key ? "Listen to field note · Rowan (AI)" : "Play field recording"}</button>
        <p>${txt(n.text)}</p><a target="_blank" rel="noopener" href="${txt(n.url)}">${txt(n.credit)} ↗</a>
        ${n.licence ? '<a target="_blank" rel="noopener" href="'+n.licence+'">CC BY 4.0 ↗</a>' : ""}</details>`).join("");
      el.querySelector(".ag-tr > :is(.ag-reading,.ag-copy)").before(notes);
    }
    function endExtra() {
      if (!extra) return;
      const {audio, button, label} = extra;
      extra = null;
      audio.pause();
      button.textContent = label;
      button.removeAttribute("data-playing");
      systemPlayer();
    }
    el.querySelectorAll("[data-clip]").forEach(button => button.onclick = () => {
      const again = extra?.button === button;
      endExtra();
      if (again) return;
      status("");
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
    el.querySelectorAll("[data-clip]").forEach(button => {
      const plate = GuideArt.plates[media[button.dataset.clip].plate];
      if (!plate) return;
      const frame = document.createElement("div");
      frame.className = "ag-note-plate";
      button.after(frame);
      GuideArt.mount(frame, plate).draw(1);
    });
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
      endExtra,
      reset() { status(""); },
      panel(which) { if (which !== "tr") endExtra(); },
      update() {
        if (state.playing && !state.paused) { endExtra(); status(""); }
        systemPlayer();
      },
      destroy() {
        disposed = true;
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
