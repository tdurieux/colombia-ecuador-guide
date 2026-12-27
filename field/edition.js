// The site, search and print paginator share one canonical article per sight.
// The manuscript is loaded with the guide data, after the application shell.
const GuideEdition = (() => {
  const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
  const key = id => GuideManuscript.aliases[id] || id;
  const get = id => typeof GuideManuscript === "undefined" ? null : GuideManuscript.articles[key(id)];
  const applyDays = () => {
    for (const [city,i,j,time,original,edit] of GuideManuscript.dayEdits) {
      const step = GUIDE[city]?.days[i]?.steps[j];
      if (step?.at === time && step.t === original) Object.assign(step,edit);
    }
  };
  const sheet = id => GuideManuscript.atlas.sheets[key(id)];
  const search = id => {
    const r = get(id);
    const drawing = r?.after && (GuideManuscript.atlas.index[key(id)] || GuidePlates.entries[key(id)]?.title);
    return [r?.text || r?.html, drawing, r?.caption, ...Object.values(r?.steps || {}).flatMap(s=>[s.title,s.text,s.after]), ...Object.values(r?.flow || {}).map(f=>f.caption), r?.detail?.caption, ...Object.values(r?.photos || {}).map(p=>p.caption)].filter(Boolean).join(" ").replace(/<[^>]+>|\]\(#[\w-]+\)|[\[*#]/g, " ");
  };
  const sightHref = (city,i) => {
    const museum = typeof GUIDE !== "undefined" && GUIDE[city]?.sights[i]?.m;
    return museum && MUSEUMS.some(m => m.id === museum) ? "#" + museum : `#sight-${city}-${i}`;
  };
  const link = (slug, label, print) => {
    const id = GuideManuscript.routes[slug];
    if (print) return `<a class="guide-ref" data-bk-target="${id}" data-bkjump="888">${label}</a>`;
    if (GuideManuscript.extras[id] || id === "bogota-walks")
      return `<a href="#bogota" data-edition-to="${id}">${label}</a>`;
    const [city,i] = id.split("/");
    const href = i == null ? "#" + id : sightHref(city,+i);
    return `<a class="guide-ref" href="${href}">${label}</a>`;
  };
  const inline = (text, print = false) => esc(text)
    .replace(/\[([^\]]+)\]\(#([\w-]+)\)/g, (_,label,id) => link(id,label,print))
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<i>$1</i>");
  // Bogotá's walks and access panels are already typeset in the manuscript.
  const adapt = (html, print = false) => html.replace(/<a href="#([\w-]+)"(?: data-focus="([\w-]+)")?>(.*?)<\/a>/g,
    (_,id,focus,label) => {
      const anchor = link(id,label,print);
      return focus && !print ? anchor.replace('data-edition-to=',`data-edition-focus="${focus}" data-edition-to=`) : anchor;
    });
  function dimensions(src) {
    const [width,height] = GuideManuscript.sizes[src];
    return `width="${width}" height="${height}"`;
  }
  const image = ({image:[src,credit,url,licence],caption}, name) =>
    `<figure class="edition-image" style="--photo-ratio:${GuideManuscript.sizes[src].join("/")}"><div class="edition-photo" data-alt="${esc(caption || name)}" data-credit="${esc(credit)}" data-source="${esc(url)}"><img src="${esc(src)}" ${dimensions(src)} alt="${esc(caption || name)}" loading="lazy" decoding="async"></div>
    <figcaption>${caption ? `<span>${esc(caption)}</span>` : ""}<small><a href="${esc(url)}" target="_blank" rel="noopener">${esc(credit)}</a>${licence ? ` · <a href="${esc(licence)}" target="_blank" rel="noopener">Licence</a>` : ""}</small></figcaption></figure>`;
  const resource = (cls, icon, label, count, content) => `<details class="${cls}">
    <summary>${ico(icon)}${count} ${label}${count === 1 ? "" : "s"}<svg class="ic chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary>
    <div class="edition-items">${content}</div>
  </details>`;
  const sources = refs => refs?.length ? resource("edition-sources", "source", "source", refs.length,
    `<ul>${refs.map(([name,url]) => `<li><a href="${esc(url)}" target="_blank" rel="noopener">${esc(name)}${ico("outbound")}</a></li>`).join("")}</ul>`) : "";
  const warning = r => r.warning ? `<p class="warn">${esc(r.warning)} <a href="${esc(r.notice[1])}">${esc(r.notice[0])}</a></p>` : "";
  function accessPanel(r, print = false, visitLinks) {
    if (!r.panel) return "";
    const doc = document.createElement("template");
    doc.innerHTML = adapt(r.panel,print);
    // The title block already gives the time, price and opening hours.
    for (const p of doc.content.querySelectorAll("aside>p:nth-of-type(-n+2)")) p.remove();
    const aside = doc.content.querySelector("aside");
    const mapRow = aside.querySelector('p > a[href*="google.com/maps/"]')?.parentElement;
    const estimate = aside.querySelector("em");
    mapRow?.remove();
    estimate?.remove();
    if (print) return aside.querySelector("p") ? aside.outerHTML : "";

    // The summary links directly to Google Maps. Use the editor's exact
    // destination there and keep any distinct visitor resources here.
    if (visitLinks && mapRow) {
      const pin = mapRow.querySelector('a[href*="google.com/maps/"]');
      visitLinks.map = pin.href;
      pin.remove();
      for (const a of mapRow.querySelectorAll("a")) {
        if (a.href === visitLinks.site) a.remove();
      }
    }
    // Keep site-specific restrictions in the open, separate from the action links.
    const notes = [...aside.querySelectorAll("p")].map(p => p.outerHTML).join("");
    const links = [...(mapRow?.querySelectorAll("a") || [])].map(a => {
      const map = a.href.includes("google.com/maps/");
      a.innerHTML = map ? ico("pin") + "View on map" : ico("outbound") + esc(a.textContent.replace(/\s*↗$/, ""));
      return a.outerHTML;
    }).join("");
    return (notes ? `<div class="edition-access">${notes}</div>` : "") +
      (links ? `<div class="edition-links">${links}</div>` : "") +
      (estimate ? `<small class="edition-estimate">${esc(estimate.textContent)}</small>` : "");
  }
  // Print and screen use the same local photograph for a traced overlay.
  // Mount the original vector at the last frame, with its description intact.
  function study(key,print = false,flow) {
    if (typeof GuideArt === "undefined") return "";
    const plate = GuideArt.plates[key];
    if (!plate) return "";
    const subjects = plate.views || (plate.photo ? [{photo:plate.photo}] : []);
    const pictures = subjects.map(({photo,label}) => {
      const [src,credit,url] = GUIDE_PHOTOS[photo][0];
      const img = `<img src="${esc(src)}" ${print ? "" : dimensions(src)} alt="${esc(label || plate.title)}"${print ? "" : ' loading="lazy"'}>`;
      return {src,img,source:`<a href="${esc(url)}" target="_blank" rel="noopener">${esc([label,credit].filter(Boolean).join(" · "))}</a>`};
    });
    let art = "";
    if (!plate.views) {
      const frame = document.createElement("div");
      GuideArt.mount(frame,plate).draw(1);
      if (plate.photo && !print) {
        // A photograph and its paths must always scale in the *same* coordinate
        // system, even while CSS, fonts or the large image are still loading.
        const svg = frame.firstElementChild;
        const photo = document.createElementNS(svg.namespaceURI,"image");
        const lines = document.createElementNS(svg.namespaceURI,"g");
        photo.setAttribute("href",pictures[0].src);
        photo.setAttribute("width",plate.size[0]);
        photo.setAttribute("height",plate.size[1]);
        lines.setAttribute("class","trace-lines");
        lines.append(...svg.children);
        svg.setAttribute("class","ag-art study-trace");
        svg.append(photo,lines);
      }
      art = frame.innerHTML;
    }
    const cls = plate.views ? "pair" : plate.photo ? "trace" : "ink";
    const photos = !print && plate.photo ? "" : pictures.map(p=>p.img).join("");
    const [target,label] = flow?.link || [];
    const further = target ? ` <a class="edition-figref" href="${sightHref(...target.split("/"))}/figure">${esc(label)} · Fig. ${get(target).number}</a>` : "";
    const description = flow ? esc(flow.caption) + further : `<b>${esc(plate.title)}</b> · ${esc(plate.description)}`;
    return `<figure class="edition-study ${cls}" data-subject="${esc(key)}" aria-label="${esc(plate.title)}" style="--trace-ratio:${(plate.size || [640,360]).join("/")}">
      <div>${photos}${art}</div><figcaption>${description}
        ${pictures.length ? `<small>${pictures.map(p=>p.source).join(" · ")}</small>` : ""}</figcaption></figure>`;
  }
  function fieldDrawing(id,print = false) {
    const marker = print ? `data-guide="fig-${id}"` : 'id="reading-sheet" tabindex="-1"';
    return GuidePlates.render(id).replace("<figure ",`<figure ${marker} `)
      .replace("<figcaption>",`<figcaption><b>Fig. ${get(id).number} · </b>`);
  }
  // The drawing filter links to the passage itself. The thumbnail uses the
  // same SVG, isolated as an image so repeating pattern IDs cannot collide.
  const previews = new Map();
  function preview(city,i) {
    const id = city+"/"+i, r = get(id);
    if (!previews.has(id)) {
      const step = r.steps[r.after], svg = step.figures.filter(f=>f.svg).at(-1).svg;
      const label = step.title;
      previews.set(id,`<a class="drawing-entry" href="${sightHref(city,i)}/figure">
        <img loading="lazy" src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}" alt="">
        <span><small>Fig. ${r.number}</small><b>${esc(r.name)}</b>${esc(label.replace(/\s+\/\s+/g," · "))}</span></a>`);
    }
    return previews.get(id);
  }
  function drawingLinks(city) {
    const ids = Object.keys(GuideManuscript.articles).filter(id => id.startsWith(city + "/") && get(id).after);
    if (!ids.length) return "";
    const rows = ids.map(id => `<li><a href="${sightHref(city,id.split("/")[1])}/figure"><b>Fig. ${get(id).number}</b> · ${esc(get(id).name)}</a></li>`);
    return resource("edition-drawings", "edit", "drawing", ids.length, `<ul>${rows.join("")}</ul>`);
  }
  // Web and print use the same paragraph boundary, labels, pictures and sources.
  const partNumber = (phrase,n) => phrase.replace(/[^\s<>]+$/,word=>`<span class="step-term">${word} <b class="part">${n}</b></span>`);
  function readingStep(r,n,text,{print=false,draw=false,anchor=""}={}) {
    const s = r.steps[n], cut = n === r.after && r.cut || text.length;
    const words = t => inline(t,print).replace(/([^\s<>]+) <b>(\d+|[A-E])<\/b>/g,(_,word,k)=>partNumber(word,k));
    let body = inline(text.slice(0,cut),print);
    for (const [phrase,k] of Object.entries(s.marks || {})) body = body.replace(esc(phrase),m=>partNumber(m,k));
    const ref = ([label,url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a>`;
    const notes = [s.note && esc(s.note),...(s.sources||[]).map(ref),s.mapCredit].filter(Boolean).join(" · ");
    const views = s.figures.filter(f=>!draw || !f.image);
    const figures = views.map(f => {
      const file = f.image && esc(f.image[0]);
      const attrs = print ? `class="bk-ph" data-u="${file}"` : 'loading="lazy" decoding="async"';
      const [w,h] = file ? GuideManuscript.sizes[f.image[0]] : [];
      const width = file && w<h ? ` style="--photo-width:${Math.round(w/h*88)}%"` : "";
      const picture = f.svg || `<div class="step-photo"${width}><img src="${file}" ${dimensions(f.image[0])} alt="${esc(f.alt)}" ${attrs}><svg viewBox="${f.box}" aria-hidden="true">${f.draw}</svg></div>`;
      const credit = f.image && !print ? `<small>${ref(f.image.slice(1))}${f.image[3] ? " · "+ref(["Licence",f.image[3]]) : ""}</small>` : "";
      const label = f.label || s.title;
      const description = f.svg?.match(/aria-label="([^"]*)"/)?.[1] || esc(f.alt || "");
      const frame = print ? picture : `<div class="edition-stage" role="button" aria-haspopup="dialog" tabindex="0" aria-label="Enlarge ${esc(label)}" aria-description="${description}">${picture}</div>`;
      return `<figure class="step-view" aria-label="${esc(label)}">${frame}${f.label ? `<figcaption>${esc(f.label)}${credit}</figcaption>` : ""}</figure>`;
    }).join("");
    const classes = [print?"bk-step bk-sketch bk-drawing":"edition-step",views.length>1&&"pair",s.matched&&"matched"].filter(Boolean).join(" ");
    const passage = s.text ? words(draw && s.drawingText || s.text) : body;
    const figure = `<section class="${classes}" ${anchor}>
      <h3>${esc(s.title)}</h3><div class="step-pictures">${figures}${notes ? `<small>${notes}</small>` : ""}</div>
      <div class="step-words"><p>${passage}</p>${s.after ? `<p>${words(s.after)}</p>` : ""}</div></section>`;
    return {before:s.text ? body : "",figure,after:inline(text.slice(cut).trim(),print)};
  }
  function article(id, kind, name, visitLinks) {
    const r = get(id);
    if (!r) return "";
    const canonical = key(id);
    const jump = r.after ? `href="${sightHref(...canonical.split("/"))}/figure" data-to="reading-sheet"` : "";
    const copy = r.html ? adapt(r.html) : r.text.split(/\n\n+/).map((text,i) => {
      if (text.startsWith("## ")) return `<h2>${inline(text.slice(3))}</h2>`;
      const n = i+1, flow = r.flow?.[n], illustrated = n === r.after;
      const cut = flow?.cut ?? (illustrated ? r.cut : null) ?? text.length;
      if (r.steps?.[n]) {
        const {before,figure,after} = readingStep(r,n,text,{anchor:illustrated?'id="reading-sheet" tabindex="-1"':""});
        return (before ? `<p>${before}</p>` : "") + figure + (after ? `<p>${after}</p>` : "");
      }
      const ref = illustrated ? ` <a ${jump} class="edition-figref">Fig. ${r.number}</a>` : "";
      const line = `<p>${inline(text.slice(0,cut))}${ref}</p>`;
      const tail = cut < text.length ? `<p>${inline(text.slice(cut).trimStart())}</p>` : "";
      if (flow) {
        const key = r.studies[n];
        return `<div class="edition-passage${flow.inset ? " inset" : ""}">${line}${study(key,false,flow)}</div>${tail}`;
      }
      if (illustrated) return line + (sheet(id)
        ? `<guide-sheet id="reading-sheet" tabindex="-1" data-key="${canonical}"></guide-sheet>`
        : fieldDrawing(canonical)) + tail;
      const picture = r.photos?.[n] || [r.detail,r.landmark].find(p=>p?.after===n);
      if (!picture || picture.image[2] === r.webCover?.source) return line;
      return `<div class="edition-illustrated">${image(picture,name)}${line}</div>`;
    }).join("");
    const chapters = typeof AUDIO !== "undefined" && AUDIO[kind+"s"]?.[id]?.chapters;
    const listen = chapters?.map((_,i) => AudioGuide.passage(kind,id,name,i)).filter(Boolean);
    const tools = accessPanel(r, false, visitLinks) + (kind === "place" ? drawingLinks(id) : "") +
      (listen?.length ? resource("edition-listen", "headphones", "chapter", listen.length, listen.join("")) : "") + sources(r.sources);
    const alerts = r.alerts?.length ? `<aside class="edition-check"><b>Check before going</b>${r.alerts.map(t=>`<p>${esc(t)}</p>`).join("")}</aside>` : "";
    const opening = r.opening && r.opening.image[0] !== Photos.list(id)[0]?.[0] ? image(r.opening,name) : "";
    return `<article class="edition-copy" aria-label="${esc(name)}">
      ${warning(r.parent ? get(r.parent) : r)}
      ${opening}${copy}${alerts}
      ${tools ? `<div class="edition-tools">${tools}</div>` : ""}</article>`;
  }
  function extra(id,title) {
    if (typeof GuideManuscript === "undefined") return "";
    const r = GuideManuscript.extras[id];
    return `<details id="edition-${id}" class="edition-extra"><summary>${esc(title || r.name)}${r.time ? " · " + esc(r.time) : ""}</summary><div class="edition-copy">${adapt(r.html)}</div></details>`;
  }
  // Move the live figure into the top layer. The selected view, highlighted
  // feature, opacity and loaded archive sheets all survive an enlargement.
  function enlarge(figure, trigger) {
    if (figure.closest("dialog")) return;
    const dialog = document.createElement("dialog"), spacer = document.createElement("div");
    const title = figure.shadowRoot?.querySelector("h1").textContent || figure.getAttribute("aria-label") || figure.querySelector("figcaption strong")?.textContent || "Drawing";
    dialog.className = "edition-viewer";
    dialog.setAttribute("aria-label",title);
    dialog.innerHTML = `<div class="edition-bar"><b>${esc(title)}</b>
      <button aria-label="Zoom out" disabled>−</button><button aria-label="Fit to width">Fit</button>
      <button aria-label="Zoom in">+</button><button autofocus>Close</button></div>`;
    const [minus,fit,plus,close] = dialog.querySelectorAll("button");
    const scale = [100,150,200,300,400];
    let level = 0;
    const zoom = next => {
      const views = [...(figure.shadowRoot || figure).querySelectorAll(".view,.edition-stage")].filter(v=>v.clientWidth);
      const positions = views.map(v=>[(v.scrollLeft+v.clientWidth/2)/v.scrollWidth,(v.scrollTop+v.clientHeight/2)/(v.scrollHeight || 1)]);
      level = next;
      figure.style.setProperty("--drawing-width",scale[level]+"%");
      figure.toggleAttribute("data-zoomed",level>0);
      fit.textContent = level ? scale[level]+"%" : "Fit";
      minus.disabled = !level;
      plus.disabled = level === scale.length-1;
      views.forEach((v,i)=>v.scrollTo(positions[i][0]*v.scrollWidth-v.clientWidth/2,positions[i][1]*v.scrollHeight-v.clientHeight/2));
    };
    minus.onclick = () => zoom(level-1);
    plus.onclick = () => zoom(level+1);
    fit.onclick = () => zoom(0);
    spacer.style.height = figure.offsetHeight+"px";
    spacer.style.marginBlock = getComputedStyle(figure).marginBlock;
    figure.replaceWith(spacer);
    figure.setAttribute("data-expanded","");
    dialog.append(figure);
    document.body.append(dialog);
    function restore() {
      dialog.onclose = null;
      figure.removeAttribute("data-expanded");
      figure.removeAttribute("data-zoomed");
      figure.style.removeProperty("--drawing-width");
      spacer.replaceWith(figure);
      dialog.remove();
      if (trigger.isConnected) trigger.focus({preventScroll:true});
    }
    // Return the live node immediately on dismissal. The browser may defer
    // the close event until a later paint, after the next navigation.
    function dismiss() {
      dialog.close();
      restore();
    }
    close.onclick = dismiss;
    dialog.oncancel = e => { e.preventDefault(); dismiss(); };
    dialog.onclose = restore;
    dialog.showModal();
    if (!figure.shadowRoot && dialog.clientWidth < 600) zoom(1);
  }
  function mountFigures(main) {
    // The lists share a row. Switching lists should never put the new one
    // below an open bibliography. Printing still opens all details together.
    for (const summary of main.querySelectorAll(".edition-tools > details > summary")) {
      summary.onclick = () => {
        const list = summary.parentElement;
        if (!list.open) list.parentElement.querySelectorAll("details[open]").forEach(d => d.open = false);
      };
    }
    // Enlarging a view changes only its size. Keep the labels on the same
    // SVG or uncropped photograph and return focus to the passage afterwards.
    for (const stage of main.querySelectorAll(".edition-step .edition-stage")) {
      stage.onclick = () => enlarge(stage.closest("figure"),stage);
      stage.onkeydown = e => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        stage.click();
      };
    }
    for (const figure of main.querySelectorAll(".edition-copy :is(.edition-study,.guide-plate)")) {
      if (figure.querySelector(".edition-stage")) continue;
      const stage = document.createElement("div"), button = document.createElement("button");
      stage.className = "edition-stage";
      stage.append(figure.firstElementChild);
      button.type = "button";
      button.className = "edition-expand";
      button.setAttribute("aria-label","Enlarge drawing");
      button.innerHTML = ico("full");
      button.setAttribute("aria-haspopup","dialog");
      figure.prepend(stage,button);
      button.onclick = stage.onclick = () => enlarge(figure,button);
      if (figure.querySelector(".study-trace")) {
        const toggle = document.createElement("button");
        toggle.type = "button";
        toggle.className = "trace-toggle";
        toggle.textContent = "Hide lines";
        toggle.onclick = () => {
          const off = figure.classList.toggle("plain-photo");
          toggle.textContent = off ? "Show lines" : "Hide lines";
        };
        figure.querySelector("figcaption").prepend(toggle);
      }
    }
  }

  // Local SVG fragment IDs stay independent of the site's navigation map.
  customElements.define("guide-sheet", class extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      const root = this.attachShadow({mode:"open"}), id = this.dataset.key, r = get(id);
      this.setAttribute("role","figure");
      this.setAttribute("aria-label",`Fig. ${r.number} · ${r.name}`);
      root.innerHTML = `<style>${GuideManuscript.atlas.css}
        :host{display:block;color:var(--ink);font:15px/1.45 Archivo,sans-serif}
        article{padding:0;margin:0;max-width:none;background:none}
        header,h1,.row[hidden],.detail[hidden],.layers[hidden]{display:none}
        .by,footer,aside p,.status,.sat-credit,.fade{color:var(--soft)}
        .by{flex:1 1 250px;line-height:1.35}.by b,a,strong{color:var(--sea)}
        .tools,.views,.layers{display:flex;align-items:center;gap:12px}
        .tools{padding:5px 0;flex-wrap:wrap;gap:4px 14px}.views,.layers{flex-wrap:wrap;gap:2px 14px}
        .layers{gap:6px 12px}.layers input,.scanbar input{accent-color:var(--sea)}
        button{font:600 14px/1.25 Archivo,sans-serif;background:none;color:var(--sea);border-color:var(--line);min-height:36px}
        button:hover{background:var(--tint)}button:focus-visible,summary:focus-visible{outline:2px solid var(--sea);outline-offset:2px}
        .views button{border:0;border-bottom:2px solid transparent;border-radius:0!important;padding:4px 1px}
        .views button[aria-pressed=true]{color:var(--ink);border-color:var(--sea);background:none}
        h2{font-size:15px;line-height:1.35;color:var(--ink);text-wrap:balance}
        .view{background:#fffef9;color-scheme:light;border:0;border-radius:3px}
        .view>svg,.originals img,#archive img{width:var(--drawing-width,100%)}
        :host(:not([data-expanded])) .view{cursor:zoom-in}
        :host([data-expanded]) .view{max-height:calc(100dvh - 82px);overscroll-behavior-x:contain}
        :host([data-expanded]) .expand{display:none}
        details{margin-top:10px;font-size:14px}summary{cursor:pointer;color:var(--sea);font-weight:600;padding-block:6px}
        footer,aside{border-color:var(--line);margin:6px 0 12px;padding-top:10px}
        aside button{margin-top:6px}aside h2{font-size:14px}
        /* The article uses the drawing alone. Its surroundings fold out in
           the viewer, with the same marks, cut lines and source links. */
        :host(:not([data-expanded])) article > :not(.composition,.inline-note,.inline-links),
        :host(:not([data-expanded])) .composition > :not(.drawing),
        :host(:not([data-expanded])) .drawing .row,
        :host([data-expanded]) .inline-note{display:none}
        :host([data-expanded]) .inline-links{display:block}
        :host([data-expanded]){container-type:inline-size}
        .switches{margin:0;gap:4px 16px}
        .switches label{display:flex;align-items:center;min-height:32px}
        .composition{--upper:clamp(210px,54dvh - 92px,33cqw);--lower:clamp(195px,46dvh - 78px,40cqw)}
        :host([data-expanded]) .composition{
          display:grid;grid-template-columns:55fr 45fr;gap:1px;
          color:#152f37;background:#bdc9c4;border:1px solid #bdc9c4
        }
        .panel,.comment{min-width:0;background:#fffef9}
        .panel{--frame:var(--upper);display:flex;flex-direction:column}
        .drawing{--frame:var(--lower)}
        .row{padding:6px 12px;min-height:37px;gap:8px;margin:0;background:#f6f5ee;border-bottom:1px solid #dde0d8}
        .row h2{flex:1;color:#152f37;font-size:14px}
        .row b{font:600 13px/1.3 monospace;color:#a23a20}
        .row label{display:flex;align-items:center;font-size:13px;accent-color:#943b23;cursor:pointer}
        .panel .view{border-radius:0;margin-block:auto;overscroll-behavior-x:contain}
        :host([data-expanded]) .panel .view{max-height:var(--frame)}
        :host([data-expanded]:not([data-zoomed])) .panel .view>svg{max-height:var(--frame)}
        .site,.photo-context{background:#f3f1e8}
        .photo-context .view{background:none}
        .photo-stage img{max-height:var(--frame);width:auto;margin:auto}
        :host([data-zoomed]) .photo-stage{width:var(--drawing-width)}
        :host([data-zoomed]) .photo-stage img{width:100%;max-height:none}
        .photo-labels text{font-size:clamp(12px,1.35cqw,17px)}
        .photo-error{padding:12px}
        /* A plan that already explains the building has a single window.
           Its street overlay replaces it only when requested. */
        :host(:not([data-expanded])) .single .map{display:none}
        :host(:not([data-expanded])) .single .detail[hidden]{display:block}
        :host([data-expanded]) .single .drawing{grid-row:span 2;--frame:max(265px,100dvh - 180px)}
        @container (min-width:671px){
          :host([data-expanded]) .single .composition{grid-template-columns:61fr 39fr}
        }
        @container (max-width:670px){
          :host([data-expanded]) .single .drawing{--frame:min(82cqw,42dvh)}
        }
        /* Independently fitting a shallow section and a taller plan changes
           their relative scale. Fit both to the more restrictive window. */
        :host([data-expanded]:not([data-zoomed])) .matched .panel .view>svg{
          width:min(100%,var(--upper) * var(--plan-ratio),var(--lower) * var(--detail-ratio));
          max-height:none;margin-inline:auto
        }
        .matched .site{background:#fffef9}
        .comment{padding:clamp(12px,1.6cqw,24px);align-content:center}
        .comment p{margin:0;color:#20383b;text-wrap:pretty}
        .comment .read{font:400 clamp(16px,1.5cqw,21px)/1.4 var(--serif)}
        .comment .observation{font-size:14px;color:#516768;margin-bottom:.75em}
        .comment .locate{margin:14px 0 0}
        .locate strong{color:#943b23}
        .locate button{font-size:13px;min-height:32px;background:#fffef9;border:1px solid #aac0b9;color:#163638}
        .locate button:hover{border-color:#943b23}
        .row label:focus-within,.locate button:focus-visible{outline:2px solid #943b23}
        .locate button[aria-pressed=true]{background:#943b23;color:white}
        .locate p:not(:empty){border-color:#943b23;margin-bottom:0}
        .credits{display:flex;gap:4px 18px;flex-wrap:wrap;justify-content:space-between;font-size:12px;margin:8px 0;color:var(--soft)}
        .credits small{font-size:inherit}
        .single:has(.map[hidden]) .map-credit{display:none}
        @container (max-width:780px){
          .tools{display:block}.by{margin:4px 0}
          .composition{--upper:34cqw;--lower:42cqw}
          .comment .observation{font-size:13px}
          .comment .read{font-size:15px}
        }
        @container (max-width:670px){
          :host([data-expanded]) .composition{grid-template-columns:100%;--upper:min(61cqw,26dvh);--lower:min(85cqw,32dvh)}
          .switches,.layers{gap:4px 10px}.fade input{width:62px}
          .row{min-height:32px;padding:5px 8px}
          .row h2{font-size:13px}
          .photo-labels text{font-size:12px;stroke-width:5px}
        }
        .inline-note{margin-top:8px;font-size:15px;line-height:1.4;text-wrap:pretty}
        .inline-note b{color:var(--sea);white-space:nowrap;margin-right:.45em}
        .inline-links{display:flex;align-items:baseline;gap:8px 18px;flex-wrap:wrap}
        .inline-links .expand,.inline-links summary{font-size:14px;padding:5px 0;min-height:32px;border:0;background:none}
        .inline-links .expand:hover,.inline-links summary:hover{text-decoration:underline}
        .inline-links details{margin:0}
        .inline-links details[open]{flex-basis:100%}
        @media print{.inline-links,.tools .expand,.switches{display:none} article{width:auto;height:auto}.map[hidden]{display:none!important}}
      </style><div>${sheet(id)}</div>`;
      const q = sel => root.querySelector(sel);
      const wrap = q("div"), article = q("article"), by = q(".by");
      const tools = document.createElement("div");
      tools.className = "tools";
      by.before(tools);
      tools.prepend(by);
      by.insertAdjacentHTML("afterbegin",`<b>Fig. ${r.number}</b> · `);
      if (article.classList.contains("matched")) {
        for (const [view,name] of [[".map","plan"],[".detail","detail"]]) {
          const box = q(view+" svg").viewBox.baseVal;
          article.style.setProperty("--"+name+"-ratio",box.width/box.height);
        }
      }
      const [siteTitle,drawingTitle] = article.querySelectorAll(".row");
      const photo = q(".photo-context"), img = q("[data-photo]"), switches = q(".switches");
      // A repeated plan and its map share a window. An independent cut
      // stays beside the site. Keep the photograph visible in both layouts.
      q("[data-view=photo]").remove();
      const single = article.classList.contains("single");
      if (!q(".aerial") && !single) q(".views").remove();
      tools.append(switches);
      const board = document.createElement("div");
      board.className = "composition";
      tools.after(board);
      const panel = (name,title,content) => {
        const box = document.createElement("div");
        box.className = "panel "+name;
        title.insertAdjacentHTML("afterbegin",`<b>0${board.children.length+1}</b>`);
        box.append(title,content);
        board.append(box);
        return box;
      };
      let drawing;
      if (single) {
        drawing = panel("drawing",drawingTitle,q(".detail"));
        siteTitle.insertAdjacentHTML("afterbegin","<b>01</b>");
        drawing.append(siteTitle,q(".map"));
      } else panel("site",siteTitle,q(".map"));
      const photoTitle = document.createElement("div");
      photoTitle.className = "row";
      photoTitle.innerHTML = "<h2>Photograph</h2>";
      const labels = q(".photo-toggle");
      if (labels) {
        labels.hidden = false;
        photoTitle.append(labels);
      }
      const picture = panel("photo-context",photoTitle,photo.querySelector(".view"));
      if (!single) drawing = panel("drawing",drawingTitle,q(".detail"));
      const comment = document.createElement("div"), observation = photo.querySelector("p");
      comment.className = "comment";
      observation.className = "observation";
      comment.append(observation,q(".read"));
      if (q(".locate")) comment.append(q(".locate"));
      board.append(comment);
      const notes = document.createElement("details"), footer = q("footer");
      notes.innerHTML = '<summary>Drawing sources and notes</summary>';
      const credits = document.createElement("div"), credit = footer.querySelector("p:nth-child(3)");
      credits.className = "credits";
      if (credit) {
        credit.className = "map-credit";
        credits.append(credit);
      }
      credits.append(photo.querySelector("small"));
      board.after(credits);
      photo.remove();
      img.onerror = () => {
        picture.querySelector(".view").hidden = true;
        picture.insertAdjacentHTML("beforeend",'<p class="photo-error">Photograph unavailable. See the credited original below.</p>');
      };
      notes.append(footer);
      if (q("aside")) notes.append(q("aside"));
      notes.insertAdjacentHTML("beforeend",`<a target="_blank" rel="noopener" href="design/guide/atlas.html#${id.replace("/","-")}">Open in atlas ↗</a>`);
      const inline = document.createElement("div");
      inline.className = "inline-links";
      inline.innerHTML = `<button class="expand" type="button" aria-haspopup="dialog">Explore ${q(".aerial") ? "map" : "plan"} &amp; photo ↗</button>`;
      article.insertAdjacentHTML("beforeend",`<p class="inline-note"><b>Fig. ${r.number}</b>${esc(r.caption)}</p>`);
      article.append(inline);
      inline.append(notes);
      const expand = q(".expand");
      const open = () => {
        if (this.hasAttribute("data-expanded")) return;
        if (!img.hasAttribute("src")) img.src = img.dataset.photo;
        enlarge(this,expand);
      };
      expand.onclick = open;
      for (const view of drawing.querySelectorAll(".view")) view.onclick = open;
      mountAtlas(root,wrap);
    }
  });
  return {get,key,sheet,study,readingStep,fieldDrawing,applyDays,accessPanel,sightHref,inline,adapt,article,extra,search,mountFigures,preview};
})();
