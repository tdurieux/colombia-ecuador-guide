# Where the guide loses the reader

Editorial audit of the English guide at `a951753` · 26 December 2026

**Keep the structured catalogue. Change how the articles are written and assembled.** The most convincing evidence comes from within the guide. Torres del Parque uses the same JavaScript storage as the other sights, yet its sections follow an argument you can explore on foot. Most pages follow a sequence of fields. A change of file extension alone would leave that sequence intact.

## What disappears between source and page

### Otavalo · Who built the market?

The [place essay](place-essays.js#L635), [sight](sights.js#L235) and [Saturday visit](editorial.js#L2058) all explain how traders fill the spaces between concrete shelters. The sight even gives the area to the square metre. Yet the essay’s own [La Hora source](https://www.lahora.com.ec/imbaburacarchi/Comerciantes-otavalenos-recibieron-al-constructor-de-la-x00027Plaza-de-Ponchosx00027-20061228-0399.html) has something rarer. Segundo Ramírez, the foreman, remembers the crew, the time it took and the town’s contribution. The source label credits an interview with Rikkert Wijk, who is the subject of the event. The construction recollection is Ramírez’s.

Ramírez’s account fits in roughly the same space as the Saturday visit’s 52-word closing paragraph.

> Look up between two stalls. The concrete roof ends, but the market carries on under cloth. Segundo Ramírez, who supervised about fifteen workers here, told *La Hora* the job took eight months. He remembered exactly what the municipality contributed — one truckload of sand.

That version gives the observation a witness. For the visit itself, [Rough Guides](https://www.roughguides.com/ecuador/northern-sierra/otavalo/) has another useful idea. Follow the change in merchandise from textiles through hardware and everyday clothing to lunch. Our [five steps](visits.js#L91) each get 45 minutes, even the optional detour. The walk between shopping and lunch disappears. Give the place essay the regional story, the sight the builder, and the visit the walk.

There is also a fact to resolve before publishing. The sight calls fourteen circular elements stalls. The visit calls them planters. Omit the disputed count until the original plan settles it.

### Cocora · Which walk do I want?

[Backpacktrip](https://backpacktrip.cz/es/valle-de-cocora-colombia/) starts by distinguishing a short visit to the palms from a full circuit. Our [activity](visits.js#L65) has a useful shorter option too. It comes after seven steps, two closing reflections, four observations and six practical notes. The cover, [editorial opening](editorial.js#L1878) and first introduction all contrast pasture with forest. The closing detail and [audio comparison](audio.js#L3702) both return to the missing young palms.

The existing material could answer the question on the first screen.

> **Just here for the palms?** Allow two to three hours for the hillside viewpoints and return the same way.
>
> **Have four to five hours?** The full circuit without the Acaime detour takes you through cloud forest first. On the descent, look for a young palm in the grass. The tall ones are easy to pick out. Where are their successors?

Bring the route choice forward. Save the answer for the descent, where the reader can see the effect of grazing. Link to the [place essay’s account of repeat photography](place-essays.js#L131) for the evidence. That paragraph is particularly good because it tells us exactly how small an area the researchers counted.

### Three more checks

- **Galería Alameda, Cali.** [El País](https://www.elpais.com.co/cultura/alameda-de-los-sentidos-por-que-una-plaza-de-mercado-es-un-hit-turistico-de-cali.html) follows Teresa selling tamales and traces a coffee stall’s beans back to a farm in Cauca. The [card](guides.js#L2334) gives an excellent, specific chontaduro order. Opening the full story adds [three facts and an hours caveat](sights.js#L342), then reuses the card prose. Keep the order and add one reported encounter, attributed and dated. Avoid promising that a vendor is still there.
- **Orquideorama, Medellín.** [ARQA](https://arqa.com/editorial/medellin-r/orquideorama) explains the commission’s central puzzle. How could a space for orchids also host large events? The [guide](sights.js#L90) gives us the two uses in different paragraphs, separated by module areas, column dimensions, contractor, dates and budget. Lead with the puzzle. Follow a support down to the little garden inside it. The open floor around it is the answer.
- **Torres del Parque, Bogotá.** A success worth copying. [Salmona describes](https://www.archdaily.com/1003687/architecture-classics-torres-del-parque-rogelio-salmona) the public ambitions of a private housing project. The [guide](sights.js#L3) lets the walker test them on a stair landing where there is room to sit while others pass. A plan, an observation and an argument each do a different job.

## What the code does across the collection

**The rhythm is unusually uniform.** All 47 [place essays](place-essays.js) start with two paragraphs. Of 144 headed sections, 122 run to 42–54 words. Of 313 sights, 48 have only the short treatment illustrated by Cali. One has a custom reading, Torres. The other 264 use the same [opening, history and focus sequence](visit.js#L172). Of those, 260 have exactly three story paragraphs and all 264 end their illustrated reading with the last audio comparison. An editor can change every heading and still leave a reader hearing the same rhythm.

**Separate drafts collide.** Across 47 illustrated visits, the median is 140 words of lead and introductory prose before step one. The [renderer](visit.js#L198) joins the editorial opening to the first original paragraph. It skips the second on all 47. Another 14 museum pages use a sight article and skip both original introductions. Some omissions prevent duplication. Others remove the best line, such as the flaking red bark in [Cajas Route 1](visits.js#L55). Recover that detail at the woodland stop. Restoring every paragraph would compound the problem.

**A step gets the visual weight of an essay section.** The 47 visits have a median of eight illustrated-reading sections. Of 397 sections, 270 have at most 40 words. Each gets a heading, divider and padding, and the renderer requests a passage control for every one. The [body type and line length](style.css#L257) are sensible. Try a continuous numbered route with smaller audio links and reserve [full section breaks](style.css#L2671) for changes of subject.

**Print cuts by position.** The [booklet](booklet.js#L549) takes the first three practical entries per visit. Across all 61 records, that leaves out 135 of 318 entries, including 30 of 33 labelled “Safety” and 31 of 44 labelled “Getting there”. These counts concern visit notes. Destination advice can still appear separately. At Cajas the excluded entries are equipment, safety and access. This merits the first publishing fix. Select essential notes explicitly and flag omissions during proofing.

## How to change generation

1. **Draft one complete article at a time.** Read the sources together. Pick the reader’s question, a detail only this place could supply and the evidence for it. Write in ordinary paragraphs, with headings where the subject changes. Markdown is convenient for editing. There is no need to change the static site to test this.
2. **Edit the journey across pages.** Read the destination, card, sight and activity in sequence. Give each a distinct purpose. Derive the preview from the finished article. Keep prices, coordinates, durations, source references and booking details structured.
3. **Publish from the edited text.** Allow ordered sections of varying length. Attach optional images and audio by stable reference. Preserve existing IDs and recordings. [Audio generation](audio.js#L2386) reuses story and visit text, so changing those inputs directly can invalidate recordings. Check [search](app.js#L1160) and print against the same approved copy.
4. **Test the hypothesis before migrating.** Use Otavalo, Cocora and Orquideorama. With the same sources, model and length budget, compare a field-by-field draft with a continuous draft in the same layout. Then show the same winning text in both layouts. Ask readers to choose a route, find a practical detail and recall one distinctive observation. Check their answers and time to find the information. This separates writing quality from presentation.

## Scope and limits

I counted the local data, ran the site’s article assembly in Node for 360 distinct sight and visit pages with peripheral UI helpers stubbed, and inspected the destination, search, audio, CSS and booklet code. Word counts use whitespace-separated prose, excluding headings, captions and controls. Source comparisons are a targeted sample across both countries. The repository contains the published JavaScript objects and audio builders. I found no original prose-generation prompts or controlled runs establishing a JSON penalty. This was an editorial review, without device testing, printed proofs or a full travel-fact check.
