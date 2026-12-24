---
title: 'GRAVEL: Road-Transport Emissions on Every Road Segment'
summary: 'A global method that places the CAMS road-transport emissions on every road segment, by vehicle class and gas, with uncertainty ranges. Presented at ΕΣΧΣΑ 2026. Try the live demo: choose a region and watch a run go through the pipeline.'
date: 2026-10-06
created: 2026-10-06
featured: true
featuredOrder: 1
category: 'other'
fields: ['transport', 'energy-environment']
context: 'Research · Sole author · Presented at the 2nd Scientific Conference on Spatial Planning and Development (ΕΣΧΣΑ 2026)'
tags: ['Python', 'FastAPI', 'React', 'Docker', 'Emissions', 'CAMS', 'Overture Maps', 'TomTom', 'Monte Carlo']
image: '/images/gravel-demo-wide.webp'
imageFull: '/images/gravel-demo-full.webp'
imageLabel: 'The web app'
imageAlt: 'The GRAVEL web app: the run monitor showing the pipeline as a diagram of stages from the road network and TomTom report through traffic, vehicle classes and emission bounds to the uncertainty per road, each marked done or reused, beside a table of the stages and how long each took'
thumbnail: '/images/gravel-demo-square.webp'
thumbnailAlt: 'The GRAVEL pipeline as a diagram of stages, from speeds on roads and traffic per road to the central estimate and uncertainty'
links:
  - label: 'Live demo: gravel.kazoulidis.com'
    href: 'https://gravel.kazoulidis.com'
dataSource:
  - label: 'Copernicus Atmosphere Monitoring Service - CAMS-GLOB-ANT global anthropogenic emissions, road transport'
    href: 'https://eccad.sedoo.fr/'
  - label: 'Overture Maps Foundation - transportation (road segments)'
    href: 'https://overturemaps.org/'
  - label: 'TomTom Traffic Stats - speeds per road for the study area (the user''s own report)'
    href: 'https://www.tomtom.com/products/traffic-stats/'
---

**[Open the live demo](https://gravel.kazoulidis.com)**

> **Work in progress.** GRAVEL is still being developed: the method, its validation
> and the demo are changing, and some parts of the demo may not work yet.

Emission inventories such as CAMS give road-transport emissions per grid cell,
about 10 km across. Air-quality and planning work needs them on the roads
themselves. GRAVEL (Global Road Allocation of Vehicle Emissions to Links)
shares each cell's emissions over every road segment in it, by vehicle class
(cars, light commercial vehicles, heavy vehicles and buses, motorcycles) and by
gas (CO₂, CH₄, N₂O, and SO₂ as a total). Each road gets a monthly central value,
a Monte Carlo range and an envelope of what the evidence allows.

The only input a user provides is a TomTom Traffic Stats report for the study
area. Every other input is public: the CAMS inventory, the Overture Maps road
network, national inventory tables, and traffic counts.

GRAVEL continues my [diploma thesis](https://ikee.lib.auth.gr/record/374793),
which did the same for Thessaloniki from taxi GPS records. I presented it at
the 2nd Scientific Conference on Spatial Planning and Development (ΕΣΧΣΑ 2026).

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
