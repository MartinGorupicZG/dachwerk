/* Timing of src/assets/video/dron-termo.mp4: the drone shot, then the thermal camera.
   Seconds from CUT on count from the cut. Positions are percent of the picture. */
export const CUT = 7.916; // picture 190 of 335, at 24 a second
export const DURATION = 13.958;

/* The reticle visits two other warm places before it finds the target. */
export const SEARCH = [
	{ from: 0.25, x: 82.2, y: 74.5, size: 8 },
	{ from: 0.7, x: 66, y: 55.5, size: 8 },
];
export const LOCK = 1.15; // reticle starts for the target; from here it follows TRACK
export const FOUND = 4.2; // readout starts typing

/* Measured on the clip: [second, x, y, width] of the warm place at the skylight. */
export const TRACK = [
	[0, 20.8, 69.8, 4.2], [1.01, 20.9, 69.8, 4.2], [1.26, 21.1, 69.9, 4.4], [1.51, 21.3, 70, 4.7],
	[1.76, 21.6, 70.1, 5], [2.01, 21.7, 70.3, 5.6], [2.27, 22, 70.6, 6.3], [2.52, 22.4, 70.8, 6.9],
	[2.77, 22.9, 69.5, 7.5], [3.02, 23.4, 67.6, 7.5], [3.27, 24.5, 65.9, 7.8], [3.52, 25.7, 65.1, 8.8],
	[3.78, 27.3, 64.3, 10.3], [4.03, 29.2, 63.2, 12.8], [4.28, 30.7, 61.2, 15], [4.53, 31.7, 59.3, 17.2],
	[4.78, 32.2, 57.9, 18.4], [5.03, 32.4, 57.3, 19.1], [5.29, 32.4, 57.1, 19.1],
];
