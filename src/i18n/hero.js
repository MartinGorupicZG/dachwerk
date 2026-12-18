import { routes } from '../config/site.js';

/* title: one entry per line; accent marks the highlighted line. */
export const heroContent = {
	hr: {
		eyebrow: 'Krovovi · Hidroizolacija · Limarija',
		title: [{ text: 'Krovovi bez' }, { text: 'kompromisa.', accent: true }],
		text: 'Rješenja za ravne i kose krovove, hidroizolaciju i limarske radove — izvedena precizno i s fokusom na dugotrajnu zaštitu.',
		/* Leads to the roof configurator with the price calculator. */
		primary: { label: 'Izračunaj cijenu', href: routes.hr.calculator },
		call: 'ili nazovi',
	},
	de: {
		eyebrow: 'Dächer · Abdichtung · Spenglerarbeiten',
		title: [{ text: 'Dächer ohne' }, { text: 'Kompromisse.', accent: true }],
		text: 'Lösungen für Flach- und Steildächer, Abdichtungen und Spenglerarbeiten – präzise ausgeführt und auf langfristigen Schutz ausgelegt.',
		primary: { label: 'Preis berechnen', href: routes.de.calculator },
		call: 'oder anrufen:',
	},
};
