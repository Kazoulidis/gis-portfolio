---
title: 'Serres: Local Government in Three Maps, 1991 to 2011'
summary: 'How the regional unit of Serres went from 147 local authorities to 27 and then to seven municipalities, mapped for a first-year planning course. I made the four map sheets, and a redraw puts the three eras side by side.'
date: 2021-06-02
created: 2026-12-04
category: 'school'
fields: ['society', 'cartography']
context: 'Coursework · Spatial Organization and Regional Planning · Aristotle University of Thessaloniki'
tags: ['Administrative boundaries', 'Kapodistrias reform', 'Kallikratis reform', 'NUTS / LAU', 'ArcGIS Pro', 'Cartography', 'Team project']
image: '/images/serres-admin-wide.webp'
imageFull: '/images/serres-admin-full.webp'
imageAlt: 'Map sheet, Administrative structure of the regional unit of Serres (2011). The regional unit in white, bordered by Bulgaria to the north and the regional units of Kilkis, Thessaloniki, Drama and Kavala, with the sea to the south. Heavy lines divide it into municipalities and municipal units, thin lines into local communities; large black dots mark municipal seats and small ones the seats of municipal units. An inset locates Serres in Greece. Legend, sources (geodata.gov.gr, ELSTAT) and credits in Greek on the right; scale bar in kilometers; Greek Grid (EGSA87).'
thumbnail: '/images/serres-admin-square.webp'
thumbnailAlt: 'Detail of a black and white administrative map: municipal boundaries in heavy lines, communities in thin lines, black dots for municipal seats'
dataSource:
  - label: 'Administrative boundaries and settlements: geodata.gov.gr and the Hellenic Statistical Authority (ELSTAT); country outlines: Eurostat GISCO (NUTS 2021)'
downloads:
  - label: 'Serres before Kapodistrias, 1991 (A4)'
    href: '/downloads/serres-admin-1991.jpg'
    note: 'JPEG · 5005 × 3539 · 1.1 MB'
  - label: 'Serres after Kapodistrias, 2001 (A4)'
    href: '/downloads/serres-admin-1997.jpg'
    note: 'JPEG · 5005 × 3539 · 1.2 MB'
  - label: 'Serres after Kallikratis, 2011 (A4)'
    href: '/downloads/serres-admin-2011.jpg'
    note: 'JPEG · 5005 × 3539 · 1.2 MB'
  - label: 'Serres after Kallikratis, municipal units only (A4)'
    href: '/downloads/serres-admin-2011-units.jpg'
    note: 'JPEG · 5005 × 3539 · 1.0 MB'
links:
  - label: 'Thermi: an urban plan, from the municipality to the street grid'
    href: '/projects/school-thermi-urban-plan'
  - label: 'Thessaly: a regional plan for renewable energy'
    href: '/projects/school-thessaly-regional-plan'
---

Greek local government was redrawn twice in fourteen years. The Kapodistrias
reform of 1997 merged villages into municipalities; Kallikratis, in 2011,
merged those again into far fewer and larger ones. In the spring of 2021,
each group in this first-year course took one regional unit, and each
subgroup took one theme. With a classmate, I had the administrative
structure of Serres: its place in the European NUTS and LAU levels, its
history from 1991 to 2011, and the maps of each stage.

I made all four A4 sheets in ArcGIS Pro, in the Greek Grid: the 1991
authorities, the Kapodistrias municipalities as at 2001, Kallikratis with its municipal
units and local communities, and Kallikratis with the municipal units only.

<figure>
  <img src="/images/serres-admin-1991.webp" width="1600" height="1131" loading="lazy" alt="Map sheet, Administrative structure of the regional unit of Serres (1991). The regional unit divided by thin lines into well over a hundred small local authorities, many of them long narrow strips running down from the mountains in the north to the plain. Neighboring regional units and Bulgaria in gray, the sea in blue. Legend, inset map and credits in Greek on the right." />
  <figcaption>1991: before Kapodistrias, every village with its own community council.</figcaption>
</figure>

<figure>
  <img src="/images/serres-admin-1997.webp" width="1600" height="1131" loading="lazy" alt="Map sheet, Administrative structure of the regional unit of Serres (2001). The same regional unit divided by heavy lines into 27 larger municipalities and communities, and by thin lines into their municipal districts, the old authorities. Neighboring regional units and Bulgaria in gray, the sea in blue. Legend, inset map and credits in Greek on the right." />
  <figcaption>After Kapodistrias, as at the 2001 census: 27 municipalities and communities, the old authorities kept inside them as municipal districts.</figcaption>
</figure>

## The three stages side by side

Reading three sheets in turn hides how far the merging went, so I redrew
them from the same layers as small multiples. The count for each stage
comes from the layers themselves.

<figure>
  <img src="/images/serres-admin-eras.webp" width="1600" height="550" loading="lazy" alt="Three small maps of the regional unit of Serres side by side. Left, 1991: 147 authorities, 5 municipalities and 142 communities, a dense mesh of thin boundaries. Middle, 1997: 27 units after the Kapodistrias merger. Right, 2011: 7 municipalities under Kallikratis, in heavy lines over the 27 municipal units in gray, with a red dot at each municipal seat. Scale bar of 20 km." />
  <figcaption>147, then 27, then 7. Under Kallikratis the 27 Kapodistrias units survive as municipal units inside the seven municipalities.</figcaption>
</figure>

## Looking back

The layers were clipped from national ones, and the clip left slivers of
the neighboring units along the border: 35 extra names in the 1991 layer,
seven foreign municipalities in the 2011 one. They are invisible on the
sheets, but they would add to any count taken from the attribute table.
The redraw drops anything under half a square kilometer.

Our text gives 141 authorities before 1997 and 22 after it, while the layers
we mapped hold 147 and 27. The 22 may count municipalities only, without the
communities, but I have not traced where either figure came from.

In the 2011 sheet the municipal and municipal-unit boundaries are drawn at
nearly the same weight, so the seven municipalities, the point of the map,
do not stand out from the 27 units. The redraw separates the two.
