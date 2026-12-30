---
title: 'Dublin Ground Model from 690 Million Laser Points'
summary: 'The ground of central Dublin separated from the buildings, trees and vehicles of an airborne laser survey. Against surveyed points its RMSE is 1.6 cm at five of six sites. At the sixth it is 9 cm off, which the average in the contractor’s report hides. Draw a line across the city to see its cross-section.'
date: 2026-12-30
featured: true
category: 'other'
fields: ['geodesy']
context: 'Personal project'
cardText: 'Personal project · Airborne laser points turned into a ground model and checked against a survey'
draft: false
tags: ['LiDAR', 'Point clouds', 'Terrain model', 'Quality control', 'Python', 'NumPy', 'SciPy', 'ArcGIS Pro', 'TypeScript', 'Leaflet']
image: '/images/dublin-laser-scan-wide.webp'
imageFull: '/images/dublin-laser-scan-full.webp'
imageAlt: 'Printed A4 sheet titled Dublin Ground Model: one square kilometer of central Dublin at 1:5,000, the ground colored from green at 2 m to brown at 14 m above sea level with contours every half meter, buildings, trees and vehicles in white relief and the Liffey in blue; red labels mark two survey sites, 9.2 cm above and 0.3 cm below the surveyed heights; a small map shows the area on Dublin Bay; in the side panel a legend, two cross-sections, a table of errors at six survey sites, a summary and the sources'
thumbnail: '/images/dublin-laser-scan-square.webp'
thumbnailAlt: 'Ground of central Dublin from laser points: green by the Liffey, brown toward the south, with buildings and trees in white relief and two cross-sections in a corner'
map: '/data/dublin-laser-scan.json'
mapComponent: 'laser-section'
mapCaption: 'Drag A and B to cut the city anywhere, then move over the section to read its heights. The first click on the map also turns on zooming with the wheel.'
dataSource:
  - label: 'Laefer, Abuwarda, Vo, Truong-Hong and Gharibi (2017), 2015 Aerial Laser and Photogrammetry Survey of Dublin City, New York University, CC BY 4.0 - laser points, surveyed points and the contractor’s report. I classified the points again and made the ground model.'
    href: 'https://doi.org/10.17609/N8MQ0N'
  - label: '© OpenStreetMap contributors - street names on the printed map'
    href: 'https://www.openstreetmap.org/copyright'
  - label: 'Copernicus DEM GLO-90 - relief of Dublin Bay on the printed map'
    href: 'https://dataspace.copernicus.eu/'
downloads:
  - label: 'Full-resolution sheet'
    href: '/downloads/dublin-laser-scan-map.jpg'
    note: 'JPEG · 7016 × 4961 · 7.3 MB'
  - label: 'Square map'
    href: '/downloads/dublin-laser-scan-map-square.jpg'
    note: 'JPEG · 4724 × 4724 · 5.6 MB'
  - label: 'Ground model'
    href: '/downloads/dublin-laser-scan-ground.tif'
    note: 'GeoTIFF · 0.5 m, Irish Grid (EPSG:29903), meters above Malin Head · 2.8 MB'
---

In March 2015 central Dublin was scanned with a laser from the air, and the points are free to use. I wanted to
get from the raw points to a ground model I could trust, and to check it against heights measured on the street.

## What I found

| Survey site | Points | Mean (cm) | RMSE (cm) | Contractor’s mean (cm) |
| --- | --- | --- | --- | --- |
| West | 105 | -0.7 | 0.9 | -2.7 |
| Southwest | 127 | -0.2 | 1.4 | -1.2 |
| North | 134 | -1.8 | 2.2 | -2.4 |
| Southeast, Kildare Street | 116 | -0.3 | 0.8 | -2.7 |
| East | 101 | -1.3 | 2.2 | -2.2 |
| **Center, St Andrew Street** | **149** | **+9.2** | **9.2** | **+6.5** |

The mean is how far the laser ground lies above (+) or below (-) the surveyed heights.

- **One site doesn’t fit.** On St Andrew Street the laser is 9 cm higher than the survey, on all eight flight
  lines that cross it. I don’t know whether the laser or the surveyed heights are off, so I left both as they are.
- **The average hides it.** The contractor reported a mean error of -0.6 cm over all points. The high site and
  the low ones cancel out.
- **The delivered ground class isn’t the ground.** A third to 60% of its points, depending on the tile, are more
  than 2.5 m above the street, so it includes roofs.

## How it works

I took the lowest height in each 25 cm square that at least three points agree on, which leaves out stray echoes
below the street. A filter then removes what stands above its surroundings: first cars, then trees and
buildings. The river, the bridges and leftover pieces of roof are handled separately.

The ground height is the average of the points close to that lowest height. I compared it with the 732 surveyed
points, out of 817, that fall on ground in the model.

## Limits

- I set the rules on one site and changed two of them after seeing the others, so the check isn’t fully independent.
- Raised beds and other low, flat areas up to about 1 m high can still count as ground.
- Under buildings there is no ground height. The model leaves those areas empty.
