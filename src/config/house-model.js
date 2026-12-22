/* Camera views and label points for the 3D house in public/models/dachwerk-kuca.glb.
   The model is built by blender/kuca.py. All points are in Blender metres:
   x along the ridge (house 0..10, annex with the flat roof 10..15), -y towards the viewer, z up.
   house-scene.js converts them to three.js (y up).

   view     camera position and the point it looks at
   spot     marker on the whole house that opens the service
   markers  layer id: point on that layer for its letter */

/* Same pitch and layer heights as blender/kuca.py, to place labels on the slope.
   roof      how the model was built: pitch in degrees, height of the rafters' top face above the
             outer face of the wall, distance of that face from the ridge in plan (metres)
   pitches   range of the pitch control; house-scene.js reshapes the roof to it.
             tiles: below this pitch roof tiles need extra protection against water */
export const roof = { pitch: 38, eave: 6.2, wall: 4 };
export const pitches = { min: 10, max: 55, tiles: 18 };
const pitch = (roof.pitch * Math.PI) / 180;
const ridge = roof.eave + Math.tan(pitch) * roof.wall;
/* d = distance from the ridge in plan, h = height above the rafters, at right angles to the roof. */
const onSlope = (x, d, h) => [x, -d, ridge + h / Math.cos(pitch) - Math.tan(pitch) * d];

export const modelUrl = '/models/dachwerk-kuca.glb';

/* Company sign in front of the house, as in the hero photo. Not part of the price.
   position  middle of the sign on the ground, in Blender metres
   facing    point the sign turns towards (the overview camera) */
export const sign = {
	logoUrl: '/dachwerk-logo-primary.svg', // official artwork for dark backgrounds
	logoAspect: 1047.9 / 165, // viewBox of that file
	position: [17.4, -4.6],
	facing: [-9.5, -17.5],
	width: 3.4,
	height: 0.95,
	clearance: 1.25, // from the ground to the bottom of the board
};

export const overview = { position: [-9.5, -17.5, 12.5], target: [6.2, -0.6, 4.4] };

export const views = {
	flat: {
		view: { position: [8.6, -9.8, 7.2], target: [12.4, -1.6, 3.3] },
		spot: [12.4, -1.2, 3.4],
		markers: {
			membrane: [13.2, -1.6, 3.36],
			insulation: [12.9, -3.25, 3.35],
			vapour: [12.6, -3.55, 3.23],
			outlet: [12.4, 0.6, 3.42],
		},
	},
	pitched: {
		view: { position: [-4.6, -8.6, 10.8], target: [2.4, -2.4, 7.4] },
		spot: onSlope(6, 2.6, 0.3),
		markers: {
			covering: onSlope(4.2, 1.4, 0.29),
			battens: onSlope(2.75, 1.8, 0.25),
			counterbattens: onSlope(2.05, 2.2, 0.22),
			underlay: onSlope(1.75, 2.6, 0.17),
			insulation: onSlope(1.25, 3.0, 0.16),
			boarding: onSlope(0.75, 3.4, 0.03),
			rafters: onSlope(-0.35, 3.8, 0),
		},
	},
	metalwork: {
		view: { position: [-6.5, -15.5, 10.5], target: [5.8, -1.6, 4.8] },
		spot: [0.6, -4.08, 2.4],
		markers: {
			gutter: [5.0, -4.79, 5.8],
			gutterhooks: [-0.35, -4.79, 5.76],
			downpipe: [0.6, -4.08, 3.0],
			eaves: onSlope(2.25, 4.45, 0.22),
			verge: onSlope(10.42, 2.5, 0.29),
			chimney: onSlope(7.0, 1.85, 0.35),
			snowguard: onSlope(8.0, 3.78, 0.4),
			coping: [14.87, -3.2, 3.79],
		},
	},
};
