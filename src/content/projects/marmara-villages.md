---
title: 'Marmara Village Explorer: 4,021 Villages, 1967 and 1973'
summary: 'An open dataset of 4,021 villages around the Sea of Marmara, put into plain words on an interactive map. Pick a service, a province or a village and see what the surveys of 1967 and 1973 recorded, how the question was asked, and where the answer is missing rather than “no”.'
date: 2026-12-22
featured: true
category: 'other'
fields: ['society', 'culture']
context: 'Personal project'
cardText: 'Personal project · Pick a village and see what two surveys recorded about its schools, roads, water and telephones'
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
  - label: 'World Bank (1968) - Keban Transmission Line Project, map IBRD-2277R2: power lines and plants, traced'
    href: 'https://documents1.worldbank.org/curated/en/641231468316955240/pdf/multi0page.pdf'
  - label: 'Wikidata, CC0 - town positions'
    href: 'https://www.wikidata.org/'
  - label: 'EMODnet Bathymetry Consortium (2024) - DTM 2024: depths'
    href: 'https://doi.org/10.12770/cf51df64-56f9-4a99-b1aa-36b8d7b743a1'
  - label: 'Copernicus DEM GLO-90 - elevation and lake outlines'
    href: 'https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM'
  - label: 'GEBCO Compilation Group (2026) - GEBCO_2026 Grid: depths and elevation in the north and east'
    href: 'https://doi.org/10.5285/4f68d5c7-45eb-f999-e063-7086abc036fa'
  - label: 'HydroLAKES v1.0 (Messager et al. 2016), CC BY 4.0 - which lakes are natural'
    href: 'https://www.hydrosheds.org/products/hydrolakes'
  - label: 'EuroGeographics, via Eurostat GISCO - coast and borders'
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
villages: population, schools, roads, drinking water, telephones. Özlem Altınkaya Genel of
the University of Groningen transcribed them for the Marmara Region and published them as
open data.

The dataset comes as a map file and a table of codes, with Turkish field names. The explorer
turns the codes into words, so anyone curious about a village can read its record in the
browser. It is an independent project, not connected to the author or the university.

## A blank is not a “no”

The explorer keeps three answers apart: yes, no, and not recorded. In Çanakkale, 95% of the
villages with an answer had a telephone, but only 43 of its 569 villages have an answer.
The rest are drawn as empty circles, and the province is left out of the overall figure.

## The same column, different questions

Drinking water has almost no blanks, and still cannot be compared directly. Bursa, Edirne
and Kırklareli counted only water supplies *built by the state*. Bilecik recorded a *new
installation*. The rest asked simply about drinking water. Leaving out the unclear answers,
33% of the villages in the first three provinces have a “yes”, against 70% in the others,
and part of that gap may be the wording.

The explorer shows each province's own question under its name, in Turkish and English, next
to its bar.

## Made to be reused

- **The field guide** under the map gives each field's meaning, what to be careful about,
  how many villages have a value, and its name in the original file.
- **Every view has its own address.** The link holds the field, the filters and the village,
  so a footnote can point to exactly what the reader should see.
- **Downloads are in words.** The table has “yes”, “no” and “Farmland” instead of codes, the
  original village numbers to join it back, and the citation inside the file.
- **There is no server or database behind it.** The browser reads two small files, so there
  is little to maintain once a project ends.

## Electrification of Marmara

Of the 3,890 villages with an answer, 17% had electricity. The share rises with
population, from 6% of the villages under 250 people to 56% of those with 2,000 or more. It
rises even more with the neighbors: from 2% where none of the five nearest villages had
electricity to 87% where all five did.

Could that be chance? To find out, I dealt the same answers out again at random, 999 times,
each time only among villages of the same province and of similar size and height. The
random maps never had more than 1,296 pairs of electrified neighbors. The real one has
1,965. That shows a pattern, not its cause.

The power lines on the sheet are background, not part of the test. I traced them from a
World Bank map of September 1968 and fitted them to 28 towns, typically within 3 km. The
section from İstanbul to İzmit is my inference, because a planned line covers it on the
original.

## Limits

- The dataset does not say which of the two years each province's figures come from, and it
  fills some missing populations from the statistics of 1970 and 1975.
- I corrected nothing. Five positions and 65 household sizes look doubtful, and the
  village's record says why.
- The outlines are built-up areas from 1:200,000 maps, not legal boundaries.
- İstanbul's villages were not in the surveys.
- The lakes on the sheet have their modern outlines. Reservoirs are left out, because many
  were built later.
