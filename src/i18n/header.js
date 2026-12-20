import { routes } from '../config/site.js';

export const headerContent = {
	hr: {
		skip: 'Preskoči na sadržaj',
		home: 'DACHWERK – početna',
		nav: 'Glavna navigacija',
		language: 'Odabir jezika',
		menu: 'Izbornik',
		close: 'Zatvori',
		servicesTitle: 'Usluge',
		contactTitle: 'Kontakt',
		call: 'Nazovi',
		links: [
			{ label: 'Usluge', href: routes.hr.services },
			{ label: 'Kalkulator', href: routes.hr.calculator },
			{ label: 'Projekti', href: routes.hr.projects },
			{ label: 'O nama', href: routes.hr.about },
			{ label: 'Kontakt', href: routes.hr.contact },
		],
	},
	de: {
		skip: 'Zum Inhalt springen',
		home: 'DACHWERK – Startseite',
		nav: 'Hauptnavigation',
		language: 'Sprachauswahl',
		menu: 'Menü',
		close: 'Schließen',
		servicesTitle: 'Leistungen',
		contactTitle: 'Kontakt',
		call: 'Anrufen',
		links: [
			{ label: 'Leistungen', href: routes.de.services },
			{ label: 'Dachrechner', href: routes.de.calculator },
			{ label: 'Projekte', href: routes.de.projects },
			{ label: 'Kontakt', href: routes.de.contact },
		],
	},
};

export const languages = [
	{ code: 'hr', label: 'HR', name: 'Hrvatski', href: routes.hr.home },
	{ code: 'de', label: 'DE', name: 'Deutsch', href: routes.de.home },
];
