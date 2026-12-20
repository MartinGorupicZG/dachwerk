/* Thermal flight over a roof on the home page. A simulation: the photo is generated, the
   thermal image is computed from it and the coordinates lie in the open sea.
   x, y: position on the photo in percent; flip puts the label to the left of the mark. */
export const thermalSpots = [
	{ x: 33.8, y: 72.3, position: '43,50012° N 15,00021° E', difference: '+4,2 °C' },
	{ x: 67, y: 56.7, position: '43,50016° N 15,00041° E', difference: '+3,6 °C', flip: true },
	{ x: 83.6, y: 77.5, position: '43,50010° N 15,00051° E', difference: '+4,8 °C', flip: true },
];

export const thermalContent = {
	hr: {
		title: 'Toplina pokazuje gdje tražiti.',
		text: 'Vlažna izolacija drukčije zadržava toplinu. Dron s termokamerom takva mjesta označi GPS koordinatama.',
		simulation: 'Simulacija',
		alt: 'Simulacija: ravni krov snimljen odozgo prelazi u termalnu sliku s tri označena toplija mjesta.',
	},
	de: {
		title: 'Wärme zeigt, wo man suchen muss.',
		text: 'Feuchte Dämmung speichert Wärme anders. Eine Drohne mit Wärmebildkamera markiert solche Stellen mit GPS-Koordinaten.',
		simulation: 'Simulation',
		alt: 'Simulation: Ein von oben aufgenommenes Flachdach wird zum Wärmebild mit drei markierten wärmeren Stellen.',
	},
};
