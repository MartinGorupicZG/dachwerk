/* PROVISIONAL prices in EUR per m² for the roof configurator; replace before launch.
   Every chosen layer adds its price. Ids match i18n/services.js. */
export const layerPrices = {
	flat: {
		finish: 10, // završni sloj
		membrane: 10, // hidroizolacijska membrana
		insulation: 10, // toplinska izolacija
		vapour: 10, // parna brana
		structure: 10, // nosiva konstrukcija
	},
	pitched: {
		covering: 10, // pokrov
		battens: 10, // letve
		underlay: 10, // krovna folija
		insulation: 10, // toplinska izolacija
		lining: 10, // unutarnja obloga
	},
	metalwork: {
		chimney: 10, // opšav dimnjaka
		eaves: 10, // okapni lim
		gutter: 10, // oluk
		downpipe: 10, // odvodna cijev
	},
};
