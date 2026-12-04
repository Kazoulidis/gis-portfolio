---
title: 'A Single Photograph, Rectified'
summary: 'A canvas photographed at an angle and rectified in RDF from its four corners: the simplest case of photogrammetry, a flat object that needs no 3D model, only a projective transformation.'
date: 2022-04-08
created: 2026-12-04
category: 'school'
fields: ['photogrammetry']
context: 'Coursework · Photogrammetry · Aristotle University of Thessaloniki'
tags: ['Photogrammetry', 'Rectification', 'Projective transformation', 'RDF']
thumbnail: '/images/photogrammetry-rdf-square.webp'
thumbnailAlt: 'Rectified photograph of an abstract painting in black, white, gray and red'
dataSource:
  - label: 'The photograph and the canvas measurements: my own, April 2022'
links:
  - label: 'Philippi, 1994: aerial triangulation to orthophoto'
    href: '/projects/school-philippi-aerial-triangulation'
  - label: 'A house front from six phone photos'
    href: '/projects/school-facade-photogrammetry'
---

A flat object needs no 3D model. Four points of known position fix a
projective transformation, and that transformation carries every point of
the plane from the photograph to the object.

I photographed a 0.65 × 0.90 m canvas from 0.8 m with a 26 mm lens, about
1:31, and rectified it in RDF from its four corners. For a print enlarged
five times, at 1:6, the eye's 0.25 mm resolution sets the pixel at 1.55 mm.

<figure>
  <img src="/images/photogrammetry-rdf.webp" width="1600" height="669" loading="lazy" alt="Left, a photograph of an abstract painting in black, white, gray and red, on a patterned rug, taken at an angle so the canvas is a skewed quadrilateral. Right, the same photograph rectified so the canvas is a true rectangle." />
  <figcaption>Before and after: the canvas's corners fix the transformation for the whole plane, rug included.</figcaption>
</figure>

Anything off the plane, like a frame's thickness
or a fold in the rug, would be displaced; that is where a flat
rectification stops and a model like the
[house front](/projects/school-facade-photogrammetry) begins.
