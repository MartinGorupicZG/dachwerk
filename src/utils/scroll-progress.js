import { onSmoothScroll } from './smooth-scroll.js';

const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');

export const clamp = (value) => Math.min(1, Math.max(0, value));

/* Calls measure(rect, screen) with the position of the element on every scroll step
   and writes the CSS variables it returns. Positions are read from the screen, so
   pinned sections above cannot offset them. With reduced motion the variables are
   removed and the values from the stylesheet apply. */
export const trackScroll = (element, measure) => {
	let queued = false;
	let names = [];
	const update = () => {
		queued = false;
		if (!motion.matches) return names.forEach((name) => element.style.removeProperty(name));
		const values = measure(element.getBoundingClientRect(), window.innerHeight);
		names = Object.keys(values);
		for (const name of names) element.style.setProperty(name, values[name]);
	};
	const queue = () => {
		if (queued) return;
		queued = true;
		requestAnimationFrame(update);
	};

	update();
	onSmoothScroll(update);
	window.addEventListener('scroll', queue, { passive: true });
	window.addEventListener('resize', queue);
	motion.addEventListener('change', queue);
};
