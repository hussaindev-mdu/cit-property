/**
 * Rich, GPU-heavy motion (blur-to-clear reveals, parallax, clip-path image
 * reveals) only runs on large screens with a mouse. Phones and tablets get
 * lighter fade/slide animations — animating CSS `filter` and scroll-linked
 * transforms causes flicker there, especially beneath backdrop-filter glass.
 */
export const richMotion =
  typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)').matches
    : false

/** Blur-to-clear when rich; nothing on mobile. Always ends with `filter: none`. */
export const blurIn = (px) => (richMotion ? { filter: `blur(${px}px)` } : {})
export const blurOut = richMotion ? { filter: 'blur(0px)', transitionEnd: { filter: 'none' } } : {}

/**
 * Phones & tablets: no animation at all. Components render directly in their
 * final state (`initial={NO_MOTION ? false : …}`) and main.jsx sets
 * MotionGlobalConfig.skipAnimations so any remaining transitions are instant.
 */
export const NO_MOTION = !richMotion
