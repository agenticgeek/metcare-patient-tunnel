/**
 * Shared handle to the active Lenis instance so overlays (e.g. the form modal)
 * can pause page smooth-scrolling while they are open. Lenis drives scrolling
 * from JS, so `overflow: hidden` on <body> alone does not stop the page from
 * moving behind a modal — we must stop Lenis explicitly.
 */
type LenisLike = {
  stop: () => void;
  start: () => void;
  scrollTo: (target: number, options?: { immediate?: boolean; force?: boolean }) => void;
};

let instance: LenisLike | null = null;

export function setLenisInstance(l: LenisLike | null) {
  instance = l;
}

export function stopLenis() {
  instance?.stop();
}

export function startLenis() {
  instance?.start();
}

/**
 * Jumps the page to the very top. Lenis keeps its own scroll target, so a bare
 * window.scrollTo can be undone by it on the next frame: move both.
 */
export function scrollPageToTop() {
  instance?.scrollTo(0, { immediate: true, force: true });
  window.scrollTo(0, 0);
}
