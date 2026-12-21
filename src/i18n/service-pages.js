/* Texts of the service subpages (components/sections/ServicePage.astro), keyed by the
   service ids from services.js; 'repairs' uses the same layout with its own labels. Name only materials that DACHWERK really installs. */
export const servicePageLabels = {
	hr: { inquiry: 'Pošalji upit', calculator: 'Izračunaj cijenu', suits: 'Dobar izbor za', pros: 'Prednosti', cons: 'Na što paziti', faq: 'Česta pitanja', callTitle: 'Trebaš pregled krova?', call: 'Nazovi' },
	de: { inquiry: 'Anfrage senden', calculator: 'Preis berechnen', suits: 'Gute Wahl für', pros: 'Vorteile', cons: 'Worauf es ankommt', faq: 'Häufige Fragen', callTitle: 'Brauchen Sie eine Dachprüfung?', call: 'Anrufen' },
};

export const servicePages = {
	hr: {
		flat: {
			meta: {
				title: 'Hidroizolacija ravnog krova – Zagreb i Hrvatska | DACHWERK',
				description: 'Hidroizolacija i obnova ravnih krovova i terasa u Zagrebu i cijeloj Hrvatskoj: bitumenske, PVC i TPO/FPO membrane te pjenasto staklo. Pregled i ponuda.',
			},
			title: 'Ravni krov',
			lead: 'Izvodimo i obnavljamo ravne krovove, od parne brane do završnog sloja i opšava.',
			about: {
				title: 'Što je ravni krov?',
				text: 'Krov s vrlo malim nagibom. Voda s njega ne klizi kao s crijepa, nego polako teče prema slivnicima. Zato vodu zadržava neprekinuta hidroizolacija, a svaki spoj, rub i prodor mora biti zabrtvljen.',
				layersTitle: 'Slojevi, odozgo prema dolje',
				layers: [
					{ name: 'Hidroizolacija', text: 'Zadržava vodu. Spojevi su zavareni ili zalijepljeni.' },
					{ name: 'Toplinska izolacija', text: 'Čuva toplinu, a u padu vodi vodu prema slivniku.' },
					{ name: 'Parna brana', text: 'Sprječava da vlaga iz prostora uđe u izolaciju.' },
					{ name: 'Nosiva konstrukcija', text: 'Beton, trapezni lim ili drvo.' },
				],
			},
			materials: {
				title: 'Čime brtvimo',
				text: 'Radimo s materijalima proizvođača kao što su Bauder, Sika i Soprema.',
				items: [
					{ name: 'Bitumenske membrane', text: 'Trake od bitumena s nosivim uloškom, najčešće u dva sloja. Spojevi se zavaruju plamenikom ili lijepe. Otporne su i lako se lokalno popravljaju.', suits: 'obnovu starih bitumenskih krovova i krovove po kojima se hoda' },
					{ name: 'PVC membrane', text: 'Jedan sloj sintetičke membrane, spojevi se zavaruju vrućim zrakom. Lagane su i brzo se postavljaju. Od bitumena ih treba odvojiti razdjelnim slojem.', suits: 'velike krovove hala i lagane konstrukcije' },
					{ name: 'TPO i FPO membrane', text: 'Dva naziva za istu skupinu membrana. Postavljaju se kao PVC, jednim slojem i vrućim zrakom, ali ne sadrže omekšivače.', suits: 'nove krovove i obnovu u jednom sloju' },
					{ name: 'Vrući bitumen i pjenasto staklo', text: 'Ploče pjenastog stakla, kao što je FOAMGLAS, polažu se u vrući tekući bitumen, a spojevi se zalijevaju. Izolacija ne upija vodu i s hidroizolacijom čini zbijen sloj u kojem se voda teško širi.', suits: 'terase, zelene krovove i zahtjevne objekte' },
				],
			},
			balance: {
				title: 'Zašto ravni krov',
				pros: ['Prostor na krovu može postati terasa, zeleni krov ili mjesto za solarne panele.', 'Ista tlocrtna površina daje više korisnog prostora nego ispod kosog krova.', 'Klima i ventilacija mogu stajati na krovu, dostupne za servis.', 'Pregled i popravak su jednostavniji jer se po krovu može hodati.'],
				cons: ['Pad prema slivnicima mora biti dobro izveden, inače voda ostaje stajati.', 'Slivnike treba redovito čistiti.', 'Najviše propuštanja nastaje na detaljima: rubovima, prodorima i spojevima.', 'Voda se može širiti kroz slojeve, pa mrlja na stropu često nije točno ispod oštećenja.'],
			},
			history: {
				title: 'Kratka povijest',
				items: [
					{ when: 'Stari vijek', text: 'U Mezopotamiji se prirodni bitumen koristi za brtvljenje zidova, kupelji i terasa.' },
					{ when: '19. stoljeće', text: 'Krovna ljepenka s katranom i drvocementni krov omogućuju krovove s malim nagibom i u kišnim krajevima.' },
					{ when: '1920-e', text: 'Moderna arhitektura od ravnog krova radi prepoznatljiv oblik i dodatni vanjski prostor.' },
					{ when: 'Od 1960-ih', text: 'Polimeri poboljšavaju bitumenske trake, a sintetičke membrane uvode brtvljenje u jednom sloju.' },
				],
			},
			faq: [
				{ q: 'Je li ravni krov stvarno ravan?', a: 'Ne bi trebao biti. Preporučuje se pad od oko 2 % ili više, da voda otječe prema slivnicima.' },
				{ q: 'Treba li skinuti stari krov?', a: 'Ne uvijek. Ako su slojevi suhi, a podloga nosiva, nova hidroizolacija se ponekad može postaviti preko stare. To možemo reći tek nakon pregleda.' },
				{ q: 'Koju membranu odabrati?', a: 'Ovisi o podlozi, postojećim slojevima, opterećenju i tome hoće li se krov koristiti. Nakon pregleda predlažemo sustav i objašnjavamo zašto.' },
				{ q: 'Koliko često treba pregledati krov?', a: 'Najbolje dvaput godišnje, u proljeće i jesen, te nakon jakog nevremena. Tada se čiste slivnici i provjeravaju spojevi.' },
				{ q: 'Koliko traje ravni krov?', a: 'Ovisi o materijalu, izvedbi i održavanju. Dobro izveden i održavan krov može trajati desetljećima.' },
			],
		},
		pitched: {
			meta: {
				title: 'Prekrivanje i izmjena krova – crijep, šindra, lim | DACHWERK',
				description: 'Prekrivanje, izmjena i izrada kosih krovova u Zagrebu i cijeloj Hrvatskoj: krovna konstrukcija, crijep, šindra i falcani lim. Izračunaj okvirnu cijenu.',
			},
			title: 'Kosi krov',
			lead: 'Izrađujemo, pokrivamo i obnavljamo kose krovove, od drvene konstrukcije do pokrova i limenih opšava.',
			about: {
				title: 'Što je kosi krov?',
				text: 'Krov s nagibom niz koji voda brzo otječe do oluka. Pokrov odvodi većinu kiše i snijega, a folija ispod njega hvata ono što vjetar ipak unese. Zrak između slojeva suši vlagu i štiti drvo.',
				layersTitle: 'Slojevi, odozgo prema dolje',
				layers: [
					{ name: 'Pokrov', text: 'Crijep, šindra ili lim. Prva zaštita od kiše, snijega i vjetra.' },
					{ name: 'Letve i kontraletve', text: 'Nose pokrov i stvaraju prostor za prozračivanje.' },
					{ name: 'Krovna folija', text: 'Druga zaštita od vode, propušta vlagu iz krova van.' },
					{ name: 'Toplinska izolacija', text: 'Unutar krovne konstrukcije, iznad ili ispod nje.' },
					{ name: 'Krovna konstrukcija', text: 'Drvena konstrukcija koja nosi cijeli krov.' },
				],
			},
			materials: {
				title: 'Čime pokrivamo',
				text: 'Pokrov biramo prema nagibu, konstrukciji i izgledu kuće.',
				items: [
					{ name: 'Crijep', text: 'Glineni ili betonski, u raznim oblicima i bojama. Dugotrajan je, a oštećeni komad zamijeni se bez skidanja cijelog krova. Težak je, pa ga konstrukcija mora moći nositi.', suits: 'obiteljske kuće i obnovu krovova koji su već pod crijepom' },
					{ name: 'Šindra', text: 'Bitumenska ili drvena. Bitumenska je lagana i lijepi se ili pribija na punu oplatu, a lako prati složene oblike. Drvena daje prirodan izgled, ali traži veći nagib i dobro prozračivanje.', suits: 'razvedene krovove, vikendice i objekte tradicionalnog izgleda' },
					{ name: 'Falcani lim', text: 'Limene trake spojene uzdignutim prijevojem, bez vidljivih vijaka na plohi. Lagan je i prikladan i za male nagibe. Kod podloge treba misliti na zvuk kiše i širenje lima na toplini.', suits: 'modernu arhitekturu, male nagibe i lagane konstrukcije' },
				],
			},
			balance: {
				title: 'Zašto kosi krov',
				pros: ['Voda brzo otječe i ne zadržava se na krovu.', 'Potkrovlje može postati stambeni prostor ili spremište.', 'Kod crijepa se oštećeni dio može zamijeniti komad po komad.', 'Velik izbor pokrova prilagođava se kući i okolini.'],
				cons: ['Svaki pokrov ima najmanji dopušteni nagib.', 'Uvale, dimnjaci i krovni prozori najosjetljivija su mjesta.', 'Bez prozračivanja se ispod pokrova skuplja vlaga.', 'U snježnim krajevima trebaju snjegobrani iznad ulaza i prolaza.'],
			},
			history: {
				title: 'Kratka povijest',
				items: [
					{ when: 'Antika', text: 'Grci i Rimljani pokrivaju krovove glinenim crijepom, ravnim pločama i zaobljenim pokrovima spojeva.' },
					{ when: 'Srednji vijek', text: 'Zbog požara mnogi gradovi ograničavaju slamu i drvo te potiču pokrivanje crijepom.' },
					{ when: '19. stoljeće', text: 'Strojno prešani crijep s utorima bolje brtvi i brže se postavlja. Pojavljuje se i betonski crijep.' },
					{ when: '20. stoljeće', text: 'Šire se bitumenska šindra, tvornički obojeni lim i krovne folije ispod pokrova.' },
				],
			},
			faq: [
				{ q: 'Koji je nagib potreban?', a: 'Ovisi o pokrovu i proizvođaču. Crijep obično traži veći nagib, falcani lim može i na sasvim blag. Kod manjeg nagiba važnija je i izvedba sloja ispod pokrova.' },
				{ q: 'Izrađujete li i krovnu konstrukciju?', a: 'Da. Krojimo i postavljamo drvenu konstrukciju, pa cijeli krov može izvesti ista ekipa.' },
				{ q: 'Može li se crijep zamijeniti limom?', a: 'Često može, a lim je znatno lakši od crijepa. Treba prilagoditi podlogu, prozračivanje i opšave, što provjeravamo na pregledu.' },
				{ q: 'Mora li se mijenjati cijeli krov ako propušta?', a: 'Ne mora. Uzrok je često na opšavu, u uvali ili na nekoliko crijepova, pa je dovoljan popravak.' },
				{ q: 'Je li limeni krov bučan na kiši?', a: 'Na punoj oplati i s izolacijom zvuk je puno tiši nego na limu bez podloge. Razdjelni sloj ga dodatno prigušuje.' },
				{ q: 'Koliko košta prekrivanje krova?', a: 'Ovisi o površini, pokrovu i stanju krovne konstrukcije. Okvirnu cijenu po m² izračunaj u našem kalkulatoru, a točnu ponudu dobivaš nakon pregleda.' },
				{ q: 'Kada je vrijeme za obnovu?', a: 'Kad ima puno napuklih crijepova, vlage u potkrovlju, istrošene folije ili dotrajalih letvi. Pregled pokazuje je li dovoljan popravak.' },
			],
		},
		metalwork: {
			meta: {
				title: 'Limarski radovi – oluci, opšavi i falcani lim | DACHWERK',
				description: 'Krovna limarija u Zagrebu i cijeloj Hrvatskoj: oluci, opšavi dimnjaka i zidova, okapnice i falcani lim od aluminija, čelika, cink-titana i bakra.',
			},
			title: 'Limarija',
			lead: 'Izvodimo opšave, oluke i krovne detalje od lima na ravnim i kosim krovovima.',
			about: {
				title: 'Što je krovna limarija?',
				text: 'Svi limeni dijelovi koji štite rubove i spojeve krova te odvode vodu. Krov najčešće propušta ondje gdje jedan materijal prelazi u drugi: uz dimnjak, zid, uvalu ili rub. Upravo ta mjesta zatvara limarija.',
				layersTitle: 'Što radimo',
				layers: [
					{ name: 'Opšavi dimnjaka i zidova', text: 'Zatvaraju spoj krova s dijelovima koji iz njega izlaze.' },
					{ name: 'Uvale', text: 'Vode vodu ondje gdje se spajaju dvije krovne plohe.' },
					{ name: 'Oluci i odvodne cijevi', text: 'Skupljaju vodu i odvode je od pročelja i temelja.' },
					{ name: 'Okapni, zabatni i atika limovi', text: 'Štite rubove krova od vode i vjetra.' },
					{ name: 'Snjegobrani', text: 'Zadržavaju snijeg da ne sklizne odjednom.' },
				],
			},
			materials: {
				title: 'S kojim limom radimo',
				text: 'Opšavi mogu biti gotovi ili savijeni po mjeri, ovisno o detalju.',
				items: [
					{ name: 'Aluminij', text: 'Vrlo lagan i ne hrđa. Dolazi u mnogo boja. Na toplini se jače širi, pa dugi komadi trebaju prostor za pomicanje.', suits: 'falcane krovove, opšave i lagane konstrukcije' },
					{ name: 'Pocinčani i obojeni čelik', text: 'Čvrst i povoljan. Čelik štite sloj cinka i boja, zato rezove i ogrebotine treba zaštititi.', suits: 'opšave, oluke i krovove s ograničenim budžetom' },
					{ name: 'Cink-titan', text: 'S vremenom dobiva sivu patinu koja ga štiti, pa ga ne treba bojiti. S donje strane treba odgovarajuću podlogu da se ne zadržava vlaga.', suits: 'falcane krovove, pročelja i trajne opšave' },
					{ name: 'Bakar', text: 'Dugotrajan, lako se oblikuje i lemi. S godinama potamni, a može dobiti i zelenu patinu. Skuplji je od ostalih limova.', suits: 'crkve, povijesne zgrade i zahtjevne detalje' },
				],
			},
			balance: {
				title: 'Zašto je dobra limarija važna',
				pros: ['Zatvara mjesta na kojima krov najčešće propušta.', 'Odvodi vodu od pročelja i temelja.', 'Opšav po mjeri prati točan oblik krova.', 'Dotrajali opšav često se može zamijeniti bez diranja cijelog krova.'],
				cons: ['Ne smije se miješati svaki lim: voda s bakra nagriza cink, aluminij i pocinčani čelik ispod njega.', 'Lim se širi i skuplja, pa kruto učvršćeni dugi komadi pucaju ili se valjaju.', 'Silikon nije zamjena za pravilno izveden spoj.', 'Oluke treba redovito čistiti od lišća.'],
			},
			history: {
				title: 'Kratka povijest',
				items: [
					{ when: 'Antika', text: 'Brončane ploče prekrivaju važne građevine, među njima i rimski Panteon.' },
					{ when: 'Srednji vijek', text: 'Olovo i bakar štite krovove crkava i katedrala, a limari razvijaju spajanje lima prijevojem.' },
					{ when: '19. stoljeće', text: 'Valjani cinčani lim postaje dostupan i oblikuje poznate sive krovove Pariza.' },
					{ when: '20. stoljeće', text: 'Aluminij, tvornički obojeni lim i strojno savijanje donose preciznije i brže izvedene detalje.' },
				],
			},
			faq: [
				{ q: 'Koji lim odabrati?', a: 'Ovisi o krovu, susjednim materijalima, izgledu i budžetu. Važno je da se lim slaže s metalima koji su već na krovu.' },
				{ q: 'Može li se zamijeniti samo opšav dimnjaka?', a: 'Najčešće može. Skida se pokrov oko dimnjaka, postavlja novi opšav i pokrov se vraća.' },
				{ q: 'Radite li opšave po mjeri?', a: 'Da. Za jednostavne detalje često su dovoljni gotovi opšavi, a za ostale se lim savija prema izmjeri.' },
				{ q: 'Zašto voda prelijeva oluk?', a: 'Najčešće je začepljen, ima premalen pad ili je premalen za površinu krova. Uzrok provjeravamo na licu mjesta.' },
				{ q: 'Što je falcanje?', a: 'Spajanje limenih traka prijevojem rubova. Spoj stoji iznad plohe po kojoj teče voda, a pričvršćenje ostaje skriveno.' },
			],
		},
		repairs: {
			meta: {
				title: 'Popravak krova koji prokišnjava – sanacije | DACHWERK',
				description: 'Krov prokišnjava ili je dotrajao? Popravak i sanacija ravnih i kosih krovova te limarije u Zagrebu i cijeloj Hrvatskoj. Besplatan osnovni pregled.',
			},
			labels: { suits: 'Česti znakovi', pros: 'Popravak je često dovoljan', cons: 'Obnova se više isplati' },
			title: 'Sanacije',
			lead: 'Popravljamo i obnavljamo ravne krovove, kose krovove i limariju. Prvo tražimo uzrok, a onda predlažemo rješenje.',
			about: {
				title: 'Krov propušta?',
				text: 'Mjesto na kojem voda kaplje često nije mjesto na kojem ulazi. Kroz slojeve krova može putovati metrima. Zato ne krpamo mrlju na stropu, nego tražimo gdje voda stvarno ulazi.',
				layersTitle: 'Što možeš napraviti odmah',
				layers: [
					{ name: 'Nazovi nas', text: 'Opiši što se događa i dogovaramo dolazak.' },
					{ name: 'Skupi vodu', text: 'Podmetni posudu i skloni stvari ispod tog mjesta.' },
					{ name: 'Pazi na struju', text: 'Ako je voda blizu rasvjete ili utičnica, isključi taj strujni krug i ne diraj mokre uređaje.' },
					{ name: 'Fotografiraj', text: 'Slikaj mrlju iznutra i zapiši kad se pojavila.' },
					{ name: 'Ne penji se na krov', text: 'Mokar ili oštećen krov je opasan.' },
				],
			},
			materials: {
				title: 'Što popravljamo',
				text: 'Od jednog spoja do cijelog krova.',
				items: [
					{ name: 'Ravni krovovi', text: 'Popravljamo spojeve, mjehure i pukotine, rubove, prodore i slivnike. Ako je izolacija mokra, taj se dio otvara i mijenja.', suits: 'mjehuri, otvoreni spojevi, voda koja dugo stoji' },
					{ name: 'Kosi krovovi', text: 'Mijenjamo napukli ili pomaknuti crijep, oštećenu šindru, dotrajale letve i foliju.', suits: 'komadi crijepa u oluku, vlaga u potkrovlju, svjetlo kroz krov' },
					{ name: 'Limarija', text: 'Obnavljamo opšave dimnjaka i zidova, uvale, rubne limove i oluke.', suits: 'mrlja uz dimnjak, hrđa, oluk koji prelijeva' },
				],
			},
			balance: {
				title: 'Popravak ili obnova?',
				pros: ['Oštećenje je na jednom mjestu.', 'Slojevi ispod su suhi.', 'Ostatak krova je u dobrom stanju.', 'Uzrok je opšav, spoj ili nekoliko crijepova.'],
				cons: ['Krov propušta na više mjesta.', 'Izolacija je mokra na većoj površini.', 'Popravci se ponavljaju svake godine.', 'Materijal je dotrajao ili želiš bolju izolaciju.'],
			},
			history: {
				title: 'Kako radimo',
				items: [
					{ when: '1. Pregled', text: 'Pregledamo krov i potkrovlje te tražimo mjesto ulaska vode.' },
					{ when: '2. Prijedlog', text: 'Objašnjavamo uzrok i kažemo je li dovoljan popravak ili treba obnova.' },
					{ when: '3. Ponuda', text: 'Dobivaš popis radova i cijenu prije početka.' },
					{ when: '4. Izvedba', text: 'Popravljamo uzrok i na kraju provjeravamo spojeve i odvodnju.' },
				],
			},
			faq: [
				{ q: 'Je li pregled besplatan?', a: 'Osnovni pregled je besplatan, a mjesto i termin dogovaramo unaprijed.' },
				{ q: 'Može li se krov popravljati zimi ili po kiši?', a: 'Ovisi o materijalu i vremenu. Mnogi spojevi traže suhu podlogu i dovoljnu temperaturu. Ponekad se krov prvo privremeno zaštiti, a trajni popravak slijedi kad vrijeme dopusti.' },
				{ q: 'Koliko košta popravak?', a: 'Ovisi o uzroku, pristupu krovu i materijalu. Nakon pregleda dobivaš ponudu, a fotografije uz upit pomažu nam u prvoj procjeni.' },
				{ q: 'Pokriva li osiguranje štetu?', a: 'Ovisi o polici i uzroku štete. Fotografiraj štetu prije popravka i prijavi je osiguranju što prije.' },
				{ q: 'Dolazite li i izvan Zagreba?', a: 'Da. Sjedište nam je u Prigorju Brdovečkom, kraj Zaprešića. Radimo u Zagrebu i okolici te u cijeloj Hrvatskoj.' },
				{ q: 'Može li se pri obnovi dodati izolacija?', a: 'Često može, i to je najbolji trenutak jer je krov ionako otvoren. Treba provjeriti visinu rubova, prozračivanje i nosivost.' },
			],
		},
	},
	de: {
		flat: {
			meta: {
				title: 'Flachdach und Abdichtung – DACHWERK',
				description: 'Flachdachabdichtung mit Bitumen-, PVC- und TPO/FPO-Bahnen sowie Schaumglas in Heißbitumen. Vergleich, Vorteile und häufige Fragen.',
			},
			title: 'Flachdach',
			lead: 'Wir bauen und sanieren Flachdächer, von der Dampfsperre bis zur obersten Lage und den Blechanschlüssen.',
			about: {
				title: 'Was ist ein Flachdach?',
				text: 'Ein Dach mit sehr geringer Neigung. Das Wasser läuft nicht wie bei Ziegeln schnell ab, sondern fließt langsam zu den Abläufen. Deshalb hält eine durchgehende Abdichtung das Wasser ab, und jeder Anschluss, Rand und Durchbruch muss dicht sein.',
				layersTitle: 'Schichten von oben nach unten',
				layers: [
					{ name: 'Abdichtung', text: 'Hält das Wasser ab. Die Nähte sind verschweißt oder verklebt.' },
					{ name: 'Wärmedämmung', text: 'Hält die Wärme und führt als Gefälledämmung das Wasser zum Ablauf.' },
					{ name: 'Dampfsperre', text: 'Verhindert, dass Feuchtigkeit aus dem Raum in die Dämmung gelangt.' },
					{ name: 'Tragkonstruktion', text: 'Beton, Trapezblech oder Holz.' },
				],
			},
			materials: {
				title: 'Womit wir abdichten',
				text: 'Wir arbeiten mit Materialien von Herstellern wie Bauder, Sika und Soprema.',
				items: [
					{ name: 'Bitumenbahnen', text: 'Bahnen aus Bitumen mit Trägereinlage, meist zweilagig. Die Nähte werden mit dem Brenner verschweißt oder verklebt. Sie sind robust und lassen sich örtlich gut reparieren.', suits: 'die Sanierung alter Bitumendächer und begangene Dächer' },
					{ name: 'PVC-Bahnen', text: 'Eine Lage Kunststoffbahn, die Nähte werden mit Heißluft verschweißt. Sie sind leicht und schnell verlegt. Von Bitumen müssen sie durch eine Trennlage getrennt werden.', suits: 'große Hallendächer und leichte Konstruktionen' },
					{ name: 'TPO- und FPO-Bahnen', text: 'Zwei Bezeichnungen für dieselbe Gruppe von Bahnen. Sie werden wie PVC einlagig und mit Heißluft verlegt, enthalten aber keine Weichmacher.', suits: 'neue Dächer und einlagige Sanierungen' },
					{ name: 'Heißbitumen und Schaumglas', text: 'Schaumglasplatten wie FOAMGLAS werden in flüssiges Heißbitumen verlegt, die Fugen werden vergossen. Die Dämmung nimmt kein Wasser auf und bildet mit der Abdichtung ein Kompaktdach, in dem sich Wasser kaum ausbreiten kann.', suits: 'Terrassen, Gründächer und anspruchsvolle Objekte' },
				],
			},
			balance: {
				title: 'Warum ein Flachdach',
				pros: ['Die Dachfläche kann Terrasse, Gründach oder Platz für Solarmodule werden.', 'Dieselbe Grundfläche bietet mehr nutzbaren Raum als unter einem Steildach.', 'Klima- und Lüftungsgeräte können auf dem Dach stehen und bleiben gut erreichbar.', 'Prüfung und Reparatur sind einfacher, weil das Dach begehbar ist.'],
				cons: ['Das Gefälle zu den Abläufen muss stimmen, sonst bleibt Wasser stehen.', 'Abläufe müssen regelmäßig gereinigt werden.', 'Die meisten Undichtigkeiten entstehen an Details: Rändern, Durchbrüchen und Anschlüssen.', 'Wasser kann sich in den Schichten ausbreiten, der Fleck an der Decke liegt daher oft nicht unter dem Schaden.'],
			},
			history: {
				title: 'Kurze Geschichte',
				items: [
					{ when: 'Altertum', text: 'In Mesopotamien dichtet man mit natürlichem Bitumen Mauern, Bäder und Terrassen ab.' },
					{ when: '19. Jahrhundert', text: 'Teerpappe und Holzzementdach ermöglichen flach geneigte Dächer auch in regenreichen Gegenden.' },
					{ when: '1920er-Jahre', text: 'Die moderne Architektur macht das Flachdach zur prägenden Form und zum zusätzlichen Außenraum.' },
					{ when: 'Seit den 1960ern', text: 'Polymere verbessern die Bitumenbahnen, Kunststoffbahnen ermöglichen die einlagige Abdichtung.' },
				],
			},
			faq: [
				{ q: 'Ist ein Flachdach wirklich flach?', a: 'Das sollte es nicht sein. Empfohlen wird ein Gefälle von etwa 2 % oder mehr, damit das Wasser zu den Abläufen fließt.' },
				{ q: 'Muss das alte Dach entfernt werden?', a: 'Nicht immer. Sind die Schichten trocken und ist der Untergrund tragfähig, kann die neue Abdichtung manchmal auf die alte verlegt werden. Das können wir erst nach einer Prüfung sagen.' },
				{ q: 'Welche Bahn ist die richtige?', a: 'Das hängt von Untergrund, vorhandenen Schichten, Belastung und Nutzung ab. Nach der Prüfung schlagen wir ein System vor und erklären, warum.' },
				{ q: 'Wie oft sollte das Dach geprüft werden?', a: 'Am besten zweimal im Jahr, im Frühjahr und im Herbst, sowie nach starkem Unwetter. Dabei werden Abläufe gereinigt und Anschlüsse kontrolliert.' },
				{ q: 'Wie lange hält ein Flachdach?', a: 'Das hängt von Material, Ausführung und Pflege ab. Ein gut ausgeführtes und gepflegtes Dach kann Jahrzehnte halten.' },
			],
		},
		pitched: {
			meta: {
				title: 'Steildach mit Ziegel, Schindel und Stehfalz – DACHWERK',
				description: 'Neueindeckung und Sanierung von Steildächern mit Dachziegeln, Schindeln und Stehfalzblech. Vergleich, Vorteile, Geschichte und häufige Fragen.',
			},
			title: 'Steildach',
			lead: 'Wir decken und sanieren Steildächer, von Unterdeckung und Lattung bis zur Eindeckung und den Blechanschlüssen.',
			about: {
				title: 'Was ist ein Steildach?',
				text: 'Ein geneigtes Dach, von dem das Wasser schnell zur Dachrinne abläuft. Die Eindeckung leitet den größten Teil von Regen und Schnee ab, die Bahn darunter fängt auf, was der Wind dennoch hineintreibt. Luft zwischen den Schichten trocknet Feuchtigkeit und schützt das Holz.',
				layersTitle: 'Schichten von oben nach unten',
				layers: [
					{ name: 'Eindeckung', text: 'Ziegel, Schindel oder Blech. Der erste Schutz vor Regen, Schnee und Wind.' },
					{ name: 'Lattung und Konterlattung', text: 'Trägt die Eindeckung und schafft Raum für die Belüftung.' },
					{ name: 'Unterdeckbahn', text: 'Zweiter Schutz vor Wasser, lässt Feuchtigkeit nach außen.' },
					{ name: 'Wärmedämmung', text: 'Zwischen, auf oder unter den Sparren.' },
					{ name: 'Dachstuhl', text: 'Die Holzkonstruktion, die das ganze Dach trägt.' },
				],
			},
			materials: {
				title: 'Womit wir decken',
				text: 'Die Eindeckung wählen wir nach Neigung, Konstruktion und Aussehen des Hauses.',
				items: [
					{ name: 'Dachziegel und Dachsteine', text: 'Aus Ton oder Beton, in vielen Formen und Farben. Sie sind langlebig, und ein beschädigtes Stück lässt sich einzeln tauschen. Sie sind schwer, die Konstruktion muss sie tragen können.', suits: 'Einfamilienhäuser und die Sanierung bestehender Ziegeldächer' },
					{ name: 'Schindeln', text: 'Aus Bitumen oder Holz. Bitumenschindeln sind leicht, werden auf eine volle Schalung genagelt oder geklebt und folgen auch komplexen Formen. Holzschindeln wirken natürlich, brauchen aber mehr Neigung und gute Belüftung.', suits: 'gegliederte Dächer, Ferienhäuser und traditionelle Gebäude' },
					{ name: 'Stehfalzblech', text: 'Blechbahnen, verbunden durch einen aufrechten Falz, ohne sichtbare Schrauben in der Fläche. Leicht und auch für geringe Neigungen geeignet. Beim Untergrund sind Regengeräusche und die Wärmedehnung zu beachten.', suits: 'moderne Architektur, geringe Neigungen und leichte Konstruktionen' },
				],
			},
			balance: {
				title: 'Warum ein Steildach',
				pros: ['Wasser läuft schnell ab und bleibt nicht auf dem Dach stehen.', 'Das Dachgeschoss kann Wohnraum oder Stauraum werden.', 'Beschädigte Ziegel lassen sich Stück für Stück tauschen.', 'Die große Auswahl an Eindeckungen passt sich Haus und Umgebung an.'],
				cons: ['Jede Eindeckung hat eine Mindestneigung.', 'Kehlen, Kamine und Dachfenster sind die empfindlichsten Stellen.', 'Ohne Belüftung sammelt sich Feuchtigkeit unter der Eindeckung.', 'In schneereichen Gegenden braucht es Schneefang über Eingängen und Wegen.'],
			},
			history: {
				title: 'Kurze Geschichte',
				items: [
					{ when: 'Antike', text: 'Griechen und Römer decken Dächer mit Tonziegeln, flachen Platten und gewölbten Fugendeckern.' },
					{ when: 'Mittelalter', text: 'Wegen der Brandgefahr schränken viele Städte Stroh und Holz ein und fördern Ziegeldächer.' },
					{ when: '19. Jahrhundert', text: 'Maschinell gepresste Falzziegel sind dichter und schneller verlegt. Auch der Dachstein aus Beton kommt auf.' },
					{ when: '20. Jahrhundert', text: 'Bitumenschindeln, werkseitig beschichtete Bleche und Unterdeckbahnen verbreiten sich.' },
				],
			},
			faq: [
				{ q: 'Welche Neigung ist nötig?', a: 'Das hängt von Eindeckung und Hersteller ab. Ziegel brauchen meist mehr Neigung, Stehfalzblech kommt mit sehr wenig aus. Bei geringer Neigung wird die Schicht unter der Eindeckung wichtiger.' },
				{ q: 'Kann man Ziegel durch Blech ersetzen?', a: 'Oft ja, Blech ist deutlich leichter als Ziegel. Untergrund, Belüftung und Anschlüsse müssen angepasst werden, das klären wir bei der Prüfung.' },
				{ q: 'Muss bei einem Leck das ganze Dach erneuert werden?', a: 'Nein. Die Ursache liegt oft an einem Blechanschluss, in einer Kehle oder bei wenigen Ziegeln, dann genügt eine Reparatur.' },
				{ q: 'Ist ein Blechdach bei Regen laut?', a: 'Auf voller Schalung und mit Dämmung ist es viel leiser als Blech ohne Untergrund. Eine Trennlage dämpft zusätzlich.' },
				{ q: 'Wann ist eine Sanierung fällig?', a: 'Bei vielen gerissenen Ziegeln, Feuchtigkeit im Dachgeschoss, verschlissener Bahn oder morschen Latten. Die Prüfung zeigt, ob eine Reparatur genügt.' },
			],
		},
		metalwork: {
			meta: {
				title: 'Spenglerarbeiten, Dachrinnen und Anschlüsse – DACHWERK',
				description: 'Einfassungen, Dachrinnen und Stehfalz aus Aluminium, Stahl, Titanzink und Kupfer. Vergleich, Vorteile, Geschichte und häufige Fragen.',
			},
			title: 'Spenglerei',
			lead: 'Wir montieren Anschlüsse, Dachrinnen und Dachdetails aus Blech auf Flach- und Steildächern.',
			about: {
				title: 'Was sind Spenglerarbeiten?',
				text: 'Alle Blechteile, die Ränder und Anschlüsse des Daches schützen und Wasser ableiten. Undicht wird ein Dach meist dort, wo ein Material in ein anderes übergeht: an Kamin, Wand, Kehle oder Rand. Genau diese Stellen schließt das Blech.',
				layersTitle: 'Was wir ausführen',
				layers: [
					{ name: 'Kamin- und Wandanschlüsse', text: 'Schließen den Übergang zu Bauteilen, die aus dem Dach ragen.' },
					{ name: 'Kehlen', text: 'Leiten Wasser dort ab, wo zwei Dachflächen zusammentreffen.' },
					{ name: 'Dachrinnen und Fallrohre', text: 'Sammeln das Wasser und führen es von Fassade und Fundament weg.' },
					{ name: 'Trauf-, Ortgang- und Attikableche', text: 'Schützen die Dachränder vor Wasser und Wind.' },
					{ name: 'Schneefang', text: 'Hält den Schnee zurück, damit er nicht auf einmal abrutscht.' },
				],
			},
			materials: {
				title: 'Mit welchem Blech wir arbeiten',
				text: 'Je nach Detail verwenden wir fertige oder nach Maß gekantete Bleche.',
				items: [
					{ name: 'Aluminium', text: 'Sehr leicht und rostet nicht. In vielen Farben erhältlich. Es dehnt sich bei Wärme stärker aus, lange Teile brauchen daher Bewegungsraum.', suits: 'Stehfalzdächer, Anschlüsse und leichte Konstruktionen' },
					{ name: 'Verzinkter und beschichteter Stahl', text: 'Fest und preiswert. Zink und Farbe schützen den Stahl, deshalb müssen Schnittkanten und Kratzer geschützt werden.', suits: 'Anschlüsse, Dachrinnen und Dächer mit begrenztem Budget' },
					{ name: 'Titanzink', text: 'Bildet mit der Zeit eine graue, schützende Patina und braucht keinen Anstrich. Auf der Unterseite ist ein geeigneter Aufbau nötig, damit sich keine Feuchtigkeit hält.', suits: 'Stehfalzdächer, Fassaden und dauerhafte Anschlüsse' },
					{ name: 'Kupfer', text: 'Langlebig, gut formbar und lötbar. Es dunkelt mit den Jahren nach und kann eine grüne Patina bilden. Teurer als die anderen Bleche.', suits: 'Kirchen, historische Gebäude und anspruchsvolle Details' },
				],
			},
			balance: {
				title: 'Warum gute Spenglerarbeit zählt',
				pros: ['Sie schließt die Stellen, an denen Dächer am häufigsten undicht werden.', 'Sie leitet Wasser von Fassade und Fundament weg.', 'Ein Anschluss nach Maß folgt genau der Form des Daches.', 'Ein alter Anschluss lässt sich oft ohne Eingriff ins ganze Dach ersetzen.'],
				cons: ['Nicht jedes Blech verträgt sich: Wasser von Kupfer greift Zink, Aluminium und verzinkten Stahl darunter an.', 'Blech dehnt sich aus und zieht sich zusammen, starr befestigte lange Teile reißen oder wellen sich.', 'Silikon ersetzt keinen fachgerechten Anschluss.', 'Dachrinnen müssen regelmäßig von Laub befreit werden.'],
			},
			history: {
				title: 'Kurze Geschichte',
				items: [
					{ when: 'Antike', text: 'Bronzeplatten decken bedeutende Bauwerke, darunter das Pantheon in Rom.' },
					{ when: 'Mittelalter', text: 'Blei und Kupfer schützen Kirchen und Kathedralen, Spengler entwickeln das Verbinden durch Falzen.' },
					{ when: '19. Jahrhundert', text: 'Gewalztes Zinkblech wird verfügbar und prägt die bekannten grauen Dächer von Paris.' },
					{ when: '20. Jahrhundert', text: 'Aluminium, werkseitig beschichtete Bleche und maschinelles Kanten machen Details genauer und schneller.' },
				],
			},
			faq: [
				{ q: 'Welches Blech ist das richtige?', a: 'Das hängt von Dach, angrenzenden Materialien, Aussehen und Budget ab. Wichtig ist, dass es zu den vorhandenen Metallen passt.' },
				{ q: 'Lässt sich nur der Kaminanschluss erneuern?', a: 'Meistens ja. Die Eindeckung rund um den Kamin wird abgenommen, der neue Anschluss montiert und die Eindeckung wieder verlegt.' },
				{ q: 'Gibt es Anschlüsse nach Maß?', a: 'Ja. Für einfache Details genügen oft fertige Bleche, für die übrigen wird das Blech nach Aufmaß gekantet.' },
				{ q: 'Warum läuft die Dachrinne über?', a: 'Meist ist sie verstopft, hat zu wenig Gefälle oder ist für die Dachfläche zu klein. Die Ursache prüfen wir vor Ort.' },
				{ q: 'Was ist Falzen?', a: 'Das Verbinden von Blechbahnen durch Umbiegen der Ränder. Die Naht liegt über der wasserführenden Fläche, die Befestigung bleibt verdeckt.' },
			],
		},
		repairs: {
			meta: {
				title: 'Dachreparatur und Dachsanierung – DACHWERK',
				description: 'Dach undicht oder in die Jahre gekommen? Reparatur und Sanierung von Flachdach, Steildach und Blechanschlüssen. Anzeichen, Entscheidungshilfe und häufige Fragen.',
			},
			labels: { suits: 'Häufige Anzeichen', pros: 'Eine Reparatur genügt oft', cons: 'Eine Sanierung lohnt sich eher' },
			title: 'Sanierung',
			lead: 'Wir reparieren und sanieren Flachdächer, Steildächer und Blechanschlüsse. Erst suchen wir die Ursache, dann schlagen wir eine Lösung vor.',
			about: {
				title: 'Ist das Dach undicht?',
				text: 'Wo es tropft, dringt das Wasser oft gar nicht ein. Es kann in den Schichten des Daches meterweit wandern. Deshalb flicken wir nicht den Fleck an der Decke, sondern suchen die Stelle, an der das Wasser wirklich eintritt.',
				layersTitle: 'Was Sie sofort tun können',
				layers: [
					{ name: 'Rufen Sie uns an', text: 'Beschreiben Sie, was passiert, und wir vereinbaren einen Termin.' },
					{ name: 'Wasser auffangen', text: 'Stellen Sie ein Gefäß auf und räumen Sie den Bereich darunter frei.' },
					{ name: 'Vorsicht, Strom', text: 'Ist Wasser in der Nähe von Leuchten oder Steckdosen, schalten Sie den Stromkreis ab und berühren Sie keine nassen Geräte.' },
					{ name: 'Fotografieren', text: 'Machen Sie innen Fotos vom Fleck und notieren Sie, wann er entstanden ist.' },
					{ name: 'Nicht aufs Dach steigen', text: 'Ein nasses oder beschädigtes Dach ist gefährlich.' },
				],
			},
			materials: {
				title: 'Was wir reparieren',
				text: 'Von einer einzelnen Naht bis zum ganzen Dach.',
				items: [
					{ name: 'Flachdächer', text: 'Wir reparieren Nähte, Blasen und Risse, Ränder, Durchbrüche und Abläufe. Ist die Dämmung nass, wird der Bereich geöffnet und erneuert.', suits: 'Blasen, offene Nähte, lange stehendes Wasser' },
					{ name: 'Steildächer', text: 'Wir ersetzen gerissene oder verschobene Ziegel, beschädigte Schindeln, morsche Latten und Bahnen.', suits: 'Ziegelstücke in der Rinne, Feuchtigkeit im Dachgeschoss, Licht durch das Dach' },
					{ name: 'Blechanschlüsse', text: 'Wir erneuern Kamin- und Wandanschlüsse, Kehlen, Randbleche und Dachrinnen.', suits: 'Fleck am Kamin, Rost, überlaufende Dachrinne' },
				],
			},
			balance: {
				title: 'Reparatur oder Sanierung?',
				pros: ['Der Schaden ist auf eine Stelle begrenzt.', 'Die Schichten darunter sind trocken.', 'Das übrige Dach ist in gutem Zustand.', 'Ursache ist ein Anschluss, eine Naht oder einzelne Ziegel.'],
				cons: ['Das Dach ist an mehreren Stellen undicht.', 'Die Dämmung ist auf größerer Fläche nass.', 'Reparaturen wiederholen sich jedes Jahr.', 'Das Material ist verschlissen oder Sie wünschen eine bessere Dämmung.'],
			},
			history: {
				title: 'So gehen wir vor',
				items: [
					{ when: '1. Prüfung', text: 'Wir prüfen Dach und Dachgeschoss und suchen die Eintrittsstelle.' },
					{ when: '2. Vorschlag', text: 'Wir erklären die Ursache und sagen, ob eine Reparatur genügt oder eine Sanierung nötig ist.' },
					{ when: '3. Angebot', text: 'Sie erhalten vor Beginn eine Liste der Arbeiten mit Preis.' },
					{ when: '4. Ausführung', text: 'Wir beheben die Ursache und kontrollieren am Ende Anschlüsse und Entwässerung.' },
				],
			},
			faq: [
				{ q: 'Ist die Prüfung kostenlos?', a: 'Die einfache Dachprüfung ist kostenlos, Ort und Termin vereinbaren wir vorab.' },
				{ q: 'Kann man im Winter oder bei Regen reparieren?', a: 'Das hängt von Material und Wetter ab. Viele Nähte brauchen einen trockenen Untergrund und ausreichende Temperatur. Manchmal wird das Dach zuerst provisorisch geschützt, die dauerhafte Reparatur folgt bei passendem Wetter.' },
				{ q: 'Was kostet eine Reparatur?', a: 'Das hängt von Ursache, Zugang und Material ab. Nach der Prüfung erhalten Sie ein Angebot, Fotos zur Anfrage helfen uns bei der ersten Einschätzung.' },
				{ q: 'Zahlt die Versicherung?', a: 'Das hängt vom Vertrag und der Ursache ab. Fotografieren Sie den Schaden vor der Reparatur und melden Sie ihn der Versicherung möglichst bald.' },
				{ q: 'Lässt sich bei der Sanierung die Dämmung verbessern?', a: 'Oft ja, und es ist der beste Zeitpunkt, weil das Dach ohnehin geöffnet ist. Randhöhen, Belüftung und Tragfähigkeit müssen geprüft werden.' },
			],
		},
	},
};
