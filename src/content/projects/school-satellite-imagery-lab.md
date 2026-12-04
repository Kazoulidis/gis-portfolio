---
title: 'QuickBird over Kalampaki: Orthorectification and Pan-Sharpening'
summary: 'Lab work in remote sensing on a QuickBird scene from 2003: pan-sharpening three ways, then orthorectifying the multispectral image with the satellite''s sensor model. Rechecked in 2026: the coordinates the exercise supplied put the image 3.1 km south of where it was taken, and my 2023 check of the pan-sharpening was run at the wrong pixel size.'
date: 2023-08-31
created: 2026-12-04
category: 'school'
fields: ['remote-sensing', 'geodesy']
context: 'Coursework · Remote Sensing and Environmental Mapping · Aristotle University of Thessaloniki'
tags: ['Remote sensing', 'QuickBird', 'IKONOS', 'Orthorectification', 'RPC', 'Pan-sharpening', 'ERDAS IMAGINE', 'Greek Grid', 'Python']
image: '/images/satellite-lab-wide.jpg'
imageFull: '/images/satellite-lab-full.jpg'
imageAlt: 'A4 sheet titled Kalampaki, 10 May 2003: one QuickBird scene, orthorectified and pan-sharpened. The main panel is a true-color satellite image of a small town with a tight grid of streets and red-tiled roofs, a sports ground at its north end, surrounded by brown and green rectangular fields, with a 500 m scale bar. On the right, four views of the same block of the town: the blurry 2.4 m multispectral image, the sharp 0.6 m panchromatic image in gray, a Brovey fusion in false color where vegetation is red, and a PCA fusion in true color that is both sharp and colored. Below, a diagram titled Where the image belongs: inside the outline of the full scene, a blue square where the satellite''s sensor model puts the image, at Kalampaki, and a red square 3.1 km to the south where the exercise''s corner coordinates put it, in the fields. Footer: the sources and the DigitalGlobe copyright notice.'
thumbnail: '/images/satellite-lab-square.jpg'
thumbnailAlt: 'Pan-sharpened satellite image of a town with a grid of streets, red-tiled roofs and gardens, fields at the edge'
dataSource:
  - label: 'QuickBird-2 scene of 10 May 2003, with its sensor model (RPC) and metadata; IKONOS-2 images; a 20 m terrain model: course material, Remote Sensing and Environmental Mapping, Aristotle University of Thessaloniki. Includes material © 2003 DigitalGlobe, Inc. ALL RIGHTS RESERVED.'
downloads:
  - label: 'Full-resolution sheet'
    href: '/downloads/satellite-lab-sheet.jpg'
    note: 'JPEG · 3507 × 2480 · 1.5 MB'
  - label: 'Corner check: the exercise''s coordinates and the sensor model''s'
    href: '/downloads/satellite-lab-corners.csv'
    note: 'CSV · 1 kB'
  - label: 'Pan-sharpening check: band correlations, 2023 and 2026'
    href: '/downloads/satellite-lab-fusion-check.csv'
    note: 'CSV · 1 kB'
---

A satellite image straight from the sensor is not a map. Each pixel sits
where the sensor saw it, shifted by the view angle and by the terrain.
**Orthorectification** moves every pixel to its place on the ground, using
the satellite's sensor model and a terrain model. **Pan-sharpening** merges
a sharp one-band image with a coarser color one. This lab did both, in ERDAS
IMAGINE, on QuickBird and IKONOS images. The course supplied the images,
and the licence they came under allows them on the web only as plain JPEG
pictures. So there are no image downloads here, only the tables.

## The scene

A QuickBird-2 scene taken on 10 May 2003, 2.5° off nadir, over Kalampaki in
the plain of Drama. It has two parts: a panchromatic band with 0.6 m pixels,
and four multispectral bands (blue, green, red and near-infrared) with
2.4 m pixels. It came with QuickBird's sensor model as rational polynomial
coefficients (RPC). Those are 80 numbers that take any point on the ground
to its line and column in the image.

## Pan-sharpening, 2022 and 2023

The guided lab in 2022 fused the whole scene three ways: Brovey,
multiplicative and principal components (PCA). Brovey keeps three bands, here
near-infrared, red and green, so vegetation shows red. PCA keeps all four.
The multiplicative fusion came out saturated, with every pixel of the town at
the 16-bit maximum. Multiplying the bands of two images, each with values in
the hundreds, gives numbers that no longer fit in 16 bits unless the result
is rescaled.

<figure>
  <img src="/images/satellite-lab-fusions.jpg" width="1600" height="475" loading="lazy" alt="Four views of the same block of Kalampaki, 360 m across. The 2.4 m multispectral image in true color is blurry, with blocky red roofs. The 0.6 m panchromatic image is sharp but gray, showing a round plaza, streets and single houses. The Brovey fusion is sharp, in false color: streets blue-gray, roofs yellow-green, trees and gardens bright red. The PCA fusion is sharp and in true color, with red roofs and green gardens." />
  <figcaption>The same block four ways. Fusion keeps the sharpness of the panchromatic band and the colors of the multispectral one.</figcaption>
</figure>

The 2023 exercise asked for a PCA fusion of two IKONOS images, a 1 m
panchromatic and a 5 m multispectral, and a check that it kept the colors.
The test is to degrade the fused image back to the multispectral pixel size
and correlate each band with the original. The closer to 1, the better the
fusion kept that band.

I found 0.70 to 0.72 in the visible bands and 0.88 in near-infrared. At the
time I wrote that the spectral information was preserved and the bands were
practically identical. That was too strong. Rechecking in 2026, I also found
an error in the check itself. The brief warned that the pixel sizes might not
be IKONOS's usual ones, and the multispectral image had 5 m pixels. I had
resampled both images to 4 m, IKONOS's usual multispectral pixel. Redone at
5 m, averaging the fused pixels, the correlations rise to 0.82-0.84 and 0.97.
Each fused band does match its own original band best. The visible bands
still lose some fidelity, which is common in PCA fusion; near-infrared
keeps nearly all of it.

<figure>
  <img src="/images/satellite-lab-fusion-check.webp" width="1600" height="600" loading="lazy" alt="Bar chart of the correlation of each band of the PCA-fused IKONOS image with the same band of the multispectral image. The 2023 check, with both images resampled to 4 m, in gray: blue 0.72, green 0.70, red 0.71, near-infrared 0.88. The 2026 redo at the real 5 m pixel, in dark blue: blue 0.84, green 0.82, red 0.82, near-infrared 0.97." />
  <figcaption>Checked at the right pixel size, the fusion keeps the colors better than my 2023 check showed, but not as well as I claimed.</figcaption>
</figure>

## Orthorectification, 2023

The brief: orthorectify a 1.8 × 2.0 km part of the multispectral image into
the Greek Grid (EGSA87), with a total error under 2 pixels. It gave the
coordinates of the image's four corner pixels, each shifted by the student's
number so that every answer would be different. I refined QuickBird's sensor
model with the four corners as ground control, took their heights from the
20 m terrain model, and resampled the image to 2 m.

**The 2026 check.** The image came with its own sensor model, so I could ask
where the satellite puts those four pixels without the brief's numbers. In
Python, I located the exercise's image in the full scene, where it matched
pixel for pixel, and ran the sensor model from the corner pixels down to the
ground. It puts the image over Kalampaki, where the town is on the map. The
brief's coordinates, without my number, put it **3.1 km south**, in the
fields. They are the true corners moved 300 m east and 3,086 m south, with
the shape kept to within 3.5 m. The largest misfit, 5.6 m, is at the corner
given as round numbers, 515,000 and 4,540,000. The brief doesn't say why its
frame is moved. With my student number on top, my orthophoto meets its brief
but lies 2.4 km from Kalampaki on a real map.

<figure>
  <img src="/images/satellite-lab-frames.webp" width="874" height="814" loading="lazy" alt="Diagram, with no imagery, inside the dashed outline of the full QuickBird scene. A blue square in the north is where the satellite's own sensor model puts the image: Kalampaki. A red square 3.1 km to the south is where the brief's corner coordinates put it, in the fields; an arrow runs from blue to red. A dashed orange square, 1,642 m east and north of the red one, is the same with the student number added. A 1 km scale bar." />
  <figcaption>The exercise's frame and the real one. The sensor model's stated bias error is 17 m; the difference is 3.1 km.</figcaption>
</figure>

The main image above is my 2023 orthophoto, north up. On the sheet it has no
coordinates: the brief's coordinates would be wrong on a map, and the
licence doesn't allow georeferenced copies anyway.

## What was mine

The course supplied the images, the sensor model, the terrain model, the
corner coordinates and the steps of the guided lab. The fusions, the
correlation check and the orthorectification were mine, in ERDAS IMAGINE, in
2022 and 2023. For this page, in 2026, I wrote Python to read ERDAS's ground
control files, find the exercise's image in the full scene, run QuickBird's
sensor model, redo the correlation check at 5 m, and draw the sheet and
figures.
