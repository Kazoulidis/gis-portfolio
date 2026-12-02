---
title: 'Checking a Nautical Chart: Rhode Island in S-57 and S-102'
summary: 'NOAA''s electronic navigational charts of Rhode Island, read from S-57 in Python and run through the checks a chart producer runs on the data and on its release; set against NOAA''s 2023 multibeam survey of the Sakonnet River; and the survey written out as an S-102 bathymetric surface. Four of the 49 cells turn out to be cancellations; in the Sakonnet the charted depths still come from a 1962 survey, and the new survey is deeper at 92% of them. NOAA''s own S-102 for the same cells, checked here too, already carries the new survey.'
date: 2026-12-02
category: 'misc'
fields: ['bathymetry', 'cartography']
context: 'Personal project'
featured: true
tags: ['Python', 'GDAL', 'S-57', 'S-100', 'S-102', 'Hydrography', 'Data validation', 'ArcGIS Pro', 'Leaflet']
image: '/images/enc-rhode-island-wide.webp'
imageFull: '/images/enc-rhode-island-full.webp'
imageAlt: 'Printed A4 sheet titled Checking a Nautical Chart: the Sakonnet River at 1:60,000 with the 2023 survey depths in blues over the chart''s pale depth areas, and the charted soundings as dots, mostly yellow where the survey is deeper, some white where it agrees and two red where it is shoaler, labelled with the charted and surveyed depths; the three charted dangers circled and numbered; a note that the survey is striped where its multibeam lines ran apart; an inset of the 45 live chart cells over Narragansett Bay; in the side panel a legend, a table of nine checks on the charts and their release, a histogram of survey minus chart at the 205 soundings, the three charted dangers, a summary and the sources'
thumbnail: '/images/enc-rhode-island-square.webp'
thumbnailAlt: 'The Sakonnet River with the 2023 survey depths in blues and the charted soundings as yellow, white and red dots'
dataSource:
  - label: 'NOAA Office of Coast Survey - Electronic Navigational Charts (S-57): the Rhode Island exchange set, cells US5MA1FC and US5PVDDF, and the ENC product catalog, 2 December 2026. Office of Coast Survey (2001), doi:10.25923/jyyk-j845'
    href: 'https://charts.noaa.gov/ENCs/ENCs.shtml'
  - label: 'NOAA National Centers for Environmental Information - hydrographic survey H13485, Sakonnet River, June 2023: 50 cm multibeam grids (BAG) at MLLW and the descriptive report'
    href: 'https://www.ngdc.noaa.gov/nos/H12001-H14000/H13485.html'
  - label: 'NOAA Office of Coast Survey - S-102 bathymetric surfaces (ed. 3.0.0) for cells US5MA1FC and US5PVDDF, issued September 2026, on the Registry of Open Data on AWS'
    href: 'https://registry.opendata.aws/noaa-s102/'
  - label: 'IHO - S-101 Feature Catalogue (Ed. 1.0.0) and S-65 Annex B, S-57 to S-101 conversion guidance, for the S-101 names'
    href: 'https://iho.int/en/s-100-based-product-specifications'
downloads:
  - label: 'Full-resolution sheet'
    href: '/downloads/enc-rhode-island-map.jpg'
    note: 'JPEG · 7016 × 4961 · 2.7 MB'
  - label: 'Square map'
    href: '/downloads/enc-rhode-island-map-square.jpg'
    note: 'JPEG · 4724 × 4724 · 1.2 MB'
  - label: 'The survey as S-102 (not for navigation)'
    href: '/downloads/102TESTH13485SKN.h5'
    note: 'HDF5 · S-102 3.0.0 · 3.1 MB'
  - label: 'Data checks, per cell'
    href: '/downloads/enc-rhode-island-checks.csv'
    note: 'CSV · 13 kB'
  - label: 'Release checks, per cell'
    href: '/downloads/enc-rhode-island-release-checks.csv'
    note: 'CSV · 3 kB'
  - label: 'Charted soundings against the survey'
    href: '/downloads/enc-rhode-island-soundings-vs-survey.csv'
    note: 'CSV · 16 kB'
  - label: 'S-102 checks, NOAA''s files and this project''s'
    href: '/downloads/enc-rhode-island-s102-checks.csv'
    note: 'CSV · 2 kB'
  - label: 'NOAA''s S-102 against the survey, by source'
    href: '/downloads/enc-rhode-island-s102-vs-survey.csv'
    note: 'CSV · 1 kB'
layers:
  - name: 'Approach cells (1:45,000)'
    src: '/data/enc-rhode-island-cells-approach.geojson'
    color: '#2f6f8f'
  - name: 'Harbor cells (1:12,000-1:22,000)'
    src: '/data/enc-rhode-island-cells-harbor.geojson'
    color: '#c2410c'
  - name: 'Survey H13485 (2023): depth 0-10 m'
    src: '/data/enc-rhode-island-survey-depth.webp'
    bounds: [[41.50772, -71.285759], [41.645951, -71.154739]]
    color: 'linear-gradient(90deg, #d9eef2, #3f8fb0, #0e3557)'
  - name: 'Charted soundings: survey deeper, within 1 ft, shoaler'
    src: '/data/enc-rhode-island-soundings.geojson'
    color: '#e0a800'
  - name: 'Charted dangers inside the survey'
    src: '/data/enc-rhode-island-dangers.geojson'
    color: '#1e2a30'
  - name: 'Soundings deeper than their depth area (check C4), approach and harbor cells'
    src: '/data/enc-rhode-island-flagged.geojson'
    color: '#6a1b9a'
    visible: false
mapCaption: 'Click a cell for its scale and edition, a sounding for the charted and surveyed depth, a danger for what the survey found there. On the Sakonnet River the survey''s depths are in blues, shoalest in each 5 m, and the dots are colored by it: yellow deeper than charted by over 1 ft, gray within 1 ft, red shoaler. Live cells only. Not for navigation.'
---

Electronic navigational charts (ENCs) are the charts a ship's ECDIS displays. They
are not pictures but databases in the IHO S-57 format: every depth area, contour,
sounding, rock and buoy is an object with attributes. Before a hydrographic office
releases one, the data is checked against rules of the kind in IHO S-58, and the
release itself is checked: complete, intact and current. When a new survey comes
in, the chart is compared with it. Under the newer S-100 framework, surveys and
charts move to new product specifications, S-102 for bathymetry and S-101 for ENCs.

This project does each of these for NOAA's charts of Rhode Island, in Python.

## The charts

NOAA publishes its ENCs free. The Rhode Island exchange set holds 47 cells, and two
more harbor cells over the Sakonnet River are filed under Massachusetts because they
cross the state line. All 49 were read with GDAL's S-57 driver, their 65 updates
applied, as NOAA issued them on 2 December 2026.

Four of the 49 are not charts any more. Their last update gives edition 0, which in
S-57 cancels a cell: US2EC03M, US2EC04M, US3NY01M and US4CN22M, the old
small-scale cells, withdrawn between July and September 2026. NOAA still distributes
such a cell so that the cancellation reaches every user, and GDAL applies the update
without dropping the cell's features, so a reader that does not look for it treats
a withdrawn chart as live. Everything below uses the 45 live cells:

| Usage band | Scale | Live cells |
| --- | --- | --- |
| Coastal | 1:350,000 | 1 |
| Approach | 1:45,000 | 6 |
| Harbor | 1:12,000-1:22,000 | 38 |

Together they hold 44,011 features in 90 object classes, 17,471 of them soundings.
The harbor cells are laid out on NOAA's new regular grid, each about 52 km².

## Checks on the data

The checks are of the kind S-58 sets out, not an implementation of it: each rule is
written plainly in the code, and each finding is kept with its geometry.

| Check | Tested | Result |
| --- | --- | --- |
| C1 Every area feature is valid geometry | 7,921 | pass |
| C2 The seabed cover (depth areas, land, dredged and unsurveyed areas, docks) has no gaps and no overlaps inside each cell | 3,195 | pass |
| C3 Every depth area has a minimum depth, not greater than its maximum | 2,577 | pass |
| C4 No sounding is shoaler than its depth area, or deeper by over 1 ft | 17,471 | 126 flagged |
| C5 Every depth contour carries a value, the boundary value of the areas it lies between | 2,582 | pass |
| C7 Cells of the same usage band do not overlap | 718 pairs | 2 flagged |

**C4.** No sounding is shoaler than its depth area, the error that matters for
safety. 353 are deeper than their area's maximum, 227 of them by under 1 ft: NOAA
holds depths in meters converted from feet and fathoms, so a 1.9 m sounding in a
0-1.8 m (0-6 ft) area still reads 6 ft. The other 126 lie in 20 cells, 113 of them at
harbor scale. The largest is a 39 m sounding in a 20-30 m area (US5RI1DB); the most
telling, a 6.1 m sounding inside a 0-2 m area (US5PVDDD), the kind a producer would
query. This check matters beyond S-57: in S-101 a sounding cannot say it is shoaler or
deeper than its surroundings, and the IHO's conversion guidance tells converters to
work it out by comparing each sounding with its covering depth area, as C4 does.

**C7.** Two pairs of harbor cells overlap by slivers of 406 m² and 106 m² where they
should meet edge to edge.

**Dangers of unknown depth.** 1,248 of the 4,469 rocks, obstructions and wrecks are
always under water and charted without a depth. That is how a danger of unknown
depth is charted, so it is reported, not failed.

## Checks on the release

| Check | Tested | Result |
| --- | --- | --- |
| C8 Every file in each exchange set, as downloaded, is in its catalog (CATALOG.031) with a matching CRC32 | 49 cells | pass |
| C9 Each cell's updates run 1 to N without a gap, with the base edition and issue dates in order | 49 cells | pass, 4 cancellations |
| C10 Each cell is at NOAA's current edition and update, in its live product catalog | 49 cells | pass |

NOAA's catalog writes each CRC without leading zeros (C0CCF36 for 0C0CCF36), so the
CRCs are compared as numbers. The product catalog is NOAA's ISO 19115 XML, 52 MB,
read over HTTPS into memory: its edition field, "2.17", is edition 2 with 17 updates.
At the median a cell was last issued 272 days earlier; the newest, 7 days.

## The chart against the 2023 survey

In June 2023 NOAA's Navigation Response Team surveyed 10.3 km² of the Sakonnet River
with a Kongsberg EM 2040C multibeam, gridded at 50 cm and reduced to mean lower low
water, the charts' own datum. Its report, approved in June 2024, finds it adequate
to supersede the charted data. The survey also ran a side-scan sonar, submitted as
a 200% mosaic: in the shallows the multibeam lines ran apart, which is why the grid is
striped there, and the side-scan covered the seabed between them.

On the harbor charts over the survey, all 205 soundings still come from survey
H08397 of 1962. For each, the survey's depth at the same spot (in a 5 m grid of its
shoalest depths) was compared with the charted one:

| | Soundings |
| --- | --- |
| Survey deeper by over 1 ft | 157 |
| Within 1 ft | 46 |
| Survey shoaler by over 1 ft | 2 |

In all, 188 of the 205 (92%) are deeper on the survey than on the chart, 157 of them by over 1 ft.
At the median the survey is 0.49 m deeper, so the old chart errs on the
safe side, as the survey's own report says. Two soundings are too deep on the chart: 3.6 m
where the survey finds 2.86 m, and 8.7 m where it finds 7.47 m. Taking instead the
shoalest survey depth within 10 m, a fair margin for a 1962 position, ten soundings are
shoaler by over 1 ft.

Of the survey ground, 0.01% is shoaler than its charted depth area allows, by over
1 ft, and 2.8% is deeper.

Three dangers are charted inside the survey, numbered on the sheet and the map. One rock awash is found about 10 m from
its charted position. At the second rock awash the survey finds 2.97 m of water and
nothing shoaler than 2.0 m within 100 m; at a wreck charted as always dry, 4.0 m and
nothing shoaler than 3.4 m within 100 m. NOAA's feature file for the survey, which is
not published with the grids, records how its surveyors dealt with each.

## The survey as S-102

S-102 is the S-100 product for bathymetric surfaces, the gridded counterpart of an
ENC's soundings. The survey's two BAG grids, 39.5 million nodes, were reduced to a 5 m
grid of the shoalest depth and the largest uncertainty in each cell, the cautious pair
for navigation, and written with GDAL's S-102 driver:

- **Product:** S-102 edition 3.0.0, 2,108 × 3,017 cells of 5 m, 413,742 of them
  surveyed; depths 0.02-9.89 m below mean lower low water, uncertainty 0.18 m at the
  median and 0.75 m at most.
- **Quality of bathymetric coverage:** one record for the survey with only what its
  report supports: assessed, significant features detected, surveyed 21-29 June 2023,
  survey H13485 by NOAA. Fields the report does not settle, such as full seafloor
  coverage, are left out rather than guessed.
- **Checked:** read back through GDAL, every depth and uncertainty equals the input,
  the grid and empty cells unchanged; the HDF5 structure was inspected group by group.
- **Not an official product:** S-102 allows only WGS 84 grids, so the survey's
  NAD83(2011) coordinates were taken as WGS 84 / UTM 19N (about 1 m apart here), and the
  file carries GDAL's TEST producer code. Not for navigation.

## NOAA's own S-102

NOAA already publishes S-102 for its charts on AWS Open Data, one file per ENC cell.
The two harbor cells over the survey, US5MA1FC and US5PVDDF, have files issued on 23 and
24 September 2026: 4 m grids in UTM 19N at mean lower low water, each with a quality
layer naming the source survey under every node. Both were run through checks of the
kind an S-102 validator makes, and so was this project's file:

| Check | US5MA1FC | US5PVDDF | This project's |
| --- | --- | --- | --- |
| S1 The product specification is S-102 3.0.0 | pass | pass | pass |
| S2 The CRS is one S-102 allows, and the grid's origin, spacing and size agree with its stated bounds | pass | pass | pass |
| S3 The vertical datum is MLLW, the ENCs' sounding datum | pass | pass | pass |
| S4 The file is named after a live ENC cell, and its data lies inside that cell's coverage | pass | pass | - |
| S5 Depths and uncertainties lie inside the ranges the file declares, empty nodes hold only the fill value, and the stored minimum and maximum are true | pass | flagged | pass |
| S6 Every quality id in the grid has a record, and every record is used | pass | pass | pass |

**S5.** US5PVDDF holds "depths" down to -33.9 m, that is, 33.9 m above the datum, while
the depth range the file declares, S-102's -14 to 11,050 m, stops at 14 m above it. All
18,736 nodes beyond the range come from a 2014 lidar elevation model, and every one in a
sample of them lies on land the ENC itself charts. In all, 110,655 of the file's nodes
are more than 3 m above the datum, 99% of a sample of them on charted land.

**Large uncertainties.** Both files give uncertainties of up to 53 m and 77 m. They are not
errors. They lie in areas the quality layer calls "Generalization", marked unassessed and
dated 10 February 1807, the day the Survey of the Coast was founded, so no survey at all:
shallow water, half a meter deep at the median, filled in between the surveys and the
shore. There the uncertainty is 10% of the distance to the nearest measured node, to
within 0.2 m at the median, so a node 130 m from any sounding carries 13 m. An ECDIS
reading the S-102 should treat those depths as unknown, which is what the numbers say.
Only a survey of the shallows would bring them down.

**Against the survey.** NOAA's S-102 already uses H13485: over the survey, 99.4% of its
645,070 nodes name it as their source. Its depths agree with this project's 5 m grid of
the survey within 1 ft at 99.6% of them, with a median difference of 2 mm, an independent
check on how the survey was read here. For these cells, then, the S-102 is ahead of the
S-57 chart: the chart's soundings still come from 1962, the bathymetric surface from 2023,
with NOAA's multibeam surveys of 2021 and 2022 alongside.

## From S-57 to S-101

S-101, the ENC under S-100, keeps most of S-57's objects under new names. For the
classes this project reads, as the IHO's S-101 Feature Catalogue and its S-57 to
S-101 conversion guidance (S-65 Annex B) give them:

| S-57 | S-101 |
| --- | --- |
| DEPARE (DRVAL1, DRVAL2) | DepthArea (depthRangeMinimumValue, depthRangeMaximumValue) |
| DEPCNT (VALDCO) | DepthContour (valueOfDepthContour) |
| SOUNDG | Sounding, which no longer allows exposition of sounding |
| LNDARE, DRGARE, UNSARE | LandArea, DredgedArea, UnsurveyedArea |
| WRECKS, UWTROC (VALSOU, WATLEV) | Wreck, UnderwaterAwashRock (valueOfSounding, waterLevelEffect) |
| OBSTRN | Obstruction; Foul Ground where CATOBS is 7 |
| M_COVR | DataCoverage, combining M_COVR and M_CSCL |
| M_QUAL (CATZOC) | QualityOfBathymetricData, with CATZOC split into position and depth accuracy and seafloor coverage |

## Caveats

- **Not S-58.** The checks follow its kind of rules but not its full set or wording, and
  an ENC that passes them is not validated.
- **Datums.** The survey is in NAD83(2011), the charts in WGS 84; the two differ by about
  1 m here, far below chart precision, and the survey was not shifted.
- **The survey's report is a field product,** marked preliminary; NOAA's final
  disposition is what it puts on the chart.
- **The 1 ft margin** absorbs NOAA's feet-to-meters rounding; tighter or looser margins
  change the counts, not the pattern.
- **The S-102 checks** are of the kind an S-102 validator makes, not the IHO's own test
  set. S4 tests a sample of 5,000 nodes per file.
- **The sheet's depth tints come from the harbor cells,** dredged channels included. A
  strip along its top edge, outside them, is left untinted: the approach cell there,
  US4RI1EB, has one 192 km² depth area of 0-1.8 m with no soundings in it, where the
  harbor cell next to it has 5-20 m.
- **Not for navigation.** The charts and the S-102 file here are copies and derivatives,
  not official NOAA products.

## How it was made

GDAL's S-57 driver (through pyogrio) reads each cell with its updates applied, and each
cell's last update is checked for a cancellation. The checks, the release checks and
the comparison are Python: geopandas and shapely for the vectors, rasterio for the
survey's BAG grids, read in blocks, and SciPy for the 10 m search; zlib for the CRCs and
the standard library's HTTP client for NOAA's catalog. The S-102 file is GDAL's S-102
driver, checked with GDAL and h5py, which also read NOAA's S-102 files for their checks. The sheet was laid out in ArcGIS Pro with arcpy,
on the house layout; the web map is Leaflet.
