/* Contact page. Phone and e-mail come from config/site.js.
   mail: prepared text of the inquiry, so the customer only fills in the gaps. */
export const contactContent = {
	hr: {
		eyebrow: 'Kontakt',
		title: 'Razgovarajmo o tvom krovu.',
		text: 'Nazovi ili pošalji upit za pregled krova i ponudu.',
		phone: 'Telefon',
		email: 'E-mail',
		write: 'Napiši upit',
		mail: {
			subject: 'Upit za ponudu',
			body: 'Pozdrav,\n\nmolim ponudu za:\n\nLokacija objekta:\nVrsta krova (ravni / kosi):\nPribližna površina (m²):\nOpis radova:\nBroj telefona:\n',
		},
		urgent: { title: 'Krov prokišnjava?', text: 'Ne čekaj odgovor na e-mail, nazovi izravno.' },
		prepare: {
			title: 'Što nam pomaže za ponudu',
			items: [
				{ title: 'Lokacija', text: 'Mjesto i adresa objekta.' },
				{ title: 'Krov', text: 'Ravni ili kosi i približna površina.' },
				{ title: 'Fotografije', text: 'Nekoliko slika krova i mjesta koje te brine.' },
			],
		},
		calculator: { text: 'Želiš prvo okvirnu cijenu?', link: 'Otvori kalkulator' },
		photo: 'Crni DACHWERK kombi sa žutim stražnjim dijelom ispred radione u sumrak',
		company: {
			title: 'Podaci o tvrtki',
			address: 'Sjedište',
			country: 'Hrvatska',
			oib: 'OIB',
			register: 'Sudski registar',
			court: 'Trgovački sud u Zagrebu',
			capital: 'Temeljni kapital',
			director: 'Direktor',
		},
	},
	de: {
		eyebrow: 'Kontakt',
		title: 'Sprechen wir über Ihr Dach.',
		text: 'Rufen Sie an oder senden Sie eine Anfrage für Dachprüfung und Angebot.',
		phone: 'Telefon',
		email: 'E-Mail',
		write: 'Anfrage schreiben',
		mail: {
			subject: 'Angebotsanfrage',
			body: 'Guten Tag,\n\nich bitte um ein Angebot für:\n\nStandort des Objekts:\nDachart (Flachdach / Steildach):\nUngefähre Fläche (m²):\nBeschreibung der Arbeiten:\nTelefonnummer:\n',
		},
		urgent: { title: 'Das Dach ist undicht?', text: 'Warten Sie nicht auf eine Antwort per E-Mail, rufen Sie direkt an.' },
		prepare: {
			title: 'Das hilft uns für Ihr Angebot',
			items: [
				{ title: 'Standort', text: 'Ort und Adresse des Objekts.' },
				{ title: 'Dach', text: 'Flach- oder Steildach und ungefähre Fläche.' },
				{ title: 'Fotos', text: 'Einige Bilder vom Dach und von der betroffenen Stelle.' },
			],
		},
		calculator: { text: 'Möchten Sie zuerst einen Richtpreis?', link: 'Zum Dachrechner' },
		photo: 'Schwarzer DACHWERK-Transporter mit gelbem Heck vor einer Werkstatt in der Dämmerung',
		company: {
			title: 'Angaben zum Unternehmen',
			address: 'Sitz',
			country: 'Kroatien',
			oib: 'OIB (Steuernummer)',
			register: 'Handelsregister',
			court: 'Handelsgericht Zagreb',
			capital: 'Stammkapital',
			director: 'Geschäftsführer',
		},
	},
};
