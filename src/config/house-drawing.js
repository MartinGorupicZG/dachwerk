/* Where the house drawing zooms for each service, in drawing units (1360 × 640).
   spot     marker on the whole house
   focus    point that moves to the middle of the free area
   zoom     largest magnification
   span     width around the focus that must stay visible; lowers the zoom when needed
   markers  layer id: [label x, label y, target x, target y] */
export const stage = { width: 1360, height: 640 };

export const overview = { focus: [670, 388], zoom: 1.3, span: 890 };

export const views = {
	flat: {
		spot: [870, 428],
		focus: [980, 462],
		zoom: 4,
		span: 200,
		markers: {
			finish: [896, 418, 896, 452],
			membrane: [932, 418, 932, 457],
			insulation: [968, 418, 968, 470],
			vapour: [1004, 418, 1004, 482],
			structure: [1040, 418, 1040, 493],
		},
	},
	pitched: {
		spot: [585, 250],
		focus: [605, 322],
		zoom: 3.2,
		span: 230,
		markers: {
			covering: [580, 238, 558, 260],
			battens: [614, 260, 582, 292],
			underlay: [640, 282, 605, 322],
			insulation: [668, 310, 624, 354],
			lining: [698, 338, 644, 393],
		},
	},
	metalwork: {
		spot: [296, 536],
		focus: [320, 372],
		zoom: 2.6,
		span: 260,
		markers: {
			chimney: [346, 262, 380, 282],
			eaves: [232, 344, 268, 389],
			gutter: [212, 384, 252, 398],
			downpipe: [240, 484, 290, 484],
		},
	},
};
