# The portfolio as a ready-to-run image: the built site inside stock nginx.
#
# Built by .github/workflows/release.yml on every push to main and published to
# ghcr.io/kazoulidis/gis-portfolio. The VPS pulls it; nothing is built there.
#
# The site is split over layers so that a pull fetches only what changed (see
# docker/split-layers.mjs): the images, downloads and data in 16 buckets by
# project, the 2026 challenge a week at a time, the square thumbnails on their
# own, then the pages. A code change ships a few MB, a new day's map its week,
# and an edited project its bucket, not the whole 850 MB of files. A layer is skipped only if its bytes are identical, so the
# release workflow rewrites the timestamps in every layer (rewrite-timestamp):
# nginx's html folder is otherwise stamped with the time of the build, in every
# layer, which makes them all new. The files are reset here as well, since a
# fresh checkout stamps them with that time too.

# The build runs on the CI machine's own architecture (amd64) even when the
# image is for arm64: the output is plain files, and emulating Node would make
# the build several times slower for nothing.
FROM --platform=$BUILDPLATFORM node:24-slim AS build
# The slim image has no fonts, and the default link-preview card (src/og.ts) draws
# its text at build time: without these every letter comes out as an empty box.
# Liberation stands in for the card's Times New Roman and Arial. The check stops
# the build rather than publishing a broken card.
RUN apt-get update \
 && apt-get install -y --no-install-recommends fontconfig fonts-liberation \
 && rm -rf /var/lib/apt/lists/* \
 && fc-match "Times New Roman" | grep -q Liberation \
 && fc-match Arial | grep -q Liberation
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build \
 && node docker/split-layers.mjs \
 && find /layers dist -type d -exec touch -h -d @0 {} + \
 && find /layers dist -type f -exec sh -c 'for f; do touch -h -d "@$((0x$(md5sum "$f" | cut -c1-7)))" "$f"; done' sh {} +
# Each file is stamped with a time taken from its own contents (the first 7 hex digits of its MD5, a date before 1979), not with 0.
# nginx builds its ETag and Last-Modified from the time and the size, so with every file at 0 a corrected file of the same size kept
# its old ETag and browsers went on using their cached copy. Stamped from its contents, a file's time changes exactly when the file
# does, so an unchanged file still leaves its layer byte for byte the same. The workflow's SOURCE_DATE_EPOCH sits above every such
# time (2^28), so rewrite-timestamp leaves them alone.

FROM nginx:1.29-alpine
# Shown on the package page on GitHub.
LABEL org.opencontainers.image.description="Antonis Kazoulidis's GIS portfolio (portfolio.kazoulidis.com), served by nginx."
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
# A mistake in it stops the build here, not the site on the server.
RUN nginx -t
# Least often changed first.
COPY --from=build /layers/rest00/ /usr/share/nginx/html/
COPY --from=build /layers/rest01/ /usr/share/nginx/html/
COPY --from=build /layers/rest02/ /usr/share/nginx/html/
COPY --from=build /layers/rest03/ /usr/share/nginx/html/
COPY --from=build /layers/rest04/ /usr/share/nginx/html/
COPY --from=build /layers/rest05/ /usr/share/nginx/html/
COPY --from=build /layers/rest06/ /usr/share/nginx/html/
COPY --from=build /layers/rest07/ /usr/share/nginx/html/
COPY --from=build /layers/rest08/ /usr/share/nginx/html/
COPY --from=build /layers/rest09/ /usr/share/nginx/html/
COPY --from=build /layers/rest10/ /usr/share/nginx/html/
COPY --from=build /layers/rest11/ /usr/share/nginx/html/
COPY --from=build /layers/rest12/ /usr/share/nginx/html/
COPY --from=build /layers/rest13/ /usr/share/nginx/html/
COPY --from=build /layers/rest14/ /usr/share/nginx/html/
COPY --from=build /layers/rest15/ /usr/share/nginx/html/
COPY --from=build /layers/week1/ /usr/share/nginx/html/
COPY --from=build /layers/week2/ /usr/share/nginx/html/
COPY --from=build /layers/week3/ /usr/share/nginx/html/
COPY --from=build /layers/week4/ /usr/share/nginx/html/
COPY --from=build /layers/squares/ /usr/share/nginx/html/
COPY --from=build /app/dist/ /usr/share/nginx/html/
