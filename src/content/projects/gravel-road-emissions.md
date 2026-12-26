---
title: 'GRAVEL: Global Road Allocation of Vehicle Emissions to Links'
summary: 'A global method that places the CAMS road-transport emissions on every road segment, by vehicle class and gas, with uncertainty ranges. Presented at ΕΣΧΣΑ 2026. Try the live demo: choose a region and watch a run go through the pipeline.'
date: 2026-10-06
created: 2026-10-06
featured: true
featuredOrder: 1
cardSeconds: 7.5
category: 'other'
fields: ['transport', 'energy-environment']
context: 'Research · Sole author · Presented at the 2nd Scientific Conference on Spatial Planning and Development (ΕΣΧΣΑ 2026)'
tags: ['Python', 'FastAPI', 'React', 'Docker', 'Emissions', 'CAMS', 'Overture Maps', 'TomTom', 'Monte Carlo']
thumbnail: '/images/gravel-london-square.webp'
thumbnailAlt: 'The roads of central London shaded by their CO2 per kilometer over a gray OpenStreetMap base map: pale orange side streets and dark red main roads around the curve of the Thames'
pdf:
  src: '/downloads/gravel-abstract-en.pdf'
  label: 'Abstract, updated December 2026 (PDF)'
map: '/data/gravel-cities.json'
mapComponent: 'gravel-cities'
mapCaption: 'Road CO₂ in the twelve main cities, July 2026. Pick a city, then switch to the original CAMS grid to see what GRAVEL starts from. The dashed line is the study area. Click the map to zoom with the wheel.'
links:
  - label: 'Live demo: gravel.kazoulidis.com'
    href: 'https://gravel.kazoulidis.com'
dataSource:
  - label: 'Copernicus Atmosphere Monitoring Service - CAMS-GLOB-ANT global anthropogenic emissions, road transport'
    href: 'https://eccad.sedoo.fr/'
  - label: 'Overture Maps Foundation - transportation (road segments)'
    href: 'https://overturemaps.org/'
  - label: 'OpenStreetMap contributors - base map'
    href: 'https://www.openstreetmap.org/copyright'
  - label: 'TomTom Traffic Stats - speeds per road for the study area (the user''s own report)'
    href: 'https://www.tomtom.com/products/traffic-stats/'
---

**[Open the live demo](https://gravel.kazoulidis.com)**

GRAVEL is still being developed, so the figures below may change as the method improves.

Emission inventories such as CAMS give road-transport emissions per grid cell,
about 10 km across. Air-quality and planning work needs them on the roads
themselves. GRAVEL shares each cell's emissions over every road segment in it, by vehicle class
(cars, light commercial vehicles, heavy vehicles and buses, motorcycles) and by
gas (CO₂, CH₄, N₂O, and SO₂ as a total). Each road gets a monthly central value,
a Monte Carlo range and an envelope of what the evidence allows.

The only input a user provides is a TomTom Traffic Stats report for the study
area. Every other input is public: the CAMS inventory, the Overture Maps road
network, national inventory tables, and traffic counts.

GRAVEL continues my [diploma thesis](/projects/school-diploma-thesis-emissions-downscaling),
which did the same for Thessaloniki from taxi GPS records. I presented it at
the 2nd Scientific Conference on Spatial Planning and Development (ΕΣΧΣΑ 2026).

## Results so far

I have run GRAVEL for **39 cities on five continents** and for all of Greece, for July 2026. Twelve
of the cities, from Thessaloniki and London to Delhi and São Paulo, are the main case studies. The
other 27, in the United States, France, Germany and the Netherlands, are there to compare the method
with other emission maps. The traffic model learns from public counts in **49 countries**.

<figure>
  <img src="/images/gravel-twelve-cities.webp" alt="Twelve small maps at the same scale, one for each main city, with every road shaded by its CO2 per kilometer per day: side streets pale orange, main roads red and the busiest motorways darkest" width="1600" height="2400" loading="lazy" />
  <figcaption>The twelve main cities at the same scale and colors, July 2026. Each square is 30 km across. Gray is outside the study area.</figcaption>
</figure>

London is a good test, because the city keeps its own detailed emission inventory. The table shows
how much of the road CO₂ each method puts in the wrong square kilometer, compared with that inventory:

| Method | In the wrong km² |
| --- | --- |
| CAMS, as published | 38% |
| Shared by road length | 35% |
| Shared by road length and GRAVEL's traffic | 10% |
| **GRAVEL** | **14%** |
| **GRAVEL, without any UK data** | **25%** |

- **The last row is the fairest test.** The London inventory uses some of the same traffic counts as
  GRAVEL, so I ran it again without any UK data, as if London had none of its own.
- **Traffic alone comes closer than the full method.** GRAVEL also accounts for speed and cold
  starts. Its traffic estimate is still too high on slow roads and too low on fast ones, and
  adjusting for speed makes that error larger. Better traffic estimates are the next step.

## The pipeline

A run is one month and goes through seven modules, written in Python:

| Module | What it does |
| --- | --- |
| M0 | The road network from Overture Maps and the TomTom report: speeds and coverage per road |
| M1 | National totals and the split between vehicle classes |
| M2 | The vehicle fleet |
| M3 | Traffic on every road, from a model trained on traffic counts |
| M4 | Emission factors, speeds and cold starts |
| M5 | Sharing each cell's emissions over its roads, with bounds |
| M6 | Uncertainty per road (Monte Carlo) |

## The web app

A FastAPI server with a React interface runs the pipeline and shows it as it
goes. It has four views:

- the **run monitor**, the pipeline as a diagram that lights up stage by stage;
- **New run**, a wizard to choose a region (an administrative unit, a polygon
  drawn on the map or an uploaded boundary), the month and the gases;
- **Results**, a map of every road and the totals by class, with downloads;
- the **methodology walkthrough**, each stage in plain words with its equations,
  the numbers the run recorded and its sources.

## The demo

The [public demo](https://gravel.kazoulidis.com) runs the same app. Runs there
are simulated in a few seconds and always return the sample results, one CAMS
cell of Thessaloniki in July 2026, whatever region you choose. Each visitor sees
only their own runs, which are deleted after six hours. It runs in a Docker
container on my server.
