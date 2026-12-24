---
title: 'A Sentinel-2 Ground Segment in Miniature: ESA''s Zarr Products over Thessaloniki'
summary: 'Four months of Sentinel-2 over the Axios delta and Thessaloniki, read from ESA''s new EOPF Zarr products and run through the steps of a ground segment: ingest with lineage, product QA against the specification, a check of the migration from Zarr v2 to Zarr3, monthly cloud-free composites, a STAC catalog with checksums, and a release gate in pytest. The pixels survive the migration bit for bit. The catalogs do less well: one still serves a superseded product with 1.8 million pixels of lost data, its sun elevations are zenith angles, and 10 products are missing.'
date: 2026-12-04
category: 'other'
fields: ['remote-sensing']
context: 'Personal project'
featured: true
tags: ['Python', 'Sentinel-2', 'Zarr', 'STAC', 'Cloud-Optimized GeoTIFF', 'Data validation', 'pytest', 'Earth observation', 'Leaflet']
image: '/images/eopf-thessaloniki-wide.webp'
imageFull: '/images/eopf-thessaloniki-full.webp'
imageAlt: 'Printed A4 sheet titled Checking Sentinel-2: the Axios delta, Thessaloniki and the Thermaikos Gulf at 1:195,000 in the Greek Grid, the NDVI change from August to October 2026 on land, the delta''s fields dark orange where they lost their green, scattered orange fields on the Epanomi plain, the sea and city in gray, with place names; an inset of tile 34TFK in northern Greece; in the side panel a legend, a table of nine checks on 37 Sentinel-2 products with five passing and four flagged, a table comparing Zarr v2 and Zarr3 where the pixels are identical, the four monthly composites in true color, a summary and the sources'
thumbnail: '/images/eopf-thessaloniki-square.webp'
thumbnailAlt: 'NDVI change from August to October 2026 over the Axios delta and Thessaloniki, the delta''s fields dark orange, with a locator of tile 34TFK'
dataSource:
  - label: 'ESA - EOPF Sentinel Zarr Samples Service: Sentinel-2 L2A and L1C products in Zarr v2 (cpm_v270) and Zarr3 (cpm_v300), STAC API and data, read 3-4 December 2026. Contains modified Copernicus Sentinel data 2026'
    href: 'https://zarr.eopf.copernicus.eu/'
  - label: 'Copernicus Data Space Ecosystem - STAC catalog of Sentinel-2 L2A and L1C, the reference archive, 3 December 2026'
    href: 'https://stac.dataspace.copernicus.eu/v1'
downloads:
  - label: 'Full-resolution sheet'
    href: '/downloads/eopf-thessaloniki-map.jpg'
    note: 'JPEG · 7016 × 4961 · 4.6 MB'
  - label: 'Square map'
    href: '/downloads/eopf-thessaloniki-map-square.jpg'
    note: 'JPEG · 4724 × 4724 · 3.0 MB'
  - label: 'Full-resolution figure'
    href: '/downloads/eopf-thessaloniki-figure.png'
    note: 'PNG · 3000 × 1050 · 2.8 MB'
  - label: 'Product QA, one row per product'
    href: '/downloads/eopf-thessaloniki-product-qa.csv'
    note: 'CSV · 9 kB'
  - label: 'Zarr v2 against Zarr3, per product'
    href: '/downloads/eopf-thessaloniki-format-pairs.csv'
    note: 'CSV · 9 kB'
  - label: 'Zarr v2 against Zarr3, the differences'
    href: '/downloads/eopf-thessaloniki-format-findings.csv'
    note: 'CSV · 5 kB'
  - label: 'Products in Copernicus, missing from EOPF'
    href: '/downloads/eopf-thessaloniki-missing-products.csv'
    note: 'CSV · 1 kB'
  - label: 'Known issues the release accepts'
    href: '/downloads/eopf-thessaloniki-known-issues.csv'
    note: 'CSV · 3 kB'
  - label: 'The release gate'
    href: '/downloads/eopf-thessaloniki-test_release.py'
    note: 'Python · pytest · 4 kB'
layers:
  - name: 'Area of interest'
    src: '/data/eopf-thessaloniki-outlines.geojson'
    color: '#1e2a30'
  - name: 'NDVI change, August to October (land)'
    src: '/data/eopf-thessaloniki-ndvi-change.webp'
    bounds: [[40.262075, 22.657874], [40.638823, 23.151078]]
    color: 'linear-gradient(90deg, #8c2d04, #f3efe6, #1b6b3a)'
    visible: false
  - name: 'October 2026, cloud-free median of 10 products'
    src: '/data/eopf-thessaloniki-2026-10.webp'
    bounds: [[40.262075, 22.657874], [40.638823, 23.151078]]
    color: 'url(/data/eopf-thessaloniki-2026-10.webp) 6% 8% / 900%'
    visible: false
  - name: 'August 2026, cloud-free median of 9 products'
    src: '/data/eopf-thessaloniki-2026-08.webp'
    bounds: [[40.262075, 22.657874], [40.638823, 23.151078]]
    color: 'url(/data/eopf-thessaloniki-2026-08.webp) 6% 8% / 900%'
mapCaption: 'The monthly composites at 10 m: each pixel the median of the clear observations that month. Switch layers to compare August and October, or to see the NDVI change: orange where the land lost greenness, green where it gained. Click the outline for the area of interest and its tile.'
---

Copernicus is moving the Sentinel products to a new format. The Earth Observation
Processing Framework (EOPF) rewrites them as Zarr, a format built to be read in chunks
straight from the cloud, and ESA's EOPF Sentinel Zarr Samples Service already publishes
them with a STAC catalog. The service is itself mid-migration: each product exists in
the current encoding (Zarr v2) and, for products since August 2026, in a newer Zarr3 one.

This project runs four months of those products through the steps of a ground segment
in miniature, in Python: ingest, product QA, a format-migration check, processing,
cataloging and a release gate.

<figure>
  <img src="/images/eopf-thessaloniki-figure.webp" alt="Three square maps of the Axios delta, the Thessaloniki waterfront and the gulf: the August and October cloud-free composites in true color and the NDVI change between them, the delta's fields dark orange where their greenness fell from 0.87 to 0.40; beside them a list of eight checks, four passed in green and four flagged in orange, and a note that the release gate passes 47 tests" width="1600" height="560" loading="lazy" />
  <figcaption>The two composites either side of the harvest, the change between them, and the checks at a glance.</figcaption>
</figure>

## Area and data

MGRS tile 34TFK covers Thessaloniki's south side and the gulf. Inside it, the area of
interest is four of the products' own chunks, 41 × 41 km: the Axios delta, the city's
waterfront, the airport cape and the open sea, so land, water, city and farmland in one
window. Sentinel-2A, 2B and 2C cross it every few days on relative orbit 93.

Between 1 August and 30 November 2026 the EOPF catalog holds 35 Level-2A products for
the tile in the current encoding and 33 in Zarr3, 31 of them in both. No account is
needed: every product is public over HTTPS, and only the chunks a step needs are read,
about 3.3 GB in all.

## Ingest

Each product was listed with its lineage: platform, processing baseline (05.12 until
19 September, 05.13 after), timeliness, creation date, and whether it is deprecated. The
same search was run in the Copernicus Data Space Ecosystem, the archive EOPF converts.

- **A superseded product, still served.** On 15 August, Sentinel-2B's pass was processed
  twice. Copernicus lists only the second processing, of 20 August; the current-encoding
  catalog still serves the first, of 19 August, and does not mark it deprecated.
- **Ten products missing.** Ten products in the Copernicus archive are absent from one
  EOPF collection or another: two Level-2A from the current encoding, three from Zarr3,
  and five Level-1C. One is a 2%-cloud scene of 4 September.

## Product QA

Every Level-2A product was checked against what the specification and the product's own
metadata say it should be:

| Check | Tested | Result |
| --- | --- | --- |
| Q1 The product holds the same arrays as the others of its encoding | 37 | pass |
| Q2 Reflectances are uint16 with scale 0.0001, offset -0.1 and fill 0 | 37 | pass |
| Q3 The 10 m grid matches tile 34TFK in UTM 34N | 37 | pass |
| Q4 The catalog's cloud cover matches a recount from the product's scene classification | 37 | pass |
| Q5 The catalog's sun elevation matches the product's own sun angles | 37 | 34 flagged |
| Q6 No pixels are flagged for lost or degraded data | 37 | 1 flagged |
| Q7 The detector footprint and the classification's no-data agree | 37 | pass |
| Q8 The product is current: not deprecated, not replaced in Copernicus | 37 | 1 flagged |

**Q4.** The cloud cover in the catalog is the share of the scene classification's cloud
classes (medium and high probability and thin cirrus) among its valid pixels: recounted
from the 20 m classification, it agrees within 0.41 points in every product, and
Copernicus gives the same figures rounded to two decimals.

**Q5.** In the current-encoding catalog, `view:sun_elevation` is the sun's zenith angle,
90° minus the elevation: 26.5° on 2 August, when the sun stood 63.5° above Thessaloniki,
and 62.8° on 30 November, when it stood 27.2°. The product's own sun angles, the Zarr3
catalog and Copernicus all give the right value, and an independent solar position (the
NOAA algorithm) agrees with the product within 0.83°. The one product that passes, on
1 October, passes by chance: the sun was at 45°, where elevation and zenith meet. Anyone
filtering scenes by sun elevation in that catalog gets the opposite of what they ask for.

**Q6 and Q8.** The superseded 15 August product is the one with lost data: its quality
masks flag 1,773,058 pixels at 10 m as lost or degraded packets. The reprocessed product
has none, which is presumably why it was made.

The pipeline does not use the superseded product. Where the current encoding lacks a
product, or holds only a replaced one, it reads the product from Zarr3 instead, which the
next check shows is safe.

## The migration from Zarr v2 to Zarr3

The two encodings store the same product very differently: Zarr v2 cuts each 10 m band
into 2048-pixel chunks and stores the masks as single whole-tile chunks; Zarr3 puts each
array in one shard of 1024-pixel sub-chunks, read by byte ranges, and adds coarser
overview levels. The question for a data producer is whether anything changed on the way.

| Check | Tested | Result |
| --- | --- | --- |
| F1 Pixels of the four 10 m bands and the classification in the area of interest | 31 products | identical |
| F2 Arrays present in one encoding only | 31 products | Zarr3 adds 4 data arrays and the overviews |
| F3 Data type, shape, scale, offset and fill of every common array | 31 products | 2 minor |
| F4 The whole 10 m red band, and every array at 60 m or coarser | 3 products | identical |
| F5 The new overview levels against the levels they are made from | 3 products | 1 minor |

The pixels came through the migration bit for bit: no value differs in any of the 31
products, nor anywhere in the three products compared whole.

**F3.** Most metadata differences are only in how values are written: Zarr3 stores float
fill values as base64 bytes, which the Zarr v3 specification allows, and the band names as
bytes instead of text. Two are real. The reflectances' units change from "digital_counts"
to "1", the right unit for a reflectance. And the quality masks and detector footprints
gain a fill value of 0, where 0 is a real value: no flag, or no detector. xarray 2026.7
does not treat it as missing, but a reader that honors fill values would blank every clean
pixel of a quality mask.

**F5.** The overview levels of the reflectances are averages of the level below, as stated,
within half a digital number. The classification's levels use nearest neighbor, as stated,
taking the bottom-right pixel of each 2 × 2 block. The coarsest level, 720 m, is 152 cells
wide, 109.44 km, so it drops the last 360 m of the 109.8 km tile.

## Processing

For each month, every product that passed the geometry and lineage checks was used: 9 in
August, 9 in September, 10 in October and 8 in November. A pixel counts as clear where the
classification calls it vegetation, bare soil or water; the composite keeps the median of
its clear observations in each band, as digital numbers with the products' own scale and
offset. At most 0.11% of the area has no clear observation in a month.

The composites show the delta's season. Its irrigated fields, 100 km² that were green in
August (NDVI above 0.6), fall from a median NDVI of 0.87 in August to 0.72 in September,
0.40 in October and 0.21 in November, consistent with the harvest.

## Catalog and release

The outputs are Cloud-Optimized GeoTIFFs, three a month: the four bands, NDVI and the
count of clear observations. They are cataloged in STAC: one item a month, each asset with
its size and SHA-256 checksum, each item linked to every source product it was made from,
and listing the products it left out and why.

A release gate in pytest, 47 tests, must pass before anything is published. It checks the
outputs (valid COGs on the right grid, checksums, values in range, no replaced product in
any composite, no pass used twice) and that every upstream finding above is either passing
or listed, with a reason, in a known-issues file, so that a new problem cannot slip through
unreviewed. The gate earned its keep: it caught an NDVI of -24 over dark water, where the
-0.1 offset made both reflectances slightly negative. NDVI is now computed only where both
are positive.

## Caveats

- **One tile, one orbit, four months.** The findings are what this tile shows; other tiles
  may differ, and the service is a preview that ESA is still changing.
- **Q5's solar check** uses the datatake's start time, not the moment the tile was imaged,
  which is why it agrees with the product to within 0.83° rather than exactly; it is a
  sanity check, which the zenith-for-elevation error fails by up to 37°, 21° at the median.
- **The area-of-interest comparisons** cover four of the 36 chunks in each 10 m band; three
  whole products were compared in full.
- **The composites** use the products' own classification for clouds, with its known
  weaknesses over bright city surfaces and thin cloud.

## How it was made

Python throughout: zarr 3 reads both encodings over HTTPS (ESA's own reader, xarray-eopf,
still needs zarr 2, which does not build on Python 3.14), the standard library's HTTP client
queries both STAC APIs, NumPy does the checks and the composites, rasterio and rio-cogeo
write the COGs, pystac builds the catalog, and pytest runs the release gate. The figure is
matplotlib; the web map is Leaflet.
