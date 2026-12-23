// Recorded destination, sight and activity guides with device speech as an offline fallback.
// Uses type-specific chapters from AUDIO (audio.js), which lazy-loads with guides.js.
const AudioGuide = (() => {
  const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt() + ";");
  const synth = () => typeof speechSynthesis !== "undefined" ? speechSynthesis : null;
  const SPEEDS = [0.75, 0.9, 1, 1.15, 1.25, 1.3, 1.5, 1.75, 2, 2.5, 3];
  let speed = 1;
  try {
    const saved = Number(localStorage.getItem("guide.audio.speed"));
    if (SPEEDS.includes(saved)) speed = saved;
  } catch {}
  const PLAY = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/></svg>';
  const PAUSE = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zm6 0h4v14h-4z" fill="currentColor" stroke="none"/></svg>';
  const CHEVRON = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  const MIC = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 0 0 14 0m-7 7v4"/></svg>';
  const PREV = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5v14"/><path fill="currentColor" stroke="none" d="M19 4 7 12l12 8z"/></svg>';
  const NEXT = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 5v14"/><path fill="currentColor" stroke="none" d="M5 4l12 8-12 8z"/></svg>';

  let active = null;
  function recording(kind, id) {
    const key = kind + "s/" + id;
    const track = typeof GUIDE_AUDIO !== "undefined" && GUIDE_AUDIO[key];
    return track && { ...track, src: `audio/${key}.mp3?rev=${track.version}` };
  }
  const clock = t => Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0");
  let voices = [], preferred = "";
  try { preferred = localStorage.getItem("guide.audio.voice") || ""; } catch {}

  function voiceOptions(select) {
    const group = select.querySelector("optgroup");
    group.replaceChildren(...voices.map(v => new Option(v.name + " (" + v.lang + ")", v.voiceURI)));
    select.value = voices.some(v => v.voiceURI === preferred) ? preferred : "";
    select.parentElement.hidden = !voices.length;
    const el = select.closest(".ag");
    el.querySelector(".ag-narrator").hidden = !!voices.length;
    el.querySelector(".ag-progress").hidden = !!select.value;
    el.querySelector(".ag-estimate").hidden = !select.value;
  }
  function loadVoices() {
    voices = (synth()?.getVoices() || []).filter(v => /^en[-_]/i.test(v.lang));
    document.querySelectorAll("[data-ag-voice]").forEach(voiceOptions);
  }
  loadVoices();
  if (synth()?.addEventListener) synth().addEventListener("voiceschanged", loadVoices);

  const pickVoice = uri => {
    if (!voices.length) loadVoices();
    return voices.find(v => v.voiceURI === uri)
      || voices.find(v => /natural|enhanced|premium|samantha|google/i.test(v.name))
      || voices[0] || null;
  };

  const entry = (kind, id) => {
    if (typeof AUDIO === "undefined") return null;
    return AUDIO[kind + "s"]?.[id] || null;
  };

  // Cards and detail pages share one player outside the re-rendered page.
  let dock, opener, sceneController, guideMap;
  const dockSize = new ResizeObserver(entries => {
    if (dock && entries[0].target === dock) document.body.style.setProperty("--player-height", dock.offsetHeight + "px");
  });
  function link(kind, id, title, mode) {
    const item = entry(kind, id);
    if (!item) return "";
    const track = recording(kind, id);
    const length = track ? clock(Math.round(track.duration)) : `~${item.mins} min`;
    const attrs = `data-ag-open="${esc(id)}" data-kind="${kind}" data-title="${esc(title)}"`;
    const label = mode === "hero" ? esc(item.city ? AUDIO.types[item.type].label : item.title || AUDIO.types[item.type].label) : "Listen";
    const hint = `Listen to ${esc(title)} · ${length}`;
    const caption = `<span${label === "Listen" ? " data-action-label" : ""}>${label}</span>${mode === "hero" ? "" : `<small>${length}</small>`}`;
    const play = `<button type="button" class="listen${mode === "icon" ? " icon-only" : ""}" ${attrs} data-duration="${length}" aria-label="${hint}" title="${hint}">
      <span class="listen-icon">${PLAY}</span>${mode === "icon" ? "" : caption}
    </button>`;
    if (mode !== "hero") return play;
    const type = !item.city && item.title ? esc(AUDIO.types[item.type].label) + " · " : "";
    return `<div class="listen-head">${play}
      <div class="listen-meta"><span>${type}${length}</span>
        <button type="button" class="listen-text" ${attrs} data-script>Transcript</button>
      </div>
    </div>`;
  }

  function updateLinks() {
    document.querySelectorAll(".listen").forEach(button => {
      const current = active && active.el.dataset.agId === button.dataset.agOpen && active.el.dataset.agKind === button.dataset.kind;
      const action = current ? active.paused ? "Resume" : "Pause" : "Listen to";
      if (button.dataset.action === action) return;
      button.dataset.action = action;
      const label = button.querySelector("[data-action-label]");
      if (label) label.textContent = current ? action : "Listen";
      button.querySelector(".listen-icon").innerHTML = current && !active.paused ? PAUSE : PLAY;
      button.title = action + " " + button.dataset.title + " · " + button.dataset.duration;
      button.setAttribute("aria-label", button.title);
      button.classList.toggle("current", !!current);
    });
  }

  function closePlayer() {
    stop();
    sceneController?.destroy();
    sceneController = null;
    dockSize.disconnect();
    document.body.style.removeProperty("--player-height");
    dock?.remove();
    dock = null;
    document.body.classList.remove("listening");
    if (opener?.isConnected) opener.focus({preventScroll:true});
  }

  function open(button) {
    const {kind, agOpen:id, title} = button.dataset;
    const script = button.hasAttribute("data-script");
    guideMap?.opt.onAudioOpen?.();
    if (!dock || dock.firstElementChild.dataset.agId !== id || dock.firstElementChild.dataset.agKind !== kind) {
      stop();
      if (!dock) {
        dock = document.createElement("aside");
        dock.className = "audio-dock";
        dock.setAttribute("aria-label", "Audio player");
        document.body.append(dock);
        dockSize.observe(dock);
        document.body.classList.add("listening");
      }
      sceneController?.destroy();
      dock.innerHTML = card(kind, id, title);
      bindPlayer(dock.firstElementChild);
    }
    opener = button;
    const el = dock.firstElementChild;
    const play = el.querySelector("[data-ag-play]");
    if (script || !play) panel(el, "tr");
    else play.click();
    if (script || !button.isConnected || button.matches(":focus-visible")) (script ? el.querySelector('[data-ag-panel="tr"]') : play || el.querySelector("[data-ag-close]")).focus({preventScroll:true});
  }

  function mount(root, map) {
    if (guideMap !== map) guideMap?.scenes(null);
    guideMap = map;
    sceneController?.attach();
    if (!root.dataset.audioBound) {
      root.dataset.audioBound = "1";
      root.addEventListener("click", e => {
        const button = e.target.closest("[data-ag-open]");
        if (button) open(button);
      });
    }
    updateLinks();
  }

  // Resolve the paragraph tags against both clocks. A device voice reports a
  // character position within a chapter, whereas Rowan reports media seconds.
  function scenesFor(id, item, track) {
    const city = item.city || id.split("/")[0];
    const scenes = audioPhotoCues(item, track);
    if (!scenes.length) scenes.push({ photo: item.photo || id, ch: 0, offset: 0, time: 0 });
    return scenes.map((scene, i) => {
      const [p, n] = scene.photo.split("/");
      const sight = GUIDE[p]?.sights[n];
      // A comparison can move to another town. Only the opening scene
      // can use the activity's own coordinates as a fallback.
      const location = scene.city || city;
      const place = PLACES.find(p => p.id === location);
      const ll = scene.ll || sight?.ll || SPOT[sight?.m] || (i === 0 && SPOT[id]);
      const photo = GUIDE_PHOTOS[scene.photo][scene.index || 0];
      const name = scene.name || photo[4] || sight?.n || place.n;
      const [lat, lon] = ll || [place.lat, place.lon];
      const area = !ll && !!(sight || item.city);
      const marker = item.city && ll === SPOT[id] ? item.title : scene.sightName || name;
      const t = area ? place.n + " · Area map" : marker;
      return { ...scene, name, photo, area, point: { k: String(i), num: i + 1, t, lat, lon, z: zoneOf(location).id } };
    });
  }

  function bindScenes(el, item, track, jump) {
    const scenes = scenesFor(el.dataset.agId, item, track);
    // Photos can span several named features. Keep the two timelines
    // independent so a street can light up without replacing the photo.
    const links = [...el.querySelectorAll("[data-ag-map]")];
    const mentions = item.chapters.flatMap((chapter, ch) => (chapter.mentions || []).map(ref => {
      const { index, key, start, at } = ref;
      const feature = AUDIO.features[key] || AUDIO.scenes[key];
      const [city, sight] = feature.photo?.split("/") || [];
      const [lat, lon] = feature.ll || GUIDE[city].sights[sight].ll;
      const offset = chapter.s.split("\n\n").slice(0, index).reduce((n, p) => n + p.length + 2, start);
      const from = track?.cues[ch][index];
      const to = track?.cues[ch][index + 1] ?? track?.starts[ch + 1] ?? track?.duration;
      return { ch, offset, feature, lat, lon, time: track && from + at * (to - from) };
    }));
    const root = el.querySelector(".ag-scene");
    const thumb = el.querySelector(".ag-thumb");
    root.innerHTML = `<div class="ag-frame">
      <div class="ag-image">
        <button type="button" class="ag-enlarge">${ico("full")}</button>
        <button type="button" class="ag-art-toggle" aria-label="Drawing" aria-pressed="true" hidden>${ico("edit")}<span>Drawing</span></button>
        <div class="ag-credit"></div>
      </div>
      <div class="ag-detail">
        <div class="ag-map" role="group"></div>
        <span class="ag-location"></span>
      </div>
    </div>
    <div class="ag-legend">
      <button type="button" data-ag-view></button>
      <span class="ag-place"></span>
      <div class="ag-step"${scenes.length === 1 ? " hidden" : ""}>
        <button type="button" aria-label="Previous scene">${CHEVRON}</button>
        <span></span>
        <button type="button" aria-label="Next scene">${CHEVRON}</button>
      </div>
    </div>
    ${item.walk ? '<small class="ag-route-note">Dotted lines show stop order only</small>' : ""}
    <div class="ag-film" role="group" aria-label="Jump to a photo" ${scenes.length < 2 ? "hidden" : ""}>
      ${scenes.map((scene, i) => `<button type="button" title="${esc(scene.name)}${track ? " · " + clock(scene.time) : ""}" aria-label="Play scene ${i + 1} · ${esc(scene.name)}">
        <img loading="lazy" src="${esc(scene.photo[0])}" alt=""><span>${i + 1}</span></button>`).join("")}
    </div>`;
    const frame = root.querySelector(".ag-frame");
    const locationLabel = root.querySelector(".ag-location");
    const mapEl = root.querySelector(".ag-map");
    const image = root.querySelector(".ag-enlarge");
    const credit = root.querySelector(".ag-credit");
    const name = root.querySelector(".ag-place");
    const toggle = root.querySelector("[data-ag-view]");
    const [prev, next] = root.querySelectorAll(".ag-step button");
    const film = root.querySelector(".ag-film");
    const overview = el.querySelector(".ag-overview");
    let current = -1, map, dialog, playing = false, focus = null, allStops = false;
    let detail, rendered;
    const selectScene = scene => {
      if (!scene) return;
      panel(el, null);
      jump(scene);
    };
    Array.from(film.children).forEach((btn, i) => btn.onclick = () => {
      view(false);
      selectScene(scenes[i]);
    });
    // Keep pictures and drawings on separate clocks. A sketch may start
    // halfway through a photograph and finish before the next scene.
    const drawings = GuideArt.cues(item, track);
    const artButton = root.querySelector(".ag-art-toggle");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let drawing, illustration, enlarged, fraction = 0, animation, original = false;
    function drawProgress(value) {
      fraction = reduced.matches ? 1 : GuideArt.clamp(value);
      illustration?.draw(fraction);
      enlarged?.draw(fraction);
      if (drawing?.plate.map && map && rendered === detail) {
        if (fraction >= .5) return map.line(detail.line);
        const feature = AUDIO.features[drawing.plate.map];
        const path = GuideArt.trace(feature.line, fraction * 2);
        map.line(detail.route.concat(GMap.featureLine(path, feature.axis)));
      }
    }
    function animate() {
      animation = null;
      const audio = active?.el === el && active.media;
      if (!drawing || !audio || audio.paused || reduced.matches || original) return;
      if (!dialog?.open && !(drawing.plate.map ? mapEl : image).offsetWidth) return;
      drawProgress((audio.currentTime - drawing.time) / (drawing.end - drawing.time));
      if (fraction < (drawing.plate.map ? .5 : 1)) animation = requestAnimationFrame(animate);
    }
    function renderArt() {
      illustration?.remove();
      illustration = null;
      const plate = drawing?.plate;
      const hasArt = plate && !plate.map;
      artButton.hidden = !hasArt;
      artButton.setAttribute("aria-pressed", String(!original));
      artButton.title = original ? "Show drawing" : "Show original photograph";
      const scene = scenes[current];
      const visible = hasArt && !original;
      if (visible) illustration = GuideArt.mount(image, plate);
      credit.hidden = !!(visible && !plate.photo);
      image.setAttribute("aria-label", visible ? "Enlarge drawing · " + plate.title : "Enlarge photo · " + scene.name);
      name.textContent = name.title = visible ? plate.title : scene.caption;
      if (dialog?.open) showLarge();
      drawProgress(fraction);
    }
    artButton.onclick = () => {
      original = !original;
      renderArt();
    };
    function illustrate(cue, progress) {
      if (cue !== drawing) {
        if (drawing?.plate.map && map && rendered === detail) map.line(detail.line);
        drawing = cue;
        original = false;
        if (cue) view(!!cue.plate.map);
        renderArt();
      }
      if (!cue) return;
      drawProgress(progress);
      if (!animation && !reduced.matches && fraction < 1) animation = requestAnimationFrame(animate);
    }
    // Both the chapter index and the inline transcript shortcuts seek to
    // the same drawing, including a second trace in the same paragraph.
    const shortcuts = [...el.querySelectorAll("[data-ag-draw]")];
    if (shortcuts.length) {
      const index = document.createElement(shortcuts.length > 1 ? "details" : "div");
      index.className = "ag-studies";
      if (shortcuts.length > 1) index.innerHTML = `<summary>Drawings (${shortcuts.length})</summary>`;
      el.querySelector(".ag-topics").after(index);
      shortcuts.forEach((button, i) => {
        const cue = drawings[i];
        const link = document.createElement("button");
        link.type = "button";
        link.innerHTML = button.innerHTML;
        if (track) {
          const stamp = document.createElement("small");
          stamp.textContent = clock(cue.time);
          link.append(stamp);
        }
        index.append(link);
        link.onclick = button.onclick = () => {
          selectScene(cue);
          view(!!cue.plate.map);
          if (original) { original = false; renderArt(); }
          (cue.plate.map && toggle.offsetWidth ? toggle : image).focus({ preventScroll: true });
        };
      });
    }

    function framePhoto() {
      const btn = film.children[current];
      if (!btn || !film.clientWidth) return;
      film.scrollLeft = btn.offsetLeft - (film.clientWidth - btn.offsetWidth) / 2;
      film.scrollTop = btn.offsetTop - (film.clientHeight - btn.offsetHeight) / 2;
    }
    // On a page without an overview, keep the same all-stops option on
    // the local map. On Guide pages only this button moves the big map.
    overview.onclick = () => {
      if (guideMap) return guideMap.frameStops();
      allStops = !allStops;
      view(true);
      showMap();
    };
    function view(showDetail) {
      root.classList.toggle("show-map", showDetail);
      toggle.innerHTML = showDetail ? ico("photo") + "<span>Photo</span>" : ico("map") + "<span>Map</span>";
      toggle.setAttribute("aria-label", showDetail ? "Show photo" : "Show detail map");
      if (showDetail) renderDetail();
    }
    view(false);
    toggle.onclick = () => view(!root.classList.contains("show-map"));

    // One-finger swipes page between the two panels on narrow players.
    // Leave pinch zoom, mouse drags and the full-screen map to the map engine.
    let swipe;
    frame.addEventListener("touchstart", e => {
      swipe = e.touches.length === 1 && toggle.offsetWidth ? e.touches[0] : null;
    }, { passive: true });
    frame.addEventListener("touchend", e => {
      if (!swipe || e.touches.length) return;
      const end = e.changedTouches[0], dx = end.clientX - swipe.clientX;
      if (Math.abs(dx) > Math.max(42, Math.abs(end.clientY - swipe.clientY) * 1.4)) view(dx < 0);
      swipe = null;
    }, { passive: true });
    frame.addEventListener("touchcancel", () => { swipe = null; });
    prev.onclick = () => selectScene(scenes[current - 1]);
    next.onclick = () => selectScene(scenes[current + 1]);

    // The local camera is independent of the page map. Delay creation
    // until the panel is visible, including after a seek in the mini player.
    function renderDetail() {
      if (!detail || rendered === detail || !mapEl.clientWidth || !mapEl.clientHeight) return;
      map ||= GMap.make(mapEl, {
        plain: true, page: true, street: true, imagery: true, quiet: true,
        num: true, pickDirect: true, fitLimit: 1800,
        swipePanels: () => !!toggle.offsetWidth,
        onPick: pick
      });
      map.set(detail.rows, { ...detail, instant: !rendered });
      rendered = detail;
      if (drawing?.plate.map) drawProgress(fraction);
    }
    function pick(row) {
      if (allStops) {
        allStops = false;
        showMap();
      }
      selectScene(row.num === current + 1 && focus ? focus : scenes[row.num - 1]);
    }
    function updateOverview() {
      if (!detail) return;
      overview.hidden = !allStops && (detail.rows.length < 2 || (!!guideMap && !playing));
      overview.querySelector("span").textContent = allStops ? "Follow" : "All stops";
      overview.title = guideMap ? "Frame audio stops on the overview map"
        : allStops ? "Follow narration" : "Show all audio stops";
      if (!playing || !guideMap || guideMap.opt.showingCard?.()) return;
      guideMap.scenes({
        rows: detail.rows.map(point => ({ ...point, k: "audio:" + point.k, scene: true })),
        sel: "audio:" + detail.sel, line: detail.route, jump: pick
      });
    }
    function showMap() {
      if (current < 0) return;
      const scene = scenes[current];
      const point = focus ? { ...scene.point, lat: focus.lat, lon: focus.lon, t: focus.feature.name } : scene.point;
      const { k, lat, lon, t } = point;
      const feature = focus?.feature || scene.street;
      const radius = feature?.radius ?? (scene.area && !focus ? .012 : .001);
      mapEl.setAttribute("aria-label", "Detail map · " + t);
      locationLabel.textContent = t;
      locationLabel.hidden = name.textContent === t;
      // Do not draw a walking path through approximate area coordinates
      // or the optional comparison. Keep repeated stops at one pin.
      const points = new Map(), route = [];
      for (const [i, other] of scenes.entries()) {
        if (other.area || (item.walk && item.chapters[other.ch].topic === "Compare")) continue;
        const p = other.point;
        const key = p.lat + "," + p.lon;
        if (!points.has(key)) points.set(key, p);
        const previous = scenes[i - 1];
        if (item.walk && previous && !previous.area) {
          route.push(...GMap.stopLine(previous.point, p, i === current));
        }
      }
      // A street mention may temporarily move the current numbered pin.
      if (focus) {
        const original = scene.point.lat + "," + scene.point.lon;
        if (points.get(original)?.k === k) points.delete(original);
      }
      points.set(lat + "," + lon, point);
      const rows = [...points.values()];
      const core = allStops ? rows.slice() : [{ lat: lat - radius, lon }, { lat: lat + radius, lon }];
      const line = route.slice();
      if (feature?.line) {
        core.push(...feature.line.map(([lat, lon]) => ({ lat, lon })));
        line.push(...GMap.featureLine(feature.line, feature.axis));
      }
      detail = { rows, route, sel: k, pad: { top: 36, right: 51, bottom: 30, left: 24 }, core, line };
      updateOverview();
      renderDetail();
    }
    const observer = new ResizeObserver(() => { framePhoto(); renderDetail(); });
    observer.observe(mapEl);
    observer.observe(film);

    function showLarge() {
      const scene = scenes[current];
      dialog.querySelector("img").src = scene.photo[0];
      dialog.querySelector("img").alt = scene.name;
      enlarged?.remove();
      enlarged = illustration ? GuideArt.mount(dialog.querySelector(".spic"), drawing.plate) : null;
      enlarged?.draw(fraction);
      dialog.querySelector("b").textContent = illustration ? drawing.plate.title : scene.name;
      dialog.querySelector("span").innerHTML = credit.hidden ? "Schematic drawing" : credit.innerHTML;
      dialog.querySelector(".sgo.p").disabled = prev.disabled;
      dialog.querySelector(".sgo.n").disabled = next.disabled;
      dialog.querySelector("i").textContent = (current + 1) + " / " + scenes.length;
    }
    image.onclick = () => {
      dialog = document.createElement("dialog");
      dialog.className = "shots ag-gallery";
      dialog.setAttribute("aria-label", "Audio guide photo");
      dialog.innerHTML = `<div class="spic"><img></div><div class="scap"><b></b><span></span><i></i></div>
        <button type="button" class="sgo p" aria-label="Previous audio scene">${ico("back")}</button>
        <button type="button" class="sgo n" aria-label="Next audio scene">${ico("next")}</button>
        <button type="button" class="sx" aria-label="Close">${ico("close")}</button>`;
      dialog.querySelector(".sx").onclick = () => dialog.close();
      dialog.querySelector(".sgo.p").onclick = prev.onclick;
      dialog.querySelector(".sgo.n").onclick = next.onclick;
      let start;
      dialog.ontouchstart = e => { start = e.touches.length === 1 ? e.touches[0] : null; };
      dialog.ontouchend = e => {
        if (!start || e.touches.length) return;
        const end = e.changedTouches[0], dx = end.clientX - start.clientX;
        if (Math.abs(dx) > Math.max(50, Math.abs(end.clientY - start.clientY))) (dx < 0 ? next : prev).click();
      };
      dialog.onkeydown = e => {
        if (e.key === "ArrowLeft") prev.click();
        if (e.key === "ArrowRight") next.click();
      };
      dialog.onclose = () => { enlarged = null; dialog.remove(); dialog = null; };
      document.body.append(dialog);
      showLarge();
      dialog.showModal();
    };

    function show(i) {
      if (i === current || i < 0) return;
      film.children[current]?.removeAttribute("aria-current");
      current = i;
      film.children[i].setAttribute("aria-current", "step");
      framePhoto();
      const scene = scenes[i];
      const [src, author, source, , , license] = scene.photo;
      const label = scene.area && scene.point.t.startsWith(scene.name + " · ") ? "" : scene.name + " · ";
      scene.caption = name.textContent = name.title = scene.area ? label + scene.point.t : scene.name;
      prev.disabled = i === 0;
      next.disabled = i === scenes.length - 1;
      root.querySelector(".ag-step span").textContent = (i + 1) + " / " + scenes.length;
      image.setAttribute("aria-label", "Enlarge photo · " + scene.name);
      const img = new Image();
      img.alt = scene.name;
      img.onerror = () => {
        if (!image.contains(img)) return;
        img.remove();
        thumb.hidden = true;
        image.disabled = true;
        credit.textContent = "Photo unavailable";
        view(true);
      };
      image.disabled = false;
      image.querySelector("img")?.remove();
      image.prepend(img);
      img.src = thumb.src = src;
      thumb.hidden = false;
      credit.innerHTML = `<a href="${esc(source)}" target="_blank" rel="noopener">${esc(author)}</a>` +
        (license ? ` · <a href="${esc(license)}" target="_blank" rel="noopener">License</a>` : "");
      if (dialog?.open) showLarge();
      showMap();
    }

    const scripted = scenes.filter(scene => !scene.fromMention);
    el.querySelectorAll("[data-ag-scene]").forEach((button, i) => {
      button.onclick = () => {
        panel(el, null);
        view(false);
        jump(scripted[i]);
        image.focus({ preventScroll: true });
      };
    });
    links.forEach((button, i) => {
      button.onclick = () => {
        panel(el, null);
        allStops = false;
        jump(mentions[i]);
        view(true);
        toggle.offsetWidth ? toggle.focus({ preventScroll: true }) : image.focus({ preventScroll: true });
      };
    });
    function follow(reached) {
      const i = scenes.findLastIndex(reached);
      if (i < 0) return;
      const ref = mentions.findLastIndex(reached);
      const mention = mentions[ref], scene = scenes[i];
      const next = mention && (mention.ch > scene.ch || mention.ch === scene.ch && mention.offset >= scene.offset) ? mention : null;
      if (next !== focus) {
        links[mentions.indexOf(focus)]?.removeAttribute("aria-current");
        focus = next;
        if (focus && links[ref]) {
          links[ref].setAttribute("aria-current", "location");
          followTranscript(links[ref]);
        }
        if (i === current) showMap();
      }
      show(i);
    }
    function attach() {
      if (guideMap && allStops) {
        allStops = false;
        showMap();
      } else updateOverview();
    }
    show(0);
    return {
      attach,
      card(open) {
        if (open) guideMap?.scenes(null);
        else updateOverview();
      },
      playback(on) {
        if (playing === on) return;
        playing = on;
        if (!on) guideMap?.scenes(null);
        updateOverview();
      },
      sync(time) {
        follow(s => s.time <= time + .025);
        const cue = drawings.find(d => d.time <= time + .025 && d.end > time + .025);
        illustrate(cue, cue && (time - cue.time) / (cue.end - cue.time));
      },
      speech(ch, offset) {
        follow(s => s.ch < ch || s.ch === ch && s.offset <= offset);
        const cue = drawings.find(d => d.ch === ch && d.offset <= offset && d.until > offset);
        illustrate(cue, cue && (offset - cue.offset) / (cue.until - cue.offset));
      },
      destroy() { cancelAnimationFrame(animation); observer.disconnect(); guideMap?.scenes(null); map?.stop(); dialog?.close(); }
    };
  }

  function card(kind, id, title) {
    const item = entry(kind, id);
    if (!item || !item.chapters?.length) return "";
    const meta = AUDIO.types?.[item.type] || { label: "Audio guide" };
    const track = recording(kind, id);
    const canSpeak = !!track || !!synth();
    const chapters = item.chapters.map((c, i) =>
      `<button type="button" class="ag-ch" data-ag-ch="${i}"><b>${String(i + 1).padStart(2, "0")}</b>${esc(c.t)}${track ? `<span>${clock(track.starts[i])}</span>` : ""}</button>`
    ).join("");
    const topics = item.chapters.map((c, i) => c.topic
      ? `<button type="button" data-ag-topic="${i}">${esc(c.topic)}</button>` : "").join("");
    const script = item.chapters.map((c, i) => {
      const paragraphs = c.s.split("\n\n").map((text, j) => {
        const time = track?.cues?.[i]?.[j];
        const stamp = time == null ? "" : `<button type="button" class="ag-stamp" data-ag-time="${time}" aria-label="Play from ${clock(time)}">${clock(time)}</button>`;
        const cue = c.scenes?.find(scene => scene.index === j);
        const scene = cue && AUDIO.scenes[cue.key];
        const label = scene?.sightName || scene?.name;
        const shortcut = scene && canSpeak ? `<button type="button" data-ag-scene aria-label="Show ${esc(label)} and jump to this passage">
          <img loading="lazy" src="${esc(GUIDE_PHOTOS[scene.photo][scene.index || 0][0])}" alt="">${esc(label)}</button>` : "";
        const study = canSpeak ? (c.drawings || []).filter(d => d.index === j).map(ref =>
          `<button type="button" data-ag-draw="${esc(ref.key)}">${ico("edit")}${esc(GuideArt.plates[ref.key].title)}</button>`
        ).join("") : "";
        let body = "", end = 0;
        for (const ref of c.mentions || []) {
          if (ref.index !== j || !canSpeak) continue;
          const feature = AUDIO.features[ref.key] || AUDIO.scenes[ref.key];
          const label = "Show " + feature.name + " on the map and jump to this passage";
          body += esc(text.slice(end, ref.start)) + `<button type="button" data-ag-map="${esc(ref.key)}" title="${esc(label)}" aria-label="${esc(label)}">${esc(ref.text)}</button>`;
          end = ref.start + ref.text.length;
        }
        return `<div class="ag-line">${stamp}<div>${shortcut}${study}<p>${body}${esc(text.slice(end))}</p></div></div>`;
      }).join("");
      return `<div class="ag-sec" data-ag-sec="${i}"><h3>${esc(c.t)}</h3>${paragraphs}</div>`;
    }).join("");
    const marks = track ? track.starts.slice(1).map(t => `<i style="left:${100 * t / track.duration}%"></i>`).join("") : "";
    const reading = item.sources?.map(([label, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ↗</a>`).join("");
    const name = `ag-${kind}-${id.replace("/", "-")}`;
    return `<section class="ag" data-ag-kind="${esc(kind)}" data-ag-id="${esc(id)}" data-ag-title="${esc(title)}" aria-label="${esc(meta.label)} for ${esc(title)}">
  <div class="ag-scene"></div>
  <div class="ag-playback">
    <div class="ag-bar">
      <button type="button" class="ag-overview" hidden>${ico("trip")}<span>All stops</span></button>
      ${canSpeak ? `<div class="ag-ctl">
        <button type="button" data-ag-prev aria-label="Previous chapter" title="Previous chapter" disabled>${PREV}</button>
        <button type="button" class="ag-play" data-ag-play aria-label="Play audio guide">${PLAY}</button>
        <button type="button" data-ag-next aria-label="Next chapter" title="Next chapter">${NEXT}</button>
      </div>` : ""}
      <button type="button" class="ag-hd" data-ag-expand aria-expanded="true">
        <img class="ag-thumb" alt="" hidden>
        <span class="ag-caption">
          <strong title="${esc(title)}">${esc(title)}</strong>
          <span class="ag-tag">${esc(meta.label)}</span>
          <span class="ag-now" aria-live="polite" hidden></span>
        </span>${CHEVRON}
      </button>
      ${canSpeak ? `<label class="ag-speed" title="Playback speed">
        <select data-ag-spd aria-label="Playback speed">
          ${SPEEDS.map(rate => `<option value="${rate}"${speed === rate ? " selected" : ""}>${rate}×</option>`).join("")}
        </select>${CHEVRON}
      </label>` : ""}
      <button type="button" data-ag-close aria-label="Close audio player" title="Close audio player"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M6 18 18 6"/></svg></button>
      ${track ? `<div class="ag-progress">
        <span>0:00</span>
        <div class="ag-rail">${marks}<input type="range" min="0" max="${track.duration}" value="0" step="0.1" aria-label="Playback position"></div>
        <span>${clock(Math.round(track.duration))}</span>
      </div>` : ""}
      <span class="ag-estimate"${track ? " hidden" : ""}>About ${item.mins} min · ${item.chapters.length} chapters</span>
    </div>
    <div class="ag-tools">
      <button type="button" data-ag-panel="chs" aria-expanded="false" aria-controls="${name}-chs" title="Browse chapters or find a topic">Chapters${CHEVRON}</button>
      <button type="button" data-ag-panel="tr" aria-expanded="false" aria-controls="${name}-tr">Transcript${CHEVRON}</button>
      ${track ? `<span class="ag-narrator">${esc(track.voice)} (AI)</span>
      <label class="ag-voice" hidden>${MIC}<select data-ag-voice aria-label="Narrator"><option value="">${esc(track.voice)} (AI)</option><optgroup label="Browser voices"></optgroup></select>${CHEVRON}</label>` : ""}
    </div>
  </div>
  <div id="${name}-chs" class="ag-chs" role="group" aria-label="Chapters" hidden>
    <label class="ag-find">
      <svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
      <input type="search" aria-label="Find a topic in this guide" placeholder="What would you like to hear?" enterkeyhint="go" autocomplete="off">
    </label>
    <div class="ag-list">${topics ? `<div class="ag-topics">${topics}</div>` : ""}${chapters}</div>
    <div class="ag-results" aria-live="polite" hidden></div>
  </div>
  <div id="${name}-tr" class="ag-tr" hidden>${script}${reading ? `<div class="ag-reading"><b>Further reading</b>${reading}</div>` : ""}<button type="button" class="ag-copy" data-ag-copy>Copy script</button></div>
</section>`;
  }

  function expand(el, show) {
    if (show) guideMap?.opt.onAudioOpen?.();
    el.classList.toggle("mini", !show);
    const button = el.querySelector("[data-ag-expand]");
    button.setAttribute("aria-expanded", String(show));
    button.title = show ? "Minimise player" : "Show photos, map and playback controls";
    if (!show) panel(el, null);
    button.setAttribute("aria-label", el.dataset.agTitle + " · " + button.title);
  }

  function followTranscript(target) {
    const pane = target.closest(".ag-tr");
    if (pane.hidden || pane.hasAttribute("data-reading")) return;
    const frame = pane.getBoundingClientRect(), box = target.getBoundingClientRect();
    if (box.top < frame.top || box.bottom > frame.bottom - 12) {
      pane.scrollTop += box.top - frame.top - 24;
    }
  }

  function panel(el, which) {
    if (which) expand(el, true);
    el.querySelectorAll("[data-ag-panel]").forEach(button => {
      const open = button.dataset.agPanel === which;
      button.setAttribute("aria-expanded", String(open));
      const pane = el.querySelector(".ag-" + button.dataset.agPanel);
      pane.hidden = !open;
      if (open) {
        pane.removeAttribute("data-reading");
        const current = pane.querySelector('[aria-current="time"]') || pane.querySelector("[aria-current]") || pane.querySelector(".on");
        if (which === "chs") pane.scrollTop = 0;
        else if (current) pane.scrollTop += current.getBoundingClientRect().top - pane.getBoundingClientRect().top - 32;
      }
    });
  }

  function position(state, time) {
    state.scenes.sync(time);
    const progress = state.progress;
    if (!progress) return;
    progress.firstElementChild.textContent = clock(time);
    const slider = progress.querySelector("input");
    slider.value = time;
    slider.setAttribute("aria-valuetext", clock(time));
    progress.style.setProperty("--played", (100 * time / state.track.duration) + "%");
    const current = state.playing ? state.stamps.findLast(btn => +btn.dataset.agTime <= time + 0.025) : null;
    if (current !== state.currentStamp) {
      state.currentStamp?.removeAttribute("aria-current");
      if (current) {
        current.setAttribute("aria-current", "time");
        followTranscript(current);
      }
      state.currentStamp = current || null;
    }
  }

  function paint(state) {
    if (!state?.el?.isConnected) return;
    const { el, item, idx, playing, paused } = state;
    el.classList.toggle("on", playing);
    state.scenes.playback(playing);
    updateLinks();
    const playBtn = el.querySelector("[data-ag-play]");
    if (playBtn) {
      playBtn.innerHTML = playing && !paused ? PAUSE : PLAY;
      playBtn.title = playing && !paused ? "Pause audio guide" : paused ? "Resume audio guide" : "Play audio guide";
      playBtn.setAttribute("aria-label", playBtn.title);
    }
    const prev = el.querySelector("[data-ag-prev]"), next = el.querySelector("[data-ag-next]");
    if (prev) prev.disabled = idx <= 0;
    if (next) next.disabled = idx >= item.chapters.length - 1;
    const now = el.querySelector(".ag-now");
    now.hidden = !playing;
    el.querySelector(".ag-tag").hidden = playing;
    if (playing) {
      const title = item.chapters[idx].t;
      const label = title === state.title ? AUDIO.types[item.type].label : title;
      now.textContent = `${idx + 1} / ${item.chapters.length} · ${label}${state.fallback ? " · Device voice" : ""}`;
    }
    const useTrack = state.track && !state.voice.value && (!playing || !state.fallback);
    if (state.progress) state.progress.hidden = !useTrack;
    el.querySelector(".ag-estimate").hidden = !!useTrack;
    el.querySelectorAll("[data-ag-ch]").forEach((b, i) => {
      b.classList.toggle("on", playing && i === idx);
      if (playing && i === idx) b.setAttribute("aria-current", "step");
      else b.removeAttribute("aria-current");
    });
    el.querySelectorAll("[data-ag-sec]").forEach((d, i) => d.classList.toggle("on", playing && i === idx));
  }

  function release(state) {
    const audio = state.media;
    state.media = null;
    state.loading?.abort();
    state.loading = null;
    if (state.objectURL) URL.revokeObjectURL(state.objectURL);
    state.objectURL = null;
    if (!audio) return;
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
  }

  function stop() {
    const state = active;
    if (!state) return;
    active = null;
    state.token++;
    state.playing = state.paused = false;
    state.idx = 0;
    state.cue = null;
    state.scenes.playback(false);
    position(state, 0);
    if (state.media) release(state);
    else synth()?.cancel();
    paint(state);
  }

  function unavailable(state) {
    stop();
    const now = state.el.querySelector(".ag-now");
    now.hidden = false;
    now.textContent = "Audio unavailable. You can read the guide below.";
    state.el.querySelector(".ag-tag").hidden = true;
    panel(state.el, "tr");
  }

  function sync(state, time = state.media.currentTime) {
    // MP3 seeks can land just before the requested timestamp, in the
    // silent lead-in. Allow one frame so the chapter changes immediately.
    const idx = state.track.starts.findLastIndex(t => t <= time + 0.025);
    if (idx >= 0 && idx !== state.idx) {
      state.idx = idx;
      paint(state);
    }
    position(state, time);
  }

  function useDeviceVoice(state, audio) {
    if (state.media !== audio) return;
    // If the MP3 is unavailable offline, honour a requested passage when
    // switching to device speech, even if the recording never loaded.
    const time = state.cue ?? audio.currentTime;
    const cues = state.track.cues?.[state.idx] || [];
    const index = cues.findLastIndex(t => t <= time + 0.025);
    const offset = state.item.chapters[state.idx].s.split("\n\n")
      .slice(0, Math.max(0, index)).reduce((n, p) => n + p.length + 2, 0);
    release(state);
    state.cue = null;
    state.fallback = true;
    if (!synth()) unavailable(state);
    else if (!state.paused) speakChapter(state, state.idx, offset);
    else stop();
  }

  function playRecording(state) {
    const { track } = state;
    if (!state.media) {
      const audio = state.media = new Audio();
      audio.ontimeupdate = () => { if (state.media === audio) sync(state); };
      audio.onended = () => { if (state.media === audio) stop(); };
      audio.onerror = () => useDeviceVoice(state, audio);
      // Playback can also be interrupted or resumed from phone controls.
      audio.onpause = audio.onplay = () => {
        if (state.media !== audio || audio.ended || state.paused === audio.paused) return;
        state.paused = audio.paused;
        paint(state);
      };
      // On the first visit a static host may ignore Range and silently seek
      // back to zero. A local blob supports seeking even on those hosts.
      // The service worker already serves ranges from its cached copy.
      if (location.protocol === "file:" || navigator.serviceWorker?.controller) {
        audio.src = track.src;
      } else {
        state.loading = new AbortController();
        fetch(track.src, { signal: state.loading.signal }).then(response => {
          if (!response.ok) throw Error("Recording unavailable");
          return response.blob();
        }).then(blob => {
          if (state.media !== audio) return;
          state.loading = null;
          audio.src = state.objectURL = URL.createObjectURL(blob);
          if (!state.paused) playRecording(state);
        }).catch(() => useDeviceVoice(state, audio));
      }
    }
    const audio = state.media;
    active = state;
    state.playing = true;
    state.paused = false;
    if (state.loading) {
      sync(state, state.cue ?? 0);
      paint(state);
      return;
    }
    if (state.cue != null) { audio.currentTime = state.cue; state.cue = null; }
    audio.playbackRate = speed;
    sync(state);
    paint(state);
    audio.play().catch(err => {
      if (state.media !== audio || state.paused || err.name === "AbortError") return;
      useDeviceVoice(state, audio);
    });
  }

  function speakChapter(state, idx, offset = 0) {
    const s = synth();
    if (!s || !state?.item?.chapters[idx]) return;
    state.token++;
    const tok = state.token;
    state.idx = idx;
    state.playing = true;
    state.paused = false;
    active = state;
    paint(state);
    try { s.cancel(); } catch {}
    const ch = state.item.chapters[idx];
    // Speech synthesis fixes the rate when an utterance starts. Keep the
    // last word boundary so changing speed needn't repeat a whole chapter.
    state.speechOffset = offset;
    state.scenes.speech(idx, offset);
    state.spokenRate = speed;
    const u = new SpeechSynthesisUtterance(ch.s.slice(offset));
    u.onboundary = event => {
      if (state.token !== tok || event.charIndex >= u.text.length) return;
      state.speechOffset = offset + event.charIndex;
      state.scenes.speech(idx, state.speechOffset);
    };
    const v = pickVoice(state.voice?.value);
    if (v) u.voice = v;
    u.lang = v?.lang || "en-GB";
    u.rate = speed;
    u.onend = () => {
      if (active !== state || state.token !== tok) return;
      if (idx + 1 < state.item.chapters.length) speakChapter(state, idx + 1);
      else stop();
    };
    u.onerror = () => {
      if (active === state && state.token === tok) unavailable(state);
    };
    if (s.paused) s.resume();
    s.speak(u);
  }

  function bindPlayer(el) {
    el.querySelector("[data-ag-close]").addEventListener("click", closePlayer);
    expand(el, false);
    el.querySelector("[data-ag-expand]").addEventListener("click", () => expand(el, el.classList.contains("mini")));
    el.addEventListener("keydown", event => {
      if (event.key !== "Escape") return;
      const expanded = el.querySelector('[data-ag-panel][aria-expanded="true"]');
      if (expanded) { panel(el, null); expanded.focus(); }
      else closePlayer();
    });
    const item = entry(el.dataset.agKind, el.dataset.agId);
    if (!item) return;
    const state = { el, item, title: el.dataset.agTitle || "", idx: 0, playing: false, paused: false, token: 0 };
    state.track = recording(el.dataset.agKind, el.dataset.agId);
    state.voice = el.querySelector("[data-ag-voice]");
    if (state.voice) voiceOptions(state.voice);
    state.progress = el.querySelector(".ag-progress");
    // Let readers scroll ahead. Reopening Transcript follows the voice again.
    const transcript = el.querySelector(".ag-tr");
    for (const event of ["wheel", "touchmove", "keydown"]) {
      transcript.addEventListener(event, () => transcript.setAttribute("data-reading", ""), { passive: true });
    }
    state.stamps = [...el.querySelectorAll("[data-ag-time]")];
    state.stamps.forEach(btn => btn.addEventListener("click", () => {
      if (active && active !== state) stop();
      state.cue = +btn.dataset.agTime;
      state.fallback = false;
      playRecording(state);
    }));
    el.querySelectorAll("[data-ag-panel]").forEach(btn => btn.addEventListener("click", () => {
      panel(el, btn.getAttribute("aria-expanded") === "true" ? null : btn.dataset.agPanel);
    }));
    const seek = seconds => {
      const time = Math.max(0, Math.min(state.track.duration, seconds));
      if (state.media && !state.loading) {
        state.media.currentTime = time;
        sync(state);
      } else {
        state.cue = time;
        state.idx = state.track.starts.findLastIndex(t => t <= time);
        position(state, time);
        paint(state);
      }
    };
    const slider = state.progress?.querySelector("input");
    slider?.addEventListener("input", () => seek(slider.valueAsNumber));
    slider?.addEventListener("keydown", event => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      seek(slider.valueAsNumber + (event.key === "ArrowLeft" ? -5 : 5));
    });
    const start = (i, index = 0, offset = 0) => {
      transcript.removeAttribute("data-reading");
      if (active && active !== state) stop();
      if (!state.playing) state.fallback = false;
      state.cue = null;
      if (state.track && !state.fallback && !state.voice.value) {
        state.cue = state.track.cues?.[i]?.[index] ?? state.track.starts[i];
        playRecording(state);
      } else speakChapter(state, i, offset);
    };

    let searchTopics;
    const find = el.querySelector(".ag-find input");
    const list = el.querySelector(".ag-list");
    const results = el.querySelector(".ag-results");
    const jump = ({ ch, index, offset }) => {
      if (state.track || synth()) {
        panel(el, null);
        el.querySelector('[data-ag-panel="chs"]').focus({ preventScroll: true });
        start(ch, index, offset);
      } else {
        panel(el, "tr");
        transcript.querySelectorAll(".ag-sec")[ch].querySelectorAll(".ag-line")[index].scrollIntoView({ block: "nearest" });
      }
      find.value = "";
      list.hidden = false;
      results.hidden = true;
      results.replaceChildren();
    };
    list.querySelectorAll("[data-ag-topic]").forEach(btn => {
      btn.addEventListener("click", () => jump({ ch: +btn.dataset.agTopic, index: 0, offset: 0 }));
    });
    find.addEventListener("input", () => {
      const query = find.value.trim();
      list.hidden = !!query;
      results.hidden = !query;
      results.replaceChildren();
      el.querySelector(".ag-chs").scrollTop = 0;
      if (!query) return;
      searchTopics ??= indexAudioTopics(item, state.title);
      const matches = searchTopics(query);
      if (!matches.length) results.textContent = "No matching passage. Try a place name or another topic.";
      for (const match of matches) {
        const { ch, index, text, excerpt } = match;
        const btn = document.createElement("button");
        btn.type = "button";
        const time = state.track?.cues?.[ch]?.[index];
        const stamp = time == null ? "" : `<span>${clock(time)}</span>`;
        btn.innerHTML = `<strong>${esc(item.chapters[ch].t)}</strong>${stamp}<small>${esc(excerpt || text)}</small>`;
        btn.addEventListener("click", () => jump(match));
        results.append(btn);
      }
    });
    find.addEventListener("keydown", event => {
      if (event.isComposing) return;
      if (event.key === "Enter") {
        event.preventDefault();
        results.querySelector("button")?.click();
      }
      if (event.key === "ArrowDown") {
        event.preventDefault();
        (list.hidden ? results : list).querySelector("button")?.focus();
      }
      if (event.key === "Escape" && find.value) {
        event.stopPropagation();
        find.value = "";
        find.dispatchEvent(new Event("input"));
      }
    });

    state.scenes = sceneController = bindScenes(el, item, state.track, scene => {
      if (state.track && !state.voice.value && (!state.playing || !state.fallback)) {
        state.fallback = false;
        seek(scene.time);
        if (!state.playing) playRecording(state);
      } else if (state.paused) {
        // Device speech cannot seek. Prepare the new utterance for Resume.
        state.token++;
        synth()?.cancel();
        state.idx = scene.ch;
        state.spokenRate = null;
        state.speechOffset = scene.offset;
        state.scenes.speech(scene.ch, scene.offset);
        paint(state);
      } else speakChapter(state, scene.ch, scene.offset);
    });

    state.voice?.addEventListener("change", () => {
      preferred = state.voice.value;
      voiceOptions(state.voice);
      try { localStorage.setItem("guide.audio.voice", preferred); } catch {}
      if (active !== state) return;
      const { idx, paused } = state;
      stop();
      if (!paused) start(idx);
      else { state.idx = idx; position(state, state.track.starts[idx]); paint(state); }
    });

    el.querySelector("[data-ag-play]")?.addEventListener("click", () => {
      if (state.playing && !state.paused) {
        state.paused = true;
        (state.media || synth()).pause();
        paint(state);
      } else if (state.playing && state.paused) {
        if (state.media) return playRecording(state);
        if (state.spokenRate !== speed) return speakChapter(state, state.idx, state.speechOffset);
        state.paused = false;
        try { synth().resume(); } catch { speakChapter(state, state.idx); return; }
        paint(state);
      } else {
        if (state.cue && state.cue < state.track.duration && !state.voice.value) {
          if (active && active !== state) stop();
          playRecording(state);
        } else start(state.idx);
      }
    });

    el.querySelector("[data-ag-prev]")?.addEventListener("click", () => {
      if (state.idx > 0) start(state.idx - 1);
    });
    el.querySelector("[data-ag-next]")?.addEventListener("click", () => {
      if (state.idx + 1 < item.chapters.length) start(state.idx + 1);
    });
    el.querySelector("[data-ag-spd]")?.addEventListener("change", event => {
      speed = Number(event.target.value);
      try { localStorage.setItem("guide.audio.speed", speed); } catch {}
      if (state.media) state.media.playbackRate = speed;
      else if (state.playing && !state.paused) speakChapter(state, state.idx, state.speechOffset);
    });
    el.querySelectorAll("[data-ag-ch]").forEach(btn => {
      btn.addEventListener("click", () => {
        const i = +btn.dataset.agCh;
        const tr = el.querySelector(".ag-tr");
        if (state.track || synth()) start(i);
        else if (tr) { panel(el, "tr"); el.querySelector(`[data-ag-sec="${i}"]`)?.scrollIntoView({ behavior: "smooth", block: "nearest" }); }
      });
    });
    el.querySelector("[data-ag-copy]")?.addEventListener("click", async e => {
      const btn = e.currentTarget;
      const txt = [state.title, "", ...item.chapters.map((c, i) => `${i + 1}. ${c.t}\n${c.s}`)].join("\n\n");
      try {
        await navigator.clipboard.writeText(txt);
        btn.textContent = "Copied";
        setTimeout(() => { btn.textContent = "Copy script"; }, 1800);
      } catch {}
    });
  }

  function mapCard(open) {
    if (!dock) return;
    if (open) {
      expand(dock.firstElementChild, false);
      updateLinks();
    }
    sceneController?.card(open);
  }
  return { link, mount, mapCard };
})();

// Passage positions are shared by both narrators and the map. Only index
// the open guide, locally, when someone first searches it.
function indexAudioTopics(item, title) {
  function words(text) {
    return text.normalize("NFD").toLowerCase().replace(/\p{M}/gu, "")
      .replace(/['’]s\b/g, "").match(/[a-z0-9]+/g) || [];
  }
  const ignore = new Set(words("a about an and are at by can could de del did do does el for from give go guide happened hear here how i in into is it its la las like listen los made me more of on or please play section show skip something start take tell that the there this to us want was were what when where which who why with would you"));
  const subject = words(title);
  const related = [
    "architecture architectural building buildings built facade design designed construction architect architects",
    "architect architects designed designer design",
    "history historical historic founding established century centuries",
    "founded founding foundation established settlement",
    "restoration restore restored repair repairs rebuilding rebuilt conservation",
    "craft crafts craftwork artisan artisans makers weaving weavers woven",
    "build building builder builders built construction constructed designed architect",
    "river rivers rio",
    "church churches cathedral basilica iglesia",
    "square squares plaza parque",
    "railway rail station train railroad"
  ].map(words);
  const root = word => {
    if (/^(founding|founded|foundation)$/.test(word)) return "founding";
    return word.length > 4 ? word.replace(/s$/, "") : word;
  };
  const passages = [];
  item.chapters.forEach((chapter, ch) => {
    const heading = words(chapter.t);
    let offset = 0;
    chapter.s.split("\n\n").forEach((text, index) => {
      const names = [...(chapter.mentions || []), ...(chapter.scenes || [])]
        .filter(m => m.index === index)
        .map(m => AUDIO.features[m.key] || AUDIO.scenes[m.key])
        .flatMap(feature => [feature?.name, feature?.sightName]).join(" ");
      passages.push({ ch, index, offset, text, heading, aliases: words(names), body: words(text) });
      offset += text.length + 2;
    });
  });
  return query => {
    const tokens = words(query);
    const number = tokens.join(" ").match(/(?:^|\b(?:chapter|section) )(\d{1,2})$/);
    if (number) {
      return passages.filter(p => p.ch === Number(number[1]) - 1 && p.index === 0);
    }
    const keywords = [...new Set(tokens.filter(t => !ignore.has(t)))];
    const topic = keywords.filter(t => !subject.includes(t));
    const terms = topic.length ? topic : keywords;
    if (!terms.length) return [];

    const section = item.chapters.findIndex(c => c.topic && words(c.topic).join(" ") === terms.join(" "));
    if (section !== -1) return passages.filter(p => p.ch === section && p.index === 0);

    const wantsDate = tokens.includes("when");
    const matches = [];
    for (const p of passages) {
      let score = 0, hits = 0, direct = 0;
      for (const term of terms) {
        const exact = word => root(word) === root(term);
        const points = (p.body.some(exact) ? 6 : 0) + (p.heading.some(exact) ? 4 : 0) + (p.aliases.some(exact) ? 3 : 0);
        if (points) {
          score += points;
          direct++;
        } else {
          const similar = related.some(group => group.includes(term) && p.body.some(word => group.includes(word)));
          if (!similar && !(term === "history" && /\b\d{4}\b/.test(p.text))) continue;
          score += 2;
        }
        hits++;
      }
      // Require both words of a pair, or at least two thirds of a longer question.
      if (hits * 3 < terms.length * 2) continue;
      if (terms.length > 1 && p.body.join(" ").includes(terms.join(" "))) score += 8;
      if (wantsDate && /\b\d{4}\b/.test(p.text)) score += 4;
      // Show the sentence with the strongest evidence, even late in a paragraph.
      const evidence = line => {
        const part = words(line).map(root);
        return terms.filter(word => part.includes(root(word))).length;
      };
      const excerpt = p.text.split(/(?<=[.!?])\s+/).sort((a, b) => evidence(b) - evidence(a))[0];
      matches.push({ ...p, score, direct, excerpt });
    }
    matches.sort((a, b) => b.score - a.score);
    return matches.filter(m => !matches[0].direct || m.direct).slice(0, 3);
  };
}


// Keep authored photo cues, and use additional local photos when their
// landmarks are spoken. Allow time to look at each image before swapping it.
function audioPhotoCues(item, track) {
  const cues = [], extras = [];
  const streets = Object.values(AUDIO.features).filter(f => f.line && f.photo);
  let elapsed = 0;
  item.chapters.forEach((chapter, ch) => {
    let offset = 0;
    chapter.s.split("\n\n").forEach((text, index) => {
      const from = track?.cues[ch][index] ?? elapsed;
      const to = track?.cues[ch][index + 1] ?? track?.starts[ch + 1] ?? track?.duration
        ?? from + text.split(/\s+/).length / 2.5;
      for (const cue of chapter.scenes || []) {
        if (cue.index !== index) continue;
        const scene = AUDIO.scenes[cue.key];
        cues.push({ ...scene, ch, offset, time: from, street: streets.find(f => f.photo === scene.photo) });
      }
      for (const ref of chapter.mentions || []) {
        if (ref.index !== index) continue;
        const feature = AUDIO.features[ref.key] || AUDIO.scenes[ref.key];
        if (!feature.photo) continue;
        extras.push({ ...feature, ch, offset: offset + ref.start, time: from + ref.at * (to - from),
          fromMention: true, city: feature.photo.startsWith("audio/") ? undefined : feature.photo.split("/")[0] });
      }
      elapsed = to;
      offset += text.length + 2;
    });
  });
  const image = cue => cue.photo + "@" + (cue.index || 0);
  for (const cue of extras) {
    const next = cues.findIndex(c => c.time > cue.time);
    const i = next < 0 ? cues.length : next;
    const before = cues[i - 1], after = cues[i];
    if (!before || image(before) === image(cue) || cue.time - before.time < 3) continue;
    if ((after?.time ?? elapsed) - cue.time < 3) continue;
    // A landmark can return later on the walk. Retain the original chapter
    // jump while avoiding a second thumbnail just before the same picture.
    if (after && image(after) === image(cue) && after.time - cue.time < 12) continue;
    cues.splice(i, 0, cue);
  }
  return cues;
}
