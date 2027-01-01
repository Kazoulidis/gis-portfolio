---
title: 'West Clare Greenway: 355 Plots Checked against the Order'
summary: 'A land referencing check of a compulsory purchase order in Ireland: all 355 plots found on the signed maps, and every plot measured against its printed area. Fourteen areas differ by a factor of two or more, six of them by about ten.'
date: 2026-12-23
featured: true
category: 'other'
fields: ['geodesy', 'transport']
context: 'Personal project'
cardText: 'Personal project · An Irish land order checked against its nine signed maps: 14 printed areas do not match'
draft: false
tags: ['Land referencing', 'CPO', 'Irish Transverse Mercator', 'Georeferencing', 'Quality control', 'Python', 'GeoPandas', 'ArcGIS Pro', 'TypeScript', 'Leaflet']
image: '/images/west-clare-greenway-wide.webp'
imageFull: '/images/west-clare-greenway-full.webp'
imageAlt: 'Printed A4 sheet titled Greenway Land Referencing: the route from Kilkee to Kilrush in Irish Transverse Mercator, land acquired permanently in orange and used temporarily in purple over registered parcels and sea depths, with enlarged windows at Lisdeen, Moyasta and Carrowncalla South, a chart of land by present use, and tables of printed against measured areas'
thumbnail: '/images/west-clare-greenway-square.webp'
thumbnailAlt: 'The route of the West Clare Greenway in orange past Poulnasherry Bay, over pale parcels and blue water, with yellow dots on the plots whose printed area differs, three enlarged windows and a small map of Ireland'
map: '/data/west-clare-greenway.json'
mapComponent: 'greenway-plots'
mapCaption: 'Click a plot number to find it on the map; zoom in for the plot dots and the parcel boundaries. Not a legal map: the signed maps and the order are.'
dataSource:
  - label: 'Clare County Council (2026) - West Clare Railway Greenway compulsory purchase order and signed deposit maps, case 324416, An Coimisiún Pleanála'
    href: 'https://www.pleanala.ie/en-ie/case/324416'
  - label: 'Clare County Council (2025) - draft drawings, case 323831, An Coimisiún Pleanála: used to position the scans'
    href: 'https://www.pleanala.ie/en-ie/case/323831'
  - label: 'Tailte Éireann - registered freehold parcels and high water mark, CC BY 4.0'
    href: 'https://tailte.ie/services/open-data/'
  - label: 'EMODnet Bathymetry Consortium (2024) - DTM 2024: depths'
    href: 'https://doi.org/10.12770/cf51df64-56f9-4a99-b1aa-36b8d7b743a1'
downloads:
  - label: 'Full-resolution sheet'
    href: '/downloads/west-clare-greenway-map.jpg'
    note: 'JPEG · 7016 × 4961 · 3.6 MB'
  - label: 'Plot table'
    href: '/downloads/west-clare-greenway-plots.csv'
    note: 'CSV · 38 kB'
  - label: 'Query log'
    href: '/downloads/west-clare-greenway-query-log.pdf'
    note: 'PDF · 4 pages with maps · 2.2 MB'
  - label: 'Sample plot plan, Lisdeen'
    href: '/downloads/west-clare-greenway-plot-plan.pdf'
    note: 'PDF · A4 at 1:1,000 · 688 kB'
---

To build a greenway on the old West Clare Railway between Kilrush and Kilkee, Clare County
Council made a compulsory purchase order in 2026. A schedule lists the land plot by plot, and
nine signed maps show where each plot is. I checked one against the other. This is an
independent exercise, not work for the council.

## What I found

- **All 355 plots are on the maps:** 193 to be acquired permanently and 162 to be used
  temporarily.
- **Fourteen printed areas do not match the maps.** They differ by a factor of two or more, and
  six of them by about ten. Together they are printed as 2.04 ha and measure 0.99 ha.
- **One of them repeats its neighbor's figure.** Plot 225/226a.102 is printed with the same area as
  226a.101, but on the map it measures about a sixth of that.
- **Most of the rest agree.** 295 plots match their printed areas, and without the fourteen the land
  measures 25.92 ha against 26.06 ha in the order.

I don't know why the fourteen differ. The query log records each one with a map, its evidence and a question,
and the sample plot plan shows three of them over the registered parcels.

## How I checked it

The signed maps are scans, so I placed each one in Irish Transverse Mercator by matching it to
the council's 2025 draft drawings of the same area, to within 0.7 m. I then traced the red line
around every plot, measured the area inside and compared it with the order. I looked at each of
the fourteen again, on the map and in the order.

The other 46 plots are marked as not settled. Most are tiny, or strips a meter or two wide, or share
a line too faint to follow, and a few differ by less than a factor of two. The order also names owners and
occupiers; I left all names out.
