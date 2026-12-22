/* The drone film as separate pictures, for phones and tablets: their browsers may refuse to
   load or move a video without a tap. All pictures come in one file: their number, the length
   of each (32 bit, little endian), then the WebP pictures one after another.
   Works like the few parts of a video element that Thermal.astro needs. */
const FPS = 12; // every second picture of the film
const AHEAD = 4; // pictures decoded in the direction of the scroll
const KEEP = 14; // decoded pictures in memory

export async function loadFrames(url, canvas, duration) {
	const response = await fetch(url);
	if (!response.ok) throw new Error(`Film: ${response.status}`);
	const data = await response.arrayBuffer();
	const view = new DataView(data);
	const count = view.getUint32(0, true);
	const pictures = [];
	let offset = 4 + 4 * count;
	for (let i = 0; i < count; i++) {
		const length = view.getUint32(4 + 4 * i, true);
		pictures.push(new Blob([new Uint8Array(data, offset, length)], { type: 'image/webp' }));
		offset += length;
	}

	const context = canvas.getContext('2d');
	const decoded = new Map(); // index: picture, or null while it is being decoded
	let wanted = 0;
	let shown = -1;

	const show = (index) => {
		if (index === shown) return;
		context.drawImage(decoded.get(index), 0, 0, canvas.width, canvas.height);
		shown = index;
	};

	const decode = async (index) => {
		if (index < 0 || index >= count || decoded.has(index)) return;
		decoded.set(index, null);
		try {
			decoded.set(index, await createImageBitmap(pictures[index]));
		} catch {
			decoded.delete(index);
			return;
		}
		/* The nearest picture stands in until the wanted one is ready. */
		if (shown < 0 || Math.abs(index - wanted) < Math.abs(shown - wanted)) show(index);
		const far = [...decoded.keys()].filter((i) => decoded.get(i)).sort((a, b) => Math.abs(b - wanted) - Math.abs(a - wanted));
		for (const i of far.slice(0, Math.max(0, far.length - KEEP))) {
			decoded.get(i).close();
			decoded.delete(i);
		}
	};

	await decode(0);
	if (shown < 0) throw new Error('Film: pictures cannot be shown');

	return {
		duration,
		get currentTime() {
			return shown === count - 1 ? duration : shown / FPS;
		},
		seek(time) {
			const next = Math.min(count - 1, Math.round(time * FPS));
			const direction = next < wanted ? -1 : 1;
			wanted = next;
			if (decoded.get(next)) show(next);
			for (let i = 0; i <= AHEAD; i++) decode(next + i * direction);
		},
	};
}
