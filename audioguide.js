// Recorded destination, sight and activity guides with device speech as an offline fallback.
// Uses type-specific chapters from AUDIO (audio.js), which lazy-loads with guides.js.
const AudioGuide = (() => {
  const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt() + ";");
  const synth = () => typeof speechSynthesis !== "undefined" ? speechSynthesis : null;
  // Fastest first: on the speed drum, up is faster. Rows are 40px, 24 degrees apart.
  const SPEEDS = [3, 2.5, 2, 1.75, 1.5, 1.3, 1.25, 1.15, 1, 0.9, 0.75, 0.5];
  const ROW = 40, TURN = 24 * Math.PI / 180;
  const rowOf = value => SPEEDS.reduce((best, rate, i) => Math.abs(rate - value) < Math.abs(SPEEDS[best] - value) ? i : best, 0);
  let speed = 1;
  try {
    const saved = Number(localStorage.getItem("guide.audio.speed"));
    if (saved) speed = SPEEDS[rowOf(saved)];
  } catch {}
  const PLAY = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" d="M8.500 6v12l9.500-6z"/></svg>';
  const PAUSE = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" d="M7.500 6.500h1.750v11H7.500zM14.750 6.500h1.750v11h-1.750z"/></svg>';
  const BOOK = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7.500C10 5.750 7 5 3.500 5v13c3.500 0 6.500.750 8.500 2.500 2-1.750 5-2.500 8.500-2.500V5C17 5 14 5.750 12 7.500zv13"/></svg>';
  const LIST = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.500 6h11m-11 6h11m-11 6h11"/><path stroke-width="2.500" d="M4.500 6h.01M4.500 12h.01M4.500 18h.01"/></svg>';
  const CHEVRON = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9.500 6 6 6-6"/></svg>';
  const GEAR = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.100"/><path d="M10.34 5.10L10.68 2.69A9.4 9.4 0 0 1 13.32 2.69L13.66 5.10A7.1 7.1 0 0 1 15.71 5.95L17.64 4.48A9.4 9.4 0 0 1 19.52 6.36L18.05 8.29A7.1 7.1 0 0 1 18.90 10.34L21.31 10.68A9.4 9.4 0 0 1 21.31 13.32L18.90 13.66A7.1 7.1 0 0 1 18.05 15.71L19.52 17.64A9.4 9.4 0 0 1 17.64 19.52L15.71 18.05A7.1 7.1 0 0 1 13.66 18.90L13.32 21.31A9.4 9.4 0 0 1 10.68 21.31L10.34 18.90A7.1 7.1 0 0 1 8.29 18.05L6.36 19.52A9.4 9.4 0 0 1 4.48 17.64L5.95 15.71A7.1 7.1 0 0 1 5.10 13.66L2.69 13.32A9.4 9.4 0 0 1 2.69 10.68L5.10 10.34A7.1 7.1 0 0 1 5.95 8.29L4.48 6.36A9.4 9.4 0 0 1 6.36 4.48L8.29 5.95A7.1 7.1 0 0 1 10.34 5.10Z"/></svg>';
  const PREV = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 6v12"/><path fill="currentColor" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" d="M19 6v12l-9.500-6z"/></svg>';
  const NEXT = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 6v12"/><path fill="currentColor" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" d="M5 6v12l9.500-6z"/></svg>';

  const WAVE = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4"/></svg>';
  const previewActions = `<div class="ag-preview" hidden>
    <button type="button" data-ag-follow></button>
    <button type="button" data-ag-listen>${PLAY}<span></span></button>
  </div>`;

  // The timings and the translated guides are large. They arrive after the first page,
  // and the translations only for a listener who uses them.
  const asked = {}, version = typeof document !== "undefined" && document.currentScript?.src.match(/\?v=\d+/)?.[0] || "";
  const fetchFile = file => asked[file] ||= new Promise(done => {
    const script = document.createElement("script");
    script.src = file + version;
    script.onload = () => done(true);
    script.onerror = () => { script.remove(); delete asked[file]; done(false); };
    document.head.append(script);
  });
  const fetchLanguages = () => fetchFile("audio/languages.js");
  const files = () => [fetchFile("audio/recordings.js"), ...(language === "en" ? [] : [fetchLanguages()])];

  let active = null, language = "en";
  const languages = { en: "English", fr: "Français", it: "Italiano" };
  const languageKey = "guide.audio.language";
  function savedLanguage() {
    try {
      const saved = localStorage.getItem(languageKey);
      return Object.hasOwn(languages, saved) ? saved : "en";
    } catch { return language; }
  }
  language = savedLanguage();

  // Another tab can change the default. Keep the current player on its own
  // recording until the listener switches languages or opens another guide.
  function syncLanguage() {
    const saved = savedLanguage();
    if (language === saved) return;
    language = saved;
    refreshDurations();
    if (language !== "en") fetchLanguages().then(refreshDurations);
  }

  // A translation is usable only with the English script it was reviewed against.
  function translation(key, lang = language) {
    if (lang === "en" || typeof GUIDE_AUDIO_LANGUAGES === "undefined" || typeof GUIDE_AUDIO === "undefined") return;
    const row = GUIDE_AUDIO_LANGUAGES[lang]?.[key];
    return row && row.track.source === GUIDE_AUDIO[key]?.script ? row : undefined;
  }
  // The speed on the button rolls like an odometer. Trailing zeros fold away when the drum is closed.
  function speedRoll(value) {
    const text = value.toFixed(2), wheel = (n, off) => `<span class="ag-wheel${off ? " off" : ""}" style="--n:${n}"><span>${[..."0123456789"].map(d => `<i>${d}</i>`).join("")}</span></span>`;
    return `<span class="ag-roll${value === 1 ? " normal" : ""}" aria-hidden="true">${wheel(text[0])}<span class="ag-point${text.endsWith("00") ? " off" : ""}">.</span>${wheel(text[2], text.endsWith("00"))}${wheel(text[3], text[3] === "0")}×</span>`;
  }
  function rollSpeed(button, value) {
    const text = value.toFixed(2), [one, tenth, hundredth] = button.querySelectorAll(".ag-wheel");
    button.querySelector(".ag-roll").classList.toggle("normal", value === 1);
    one.style.setProperty("--n", text[0]);
    tenth.style.setProperty("--n", text[2]);
    hundredth.style.setProperty("--n", text[3]);
    for (const cell of [button.querySelector(".ag-point"), tenth]) cell.classList.toggle("off", text.endsWith("00"));
    hundredth.classList.toggle("off", text[3] === "0");
  }
  const settingsLabel = (lang, menu) => (menu ? "Speed and language, " : "Speed, ") + speed + "×" + (menu ? ", " + languages[lang] : "");
  // One gear for speed and, when a guide is translated, the language.
  function settings(key, lang, name) {
    const codes = Object.keys(languages).filter(code => code === "en" || typeof GUIDE_AUDIO_LANGUAGES === "undefined" || translation(key, code));
    const menu = codes.length > 1;
    return `<button type="button" data-ag-set popovertarget="${name}-settings" aria-label="${settingsLabel(lang, menu)}" title="${menu ? "Speed and language" : "Speed"}">${GEAR}${speedRoll(speed)}</button>
        <div id="${name}-settings" class="ag-pop ag-settings" popover="auto" role="group" aria-label="${menu ? "Speed and language" : "Speed"}">
          <div class="ag-drum" role="slider" tabindex="0" aria-orientation="vertical" aria-label="Playback speed" aria-valuemin="0.5" aria-valuemax="3" aria-valuenow="${speed}" aria-valuetext="${speed}×">
            ${SPEEDS.map(rate => `<span>${rate}×</span>`).join("")}
          </div>
          ${menu ? `<div class="ag-languages" role="group" aria-label="Audio language">
            ${codes.map(code => `<button type="button" data-ag-language="${code}" lang="${code}" aria-pressed="${code === lang}">${languages[code]}</button>`).join("")}
          </div>` : ""}
        </div>`;
  }
  function recording(kind, id) {
    const key = kind + "s/" + id;
    const local = translation(key);
    if (local) return { ...local.track, src: `audio/${language}/${key}.mp3?rev=${local.track.version}` };
    const track = typeof GUIDE_AUDIO === "undefined" ? undefined : GUIDE_AUDIO[key];
    return track && { ...track, src: `audio/${key}.mp3?rev=${track.version}` };
  }
  const clock = t => Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0");
  // Recording seconds are also the lookup key for device narration paragraphs.
  const progressKey = (kind, id, track) => "guide.audio.position." + (track.language ? track.language + "/" : "") + kind + "/" + id;
  function savedTime(kind, id, track) {
    if (!track) return 0;
    try {
      const saved = JSON.parse(localStorage.getItem(progressKey(kind, id, track)));
      if (saved?.version === track.version && Number.isFinite(saved.time) && saved.time > 0 && saved.time < track.duration) return saved.time;
    } catch {}
    return 0;
  }
  function remember(state, clear = false) {
    if (!state?.track || state.staged) return;
    const key = progressKey(state.el.dataset.agKind, state.el.dataset.agId, state.track);
    const time = state.cue ?? state.media?.currentTime ?? state.time;
    try {
      if (clear || !time) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify({ version: state.track.version, time }));
    } catch {}
  }
  if (typeof window !== "undefined") {
    window.addEventListener("storage", event => {
      if (event.key === languageKey || event.key === null) syncLanguage();
    });
    window.addEventListener("pageshow", event => { if (event.persisted) syncLanguage(); });
    window.addEventListener("pagehide", () => remember(active));
    document.addEventListener("visibilitychange", () => { if (document.hidden) remember(active); });
  }
  function paragraphOffset(state, idx, time) {
    const index = state.track.cues[idx].findLastIndex(t => t <= time + .025);
    return state.item.chapters[idx].s.split("\n\n")
      .slice(0, Math.max(0, index)).reduce((n, p) => n + p.length + 2, 0);
  }
  function speechTime(state, idx, offset) {
    const index = state.item.chapters[idx].s.slice(0, offset).split("\n\n").length - 1;
    return state.track?.cues[idx][index] ?? 0;
  }
  let voices = [];

  const voicesFor = lang => voices.filter(v => v.lang.split(/[-_]/)[0].toLowerCase() === lang);
  function loadVoices() {
    voices = synth()?.getVoices() || [];
  }
  loadVoices();
  if (synth()?.addEventListener) synth().addEventListener("voiceschanged", loadVoices);

  const pickVoice = lang => {
    if (!voices.length) loadVoices();
    const available = voicesFor(lang);
    return available.find(v => /natural|enhanced|premium|samantha|google/i.test(v.name))
      || available[0] || null;
  };

  const localized = new WeakMap();
  const entry = (kind, id) => {
    if (typeof AUDIO === "undefined") return null;
    const original = AUDIO[kind + "s"]?.[id];
    const row = translation(kind + "s/" + id);
    if (!original || !row) return original || null;
    if (!localized.has(row)) localized.set(row, {
      ...original, translatedTitle: row.name,
      chapters: original.chapters.map((chapter, i) => translatedChapter(chapter, row.chapters[i]))
    });
    return localized.get(row);
  };

  // Cards and detail pages share one player outside the re-rendered page.
  let dock, opener, sceneController, guideMap, player, travel;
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
    const caption = `<span${label === "Listen" ? " data-action-label" : ""}>${label}</span>${mode === "hero" ? "" : `<small>${mode === "named" ? `<span class="listen-name">${esc(title.replace(/\s*\([^)]*\)$/, ""))}</span> ` : ""}${length}</small>`}`;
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

  // An article points to a paragraph, so new recordings can have different timings.
  function passage(kind, id, title, ch, index = 0, label = "") {
    const chapter = entry(kind, id)?.chapters[ch];
    if (!chapter?.s.split("\n\n")[index]) return "";
    const track = recording(kind, id);
    const time = track?.cues?.[ch]?.[index] ?? track?.starts[ch];
    const stamp = time == null ? "" : clock(time);
    return `<button type="button" class="listen-passage" data-ag-open="${esc(id)}" data-kind="${kind}" data-title="${esc(title)}"
      data-chapter="${ch}" data-paragraph="${index}" aria-label="Play with visuals · ${esc(chapter.t)} ${stamp}">
      <span class="listen-icon">${PLAY}</span><span>${esc(label || chapter.t)}</span><time>${stamp}</time></button>`;
  }

  function pictureFor(button) {
    if (button.closest("[hidden], details:not([open])")) return null;
    const owner = button.closest(".cover, .guide-summary, .card, .sg, .dy");
    return owner?.querySelector(":scope > .pic, :scope > .cph");
  }

  function pictureProgress(state) {
    if (state.playing && !state.paused && state.track && state.picture?.parentElement?.classList.contains("guide-summary")) {
      state.picture.style.setProperty("--listened", 100 * (state.time || 0) / state.track.duration + "%");
    }
  }

  // A chapter can illustrate two sections of the same article. Prefer the
  // latest passage already reached, independently of the order on the page.
  function markReading(root, time) {
    const buttons = root.querySelectorAll(".listen-passage");
    let selected;
    if (active?.playing) {
      const cues = active.track?.cues[active.idx];
      for (const button of buttons) {
        const { agId, agKind } = active.el.dataset;
        const { agOpen, kind, chapter, paragraph } = button.dataset;
        if (agId !== agOpen || agKind !== kind || active.idx !== +chapter) continue;
        if (cues && cues[paragraph] > time + .025) continue;
        if (!selected || +paragraph > +selected.dataset.paragraph) selected = button;
      }
    }
    for (const button of buttons) {
      if (button === selected) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
    }
  }

  function refreshDurations() {
    for (const button of document.querySelectorAll(".listen, .listen-passage")) {
      const {kind, agOpen, chapter, paragraph} = button.dataset;
      const track = recording(kind, agOpen);
      if (!track) continue;
      if (chapter != null) {
        const stamp = clock(track.cues[chapter][paragraph]);
        button.querySelector("time").textContent = stamp;
        button.setAttribute("aria-label", "Play with visuals · " + entry(kind, agOpen).chapters[chapter].t + " " + stamp);
      } else {
        const duration = clock(Math.round(track.duration));
        const label = button.querySelector("small") || button.closest(".listen-head")?.querySelector(".listen-meta span");
        if (label?.lastChild?.nodeType === 3) label.lastChild.data = label.lastChild.data.replace(/\d+:\d+$/, duration);
        button.dataset.duration = duration;
        delete button.dataset.action;
      }
    }
    updateLinks();
  }

  function updateLinks(root = document) {
    const previousPicture = active?.picture;
    if (active && root === document) active.picture = null;
    markReading(root, active?.time || 0);
    root.querySelectorAll(".listen").forEach(button => {
      const current = active && active.el.dataset.agId === button.dataset.agOpen && active.el.dataset.agKind === button.dataset.kind;
      // Only a newly mounted link or the last active guide needs a storage read.
      const wasCurrent = button.classList.contains("current");
      if (!current && !wasCurrent && button.dataset.action) return;
      // The same recording can appear on several days and in Planning notes.
      if (current && (!active.picture || button === opener)) {
        active.picture = pictureFor(button) || active.picture;
      }
      const track = !current && recording(button.dataset.kind, button.dataset.agOpen);
      const saved = !current && savedTime(button.dataset.kind, button.dataset.agOpen, track);
      const action = current ? active.paused ? "Resume" : "Pause" : saved ? "Resume" : "Listen to";
      if (button.dataset.action === action && wasCurrent === !!current) return;
      button.dataset.action = action;
      const label = button.querySelector("[data-action-label]");
      if (label) label.textContent = current || saved ? action : "Listen";
      button.querySelector(".listen-icon").innerHTML = current && !active.paused ? PAUSE : PLAY;
      button.title = action + " " + button.dataset.title + (saved ? " at " + clock(saved) : "") + " · " + button.dataset.duration;
      button.setAttribute("aria-label", button.title);
      button.classList.toggle("current", !!current);
      if (wasCurrent && action !== "Pause") button.closest(".guide-summary")?.querySelector(".pic")?.style.removeProperty("--listened");
    });
    if (active) {
      pictureProgress(active);
      if (active.picture !== previousPicture) active.scenes.placeFrame();
    }
  }

  function closePlayer() {
    const city = FieldGuide.archiveCity(location.hash.slice(1));
    if (city && player?.el.dataset.agId === city) history.replaceState(history.state, "", "#" + city);
    stop();
    player?.field.destroy();
    player = null;
    sceneController?.destroy();
    sceneController = null;
    dockSize.disconnect();
    document.body.style.removeProperty("--player-height");
    dock?.remove();
    dock = null;
    document.body.classList.remove("listening");
    if (opener?.isConnected) opener.focus({preventScroll:true});
  }

  function loadPlayer(kind, id, title, passage) {
    guideMap?.opt.onAudioOpen?.();
    if (passage || !dock || dock.firstElementChild.dataset.agId !== id || dock.firstElementChild.dataset.agKind !== kind) {
      const previous = player?.el.hasAttribute("data-done") || player?.handover ? player.el.dataset.agId : null;
      const expanded = dock?.firstElementChild.matches(".ag:not(.mini)");
      const transcript = expanded && dock.firstElementChild.dataset.panel === "tr";
      stop();
      player?.field.destroy();
      player = null;
      if (!dock) {
        dock = document.createElement("aside");
        dock.className = "audio-dock";
        dock.setAttribute("aria-label", "Audio player");
        document.body.append(dock);
        dockSize.observe(dock);
        document.body.classList.add("listening");
      }
      sceneController?.destroy();
      dock.innerHTML = card(kind, id, title, previous);
      const source = GuideLinks.get(id);
      GuideLinks.transcript(dock.firstElementChild, source);
      player = bindPlayer(dock.firstElementChild, passage);
      player.originalTitle = title;
      if (transcript) panel(player.el, "tr");
      else if (expanded) expand(player.el, true);
    }
    return dock.firstElementChild;
  }

  function open(button) {
    const {kind, agOpen:id, title} = button.dataset;
    const script = button.hasAttribute("data-script");
    // Moving on from a guide takes its page along, unless another page is open.
    const page = button.closest(".ag-next") && location.hash === GuideLinks.get(player.el.dataset.agId)?.href && GuideLinks.get(id)?.href;
    const el = loadPlayer(kind,id,title);
    if (button.isConnected) opener = button;
    const play = el.querySelector("[data-ag-play]");
    if (button.hasAttribute("data-chapter")) {
      expand(el, true);
      player.playPassage(+button.dataset.chapter, +button.dataset.paragraph);
      return;
    }
    if (script || !play) panel(el, "tr");
    else play.click();
    if (page) location.hash = page;
    if (script || !button.isConnected || button.matches(":focus-visible")) (script ? el.querySelector('[data-ag-panel="tr"]') : play || el.querySelector("[data-ag-close]")).focus({preventScroll:true});
  }

  // A link to a historical passage opens paused. Keep an existing listener's
  // playhead intact until they explicitly choose to hear this passage.
  function compare(city, button) {
    const item = entry("place", city);
    const cue = item && GuideArt.cues(item, recording("place",city)).find(c => c.plate.archive === city);
    if (!cue || (player && player.item !== item)) return FieldGuide.openArchive(city);
    const existing = !!player;
    const el = loadPlayer("place", city, PLACES.find(p => p.id === city).n);
    opener = button;
    if (existing && player.playing && !player.paused) {
      el.querySelector('[data-ag-draw="' + cue.key + '"]').click();
      return;
    }
    player.stage(cue);
    panel(el, "tr");
    el.querySelector("[data-ag-play]").focus({ preventScroll:true });
  }

  function mount(root, map, tools) {
    travel = tools;
    if (guideMap !== map) guideMap?.scenes(null);
    guideMap = map;
    if (!root.dataset.audioBound) {
      root.dataset.audioBound = "1";
      root.addEventListener("click", e => {
        const button = e.target.closest("[data-ag-open]");
        if (button) open(button);
      });
    }
    updateLinks();
    sceneController?.attach();
  }

  // Resolve the paragraph tags against both clocks. A device voice reports a
  // character position within a chapter, whereas Rowan reports media seconds.
  function scenesFor(id, item, track) {
    const city = item.city || id.split("/")[0];
    const scenes = audioPhotoCues(item, track);
    if (!scenes.length) scenes.push({ photo: item.photo || id, ch: 0, offset: 0, time: 0 });
    return scenes.map((scene, i) => {
      const [p, n] = (scene.subject || scene.photo).split("/");
      const sight = GUIDE[p]?.sights[n];
      // A comparison can move to another town. Only the opening scene
      // can use the activity's own coordinates as a fallback.
      const location = scene.city || city;
      const place = PLACES.find(p => p.id === location);
      const ll = scene.ll || sight?.ll || SPOT[sight?.m] || SPOT[scene.visit] || (i === 0 && SPOT[id]);
      const photo = GUIDE_PHOTOS[scene.photo][scene.index || 0];
      const name = scene.name || photo[4] || sight?.n || place.n;
      const [lat, lon] = ll || [place.lat, place.lon];
      const area = !ll && !!(sight || item.city);
      const marker = scene.mapLabel || (item.city && ll === SPOT[id] ? item.title : scene.sightName || name);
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
      return { ch, offset, feature, lat, lon, ref, time: track && from + at * (to - from) };
    }));
    const root = el.querySelector(".ag-scene");
    const thumb = el.querySelector(".ag-thumb");
    root.innerHTML = `<div class="ag-frame">
      <div class="ag-image">
        <button type="button" class="ag-enlarge">${ico("full")}</button>
        <div class="ag-scene-title" aria-hidden="true"></div>
        <div class="ag-inline-caption">${WAVE}<span></span></div>
        <button type="button" class="ag-art-toggle" aria-label="Drawing" aria-pressed="true" hidden>${ico("edit")}<span>Drawing</span></button>
        <div class="ag-credit"></div>
      </div>
      <div class="ag-period" hidden></div>
      <div class="ag-detail">
        <div class="ag-map" role="group"></div>
        <span class="ag-location"></span>
        <button type="button" class="ag-overview" aria-pressed="false" hidden>${ico("trip")}</button>
      </div>
    </div>
    ${item.walk ? '<small class="ag-route-note">Dotted lines show stop order only</small>' : ""}
    <div class="ag-film" role="group" aria-label="Browse photos" hidden>
      ${scenes.map((scene, i) => `<button type="button" title="${esc(scene.name)}${track ? " · " + clock(scene.time) : ""}" aria-label="Preview scene ${i + 1} · ${esc(scene.name)}">
        <img loading="lazy" src="${esc(scene.photo[0])}" alt=""><span>${i + 1}</span></button>`).join("")}
    </div>`;
    const frame = root.querySelector(".ag-frame");
    const inlineCaption = frame.querySelector(".ag-inline-caption span");
    const locationLabel = root.querySelector(".ag-location");
    const mapEl = root.querySelector(".ag-map");
    const image = root.querySelector(".ag-enlarge");
    const credit = root.querySelector(".ag-credit");
    const name = el.querySelector(".ag-place");
    const browse = el.querySelector(".ag-browse");
    browse.hidden = scenes.length < 2;
    mapEl.tabIndex = -1;
    const film = root.querySelector(".ag-film");
    const period = root.querySelector(".ag-period");
    const reveal = FieldGuide.planReveal(holdMap);
    let planMap;
    const planObserver = new ResizeObserver(() => {
      if (!period.clientWidth || !drawing?.plate.archive) return;
      planMap ||= FieldGuide.mountPlan(period, true, reveal);
      if (!preview) renderCursor(reading || live);
    });
    planObserver.observe(period);
    const overview = el.querySelector(".ag-overview");
    let current = -1, map, dialog, playing = false, focus = null, allStops = false;
    let detail, rendered;
    // Keep the live cursor moving while a reader inspects another stop.
    let preview = null, reading = null, live = { ch: 0, offset: 0, time: 0 };
    const sceneTitle = el.querySelector(".ag-scene-title");
    sceneTitle.textContent = item.chapters[0].t;
    el.querySelector(".ag-sec")?.classList.add("illustrated");
    // Keep a reader's place when they open an illustration or a map link.
    // The recording can advance through several paragraphs while they look.
    const transcript = el.querySelector(".ag-tr");
    let bookmark;
    function browsePhotos(open) {
      film.hidden = !open;
      browse.setAttribute("aria-expanded", String(open));
      browse.setAttribute("aria-label", open ? "Close photos" : "Browse photos");
      browse.title = browse.getAttribute("aria-label");
      root.classList.toggle("browsing-photos", open);
      if (open) framePhoto();
    }
    browse.onclick = () => browsePhotos(film.hidden);
    function updateActions(host) {
      const actions = host.querySelector(".ag-preview");
      actions.hidden = !preview;
      if (!preview) return;
      const follow = actions.querySelector("[data-ag-follow]");
      follow.toggleAttribute("data-return-reading", !!bookmark && host === el);
      follow.innerHTML = bookmark && host === el ? ico("back") + "Transcript" : WAVE + "<span>Follow audio</span>";
      follow.setAttribute("aria-label", bookmark && host === el ? "Back to transcript" : "Follow audio");
      follow.title = bookmark && host === el ? "Back to transcript" : "Show the current passage";
      const listen = actions.querySelector("[data-ag-listen]");
      listen.hidden = !!preview.pan || !el.querySelector("[data-ag-play]");
      const timed = track && !preview.pan && !el.querySelector(".ag-progress").hidden;
      listen.querySelector("span").textContent = timed ? clock(preview.time) : "Listen";
      listen.setAttribute("aria-label", timed ? "Listen from " + clock(preview.time) : "Listen here");
    }
    function bindActions(host) {
      host.querySelector("[data-ag-follow]").onclick = () => {
        const back = host === el && bookmark;
        resumeVisuals();
        if (back) {
          panel(el, "tr");
          transcript.setAttribute("data-reading", "");
          el.querySelector(".ag-refollow").hidden = !playing;
          transcript.scrollTop = back.top;
          back.link.focus({ preventScroll:true });
          return;
        }
        (dialog?.querySelector(".sx") || el.querySelector("[data-ag-play]"))?.focus({preventScroll:true});
      };
      host.querySelector("[data-ag-listen]").onclick = () => {
        const target = preview;
        if (!target) return;
        jump(target);
        (dialog?.querySelector(".sx") || el.querySelector("[data-ag-play]"))?.focus({preventScroll:true});
      };
      updateActions(host);
    }
    bindActions(el);
    function clearPreview() {
      browsePhotos(false);
      preview = null;
      reading = null;
      bookmark = null;
      updateActions(el);
      if (dialog) updateActions(dialog);
    }
    function resumeVisuals() {
      if (!preview && !reading) return;
      reveal.reset();
      clearPreview();
      allStops = false;
      renderCursor(live);
      showMap();
    }
    function inspect(scene, link) {
      if (!scene) return;
      if (link && !transcript.hidden && transcript.contains(link)) bookmark = { link, top: transcript.scrollTop };
      browsePhotos(false);
      // Inspect a place in the same spread, keeping the text in view.
      if (!dialog?.open) {
        if (el.dataset.panel !== "tr" && player?.backToText) panel(el, "tr");
        if (el.dataset.panel !== "tr" || !root.clientHeight) {
          expand(el, true);
          panel(el, null);
        }
      }
      allStops = false;
      // Opening the plan during its own passage should keep following the voice.
      preview = scene.plate?.archive && scene === drawing && !preview ? null : scene;
      if (!preview) bookmark = null;
      renderCursor(preview || live);
      updateActions(el);
      if (dialog) updateActions(dialog);
    }
    // Let a user read a manually panned map across a change of scene.
    function holdMap() {
      if (preview || !playing || allStops) return;
      preview = { pan: true };
      updateActions(el);
    }
    mapEl.addEventListener("pointermove", e => {
      if (e.buttons && !e.target.closest("button")) holdMap();
    });
    mapEl.addEventListener("wheel", e => { if (map?.full || e.ctrlKey) holdMap(); }, { passive: true });
    mapEl.addEventListener("click", e => { if (e.target.closest("[data-z]")) holdMap(); });
    Array.from(film.children).forEach((btn, i) => btn.onclick = () => {
      inspect(scenes[i]);
    });
    // Keep pictures and drawings on separate clocks. A sketch may start
    // halfway through a photograph and finish before the next scene.
    const drawings = GuideArt.cues(item, track);
    const artButton = root.querySelector(".ag-art-toggle");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let drawing, illustration, enlarged, fraction = 0, animation, original = false;
    function updatePlan(progress) {
      const { avenue, river, bridge } = drawing;
      const time = drawing.time + progress * (drawing.end - drawing.time);
      // Move east along Jiménez until the narrator starts describing the
      // river. Other recordings retain their authored passage timing.
      if (avenue < river && river < bridge) {
        const street = GuideArt.clamp((time - avenue) / (river - avenue));
        reveal.follow(.46 + .46 * (time - river) / (bridge - river), street);
      } else reveal.follow(progress);
    }
    function drawProgress(value) {
      // A paused listener inspecting a drawing should see the whole detail.
      const paused = active?.el === el && active.paused;
      fraction = reduced.matches || paused || preview || reading ? 1 : GuideArt.clamp(value);
      illustration?.draw?.(fraction);
      enlarged?.draw?.(fraction);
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
      if (preview || reading || !drawing || drawing.plate.views || !audio || audio.paused || reduced.matches || original) return;
      if (drawing.plate.archive) {
        if (!period.offsetWidth && !planMap?.enlarged) return;
        const progress = (audio.currentTime - drawing.time) / (drawing.end - drawing.time);
        updatePlan(progress);
        if (progress < 1) animation = requestAnimationFrame(animate);
        return;
      }
      if (!dialog?.open && !(drawing.plate.map ? mapEl : image).offsetWidth) return;
      drawProgress((audio.currentTime - drawing.time) / (drawing.end - drawing.time));
      if (fraction < (drawing.plate.map ? .5 : 1)) animation = requestAnimationFrame(animate);
    }
    function photoCredit(photo) {
      const [,author,source,,,license] = photo;
      return `<a href="${esc(source)}" target="_blank" rel="noopener">${esc(author)}</a>` +
        (license ? ` · <a href="${esc(license)}" target="_blank" rel="noopener">License</a>` : "");
    }
    function renderArt() {
      illustration?.remove();
      illustration = null;
      const plate = drawing?.plate;
      const hasArt = plate && !plate.map && !plate.archive;
      artButton.hidden = !hasArt;
      artButton.setAttribute("aria-pressed", String(!original));
      if (hasArt) {
        const mode = !original ? "Photo" : plate.views ? "Compare" : "Drawing";
        artButton.title = original ? (plate.views ? "Compare photos" : "Show drawing") : "Show original photograph";
        artButton.setAttribute("aria-label", artButton.title);
        artButton.innerHTML = ico(mode === "Drawing" ? "edit" : "photo") + "<span>" + mode + "</span>";
      }
      const scene = scenes[current];
      const visible = hasArt && !original;
      if (visible && (!plate.photo || image.querySelector(":scope > img"))) illustration = GuideArt.mount(image, plate);
      const views = visible && plate.views;
      image.disabled = !illustration && !image.querySelector(":scope > img");
      const sheet = visible && !plate.photo && !views;
      const attribution = sheet && plate.sources?.find(([label]) => label.startsWith("©"));
      credit.hidden = !!(sheet && !attribution);
      credit.classList.toggle("cartography", !!attribution);
      credit.classList.toggle("paired", !!views);
      credit.innerHTML = attribution
        ? `<a href="${esc(attribution[1])}" target="_blank" rel="noopener">${esc(attribution[0])}</a>`
        : image.disabled ? "Photo unavailable" : views
        ? views.map(v => `<span>${photoCredit(GUIDE_PHOTOS[v.photo][0])}</span>`).join("")
        : photoCredit(scene.photo);
      image.setAttribute("aria-label", visible ? "Enlarge · " + plate.description : "Enlarge photo · " + scene.name);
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
        if (cue?.plate.archive) reveal.reset();
        period.hidden = !cue?.plate.archive;
        el.classList.toggle("showing-plan", !period.hidden);
        if (drawing?.plate.archive) {
          thumb.querySelector("img").src = scenes[current].photo[0];
        }
        if (drawing?.plate.map && map && rendered === detail) map.line(detail.line);
        drawing = cue;
        // Start the sight comparison on the image the voice is describing.
        original = !!cue?.plate.photo && !cue.plate.autoTrace;
        renderArt();
      }
      if (!cue) return;
      if (cue.plate.archive) {
        if (!preview && !reading && !reduced.matches) {
          updatePlan(progress);
          if (!animation && active?.media && !active.media.paused) animation = requestAnimationFrame(animate);
        }
        name.title = cue.plate.title;
        name.textContent = cue.plate.title.split(" · ")[0];
        const pic = thumb.querySelector("img");
        if (pic.getAttribute("src") !== "field/bogota-1890.jpg") pic.src = "field/bogota-1890.jpg";
        return;
      }
      drawProgress(progress);
      if (!cue.plate.views && !animation && !reduced.matches && fraction < 1) animation = requestAnimationFrame(animate);
    }
    // Both the chapter index and the inline transcript shortcuts seek to
    // the same drawing, including a second trace in the same paragraph.
    const shortcuts = [...el.querySelectorAll("[data-ag-draw]")];
    if (shortcuts.length) {
      const index = document.createElement(shortcuts.length > 1 ? "details" : "div");
      index.className = "ag-studies";
      if (shortcuts.length > 1) index.innerHTML = `<summary>Visuals (${shortcuts.length})</summary>`;
      el.querySelector(".ag-list").append(index);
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
        link.onclick = button.onclick = event => {
          inspect(cue, event.currentTarget);
          if (original) { original = false; renderArt(); }
          (cue.plate.archive ? el.querySelector("[data-ag-play]") : cue.plate.map ? mapEl : image).focus({ preventScroll: true });
        };
      });
    }

    function framePhoto() {
      const btn = film.children[current];
      if (!btn || !film.clientWidth) return;
      film.scrollLeft = btn.offsetLeft - (film.clientWidth - btn.offsetWidth) / 2;
      film.scrollTop = btn.offsetTop - (film.clientHeight - btn.offsetHeight) / 2;
    }
    // All stops can also include the distant example in a closing comparison.
    overview.onclick = () => {
      allStops = !allStops;
      showMap();
    };

    // Swipes browse photos at either size. The map handles its own gestures.
    let swipe;
    image.addEventListener("touchstart", e => {
      swipe = e.touches.length === 1 ? e.touches[0] : null;
    }, { passive: true });
    image.addEventListener("touchend", e => {
      if (!swipe || e.touches.length) return;
      const end = e.changedTouches[0], dx = end.clientX - swipe.clientX;
      if (Math.abs(dx) > Math.max(42, Math.abs(end.clientY - swipe.clientY) * 1.4)) (dx < 0 ? next : prev)();
      swipe = null;
    }, { passive: true });
    image.addEventListener("touchcancel", () => { swipe = null; });
    const prev = () => inspect(scenes[current - 1]);
    const next = () => inspect(scenes[current + 1]);

    // The local camera is independent of the page map. Delay creation
    // until the panel is visible, including after a seek in the mini player.
    function renderDetail() {
      if (!detail || rendered === detail || !mapEl.clientWidth || !mapEl.clientHeight) return;
      map ||= GMap.make(mapEl, {
        plain: true, page: true, street: true, imagery: true, quiet: true,
        num: true, pickDirect: true, fitLimit: 1800,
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
      inspect(row.num === current + 1 && focus ? focus : scenes[row.num - 1]);
    }
    // Frame the whole subject once. The live pin can move between paragraphs
    // and the listener can pan freely without fighting the overview camera.
    let framedMap;
    function frameArea() {
      if (!playing || !el.classList.contains("mini") || !guideMap || framedMap === guideMap ||
          active?.paused || guideMap.opt.showingCard?.()) return;
      const local = cue => item.chapters[cue.ch].topic !== "Compare";
      const points = [];
      for (const scene of scenes.filter(local)) {
        const { lat, lon } = scene.point;
        // Even a single building needs enough context to show nearby streets.
        const r = scene.radius || (scene.area ? .012 : .002);
        points.push([lat - r, lon - r], [lat + r, lon + r]);
      }
      for (const { lat, lon, feature } of mentions.filter(local)) {
        points.push([lat, lon], ...(feature.line || []));
      }
      guideMap.frameStops(points);
      framedMap = guideMap;
    }
    function updateOverview() {
      if (!detail) return;
      overview.hidden = !allStops && detail.rows.length < 2;
      overview.setAttribute("aria-pressed", String(allStops));
      overview.title = allStops ? "Follow narration" : "Show all stops";
      overview.setAttribute("aria-label", overview.title);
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
      const radius = feature?.radius ?? (focus ? .001 : scene.radius ?? (scene.area ? .012 : .001));
      mapEl.setAttribute("aria-label", "Detail map · " + t);
      const origin = scenes[0].point;
      const distance = item.chapters[scene.ch].topic === "Compare" && !focus
        && travel?.km([origin.lat, origin.lon], [lat, lon]);
      const city = distance > 50 && PLACES.find(p => p.id === scene.city);
      locationLabel.textContent = city ? city.n + " · " + travel.far(distance) + " away" : t;
      locationLabel.hidden = !city && !scene.mapLabel && name.textContent === t;
      // Do not draw a walking path through approximate area coordinates
      // or the optional comparison. Keep repeated stops at one pin.
      const points = new Map(), route = [];
      for (const [i, other] of scenes.entries()) {
        if (other.area || (item.walk && item.chapters[other.ch].topic === "Compare")) continue;
        const p = other.point;
        const key = p.lat + "," + p.lon;
        if (!points.has(key)) points.set(key, p);
        const previous = scenes[i - 1];
        if (item.walk && previous && !previous.area && !previous.mapLabel && !other.mapLabel
            && (previous.point.lat !== p.lat || previous.point.lon !== p.lon)) {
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
      // The closing pair compares this sight with the opening one. Frame
      // both pins without inventing a route or using a town as a stand-in.
      const chapter = item.chapters[scene.ch];
      if (!allStops && !focus && !scene.area && !scenes[0].area && chapter.topic === "Compare"
          && chapter.drawings?.some(ref => GuideArt.plates[ref.key].views)) {
        core.push(scenes[0].point);
      }
      const line = route.slice();
      if (feature?.line) {
        core.push(...feature.line.map(([lat, lon]) => ({ lat, lon })));
        line.push(...GMap.featureLine(feature.line, feature.axis));
      }
      // With every stop in view, keep the pins clear of the photo and the buttons.
      const under = allStops ? Math.max(0, image.getBoundingClientRect().bottom - mapEl.getBoundingClientRect().top) : 0;
      const beside = under < mapEl.clientHeight / 2 ? under : 0;
      const pad = allStops ? { top: 46 + beside, right: 72, bottom: 34, left: 34 } : { top: 40, right: 36, bottom: 26, left: 16 };
      detail = { rows, route, sel: k, pad, core, line };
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
      enlarged?.draw?.(fraction);
      dialog.querySelector("b").textContent = illustration ? drawing.plate.title : scene.name;
      const sheet = illustration && !drawing.plate.photo && !drawing.plate.views;
      const caption = dialog.querySelector(".scap span");
      if (sheet) {
        caption.textContent = "Schematic · " + drawing.plate.description;
        for (const [label, url] of drawing.plate.sources || []) {
          const link = document.createElement("a");
          link.href = url;
          link.target = "_blank";
          link.rel = "noopener";
          link.textContent = label;
          caption.append(" · ", link);
        }
      } else caption.innerHTML = credit.innerHTML;
      dialog.querySelector(".sgo.p").disabled = current === 0;
      dialog.querySelector(".sgo.n").disabled = current === scenes.length - 1;
      dialog.querySelector("i").textContent = (current + 1) + " / " + scenes.length;
    }
    image.onclick = () => {
      dialog = document.createElement("dialog");
      dialog.className = "shots ag-gallery";
      dialog.setAttribute("aria-label", "Audio guide photo");
      dialog.innerHTML = `<div class="spic"><img></div><div class="scap"><b></b><span></span><i></i></div>
        <button type="button" class="sgo p" aria-label="Previous audio scene">${ico("back")}</button>
        <button type="button" class="sgo n" aria-label="Next audio scene">${ico("next")}</button>
        <div class="ag-gallery-tools"><button type="button" data-ag-gallery-play></button>${previewActions}</div>
        <button type="button" class="sx" aria-label="Close">${ico("close")}</button>`;
      bindActions(dialog);
      dialog.querySelector("[data-ag-gallery-play]").onclick = () => el.querySelector("[data-ag-play]")?.click();
      galleryPlayback();
      dialog.querySelector(".sx").onclick = () => dialog.close();
      dialog.querySelector(".sgo.p").onclick = prev;
      dialog.querySelector(".sgo.n").onclick = next;
      let start;
      dialog.ontouchstart = e => { start = e.touches.length === 1 ? e.touches[0] : null; };
      dialog.ontouchend = e => {
        if (!start || e.touches.length) return;
        const end = e.changedTouches[0], dx = end.clientX - start.clientX;
        if (Math.abs(dx) > Math.max(50, Math.abs(end.clientY - start.clientY))) (dx < 0 ? next : prev)();
      };
      dialog.onkeydown = e => {
        if (e.key === "ArrowLeft") prev();
        if (e.key === "ArrowRight") next();
      };
      dialog.onclose = () => {
        enlarged = null;
        dialog.remove();
        dialog = null;
        if (el.classList.contains("mini")) resumeVisuals();
      };
      document.body.append(dialog);
      showLarge();
      dialog.showModal();
    };
    function galleryPlayback() {
      if (!dialog) return;
      const button = dialog.querySelector("[data-ag-gallery-play]");
      const player = el.querySelector("[data-ag-play]");
      button.hidden = !player;
      if (!player) return;
      button.innerHTML = player.innerHTML;
      button.setAttribute("aria-label", player.getAttribute("aria-label"));
    }

    function show(i) {
      if (i === current || i < 0) return;
      film.children[current]?.removeAttribute("aria-current");
      current = i;
      film.children[i].setAttribute("aria-current", "step");
      framePhoto();
      const scene = scenes[i];
      const [src] = scene.photo;
      inlineCaption.textContent = scene.name;
      image.classList.toggle("ag-document", !!scene.contain);
      image.classList.toggle("ag-avenue", scene.photo === GUIDE_PHOTOS["bogota/9"][0]);
      const label = scene.area && scene.point.t.startsWith(scene.name + " · ") ? "" : scene.name + " · ";
      scene.caption = name.textContent = name.title = scene.area ? label + scene.point.t : scene.name;
      browse.querySelector("span").textContent = (i + 1) + " / " + scenes.length;
      image.setAttribute("aria-label", "Enlarge photo · " + scene.name);
      const img = new Image();
      img.alt = scene.name;
      img.onerror = () => {
        if (!image.contains(img)) return;
        img.remove();
        thumb.hidden = true;
        renderArt();
      };
      image.disabled = false;
      image.querySelector(":scope > img")?.remove();
      image.prepend(img);
      img.src = thumb.querySelector("img").src = src;
      thumb.hidden = false;
      credit.innerHTML = photoCredit(scene.photo);
      if (dialog?.open) showLarge();
      showMap();
    }

    // Repeated photos are merged in the gallery. Bind shortcuts by their
    // original paragraph so removing one never shifts later buttons.
    const scripted = new Map(scenes.filter(s => !s.fromMention).map(s => [s.ch + "/" + s.paragraph, s]));
    el.querySelectorAll("[data-ag-scene]").forEach(button => {
      const scene = scripted.get(button.dataset.agScene);
      if (!scene) return button.remove();
      button.onclick = () => {
        inspect(scene, button);
        image.focus({ preventScroll: true });
      };
    });
    links.forEach((button, i) => {
      button.onclick = () => {
        inspect(mentions[i], button);
        mapEl.focus({ preventScroll: true });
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
          if (!player?.words) followTranscript(links[ref]);
        }
        if (i === current) showMap();
      }
      show(i);
    }
    function renderCursor(cursor) {
      const timed = !!track && cursor.time != null;
      const chapter = timed ? Math.max(0, track.starts.findLastIndex(t => t <= cursor.time + .025)) : cursor.ch;
      if (transcript.dataset.chapter !== String(chapter)) {
        transcript.querySelector(".illustrated")?.classList.remove("illustrated");
        transcript.querySelector(`[data-ag-sec="${chapter}"]`)?.classList.add("illustrated");
        transcript.dataset.chapter = chapter;
      }
      const reached = s => timed ? s.time <= cursor.time + .025
        : s.ch < cursor.ch || s.ch === cursor.ch && s.offset <= cursor.offset;
      follow(reached);
      // Name a contextual view explicitly, especially when the map follows
      // another landmark while the same photograph stays on screen.
      const scene = scenes[current];
      const title = scene?.photo[4] || (focus && scene ? scene.name : item.chapters[chapter].t);
      if (sceneTitle.textContent !== title) sceneTitle.textContent = title;
      // Photo browsing should show the photograph even if a study starts there.
      const cue = preview ? (cursor.plate ? cursor : null) : drawings.find(d => reached(d) &&
        (timed ? d.end > cursor.time + .025 : d.ch === cursor.ch && d.until > cursor.offset));
      illustrate(cue, cue && (timed ? (cursor.time - cue.time) / (cue.end - cue.time)
        : (cursor.offset - cue.offset) / (cue.until - cue.offset)));
    }
    // Share one timed scene between the open player and the matching page image.
    // The original photo stays mounted for the gallery and for instant restoration.
    function placeFrame() {
      frameArea();
      const host = playing && el.classList.contains("mini") && active?.picture;
      if (frame.parentNode === (host || root)) return;
      frame.classList.toggle("ag-inline", !!host);
      image.inert = period.inert = !!host;
      credit.inert = !!host && host.matches(".pic");
      if (host) host.append(frame);
      else root.prepend(frame);
    }
    function attach() {
      placeFrame();
      if (guideMap && allStops) {
        allStops = false;
        showMap();
      } else updateOverview();
    }
    show(0);
    return {
      attach,
      placeFrame,
      readAt(time) {
        if (preview || reading?.time === time) return;
        reading = {time};
        renderCursor(reading);
      },
      setWordTimes(rows) {
        for (const mention of mentions) {
          const {ch, ref:{start, index, key}} = mention;
          const text = item.chapters[ch].s.split("\n\n")[index];
          const word = text.slice(0, start).match(/\S+/g)?.length || 0;
          const row = rows[ch][index];
          if (!Number.isFinite(row[word])) continue;
          mention.time = row[word] / 1000;
          // Map pins and extra photos of the same landmark should arrive
          // together. Keep the original chapter photos at paragraph starts.
          const photo = scenes.find(s => s.fromMention && s.ch === ch && s.offset === mention.offset);
          if (photo) {
            photo.time = mention.time;
            film.children[scenes.indexOf(photo)].title = photo.name + " · " + clock(photo.time);
          }
          // A street trace starts with its name, even if a long pause
          // places the actual word away from the original percentage.
          const trace = drawings.find(d => d.plate.map === key && d.ch === ch && d.index === index);
          if (trace && mention.time < trace.end) trace.time = mention.time;
          const plan = drawings.find(d => d.plate.archive && d.ch === ch && d.index === index);
          if (!plan) continue;
          if (key === "jimenez") plan.avenue = mention.time;
          if (key === "bogotaSF") {
            plan.river = mention.time;
            plan.bridge = row[word + mention.ref.text.split(/\s+/).length] / 1000;
          }
        }
        if (!preview && !reading && live.time != null) renderCursor(live);
      },
      resetReveal: reveal.reset,
      clearPreview,
      resumeVisuals,
      browsePhotos,
      card(open) {
        if (open) guideMap?.scenes(null);
        else { updateOverview(); frameArea(); }
      },
      playback(on) {
        galleryPlayback();
        // Pausing does not necessarily emit another timeupdate.
        if (drawing && active?.el === el && active.paused) drawProgress(1);
        if (playing === on) return frameArea();
        playing = on;
        if (!on) framedMap = null;
        placeFrame();
        if (!on) guideMap?.scenes(null);
        updateOverview();
      },
      sync(time) {
        if (preview?.plate?.archive && time >= preview.time && time < preview.end) clearPreview();
        live = { time };
        if (!preview && !reading) renderCursor(live);
      },
      speech(ch, offset) {
        if (preview?.plate?.archive && ch === preview.ch && offset >= preview.offset && offset < preview.until) clearPreview();
        live = { ch, offset };
        if (!preview && !reading) renderCursor(live);
      },
      destroy() { cancelAnimationFrame(animation); observer.disconnect(); planObserver.disconnect(); planMap?.stop(); guideMap?.scenes(null); map?.stop(); dialog?.close(); frame.remove(); }
    };
  }

  // The guides offered when this one ends. The first is also what play and next lead to.
  function suggestions(id, previous) {
    return GuideLinks.related(GuideLinks.get(id), previous).map(({kind, id:key, title}) => {
      const item = entry(kind, key), track = recording(kind, key);
      const scene = AUDIO.scenes[item.chapters[0].scenes?.[0]?.key];
      return {
        kind, id:key, title: item.translatedTitle || title,
        length: track ? clock(Math.round(track.duration)) : `About ${item.mins} min`,
        photo: scene ? GUIDE_PHOTOS[scene.photo][scene.index || 0][0] : ""
      };
    });
  }
  const nextCards = rows => rows.map(row => `<button type="button" data-ag-open="${esc(row.id)}" data-kind="${row.kind}" data-title="${esc(row.title)}" title="${esc(row.title)} · ${row.length}" aria-label="Listen to ${esc(row.title)}, ${row.length}">
      ${row.photo ? `<img src="${esc(row.photo)}" alt="" loading="lazy">` : ""}<strong>${esc(row.title)}</strong><span>${PLAY}<b>${row.length}</b></span></button>`).join("");

  function card(kind, id, title, previous) {
    const item = entry(kind, id);
    if (!item || !item.chapters?.length) return "";
    title = item.translatedTitle || title;
    const meta = AUDIO.types?.[item.type] || { label: "Audio guide" };
    const track = recording(kind, id);
    const canSpeak = !!track || !!synth();
    const nextUp = canSpeak ? suggestions(id, previous) : [];
    const chapters = item.chapters.map((c, i) =>
      `<div class="ag-ch">
        <button type="button" data-ag-read="${i}" aria-label="Read chapter ${i+1} · ${esc(c.t)}" title="Read chapter"><b>${String(i+1).padStart(2, "0")}</b>${esc(c.t)}</button>
        ${canSpeak ? `<button type="button" data-ag-ch="${i}" aria-label="Play chapter ${i+1} · ${esc(c.t)}" title="Play chapter">${PLAY}${track ? `<span>${clock(track.starts[i])}</span>` : ""}</button>` : ""}
      </div>`
    ).join("");
    const topics = item.chapters.map((c, i) => c.topic
      ? `<button type="button" data-ag-topic="${i}">${esc(c.topic)}</button>` : "").join("");
    const script = item.chapters.map((c, i) => {
      const paragraphs = c.s.split("\n\n").map((text, j) => {
        const time = track?.cues?.[i]?.[j];
        const stamp = time == null ? "" : `<button type="button" class="ag-stamp" data-ag-time="${time}" title="${esc(c.t)}" aria-label="Play from ${clock(time)} · ${esc(c.t)}">${clock(time)}</button>`;
        const cue = c.scenes?.find(scene => scene.index === j);
        const scene = cue && AUDIO.scenes[cue.key];
        const label = scene?.name || scene?.sightName;
        const shortcut = scene && canSpeak ? `<button type="button" data-ag-scene="${i}/${j}" aria-label="Preview ${esc(label)}">
          <img loading="lazy" src="${esc(GUIDE_PHOTOS[scene.photo][scene.index || 0][0])}" alt="">${esc(label)}</button>` : "";
        const study = canSpeak ? (c.drawings || []).filter(d => d.index === j).map(ref =>
          `<button type="button" data-ag-draw="${esc(ref.key)}">${ico(GuideArt.plates[ref.key].archive ? "map" : GuideArt.plates[ref.key].views ? "photo" : "edit")}${esc(GuideArt.plates[ref.key].title)}</button>`
        ).join("") : "";
        let body = "", end = 0;
        for (const ref of c.mentions || []) {
          if (ref.index !== j || !canSpeak) continue;
          const feature = AUDIO.features[ref.key] || AUDIO.scenes[ref.key];
          const label = "Show " + feature.name + " on the map";
          // A button is an atomic box. Keep following punctuation on its line.
          const stop = ref.start + ref.text.length;
          const suffix = text.slice(stop).match(/^[,.:!?;’”]+/)?.[0] || "";
          body += esc(text.slice(end, ref.start)) + `<button type="button" data-ag-map="${esc(ref.key)}" title="${esc(label)}" aria-label="${esc(label)}">${esc(ref.text + suffix)}</button>`;
          end = stop + suffix.length;
        }
        const refs = shortcut || study ? `<div class="ag-refs">${shortcut}${study}</div>` : "";
        return `<div class="ag-line">${stamp}<div><p>${body}${esc(text.slice(end))}</p>${refs}</div></div>`;
      }).join("");
      return `<div class="ag-sec" lang="${track?.language || "en"}" data-ag-sec="${i}"><h3 tabindex="-1">${esc(c.t)}</h3>${paragraphs}</div>`;
    }).join("");
    const marks = track ? track.starts.slice(1).map(t => `<i style="left:${100 * t / track.duration}%"></i>`).join("") : "";
    const reading = item.sources?.map(([label, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ↗</a>`).join("");
    const name = `ag-${kind}-${id.replace("/", "-")}`;
    return `<section class="ag" data-language="${track?.language || "en"}" data-ag-kind="${esc(kind)}" data-ag-id="${esc(id)}" data-ag-title="${esc(title)}" aria-label="${esc(meta.label)} for ${esc(title)}">
  <div class="ag-mast">
    <span class="ag-name">${esc(title)}</span>
    <div class="ag-legend">
      <span class="ag-place"></span>
      <button type="button" class="ag-browse" aria-label="Browse photos" aria-expanded="false">${ico("photo")}<span></span></button>
    </div>
    ${previewActions}
    <button type="button" class="ag-refollow" hidden>${WAVE} Follow audio</button>
  </div>
  <div class="ag-stage">
  <div id="${name}-scene" class="ag-scene"></div>
  <div id="${name}-chs" class="ag-chs" role="group" aria-label="Chapters" hidden>

    <label class="ag-find">
      <svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
      <input type="search" aria-label="Find a topic in this guide" placeholder="What would you like to hear?" enterkeyhint="go" autocomplete="off">
    </label>
    <div class="ag-list">${topics ? `<div class="ag-topics">${topics}</div>` : ""}${chapters}</div>
    <div class="ag-results" aria-live="polite" hidden></div>
  </div>
  <div id="${name}-tr" class="ag-tr" hidden>${script}${reading ? `<div class="ag-reading"><b>Further reading</b>${reading}</div>` : ""}<button type="button" class="ag-copy" data-ag-copy>Copy script</button></div>
  ${nextUp.length ? `<div class="ag-finish ag-next" role="region" aria-label="Listen next" hidden><h3>Listen next</h3>${nextCards(nextUp)}</div>` : ""}
  </div>
  <div class="ag-field-status" role="status" hidden><span></span></div>
  <div class="ag-playback">
    <div class="ag-bar">
      <p class="ag-chapter"><strong>${esc(item.chapters[0].t)}</strong><small>1 / ${item.chapters.length}</small></p>
      <div class="ag-heading">
      <button type="button" class="ag-hd" data-ag-expand aria-expanded="true">
        <span class="ag-peek"><span class="ag-thumb" hidden><img alt=""></span>${CHEVRON}</span>
        <span class="ag-caption">
          <strong title="${esc(title)}">${esc(title)}</strong>
          <span class="ag-sub">
            <span class="ag-tag">${esc(meta.label)}</span>
            <span class="ag-now" aria-live="polite" hidden></span>
            <span class="ag-left"></span>
          </span>
        </span>
      </button></div>
      ${nextUp.length ? `<div class="ag-soon ag-next" role="group" aria-label="Listen next">${nextCards(nextUp)}</div>` : ""}
      <div class="ag-timeline">
        ${track ? `<div class="ag-progress">
          <span>0:00</span>
          <div class="ag-rail">${marks}<input type="range" min="0" max="${track.duration}" value="0" step="0.1" aria-label="Playback position">
            <span class="ag-time-tip" popover="manual" hidden aria-hidden="true"><time></time><strong></strong></span>
          </div>
          <span>${clock(Math.round(track.duration))}</span>
        </div>` : ""}
        <span class="ag-estimate"${track ? " hidden" : ""}>About ${item.mins} min · ${item.chapters.length} chapters</span>
      </div>
      <button type="button" class="ag-fold" data-ag-fold aria-label="Minimise player" title="Minimise player">${CHEVRON}</button>
      ${canSpeak ? `<div class="ag-ctl">
        <button type="button" data-ag-prev aria-label="Previous chapter" title="Previous chapter" disabled>${PREV}</button>
        <button type="button" class="ag-play" data-ag-play aria-label="Play audio guide">${PLAY}</button>
        <button type="button" data-ag-next aria-label="Next chapter" title="Next chapter">${NEXT}</button>
      </div>` : ""}
      <div class="ag-side">
        <div class="ag-panels">
          <button type="button" data-ag-panel="tr" aria-expanded="false" aria-controls="${name}-tr" aria-label="Transcript" title="Read transcript">${BOOK}</button>
          <button type="button" class="ag-index" title="Chapters" data-ag-panel="chs" aria-label="Choose a chapter" aria-expanded="false" aria-controls="${name}-chs">${LIST}</button>
        </div>
        ${canSpeak ? `<div class="ag-options">
        ${settings(kind + "s/" + id, track?.language || "en", name)}
      </div>` : ""}
        <button type="button" data-ag-close aria-label="Close audio player" title="Close audio player"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M6 18 18 6"/></svg></button>
      </div>
    </div>
  </div>
</section>`;
  }

  function expand(el, show) {
    if (show && el.classList.contains("mini")) guideMap?.opt.onAudioOpen?.();
    el.classList.toggle("mini", !show);
    if (player?.el === el) player.scenes.placeFrame();
    const button = el.querySelector("[data-ag-expand]");
    button.setAttribute("aria-expanded", String(show));
    button.title = "Show photos, map and playback controls";
    if (!show) panel(el, null);
    button.setAttribute("aria-label", el.dataset.agTitle + " · " + button.title);
  }

  // Prepare the transcript before playback, including for direct file opens
  // and offline sessions. Place buttons can split a word across text nodes.
  async function prepareWords(state) {
    const { el, track, item } = state;
    let starts = audioWordStarts(track);
    // Older catalogues and standalone voice previews only flag a sidecar.
    if (track?.wordTimes === true) {
      try {
        const response = await fetch(track.src.replace(".mp3?", ".words.json?"));
        if (!response.ok) return;
        const data = await response.json();
        if (!el.isConnected || data.script !== track.script || data.version !== track.version) return;
        starts = data.startsMs;
      } catch { return; }
    }
    const paragraphs = el.querySelectorAll(".ag-line p");
    const rows = starts?.flat();
    if (!rows || rows.length !== paragraphs.length || starts.length !== item.chapters.length ||
        rows.some((row, i) => row.length !== paragraphs[i].textContent.trim().split(/\s+/).length)) return;
    state.words = new Map();
    let offset = 0;
    paragraphs.forEach((p, index) => {
      if (p.closest(".ag-line").previousElementSibling.matches("h3")) offset = 0;
      const paragraph = [];
      state.words.set(state.stamps[index], paragraph);
      const walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      let separated = true, sentence = [];
      for (const node of nodes) {
        const fragment = document.createDocumentFragment();
        for (const bit of node.data.match(/\s+|\S+/g) || []) {
          if (bit.trim() && separated) {
            const span = document.createElement("span");
            span.textContent = bit;
            fragment.append(span);
            sentence.push(span);
            paragraph.push({span, sentence, offset, time: rows[index][paragraph.length] / 1000});
          } else fragment.append(bit);
          if (/[.!?][”’"]?$/.test(bit)) sentence = [];
          separated = !bit.trim();
          offset += bit.length;
        }
        node.replaceWith(fragment);
      }
      offset += 2; // The two newlines between paragraphs in the spoken script.
    });
    state.scenes.setWordTimes(starts);
    highlightWord(state);
  }

  function highlightWord(state) {
    if (!state.words) return;
    const { media, el } = state;
    const visible = el.isConnected && !el.classList.contains("mini") && el.dataset.panel === "tr";
    const recorded = !state.fallback;
    const time = state.cue ?? media?.currentTime ?? state.time;
    const paragraph = visible && state.playing && state.words.get(state.currentStamp);
    // A device voice reports character positions on its own clock.
    const word = paragraph && (recorded
      ? paragraph.findLast(w => w.time <= time)
      : paragraph.findLast(w => w.offset <= state.boundaryOffset));
    const current = word?.span;
    if (state.sentence !== word?.sentence) {
      state.sentence?.forEach(span => span.classList.remove("ag-said"));
      state.sentence = word?.sentence;
      state.sentence?.forEach(span => span.classList.add("ag-said"));
    }
    if (state.spokenWord !== current) {
      state.spokenWord?.classList.remove("ag-spoken");
      state.spokenWord = current || null;
      if (current) {
        current.classList.add("ag-spoken");
        followTranscript(current);
      }
    }
    if (recorded && visible && state.playing && media && !media.paused && !state.wordFrame) {
      state.wordFrame = requestAnimationFrame(() => {
        state.wordFrame = null;
        highlightWord(state);
      });
    }
  }

  function transcriptInset(pane) {
    return parseFloat(getComputedStyle(pane).paddingTop) || 8;
  }

  function followTranscript(target) {
    const pane = target.closest(".ag-tr");
    if (pane.hidden || pane.hasAttribute("data-reading")) return;
    const frame = pane.getBoundingClientRect(), box = target.getBoundingClientRect();
    if (box.top < frame.top || box.bottom > frame.bottom - 21) {
      pane.scrollTop += box.top - frame.top - Math.min(42,frame.height * .2);
    }
  }

  function panel(el, which) {
    player?.field.panel(which);
    const selected = which || "scene";
    el.dataset.panel = selected;
    // The transcript and chapters both open beside the same picture.
    el.toggleAttribute("data-spread", selected !== "scene");
    if (which) expand(el, true);
    if (player?.el === el) player.scenes.browsePhotos(false);
    el.querySelector(".ag-refollow").hidden = true;
    el.querySelectorAll("[data-ag-panel]").forEach(button => {
      const open = button.dataset.agPanel === selected;
      button.setAttribute("aria-expanded", String(open));
      if (button.dataset.agPanel === "tr") button.title = open ? "Hide transcript" : "Read transcript";
      el.querySelector(".ag-" + button.dataset.agPanel).hidden = !open;
    });
    // Measure after the previous page has left the layout.
    const pane = el.querySelector(".ag-" + selected);
    pane.removeAttribute("data-reading");
    pane.scrollTop = 0;
    if (selected === "tr") {
      if (player?.el === el) highlightWord(player);
      const current = pane.querySelector(".ag-spoken") || pane.querySelector('[aria-current="time"]')?.closest(".ag-line") || pane.querySelector(".on");
      if (current) pane.scrollTop += current.getBoundingClientRect().top - pane.getBoundingClientRect().top - transcriptInset(pane);
    } else if (selected === "chs") {
      const current = pane.querySelector("[aria-current]");
      if (current) pane.scrollTop = current.getBoundingClientRect().bottom - pane.getBoundingClientRect().bottom + 8;
    }
  }

  // Preview the chapter under the pointer without seeking or changing the scene.
  function bindTimePreview({ progress, track, item }, slider) {
    const tip = progress.querySelector(".ag-time-tip");
    const hide = () => {
      tip.hidePopover?.();
      tip.hidden = true;
    };
    function preview(event) {
      const { left, width, top } = slider.getBoundingClientRect();
      const x = event.clientX;
      const time = x < left ? slider.valueAsNumber : Math.min(1, (x - left) / width) * track.duration;
      const chapter = track.starts.findLastIndex(start => start <= time);
      tip.firstElementChild.textContent = clock(time);
      tip.lastElementChild.textContent = item.chapters[chapter].t;
      if (tip.hidden) {
        tip.hidden = false;
        tip.showPopover?.();
      }
      const w = tip.offsetWidth;
      tip.style.left = Math.max(8, Math.min(x - w / 2, innerWidth - w - 8)) + "px";
      tip.style.top = top - 4 + "px";
    }
    progress.addEventListener("pointerenter", preview);
    progress.addEventListener("pointermove", preview);
    progress.addEventListener("pointerleave", hide);
    progress.addEventListener("pointercancel", hide);
    progress.addEventListener("pointerup", e => { if (e.pointerType === "touch") hide(); });
    progress.addEventListener("keydown", e => {
      if (e.key === "Escape" && !tip.hidden) {
        hide();
        e.stopPropagation();
      }
    });
  }

  function position(state, time) {
    state.time = time;
    pictureProgress(state);
    updatePrevious(state);
    state.scenes.sync(time);
    if (state.playing && Math.floor(time / 5) !== state.savedInterval) {
      state.savedInterval = Math.floor(time / 5);
      remember(state);
    }
    const progress = state.progress;
    if (!progress) return;
    progress.firstElementChild.textContent = clock(time);
    const slider = progress.querySelector("input");
    slider.value = time;
    slider.setAttribute("aria-valuetext", clock(time) + " · " + state.item.chapters[state.idx].t);
    progress.style.setProperty("--played", (100 * time / state.track.duration) + "%");
    const left = clock(Math.max(0, Math.round(state.track.duration) - Math.floor(time))) + (time ? " left" : "");
    const leftEl = state.el.querySelector(".ag-left");
    if (leftEl.textContent !== left) leftEl.textContent = left;
    highlightPassage(state, time);
    highlightWord(state);
  }

  function highlightPassage(state, time) {
    const current = state.playing ? state.stamps.findLast(btn => +btn.dataset.agTime <= time + 0.025) : null;
    if (current !== state.currentStamp) {
      state.currentStamp?.removeAttribute("aria-current");
      if (current) {
        current.setAttribute("aria-current", "time");
        const line = current.closest(".ag-line");
        followTranscript(line.querySelector("p"));
        if (!state.el.querySelector(".ag-tr").hasAttribute("data-reading")) {
          const pane = line.closest(".ag-tr");
          if (!pane.hidden && line.parentNode.querySelector(".ag-line") === line)
            pane.scrollTop += line.getBoundingClientRect().top - pane.getBoundingClientRect().top - transcriptInset(pane);
        }
      }
      state.currentStamp = current || null;
      if (state === active) markReading(document, time);
    }
  }

  function previousChapter(state) {
    const start = state.track?.starts[state.idx];
    return start != null && state.time - start >= 3 ? state.idx : state.idx - 1;
  }
  function updatePrevious(state) {
    const button = state.el.querySelector("[data-ag-prev]");
    if (!button) return;
    const done = state.el.hasAttribute("data-done");
    const target = done ? 0 : previousChapter(state);
    const label = done ? "Listen again" : target === state.idx ? "Restart chapter" : "Previous chapter";
    if (button.disabled !== (target < 0)) button.disabled = target < 0;
    if (button.title !== label) {
      button.title = label;
      button.setAttribute("aria-label", label);
    }
  }

  // At the end the player offers the next guides. Play and next start the
  // first one, previous repeats this one, and reading or seeking comes back.
  function complete(state, done) {
    const { el, progress, track } = state;
    if (!state.finish || el.hasAttribute("data-done") === done) return;
    // The cards replace the playback buttons on the small bar. Keep the keyboard there.
    const focused = done && el.classList.contains("mini") && document.activeElement?.closest(".ag-ctl,.ag-options") && el.contains(document.activeElement);
    el.toggleAttribute("data-done", done);
    state.finish.hidden = !done;
    if (focused) el.querySelector(".ag-soon button").focus({preventScroll:true});
    if (done && !el.classList.contains("mini")) panel(el, "tr");
    if (!done) position(state, state.cue ?? state.media?.currentTime ?? state.time ?? 0);
    else if (track) {
      progress.firstElementChild.textContent = clock(Math.round(track.duration));
      progress.querySelector("input").value = track.duration;
      progress.style.setProperty("--played", "100%");
    }
    paint(state);
  }
  function playNext(state) {
    state.handover = true;
    open(state.finish.querySelector("[data-ag-open]"));
  }

  function paint(state) {
    if (!state?.el?.isConnected) return;
    const { el, item, idx, playing, paused } = state;
    if (playing) complete(state, false);
    const done = el.hasAttribute("data-done");
    const nextGuide = state.finish?.querySelector("[data-ag-open]").dataset.title;
    if (playing && !paused) state.staged = false;
    el.classList.toggle("on", playing);
    updateLinks();
    const playBtn = el.querySelector("[data-ag-play]");
    if (playBtn) {
      playBtn.innerHTML = playing && !paused ? PAUSE : PLAY;
      playBtn.title = done ? "Play " + nextGuide : playing && !paused ? "Pause audio guide" : paused ? "Resume audio guide" : "Play audio guide";
      playBtn.setAttribute("aria-label", playBtn.title);
    }
    state.scenes.playback(playing);
    state.field?.update();
    if (paused) remember(state);
    const next = el.querySelector("[data-ag-next]");
    updatePrevious(state);
    if (next) {
      const last = done || idx >= item.chapters.length - 1;
      next.disabled = last && !nextGuide;
      next.title = last && nextGuide ? "Next guide · " + nextGuide : "Next chapter";
      next.setAttribute("aria-label", next.title);
    }
    if (el.querySelector(".ag-tr").hasAttribute("data-reading")) el.querySelector(".ag-refollow").hidden = !playing;
    const now = el.querySelector(".ag-now");
    const index = el.querySelector(".ag-index");
    el.querySelector(".ag-chapter small").textContent = `${idx + 1} / ${item.chapters.length}`;
    el.querySelector(".ag-chapter strong").textContent = item.chapters[idx].t;
    index.setAttribute("aria-label", `Chapters · ${idx + 1} of ${item.chapters.length} · ${item.chapters[idx].t}`);
    const heading = el.querySelector(".ag-caption strong");
    heading.textContent = heading.title = playing ? item.chapters[idx].t : state.title;
    now.hidden = !playing;
    el.querySelector(".ag-tag").hidden = playing;
    if (playing) {
      now.innerHTML = `<span class="ag-where">${esc(state.title)} · </span>${idx + 1}/${item.chapters.length}${state.fallback ? " · Device voice" : ""}`;
    }
    const useTrack = state.track && (!playing || !state.fallback);
    if (state.progress) state.progress.hidden = !useTrack;
    el.querySelector(".ag-left").hidden = !useTrack;
    highlightWord(state);
    el.querySelector(".ag-estimate").hidden = !!useTrack;
    el.querySelectorAll(".ag-ch").forEach((b, i) => {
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

  function stop(finished = false) {
    const state = active;
    if (!state) return;
    remember(state, finished);
    active = null;
    state.token++;
    state.playing = state.paused = false;
    state.idx = 0;
    state.cue = null;
    state.speechOffset = 0;
    state.scenes.clearPreview();
    state.scenes.playback(false);
    position(state, 0);
    if (state.media) release(state);
    else synth()?.cancel();
    paint(state);
    if (finished) complete(state, true);
  }

  function unavailable(state) {
    stop();
    const now = state.el.querySelector(".ag-now");
    now.hidden = false;
    now.textContent = "Audio unavailable. You can read the guide below.";
    state.el.querySelector(".ag-tag").hidden = true;
    panel(state.el, "tr");
  }

  // The recordings leave about a second of silence before each chapter, less at
  // higher speeds. The player shows the new title and picture there, and holds
  // the pause to the same length at every speed.
  const LEAD = 0.95, BREATH = 1.6;
  function approachChapter(state, audio) {
    const next = state.track.starts[state.idx + 1];
    const wait = (next - LEAD - audio.currentTime) / speed;
    if (state.approach || !(wait < .5 && wait > -.3)) return;
    // Time updates arrive about four times a second, too coarse for the pause.
    state.approach = setTimeout(() => {
      state.approach = null;
      turnChapter(state, audio, next);
    }, Math.max(0, wait * 1000));
  }
  function turnChapter(state, audio, next) {
    const left = next - audio.currentTime;
    if (state.media !== audio || audio.paused || state.cue != null || left > 1 || left < .3) return;
    state.turn = next;
    sync(state);
    // Play the silence slower to lengthen it. In the background timers can
    // run late, which would slow the voice, so keep the recorded pause.
    if (document.hidden || left / BREATH >= speed) return;
    // Return to full speed just before the voice, and steer towards the same
    // length each time: browsers take a moment to apply a new speed.
    const MARGIN = .16, end = performance.now() + (BREATH - MARGIN / speed) * 1000;
    let steered = 0;
    const breathe = () => {
      const now = performance.now(), silence = next - audio.currentTime - MARGIN;
      if (document.hidden || audio.paused || state.turn !== next || silence <= 0) {
        clearInterval(breath);
        audio.playbackRate = speed;
      } else if (now - steered > 240) {
        steered = now;
        audio.playbackRate = Math.max(.25, Math.min(speed, silence * 1000 / Math.max(1, end - now)));
      }
    };
    const breath = setInterval(breathe, 20);
    breathe();
  }
  // During the pause the player shows the chapter that is about to begin.
  function heardTime(state) {
    const time = state.media.currentTime;
    if (state.turn && time < state.turn && time > state.turn - 1.1) return state.turn;
    state.turn = null;
    return time;
  }

  // Jumping while the voice is speaking fades it out instead of cutting a word.
  function fadeTo(state, audio) {
    if (state.fading) return;
    let level = 1;
    state.fading = setInterval(() => {
      level -= .125;
      if (level > 0 && state.media === audio) { audio.volume = level; return; }
      clearInterval(state.fading);
      state.fading = null;
      if (state.media !== audio) return;
      if (state.cue != null) audio.currentTime = state.cue;
      state.cue = null;
      audio.volume = 1;
    }, 18);
  }

  function sync(state, time = heardTime(state)) {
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
    const offset = paragraphOffset(state, state.idx, time);
    release(state);
    state.cue = null;
    state.fallback = true;
    if (!synth()) unavailable(state);
    else if (!state.paused) speakChapter(state, state.idx, offset);
    else {
      state.speechOffset = offset;
      state.spokenRate = null;
      paint(state);
    }
  }

  function playRecording(state) {
    const { track } = state;
    if (!state.media) {
      const audio = state.media = new Audio();
      audio.ontimeupdate = () => {
        if (state.media !== audio || state.cue != null) return;
        sync(state);
        if (!audio.paused) approachChapter(state, audio);
      };
      audio.onended = () => { if (state.media === audio) stop(true); };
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
    audio.playbackRate = speed;
    if (state.cue != null) {
      state.turn = null;
      if (!audio.paused && audio.readyState > 2) {
        sync(state, state.cue);
        paint(state);
        return fadeTo(state, audio);
      }
      audio.currentTime = state.cue;
      state.cue = null;
    }
    sync(state);
    paint(state);
    audio.play().catch(err => {
      if (state.media !== audio || state.paused || err.name === "AbortError") return;
      useDeviceVoice(state, audio);
    });
  }

  function speechPosition(state, idx, offset, boundary = false) {
    state.speechOffset = offset;
    state.boundaryOffset = boundary ? offset : undefined;
    state.scenes.speech(idx, offset);
    const time = speechTime(state, idx, offset);
    highlightPassage(state, time);
    highlightWord(state);
    if (state.time !== time) {
      state.time = time;
      pictureProgress(state);
      remember(state);
    }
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
    speechPosition(state, idx, offset);
    state.spokenRate = speed;
    const u = new SpeechSynthesisUtterance(ch.s.slice(offset));
    u.onboundary = event => {
      if (state.token !== tok || event.charIndex >= u.text.length) return;
      speechPosition(state, idx, offset + event.charIndex, event.name !== "sentence");
    };
    const lang = state.el.dataset.language;
    const v = pickVoice(lang);
    if (v) u.voice = v;
    u.lang = v?.lang || ({en:"en-GB", fr:"fr-FR", it:"it-IT"})[lang];
    u.rate = speed;
    u.onend = () => {
      if (active !== state || state.token !== tok) return;
      if (idx + 1 < state.item.chapters.length) speakChapter(state, idx + 1);
      else stop(true);
    };
    u.onerror = () => {
      if (active === state && state.token === tok) unavailable(state);
    };
    if (s.paused) s.resume();
    s.speak(u);
  }

  function bindPlayer(el, passage) {
    el.querySelector("[data-ag-close]").addEventListener("click", closePlayer);
    const fold = el.querySelector("[data-ag-fold]");
    const expandButton = el.querySelector("[data-ag-expand]");
    function back() {
      const trigger = el.querySelector(`[data-ag-panel="${el.dataset.panel}"]`);
      const reading = el.dataset.panel !== "tr" && state.backToText;
      state.scenes.resumeVisuals();
      panel(el, reading ? "tr" : null);
      trigger.focus({ preventScroll:true });
    }
    fold.onclick = () => {
      state.scenes.resumeVisuals();
      expand(el, false);
      expandButton.focus({ preventScroll:true });
    };
    expand(el, false);
    el.addEventListener("keydown", event => {
      if (event.key !== "Escape") return;
      if (el.querySelector(".ag-pop:popover-open")) return;
      if (el.hasAttribute("data-done") && !el.classList.contains("mini")) return complete(state, false);
      if (!el.querySelector(".ag-film").hidden) { state.scenes.browsePhotos(false); el.querySelector(".ag-browse").focus(); }
      else if (el.dataset.panel !== "scene") back();
      else if (el.querySelector(".ag-preview:not([hidden])")) el.querySelector("[data-ag-follow]").click();
      else if (!el.classList.contains("mini")) fold.click();
      else closePlayer();
    });
    const item = entry(el.dataset.agKind, el.dataset.agId);
    if (!item) return;
    const state = { el, item, title: el.dataset.agTitle || "", idx: 0, playing: false, paused: false, token: 0 };
    expandButton.onclick = () => {
      panel(el, "tr");
      fold.focus({ preventScroll:true });
    };
    state.finish = el.querySelector(".ag-finish");
    el.addEventListener("click", event => {
      const button = event.target.closest("[data-ag-open]");
      if (button) return open(button);
      if (event.target.closest(".ag-browse")) complete(state, false);
      if (event.target.closest("a.guide-ref") && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
        complete(state, false);
        expand(el, false);
      }
    });
    state.track = recording(el.dataset.agKind, el.dataset.agId);
    state.progress = el.querySelector(".ag-progress");
    const transcript = el.querySelector(".ag-tr");
    const refollow = el.querySelector(".ag-refollow");
    function followAudio() {
      complete(state, false);
      state.staged = false;
      state.field?.reset();
      transcript.removeAttribute("data-reading");
      refollow.hidden = true;
      state.scenes.clearPreview();
    }
    for (const event of ["wheel", "touchmove", "keydown"]) {
      transcript.addEventListener(event, e => {
        if (event === "keydown" && !/^(Arrow|Page|Home|End)/.test(e.key)) return;
        transcript.setAttribute("data-reading", "");
        refollow.hidden = !state.playing;
      }, { passive: true });
    }
    refollow.onclick = () => {
      state.scenes.resumeVisuals();
      panel(el, "tr");
      el.querySelector('[data-ag-panel="tr"]').focus({preventScroll:true});
    };
    state.stamps = [...el.querySelectorAll("[data-ag-time]")];
    transcript.addEventListener("scroll", () => {
      if (transcript.hidden || !transcript.hasAttribute("data-reading") || !state.track) return;
      const {top, height} = transcript.getBoundingClientRect();
      const cursor = top + Math.min(height * .32, 90);
      const stamp = state.stamps.findLast(btn => {
        const line = btn.closest(".ag-line");
        const start = line.previousElementSibling?.matches("h3") ? line.parentElement : line;
        return start.getBoundingClientRect().top <= cursor;
      });
      if (stamp) state.scenes.readAt(+stamp.dataset.agTime);
    }, {passive:true});
    function playFrom(time) {
      if (active && active !== state) stop();
      followAudio();
      state.cue = time;
      state.fallback = false;
      playRecording(state);
    }
    state.stamps.forEach(btn => btn.addEventListener("click", () => playFrom(+btn.dataset.agTime)));
    // Tap a sentence to hear it. The paragraph buttons do the same from the keyboard.
    function sentenceAt(event) {
      const p = event.target.closest(".ag-line p");
      if (!p || event.target.closest("a,button")) return null;
      const stamp = p.closest(".ag-line").querySelector(".ag-stamp");
      if (!stamp) return null;
      const words = state.words?.get(stamp);
      if (!words) return {time:+stamp.dataset.agTime, spans:[]};
      // A tap between two words or lines belongs to the closest word.
      const far = ({span}) => {
        const box = span.getBoundingClientRect();
        return Math.hypot(Math.max(box.left - event.clientX, 0, event.clientX - box.right), 4 * Math.max(box.top - event.clientY, 0, event.clientY - box.bottom));
      };
      const word = words.find(w => w.span === event.target) || words.reduce((a, b) => far(b) < far(a) ? b : a);
      const first = words.find(w => w.sentence === word.sentence);
      return {time: first === words[0] ? +stamp.dataset.agTime : first.time, spans:word.sentence};
    }
    transcript.addEventListener("click", event => {
      if (!getSelection().isCollapsed) return;
      const sentence = sentenceAt(event);
      if (sentence) playFrom(sentence.time);
    });
    let aimed = [];
    const aim = spans => {
      if (spans === aimed) return;
      aimed.forEach(span => span.classList.remove("ag-aim"));
      (aimed = spans).forEach(span => span.classList.add("ag-aim"));
    };
    transcript.addEventListener("pointermove", event => { if (event.pointerType === "mouse") aim(sentenceAt(event)?.spans || []); });
    transcript.addEventListener("pointerleave", () => aim([]));
    el.querySelectorAll("[data-ag-panel]").forEach(btn => btn.addEventListener("click", () => {
      const which = btn.dataset.agPanel;
      const done = el.hasAttribute("data-done");
      complete(state, false);
      if (which === el.dataset.panel) return done || back();
      const backToText = el.querySelector(".ag-preview:not([hidden]) [data-return-reading]");
      if (which === "tr" && backToText) return backToText.click();
      if (el.dataset.panel === "tr" || el.dataset.panel === "scene") state.backToText = el.dataset.panel === "tr";
      state.scenes.resumeVisuals();
      panel(el, which);
    }));
    const seek = (seconds, manual = true) => {
      if (manual) followAudio();
      state.scenes.resetReveal();
      const time = Math.max(0, Math.min(state.track.duration, seconds));
      if (state.media && !state.loading) {
        state.turn = state.cue = null;
        state.media.playbackRate = speed;
        state.media.currentTime = time;
        sync(state);
        remember(state);
      } else {
        state.cue = time;
        state.idx = state.track.starts.findLastIndex(t => t <= time);
        position(state, time);
        paint(state);
      }
    };
    const slider = state.progress?.querySelector("input");
    if (slider) bindTimePreview(state, slider);
    slider?.addEventListener("input", () => seek(slider.valueAsNumber));
    slider?.addEventListener("keydown", event => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      seek(slider.valueAsNumber + (event.key === "ArrowLeft" ? -5 : 5));
    });
    const start = (i, index = 0, offset = 0) => {
      followAudio();
      if (active && active !== state) stop();
      if (!state.playing) state.fallback = false;
      state.cue = null;
      if (state.track && !state.fallback) {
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
        panel(el, el.dataset.panel === "tr" || state.backToText ? "tr" : null);
        el.querySelector("[data-ag-play]")?.focus({ preventScroll: true });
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
    state.playPassage = (ch, index) => {
      const paragraphs = item.chapters[ch].s.split("\n\n");
      const offset = paragraphs.slice(0, index).reduce((n, p) => n + p.length + 2, 0);
      jump({ ch, index, offset });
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
      followAudio();
      if (state.track && !state.fallback) {
        state.cue = scene.time;
        playRecording(state);
      } else speakChapter(state, scene.ch, scene.offset);
    });

    prepareWords(state);

    // A paused guide may have no live Audio or SpeechSynthesisUtterance yet.
    // Keep a pending position so closing and stepping through
    // chapters never need to start playback just to update the interface.
    function prepare(idx, time, offset) {
      active = state;
      state.idx = idx;
      state.playing = state.paused = true;
      state.spokenRate = null;
      if (state.track && !state.fallback) {
        state.cue = time;
        position(state, time);
      } else {
        state.cue = null;
        speechPosition(state, idx, offset);
      }
      paint(state);
    }
    const saved = savedTime(el.dataset.agKind, el.dataset.agId, state.track);
    if (passage) {
      const time = state.track.cues[passage.ch][passage.index];
      prepare(passage.ch, time, paragraphOffset(state, passage.ch, time));
    } else if (saved) {
      const idx = Math.max(0, state.track.starts.findLastIndex(t => t <= saved + .025));
      prepare(idx, saved, paragraphOffset(state, idx, saved));
    }
    el.querySelector(".ag-languages")?.addEventListener("click", async event => {
      const button = event.target.closest("[data-ag-language]");
      if (!button) return;
      if (button.dataset.agLanguage !== "en" && typeof GUIDE_AUDIO_LANGUAGES === "undefined") {
        button.setAttribute("aria-busy", "true");
        const ready = await fetchLanguages();
        button.removeAttribute("aria-busy");
        if (!ready || !el.isConnected) return;
      }
      rates.hidePopover();
      language = button.dataset.agLanguage;
      try { localStorage.setItem(languageKey, language); } catch {}
      if (language === el.dataset.language) return refreshDurations();
      // The soundtracks run at different speeds. Resume at the same paragraph.
      const resume = state.playing && !state.paused;
      const ch = state.idx;
      const time = state.cue ?? state.media?.currentTime ?? state.time ?? 0;
      const index = Math.max(0, state.track.cues[ch].findLastIndex(t => t <= time + .025));
      const next = loadPlayer(el.dataset.agKind, el.dataset.agId, state.originalTitle, {ch, index});
      if (resume) next.querySelector("[data-ag-play]").click();
      if (el.dataset.panel === "chs") panel(next, "chs");
      player.backToText = state.backToText;
      next.querySelector("[data-ag-set]").focus({preventScroll:true});
      refreshDurations();
    });
    el.querySelector("[data-ag-play]")?.addEventListener("click", () => {
      state.field.endExtra();
      if (el.hasAttribute("data-done")) return playNext(state);
      if (state.playing && !state.paused) {
        state.paused = true;
        (state.media || synth()).pause();
        paint(state);
      } else if (state.playing && state.paused) {
        if (state.track && !state.fallback) return playRecording(state);
        if (state.spokenRate !== speed) return speakChapter(state, state.idx, state.speechOffset);
        state.paused = false;
        try { synth().resume(); } catch { speakChapter(state, state.idx); return; }
        paint(state);
      } else {
        if (state.cue && state.cue < state.track.duration) {
          if (active && active !== state) stop();
          playRecording(state);
        } else start(state.idx);
      }
    });

    function stepChapter(idx) {
      if (idx === item.chapters.length && state.finish) return playNext(state);
      if (!item.chapters[idx]) return;
      if (state.playing && !state.paused) return start(idx);
      followAudio();
      if (state.media && !state.loading) return seek(state.track.starts[idx]);
      if (state.spokenRate) {
        state.token++;
        synth()?.cancel();
      }
      prepare(idx, state.track?.starts[idx], 0);
    }
    const previous = () => el.hasAttribute("data-done") ? start(0) : stepChapter(previousChapter(state));
    el.querySelector("[data-ag-prev]")?.addEventListener("click", previous);
    el.querySelector("[data-ag-next]")?.addEventListener("click", () => stepChapter(el.hasAttribute("data-done") ? item.chapters.length : state.idx + 1));
    const speedButton = el.querySelector("[data-ag-set]");
    const rates = el.querySelector(".ag-settings");
    rates?.addEventListener("beforetoggle", event => {
      if (event.newState !== "open") return;
      const button = speedButton.getBoundingClientRect();
      const wide = rates.querySelector(".ag-languages") ? 226 : 80;
      const left = wide > 80 ? button.left - 4 : button.left + button.width / 2 - 40;
      rates.style.left = Math.max(8, Math.min(left, el.getBoundingClientRect().right - wide - 8)) + "px";
      rates.style.bottom = innerHeight - button.top + 8 + "px";
    });
    rates?.addEventListener("toggle", () => {
      const open = rates.matches(":popover-open");
      speedButton.classList.toggle("dialling", open);
      takeOver();
      if (!open) return settleSpeed();
      drum.scrollTop = rowOf(speed) * ROW;
      drawDrum();
      drum.focus({preventScroll:true});
    });
    // Scrolling the drum sets the speed. While it glides to a chosen speed, that
    // speed already applies and the drum only catches up.
    const drum = el.querySelector(".ag-drum"), rows = drum ? [...drum.children] : [];
    const still = matchMedia("(prefers-reduced-motion:reduce)");
    let glide = null, drag = null, settling;
    function drawDrum() {
      const at = drum.scrollTop / ROW, radius = ROW / TURN;
      rows.forEach((row, i) => {
        const turn = (i - at) * TURN, facing = Math.abs(turn) < 1.5 ? Math.cos(turn) : 0;
        row.style.opacity = facing ** 1.6;
        row.style.setProperty("--near", Math.max(0, 1 - Math.abs(i - at)).toFixed(3));
        // Wrap the flat list around a cylinder: move each row to its height on the curve, then tilt it.
        row.style.transform = still.matches || !facing ? "" : `translateY(${(radius * Math.sin(turn) - (i - at) * ROW).toFixed(2)}px) perspective(320px) rotateX(${(-turn * 180 / Math.PI).toFixed(2)}deg) scale(${(0.8 + facing * 0.2).toFixed(3)})`;
      });
    }
    function setSpeed(value) {
      if (value === speed) return;
      speed = value;
      const label = speed + "×";
      rollSpeed(speedButton, speed);
      speedButton.setAttribute("aria-label", settingsLabel(el.dataset.language, !!rates.querySelector(".ag-languages")));
      drum.setAttribute("aria-valuenow", speed);
      drum.setAttribute("aria-valuetext", label);
      if (state.media) state.media.playbackRate = speed;
    }
    // Device speech has to restart to change pace, so it waits for the final value.
    function settleSpeed() {
      clearTimeout(settling);
      try { localStorage.setItem("guide.audio.speed", speed); } catch {}
      if (state.spokenRate && state.playing && !state.paused && state.spokenRate !== speed) speakChapter(state, state.idx, state.speechOffset);
    }
    function takeOver() {
      cancelAnimationFrame(glide);
      glide = null;
      drum.classList.remove("gliding");
    }
    function settleSoon() {
      clearTimeout(settling);
      settling = setTimeout(settleSpeed, 250);
    }
    function glideTo(row) {
      setSpeed(SPEEDS[Math.max(0, Math.min(SPEEDS.length - 1, row))]);
      settleSoon();
      takeOver();
      const from = drum.scrollTop, way = rowOf(speed) * ROW - from, began = performance.now();
      if (still.matches || !way) { drum.scrollTop = from + way; return drawDrum(); }
      // Runs a touch past the row and settles back, like a wheel dropping into its notch.
      const length = 300 + Math.min(200, Math.abs(way)), spring = Math.min(1.1, 60 / Math.abs(way));
      drum.classList.add("gliding");
      const turn = now => {
        const left = Math.max(0, 1 - (now - began) / length);
        drum.scrollTop = from + way * (left ? 1 - left ** 3 * (1 + spring) + spring * left * left : 1);
        drawDrum();
        if (left) glide = requestAnimationFrame(turn); else takeOver();
      };
      glide = requestAnimationFrame(turn);
    }
    drum?.addEventListener("scroll", () => {
      if (!rates.matches(":popover-open")) return;
      if (glide !== null) return;
      const row = Math.max(0, Math.min(SPEEDS.length - 1, Math.round(drum.scrollTop / ROW)));
      if (SPEEDS[row] !== speed) { setSpeed(SPEEDS[row]); settleSoon(); }
      drawDrum();
    });
    drum?.addEventListener("touchstart", takeOver, {passive:true});
    drum?.addEventListener("wheel", takeOver, {passive:true});
    // Touch and wheels scroll natively. A mouse drags the drum and can flick it.
    drum?.addEventListener("pointerdown", event => {
      if (event.pointerType !== "mouse" || event.button) return;
      drag = {y:event.clientY, top:drum.scrollTop, last:event.clientY, time:event.timeStamp, pace:0, moved:false};
      drum.setPointerCapture(event.pointerId);
    });
    drum?.addEventListener("pointermove", event => {
      if (!drag || !drag.moved && Math.abs(event.clientY - drag.y) < 4) return;
      drag.moved = true;
      takeOver();
      drum.classList.add("dragging");
      drag.pace = drag.pace * 0.6 + (drag.last - event.clientY) / Math.max(1, event.timeStamp - drag.time) * 0.4;
      drag.last = event.clientY;
      drag.time = event.timeStamp;
      drum.scrollTop = drag.top + drag.y - event.clientY;
    });
    // The click after a drag belongs to the drag.
    let dragged = false;
    const drop = event => {
      if (!drag) return;
      const {moved, pace, time} = drag;
      drag = null;
      dragged = moved;
      if (!moved) return;
      const flick = event.timeStamp - time < 60 ? Math.max(-160, Math.min(160, pace * 140)) : 0;
      drum.classList.remove("dragging");
      glideTo(Math.round((drum.scrollTop + flick) / ROW));
    };
    drum?.addEventListener("pointerup", drop);
    drum?.addEventListener("pointercancel", drop);
    drum?.addEventListener("click", event => {
      if (dragged) return void (dragged = false);
      const box = drum.getBoundingClientRect(), y = (event.clientY - box.top - box.height / 2) * TURN / ROW;
      glideTo(Math.round(drum.scrollTop / ROW + (still.matches ? y : Math.asin(Math.max(-1, Math.min(1, y)))) / TURN));
    });
    drum?.addEventListener("keydown", event => {
      const step = {ArrowUp:-1, ArrowRight:-1, ArrowDown:1, ArrowLeft:1, PageUp:-3, PageDown:3, Home:SPEEDS.length, End:-SPEEDS.length}[event.key];
      if (!step) return;
      event.preventDefault();
      event.stopPropagation();
      glideTo(rowOf(speed) + step);
    });
    el.querySelectorAll("[data-ag-read]").forEach(btn => {
      btn.onclick = () => {
        panel(el, "tr");
        const section = transcript.querySelectorAll(".ag-sec")[+btn.dataset.agRead];
        transcript.setAttribute("data-reading", "");
        refollow.hidden = !state.playing;
        if (state.track) state.scenes.readAt(state.track.starts[+btn.dataset.agRead]);
        transcript.scrollTop += section.getBoundingClientRect().top - transcript.getBoundingClientRect().top - transcriptInset(transcript);
        section.querySelector("h3").focus({preventScroll:true});
      };
    });
    el.querySelectorAll("[data-ag-ch]").forEach(btn => {
      btn.addEventListener("click", () => {
        const i = +btn.dataset.agCh;
        jump({ ch: i, index: 0, offset: 0 });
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
    state.field = FieldGuide.bind(state, {
      step:stepChapter, previous, seek
    });
    state.field.update();
    state.stage = cue => {
      if (state.media) release(state);
      else if (state.spokenRate) { state.token++; synth()?.cancel(); }
      followAudio();
      state.staged = true;
      state.fallback = false;
      prepare(cue.ch, cue.time, cue.offset);
    };
    return state;
  }

  function mapCard(open) {
    if (!dock) return;
    if (open) {
      expand(dock.firstElementChild, false);
      updateLinks();
    }
    sceneController?.card(open);
  }
  return { link, passage, mount, mapCard, compare, updateLinks, files };
})();

// Only decode the open recording. The same catalogue supplies the MP3
// version, paragraph cues and word timings, so they update together.
function audioWordStarts(track) {
  if (!Array.isArray(track?.wordTimes)) return null;
  return track.wordTimes.map(chapter => chapter.map(row => {
    let ms = 0;
    return row.map(delta => ms += delta);
  }));
}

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
    // A named section can itself contain the destination or activity name.
    const named = item.chapters.findIndex(c => c.topic && words(c.topic).join(" ") === tokens.join(" "));
    if (named !== -1) return passages.filter(p => p.ch === named && p.index === 0);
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
  const words = audioWordStarts(track);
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
        cues.push({ ...scene, ch, paragraph:index, offset, time: from, street: streets.find(f => f.photo === scene.photo) });
      }
      for (const ref of chapter.mentions || []) {
        if (ref.index !== index) continue;
        const feature = AUDIO.features[ref.key] || AUDIO.scenes[ref.key];
        if (!feature.photo) continue;
        const word = text.slice(0, ref.start).match(/\S+/g)?.length || 0;
        const ms = words?.[ch]?.[index]?.[word];
        extras.push({ ...feature, ch, offset: offset + ref.start, time: ms == null ? from + ref.at * (to - from) : ms / 1000,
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
    if (!before || image(before) === image(cue) || cue.time - before.time < 6) continue;
    if ((after?.time ?? elapsed) - cue.time < 6) continue;
    // A landmark can return later on the walk. Retain the original chapter
    // jump while avoiding a second thumbnail just before the same picture.
    if (after && image(after) === image(cue) && after.time - cue.time < 12) continue;
    cues.splice(i, 0, cue);
  }
  // Map mentions still advance independently. A repeat is one continuous
  // shot, not another stop in the gallery.
  return cues.filter((cue, i) => !i || image(cue) !== image(cues[i - 1]));
}


// Scene and drawing anchors are paragraph-based. Map links also carry text
// offsets, which must be located afresh in the translated paragraph.
function translatedChapter(chapter, translated) {
  const paragraphs = translated.s.split("\n\n");
  const mentions = [];
  for (const [i, ref] of (chapter.mentions || []).entries()) {
    const text = paragraphs[ref.index];
    // One place can be mentioned several times with different wording.
    const labels = translated.mapLabels;
    const label = labels?.[Array.isArray(labels) ? i : ref.key] || ref.text;
    const start = text.indexOf(label);
    if (start < 0 || mentions.some(m => m.index === ref.index &&
        m.start < start + label.length && start < m.start + m.text.length)) continue;
    mentions.push({ ...ref, text: label, start, at: start / text.length });
  }
  mentions.sort((a, b) => a.index - b.index || a.start - b.start);
  return { ...chapter, t: translated.t, s: translated.s, mentions };
}
