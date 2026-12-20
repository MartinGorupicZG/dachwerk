/* Inspection section on the home page. Availability is set in config/site.js. */
export const inspectionContent = {
	hr: {
		title: 'Gdje krov propušta?',
		text: 'Prvo nađemo uzrok, onda popravljamo.',
		status: { available: 'Dostupno', soon: 'Uskoro' },
		items: {
			basic: { title: 'Osnovni pregled krova', text: 'Pregledamo krov na licu mjesta i kažemo što treba popraviti. Besplatno, mjesto i termin dogovaramo unaprijed.' },
			drone: { title: 'Snimanje dronom i termovizija', text: 'Termalna snimka iz zraka pokazuje gdje je toplina krova drugačija. Na tim mjestima izolacija može biti vlažna ili oštećena.' },
			leak: { title: 'Elektronsko traženje propuštanja', text: 'Mjerenjem tražimo oštećenja u hidroizolaciji ravnog krova, ako to dopuštaju slojevi krova.' },
		},
		book: 'Dogovori pregled',
		notify: 'Javi mi kad krene',
		repairs: 'Popravci i sanacije',
	},
	de: {
		title: 'Wo ist das Dach undicht?',
		text: 'Erst finden wir die Ursache, dann reparieren wir.',
		status: { available: 'Verfügbar', soon: 'Demnächst' },
		items: {
			basic: { title: 'Einfache Dachprüfung', text: 'Wir prüfen das Dach vor Ort und sagen, was repariert werden muss. Kostenlos, Ort und Termin nach Absprache.' },
			drone: { title: 'Drohnenaufnahme und Thermografie', text: 'Die Wärmebildaufnahme aus der Luft zeigt, wo die Dachtemperatur abweicht. Dort kann die Dämmung feucht oder beschädigt sein.' },
			leak: { title: 'Elektronische Leckortung', text: 'Durch Messung suchen wir Schäden in der Abdichtung von Flachdächern, sofern der Dachaufbau es zulässt.' },
		},
		book: 'Prüfung vereinbaren',
		notify: 'Benachrichtigen, wenn es losgeht',
		repairs: 'Reparatur und Sanierung',
	},
};
