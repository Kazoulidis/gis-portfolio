---
title: 'Philippi, 1994: Aerial Triangulation to Orthophoto'
summary: 'Three aerial photographs of the plain of Philippi from 1994, adjusted as one block in ERDAS IMAGINE Photogrammetry into a terrain model and an orthophoto mosaic. Three ground points held out of the solution check it: within 0.21 m in position and 0.66 m in height.'
date: 2022-07-15
created: 2026-12-04
category: 'school'
fields: ['photogrammetry', 'geodesy', 'terrain']
context: 'Coursework · Photogrammetry · Aristotle University of Thessaloniki'
tags: ['Photogrammetry', 'Aerial triangulation', 'Bundle adjustment', 'ERDAS IMAGINE Photogrammetry', 'Orthophoto', 'DTM', 'Greek Grid', 'Python']
image: '/images/photogrammetry-philippi-wide.webp'
imageFull: '/images/photogrammetry-philippi-full.webp'
imageAlt: 'A4 sheet titled Philippi, 29 September 1994: three aerial photographs to an orthophoto and a terrain model. The main map is a black-and-white orthophoto mosaic of a plain of rectangular fields crossed by roads and a channel, a village in the northeast and a wooded hill in the east, in the Greek Grid with a 1 km grid; on it the three exposure stations on a dashed flight line with their heights of about 2,490 m, 131 yellow tie points, red triangles for three control points, blue circles for three check points labeled with height errors of +0.17, +0.75 and +0.84 m, and red crosses for points rejected as blunders. The side panel shows the 4 m terrain model in green to brown with the hill rising to 290 m and faint steps along the field edges, and a table of the adjustment: check point RMSE 0.21, 0.09 and 0.66 m in X, Y and Z, CE90 0.37 m, LE90 1.05 m, image residual 0.25 px, and terrain model points 32 percent excellent, 28 good and 40 fair; below, the sources.'
thumbnail: '/images/photogrammetry-philippi-square.webp'
thumbnailAlt: 'Black-and-white orthophoto mosaic of fields, a village and a wooded hill near Philippi, with the flight line, yellow tie points, red control triangles and blue check points'
dataSource:
  - label: 'Aerial photographs 618-620 of 29 September 1994, 1:15,000, OKXE (now the Hellenic Cadastre), with the camera calibration and the GPS ground control: course material, Photogrammetry, Aristotle University of Thessaloniki'
downloads:
  - label: 'Full-resolution sheet'
    href: '/downloads/photogrammetry-philippi-sheet.jpg'
    note: 'JPEG · 7015 × 4960 · 6.2 MB'
  - label: 'Orthophoto mosaic, 1.25 m'
    href: '/downloads/photogrammetry-philippi-orthophoto.tif'
    note: 'Cloud-Optimized GeoTIFF · EPSG:2100 · 8.4 MB'
  - label: 'Terrain model, 4 m'
    href: '/downloads/photogrammetry-philippi-dtm.tif'
    note: 'Cloud-Optimized GeoTIFF · EPSG:2100 · 2.5 MB'
  - label: 'Ground and tie points, with residuals'
    href: '/downloads/photogrammetry-philippi-points.csv'
    note: 'CSV · 11 kB'
  - label: 'Exposure stations, with their precision'
    href: '/downloads/photogrammetry-philippi-exposures.csv'
    note: 'CSV · 1 kB'
links:
  - label: 'A house front from six phone photos'
    href: '/projects/school-facade-photogrammetry'
  - label: 'One drum, five phone scanning apps'
    href: '/projects/school-drum-phone-scans'
  - label: 'A single photograph, rectified'
    href: '/projects/school-photo-rectification'
---

Photogrammetry turns overlapping photographs into measurements. This block of
three aerial photographs covers 14 km² of the plain west of ancient Philippi,
near Kavala. The question was the one a survey asks: how well does the result
agree with measurements it was not built from?

## The data

Three overlapping photographs on one flight line, taken on 29 September 1994
at 1:15,000 with a Zeiss RMK A metric camera (f = 153.353 mm) and scanned at
1,200 dpi, so one pixel is 21 µm on the film and 0.34 m on the ground. The
course supplied the photographs, the camera's calibration certificate, ground
points surveyed by GPS in the Greek Grid, and a starting project with the
interior orientation done and the ground points measured on the photographs.

## What I did

In ERDAS IMAGINE Photogrammetry (LPS):

1. Matched tie points automatically: 131 points, with 88% of the attempts
   successful.
2. Set up and ran the bundle adjustment, with robust blunder checking and
   self-calibration, holding part of the ground points as **check points**:
   they take no part in the solution and are used only to measure it.
3. Extracted terrain models by image matching, one per photo pair and one
   mosaic, at 4 m.
4. Orthorectified each photograph onto the terrain model at 1.25 m.

## The adjustment

Robust checking rejected three ground points and one tie point as blunders.
The solution converged with an image residual of 0.25 pixels (about 5 µm on
the film) and placed the three cameras about 2,490 m above sea level, each to
within half a meter.

| Points | Number | RMSE X | RMSE Y | RMSE Z |
| --- | --- | --- | --- | --- |
| Control (in the solution) | 3 | 0.05 m | 0.03 m | 0.07 m |
| Check (held out) | 3 | 0.21 m | 0.09 m | 0.66 m |

In position, the check points are within a pixel: CE90 is 0.37 m. In height,
LE90 is 1.05 m, about 0.04% of the flying height above the ground. All three
check points came out high, by 0.59 m on average. That pattern points to a
block held in height by only three control points, more than to random
error; more control spread over the block, the hill above all, would be the
first fix. A fourth check point, 6211, was measured on one photograph only.
One ray can't be intersected, so it gives no ground error and is left out.
Three check points are also too few to put much weight on a single RMSE. The
residual of every point is in the downloads.

## The terrain model

It rises from 45 m on the plain to 290 m on the hill to the east. The matcher
graded 32% of its points excellent, 28% good and 40% fair. Over the plain it
shows the field edges as low steps. This is a surface from image correlation,
and over bare fields it reads changes in crop texture as relief. An
orthophoto only needs the terrain to within its own tolerance, so at 1.25 m
this does no harm. As a terrain model of the plain, though, it would need
filtering or editing first.

## The mosaic

The mosaic is new for this page. I joined the three orthophotos in Python,
taking each pixel from the photograph whose camera stood nearest above it,
and masked the black film border where it reached into one of them.

## What was mine

The course supplied the photographs, their calibration, the ground control
and the starting project. The tie points, the choice of check points, the
adjustment, the terrain models and the orthophotos were mine, in July 2022.
For this page, in 2026, I wrote Python to read the adjustment and terrain
reports, join the orthophotos into one mosaic and draw the sheet. The figures
quote the original reports. Nothing was re-run to improve on them.
