/* Shared site facts and routes.
   Routes marked "planned" do not exist yet and currently resolve to the 404 page.
   Remove the marker when the page is built. */

export const contact = {
	email: 'office@dachwerk.hr',
	phone: '+385 95 591 5722',
	phoneHref: 'tel:+385955915722',
};

/* As entered in the court register. After the change to d.o.o. only name and capital
   change here (and the director, if it does); OIB and MBS identify the same company.
   Article 21 of the Companies Act (ZTD) also asks for the bank and the account number
   on the website: fill in bank and iban. vatId only if registered for VAT.
   Empty fields are left out of the pages. */
export const company = {
	name: 'DACH WERK j.d.o.o.',
	street: 'Ulica Ante Kovačića 82 K',
	city: '10291 Prigorje Brdovečko',
	oib: '81404107201',
	mbs: '081518417',
	capital: '1,00 €',
	bank: '', // name and seat of the bank
	iban: '',
	vatId: '',
	director: 'Martin Gorupić',
};

export const routes = {
	hr: {
		home: '/hr/',
		services: '/hr/#usluge', // section; subpages are keyed by service id
		flat: '/hr/ravni-krovovi/',
		pitched: '/hr/kosi-krovovi/',
		metalwork: '/hr/limarija/',
		repairs: '/hr/sanacije/',
		about: '/hr/o-nama/', // Croatian only
		calculator: '/hr/kalkulator/',
		projects: '/hr/projekti/', // planned
		contact: '/hr/kontakt/',
		imprint: '/hr/impresum/',
		privacy: '/hr/privatnost/',
	},
	de: {
		home: '/de/',
		services: '/de/#leistungen', // section; subpages are keyed by service id
		flat: '/de/flachdach/',
		pitched: '/de/steildach/',
		metalwork: '/de/spenglerarbeiten/',
		repairs: '/de/sanierung/',
		calculator: '/de/dach-konfigurator/',
		projects: '/de/projekte/', // planned
		contact: '/de/kontakt/',
		imprint: '/de/impressum/',
		privacy: '/de/datenschutz/',
	},
};

/* Inspection services: 'available' or 'soon'. Labels and buttons on the home page follow. */
export const inspections = {
	basic: 'available',
	drone: 'soon',
	leak: 'soon',
};
