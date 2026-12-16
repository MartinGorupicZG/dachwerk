/* The only place that references the hero photograph.
   To replace it: import another file and adjust the framing values.

   position  object-position of the photo inside the frame
   light     brightness; lifts a dark photo off the black page (1 = untouched)
   sky       colour behind the photo, visible above the house while
             the photo moves on scroll; match the top edge of the photo as displayed (after `light`)
   The current framing puts the ridge of the house on the open ridge of the mask
   and the whole DACHWERK sign inside the right-hand plane. */
import photo from '../assets/images/hero-kuca-tabla.webp';

export const heroMedia = {
	src: photo,
	alt: {
		hr: 'Moderna kuća s kosim metalnim krovom u sumrak, ispred nje osvijetljena tabla DACHWERK',
		de: 'Modernes Haus mit geneigtem Metalldach in der Dämmerung, davor ein beleuchtetes DACHWERK-Schild',
	},
	position: '50% 50%',
	light: 1.2,
	sky: 'rgb(23 35 54)',
};
