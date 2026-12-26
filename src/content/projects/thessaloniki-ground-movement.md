---
title: 'Ground Movement at Thessaloniki from Satellite Radar'
summary: 'Vertical ground movement from 1,812 pairs of Sentinel-1 radar images, 2016 to 2023. The airport sank about 12 mm a year over that time, while Kalochori, which was sinking too, stopped around 2020. Click the map to see the history of any point.'
date: 2026-12-24
featured: true
category: 'other'
fields: ['remote-sensing', 'geodesy', 'hazards']
context: 'Personal project'
cardText: 'Personal project · From 2016 to 2023 the airport sank about 12 mm a year, seen from Sentinel-1'
draft: false
tags: ['InSAR', 'Sentinel-1', 'Time series', 'GNSS', 'Error analysis', 'Python', 'NumPy', 'SciPy', 'ArcGIS Pro', 'TypeScript', 'Leaflet']
image: '/images/thessaloniki-ground-movement-wide.webp'
imageFull: '/images/thessaloniki-ground-movement-full.webp'
imageAlt: 'Printed A4 sheet titled Ground Movement: Thessaloniki and its gulf at 1:150,000 in the Greek Grid, vertical movement in 2016-2019 in 100 m cells, orange where the ground sinks and purple where it rises; the darkest orange lies around and east of the airport, with more at Kalochori and Sindos, purple at Oreokastro, and white land without a result, with a brown line around the research area; in the side panel two small maps of 2020-2023 with Kalochori now pale purple and the airport still dark orange, a chart of vertical position with the airport falling to almost 90 mm below its start, a table of rates, a summary and the sources'
thumbnail: '/images/thessaloniki-ground-movement-square.webp'
thumbnailAlt: 'Vertical ground movement around the gulf of Thessaloniki in 2016-2019: orange around the airport, Kalochori and Sindos, purple at Oreokastro'
map: '/data/thessaloniki-ground-movement.json'
mapComponent: 'ground-movement'
mapCaption: 'Each cell is about 100 m across. Click one to see its movement since 2016, or pick a place above the map. The brown line is the research area.'
dataSource:
  - label: 'Lazecky, M.; Maghsoudi, Y. (2022) - LiCSAR interferometry products, NERC EDS Centre for Environmental Data Analysis, Open Government Licence v3. LiCSAR contains modified Copernicus Sentinel data 2015-2024 analysed by the Centre for the Observation and Modelling of Earthquakes, Volcanoes and Tectonics (COMET). LiCSAR uses JASMIN, the UK’s collaborative data analysis environment'
    href: 'https://catalogue.ceda.ac.uk/uuid/52cda2e0e6c04272ae15ac836c1e8493'
  - label: 'Nevada Geodetic Laboratory - vertical rates of GNSS stations THS1 and AUT1 (MIDAS)'
    href: 'https://geodesy.unr.edu/'
  - label: 'Svigkas et al. (2020) - published rates for 2015-2019, Remote Sensing 12, 2396'
    href: 'https://doi.org/10.3390/rs12152396'
  - label: 'Kalaitzis et al. (2023) - leveling at Sindos, 2018-2020, ISPRS International Journal of Geo-Information 12, 54'
    href: 'https://doi.org/10.3390/ijgi12020054'
  - label: 'EMODnet Bathymetry Consortium (2024) - DTM 2024: depths'
    href: 'https://doi.org/10.12770/cf51df64-56f9-4a99-b1aa-36b8d7b743a1'
  - label: 'Copernicus DEM GLO-30 - relief; Copernicus Sentinel-2, October 2026 - the runways, traced'
    href: 'https://dataspace.copernicus.eu/'
  - label: 'ELSTAT - coast'
    href: 'https://www.statistics.gr/'
downloads:
  - label: 'Full-resolution sheet'
    href: '/downloads/thessaloniki-ground-movement-map.jpg'
    note: 'JPEG · 7016 × 4961 · 3.2 MB'
  - label: 'Square map'
    href: '/downloads/thessaloniki-ground-movement-map-square.jpg'
    note: 'JPEG · 4724 × 4724 · 1.5 MB'
  - label: 'Vertical rate of every cell'
    href: '/downloads/thessaloniki-ground-movement-rates.csv'
    note: 'CSV · 27,069 cells · 1.3 MB'
---

A radar satellite that passes over the same ground every few days can tell when the ground has
moved by a few millimeters. I used eight years of Sentinel-1 images to see how the land around
the gulf of Thessaloniki is moving, and whether the sinking reported for 2015-2019 has continued.

## What I found

| Vertical movement, mm a year | 2016-2019 | 2020-2023 |
| --- | --- | --- |
| Airport, runway crossing | **−12.0** ± 0.5 | **−11.7** ± 0.4 |
| Airport, terminal | **−11.0** ± 0.5 | **−11.3** ± 0.5 |
| Kalochori | **−7.4** ± 0.4 | **+2.2** ± 0.4 |
| Sindos | **−4.0** ± 0.5 | **+1.7** ± 0.6 |
| Oreokastro | **+2.1** ± 0.3 | **+1.5** ± 0.6 |

- **The airport has not slowed down.** Around the runway crossing the ground sank about 8 cm between
  the summers of 2016 and 2023.
- **Kalochori and Sindos stopped sinking around 2020.** Since then they have been steady or rising slightly.
- **Oreokastro is still rising,** as earlier studies found.

## How it was measured

COMET, a British research center, had already turned the images into pairs that show the change
between two dates. From 1,812 of those pairs I worked out the position of each 100 m cell on every
date, then its yearly rate.

A satellite only sees movement towards or away from itself. So I processed two tracks separately, one
looking from the east and one from the west, and combined them to separate vertical from sideways
movement. They share no images, and both show the airport sinking and Kalochori stopping. The research area
is the ground that both tracks cover.

## A sinking that was not real

My first result showed the farmland west of the city sinking, in places by several centimeters a
year. It was false. Crops and soil change between passes, and in pairs a few days apart that adds a small error in
the same direction every time. Added up over years, it looks like sinking.

![Two maps of the same area and years. With all the links, most farmland is dark orange, as if sinking 15 mm a year or more. With only the long links, the farmland is empty and the city, Kalochori, the airport and Oreokastro remain](/images/thessaloniki-ground-movement-false-sinking.webp)

I kept only pairs more than 150 days apart on one track and 60 on the other. That left most
farmland without a result, which is better than a wrong one.

## How it compares

- **GNSS:** station AUT1 has sunk 1.5 ± 0.5 mm a year since 2005. The radar gives 1.4 ± 0.2 there.
- **The airport:** a study of 2015-2019 found up to 12 mm a year at the runway crossing, seen along the
  satellite's line of sight. Mine reaches 12.7, leaving out the most extreme 2% of cells.
- **Kalochori:** the same study found up to 10 mm a year. Counted the same way as at the airport, mine
  reaches only 6.8, possibly because a 100 m cell averages out the peaks.
- **Sindos:** leveling on the ground found up to 15 mm of sinking between June 2018 and June 2019, and
  mostly stable ground in the year after.

## Limits

- Every rate is relative to GNSS station THS1 in the city, whose own vertical rate is known only to about
  1.3 mm a year. That leaves the small rise at Kalochori uncertain, but not the change from sinking to
  not sinking.
- Small patches surrounded by empty land are less certain. The map says so when you click one.
- I don't know why Kalochori stopped. The 2020 study links the movement there to groundwater, but I
  had no well measurements after 2019 to test that.
- COMET did the first radar processing. The time series, the two-track combination and the checks are mine.
- This is not an engineering assessment of the runways or of any building.
