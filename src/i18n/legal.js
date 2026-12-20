import { company, contact, routes } from '../config/site.js';

/* Imprint and privacy policy. Keep the privacy policy in step with what the site does:
   form fields and mail (InquiryForm.astro, api/upit.php), hosting.
   Texts may contain links, so they are written as HTML. */
const mail = `<a href="mailto:${contact.email}">${contact.email}</a>`;
const phone = `<a href="${contact.phoneHref}">${contact.phone}</a>`;
const seat = `${company.street}, ${company.city}`;

export const legalUpdated = '2026-12-20';

export const legalContent = {
	hr: {
		updated: 'Zadnja izmjena:',
		imprint: {
			meta: { title: 'Impresum – DACHWERK', description: `Podaci o tvrtki ${company.name}` },
			title: 'Impresum',
			labels: {
				name: 'Tvrtka', address: 'Sjedište', director: 'Direktor', phone: 'Telefon', email: 'E-mail',
				oib: 'OIB', vatId: 'PDV ID broj', register: 'Sudski registar', capital: 'Temeljni kapital', bank: 'Banka', iban: 'IBAN',
			},
			paid: 'uplaćen u cijelosti',
			sections: [
				{
					title: 'Prigovori',
					text: [
						`Prigovor na našu uslugu možeš poslati e-mailom na ${mail}, poštom na adresu ${company.name}, ${seat}, ili ga predati u našim poslovnim prostorijama.`,
						'Primitak potvrđujemo pisanim putem bez odgađanja, a odgovaramo u roku od 15 dana.',
					],
				},
				{
					title: 'Slike i film',
					text: ['Dio slika i film s dronom izrađeni su računalno. Prikazuju vrstu radova i nisu snimke naših izvedenih projekata.'],
				},
			],
		},
		privacy: {
			meta: { title: 'Zaštita privatnosti – DACHWERK', description: 'Koje podatke prikupljamo, zašto i koliko ih dugo čuvamo.' },
			title: 'Zaštita privatnosti',
			intro: 'Prikupljamo samo ono što nam treba za odgovor na tvoj upit. Ne pratimo te po stranici i ne prodajemo podatke.',
			sections: [
				{ title: 'Tko je odgovoran', text: [`${company.name}, ${seat}, OIB ${company.oib}. Za sva pitanja o podacima piši na ${mail} ili nazovi ${phone}.`] },
				{
					title: 'Kad pošalješ upit',
					text: ['Obrazac nam e-mailom šalje podatke koje upišeš:'],
					list: ['ime i prezime, telefon i mjesto objekta', 'e-mail, vrstu i površinu krova, ako ih navedeš', 'tvoju poruku i fotografije koje dodaš'],
					after: [
						'Koristimo ih da odgovorimo, dogovorimo pregled i pripremimo ponudu. Pravna osnova su radnje koje tražiš prije sklapanja ugovora (čl. 6. st. 1. t. (b) Opće uredbe o zaštiti podataka). Podatke nisi dužan/na dati, ali bez polja označenih zvjezdicom ne možemo odgovoriti.',
						'Na fotografijama neka, ako je moguće, ne bude drugih osoba ni registarskih oznaka.',
						'Ako tražiš da ti javimo kad krene neka usluga, podatke za to koristimo uz tvoju privolu (čl. 6. st. 1. t. (a)). Možeš je povući u svakom trenutku.',
					],
				},
				{ title: 'Kad nazoveš ili pišeš', text: ['Tada obrađujemo tvoj broj ili adresu e-pošte i ono što nam kažeš, iz istih razloga i na istoj osnovi.'] },
				{
					title: 'Zaštita obrasca',
					text: ['Da bismo spriječili zloupotrebu, poslužitelj broji upite u zadnjih sat vremena. Pritom privremeno sprema šifrirani otisak IP adrese, a ne samu adresu. Osnova je naš legitimni interes da obrazac radi sigurno (čl. 6. st. 1. t. (f)).'],
				},
				{
					title: 'Posjet stranici',
					text: [
						'Stranica i naša e-pošta nalaze se kod pružatelja Hostinger International Ltd., Cipar, koji podatke obrađuje u naše ime. Njegovi poslužitelji pri svakom posjetu obrađuju IP adresu, vrijeme i traženu stranicu jer bez toga prikaz i zaštita stranice nisu mogući (čl. 6. st. 1. t. (f)).',
					],
				},
				{ title: 'Kolačići', text: ['Ne postavljamo kolačiće i ne koristimo alate za analitiku ni oglašavanje. Kalkulator računa u tvom pregledniku i ništa ne šalje dok sam/a ne pošalješ upit.'] },
				{
					title: 'Koliko dugo čuvamo podatke',
					list: [
						'upite iz kojih nije nastao posao: najdulje 12 mjeseci od zadnjeg kontakta',
						'ponude, ugovore i račune za izvedene radove: koliko traže računovodstveni i porezni propisi, u pravilu 11 godina',
						'podatke za obavijest o novoj usluzi: dok te ne obavijestimo ili dok ne povučeš privolu',
					],
				},
				{ title: 'Tko još vidi podatke', text: ['Samo oni kojima trebaju za posao: naši radnici, pružatelj hostinga i e-pošte te računovodstvo kad posao bude ugovoren. Državnim tijelima dajemo ih samo kad to traži zakon.'] },
				{
					title: 'Tvoja prava',
					text: [
						`Možeš tražiti uvid u svoje podatke, ispravak, brisanje, ograničenje obrade i prijenos, te uložiti prigovor na obradu koja se temelji na legitimnom interesu. Dovoljno je pisati na ${mail}. Odgovaramo najkasnije u roku od mjesec dana.`,
						'Ako smatraš da podatke ne obrađujemo ispravno, možeš podnijeti pritužbu: Agencija za zaštitu osobnih podataka, Ulica Metela Ožegovića 16, 10000 Zagreb, <a href="https://azop.hr">azop.hr</a>.',
						'Ne donosimo automatizirane odluke i ne izrađujemo profile.',
					],
				},
			],
		},
	},
	de: {
		updated: 'Letzte Änderung:',
		imprint: {
			meta: { title: 'Impressum – DACHWERK', description: `Angaben zum Unternehmen ${company.name}` },
			title: 'Impressum',
			labels: {
				name: 'Firma', address: 'Sitz', director: 'Geschäftsführer', phone: 'Telefon', email: 'E-Mail',
				oib: 'OIB (kroatische Steuernummer)', vatId: 'USt-IdNr.', register: 'Handelsregister', capital: 'Stammkapital', bank: 'Bank', iban: 'IBAN',
			},
			paid: 'vollständig eingezahlt',
			sections: [
				{
					title: 'Beschwerden',
					text: [
						`Beschwerden zu unseren Leistungen senden Sie per E-Mail an ${mail}, per Post an ${company.name}, ${seat}, Kroatien, oder geben Sie in unseren Geschäftsräumen ab.`,
						'Den Eingang bestätigen wir unverzüglich schriftlich, unsere Antwort erhalten Sie innerhalb von 15 Tagen.',
					],
				},
				{
					title: 'Bilder und Film',
					text: ['Ein Teil der Bilder und der Drohnenfilm sind computergeneriert. Sie zeigen die Art der Arbeiten und sind keine Aufnahmen von uns ausgeführter Projekte.'],
				},
			],
		},
		privacy: {
			meta: { title: 'Datenschutz – DACHWERK', description: 'Welche Daten wir erheben, wozu und wie lange wir sie speichern.' },
			title: 'Datenschutz',
			intro: 'Wir erheben nur, was wir zur Beantwortung Ihrer Anfrage brauchen. Wir verfolgen Sie nicht und verkaufen keine Daten.',
			sections: [
				{ title: 'Verantwortlicher', text: [`${company.name}, ${seat}, Kroatien, OIB ${company.oib}. Bei Fragen zu Ihren Daten schreiben Sie an ${mail} oder rufen Sie an: ${phone}.`] },
				{
					title: 'Wenn Sie eine Anfrage senden',
					text: ['Das Formular sendet uns Ihre Angaben per E-Mail:'],
					list: ['Vor- und Nachname, Telefon und Ort des Objekts', 'E-Mail, Dachart und Dachfläche, falls angegeben', 'Ihre Nachricht und die hinzugefügten Fotos'],
					after: [
						'Wir verwenden sie, um zu antworten, eine Besichtigung zu vereinbaren und ein Angebot zu erstellen. Rechtsgrundlage sind vorvertragliche Maßnahmen auf Ihre Anfrage (Art. 6 Abs. 1 lit. b DSGVO). Die Angaben sind freiwillig, ohne die mit Stern markierten Felder können wir jedoch nicht antworten.',
						'Auf den Fotos sollten möglichst keine anderen Personen und keine Kennzeichen zu sehen sein.',
						'Wenn Sie über den Start einer Leistung informiert werden möchten, verwenden wir Ihre Daten dafür mit Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Sie können sie jederzeit widerrufen.',
					],
				},
				{ title: 'Wenn Sie anrufen oder schreiben', text: ['Dann verarbeiten wir Ihre Nummer oder E-Mail-Adresse und Ihre Mitteilung zu denselben Zwecken und auf derselben Grundlage.'] },
				{
					title: 'Schutz des Formulars',
					text: ['Um Missbrauch zu verhindern, zählt der Server die Anfragen der letzten Stunde. Dazu speichert er vorübergehend einen verschlüsselten Fingerabdruck (Hash) der IP-Adresse, nicht die Adresse selbst. Grundlage ist unser berechtigtes Interesse an einem sicheren Formular (Art. 6 Abs. 1 lit. f DSGVO).'],
				},
				{
					title: 'Besuch der Website',
					text: [
						'Website und E-Mail liegen bei Hostinger International Ltd., Zypern, das die Daten in unserem Auftrag verarbeitet. Die Server verarbeiten bei jedem Besuch IP-Adresse, Zeitpunkt und aufgerufene Seite, da Anzeige und Schutz der Website sonst nicht möglich sind (Art. 6 Abs. 1 lit. f DSGVO).',
					],
				},
				{ title: 'Cookies', text: ['Wir setzen keine Cookies und nutzen keine Analyse- oder Werbedienste. Der Dachrechner rechnet in Ihrem Browser und sendet nichts, bis Sie selbst eine Anfrage senden.'] },
				{
					title: 'Speicherdauer',
					list: [
						'Anfragen ohne Auftrag: höchstens 12 Monate ab dem letzten Kontakt',
						'Angebote, Verträge und Rechnungen zu ausgeführten Arbeiten: nach den kroatischen Buchhaltungs- und Steuervorschriften, in der Regel 11 Jahre',
						'Daten für die Benachrichtigung über eine neue Leistung: bis zur Benachrichtigung oder bis zu Ihrem Widerruf',
					],
				},
				{ title: 'Empfänger der Daten', text: ['Nur wer sie für die Arbeit braucht: unsere Mitarbeiter, der Anbieter für Hosting und E-Mail sowie bei einem Auftrag die Buchhaltung. Behörden erhalten Daten nur, wenn das Gesetz es verlangt.'] },
				{
					title: 'Ihre Rechte',
					text: [
						`Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit sowie auf Widerspruch gegen Verarbeitungen aufgrund berechtigter Interessen. Es genügt eine E-Mail an ${mail}. Wir antworten spätestens innerhalb eines Monats.`,
						'Sie können sich bei einer Aufsichtsbehörde beschweren, etwa an Ihrem Wohnort oder bei der für uns zuständigen Behörde: Agencija za zaštitu osobnih podataka, Ulica Metela Ožegovića 16, 10000 Zagreb, Kroatien, <a href="https://azop.hr">azop.hr</a>.',
						'Wir treffen keine automatisierten Entscheidungen und erstellen keine Profile.',
					],
				},
			],
		},
	},
};

export const legalAlternates = (page) => ({ hr: routes.hr[page], de: routes.de[page] });
