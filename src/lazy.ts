/**
 * Run `start` once `el` comes near the viewport, not on page load.
 *
 * The interactive maps sit below the finished map image, out of view when a
 * page opens, yet each one downloads megabytes of data and basemap tiles as
 * soon as it starts. Starting them on approach means a visitor who only reads
 * the page never pays for the map, while the margin starts it just before it
 * scrolls into view.
 *
 * The margin must stay smaller than the gap between the bottom of the window
 * and the map when a page opens: about 400 px on an 800 px laptop window,
 * because the maps sit ~1,200 px down, below the finished map image. 600 px
 * was measured to start every map on open, defeating the point.
 */
export function whenNear(el: Element, start: () => unknown, margin = '200px 0px') {
  // A start that fails must say so on the page: without this a file that does
  // not arrive leaves a blank box and controls that do nothing.
  const run = async () => {
    try {
      await start();
    } catch (err) {
      console.error(err);
      showLoadError(el, err);
    }
  };
  if (!('IntersectionObserver' in window)) {
    void run();
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        void run();
      }
    },
    { rootMargin: margin },
  );
  observer.observe(el);
}

/** Say on the page that `el` could not start, and take away its "Loading" note. */
function showLoadError(el: Element, err: unknown) {
  el.querySelectorAll('[data-loading], [data-status]').forEach((note) => note.remove());
  if (el.querySelector('.map-error')) return;
  const p = document.createElement('p');
  p.className = 'map-error';
  p.setAttribute('role', 'status');
  p.textContent = /webgl/i.test(String(err))
    ? 'This 3D view needs WebGL, which is not available in this browser.'
    : 'This map’s data could not be loaded.';
  el.append(p);
}

/**
 * Call `draw` on every animation frame, but only while `el` is on screen. The
 * 3D views redraw all the time; without this they keep the graphics card busy
 * for as long as the page is open, however far down the visitor has read.
 */
export function drawWhileVisible(el: Element, draw: (now: number) => void) {
  let visible = false;
  let raf = 0;
  const frame = (now: number) => {
    raf = 0;
    if (!visible) return;
    draw(now);
    raf = requestAnimationFrame(frame);
  };
  new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(frame);
  }).observe(el);
}
