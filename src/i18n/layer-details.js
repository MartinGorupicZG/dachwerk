/* Cards of the 3D house: what each layer does, the materials DACHWERK installs and typical
   figures. Ids match services.js, pricing.js and the model. Figures are typical ranges for
   orientation, not a design value: the card says so in `note`.
   Only manufacturers the company really works with are named (flat roofs). */
export const layerDetails = {
	hr: {
		use: 'Čemu služi',
		materials: 'Što ugrađujemo',
		specs: 'Okvirno',
		note: 'Okvirne vrijednosti. Točan sastav ovisi o krovu i odabranom sustavu.',
		add: 'Dodaj u izračun',
		remove: 'Makni iz izračuna',
		close: 'Zatvori karticu',
		details: 'Detalji',
		zoomIn: 'Približi',
		zoomOut: 'Udalji',
		zoomHint: 'Klikni na model pa zumiraj kotačićem',
		flat: {
			membrane: {
				use: 'Završni sloj koji zadržava vodu. Mora podnijeti sunce, mraz i hod po krovu desetljećima.',
				materials: [
					['Bitumenske membrane', 'Bauder, Sika, Soprema. Dva sloja, vareno plamenom.'],
					['PVC membrana', 'Jednoslojna, varena vrućim zrakom. Lagana i brza za ugradnju.'],
					['TPO / FPO membrana', 'Bez omekšivača, otporna na UV i starenje.'],
					['Tekući bitumen', 'Zalijevanje vrućim bitumenom za detalje i složene spojeve.'],
				],
				specs: [
					['Debljina', 'bitumen 2 × 4–5 mm, PVC/TPO 1,5–2 mm'],
					['Vijek trajanja', '25–40 godina'],
					['Pad krova', 'najmanje 2 %'],
				],
			},
			insulation: {
				use: 'Drži toplinu u kući zimi i vani ljeti. Na ravnom krovu nosi i hod po krovu.',
				materials: [
					['EPS', 'Ekspandirani polistiren. Povoljan, lagan, za tople krovove.'],
					['XPS', 'Ekstrudirani polistiren. Ne upija vodu, za obrnute krovove i terase.'],
					['Kamena vuna', 'Negoriva, dobra zvučna izolacija.'],
					['PIR', 'Najbolja izolacija na istoj debljini.'],
					['Foamglas', 'Pjenasto staklo. Nestlačivo, negorivo i potpuno nepropusno.'],
				],
				specs: [
					['λ', '0,022 (PIR) – 0,040 W/mK'],
					['Debljina', '16–30 cm'],
					['Gorivost', 'A1 (vuna, Foamglas) – E (EPS, XPS)'],
				],
			},
			vapour: {
				use: 'Sprječava da topla, vlažna para iz kuće uđe u izolaciju i tamo se kondenzira.',
				materials: [
					['Bitumenska parna brana', 's ulošcima od aluminija, varena na podlogu'],
					['PE folija', 'za lagane krovove, s lijepljenim preklopima'],
				],
				specs: [
					['sd vrijednost', 'više od 100 m'],
					['Spojevi', 'zavareni ili zalijepljeni, bez prekida'],
				],
			},
			structure: {
				use: 'Nosi cijeli krov. Na nju se slažu svi slojevi, a mi je pripremamo i dajemo joj pad.',
				materials: [
					['Armiranobetonska ploča', 'najčešće kod kuća i zgrada'],
					['Trapezni lim', 'kod hala i laganih krovova'],
					['Drvena oplata', 'kod drvenih konstrukcija'],
				],
				specs: [
					['Pad', 'beton za pad ili izolacija u padu, najmanje 2 %'],
					['Priprema', 'čišćenje i bitumenski predpremaz'],
				],
			},
			outlet: {
				use: 'Odvodi vodu s ravnog krova. Uz njega ide sigurnosni preljev, ako se slivnik začepi.',
				materials: [
					['Slivnik s grijanjem', 'ne smrzava se zimi'],
					['Slivnik za membranu', 's prirubnicom za bitumen ili PVC'],
					['Sigurnosni preljev', 'kroz atiku, kad slivnik ne stigne'],
				],
				specs: [
					['Promjer', 'DN 70–125'],
					['Razmak', 'najviše oko 20 m'],
				],
			},
		},
		pitched: {
			covering: {
				use: 'Vanjski sloj koji štiti od kiše, snijega i vjetra i daje kući izgled.',
				materials: [
					['Crijep', 'glineni i betonski, sve vrste'],
					['Šindra', 'bitumenska i drvena, sve vrste'],
					['Falcani lim', 'pocinčani, aluminij, bakar i drugi limovi'],
				],
				specs: [
					['Nagib', 'crijep od oko 22°, šindra od 15°, lim od 3°'],
					['Vijek trajanja', '30–100 godina, ovisno o materijalu'],
				],
			},
			battens: {
				use: 'Drže crijep na mjestu. Razmak letava određuje crijep, pa se mjeri za svaki krov.',
				materials: [
					['Smrekove letve', 'impregnirane, sortirane za krovove'],
				],
				specs: [
					['Presjek', '30 × 50 ili 40 × 60 mm'],
					['Razmak', 'prema crijepu, najčešće 31–38 cm'],
				],
			},
			counterbattens: {
				use: 'Podižu letve od folije. Ispod crijepa tako nastaje prostor kojim zrak suši krov.',
				materials: [
					['Smrekove kontraletve', 'položene na krovnu konstrukciju, preko folije'],
				],
				specs: [
					['Presjek', '30 × 50 do 50 × 80 mm'],
					['Ventilirani sloj', 'najmanje 2–4 cm'],
				],
			},
			underlay: {
				use: 'Druga zaštita ispod crijepa. Zaustavi vodu i snijeg koji vjetar ugura, a pušta paru van.',
				materials: [
					['Paropropusna krovna folija', 'višeslojna, za izravno polaganje na izolaciju ili oplatu'],
					['Bitumenska podložna traka', 'na daščanu oplatu, za niže nagibe'],
				],
				specs: [
					['sd vrijednost', 'manje od 0,1 m'],
					['Preklopi', 'najmanje 10 cm, lijepljeni'],
				],
			},
			insulation: {
				use: 'Drži toplinu u potkrovlju. Postavlja se unutar krovne konstrukcije ili preko nje.',
				materials: [
					['Kamena ili staklena vuna', 'unutar krovne konstrukcije, negoriva'],
					['Drvena vlakna', 'preko krovne konstrukcije, dobro čuva od ljetne vrućine'],
					['PIR ploče', 'preko krovne konstrukcije, tanje za istu izolaciju'],
				],
				specs: [
					['λ', '0,022 – 0,040 W/mK'],
					['Debljina', '20–30 cm'],
				],
			},
			boarding: {
				use: 'Daske preko krovne konstrukcije. Ukrute krov i nose foliju ili šindru.',
				materials: [
					['Blanjane daske', 'smreka, na pero i utor ili na sučelje'],
					['OSB ploče', 'kod šindre i laganih krovova'],
				],
				specs: [
					['Debljina', '24 mm'],
				],
			},
			rafters: {
				use: 'Drvena konstrukcija koja nosi cijeli krov. Kad je oštećena, mijenjamo je ili ojačavamo.',
				materials: [
					['Rezana građa', 'smreka ili jela, prema statici'],
					['Lijepljeno drvo', 'KVH ili BSH za veće raspone'],
				],
				specs: [
					['Presjek', 'najčešće 10 × 16 do 14 × 24 cm'],
					['Razmak', '70–90 cm'],
				],
			},
		},
		metalwork: {
			gutter: {
				use: 'Skuplja vodu s krova i vodi je do odvodne cijevi, dalje od zida i temelja.',
				materials: [
					['Pocinčani lim', 'povoljan i čvrst'],
					['Plastificirani lim', 'u boji krova'],
					['Aluminij, bakar, titancink', 'dugotrajni, bez održavanja'],
				],
				specs: [
					['Veličina', 'razvijena širina 250–400 mm'],
					['Pad', 'oko 3 mm po metru'],
				],
			},
			gutterhooks: {
				use: 'Nose oluk i drže mu pad. Pod snijegom moraju izdržati veliku težinu.',
				materials: [
					['Čelične pocinčane kuke', 'za rog ili za čelnu dasku'],
				],
				specs: [
					['Razmak', 'najviše 90 cm, u snježnim krajevima manje'],
				],
			},
			downpipe: {
				use: 'Spušta vodu iz oluka do kanalizacije ili upojnog bunara.',
				materials: [
					['Okrugle cijevi', 'od istog lima kao oluk'],
					['Obujmice', 'pričvršćene u zid'],
				],
				specs: [
					['Promjer', '80–120 mm'],
					['Obujmice', 'svakih 2 m'],
				],
			},
			eaves: {
				use: 'Rub krova iznad oluka. Vodi vodu s folije i crijepa u oluk, da ne curi po strehi.',
				materials: [
					['Okapni lim', 'savijen po mjeri, od istog lima kao oluk'],
				],
				specs: [
					['Razvijena širina', '200–333 mm'],
				],
			},
			verge: {
				use: 'Zatvara bočni rub krova uz zabat, od vjetra i kiše.',
				materials: [
					['Zabatni lim', 'jednostavni naručujemo gotove, posebne savijamo po mjeri'],
				],
				specs: [
					['Razvijena širina', '250–400 mm'],
				],
			},
			chimney: {
				use: 'Brtvi spoj dimnjaka i krova, jedno od mjesta gdje krovovi najčešće prokišnjavaju.',
				materials: [
					['Opšav od lima', 'u dva dijela, s kapom'],
					['Olovna ili aluminijska traka', 'prilagodi se obliku crijepa'],
				],
				specs: [
					['Visina uz dimnjak', 'najmanje 15 cm'],
				],
			},
			snowguard: {
				use: 'Zadržava snijeg na krovu, da ne padne odjednom na ljude, aute ili oluk.',
				materials: [
					['Snjegobranske rešetke', 'kontinuirano po cijeloj duljini'],
					['Snjegobranske kuke', 'raspoređene po krovu'],
				],
				specs: [
					['Raspored', 'prema snijegu na lokaciji i duljini krova'],
				],
			},
			coping: {
				use: 'Pokriva vrh atike ravnog krova, da voda ne ulazi u zid i ispod membrane.',
				materials: [
					['Atika lim', 'savijen po mjeri, s padom prema krovu'],
				],
				specs: [
					['Pad', 'prema krovu, najmanje 3 %'],
					['Prepust', 'najmanje 5 cm preko zida'],
				],
			},
		},
	},
	de: {
		use: 'Wozu',
		materials: 'Was wir verbauen',
		specs: 'Richtwerte',
		note: 'Richtwerte. Der genaue Aufbau hängt vom Dach und vom gewählten System ab.',
		add: 'Zur Berechnung hinzufügen',
		remove: 'Aus der Berechnung entfernen',
		close: 'Karte schließen',
		details: 'Details',
		zoomIn: 'Näher',
		zoomOut: 'Weiter weg',
		zoomHint: 'Auf das Modell klicken, dann mit dem Mausrad zoomen',
		flat: {
			membrane: {
				use: 'Die oberste Lage, die das Wasser hält. Sie muss Sonne, Frost und Begehung über Jahrzehnte aushalten.',
				materials: [
					['Bitumenbahnen', 'Bauder, Sika, Soprema. Zweilagig, mit der Flamme verschweißt.'],
					['PVC-Bahn', 'Einlagig, mit Heißluft verschweißt. Leicht und schnell verlegt.'],
					['TPO / FPO-Bahn', 'Ohne Weichmacher, beständig gegen UV und Alterung.'],
					['Heißbitumen', 'Vergießen mit heißem Bitumen für Details und schwierige Anschlüsse.'],
				],
				specs: [
					['Dicke', 'Bitumen 2 × 4–5 mm, PVC/TPO 1,5–2 mm'],
					['Lebensdauer', '25–40 Jahre'],
					['Gefälle', 'mindestens 2 %'],
				],
			},
			insulation: {
				use: 'Hält im Winter die Wärme im Haus und im Sommer draußen. Auf dem Flachdach trägt sie auch die Begehung.',
				materials: [
					['EPS', 'Expandiertes Polystyrol. Günstig und leicht, für Warmdächer.'],
					['XPS', 'Extrudiertes Polystyrol. Nimmt kein Wasser auf, für Umkehrdächer und Terrassen.'],
					['Steinwolle', 'Nicht brennbar, guter Schallschutz.'],
					['PIR', 'Beste Dämmung bei gleicher Dicke.'],
					['Foamglas', 'Schaumglas. Druckfest, nicht brennbar und völlig dicht.'],
				],
				specs: [
					['λ', '0,022 (PIR) – 0,040 W/mK'],
					['Dicke', '16–30 cm'],
					['Brandverhalten', 'A1 (Wolle, Foamglas) – E (EPS, XPS)'],
				],
			},
			vapour: {
				use: 'Verhindert, dass warmer, feuchter Dampf aus dem Haus in die Dämmung gelangt und dort kondensiert.',
				materials: [
					['Bitumen-Dampfsperre', 'mit Aluminiumeinlage, auf den Untergrund geschweißt'],
					['PE-Folie', 'für leichte Dächer, mit verklebten Stößen'],
				],
				specs: [
					['sd-Wert', 'über 100 m'],
					['Stöße', 'verschweißt oder verklebt, ohne Unterbrechung'],
				],
			},
			structure: {
				use: 'Trägt das ganze Dach. Darauf liegen alle Schichten; wir bereiten sie vor und geben ihr das Gefälle.',
				materials: [
					['Stahlbetondecke', 'bei Häusern und Gebäuden am häufigsten'],
					['Trapezblech', 'bei Hallen und leichten Dächern'],
					['Holzschalung', 'bei Holzkonstruktionen'],
				],
				specs: [
					['Gefälle', 'Gefällebeton oder Gefälledämmung, mindestens 2 %'],
					['Vorbereitung', 'Reinigung und Bitumenvoranstrich'],
				],
			},
			outlet: {
				use: 'Führt das Wasser vom Flachdach ab. Dazu gehört ein Notüberlauf, falls der Ablauf verstopft.',
				materials: [
					['Beheizter Dachablauf', 'friert im Winter nicht zu'],
					['Ablauf für die Abdichtung', 'mit Flansch für Bitumen oder PVC'],
					['Notüberlauf', 'durch die Attika, wenn der Ablauf es nicht schafft'],
				],
				specs: [
					['Nennweite', 'DN 70–125'],
					['Abstand', 'höchstens etwa 20 m'],
				],
			},
		},
		pitched: {
			covering: {
				use: 'Die äußere Schicht gegen Regen, Schnee und Wind, die dem Haus sein Gesicht gibt.',
				materials: [
					['Dachziegel', 'Ton- und Betondachsteine, alle Arten'],
					['Schindeln', 'Bitumen- und Holzschindeln, alle Arten'],
					['Stehfalzblech', 'verzinkt, Aluminium, Kupfer und andere Bleche'],
				],
				specs: [
					['Dachneigung', 'Ziegel ab etwa 22°, Schindeln ab 15°, Blech ab 3°'],
					['Lebensdauer', '30–100 Jahre, je nach Material'],
				],
			},
			battens: {
				use: 'Halten die Ziegel. Den Abstand bestimmt der Ziegel, er wird für jedes Dach gemessen.',
				materials: [
					['Fichtenlatten', 'imprägniert, sortiert für Dächer'],
				],
				specs: [
					['Querschnitt', '30 × 50 oder 40 × 60 mm'],
					['Abstand', 'je nach Ziegel, meist 31–38 cm'],
				],
			},
			counterbattens: {
				use: 'Heben die Latten von der Bahn ab. So entsteht unter den Ziegeln ein Raum, in dem Luft das Dach trocknet.',
				materials: [
					['Fichten-Konterlatten', 'auf den Sparren, über der Bahn'],
				],
				specs: [
					['Querschnitt', '30 × 50 bis 50 × 80 mm'],
					['Lüftungsebene', 'mindestens 2–4 cm'],
				],
			},
			underlay: {
				use: 'Zweiter Schutz unter den Ziegeln. Hält Wasser und Flugschnee ab und lässt Dampf hinaus.',
				materials: [
					['Diffusionsoffene Unterdeckbahn', 'mehrlagig, direkt auf Dämmung oder Schalung'],
					['Bitumen-Unterdeckbahn', 'auf Schalung, für flachere Neigungen'],
				],
				specs: [
					['sd-Wert', 'unter 0,1 m'],
					['Überlappung', 'mindestens 10 cm, verklebt'],
				],
			},
			insulation: {
				use: 'Hält die Wärme im Dachgeschoss. Zwischen oder auf den Sparren.',
				materials: [
					['Stein- oder Glaswolle', 'zwischen den Sparren, nicht brennbar'],
					['Holzfaser', 'auf den Sparren, guter Hitzeschutz im Sommer'],
					['PIR-Platten', 'auf den Sparren, dünner bei gleicher Dämmung'],
				],
				specs: [
					['λ', '0,022 – 0,040 W/mK'],
					['Dicke', '20–30 cm'],
				],
			},
			boarding: {
				use: 'Bretter über den Sparren. Sie steifen das Dach aus und tragen Bahn oder Schindeln.',
				materials: [
					['Gehobelte Bretter', 'Fichte, Nut und Feder oder stumpf gestoßen'],
					['OSB-Platten', 'bei Schindeln und leichten Dächern'],
				],
				specs: [
					['Dicke', '24 mm'],
				],
			},
			rafters: {
				use: 'Das tragende Holz des Dachs. Beschädigte Sparren tauschen oder verstärken wir.',
				materials: [
					['Schnittholz', 'Fichte oder Tanne, nach Statik'],
					['Konstruktionsholz', 'KVH oder BSH für größere Spannweiten'],
				],
				specs: [
					['Querschnitt', 'meist 10 × 16 bis 14 × 24 cm'],
					['Abstand', '70–90 cm'],
				],
			},
		},
		metalwork: {
			gutter: {
				use: 'Sammelt das Wasser vom Dach und führt es zum Fallrohr, weg von Wand und Fundament.',
				materials: [
					['Verzinktes Blech', 'günstig und stabil'],
					['Beschichtetes Blech', 'in der Farbe des Dachs'],
					['Aluminium, Kupfer, Titanzink', 'langlebig, ohne Pflege'],
				],
				specs: [
					['Größe', 'Zuschnitt 250–400 mm'],
					['Gefälle', 'etwa 3 mm pro Meter'],
				],
			},
			gutterhooks: {
				use: 'Tragen die Rinne und halten ihr Gefälle. Unter Schnee müssen sie viel Gewicht aushalten.',
				materials: [
					['Verzinkte Stahlhaken', 'für Sparren oder Stirnbrett'],
				],
				specs: [
					['Abstand', 'höchstens 90 cm, in Schneegebieten weniger'],
				],
			},
			downpipe: {
				use: 'Leitet das Wasser aus der Rinne in den Kanal oder einen Sickerschacht.',
				materials: [
					['Runde Rohre', 'aus demselben Blech wie die Rinne'],
					['Rohrschellen', 'in der Wand befestigt'],
				],
				specs: [
					['Durchmesser', '80–120 mm'],
					['Schellen', 'alle 2 m'],
				],
			},
			eaves: {
				use: 'Die Dachkante über der Rinne. Führt Wasser von Bahn und Ziegeln in die Rinne, damit es nicht am Traufbrett abläuft.',
				materials: [
					['Traufblech', 'nach Maß gekantet, aus demselben Blech wie die Rinne'],
				],
				specs: [
					['Zuschnitt', '200–333 mm'],
				],
			},
			verge: {
				use: 'Schließt die seitliche Dachkante am Giebel gegen Wind und Regen.',
				materials: [
					['Ortgangblech', 'einfache bestellen wir fertig, besondere kanten wir nach Maß'],
				],
				specs: [
					['Zuschnitt', '250–400 mm'],
				],
			},
			chimney: {
				use: 'Dichtet den Übergang von Kamin und Dach ab, eine der Stellen, an denen Dächer am häufigsten undicht werden.',
				materials: [
					['Blecheinfassung', 'zweiteilig, mit Kappe'],
					['Blei- oder Aluminiumband', 'passt sich der Ziegelform an'],
				],
				specs: [
					['Höhe am Kamin', 'mindestens 15 cm'],
				],
			},
			snowguard: {
				use: 'Hält den Schnee auf dem Dach, damit er nicht auf einmal auf Menschen, Autos oder die Rinne fällt.',
				materials: [
					['Schneefanggitter', 'durchgehend über die ganze Länge'],
					['Schneefanghaken', 'über das Dach verteilt'],
				],
				specs: [
					['Anordnung', 'nach Schneelast am Ort und Dachlänge'],
				],
			},
			coping: {
				use: 'Deckt die Attika des Flachdachs ab, damit kein Wasser in die Wand und unter die Abdichtung gelangt.',
				materials: [
					['Attikaabdeckung', 'nach Maß gekantet, mit Gefälle zum Dach'],
				],
				specs: [
					['Gefälle', 'zum Dach, mindestens 3 %'],
					['Überstand', 'mindestens 5 cm über die Wand'],
				],
			},
		},
	},
};
