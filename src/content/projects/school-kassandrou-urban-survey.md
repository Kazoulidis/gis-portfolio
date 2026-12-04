---
title: 'Kassandrou: 224 Buildings Surveyed, Then a Plan for the Blocks'
summary: 'A building-by-building field survey of 21 blocks around Hagios Demetrios in central Thessaloniki: use of every ground floor and upper floor, height, age and condition, mapped at 1:2,000 from an AutoCAD base colored by Excel-written scripts. Then a team plan for the area at 1:1,000. I made all the maps.'
date: 2022-06-26
category: 'school'
fields: ['society']
context: 'Coursework · From Town Planning to Urban Design · Aristotle University of Thessaloniki'
tags: ['Field survey', 'Urban design', 'Land use', 'Building stock', 'AutoCAD', 'ArcGIS Pro', 'Excel', 'Cartography', 'Team project']
image: '/images/kassandrou-survey-wide.webp'
imageFull: '/images/kassandrou-survey-full.webp'
imageAlt: 'Map sheet, Ground-floor uses, 1:2,000. Twenty-one city blocks between Olympiados street at the top, Agias Sofias on the right and Agiou Dimitriou at the bottom, crossed by Kassandrou, inside a dashed boundary; the surrounding buildings in gray. Each building is filled by the use of its ground floor: black for no use, by far the most common, yellow for housing, red for retail, ochre for services, gray for pilotis and parking, pink for leisure and dining, brown for religious buildings, including the large basilica of Hagios Demetrios between Kassandrou and Agiou Dimitriou, and purple for a monument in the middle of the area. An inset locates the area in Thessaloniki. Legend in Greek on the right.'
thumbnail: '/images/kassandrou-survey-square.webp'
thumbnailAlt: 'Detail of a land-use map of city blocks: buildings filled black, yellow, red and ochre, a large brown church and a purple monument'
dataSource:
  - label: 'Building survey by the group, March 2022; building outlines from an AutoCAD base map of the area'
downloads:
  - label: 'Ground-floor uses, 1:2,000'
    href: '/downloads/kassandrou-survey-ground-floor.jpg'
    note: 'JPEG · 5000 × 3485 · 2.4 MB'
  - label: 'The area and its surroundings, 1:5,000'
    href: '/downloads/kassandrou-survey-wider-area.jpg'
    note: 'JPEG · 5000 × 3485 · 3.8 MB'
  - label: 'Upper-floor uses, 1:2,000'
    href: '/downloads/kassandrou-survey-upper-floors.jpg'
    note: 'JPEG · 3898 × 2717 · 1.7 MB'
  - label: 'Building age, 1:2,000'
    href: '/downloads/kassandrou-survey-age.jpg'
    note: 'JPEG · 5000 × 3485 · 2.3 MB'
  - label: 'Number of floors, 1:2,000'
    href: '/downloads/kassandrou-survey-floors.jpg'
    note: 'JPEG · 5000 × 3485 · 2.3 MB'
  - label: 'Building terms per block, 1:2,000'
    href: '/downloads/kassandrou-survey-building-terms.jpg'
    note: 'JPEG · 5000 × 3485 · 2.3 MB'
  - label: 'Public transport and pedestrian network, 1:2,000'
    href: '/downloads/kassandrou-survey-transit.jpg'
    note: 'JPEG · 5000 × 3485 · 2.2 MB'
  - label: 'Strategy plan, 1:1,000'
    href: '/downloads/kassandrou-survey-strategy.jpg'
    note: 'JPEG · 4678 × 3309 · 2.2 MB'
links:
  - label: 'Pylaia: eight maps for an urban plan analysis'
    href: '/projects/school-pylaia-urban-analysis'
  - label: 'Thermi: an urban plan, from the municipality to the street grid'
    href: '/projects/school-thermi-urban-plan'
---

The fourth-semester studio moved from the scale of the town to the scale
of the street. Each group took a piece of central Thessaloniki, recorded
every building in it, and then proposed how the area should change. Ours,
five of us, was 21 blocks around the basilica of Hagios Demetrios, between
Olympiados, Agias Sofias and Agiou Dimitriou, with Kassandrou through the
middle. I made all the maps; the plan is the team's.

In March 2022 we walked every street and filled in a record for each of
224 buildings: the use of the ground floor, split into parts where a
building had more than one, the use of the floors above, the number of
floors, its condition, its architectural style and its age. The record
went into a spreadsheet. To get it onto the drawing, I gave every building
its own layer in an AutoCAD base map of the area, and wrote spreadsheet
formulas that turned each row into an AutoCAD command setting that layer's
color for the theme at hand. Run as a script, one sheet colors the whole
map; swapping the sheet redraws it as another theme. The drawings then went
into ArcGIS Pro for the layouts.

<figure>
  <img src="/images/kassandrou-survey-wider-area.webp" width="1600" height="1115" loading="lazy" alt="Map sheet, Interaction with the wider area, 1:5,000. A street map of central Thessaloniki in gray outline, with the survey area at the upper right inside a dashed boundary, its buildings in beige. Red lines grade the arterial roads. Symbols mark churches, monuments and squares in and around it. An inset locates the area; legend in Greek on the right." />
  <figcaption>The survey area in the center of Thessaloniki.</figcaption>
</figure>

The ground floors were the surprise. Of 307 ground-floor parts, 122, or
40%, had no use at all, more than housing (44), retail (37), services (34)
and parking under pilotis (33). The floors above are almost all homes, 200
of the 224 buildings. Two thirds of the buildings, 148, date from 1950 to
1985, the years of the apartment blocks; seven are older than 1917. The
typical building has five floors, and four have more than eight. Most are
in fair condition (132), 49 are in good condition, 36 in poor condition,
and seven are ruins.

<figure>
  <img src="/images/kassandrou-survey-upper-floors.webp" width="1600" height="1115" loading="lazy" alt="Map sheet, Upper-floor uses, 1:2,000. The same blocks, almost every building yellow for housing; a few black for no use, brown for churches, gray for storage and pilotis, blue-gray for education, pink for leisure and purple for the monument. Legend in Greek on the right." />
  <figcaption>Upper floors: housing almost everywhere.</figcaption>
</figure>

<figure>
  <img src="/images/kassandrou-survey-age.webp" width="1600" height="1115" loading="lazy" alt="Map sheet, Building age, 1:2,000. Buildings in five shades from pale cream to dark brown: up to 1917, 1918 to 1949, 1950 to 1985, 1986 to 2000 and 2001 to today. Most are the middle shade, 1950 to 1985; a handful are the palest, before 1917, among them the small church at the top and the monument in the middle; scattered darker buildings are newer. Legend in Greek on the right." />
  <figcaption>Building age: mostly 1950 to 1985.</figcaption>
</figure>

<figure>
  <img src="/images/kassandrou-survey-floors.webp" width="1600" height="1115" loading="lazy" alt="Map sheet, Number of floors, 1:2,000. Buildings in five shades of blue from 1-2 floors, palest, to more than 8, darkest. The blocks south of Kassandrou are mostly dark blue, 7 to 8 floors; the blocks to the north are lighter, 3 to 6. Legend in Greek on the right." />
  <figcaption>Number of floors: taller south of Kassandrou.</figcaption>
</figure>

<figure>
  <img src="/images/kassandrou-survey-building-terms.webp" width="1600" height="1115" loading="lazy" alt="Map sheet, Building terms per block, 1:2,000. Blocks outlined in red building lines and green street lines, filled by land-use zone: pale yellow for purely residential, olive for general housing, light blue for education, orange for a retail zone and purple for cultural uses. Each block is labeled with its coverage ratio, 0.6 everywhere, and its floor area ratio, 2.4 in most blocks and 3.6 in the westernmost block and those toward Agiou Dimitriou. Legend in Greek on the right." />
  <figcaption>What the plan in force allows: coverage 0.6, floor area ratio 2.4 or 3.6.</figcaption>
</figure>

<figure>
  <img src="/images/kassandrou-survey-transit.webp" width="1600" height="1115" loading="lazy" alt="Map sheet, Public transport and soft mobility networks, 1:2,000. Bus routes in blue along Kassandrou, Agiou Dimitriou and Agias Sofias with stops as dark blue dots; two short pedestrian streets in olive and a square as a beige circle. Buildings in gray. Legend in Greek on the right." />
  <figcaption>Buses and the few pedestrian streets.</figcaption>
</figure>

The plan that followed, in May 2022, answered what the survey found: roof
gardens on the flat roofs, pedestrian streets and new paving between the
blocks, a cycle lane, raised crossings, facade improvements along the main
streets, and new uses for the courtyards.

<figure>
  <img src="/images/kassandrou-survey-strategy.webp" width="1600" height="1132" loading="lazy" alt="Map sheet, Strategy plan, 1:1,000. The blocks drawn in AutoCAD, with green roof gardens on most buildings, pale yellow paving for new pedestrian streets, purple hatching for facade improvements, orange cross-hatching for raised crossings at the corners, rows of green dots for street trees, a red cycle lane along the southern street, and inside the blocks a basketball court, rubber play surfaces, lawns and three kinds of paving. Legend in Greek on the right." />
  <figcaption>The team's strategy plan for the area.</figcaption>
</figure>

## The recheck

In 2026 I recounted the survey record against the pie chart that went into
the report: the 307 ground-floor parts and their uses match it exactly. The
only slip is in the sheet titles: three sheets are numbered Map 5 and two
are Map 12.
