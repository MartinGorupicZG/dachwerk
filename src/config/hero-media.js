/* The only place that references the hero photograph.
   To replace it: import another file and adjust the framing values.
   Give the file a name never used before: browsers cache dev-server images by name.

   zoom    size of the photo; 1 = one photo pixel per frame unit (frame: 1308 × 788)
   anchor  a point of the photo (px) and where it sits in the frame (frame units)
   light   brightness; lifts a dark photo off the black page (1 = untouched)
   sky     colour behind the photo, visible above the house while the photo moves
           on scroll; match the top edge of the photo as displayed (after `light`)
   The current framing shows the standing-seam roof in the left plane and the gable
   in the right one, whose slope runs along the slope of the mask. */
import photo from '../assets/images/hero-limeni-krov-falc.webp';

export const heroMedia = {
	src: photo,
	alt: {
		hr: 'Kosi limeni krov sa stojećim falcom i toplo osvijetljenom drvenom podgledom zabata',
		de: 'Geneigtes Stehfalzdach aus Metall mit warm beleuchteter Holzuntersicht am Giebel',
	},
	zoom: 1.15,
	anchor: { photo: [1210, 262], frame: [835, 200] }, // ridge of the house
	light: 1.2,
	sky: 'rgb(24 23 25)',
};
