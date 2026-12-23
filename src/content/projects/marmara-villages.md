---
title: 'Marmara Village Explorer: 4,021 Villages, 1967 and 1973'
summary: 'An open dataset of village surveys from northwest Türkiye, made explorable for people who do not use GIS. Pick a service, a province or a single village and read what the survey recorded, how the question was asked, and where the answer is missing rather than “no”.'
date: 2026-12-22
category: 'misc'
fields: ['society', 'culture']
context: 'Personal project'
draft: false
tags: ['Historical GIS', 'Georeferencing', 'FAIR data', 'Data documentation', 'Spatial statistics', 'Python', 'GeoPandas', 'ArcGIS Pro', 'TypeScript', 'Leaflet']
image: '/images/marmara-villages-wide.webp'
imageFull: '/images/marmara-villages-full.webp'
imageAlt: 'Printed A4 sheet titled Electrification of Marmara: the villages around the Sea of Marmara at 1:2,400,000 over seafloor depths and faint relief, the area of the dataset in cream and the land outside it in white, 667 with electricity in orange and joined to their electrified neighbors by thin lines, 3,223 without in gray, 131 not recorded as empty circles, with the power lines and plants of September 1968 in black; the orange ones sit in tight clusters around Adapazarı and İzmit, the gulf of Edremit, Balıkesir and the southern shore, many of them along the lines; in the side panel a bar chart rising from 2% to 87% with the number of electrified neighbors, a bar chart rising from 6% of the villages under 250 people to 56% of those with 2,000 or more, a table of both together, a summary, the sources and a locator of Türkiye'
thumbnail: '/images/marmara-villages-square.webp'
thumbnailAlt: 'Villages around the Sea of Marmara over seafloor depths and faint relief, those with electricity in orange and joined to their electrified neighbors in tight clusters, those without in gray, and the power lines of 1968 in black'
map: '/data/marmara-villages.json'
mapComponent: 'marmara-villages'
mapCaption: 'Each dot is a village. Click one, or a province in the list, for more; zoom in to see the settlement outlines. The background map is a modern one.'
dataSource:
  - label: 'Altınkaya Genel, Ö. (2026) - Village Survey and Boundary Dataset for the Marmara Region, Türkiye (1967-1973 Provincial Annuals; 1980 Soviet Military Maps), v1.0, Zenodo, CC BY 4.0'
    href: 'https://doi.org/10.5281/zenodo.18416346'
  - label: 'World Bank (1968) - Keban Transmission Line Project, appraisal report, map IBRD-2277R2: power lines and plants on the sheet, traced and refitted'
    href: 'https://documents1.worldbank.org/curated/en/641231468316955240/pdf/multi0page.pdf'
  - label: 'Wikidata, CC0 - town positions used to fit the 1968 map'
    href: 'https://www.wikidata.org/'
  - label: 'EMODnet Bathymetry Consortium (2024) - Digital Bathymetry (DTM 2024): depths on the sheet'
    href: 'https://doi.org/10.12770/cf51df64-56f9-4a99-b1aa-36b8d7b743a1'
  - label: 'Copernicus DEM GLO-90 - elevation on the sheet'
    href: 'https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM'
  - label: 'GEBCO Bathymetric Compilation Group 2026 - The GEBCO_2026 Grid: depths and elevation east of 30° E and north of 42° N on the sheet'
    href: 'https://doi.org/10.5285/4f68d5c7-45eb-f999-e063-7086abc036fa'
  - label: 'HydroLAKES v1.0 (Messager et al. 2016), CC BY 4.0 - which lakes are natural; their outlines on the sheet come from the elevation data'
    href: 'https://www.hydrosheds.org/products/hydrolakes'
  - label: 'EuroGeographics, via Eurostat GISCO - coast and borders on the sheet'
    href: 'https://ec.europa.eu/eurostat/web/gisco'
downloads:
  - label: 'Full-resolution sheet'
    href: '/downloads/marmara-villages-map.jpg'
    note: 'JPEG · 7016 × 4961 · 4.9 MB'
  - label: 'Square map'
    href: '/downloads/marmara-villages-map-square.jpg'
    note: 'JPEG · 4724 × 4724 · 3.4 MB'
  - label: 'Electricity and neighbors, one row per village'
    href: '/downloads/marmara-villages-neighbors.csv'
    note: 'CSV · 215 kB'
---

In 1967 and 1973 the provinces of Türkiye published yearbooks with a table of their
villages: how many people, how many households, and whether there was a school, a road,
drinking water or a telephone. Özlem Altınkaya Genel of the University of Groningen
transcribed those tables for the Marmara Region, traced the settlements from Soviet maps
of about 1980, and published the result as open data with full documentation.

To use it, you need to open a GeoPackage or a table of codes. I wanted to see what it
would take for someone with neither GIS nor Turkish to read it. This is an independent
project, not connected to the author or the university.

## A blank is not a “no”

The most useful thing the explorer does is keep three answers apart: yes, no, and not
recorded.

Take telephones. Average the column by province and Çanakkale looks far ahead of
everyone, with a telephone in 95% of its villages, when no other province passes 45%.
But only 43 of its 569 villages have an answer at all. The codebook explains why: in the
Çanakkale tables an empty cell was read as unknown, while elsewhere a “no” was marked
with a dash, or the empty cell itself was read as one. So the explorer draws the blanks
as empty circles, leaves Çanakkale out of the overall figure, and says so.

## The same column, different questions

Drinking water has almost no blanks, and still cannot be compared directly. Bursa, Edirne
and Kırklareli counted only water supplies *built by the state*. Bilecik recorded a *new
installation*. The rest asked simply about drinking water. Leaving out the unclear
answers, 33% of the villages in the first three provinces have a “yes”, against 70% in
the others, and part of that gap is the wording.

The codebook lists these differences in a table. The explorer puts them where they are
needed: under each province's name, in Turkish and English, next to its bar.

## Electrification of Marmara

Electricity was asked the same way everywhere and has few gaps, so it is the view the map
opens on and the subject of the sheet above. Of the 3,890 villages with an answer, 17%
had electricity: 56% of those with 2,000 people or more, 6% of those with fewer than 250.

Size is not the strongest pattern, though. The neighbors are. I counted, for every
village, how many of its five nearest had electricity. Where none did, 2% of the villages
had electricity; where all five did, 87%. A village of **under 250 people** with at least three
electrified neighbors had electricity in 47% of cases, and a village of **1,000 to 1,999
people** with none in 4%.

Villages near each other also share a province, a size and a height, so that could be the
real reason. To test it, I shuffled the answers 999 times, only among villages of the same
province and of similar size and height, and counted the pairs of electrified neighbors
each time. The shuffles gave 1,106 to 1,296 pairs. The yearbooks give 1,965.

This is a snapshot, so it shows a pattern and not its cause. A power line that serves one
village on its way to the next would leave this trace, and so would roads, factories or
land that the test does not include. The dataset also does not say which of the two years
each province's figures come from, so a difference between provinces can be a difference
of up to six years. Some populations were missing from the yearbooks, and the dataset
fills them from the national statistics of 1970 and 1975 without marking which.

### The grid of 1968

The dataset has no power lines, so I looked for a map of the time. A World Bank report of
October 1968, on a new line to İstanbul, has one of the grid in September of that year. I
traced its lines and plants and fitted them to the known positions of 28 towns. Leaving
each town out in turn typically puts it 2.7 km off, and 6.6 km at worst. The section
from İstanbul to İzmit is my inference: on the original, a planned line covers it.

On the sheet the lines are background, and none of the figures here use them. The
surveys are from 1967 and 1973, and lines were being built in between. The map also only has the main lines, not
the local ones that reached the villages.

## Values to check

I changed nothing in the data, but the preparation script flags values that look
doubtful, and the village's record says why:

- **Five positions** lie inside another province, more than 50 km from the rest of their
  district. They may have been matched to a village of the same name.
- **65 villages** have an unusual number of people per household: under 2, over 15, or no
  households at all.

These are questions for the original yearbooks, not corrections.

## Made to be reused

- **Every view has its own address.** The link holds the field, the filters and the
  village, so a note or a footnote can point to exactly what the reader should see.
- **Downloads are in words.** The table for the villages on the map comes with “yes”,
  “no” and “Farmland” instead of codes, the original village numbers to join it back, and
  the citation inside the file.
- **The field guide** gives each field's meaning, its catch, how many villages have a
  value, and its name in the original file.
- **There is no server or database behind it.** A Python script turns the GeoPackage and
  the table into two small files, and the browser does the rest, so there is little to
  maintain once a project ends.

## Limits

The outlines are the built-up areas on 1:200,000 maps, good to about 150-300 m; they are
not village boundaries in the legal sense. Most village names are spelled without Turkish
letters, as in the dataset, so the search ignores accents. İstanbul's villages were not
in the surveys and only have a population and their surroundings.

The sheet shows the large natural lakes with their modern outlines. Reservoirs are left
out, because many were built after the surveys.
