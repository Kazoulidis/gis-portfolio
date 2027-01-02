---
title: 'Day 30 - Pen & Paper: The Thessaloniki Metro, by Hand'
summary: 'The last day of the challenge, drawn by hand: the Thessaloniki metro as it runs today and as the 2040 plan would grow it. Today 19% of the buildings in the eight municipalities it would serve are within 800 m of a station; with the plan, 47%. Click any line or station on the web version.'
date: 2026-11-30
category: '30-day-map-challenge'
fields: ['transport', 'cartography']
context: '#30DayMapChallenge 2026 · Day 30'
cardText: '#30DayMapChallenge 2026 · The metro as it runs today and as the 2040 plan would grow it'
tags: ['Hand-drawn', 'Python', 'Georeferencing', 'Leaflet', 'Public transport']
image: '/images/30dmc-2026-day-30-wide.webp'
imageFull: '/images/30dmc-2026-day-30-full.webp'
imageAlt: 'Hand-drawn A4 sheet titled The Thessaloniki Metro, Drawn by hand, in pencil with colored lines: Line 1 in red and Line 2 to Kalamaria in light blue drawn solid, the planned Line 3 in green and the extensions to Stavroupoli in orange, to the airport in purple and to Thermi in dark blue drawn dashed, with station names along them, municipal boundaries dashed and the Thermaikos Gulf to the south-west; the side column holds a legend, a panel of stations per municipality with filled squares for today and empty ones for 2040, a panel of the share of buildings within 300, 500 and 800 m of a station, a short history and the sources'
thumbnail: '/images/30dmc-2026-day-30-square.webp'
thumbnailAlt: 'Hand-drawn map of the Thessaloniki metro with the open lines in red and blue and the planned lines dashed in green, orange and purple'
dataSource:
  - label: 'Thessaloniki Metro (thessmetro.gr) - the 2040 plan, network map'
    href: 'https://www.thessmetro.gr/to-%cf%83%cf%87%ce%ad%ce%b4%ce%b9%ce%bf-%cf%84%ce%bf%cf%85-2040/'
  - label: '© OpenStreetMap contributors - the open stations, and the buildings (Geofabrik extract of Greece, July 2026)'
    href: 'https://www.openstreetmap.org/copyright'
  - label: 'Wikipedia - Thessaloniki Metro, the Line 2 stations to Kalamaria'
    href: 'https://en.wikipedia.org/wiki/Thessaloniki_Metro'
  - label: 'Hellenic Statistical Authority (ELSTAT) - municipal boundaries and coast'
    href: 'https://www.statistics.gr/en/digital-cartographical-data'
downloads:
  - label: 'Full-resolution scan'
    href: '/downloads/30dmc-2026-day-30-map.jpg'
    note: 'JPEG · 3508 × 2480 · 1.0 MB'
  - label: 'Square scan of the map'
    href: '/downloads/30dmc-2026-day-30-map-square.jpg'
    note: 'JPEG · 2412 × 2412 · 0.5 MB'
layers:
  - name: 'Line 1 (2024)'
    src: '/data/30dmc-2026-day-30-line-1.geojson'
    color: '#d32f2f'
  - name: 'Line 2, to Kalamaria (2026)'
    src: '/data/30dmc-2026-day-30-line-2.geojson'
    color: '#3d9be0'
  - name: 'Line 3 (planned)'
    src: '/data/30dmc-2026-day-30-line-3.geojson'
    color: '#1f9e6a'
  - name: 'To Stavroupoli (planned)'
    src: '/data/30dmc-2026-day-30-stavroupoli.geojson'
    color: '#ef8c1a'
  - name: 'To the airport (planned)'
    src: '/data/30dmc-2026-day-30-airport.geojson'
    color: '#7d4cb0'
  - name: 'To Thermi (planned)'
    src: '/data/30dmc-2026-day-30-thermi.geojson'
    color: '#2c3e9e'
  - name: 'Stations (dark: open, gray: planned)'
    src: '/data/30dmc-2026-day-30-stations.geojson'
    color: '#2b2b2b'
mapCaption: 'The network as traced for the drawing. Click a line or a station for its name and status; switch lines on and off in the legend. The planned stations are placed by their labels on the plan map, so they are approximate.'
draft: false
---

**Prompt:** Pen & paper.

The last day of the challenge, and the only map this month drawn by hand. It is
the Thessaloniki metro: the two lines that run today, and the network the 2040
plan would add around them.

## What the sheet shows

The metro opened on 30 November 2024 with 13 stations, from the New Railway
Station to Nea Elvetia (Line 1, red). On 27 August 2026 Line 2 reached Kalamaria
(light blue). The 2040 plan adds four new lines or extensions, dashed on the
sheet, with 27 new stations:

- **Line 3** (green), from Kordelio and Ano Evosmos through the city center to
  Agia Kyriaki;
- **Line 1 to Stavroupoli** (orange), north from the New Railway Station to the
  Papageorgiou hospital;
- **Line 2 to the airport** (purple), past the airport to the Innovation Center;
- **Line 1 to Thermi** (dark blue).

Two panels ask what that would change.

**Stations per municipality.** Today only Thessaloniki (13) and Kalamaria (5)
have one. With the plan, all eight municipalities it touches would: Kordelio -
Evosmos and Pavlos Melas five each, Pylaia - Chortiatis four, Ampelokipoi -
Menemeni and Thermi three, Neapoli - Sykies one, and Thessaloniki 19. That is 45
in all.

**Buildings within a walk of a station.** Of the 129,211 buildings in those
eight municipalities, the share within a straight-line distance of a station:

| Distance | Today (18 stations) | 2040 plan (45 stations) |
| --- | --- | --- |
| 300 m | 5% | 12% |
| 500 m | 12% | 28% |
| 800 m | 19% | 47% |

## How it was made

The digital part came first. The plan's network map on thessmetro.gr is a
picture with no coordinates, so I georeferenced it on the 18 open stations, whose
positions are known from OpenStreetMap and Wikipedia. An affine fit puts them within 67 m RMS
(77 m when each station is left out in turn). I then traced every line from the
picture's colors in Python, and placed each planned station on its line by its
label.

From that I printed a light A4 template in the house layout, with the frames,
the network and a 4 km grid to help with proportions, and drew the sheet by
hand: lettering and boundaries in pencil, the lines in colored pencil. The
image here is a phone photo of the drawing, flattened, squared to A4 and
cleaned to read like a scan.

## Caveats

- **The planned stations are approximate.** They sit where the plan map labels
  them, not at surveyed sites, so the 2040 figures are approximate too.
- **Straight lines, not walks.** The distances are as the crow flies; a real
  walk is longer.
- **Buildings, not people.** Each OpenStreetMap building counts once, a house
  the same as a block of flats.
- **A plan is a plan.** The 2040 network is a proposal; lines, stations and
  dates can change.

Thank you to everyone who made, shared and commented on maps this month. Seeing
so many takes on the same thirty prompts was the best part of the challenge.
