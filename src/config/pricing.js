/* Roof configurator prices: EUR without VAT, work and material together, Croatian market.
   Derived 21. 12. 2026 from DACHWERK_Cijene_krovova_HR_DE_2026.pdf (Bilten IX/2026 Zagreb,
   CijeneRadova.hr, Izolacije Marinac, RadiZaradi, Radovi.hr). metalwork.snowguard has no source
   there and is an estimate. The flat roof's load-bearing slab is not offered (not DACHWERK's work).
   unit  m2  per m² of roof area (the customer enters the area once)
         m   per metre (the customer enters the length of each element)
         pc  per piece
   Ids match i18n/services.js and the objects in public/models/dachwerk-kuca.glb. */
/* Quantities that follow from the length of the gutter (metres), until the customer types
   their own. Hooks stand every 60 cm, one at each end. */
const HOOK_SPACING = 0.6;
export const fromGutter = {
	gutterhooks: (length) => Math.ceil(length / HOOK_SPACING) + 1,
	eaves: (length) => length,
	snowguard: (length) => length,
};

export const layerPrices = {
	flat: {
		membrane: { price: 33, unit: 'm2' }, // PVC/TPO, dobava i postava 30–35 (Marinac)
		insulation: { price: 40, unit: 'm2' }, // EPS u padu; paket EPS + FPO ~95 umanjen za ostale slojeve (Gradnja.pro)
		vapour: { price: 15, unit: 'm2' }, // parna brana (Marinac)
		outlet: { price: 90, unit: 'pc' }, // slivnik s obradom spoja; DE 168,54 × omjer HR/DE
	},
	pitched: {
		covering: { price: 40, unit: 'm2' }, // utoreni crijep; 35–65 (ID-Lux), 45–55 (CijeneRadova)
		battens: { price: 9.5, unit: 'm2' }, // letve 24 × 48 (Bilten 9,37)
		counterbattens: { price: 10, unit: 'm2' }, // letve + kontraletve 18–23 (CijeneRadova)
		underlay: { price: 6.5, unit: 'm2' }, // paropropusna folija 6–7
		insulation: { price: 48, unit: 'm2' }, // PIR iznad krovne konstrukcije 46–70 bruto (Radovi.hr)
		boarding: { price: 28, unit: 'm2' }, // daske 24 mm; 24 (RadiZaradi) – 32,07 (Bilten)
		rafters: { price: 85, unit: 'm2' }, // krovna konstrukcija raspona 8–12 m (Bilten 84,13)
		teardown: { price: 18, unit: 'm2' }, // skidanje crijepa, letvi, krovišta i limarije (primjer 150 m²: 2.734 €)
		scaffold: { price: 13, unit: 'm2' }, // skela 220 m² i dva kontejnera (primjer 150 m²: 1.832–2.064 €)
	},
	metalwork: {
		gutter: { price: 28, unit: 'm' }, // oluci 20 (HS-MONT) – 36 (CijeneRadova)
		gutterhooks: { price: 8, unit: 'pc' }, // nosač žlijeba; DE 14,12 × omjer HR/DE
		downpipe: { price: 25, unit: 'm' }, // vertikale 20 (HS-MONT) – 36 (CijeneRadova)
		eaves: { price: 28, unit: 'm' }, // okapnica 20 (HS-MONT), Bilten RŠ 10 cm 27,67
		verge: { price: 28, unit: 'm' }, // zabatni lim 20 (HS-MONT) – 32 (CijeneRadova)
		chimney: { price: 150, unit: 'pc' }, // opšav dimnjaka 75 (HS-MONT) – 221,91 (Bilten)
		snowguard: { price: 25, unit: 'm' }, // snjegobranske rešetke – procjena
		coping: { price: 60, unit: 'm' }, // pokrov zida RŠ 35 cm (Bilten 59,42)
	},
};
