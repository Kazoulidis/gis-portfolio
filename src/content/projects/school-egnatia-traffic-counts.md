---
title: 'Egnatia and 3is Septemvriou: A Day of Traffic at One Junction'
summary: 'Camera counts from a central Thessaloniki junction, in five-minute steps for eleven movements: the peak hour, its peak hour factor and a flow diagram drawn to scale, which I made. Rechecked from the raw counts, the group day turned out to be a Sunday in July.'
date: 2022-01-11
created: 2026-12-04
category: 'school'
fields: ['transport']
context: 'Coursework · Transport Network and System Design · Aristotle University of Thessaloniki'
tags: ['Traffic counts', 'Peak hour', 'Peak hour factor', 'Turning movements', 'Excel', 'AutoCAD', 'Python', 'Team project']
image: '/images/egnatia-traffic-wide.webp'
imageFull: '/images/egnatia-traffic-full.webp'
imageAlt: 'Flow diagram of the Egnatia and 3is Septemvriou junction at 1:500, over a line drawing of the curbs and buildings. Colored bands trace the eleven turning movements, each as wide as its peak-hour volume: a broad blue band for Egnatia toward the center, 928 vehicles, and a broad orange one for Egnatia the other way, 701; green, red and yellow bands for the turns and for 3is Septemvriou, from 30 to 258 vehicles, with each volume written at the end of its band.'
thumbnail: '/images/egnatia-traffic-square.webp'
thumbnailAlt: 'Colored bands of different widths crossing at a junction, drawn over curb lines'
dataSource:
  - label: 'Five-minute camera counts for the junction, July and August 2018, supplied with the course'
downloads:
  - label: 'Peak-hour flow diagram, 1:500'
    href: '/downloads/egnatia-traffic-flow-diagram.jpg'
    note: 'JPEG · 2487 × 2339 · 0.6 MB'
links:
  - label: 'Thermi: an urban plan, from the municipality to the street grid'
    href: '/projects/school-thermi-urban-plan'
---

Egnatia is the main east-west street of central Thessaloniki, and 3is
Septemvriou crosses it at the university, between the waterfront and the
ring road. A camera at the junction counted every vehicle in five-minute
bins for each of its eleven turning movements. The course split the file
among the groups, one day each, and asked for six slides: a sketch of the
junction at 1:500, the 24-hour profile in 15-minute and hourly steps, the
peak hour with its peak hour factor and flow rate, and a diagram of the
peak-hour flows with each band as wide as its volume.

Our group had 22 July 2018. We found the peak at 21:30-22:30, with 2,393
vehicles, a peak hour factor of 0.939 and a flow rate of 2,548 vehicles per
hour. I drew the maps: the 1:500 sketch of the junction and, in AutoCAD,
the flow diagram above.

## The recount

In 2026 I recounted the day from the raw camera file in Python, with the
brief's convention that the day runs from 00:05 to midnight. The peak hour
is the same, 21:30-22:30, but it holds 2,423 vehicles: the first two quarter
hours match ours, the last two are 10 and 20 vehicles short in our table.
With 657 vehicles in the busiest quarter, the peak hour factor is 0.922 and
the flow rate 2,628 vehicles per hour.

The day itself is the bigger finding. 22 July 2018 was a Sunday, and the
brief asked for a typical working day. Set against the days around it, the
Sunday has no morning rush and climbs slowly to a peak late in the evening.
The Friday and the Monday peak between 17:45 and 19:00 with nearly 3,500
vehicles, more than 40% above the Sunday's hour.

<figure>
  <img src="/images/egnatia-traffic-profile.webp" width="1600" height="780" loading="lazy" alt="Line chart of vehicles per 15 minutes over 24 hours at the junction, for four days in July 2018. Friday 20 and Monday 23 July climb steeply from 06:00 to about 800 and stay there until evening, peaking near 950 around 18:00. Saturday 21 July rises more slowly to about 550. Sunday 22 July, in red, climbs slowly from 100 at 04:00 to about 400 at midday and 650 at its peak between 21:30 and 22:30, shaded; it is the lowest line all day until the late evening." />
  <figcaption>The group's Sunday against the Friday, Saturday and Monday around it.</figcaption>
</figure>

Our per-movement table, which the flow diagram draws, does not add up to
our own hour. It sums to 2,659, 266 more than the 2,393 we reported, and
every movement is 4 to 20% above the recount. One label also differs: the
diagram shows 254 where the table has 245.

<figure>
  <img src="/images/egnatia-traffic-movements.webp" width="1600" height="920" loading="lazy" alt="Horizontal bar chart of peak-hour volume for each of the eleven movements, the group's table in orange beside the recount in blue. Egnatia westbound through, 928 against 845; Egnatia eastbound through, 701 against 638; 3is Septemvriou southbound right, 258 against 232, and through, 245 against 228; the turns under 140 in both. The group table sums to 2,659, the recount to 2,423." />
  <figcaption>Peak-hour volume per movement: our table against the camera file.</figcaption>
</figure>

The camera file runs from 19 July to 2 August, and only its first days are
fit to compare. From 24 July the daily totals fall on every movement at
once, from 53,000 vehicles on Monday 23 July to 12,000 on 2 August, and
Thursday 19 July is missing about four hours. That looks like the counting
failing rather than traffic, so the chart keeps to the full days next to
ours.
