---
title: 'A Map You Can Hear'
summary: 'A 1904 piece for flute and piano with a map of Greece hidden in its first minute, too high and too quiet to notice. The A2 sheet shows the finished picture. Press play, and it draws itself again from the sound.'
date: 2026-12-31
category: 'competitions'
fields: ['cartography']
context: 'Made for the 54th CaGIS Map Design Competition'
tags: ['ArcGIS Pro', 'Python', 'Signal processing', 'Web Audio', 'Copernicus', 'EMODnet']
image: '/images/a-map-you-can-hear-a2-wide.webp'
imageFull: '/images/a-map-you-can-hear-a2-full.webp'
imageAlt: 'Printed A2 portrait sheet on a near-black ground: a spectrogram in purple, orange and pale yellow, in which a shaded map of Greece with its islands and seabed stands out among short bright dashes of flute and piano notes, with place names, seconds along the bottom and kilohertz up the side. Below, an explanation, a picture of where the map hides among all the pitches, and a key.'
imageLabel: 'A2 sheet'
thumbnail: '/images/a-map-you-can-hear-a2-square.webp'
thumbnailAlt: 'A spectrogram in which a map of Greece glows orange among the dashes of musical notes'
dataSource:
  - label: 'George Enescu, Cantabile et Presto (1904), performed by Alexander Murray (flute) and Martha Goldstein (piano), Al Goldstein Archive, via IMSLP - EFF Open Audio License; this version is shared under the same license'
    href: 'https://imslp.org/wiki/Cantabile_et_presto_(Enescu,_George)'
  - label: 'Copernicus DEM GLO-90 - the land'
    href: 'https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM'
  - label: 'EMODnet Bathymetry DTM 2024 - the seabed'
    href: 'https://emodnet.ec.europa.eu/en/bathymetry'
  - label: 'Hellenic Statistical Authority (ELSTAT) - the Greek coast and boundaries, which separate Greece from its neighbors'
    href: 'https://www.statistics.gr/en/digital-cartographical-data'
downloads:
  - label: 'A2 sheet'
    href: '/downloads/a-map-you-can-hear-a2.pdf'
    note: 'PDF · 420 × 594 mm · 12.5 MB'
  - label: 'The recording with the hidden map'
    href: '/downloads/30dmc-2026-day-25-recording.flac'
    note: 'FLAC · 5:42 · 14.8 MB · open it in any spectrogram viewer'
  - label: 'Video of the full-screen map'
    href: '/downloads/a-map-you-can-hear-video.mp4'
    note: 'MP4 · 1:26 · with sound · 9.5 MB'
  - label: 'Video of the A2 sheet'
    href: '/downloads/a-map-you-can-hear-a2-video.mp4'
    note: 'MP4 · 1:26 · with sound · 24 MB'
map: '/data/30dmc-2026-day-25-spectro.json'
mapComponent: 'sheet-player'
mapCaption: 'Click the sheet to read it up close. Press play, and your browser empties the picture and draws it again from the sound.'
links:
  - label: 'Open the interactive map full screen'
    href: '/a-map-you-can-hear'
---

Press play under the sheet and wait a minute, or
**[open the map full screen](/a-map-you-can-hear)**.

It sounds like a recording of *Cantabile et Presto*, which George Enescu wrote in
1904 for flute and piano, and it is one. But in its first minute, in pitches too
high and too quiet to notice, it carries a shaded map of Greece: the mountains,
the islands, the seabed and, very faintly, the coasts around it.

Sound can be drawn as a spectrogram: time runs from left to right, pitch from
bottom to top, and the louder a pitch, the brighter that point. Draw this
recording that way and Greece appears, in its true shape and to scale. One second
of music is 14.3 km from west to east, and one kilohertz is 99.4 km from south to
north.

The first version was an A4 sheet for
[Day 25 of the 30 Day Map Challenge](/projects/30dmc-2026-day-25-is-this-a-map),
whose prompt was "Is this a map?".

## Two ways to see it

- **On the sheet**, the whole minute is printed at 1:2,400,000, with the notes of
  the flute and the piano left in place around the land. Play it and the picture
  empties, then fills again as the music goes.
- **Full screen**, the map starts black and its key speaks only of sound: time,
  pitch, loudness. When the last island has played, the same key gains the terms
  of a map. Point anywhere to read a moment and a pitch as a latitude and a
  longitude.

## How it was made

- **The recording** is from IMSLP, the free music library, under a license
  that allows changes. It was cleaned of its hiss first: the steady noise of
  the old recording was learned from the whole piece and turned down wherever
  no note rises above it.
- **The image** is a shaded relief of Greece at one pixel per square
  kilometer, from the Copernicus elevation model on land and the EMODnet
  bathymetry at sea. Brightness was chosen to become loudness: the coastline
  loudest, the land louder the higher it is, the seabed softer the deeper it
  goes, the neighbors a faint murmur.
- **Into sound**: each column of the image became the pitches of a few
  hundredths of a second. An image only says how loud each pitch is, not how
  its waves line up, so the alignment was found by repeated guessing and
  correcting (the Griffin-Lim method) until the sound drew the image back.
- **Into the music**: the result was mixed in 36 dB below the music, between
  10 and 19 kHz, where the flute and piano are quietest and the ear is least
  sensitive. In a listening test the two versions could not be told apart.
- **For the web**, the recording is an MP3 at 256 kbit/s, the format that
  kept the map sharpest of those tested; AAC, Opus and smaller MP3s blurred it
  more. The lossless FLAC is in the downloads.
