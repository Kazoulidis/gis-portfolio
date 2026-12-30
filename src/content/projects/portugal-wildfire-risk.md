---
title: 'Wildfire Risk in Portugal with Machine Learning'
summary: 'Which land in Portugal is most likely to burn each year, on 250 m squares, from four models that include two PyTorch neural networks. Tested on the fires of 2020-2025, the riskiest 10% of land held 48% of the burned area, against 37% for the official hazard map. Pick a year to see the map and what burned.'
date: 2026-12-30
featured: true
category: 'other'
fields: ['hazards', 'remote-sensing']
context: 'Personal project'
cardText: 'Personal project · PyTorch and decision trees, tested on six years of fires against the official map'
draft: false
tags: ['PyTorch', 'Deep learning', 'U-Net', 'scikit-learn', 'MODIS', 'Validation', 'Python', 'GDAL', 'ArcGIS Pro', 'TypeScript', 'Leaflet']
image: '/images/portugal-wildfire-risk-wide.webp'
imageFull: '/images/portugal-wildfire-risk-full.webp'
imageAlt: 'Printed A4 sheet titled Wildfire Risk: mainland Portugal at 1:3,000,000, each 250 m square colored by its risk of burning in 2026, dark red for the riskiest 10% of land, which lies mostly in the northern and central mountains and in the hills of the Algarve, and pale cream across most of the south; two detail maps show the outlines of the two largest fires of 2026 over the risk map; in the side panel a bar chart of the burned area inside the riskiest 10% of land for each year from 2020 to 2026, a table of six models and maps, a summary and the sources'
thumbnail: '/images/portugal-wildfire-risk-square.webp'
thumbnailAlt: 'Wildfire risk in mainland Portugal in 2026: dark red in the northern and central mountains and the hills of the Algarve, pale cream across most of the south'
map: '/data/portugal-wildfire-risk.json'
mapComponent: 'wildfire-risk'
mapCaption: 'Each year’s map uses only what was known on January 1, before any of the fires drawn on it. Pick a year, choose a fire from the list, or click any spot to see its risk. The first click also turns on zooming with the wheel.'
dataSource:
  - label: 'ICNF, Territórios ardidos (burned areas 1975-2025), https://geocatalogo.icnf.pt/catalogo_tema5.html, downloaded December 29, 2026'
    href: 'https://geocatalogo.icnf.pt/catalogo_tema5.html'
  - label: 'ICNF, Carta de Perigosidade de Incêndio Rural (estrutural 2020-2030), https://geocatalogo.icnf.pt/catalogo_tema5.html, downloaded December 29, 2026 - the official hazard map, used only for the comparison'
    href: 'https://geocatalogo.icnf.pt/metadados/perigosidade_estrutural_20_30.html'
  - label: 'EFFIS, Copernicus Emergency Management Service, © European Union, CC BY 4.0 - fires of 2026, outlines simplified'
    href: 'https://forest-fire.emergency.copernicus.eu/'
  - label: 'Direção-Geral do Território (DGT), Carta de Uso e Ocupação do Solo 1995-2018 - land cover and tree species'
    href: 'https://www.dgterritorio.gov.pt/'
  - label: 'NASA MODIS MOD13Q1 v6.1 - greenness in May; MCD64A1 v6.1 - burned areas of 2026, second check'
    href: 'https://doi.org/10.5067/MODIS/MOD13Q1.061'
  - label: 'ESA CCI Land Cover 2020 - inland water'
    href: 'https://www.esa-landcover-cci.org/'
  - label: 'TerraClimate - usual climate, 1990-2001'
    href: 'https://www.climatologylab.org/terraclimate.html'
  - label: 'WorldPop, CC BY 4.0 - population'
    href: 'https://www.worldpop.org/'
  - label: 'Copernicus DEM GLO-90 - height and slope'
    href: 'https://dataspace.copernicus.eu/'
  - label: 'EMODnet Bathymetry Consortium (2024) - DTM 2024: sea floor on the printed map'
    href: 'https://doi.org/10.12770/cf51df64-56f9-4a99-b1aa-36b8d7b743a1'
  - label: 'Eurostat NUTS, © EuroGeographics - coast and borders'
    href: 'https://ec.europa.eu/eurostat/web/gisco'
downloads:
  - label: 'Full-resolution sheet'
    href: '/downloads/portugal-wildfire-risk-map.jpg'
    note: 'JPEG · 7016 × 4961 · 5.3 MB'
  - label: 'Square map'
    href: '/downloads/portugal-wildfire-risk-map-square.jpg'
    note: 'JPEG · 4724 × 4724 · 3.7 MB'
  - label: 'Risk map of 2026'
    href: '/downloads/portugal-wildfire-risk-2026.tif'
    note: 'GeoTIFF · 250 m, EPSG:3763, percent of land with a lower risk · 5.2 MB'
---

Portugal has an official map of where wildfire is most likely. I wanted to know whether models trained
on past fires could do better, and whether neural networks would beat simpler methods.

## What I found

| Tested on the fires of 2020-2025 | Burned area inside the riskiest 10% of land | Score |
| --- | --- | --- |
| **All four models averaged** | **48%** | **0.828** |
| Small neural network | 46% | 0.828 |
| Decision trees | 45% | 0.828 |
| U-Net neural network | 43% | 0.799 |
| Logistic regression | 41% | 0.804 |
| **Official hazard map** | **37%** | **0.797** |

The score is the average share of land ranked below a burned square: 0.5 is guessing, 1 is perfect. One
fire counts as 20 km² at most, so that a single huge fire doesn't decide the result.

- **The averaged map found more of the burned area than the official one** in five of the six years. In 2025,
  the year with the most burned land, the official map did better.
- **The best neural network did about as well as decision trees,** not clearly better. Averaging all four models found the most burned area.

## How it works

Each 250 m square is described by its slope, land cover, tree species, greenness the May before, and how
often and how recently it has burned. The simpler models also use height, climate and population.

The models learned from the fires of 2002-2019, and I chose every setting within those years. Only then
did I test them on 2020-2025, once. Every map uses only what was known on January 1 of its year.

## What I learned

- **Bigger wasn't better.** The U-Net, which reads large pieces of the map at once, did worse than a
  network of 21,000 parameters that looks at one square and the few kilometers around it.
- **One good run can mislead.** The small network's first run reached 48%. Four more runs from different
  random starts brought the average down to 46%, so that is the figure I report.
- **More data can hurt.** With height, climate and population added, the U-Net got worse in the
  years I used for tuning, so both networks work without them.

## Limits

- The map shows where fire is more likely, not how much will burn or when.
- Mine is updated every January and the official map is not. Without the updates it still leads over
  2020-2025, with 46% against 37%, but in 2026 it would have been slightly behind, with 38% against 40%.
- I made the 2026 map in December 2026, after the fires, from data up to January 1. I saved it before comparing
  it with any of them. It did better than the official map against the EFFIS outlines, but against
  NASA's coarser burned areas the difference was too small to call.
- This is not a replacement for the official map, or a basis for safety decisions.
