---
title: 'A House Front from Six Phone Photos'
summary: 'A facade modeled in Agisoft Metashape from six phone photographs and scaled by eight taped distances. Six more distances, held out of the model, check it: within 2.5 mm RMSE, the largest error 4 mm.'
date: 2023-11-15
created: 2026-12-04
category: 'school'
fields: ['photogrammetry']
context: 'Coursework · Applications of Geoinformatics · Aristotle University of Thessaloniki'
tags: ['Photogrammetry', 'Agisoft Metashape', 'Structure from motion', 'Accuracy assessment', 'Python', 'Three.js']
thumbnail: '/images/photogrammetry-facade-square.webp'
thumbnailAlt: 'Front view of the textured 3D model of a white two-storey house, with gray wooden shutters and doors and red roof tiles above the windows'
dataSource:
  - label: 'The photographs, the tape measurements and the model: my own, November 2023'
downloads:
  - label: 'Taped and modeled distances'
    href: '/downloads/photogrammetry-facade-distances.csv'
    note: 'CSV · 1 kB'
  - label: 'Facade model'
    href: '/downloads/photogrammetry-facade.glb'
    note: 'glTF binary · meters · 6.0 MB'
map: '/data/photogrammetry-facade-models.json'
mapComponent: 'photo-models'
mapCaption: 'Drag to turn, scroll or pinch to zoom. The red labels are the errors of the eight taped distances that set the scale; click one for its numbers. Measure gives the distance between two clicks, in meters. The house number is blurred.'
links:
  - label: 'Philippi, 1994: aerial triangulation to orthophoto'
    href: '/projects/school-philippi-aerial-triangulation'
  - label: 'One drum, five phone scanning apps'
    href: '/projects/school-drum-phone-scans'
  - label: 'Sentinel-2 into the Greek Grid (same course)'
    href: '/projects/school-sentinel2-lab'
---

Six photographs from a phone (Redmi Note 9 Pro) and Agisoft Metashape, which
calibrated the phone's lens from the photographs themselves. Photographs alone
give a model with no scale, so I taped **14 distances** on the facade: the
widths and heights of the doors and windows, the mailbox and the house-number
plate.

- **8 control distances** went into Metashape as scale bars and set the
  scale. They fit with an RMSE of 5.2 mm.
- **6 check distances** were held out and measured afterwards on the finished
  model. They came out with an RMSE of **2.5 mm**, the largest error 4 mm, on
  distances of 0.75 to 2.16 m.

<figure>
  <img src="/images/photogrammetry-facade-errors.webp" width="1600" height="782" loading="lazy" alt="Bar chart of model minus tape in millimeters for 14 distances on the facade. The 8 control distances in red: left door bottom +1.3, left window bottom +2.8, left window height +1.0, mailbox -9.5, right door bottom -1.3, right window bottom +9.3, right window height -4.4, house-number plate +2.5; RMSE 5.2 mm. The 6 held-out check distances in orange: left window top +4.0, left door top -3.0, left door height +2.0, right window top +2.0, right door top 0.0, right door height +2.0; RMSE 2.5 mm, largest 4 mm." />
  <figcaption>Model minus tape for every distance. The two worst control distances, the mailbox and a window sill, have ends that are hard to pinpoint in the photographs.</figcaption>
</figure>

The check distances fit better than the control distances. That is not the
model being better than its own scale: six distances are few, and the
control set holds the two with ends hard to pinpoint.

## What was mine

The photographs, tape measurements, model and check were mine, in November
2023. For this page, in 2026, I recomputed the eight control distances
outside Metashape. In Python, I intersected the rays to each tape end from
the project's camera poses and lens model. The results match Metashape's to
0.1 mm, so the endpoints drawn in the viewer sit where Metashape put them.
The full model has 731,078 triangles and a texture 8,192 pixels square. The
web copy keeps 107,678 triangles, merged on a 3 cm grid, and half the
texture's resolution.
