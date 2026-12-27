# Writing the next destination

Use this brief for one destination at a time. The [Bogotá reader](design/bogota/index.html) opens on the combined edition. The [manuscript](design/bogota/combined.md) shows the writing without the layout. The [comparison notes](design/bogota/editorial-review.md) explain why individual passages survived.

## The brief to give a writer

> Write for a curious traveller who has to choose what to do with a morning and would like to understand what they see. Read the underlying sources and the existing guide before drafting. Find the observation in the present text you would most regret losing. Find the detail in a source that would make you tell someone else about the place. Let those two discoveries shape the piece.
>
> Start where a reader can picture being. Let the history answer something that has caught their eye. Explain how things work in ordinary English. Keep the people who made, used or changed the place in the story. Give a clear opinion about what deserves time and explain why. End when the reader has seen something they could easily have missed.
>
> Draft continuous prose in Markdown. Let each subject determine its own length and headings. Keep factual notes and source links alongside the draft. After writing, assign directions, bookings, dates and advice to the parts of the guide where people use them. Compare the draft with the original and the sources before handing it over.

## 1. Read the whole destination first

Open the place essay, full sight and museum entries, walking routes, activity notes, audio scripts, trip days, food and stays. Follow the strongest links through to the sources themselves. Read in the local language when possible. A museum’s access page and its essay on a single object answer different questions.

Make a short working note for each piece. These are editorial questions, not headings to publish.

- What decision brought the reader here? What will they know how to do or recognise afterwards?
- What is the strongest line, explanation or practical warning already in the guide?
- What does the source explain that the current text leaves out? Record the URL, page or passage, and what it supports.
- What is uncertain, seasonal or disputed? Which dates and visits depend on it?
- Which page will tell this story in full? Where will a short reminder suffice?

Keep the notes until the final comparison. Use official notices for access, institutional collections for objects, and interviews, local reporting and scholarship for how things came to be. Attribute recollections and local lore. Never invent a conversation, a sighting, a flavour, an opening time or a first-person visit. If sources disagree, retain what they establish in common and flag the remaining question for the editor.

## 2. Choose the form that suits the subject

**City or town.** Begin with a street, view or ordinary encounter that helps the reader get their bearings. Widen out to the landscape and the history behind it. Explain what changes across neighbourhoods and which journeys take longer than they look. Leave enough room for daily life outside the headline sights. In Bogotá a tamal, a bookshop and Botero belong on the same street. A family leaving reinforcing rods above its roof tells another part of the city’s history.

**Building.** Find a problem the architect faced, the decision that answered it and the consequence for somebody using the building. At Torres del Parque a curve directs spectators towards the ring and neighbours towards different views. Ripoll’s kitchen door brings us inside a flat. The floor plan explains what a paragraph alone struggles to convey. Use a drawing only where it earns its place.

**Museum or memorial.** Choose an object or encounter before recounting institutional history. Help the reader look closely. A tiny stalk gives a painted apple weight. A second raft lost at Bremen makes a priest’s concern for the Pasca find intelligible. In places of trauma, name the people and their actions accurately, allow restraint, and let visitors decide how long to spend. Keep dated exhibitions separate.

**Market, food or craft.** Give the reader an order they can place, a technique they can recognise or a useful comparison between stalls. Explain why three potatoes change the consistency of ajiaco. Credit the cook or maker when the source does. A profile from several years ago cannot promise who is working today.

**Coast, forest, páramo or trail.** Start with a feature visible at a particular point. Explain the process behind it and how to recognise the change farther along. Give the walk the direction, terrain, decision points and shorter option. Check local access and conservation rules. Avoid guaranteeing wildlife, weather or visibility. Keep distance, elevation, permits, tides and turnaround conditions with the route when relevant.

**Small stops.** A particular reason to pause and one good paragraph can be enough. Reserve long treatment for places where reporting, history and observation sustain it. No quota of facts, sections or words.

## 3. Give each story one full telling

| Part of the guide | What the reader needs | What to send elsewhere |
|---|---|---|
| City chapter | A sense of place, orientation, priorities and connections | Room tours, individual building histories and the party’s reservations |
| Sight or museum | The main story, evidence and something to look for | The full route through the neighbourhood |
| Walk or guided outing | Start, sequence, turns, time including stops, shortcuts, access and the connections between sites | Repeated biographies and complete sight descriptions |
| Food and stays | What to order, where to base yourself, benefits and drawbacks of each area | Repeated directory entries and personal booking details |
| Trip day | Time, decision, reservation status, fallback and what to skip | The account of what happened here centuries ago |
| Audio or field note | One observation that benefits from looking, moving or listening in place | A second reading of the written introduction |
| Print | The same edited prose once, with enough directions and practical notes to work offline | A required click, QR code or recording to learn a constraint |

A reader can arrive directly at any page. Give them enough context to understand it. Bogotá owns the story of the 1948 fires. The cultural centre needs the lost courthouse and the decades as a car park. Botero needs the photographs used to reconstruct the palace. Mention the fire briefly in both.

**Repeat decisions where they matter.** Store a dated notice once and show it wherever someone might act on it. A film’s final start time belongs beside the visit length. A gallery closure belongs both at the museum and on affected days. A February outing must not inherit Christmas transport hours. Distinguish “proposed”, “requested” and “confirmed”. Preserve a backup and the reason it is needed.

## 4. Revise for voice and usefulness

- Read the first paragraph aloud. Replace general praise with the observation that earned it. Give the reader a person, object or stretch of street early.
- Let connected paragraphs run together. Use a heading when the subject, viewpoint or task changes. Vary the rhythm across neighbouring articles. Avoid a compulsory history paragraph, “details to notice” box or comparison at the end of every page.
- Keep a proper name, date or measurement when it changes the reader’s understanding. Explain a technical term where it becomes useful. Avoid inventories of contractors, honours and dimensions.
- Reserve strings of commands for directions. In an essay, let the view, the object or the person carry the sentence. Avoid generic superlatives, staged surprises and slogans.
- Read connected pieces back to back. If two passages make the same point in different words, keep the better one where it helps most. If the second shows a consequence or gives a different action, it may earn its place.
- Restore lost substance by exchanging a weak sentence for a specific one. The Gold Museum gained a discovery story with very little change in length. A longer draft can still have lost its best idea.

## 5. Prepare a comparison and check it

Write the manuscript before assembling the data. Use stable IDs for links and one record per place or activity. Keep mutable facts structured with source, date checked, effective dates where relevant and an explicit fallback for unknowns. Keep references near the claims they support. Check photograph credits, diagrams and the words in existing recordings when changing a fact.

For this repository, start with [place essays](place-essays.js), [sight research](sights.js), [editorial passages](editorial.js), [visitor notes](visits.js), [city data](guides.js), [food and stays](food.js), [trip dates](days.js) and [audio](audio.js). Read the [project notes](README.md) before changing live material. The [Bogotá builder](design/bogota/build.mjs) is a local example with Bogotá-specific IDs and dates. Its comparison controls and data lookups are reusable ideas. Its itinerary and chapter order belong to Bogotá.

For a new pilot, keep earlier versions available under clear labels. Use the same layout for each article so typography cannot decide the comparison. The short form below is sufficient for the editorial handoff.

| Piece | Kept from the old text | Recovered from a source | Moved, with destination | Still to check |
|---|---|---|---|---|
| Example · Gold Museum | Hammered and cast surfaces reflect light differently | [The Pasca find and the earlier raft](https://enciclopedia.banrepcultural.org/Balsa_muisca) | Room closures to the visit panel and affected trip dates | Whether the raft is displayed elsewhere during the works |

Before approving a destination, test the following.

1. Read the chapter, a walk and two connected sights in sequence. Then enter one sight directly. Both paths should make sense.
2. Walk the route on a map in the stated direction. Check entrances, return paths, elevation, transfers and what the stated duration includes. Flag any turn you cannot verify.
3. Check each proposed day against local opening days, exceptions, last entry, booking lead time, party size and transport. Verify time-sensitive and safety claims with appropriate current sources.
4. Compare the original with the edited text and with the working notes. Account for each valuable detail. Scan for exact repetition, then look for repeated ideas and conflicting versions of the same fact.
5. Check every link, mobile reading, return navigation, offline print and the relevant recording or illustration. A missing note in print is still a missing note. Run the project checks appropriate to the files changed.
6. Deliver the readable comparison, source trail and short list of unresolved questions. Be explicit about what remains unverified and which material is still a draft.

## 6. Run the Bogotá checks before sign-off

Use the [combined edition audit](design/bogota/combined-audit.md) as a worked example. Write down any failed check, the change made and what still needs confirmation.

- **Follow the noun.** When a building moves, burns or is rebuilt, pin each event to its street and period. Read “here”, “its site” and “the old building” as a first-time visitor would. Check the first sentence after every cut, including paragraphs lifted from the original.
- **Test the inference.** Separate what a visitor can see, what a named source establishes and what the writer recommends. A glint of light invites comparison. It cannot certify how an object was made. Check each label in a drawing against the source. Keep a schematic visibly approximate.
- **Follow the clock backwards.** Start at the last performance, boat or admission. Allow time to finish, return and transfer. Put calls, permits and group bookings ahead of the day that depends on them. Label a suggested lead time as advice. Give the normal weekday choice in one place, then show exceptions for the actual dates.
- **Match the trip calendar.** Join each plan by date and destination. Label a competing plan as an alternative and link to the scheduled destination. Show undated suggestions separately. Check the calendar in reverse for missing days, especially transfers and overnight stops.
- **Reconcile the whole notice.** Count every changed room, service and date range against the primary notice. Check the day before, first day, last day and day after. Never infer where a displaced exhibit will be. Check that the summary, route, saved day, print and recording agree.
- **Read by subject as well as by page.** Collect every mention of a sight, including its alternate names and tour stops. Give one article the explanation and link to it. Keep a second mention when it changes the reader’s action or shows a different consequence. A matching-phrase check misses paraphrases.
- **Check identity before combining records.** Verify destination, landmark, photo, operator and address together. Stop on ambiguous matches. Leave unknown fields blank or give a useful way to check. Test every reader that consumes the revised material.

### What to check after a sight edit

Use the [collection audit](design/guide/quality-audit.md) for worked examples. Read the longest cuts beside the source. Restore the detail that explains a choice, an object or a change to the building. A short article can be complete. A long one can still omit the reason to go.

- Check both Sights and Walks & visits. A museum may appear in only one list. Give the article the explanation and the outing the sequence, transfer or decision that depends on it.
- Read a run of neighbouring openings aloud. Replace repeated expressions of surprise and generic invitations to look with the particular thing that caught your attention. Keep a second mention if someone arriving directly needs it to choose a day, entrance or site.
- For each practical question, name the operator, trail, building or jurisdiction involved. A closed trail and an open farm can share a name. Carry restrictions through the chapter, article, practical panel, outing, map link, trip day and print view. Mark historical comparisons clearly.
- Build [illustrated passages](design/guide/reading-steps.mjs) around one idea at a time. [Torres and Calle Real](design/guide/steps.mjs) show how to locate a detail in the preceding view. Keep the pictures and the words they explain together on the website and in A4 and A5. Use the same number or letter for each part throughout. Every reference must also make sense with photos switched off.
- Check photographs by source, including different crops and resolutions. Show a labelled cover photograph once, beside its explanation. Use another opening view only if it adds information. Before adding another plan, try marking the feature on the first one.
- Keep the north arrow and metric scale on a cropped site plan. Align comparable views at the same scale, with consistent colours, line weights and lettering. Label changes of scale and schematic details. Put sources and qualifications beside the drawing. Credit photographs inline on the web and in the booklet credits. Check the overlays at phone width, offline and on paper.
- Put a question that can change the visit under “Check before going”. Keep historical uncertainty in the article where it affects the interpretation or in Research notes. Verify the [question selections](design/guide/checks.mjs) against the text if the source notes move.
- Check what each source actually establishes. A map gives a position. For a painted curtain, find the theatre’s description. For restrictions, read the dated order and any superseding notice. Count distinct supporting accounts as well as URLs.

### Working in this repository

Edit the [chapter manuscripts](design/guide/chapters), [sight manuscripts](design/guide/sights), [visit articles](design/guide/visits.md), [earlier features](design/guide/features.md), [advance arrangements](design/guide/planning.md) and [Bogotá manuscript](design/bogota/combined.md) first. The reader also reuses [Otavalo’s expanded sights](design/otavalo/guidebook-expanded.md). Preserve source links and stable IDs. When reordering a sight list, verify the names behind the numbered links.

Run these commands from the repository root.

```sh
node design/bogota/build.mjs
node design/guide/publish.mjs
node design/guide/audit.mjs --pairs --checks
node design/guide/publish.mjs --check
```

Read each suggested pair and the outstanding questions. Open the [catalogue comparison](design/guide/index.html), switch versions, then follow the chapter’s links through a sight, an outing and a trip day. Check the narrow and printed versions. Mark inherited material clearly. A successful build establishes coverage and link consistency. Editorial approval still requires the source, timing and reading checks above.

The [application build](design/guide/publish.mjs) regenerates the reader, atlas and [offline manuscript](field/edition-data.js). Edit their sources. Keep the cache number in [the service worker](sw.js) and asset versions in [the site shell](index.html) together. Test the actual destination, sight, museum and booklet routes as well as the comparison. Preserve the recorded passages as audio and leave saved trip edits intact.

### Illustrations and print

Follow the [picture placement and rendering guide](design/guide/illustrations.md). Use one view to identify the place and a second only when it answers a question the first cannot. Give comparative photographs their actual location and date.

**Choose the annotation for the subject.** Start with the detail a reader might miss. A landscape may need no labels. Put short names on the features they identify. Use adjacent views to show a change and a sequence to show a process. Reserve a numbered key for parts that need more explanation than fits on the drawing. There is no target number of labels. Remove each one in turn and keep it only if the reader loses something useful.

Keep the palette, line weights and typography consistent. Mark schematic drawings as such. Describe the important relationship in the alternative text. Check that every pointer lands on its subject and that each number has one matching explanation. Review the narrowest phone layout and both booklet sizes. Keep any key and caption on the same page as the drawing. Compare with the [eight-page proof](design/guide/illustrated.pdf).

Keep each article, its figures and its visiting sequence together on both surfaces. Refer to the figure from the passage that names its subject. Keep the source, limitations and scale information with the figure. If a page break intervenes, include the page number. A contents entry can lead directly to the figure.

Compare the two views at reading size before including both. If the second shows the same plan with a different orientation or background, choose the clearer drawing, offer the alternate layer online and print one view. A plan locating a stair and a section explaining its rise can share a single figure. Check that the caption describes only what remains visible. Update [the figure choices](design/guide/figures.mjs) when changing an illustration.

### Reading a building

For each building ask what the reader would need to stand in two places at once to see. Review the [architecture companion](design/guide/architecture.html) before choosing a view. Give the diagram to the article that explains the building. A walk can link to it from the best observation point.

- Draw a **plan** for the shape of a room, the sequence of courts, an entrance or a sight line. A **section** shows a change in level, daylight, a vault, a buried space or a projection over the street. Use an **elevation** for a façade rhythm and an **exploded detail** when the reader needs to separate the parts of a structure.
- Look for an architect’s plan, a survey, a conservation record or an architectural study. Link the original and identify the page or figure. Check sides, floors, building phase and room names. A description can establish a relationship while leaving the exact footprint unknown. Label that view schematic. Omit unsupported dimensions, door positions, north arrows and routes.
- For an architectural audience, start with the actual drawings. Record the sheet, level, phase, scale and author. Register a plan against independent site features and keep the map visible as a separate layer. Pair it with a cut identified on the plan. Verify the direction, axes and level changes. Distinguish a published cut from an editorial reconstruction. Follow the [atlas notes](design/guide/atlas.md). A mapped footprint establishes the site, leaving the interior unresolved.
- Recover existing vector paths from the publication where possible. For a scan, follow the [tracing and cleanup procedure](design/guide/plans/README.md). Check the trace over the original at full size. Count bays and supports, follow stairs to their landings, check every label and verify the cut against both views. Publish only corrected geometry with an attribution and a record of changes.
- Put a block key on its floor plan. If the street map repeats the floor plan, keep it as an optional view. Include a second drawing only when it explains a different feature.
- Use fine graphite circles and thin leaders for numbered parts. Repeat the small outlined key in the text. Reserve the colour of the cut line for its end marks. Name the cut in the paragraph, for example D–D, and say what it crosses or which way to look. Repeat its name on the section itself. Keep structural grid letters separate from these marks.
- For multiple drawings of one place, keep the same letter key, palette, symbols and pens. Derive comparable plans from a single base and use one orientation, crop and scale. Check the printed bars and common axes after sizing. Label enlarged details and schematic sections explicitly.
- Give each architectural study the same position in the A5 companion and A4 atlas. Keep the small drawing readable at column width. Use the atlas for the plan, site fit, cut and original sources. When evidence ends at the street edge, show the mapped context and label the separate interpretation. Never generate an interior from the footprint.
- Reject an incomplete trace even when the file opens. Keep a record of the source crop, model run, corrections and omitted features. Recheck the north arrow, street side and map pin independently. Verify reuse terms for each source before publishing.
- Compare the plan with a dated aerial view when available. Start with two fixed points such as courts, then check a third independent edge. Tall roofs lean in some images. Preserve the footprint and disclose uncertainty. Pair a difficult drawing with a second view, for example a section through the same feature or an annotated photograph. Show the entire staircase or route before enlarging a detail.
- Name a point the visitor can actually find. Let the paragraph establish the question and the drawing answer it. A façade photograph may already explain the detail. Keep an existing drawing when it does the job. Avoid a second copy in the audio-linked reading.
- Reconcile any disagreement between text and drawing before release. Check the [rendering instructions](design/guide/illustrations.md), confirm that the caption survives printing and look again at the real building or the published plan.
