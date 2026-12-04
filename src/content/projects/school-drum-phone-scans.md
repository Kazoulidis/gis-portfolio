---
title: 'One Drum, Five Phone Scanning Apps'
summary: 'A djembe drum scanned with five phone apps, by photographs and by LiDAR, and the models compared. Polycam gave the best models in both modes. Only the LiDAR scan came out at its real size.'
date: 2023-11-03
created: 2026-12-04
category: 'school'
fields: ['photogrammetry']
context: 'Coursework · Applications of Geoinformatics · Aristotle University of Thessaloniki'
tags: ['Photogrammetry', 'LiDAR', 'Polycam', 'MagiScan', 'RealityScan', 'KIRI Engine', 'Three.js']
thumbnail: '/images/photogrammetry-drum-square.webp'
thumbnailAlt: 'Textured 3D scan of a djembe drum with a dark red leather head, rope lacing and a carved wooden base'
dataSource:
  - label: 'The scans: my own, October 2023'
map: '/data/photogrammetry-drum-models.json'
mapComponent: 'photo-models'
mapCaption: 'Drag to turn, scroll or pinch to zoom. Measure gives the distance between two clicks: in meters on the LiDAR scan, in arbitrary units on the two photo-only scans.'
links:
  - label: 'A house front from six phone photos'
    href: '/projects/school-facade-photogrammetry'
  - label: 'Philippi, 1994: aerial triangulation to orthophoto'
    href: '/projects/school-philippi-aerial-triangulation'
---

The exercise: compare phone apps for 3D scanning on one object, a djembe
drum. Three of the models are in the viewer above. The other two apps would
not export without a paid plan or a second account, so they appear here as
the apps showed them.

<figure>
  <img src="/images/photogrammetry-drum-apps.webp" width="1600" height="587" loading="lazy" alt="Five 3D models of the same djembe drum, with a dark red leather head, rope lacing and a carved base with yellow triangles, standing on a tiled floor. Polycam in photo mode, 180 photos in 10 minutes, and Polycam with LiDAR, 2 minutes, are the cleanest. MagiScan, 45 photos in 3 hours, is softer. RealityScan, up to 250 photos in 30 minutes, has blue, wrong colors on its base. KIRI Engine, up to 70 photos in 25 minutes, is good but dark." />
  <figcaption>Polycam's two modes gave the best models; RealityScan the worst. Every app missed the gap between the rope and the wood at the head, and MagiScan and RealityScan lost the handle.</figcaption>
</figure>

| App | Method | Time | Model |
| --- | --- | --- | --- |
| Polycam | 180 photos | 10 min | Good |
| Polycam | LiDAR | 2 min | Good |
| MagiScan | 45 photos | 3 hours | Poor |
| RealityScan | up to 250 photos | 30 min | Very poor |
| KIRI Engine | up to 70 photos | 25 min | Good |

**The lesson is scale.** The LiDAR scan stands 0.30 m tall, measured by the
phone's depth sensor. The photo-only models come out 0.76 and 0.83 units tall
in the same files: their scale is arbitrary. Try Measure in the viewer to see
it. A photo-only scan needs a known distance in the scene before any number
taken from it means anything; on the
[house front](/projects/school-facade-photogrammetry), a tape did that.

## What was mine

The scans and the comparison were mine, in October 2023. For this page, in
2026, I made lighter web copies of the three exported models, with their
textures re-encoded at up to 2,048 pixels and their geometry unchanged.
