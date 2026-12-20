/* Drone film on the home page. A simulation: the film is generated, the thermal picture is
   computed and the coordinates lie in the open sea. */
export const thermalReading = {
	difference: '+4,2 °C',
	position: ['43,50012° N', '15,00021° E'],
	height: [24.6, 6.2], // metres, at the cut and at the target
	zoom: [1, 16],
};

export const thermalContent = {
	hr: {
		title: 'Toplina pokazuje gdje tražiti.',
		text: 'Vlažna izolacija drukčije zadržava toplinu. Dron s termokamerom takva mjesta označi GPS koordinatama.',
		simulation: 'Simulacija',
		alt: 'Simulacija: dron leti iznad ravnog krova, a njegova termokamera zumira toplije mjesto uz kupolu i ispisuje razliku temperature i koordinate.',
		camera: 'Termokamera',
		height: 'Visina',
		status: { flight: 'Pregled ravnog krova', search: 'Tražim toplija mjesta', lock: 'Mjesto označeno' },
		finding: 'Toplinska razlika',
		controls: { pause: 'Pauza', play: 'Pokreni', replay: 'Ponovi' },
	},
	de: {
		title: 'Wärme zeigt, wo man suchen muss.',
		text: 'Feuchte Dämmung speichert Wärme anders. Eine Drohne mit Wärmebildkamera markiert solche Stellen mit GPS-Koordinaten.',
		simulation: 'Simulation',
		alt: 'Simulation: Eine Drohne fliegt über ein Flachdach, ihre Wärmebildkamera zoomt auf eine wärmere Stelle an der Lichtkuppel und zeigt Temperaturdifferenz und Koordinaten an.',
		camera: 'Wärmebild',
		height: 'Höhe',
		status: { flight: 'Flachdach-Inspektion', search: 'Suche wärmere Stellen', lock: 'Stelle markiert' },
		finding: 'Temperaturdifferenz',
		controls: { pause: 'Pause', play: 'Abspielen', replay: 'Wiederholen' },
	},
};
