/**
 * Leave the mouse wheel to the page until a map is pressed, and give it back
 * once the pointer leaves. Without this, scrolling down a page stops at every
 * map the pointer crosses and zooms it instead.
 *
 * `zoom` is anything that can switch wheel zoom on and off: Leaflet's
 * `map.scrollWheelZoom`, MapLibre's `map.scrollZoom`, or a small object around
 * three.js controls. Heard in the capture phase, so zoom is already on when a
 * touch or a drag reaches the map itself.
 */
export function wheelAfterPress(box: HTMLElement, zoom: { enable: () => unknown; disable: () => unknown }) {
  zoom.disable();
  box.addEventListener('pointerdown', () => void zoom.enable(), { capture: true });
  box.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') zoom.disable(); });
}

/** The same for three.js OrbitControls, which has a flag instead of two methods. */
export const orbitZoom = (controls: { enableZoom: boolean }) => ({
  enable: () => { controls.enableZoom = true; },
  disable: () => { controls.enableZoom = false; },
});
