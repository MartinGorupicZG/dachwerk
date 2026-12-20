/* Timber roof frame for the home page: builds the beams in metres, projects them without
   perspective and returns flat faces from the farthest to the nearest.
   x runs along the ridge, y across the house, z up. The pitch is 45 degrees. */
const WIDTH = 8;
const RISE = WIDTH / 2;
const PAIRS = 10;
const SPACING = 2;
const LENGTH = (PAIRS - 1) * SPACING;
const SIZE = 0.3;
const YAW = (17 * Math.PI) / 180;
const TILT = (9 * Math.PI) / 180;
const SCALE = 50;

const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const add = (a, b, k = 1) => a.map((value, i) => value + b[i] * k);
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => a.map((value) => value / Math.hypot(...a));

const [sy, cy, st, ct] = [Math.sin(YAW), Math.cos(YAW), Math.sin(TILT), Math.cos(TILT)];
const view = [sy * ct, cy * ct, -st];
const right = [cy, -sy, 0];
const up = [sy * st, cy * st, ct];
const project = (point) => [dot(point, right) * SCALE, -dot(point, up) * SCALE];

/* side: direction of the beam's width. at: 0–1, when it arrives. Long beams are cut into
   parts, so that sorting by distance also works where beams cross. */
const beam = (from, to, side, at, parts = 1) => {
	const step = add(to, from, -1).map((value) => value / parts);
	return Array.from({ length: parts }, (_, i) => ({ from: add(from, step, i), to: add(from, step, i + 1), side, at, first: i === 0, last: i === parts - 1 }));
};

const X = [1, 0, 0];
const Y = [0, 1, 0];
const along = (y, z, at) => beam([-0.5, y, z], [LENGTH + 0.5, y, z], Y, at, PAIRS * 2);
const frames = Array.from({ length: PAIRS }, (_, i) => i * SPACING);
const lift = SIZE * 0.9; // rafters lie on the purlins

const beams = [
	...along(0, 0, 0),
	...along(WIDTH, 0, 0),
	...frames.filter((_, i) => i % 3 === 0).flatMap((x, i) => [
		...beam([x, 0, 0], [x, WIDTH, 0], X, 0.06 + i * 0.03, 6),
		...beam([x, 2, 0.15], [x, 2, 1.85], X, 0.16 + i * 0.03, 2),
		...beam([x, 6, 0.15], [x, 6, 1.85], X, 0.16 + i * 0.03, 2),
	]),
	...along(2, 2, 0.28),
	...along(6, 2, 0.28),
	...frames.flatMap((x, i) => [
		...beam([x, 2, 2], [x, 6, 2], X, 0.34 + i * 0.02, 4),
		...beam([x, -0.5, -0.5 + lift], [x, WIDTH / 2, RISE + lift], X, 0.42 + i * 0.05, 5),
		...beam([x, WIDTH + 0.5, -0.5 + lift], [x, WIDTH / 2, RISE + lift], X, 0.42 + i * 0.05, 5),
	]),
	...along(WIDTH / 2, RISE - 0.1, 0.36),
];

const pieces = beams
	.map(({ from, to, side, at, first, last }) => {
		const axis = unit(add(to, from, -1));
		const other = unit(cross(axis, side));
		const half = SIZE / 2;
		const corner = (end, a, b) => project(add(add(end, side, a * half), other, b * half));
		const faces = [
			[side, [from, 1, -1], [to, 1, -1], [to, 1, 1], [from, 1, 1]],
			[side.map((v) => -v), [from, -1, -1], [to, -1, -1], [to, -1, 1], [from, -1, 1]],
			[other, [from, -1, 1], [to, -1, 1], [to, 1, 1], [from, 1, 1]],
			[other.map((v) => -v), [from, -1, -1], [to, -1, -1], [to, 1, -1], [from, 1, -1]],
			first && [axis.map((v) => -v), [from, -1, -1], [from, 1, -1], [from, 1, 1], [from, -1, 1]],
			last && [axis, [to, -1, -1], [to, 1, -1], [to, 1, 1], [to, -1, 1]],
		]
			.filter((face) => face && dot(face[0], view) < -0.001)
			.map(([normal, ...corners]) => ({
				shade: normal[2] > 0.3 ? 'top' : Math.abs(normal[0]) > 0.5 ? 'end' : 'side',
				points: corners.map((args) => corner(...args)),
			}));
		return { at, faces, depth: dot(add(from, to).map((v) => v / 2), view) };
	})
	.sort((a, b) => b.depth - a.depth);

const all = pieces.flatMap(({ faces }) => faces.flatMap(({ points }) => points));
const [xs, ys] = [all.map(([x]) => x), all.map(([, y]) => y)];
const box = [Math.min(...xs), Math.min(...ys), Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)];

export const roofFrame = {
	viewBox: box.map((value) => value.toFixed(1)).join(' '),
	ratio: (box[2] / box[3]).toFixed(3),
	pieces: pieces.map(({ at, faces }) => ({
		at: at.toFixed(2),
		faces: faces.map(({ shade, points }) => ({ shade, d: `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z` })),
	})),
};
