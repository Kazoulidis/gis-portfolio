---
title: 'Seeing Olympus'
summary: 'Everywhere the summit of Mount Olympus can be seen from, from the mountains of Albania to a hill in Thrace 303 km away. Put a figure anywhere on the map, and your browser works out what it sees.'
date: 2026-11-05
category: 'competitions'
fields: ['terrain', 'geodesy', 'cartography']
context: 'Entry for the 54th CaGIS Map Design Competition · Interactive map published November 5, 2026'
cardText: 'CaGIS entry · Everywhere the summit of Mount Olympus can be seen from, up to 303 km away'
tags: ['ArcGIS Pro', 'Python', 'Viewshed', 'Leaflet', 'Copernicus', 'EMODnet']
image: '/images/seeing-olympus-a2-wide.webp'
imageFull: '/images/seeing-olympus-a2-full.webp'
imageAlt: 'A2 portrait sheet on a dark blue ground: northern Greece and its neighbors, with the land that can see Mount Olympus in gold and the sea that can see it in lighter blue, rings at 100, 200 and 300 km, and a dashed line from Papikio to the summit. Below, the mountain as seen from Thessaloniki, Kaimaktsalan, Athos, Vihren and Papikio, each with its line of sight from the side over the curve of the Earth.'
imageLabel: 'A2 sheet'
book:
  image: '/images/seeing-olympus-book-wide.webp'
  imageFull: '/images/seeing-olympus-book-full.webp'
  imageAlt: 'The same map as a landscape book page: the title, a short text and the legend on the left, the gold and blue map on the right, and the five views with their lines of sight along the bottom.'
  map: '/data/seeing-olympus-book.json'
  mapCaption: 'Click or drag anywhere on the map to look toward Olympus from there. The answer is computed in your browser from a 300 m terrain model, so its heights differ a little from the printed ones, and near the edge of a gold patch it can disagree with the map, which comes from a much finer one.'
card: '/images/seeing-olympus-card.jpg'
thumbnail: '/images/seeing-olympus-square.webp'
thumbnailAlt: 'Dark blue relief of northern Greece with the land that can see Mount Olympus in gold'
downloads:
  - label: 'A2 sheet'
    href: '/downloads/seeing-olympus-a2.pdf'
    note: 'PDF · 420 × 594 mm · 6.4 MB'
  - label: 'Book page'
    href: '/downloads/seeing-olympus-book-page.pdf'
    note: 'PDF · 12 × 9 in. · 2.8 MB'
map: '/data/30dmc-2026-day-05-meta.json'
mapComponent: 'olympus-views'
mapCaption: 'Drag the figure, click the map or pick a place. The view and the sightline are computed in your browser from a 300 m terrain model, so near the edge of a colored patch they can disagree with the colored layer, which comes from a 30 m model.'
dataSource:
  - label: 'Copernicus DEM GLO-30 and GLO-90 - elevation (© DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018, provided under COPERNICUS by the European Union and ESA)'
    href: 'https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM'
  - label: 'EMODnet Bathymetry - digital terrain model (2024)'
    href: 'https://doi.org/10.12770/cf51df64-56f9-4a99-b1aa-36b8d7b743a1'
  - label: 'Hellenic Statistical Authority (ELSTAT) - Greek boundaries'
    href: 'https://www.statistics.gr/en/digital-cartographical-data'
  - label: '© EuroGeographics, via Eurostat GISCO - boundaries of the neighboring countries'
    href: 'https://ec.europa.eu/eurostat/web/gisco/geodata/statistical-units/territorial-units-statistics'
  - label: '© OpenStreetMap contributors - names and positions of the summits (ODbL)'
    href: 'https://www.openstreetmap.org/copyright'
---

If you can see the top of a mountain, the top of the mountain can see you. So one
calculation, made from Mytikas, the 2,918 m summit of Olympus, finds every place
with a clear line to it.

Drag the figure to your own town to see whether Olympus is in view, how much of it
shows, and what stands in the way if it does not.

## Three versions

- **The interactive map** is the competition entry. I published it on
  November 5, 2026, for
  [Day 5 of the 30 Day Map Challenge](/projects/30dmc-2026-day-05-sight).
- **The A2 sheet** and **the book page** were drawn from it afterwards. The figure
  can be dragged on them too.

This map is entered only for the CaGIS competition. The Atlas of Design takes two
maps from each person, and mine are
[The Veins of Greece](/projects/veins-of-greece) and
[A Map You Can Hear](/projects/a-map-you-can-hear).

## The view from five places

| From | Distance | The curve drops | In view |
|---|---:|---:|---:|
| Thessaloniki, the White Tower | 78 km | 410 m | top 2,580 m |
| Kaimaktsalan | 106 km | 750 m | top 1,330 m |
| Athos | 168 km | 1.9 km | top 2,800 m |
| Vihren, Bulgaria | 206 km | 2.9 km | top 1,430 m |
| Papikio, in the Rhodope | 279 km | 5.2 km | top 740 m |

Distance is not all that matters. Athos is farther than Kaimaktsalan but sees more
of the mountain, because there is almost only sea between the two.

## How it was made

- **The line of sight** allows for the curve of the Earth and for the slight
  bending of light around it, for eyes 1.7 m above the ground.
- **The interactive map** computes the view and the sightline in the browser. Its
  colored layer is the one from November, made with GDAL, which approximates over
  long distances: about 13,300 km² of land.
- **For the sheets**, I computed every line of sight exactly: about 14,300 km². The
  52 places I compared gave the same answer both ways.

## What this cannot show

- **Haze.** These are the places with a clear line. On most days the air hides
  Olympus sooner.
- **Single points in a town.** The terrain model includes buildings and trees.
