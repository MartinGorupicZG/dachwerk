/* Shared site facts and routes.
   Routes marked "planned" do not exist yet and currently resolve to the 404 page.
   Remove the marker when the page is built. */

export const contact = {
	email: 'office@dachwerk.hr',
	phone: '+385 95 591 5722',
	phoneHref: 'tel:+385955915722',
};

export const routes = {
	hr: {
		home: '/hr/',
		services: '/hr/#usluge', // section; own page later
		calculator: '/hr/kalkulator/',
		projects: '/hr/projekti/', // planned
		contact: '/hr/kontakt/', // planned
	},
	de: {
		home: '/de/',
		services: '/de/#leistungen', // section; own page later
		calculator: '/de/dach-konfigurator/',
		projects: '/de/projekte/', // planned
		contact: '/de/kontakt/', // planned
	},
};
