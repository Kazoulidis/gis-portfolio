---
title: 'Diploma Thesis: Road Emissions of Thessaloniki, Street by Street'
summary: 'A method that shares gridded road-transport emissions over individual roads, using taxi GPS records and bus timetables. Applied to Greater Thessaloniki for 2025, and graded 10/10.'
# The day the university library certified the deposit. The cover says June 2026.
date: 2026-07-08
category: 'school'
fields: ['transport', 'energy-environment']
context: 'Diploma thesis · Aristotle University of Thessaloniki · Graded 10/10'
tags: ['Python', 'Floating Car Data', 'Map matching', 'Hidden Markov model', 'Emissions', 'CAMS', 'OpenStreetMap', 'GeoPandas', 'ArcGIS Pro']
image: '/images/thesis-emissions-map.webp'
imageFull: '/images/thesis-emissions-map-full.webp'
imageLabel: 'Result map from the thesis'
imageAlt: 'Map of Greater Thessaloniki with every road colored by its yearly emissions per kilometer, from pale yellow under 100 tonnes of CO2 equivalent to red between 4,000 and 8,000; the city streets are mostly yellow, and the main roads into and out of the city are orange and red'
thumbnail: '/images/thesis-emissions-square.webp'
thumbnailAlt: 'The roads of Thessaloniki and its surroundings colored by yearly emissions per kilometer, from pale yellow for side streets to orange and red for the main roads'
dataSource:
  - label: 'Copernicus Atmosphere Monitoring Service - CAMS-GLOB-ANT global anthropogenic emissions, road transport, 2025'
    href: 'https://eccad.sedoo.fr/'
  - label: 'Hellenic Institute of Transport (IMET) - GPS records of the Taxiway taxi fleet'
  - label: 'OpenStreetMap contributors - road network at the end of 2025, from Geofabrik'
    href: 'https://www.openstreetmap.org/copyright'
  - label: 'Thessaloniki Transport Authority (OSETH) - bus routes and timetables'
links:
  - label: 'Full thesis in the university repository (in Greek)'
    href: 'https://ikee.lib.auth.gr/record/374793'
draft: false
---

Global emission inventories give road-transport pollution as one value for each grid cell. Over
Thessaloniki a cell is about 11 by 8.5 km, so a ring road and a quiet side street share the same
number. City planning and air-quality work need to know **which streets** the emissions come from.

My thesis takes the total of each cell and shares it over the roads inside it, according to how much
traffic each road carries. It covers Greater Thessaloniki for every month of 2025, for ten pollutants
and greenhouse gases.

## Data

| Source | What it gives |
| --- | --- |
| CAMS-GLOB-ANT, 0.1° grid, monthly | The emissions to share out |
| GPS records from about 1,000 taxis, some 60 million points a month | Where and when vehicles drive |
| OpenStreetMap, end of 2025 | The roads, about 4,670 km |
| Bus routes and timetables | Which roads carry buses, and how many |

## Method

1. **Rebuild the trips.** The taxi records have no vehicle ID, for privacy. I joined the points back
   into short trips using time, speed, direction and distance along the road network.
2. **Match them to roads.** A hidden Markov model finds the most likely road for each trip. Points
   that are too isolated for it go to the nearest road.
3. **Weigh each road.** The weight is 90% taxi activity and 10% bus activity, both multiplied by the
   road's length. Buses count only on the roads they use.
4. **Share out each cell.** Every road gets its part of the cell's emissions, month by month. The
   roads of a cell always add up to the original total, so nothing is added or lost.

## Results

The map at the top shows the greenhouse gases of 2025, in tonnes of CO₂ equivalent per kilometer of
road (its legend is in Greek). These are the five roads with the highest yearly totals:

| Road | Length | t CO₂eq a year | per km |
| --- | --- | --- | --- |
| Thessaloniki - Nea Moudania | 49.7 km | 64,780 | 1,303 |
| Egnatia Odos motorway | 70.6 km | 35,463 | 502 |
| Florina - Thessaloniki | 37.0 km | 32,450 | 876 |
| Thessalonikis | 7.6 km | 21,545 | 2,828 |
| Monastiriou | 9.1 km | 15,741 | 1,739 |

Among the ten highest, Megalou Alexandrou has the most per kilometer: 3,277 tonnes on 2.3 km.

**Do the months make sense?** I compared the nitrogen oxides on the roads within 300 m of the
Kalamaria air-quality station with what the station measured. The months rank in nearly the same
order (Spearman correlation about 0.85), with the lowest values in August. This checks the timing
only. It does not prove that each road has the right amount.

## Limits

- The GPS records come only from taxis, which do not drive like the rest of the traffic.
- There was no data on trucks, and no archive of past bus trips.
- The 90/10 split between general traffic and buses is an assumption.

## Where it went next

I kept working on these limits after I graduated. The result is
[GRAVEL](/projects/gravel-road-emissions), which works anywhere in the world, separates the vehicle
classes, replaces the taxi records with a model trained on traffic counts, and gives an uncertainty
range for every road.
