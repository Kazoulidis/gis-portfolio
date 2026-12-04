---
title: 'Boeotia and Phocis: Age and Citizenship in Two Thematic Maps'
summary: 'Two maps of the 2011 census for the eight municipalities of Boeotia and Phocis, which I made with 3D pie charts for a group project in thematic cartography, redrawn here as choropleths to show what the pies hid.'
date: 2022-01-20
created: 2026-12-04
category: 'school'
fields: ['society', 'cartography']
context: 'Coursework · Thematic Cartography and Geographic Data Visualization · Aristotle University of Thessaloniki'
tags: ['Thematic cartography', 'Census 2011', 'Population ageing', 'Migration', 'Choropleth', 'ArcGIS Pro', 'Python', 'Team project']
image: '/images/census-boeotia-phocis-wide.webp'
imageFull: '/images/census-boeotia-phocis-full.webp'
imageAlt: 'Map sheet, Demographic characteristics of the population, age. The eight municipalities of Boeotia and Phocis in pale yellow, between the Gulf of Corinth and the Gulf of Euboea in blue, with neighboring areas in gray. On each municipality a 3D pie chart splits residents into four age groups, 0-14 in purple, 15-34 in green, 35-64 in brown and 65 and over in teal, with pies sized by population, the largest on Thebes and Livadeia. North arrow, scale bar and a stated scale of 1:600,000; inset map of Greece; legend and the group credits in Greek on the right.'
thumbnail: '/images/census-boeotia-phocis-square.webp'
thumbnailAlt: 'Detail of a thematic map: 3D pie charts in purple, green, brown and teal on pale yellow municipalities beside a blue gulf'
dataSource:
  - label: 'Hellenic Statistical Authority (ELSTAT), 2011 census, by municipality; municipal boundaries: geodata.gov.gr'
downloads:
  - label: 'Age map (A4)'
    href: '/downloads/census-boeotia-phocis-age.jpg'
    note: 'JPEG · 3308 × 2339 · 0.8 MB'
  - label: 'Citizenship map (A4)'
    href: '/downloads/census-boeotia-phocis-citizenship.jpg'
    note: 'JPEG · 3308 × 2339 · 0.8 MB'
links:
  - label: 'Serres: local government in three maps, 1991 to 2011'
    href: '/projects/school-serres-local-government'
---

Boeotia and Phocis lie between Attica and the mountains of central Greece,
from the industrial belt around Thebes and Tanagra in the east to the
villages of Dorida in the west. For a second-year course in thematic
cartography, our group of six studied their 2011 census by municipality,
with a short commentary, and I made the maps. The two here are age and
citizenship: four age groups, and Greek against foreign nationals, drawn as
pie charts sized by population.

<figure>
  <img src="/images/census-boeotia-phocis-citizenship.webp" width="1600" height="1131" loading="lazy" alt="Map sheet, Demographic characteristics of the population, citizenship. The same eight municipalities with a 3D pie chart on each, Greek nationals in purple and foreign nationals in dark blue; the blue slice is a thin wedge everywhere except Thebes and Tanagra. Inset map, legend and group credits in Greek on the right." />
  <figcaption>The citizenship sheet. The foreign share, the point of the map, is a sliver.</figcaption>
</figure>

## What the pies hide

A tilted 3D pie distorts its own slices: the near ones look larger than the
far ones, and it is hard to compare a 7% wedge in one pie with a 22% wedge in
another. Sizing the pies by population adds a second message, without a key
to read it by. The two things worth seeing, where the residents are old and
where they are foreign, are both shares of each municipality, which a
choropleth shows directly.

<figure>
  <img src="/images/census-boeotia-phocis-rework.webp" width="1600" height="1400" loading="lazy" alt="Two choropleth maps of the eight municipalities of Boeotia and Phocis, each labeled with its name and value. Top, share of residents aged 65 and over, in reds: Dorida 33.8%, Orchomenos 26.1%, Delphi 24.3%, Aliartos 21.0%, Livadeia 20.4%, Distomo-Arachova-Antikyra 20.1%, Thebes 17.6%, Tanagra 16.4%; both units together 21.5%. Bottom, share of foreign nationals, in blues: Tanagra 22.4%, Thebes 15.3%, Aliartos 11.7%, Orchomenos and Dorida 10.3%, Distomo-Arachova-Antikyra 9.2%, Delphi 8.8%, Livadeia 7.2%; together 12.1%. Scale bar of 20 km." />
  <figcaption>The same table redrawn. Broadly, the mountain west is the oldest and the east the youngest; foreign residents are most numerous in the east, around the industrial zone of the Asopos valley.</figcaption>
</figure>

## Looking back

The commentary has three slips against our own table. Tanagra has the
largest share of children, but 14.88%, not 18.88%. The oldest municipality
is Dorida with 33.8% aged 65 and over; the 21.5% we gave is the figure for
both regional units together. And of the municipalities below the national
share of foreign nationals we named Delphi and Distomo-Arachova-Antikyra
but missed Livadeia, the lowest of all at 7.2%.
