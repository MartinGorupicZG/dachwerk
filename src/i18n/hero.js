import { contact, routes } from '../config/site.js';

const quoteHref = (subject) => `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`;

/* title: one entry per line; accent marks the highlighted line. */
export const heroContent = {
	hr: {
		eyebrow: 'Krovovi · Hidroizolacija · Limarija',
		title: [{ text: 'Krovovi bez' }, { text: 'kompromisa.', accent: true }],
		text: 'Rješenja za ravne i kose krovove, hidroizolaciju i limarske radove — izvedena precizno i s fokusom na dugotrajnu zaštitu.',
		primary: { label: 'Zatraži ponudu', href: quoteHref('Upit za ponudu') },
		secondary: { label: 'Istraži usluge', href: routes.hr.services },
	},
	de: {
		eyebrow: 'Dächer · Abdichtung · Spenglerarbeiten',
		title: [{ text: 'Dächer ohne' }, { text: 'Kompromisse.', accent: true }],
		text: 'Lösungen für Flach- und Steildächer, Abdichtungen und Spenglerarbeiten – präzise ausgeführt und auf langfristigen Schutz ausgelegt.',
		primary: { label: 'Angebot anfordern', href: quoteHref('Angebotsanfrage') },
		secondary: { label: 'Leistungen entdecken', href: routes.de.services },
	},
};
