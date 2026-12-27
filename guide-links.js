// Canonical page and recording for each destination, sight and activity.
// Keep the editorial copy and the timed script untouched.
const GuideLinks = (() => {
  const guides = new Map(), pages = new Map(), names = new Map();
  let pattern;
  const aliases = {
    zipaquira: ["Zipaquirá"], "santa-rosa": ["Santa Rosa"], cocora: ["Cocora Valley"],
    guatape: ["Guatapé"], jardin: ["Jardín"], chicamocha: ["Chicamocha"],
    cartagena: ["Cartagena"], rosario: ["Rosario Islands"], "santa-marta": ["Santa Marta"],
    "ciudad-perdida": ["Ciudad Perdida", "Teyuna"], tayrona: ["Tayrona"],
    barranquilla: ["Barranquilla"], leticia: ["Leticia"], "san-andres": ["San Andrés", "Providencia"],
    guatavita: ["Guatavita"], tatacoa: ["Tatacoa"], cocuy: ["El Cocuy"], nuqui: ["Nuquí"],
    otavalo: ["Otavalo"], cajas: ["Cajas"], mindo: ["Mindo"], tababela: ["Tababela"],
    "bogota/1": ["Gabriel García Márquez Cultural Centre", "García Márquez Cultural Centre"],
    "bogota/2": ["Biblioteca Virgilio Barco"], "bogota/3": ["General Archive", "Archivo General de la Nación"],
    "bogota/4": ["Postgraduate Building"], "bogota/5": ["Gold Museum"], "bogota/8": ["Botero Museum"],
    "bogota/9": ["Eje Ambiental", "Avenida Jiménez", "San Francisco River", "Río San Francisco"],
    "candelaria-walk": ["La Candelaria"], "salmona-tour": ["Rogelio Salmona"],
    "filandia/4": ["María Inmaculada"], "filandia/5": ["Bejuco al Canasto"], "filandia/6": ["Barbas Bremen"],
    "salento/5": ["Boquía"], "cocora/2": ["Acaime"], "manizales/0": ["Nevado del Ruiz"],
    "manizales/2": ["Torre de Herveo", "aerial freight line"], "medellin/0": ["Line K"], "medellin/1": ["Biblioteca España"],
    "medellin/2": ["Orquideorama"], "medellin/3": ["Comuna 13"], "medellin/4": ["Plaza Botero", "Palacio de la Cultura"],
    "medellin/6": ["Parque Explora"], "medellin/9": ["Parque Arví"], "guatape/1": ["Calle del Recuerdo"], "guatape/4": ["El Peñol"],
    "zipaquira/0": ["underground sanctuary"], "zipaquira/6": ["diocesan cathedral"],
    "chicamocha/5": ["Jordán"], "rosario/3": ["Bocachica"], "mompox/1": ["principal promenade"],
    "cajas/6": ["Paredones de Molleturo", "Paredones"], "chimborazo/4": ["La Moya"],
    "quilotoa/2": ["canyon of the Toachi"], "quilotoa/7": ["Tigua"],
    "barichara/0": ["Camino Real"], "barichara/4": ["Taller de Papel"], "barichara/6": ["Guane"],
    "cartagena/1": ["Las Bóvedas"], "cartagena/9": ["Getsemaní", "Plaza de la Trinidad"],
    "santa-marta/0": ["Museo del Oro Tairona"], "santa-marta/4": ["Taganga"],
    "tayrona/1": ["Cabo San Juan"], "barranquilla/0": ["Batalla de Flores"], "barranquilla/4": ["El Prado"],
    "guatavita/2": ["Chingaza"], "quito/0": ["La Compañía"], "quito/1": ["San Francisco"],
    "quito/3": ["Capilla del Hombre"], "quito/8": ["IQON"], "quito/9": ["TelefériQo"],
    "otavalo/0": ["Cuicocha"], "otavalo/1": ["Plaza de los Ponchos"],
    "cuenca/0": ["New Cathedral"], "cuenca/1": ["El Barranco"], "cuenca/2": ["Pumapungo"],
    "cuenca/3": ["Palacio Municipal"], "cuenca/5": ["Old Cathedral"], "cuenca/9": ["Turi"],
    "banos/1": ["Ruta de las Cascadas"], "banos/2": ["Virgin of Agua Santa"], "galapagos/0": ["Tortuga Bay"], "galapagos/1": ["Kicker Rock"]
  };
  // Only unambiguous landmarks can resolve outside their own city.
  const distinctive = new Set(["Torres del Parque", "Virgilio Barco Library", "Eje Ambiental",
    "Avenida Jiménez", "Museo Botero", "Comuna 13", "Orquideorama", "Piedra del Peñol",
    "Castillo de San Felipe", "San Basilio de Palenque", "Casa Terracota", "Lake Guatavita",
    "Bocachica", "CIESPAL", "Pumapungo", "Chingaza", "Cuicocha", "Cocora Valley"]);
  function init() {
    if (pattern) return;
    function add(kind, id, city, title, page = id, extra = []) {
      const guide = {kind, id, city, title, href: "#" + page};
      guides.set(id, guide);
      pages.set(page, guide);
      for (const name of [title, ...extra, ...(aliases[id] || [])]) {
        if (!name) continue;
        if (!names.has(name)) names.set(name, new Map());
        const options = names.get(name);
        // Prefer a sight over a tour with the same name.
        if (kind === "place" || (distinctive.has(name) && !options.has("*"))) options.set("*", guide);
        if (!options.has(city)) options.set(city, guide);
      }
    }
    for (const p of PLACES) {
      add("place", p.id, p.id, p.n);
      GUIDE[p.id]?.sights.forEach((s, i) => {
        const page = "sight-" + p.id + "-" + i;
        const id = p.id + "/" + i;
        const museum = MUSEUMS.find(m => m.id === s.m);
        add("sight", id, p.id, s.n, museum?.id || page, [museum?.n]);
        pages.set(page, guides.get(id));
      });
    }
    for (const [id, title, city] of DO) add("visit", id, city, title);
    for (const m of MUSEUMS) if (!pages.has(m.id)) add("visit", m.id, m.p, m.n);
    const alternatives = [...names.keys()].sort((a,b) => b.length - a.length)
      .map(s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    pattern = new RegExp("(?<![\\p{L}\\p{N}])(?:" + alternatives.join("|") + ")(?![\\p{L}\\p{N}])(?! \\d+ y )", "gu"); // "Cuenca 477 y Sucre" is a street address
  }

  function matches(text, source) {
    if (!source) return [];
    const result = [];
    for (const {0: name, index} of text.matchAll(pattern)) {
      // These homonyms refer to estates, institutions or natural features.
      if ((name === "San Agustín" || name === "San Andrés") &&
          PLACES.find(p => p.id === source.city)?.c === "Ecuador") continue;
      if (name === "Guane" && !/(?:to|from|at|in|of|towards) $/i.test(text.slice(0,index))) continue;
      if (name === "Santa Rosa" && source.city !== "santa-rosa") continue;
      if (name === "Jardín" && /^ (Botánico|de )/.test(text.slice(index + name.length))) continue;
      if (name === "Santa Marta" && text.slice(0,index).endsWith("Sierra Nevada de ")) continue;
      const options = names.get(name);
      const target = options.get(source.city) || options.get("*");
      if (target && target !== source) result.push({name, index, target});
    }
    return result;
  }

  // Link the first mention in a passage. Keep existing links, photos, map
  // controls and the original text nodes' whitespace intact.
  function annotate(root, source, selector, resolve, seen = new Set()) {
    if (!source) return;
    for (const block of selector ? root.querySelectorAll(selector) : [root]) {
      const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) {
        if (!walker.currentNode.parentElement.closest("a,button,figcaption")) nodes.push(walker.currentNode);
      }
      for (const node of nodes) {
        const text = node.data;
        let end = 0;
        const pieces = [];
        for (const {name, index, target} of matches(text, source)) {
          if (seen.has(target)) continue;
          const link = document.createElement("a");
          link.href = target.href;
          link.className = "guide-ref";
          link.textContent = name;
          link.title = target.title;
          if (resolve && !resolve(link, target)) continue;
          seen.add(target);
          pieces.push(text.slice(end, index), link);
          end = index + name.length;
        }
        if (end) node.replaceWith(...pieces, text.slice(end));
      }
    }
  }

  // The closing comparison has an explicit editorial pairing. Elsewhere,
  // favour named subjects in the narration, then illustrated local sights.
  const regional = {bucaramanga:"chicamocha", latacunga:"cotopaxi", tababela:"quito",
    minca:"santa-marta", palomino:"tayrona", "rincon-del-mar":"rosario", cali:"barranquilla", "la-guajira":"santa-marta"};
  function related(source, previous) {
    const item = AUDIO[source.kind + "s"][source.id];
    const scores = new Map();
    function offer(target, score) {
      if (!target || target === source || target.title === source.title || !AUDIO[target.kind + "s"][target.id]) return;
      scores.set(target, Math.max(scores.get(target) || 0, score));
    }
    for (const chapter of item?.chapters || []) {
      for (const {target} of matches(chapter.s, source))
        offer(target, target.kind === "place" ? 1 : 4);
      for (const {key} of chapter.scenes || []) {
        const target = guides.get(key) || guides.get(AUDIO.scenes[key]?.photo);
        if (chapter.topic === "Compare") offer(target, 10);
        else if (target?.kind === "sight" && target.city === source.city) offer(target, scores.has(target) ? 5 : 3);
      }
    }
    if (source.id === "bogota") {
      offer(guides.get("bogota/0"), 7);
      offer(guides.get("bogota/9"), 6);
    }
    offer(guides.get(source.city), 2);
    offer(guides.get(regional[source.city]), 2);
    // Avoid sending a listener straight back to the guide they just finished.
    if (scores.size > 1) scores.delete(guides.get(previous));
    return [...scores.keys()].sort((a,b) => scores.get(b) - scores.get(a)).slice(0, 2);
  }

  // A sight that also has its own destination guide under the same name.
  const fullGuides = {"santa-marta/6": ["minca", "Staying in Minca"]};

  function article(root, page) {
    const source = pages.get(page);
    if (!source) return;
    // Credits are a separate route to a guide even if the lead names the same person.
    annotate(root, source, ".visit-record dd");
    annotate(root, source, ".cover .lead,.guide-prose p,.vis .vst p,.vis .vkn p,.vis .vlk span,.vis .vsh");
    const essay = root.querySelector(".place-essay") || root.querySelector(".txt.vis");
    if (!essay) return;
    const [full, label] = fullGuides[source.id] || [];
    if (!full && source.kind !== "place" && root.querySelector(`a.guide-ref:not(details a,[href="#${source.city}"])`)) return;
    addRelated(essay, source, root, full && {...guides.get(full), title: label});
    if (source.kind === "place") {
      // Some captions describe a detail without naming the sight. Follow the
      // catalogue key only for local sights, leaving the image free to enlarge.
      for (const photo of essay.querySelectorAll(".study-photo [data-study-photo]")) {
        const target = guides.get(photo.dataset.ph);
        if (target?.kind !== "sight" || target.city !== source.city ||
            root.querySelector(`a.guide-ref[href="${target.href}"]`)) continue;
        const link = document.createElement("a");
        link.className = "guide-ref";
        link.href = target.href;
        link.textContent = target.title;
        photo.closest("figure").querySelector("figcaption").append(link);
      }
    }
  }

  function addRelated(essay, source, root, full) {
    const refs = document.createElement("nav");
    refs.className = "guide-related";
    refs.setAttribute("aria-label", "Related guides");
    for (const target of [full, ...related(source)].filter(Boolean)) {
      if (root.querySelector('a.guide-ref[href="' + target.href + '"]')) continue;
      const link = document.createElement("a");
      link.href = target.href;
      link.className = "guide-ref";
      link.textContent = target.title;
      refs.append(link);
    }
    if (refs.childElementCount) {
      const sources = essay.querySelector(".essay-sources,.ag-reading,.ag-copy");
      if (sources) sources.before(refs);
      else essay.append(refs);
    }
  }

  function details(root, page) {
    annotate(root, pages.get(page), ".wkb p,.prac-note p,.dishes p,#p-do .ok li");
    for (const card of root.querySelectorAll("[data-sg-stop]"))
      annotate(card, guides.get(card.dataset.sgStop), ".sg-extra p:not(.lks)", null, new Set([pages.get(page)]));
  }

  function transcript(root, source) {
    const pane = root.querySelector(".ag-tr");
    for (const section of pane.querySelectorAll(".ag-sec")) {
      const seen = new Set();
      const chapter = AUDIO[source.kind + "s"][source.id].chapters[+section.dataset.agSec];
      for (const line of section.querySelectorAll(".ag-line")) {
        annotate(line, source, "p", null, seen);
        // Map buttons retain their preview action. Put the reading link
        // beside the other references, outside the word-timed paragraph.
        const refs = new Set();
        for (const button of line.querySelectorAll("[data-ag-map]"))
          for (const {target} of matches(button.textContent, source)) refs.add(target);
        if (chapter.topic === "Compare") refs.add(guides.get(chapter.scenes?.[0]?.key));
        for (const target of refs) {
          if (!target || target === source || seen.has(target)) continue;
          seen.add(target);
          let row = line.querySelector(".ag-refs");
          if (!row) {
            row = document.createElement("div");
            row.className = "ag-refs";
            line.querySelector("p").after(row);
          }
          const link = document.createElement("a");
          link.className = "guide-ref";
          link.href = target.href;
          link.textContent = "Read " + target.title;
          row.append(link);
        }
      }
    }
    if (!pane.querySelector(".guide-ref")) addRelated(pane, source, pane);
  }

  return {init, article, details, transcript, annotate, related, get: id => guides.get(id) || pages.get(id)};
})();
