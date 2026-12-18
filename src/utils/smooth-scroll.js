import Lenis from 'lenis';

/* Smooth wheel scrolling for the whole site (loaded in Layout.astro). It only eases
   the steps of a mouse wheel: the page still scrolls natively, touch is left alone,
   and it is off for people who prefer reduced motion.
   lerp: share of the remaining distance covered per frame; lower = softer, slower. */
const LERP = 0.12;

const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
const listeners = new Set();
let lenis = null;

const toggle = () => {
	lenis?.destroy();
	lenis = motion.matches ? new Lenis({ lerp: LERP, autoRaf: true, anchors: true }) : null;
	lenis?.on('scroll', () => listeners.forEach((listener) => listener()));
};

toggle();
motion.addEventListener('change', toggle);

/* Runs the listener in the same frame as each smoothed step, so that scroll
   animations do not trail one frame behind the page. */
export const onSmoothScroll = (listener) => listeners.add(listener);
