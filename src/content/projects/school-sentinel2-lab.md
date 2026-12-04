---
title: 'Sentinel-2 into the Greek Grid: Two Tiles, Georeferenced and Classified'
summary: 'Two Sentinel-2 tiles from October 2023 georeferenced to EGSA87 on 20 control points from the Hellenic Cadastre each, then two areas classified. Rechecked in 2026: the exact transformation, with no control points at all, lands the check points just as well, and the classes I called roads cover half of one village.'
date: 2024-02-11
created: 2026-12-04
category: 'school'
fields: ['remote-sensing', 'geodesy']
context: 'Coursework · Applications of Geoinformatics · Aristotle University of Thessaloniki'
tags: ['Remote sensing', 'Sentinel-2', 'Georeferencing', 'Greek Grid', 'EGSA87', 'Hellenic Cadastre', 'Supervised classification', 'NDVI', 'ERDAS IMAGINE', 'Python']
image: '/images/sentinel2-lab-wide.webp'
imageFull: '/images/sentinel2-lab-full.webp'
imageAlt: 'A4 sheet titled Sentinel-2 in the Greek Grid: two tiles from October 2023, georeferenced and classified. Two square satellite tiles, slightly rotated: Central Macedonia, brown plains with lakes and the Thermaic Gulf, and Thessaly, green mountains with a reservoir and the Pagasetic Gulf. On each, red triangles mark the 20 control points and blue dots the 12 check points, with white lines showing each error drawn 1,000 times longer, and a small yellow square marks the area classified. Below, a table headed Checked in 2026: check points land within 7.2 and 7.8 m with the polynomial and within 7.3 and 7.2 m with the exact transformation; the polynomial departs from the exact transformation by up to 25 m. On the right, two 2 by 2 km areas, each as an image and as a classified map with its legend: Krestona, a village of brown ploughed fields crossed by a railway, and Karpochori, a grid-plan village among green and dark fields, where the pale aqua of Road 2 covers most of the fields.'
thumbnail: '/images/sentinel2-lab-square.webp'
thumbnailAlt: 'A village with a grid of streets among fields, as a satellite image on one side of a diagonal and as a classified map in yellow, orange, green and aqua on the other'
dataSource:
  - label: 'Sentinel-2A Level-2A, tiles 34TFL (5 October 2023) and 34SEJ (15 October 2023), bands 2, 3, 4 and 8 at 10 m: Copernicus. Contains modified Copernicus Sentinel data 2023.'
  - label: 'Control and check points: read from the Hellenic Cadastre''s map viewer, in EGSA87'
downloads:
  - label: 'Full-resolution sheet'
    href: '/downloads/sentinel2-lab-sheet.jpg'
    note: 'JPEG · 3507 × 2480 · 1.8 MB'
  - label: 'Control and check points, with the polynomial''s and the exact transformation''s errors'
    href: '/downloads/sentinel2-lab-georef-points.csv'
    note: 'CSV · 6 kB'
  - label: 'Classes: share of each area and NDVI'
    href: '/downloads/sentinel2-lab-classes.csv'
    note: 'CSV · 1 kB'
  - label: 'Krestona, classified'
    href: '/downloads/sentinel2-lab-classified-kristona.tif'
    note: 'GeoTIFF · EGSA87 · 10 m · 13 kB'
  - label: 'Karpochori, classified'
    href: '/downloads/sentinel2-lab-classified-karpoxori.tif'
    note: 'GeoTIFF · EGSA87 · 10 m · 13 kB'
links:
  - label: 'A house front from six phone photos (same course)'
    href: '/projects/school-facade-photogrammetry'
  - label: 'QuickBird over Kalampaki: orthorectification and pan-sharpening'
    href: '/projects/school-satellite-imagery-lab'
---

Sentinel-2 delivers its images in UTM zone 34N on WGS84. Greek maps, and the
Hellenic Cadastre, are in the Greek Grid (EGSA87). The brief: pick two
Sentinel-2 tiles, one from northern Greece and one from anywhere else, and
bring each whole tile into EGSA87 with a first- or second-order polynomial,
on at least 20 control points read from the Cadastre's map viewer, to a total
error of 10 m or less. Then check it on at least 12 more points, with the mean
and standard deviation of the errors in X and Y, and classify a 5 × 5 km area
of each tile. All in ERDAS IMAGINE.

## The work, 2023-2024

I took two Sentinel-2A tiles from October 2023: 34TFL over Central
Macedonia, from Kilkis down to the Thermaic Gulf, and 34SEJ over Thessaly,
from Karditsa to the Pagasetic Gulf. I stacked the four 10 m bands (blue,
green, red, near-infrared), read 20 control points per tile off the
Cadastre's viewer, spread over the tile, and
fitted a first-order polynomial. ERDAS reported a total error of 4.3 m for
Central Macedonia and 6.5 m for Thessaly, well inside the limit. Twelve check
points per tile, held out of the fit, landed within 7.2 and 7.8 m of the
Cadastre (RMSE). That is under one 10 m pixel.

My report listed the check points but not their means and standard
deviations, which the brief asked for. They are on the sheet now: the mean
errors are small (−2.7 / −0.4 m and +0.4 / +1.1 m in X / Y), so neither tile
is shifted as a whole, and the spread is 4 to 6 m in each direction.

## The 2026 check: the exact transformation

UTM 34N to EGSA87 is not something that has to be estimated from points. It
is a known datum shift and a change of projection, and PROJ does it exactly.
So, in Python, I read ERDAS's control-point files, refitted the polynomial
(it reproduces ERDAS's totals to within 3 mm), and ran the same check points
through the exact transformation instead, with no control points at all.

<figure>
  <img src="/images/sentinel2-lab-checks.webp" width="1326" height="732" loading="lazy" alt="Two scatter plots, one per tile, of the 12 check-point errors east and north, with rings at 5, 10 and 15 m. Orange circles are the 2024 polynomial on 20 control points, blue dots the exact transformation with no control points. Both clouds spread about as widely, almost all within 10 m. RMSE: Central Macedonia 7.2 m polynomial, 7.3 m exact; Thessaly 7.8 m polynomial, 7.2 m exact." />
  <figcaption>The same 12 check points per tile, through my polynomial and through the exact transformation. Twenty control points bought nothing.</figcaption>
</figure>

They come out the same: 7.3 m against 7.2 in Central Macedonia, 7.2 m
against 7.8 in Thessaly. The 7 m that is left is not the transformation. It
is how well a point can be picked on a 10 m pixel and matched to a point on
the Cadastre's map.

Between the points, the polynomial does worse. A first-order polynomial can
only shift, rotate, scale and shear the image, and a change of projection
over a 110 km tile also bends it a little. Away from the control points my
polynomial departs from the exact transformation by up to 25 m, at the
corners of the tiles. Even the best possible first-order fit cannot get
closer than 19 m. A second-order polynomial, which the brief allowed, follows
the exact transformation to within 5 cm.

<figure>
  <img src="/images/sentinel2-lab-drift.webp" width="1199" height="568" loading="lazy" alt="Two contour maps, one per 110 km tile, of how far the 2024 polynomial lies from the exact transformation, from pale yellow under 5 m to dark red over 20 m. In both, the difference is under 5 m in patches inside the tile and climbs to 20-25 m at the corners. Red triangles mark the 20 control points." />
  <figcaption>The polynomial against the exact transformation across each tile. Within 5 m among the control points, up to 25 m at the corners.</figcaption>
</figure>

So the better answer to the brief, with the same 20 points, was the second
order. The best answer was no fit at all: transform exactly, and keep the
Cadastre's points as checks.

## The classification

I classified two 2 × 2 km areas, not the 5 × 5 km the brief asked for:
around Krestona in Kilkis and Karpochori in Karditsa. Supervised
classification in ERDAS, nine classes each from training areas I drew:
vegetation, two kinds of road, four kinds of farmland, and two more: metal
roofs and railway at Krestona, solar panels and roof tiles at Karpochori. The report shows the maps but no
accuracy figures, though the brief asked for them.

Without ground truth for October 2023, one test I can still run is physical.
A road or a roof has no green leaves, so its NDVI, the normalized difference
of near-infrared and red, is low, below about 0.25. Fields in leaf are much
higher. (Sentinel-2 images processed since January 2022 carry an offset of
1,000 in every band, which has to come off first; otherwise every NDVI comes
out too low.)

<figure>
  <img src="/images/sentinel2-lab-ndvi.webp" width="1600" height="640" loading="lazy" alt="Two charts, one per area, of the NDVI of the pixels in each of the nine classes, as a bar from the 10th to the 90th percentile with a dot at the mean, and the share of the area on the right. A gray band from 0 to 0.25 is labeled bare: roads, roofs, ploughed soil. Krestona: almost every class sits between 0.1 and 0.4; Road 2 covers 19% with a mean of 0.24. Karpochori: Vegetation and Farmland 1 near 0.76; Road 1 covers 16% with a mean of 0.37, and Road 2 covers 34% with a mean of 0.57, well outside the bare band." />
  <figcaption>NDVI of each class. In Karpochori, the two road classes cover half the area, and most of "Road 2" is green fields.</figcaption>
</figure>

**Karpochori** fails the test. "Road 2" covers a third of the area with a
mean NDVI of 0.57, and "Road 1" another 16% at 0.37: green fields, not
asphalt. On the map the pale aqua of the roads floods the fields around the
village. A road is narrower than a 10 m pixel, so road training areas likely took
in the fields on either side, and the classifier followed.

**Krestona** is harder to judge. On 5 October its fields were ploughed
and bare, so nearly every class, roads and farmland alike, sits between 0.1
and 0.4. The classes there are separated by soil color more than by cover,
and NDVI cannot say whether "Road 2", 19% of the area, is road.

## What was mine

The course set the brief. The choice of tiles and areas, the control and
check points, the georeferencing and the classifications were mine, in ERDAS
IMAGINE, in January and February 2024. For this page, in 2026, I wrote
Python to read ERDAS's control-point files, compare the polynomial with the
exact transformation, compute the check-point statistics and the NDVI of each
class, and draw the sheet and figures.
