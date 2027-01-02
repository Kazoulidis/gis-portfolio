---
title: 'The Veins of Greece'
summary: 'An A2 sheet of all 13,584 settlements in Greece, each joined to a neighbor on the easiest way to Athens or Thessaloniki. A line thickens with the residents it carries, so villages become veins and cities become hearts.'
date: 2026-12-31
category: 'competitions'
fields: ['transport', 'society', 'cartography']
context: 'Entry for the 54th CaGIS Map Design Competition and the Atlas of Design, Volume 8'
cardText: 'CaGIS and Atlas of Design entry · All 13,584 settlements, joined by lines that thicken toward Athens or Thessaloniki'
tags: ['ArcGIS Pro', 'Python', 'Network analysis', 'Census', 'Cartography']
image: '/images/veins-of-greece-a2-wide.webp'
imageFull: '/images/veins-of-greece-a2-full.webp'
imageAlt: 'Printed A2 portrait sheet on cream paper: every settlement of Greece joined by lines that thicken toward two cities, red for Athens and blue for Thessaloniki, like two trees of veins over a faint relief of land and sea. Below, an explanation, a table of the two cities and a small map of the longest chain, from Crete to Athens.'
imageLabel: 'A2 sheet'
book:
  image: '/images/veins-of-greece-book-wide.webp'
  imageFull: '/images/veins-of-greece-book-full.webp'
  imageAlt: 'The same map as a landscape book page: red and blue branching lines on cream paper, thickening toward Athens and Thessaloniki, with the title, the legend and a short explanation on the left.'
  map: '/data/veins-of-greece-book.json'
  mapCaption: 'Click near any settlement to draw its chain. Names are spelled as in the ELSTAT file.'
card: '/images/veins-of-greece-card.jpg'
thumbnail: '/images/veins-of-greece-a2-square.webp'
thumbnailAlt: 'Red and blue branching lines on cream paper, thickening toward Athens and Thessaloniki'
downloads:
  - label: 'A2 sheet'
    href: '/downloads/veins-of-greece-a2.pdf'
    note: 'PDF · 420 × 594 mm · December 2026 · 3.6 MB'
  - label: 'Book page'
    href: '/downloads/veins-of-greece-book-page.pdf'
    note: 'PDF · 12 × 9 in · 2.4 MB'
map: '/data/veins-of-greece.json'
mapComponent: 'vein-sheet'
mapCaption: 'Click anywhere on the map to draw the chain from the nearest settlement. Kastellorizo lies east of the sheet, so its chain starts in the small box. Names are spelled as in the ELSTAT file.'
dataSource:
  - label: 'Hellenic Statistical Authority (ELSTAT) - 2021 census, residents by settlement'
    href: 'https://www.statistics.gr/en/2021-census-pop-hous'
  - label: 'Hellenic Statistical Authority (ELSTAT) - settlements and national boundary'
    href: 'https://www.statistics.gr/en/digital-cartographical-data'
  - label: 'Copernicus DEM GLO-90 - elevation (© DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018, provided under COPERNICUS by the European Union and ESA)'
    href: 'https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM'
  - label: 'EMODnet Bathymetry - digital terrain model (2024)'
    href: 'https://doi.org/10.12770/cf51df64-56f9-4a99-b1aa-36b8d7b743a1'
  - label: 'GEBCO 2026 Grid - relief north of 42° N'
    href: 'https://www.gebco.net'
  - label: 'Eurostat GISCO - NUTS, for the neighboring countries'
    href: 'https://ec.europa.eu/eurostat/web/gisco/geodata/statistical-units/territorial-units-statistics'
---

Every settlement in Greece is joined to a neighbor, that neighbor to the next,
and so on until the chain reaches Athens or Thessaloniki. Each line then carries
everyone living upstream of it. A hamlet is a hair-thin line, and the lines grow
as they gather villages and towns. At first glance you see two hearts, or a
respiratory system with its two lungs.

The first version was an A4 sheet for
[Day 9 of the 30 Day Map Challenge](/projects/30dmc-2026-day-09-urban-rural).
I redrew it at A2 in December 2026 for the CaGIS competition, and then as a
12 × 9 in page for the Atlas of Design competition.

## What changed at A2

- **One map, not a page of panels.** The map fills the sheet at 1:2,000,000,
  twice the scale of the first, and three short panels sit at its foot.
- **Paper colors.** The sheet is cream and Greece is barely darker, without an
  outline, so that the lines alone draw the country.
- **Old type.** The title is set in a revival of the Fell types, which the
  Oxford press has owned since the 17th century.
- **A faint sea.** The depth of the water and the relief of the neighbors are
  just strong enough to place the islands.

## How the lines are chosen

The lines are not roads. They are the cheapest chains through neighboring
settlements, with neighbors taken from a Delaunay triangulation. The cost of a
link is my own recipe:

- its length, plus 8 times the height climbed or dropped along it;
- all of that times 4 where the link crosses the sea;
- 50 m more for each meter over another country, so that chains stay inside
  Greece.

Links over 60 km are dropped, since they are side effects of the triangulation.
The one exception is the 117 km link that keeps Ro, by Kastellorizo, on the map.
Each settlement then takes the cheapest chain to either city, so the two trees
meet where the costs are equal. The result follows valleys and coasts, and takes
to the water only where it has to.

## Two hearts

| | To Athens | To Thessaloniki |
|---|---:|---:|
| Residents | 6,745,819 | 3,736,444 |
| Share of residents | 64% | 36% |
| Settlements | 8,555 | 5,029 |

The heaviest line is the last link into Athens, with 2,522,540 residents. The
inhabited settlement with the most links is Agkathia, in the east of Crete, home
to 123 people: 204 links and 677 km, along Crete, by Kythira, and past Mycenae
and ancient Corinth.

The split did not depend much on my numbers. I tried eight settings, from no
penalty for climbs or sea up to double the climb cost and twice the sea cost.
Athens took between 64.3% and 65.4% of residents in all of them, and Corfu,
Ioannina, Volos, Mytilene and Patras stayed on the same side each time.

## What this cannot show

- **Nobody travels these lines.** Links are between neighbors, and those over the
  sea are not ferry routes. Thickness counts where people live, not trips, and
  the choice of two cities is mine.
- **Thickness is not in proportion.** The line for 1 million residents is about
  three times as thick as the one for 100,000, not ten. In true proportion, the
  last links into Athens would swallow Attica. The palest lines carry nobody:
  1,033 settlements list no residents in 2021.
