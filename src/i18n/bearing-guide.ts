import type { Lang } from './ui';

export interface BearingTerm {
	title: string;
	body: string;
}

export interface BearingFaq {
	q: string;
	a: string;
}

export interface BearingGuideSet {
	formats: {
		heading: string;
		intro: string;
		items: BearingTerm[];
	};
	faq: {
		heading: string;
		items: BearingFaq[];
	};
}

export const bearingGuide: Record<Lang, BearingGuideSet> = {
	en: {
		formats: {
			heading: 'Universal coordinate formats explained',
			intro:
				'Different mapping disciplines and industries use different coordinate notations. The converter translates between the four most common standards:',
			items: [
				{
					title: 'Decimal degrees (DD)',
					body: 'The digital standard used by web maps and GPS receivers, for example 40.712800°, -74.006000°. North and east are positive; south and west are negative. Six decimal places resolve to about 11 centimetres.',
				},
				{
					title: 'Degrees, minutes, seconds (DMS)',
					body: 'The traditional astronomical and maritime format, for example 40° 42′ 46.1″ N, 74° 0′ 21.6″ W. One degree is 60 arcminutes and one arcminute is 60 arcseconds; one second of latitude is roughly 31 metres.',
				},
				{
					title: 'Universal Transverse Mercator (UTM)',
					body: 'A metric grid that divides Earth into 60 zones, each 6° wide, on the WGS84 datum. Positions are given as easting and northing in metres, which makes UTM popular for search and rescue, forestry, and field survey work.',
				},
				{
					title: 'Plus Codes (Open Location Code)',
					body: 'An open geocoding system that turns latitude and longitude into a short alphanumeric string, for example 87G8P2X7+9P. Plus Codes work as digital addresses for places that lack a conventional street address.',
				},
			],
		},
		faq: {
			heading: 'Bearing and coordinate FAQ',
			items: [
				{
					q: 'How do I convert decimal degrees to DMS manually?',
					a: 'The whole number is the degree. Multiply the decimal fraction by 60 to get minutes, then multiply the remaining fraction by 60 to get seconds. For south latitude or west longitude, make the result negative. The converter does this instantly.',
				},
				{
					q: 'Why is great-circle distance different from map distance?',
					a: "A ruler on a flat map inherits the projection's distortion. The haversine formula uses spherical trigonometry to measure the true surface distance along Earth's curvature, which is why it matches real flight distances.",
				},
				{
					q: 'How do I steer with the calculated bearing?',
					a: 'Note the initial bearing, then open the compass and turn until your heading matches that number. With a magnetic compass, apply the local magnetic declination first.',
				},
				{
					q: 'Are my coordinates sent to a server?',
					a: 'No. Every conversion and bearing calculation runs locally in your browser, so your coordinates never leave the device.',
				},
			],
		},
	},
	es: {
		formats: {
			heading: 'Formatos de coordenadas universales',
			intro:
				'Cada disciplina cartográfica usa una notación distinta. El conversor traduce entre los cuatro estándares más habituales:',
			items: [
				{
					title: 'Grados decimales (DD)',
					body: 'El estándar digital de los mapas web y los receptores GPS, por ejemplo 40,712800°, -74,006000°. El norte y el este son positivos; el sur y el oeste, negativos. Seis decimales resuelven unos 11 centímetros.',
				},
				{
					title: 'Grados, minutos y segundos (DMS)',
					body: 'El formato astronómico y marítimo tradicional, por ejemplo 40° 42′ 46,1″ N, 74° 0′ 21,6″ O. Un grado son 60 minutos de arco y un minuto son 60 segundos; un segundo de latitud equivale a unos 31 metros.',
				},
				{
					title: 'Universal Transverse Mercator (UTM)',
					body: 'Una cuadrícula métrica que divide la Tierra en 60 zonas de 6° sobre el datum WGS84. Las posiciones se dan como este y norte en metros, lo que hace popular UTM en rescate, silvicultura y trabajos de campo.',
				},
				{
					title: 'Plus Codes (Open Location Code)',
					body: 'Un sistema abierto de geocodificación que convierte latitud y longitud en una cadena alfanumérica corta, por ejemplo 87G8P2X7+9P. Funciona como dirección digital donde no hay direcciones convencionales.',
				},
			],
		},
		faq: {
			heading: 'Preguntas sobre rumbo y coordenadas',
			items: [
				{
					q: '¿Cómo convierto grados decimales a DMS manualmente?',
					a: 'La parte entera son los grados. Multiplica la fracción decimal por 60 para obtener los minutos y, después, la fracción restante por 60 para los segundos. Para latitud sur u longitud oeste, haz el resultado negativo. El conversor lo hace al instante.',
				},
				{
					q: '¿Por qué la distancia ortodrómica difiere de la del mapa?',
					a: 'Una regla sobre un mapa plano hereda la distorsión de la proyección. La fórmula del semiverseno usa trigonometría esférica para medir la distancia real sobre la curvatura terrestre, por eso coincide con las distancias de vuelo.',
				},
				{
					q: '¿Cómo sigo el rumbo calculado con la brújula?',
					a: 'Anota el rumbo inicial y abre la brújula; gira hasta que tu rumbo coincida con ese número. Con una brújula magnética, aplica antes la declinación magnética local.',
				},
				{
					q: '¿Mis coordenadas se envían a un servidor?',
					a: 'No. Todas las conversiones y cálculos de rumbo se ejecutan localmente en tu navegador, así que tus coordenadas nunca salen del dispositivo.',
				},
			],
		},
	},
	fr: {
		formats: {
			heading: 'Les formats de coordonnées expliqués',
			intro:
				'Chaque discipline cartographique utilise sa propre notation. Le convertisseur traduit entre les quatre standards les plus courants :',
			items: [
				{
					title: 'Degrés décimaux (DD)',
					body: 'Le standard numérique des cartes web et des récepteurs GPS, par exemple 40,712800°, -74,006000°. Le nord et l’est sont positifs ; le sud et l’ouest négatifs. Six décimales donnent une résolution d’environ 11 centimètres.',
				},
				{
					title: 'Degrés, minutes, secondes (DMS)',
					body: 'Le format astronomique et maritime traditionnel, par exemple 40° 42′ 46,1″ N, 74° 0′ 21,6″ O. Un degré vaut 60 minutes d’arc et une minute 60 secondes ; une seconde de latitude fait environ 31 mètres.',
				},
				{
					title: 'Universal Transverse Mercator (UTM)',
					body: 'Une grille métrique qui divise la Terre en 60 zones de 6° sur le datum WGS84. Les positions s’expriment en est et en nord, en mètres, ce qui rend l’UTM populaire pour les secours, la foresterie et les levés de terrain.',
				},
				{
					title: 'Plus Codes (Open Location Code)',
					body: 'Un système de géocodage ouvert qui transforme latitude et longitude en une courte chaîne alphanumérique, par exemple 87G8P2X7+9P. Il sert d’adresse numérique là où il n’existe pas d’adresse classique.',
				},
			],
		},
		faq: {
			heading: 'FAQ sur les caps et les coordonnées',
			items: [
				{
					q: 'Comment convertir des degrés décimaux en DMS manuellement ?',
					a: 'La partie entière donne les degrés. Multipliez la fraction décimale par 60 pour les minutes, puis la fraction restante par 60 pour les secondes. Pour une latitude sud ou une longitude ouest, rendez le résultat négatif. Le convertisseur le fait instantanément.',
				},
				{
					q: 'Pourquoi la distance orthodromique diffère-t-elle de celle de la carte ?',
					a: 'Une règle sur une carte plate hérite de la déformation de la projection. La formule de haversine utilise la trigonométrie sphérique pour mesurer la distance réelle sur la courbure terrestre, d’où sa correspondance avec les distances de vol.',
				},
				{
					q: 'Comment suivre le cap calculé avec la boussole ?',
					a: 'Notez le cap initial, ouvrez la boussole et tournez jusqu’à ce que votre cap corresponde à ce nombre. Avec une boussole magnétique, appliquez d’abord la déclinaison magnétique locale.',
				},
				{
					q: 'Mes coordonnées sont-elles envoyées à un serveur ?',
					a: 'Non. Toutes les conversions et tous les calculs de cap s’exécutent localement dans votre navigateur ; vos coordonnées ne quittent jamais l’appareil.',
				},
			],
		},
	},
	de: {
		formats: {
			heading: 'Koordinatenformate einfach erklärt',
			intro:
				'Jede Kartendisziplin verwendet eine eigene Notation. Der Konverter übersetzt zwischen den vier gängigsten Standards:',
			items: [
				{
					title: 'Dezimalgrad (DD)',
					body: 'Der digitale Standard von Webkarten und GPS-Empfängern, z. B. 40,712800°, -74,006000°. Nord und Ost sind positiv, Süd und West negativ. Sechs Nachkommastellen lösen etwa 11 Zentimeter auf.',
				},
				{
					title: 'Grad, Minuten, Sekunden (DMS)',
					body: 'Das traditionelle astronomische und nautische Format, z. B. 40° 42′ 46,1″ N, 74° 0′ 21,6″ W. Ein Grad sind 60 Bogenminuten, eine Bogenminute 60 Bogensekunden; eine Sekunde Breite entspricht rund 31 Metern.',
				},
				{
					title: 'Universal Transverse Mercator (UTM)',
					body: 'Ein metrisches Gitter, das die Erde auf dem WGS84-Datum in 60 Zonen von je 6° teilt. Positionen werden als Ost- und Nordwert in Metern angegeben, weshalb UTM bei Rettung, Forstwirtschaft und Feldvermessung beliebt ist.',
				},
				{
					title: 'Plus Codes (Open Location Code)',
					body: 'Ein offenes Geocodierungssystem, das Breite und Länge in eine kurze alphanumerische Zeichenkette verwandelt, z. B. 87G8P2X7+9P. Plus Codes dienen als digitale Adresse, wo es keine gewöhnliche Straßenadresse gibt.',
				},
			],
		},
		faq: {
			heading: 'FAQ zu Peilung und Koordinaten',
			items: [
				{
					q: 'Wie rechne ich Dezimalgrad manuell in DMS um?',
					a: 'Die ganze Zahl ergibt die Grad. Multipliziere den Dezimalrest mit 60 für die Minuten und den verbleibenden Rest erneut mit 60 für die Sekunden. Bei südlicher Breite oder westlicher Länge wird das Ergebnis negativ. Der Konverter erledigt das sofort.',
				},
				{
					q: 'Warum unterscheidet sich die Großkreisdistanz von der Kartendistanz?',
					a: 'Ein Lineal auf einer flachen Karte übernimmt die Verzerrung der Projektion. Die Haversine-Formel nutzt sphärische Trigonometrie, um die wahre Oberflächendistanz entlang der Erdkrümmung zu messen – deshalb stimmt sie mit realen Flugdistanzen überein.',
				},
				{
					q: 'Wie steuere ich mit der berechneten Peilung?',
					a: 'Notiere die Anfangspeilung, öffne den Kompass und drehe dich, bis dein Kurs dieser Zahl entspricht. Bei einem Magnetkompass rechne zuvor die örtliche magnetische Deklination ein.',
				},
				{
					q: 'Werden meine Koordinaten an einen Server gesendet?',
					a: 'Nein. Alle Umrechnungen und Peilungsberechnungen laufen lokal im Browser; deine Koordinaten verlassen das Gerät nie.',
				},
			],
		},
	},
	pt: {
		formats: {
			heading: 'Formatos de coordenadas universais',
			intro:
				'Cada disciplina cartográfica utiliza uma notação diferente. O conversor traduz entre os quatro padrões mais comuns:',
			items: [
				{
					title: 'Graus decimais (DD)',
					body: 'O padrão digital usado por mapas web e receptores GPS, por exemplo 40,712800°, -74,006000°. Norte e leste são positivos; sul e oeste, negativos. Seis casas decimais resolvem cerca de 11 centímetros.',
				},
				{
					title: 'Graus, minutos e segundos (DMS)',
					body: 'O formato astronômico e marítimo tradicional, por exemplo 40° 42′ 46,1″ N, 74° 0′ 21,6″ O. Um grau tem 60 minutos de arco e um minuto tem 60 segundos; um segundo de latitude equivale a cerca de 31 metros.',
				},
				{
					title: 'Universal Transverse Mercator (UTM)',
					body: 'Uma grade métrica que divide a Terra em 60 zonas de 6° cada, no datum WGS84. As posições são dadas como leste e norte em metros, o que torna o UTM popular em buscas e resgates, silvicultura e levantamentos de campo.',
				},
				{
					title: 'Plus Codes (Open Location Code)',
					body: 'Um sistema aberto de geocodificação que transforma latitude e longitude em uma curta sequência alfanumérica, por exemplo 87G8P2X7+9P. Os Plus Codes funcionam como endereços digitais para locais sem endereço de rua convencional.',
				},
			],
		},
		faq: {
			heading: 'Perguntas sobre rumo e coordenadas',
			items: [
				{
					q: 'Como converter graus decimais para DMS manualmente?',
					a: 'A parte inteira são os graus. Multiplique a fração decimal por 60 para obter os minutos e, em seguida, a fração restante por 60 para os segundos. Para latitude sul ou longitude oeste, torne o resultado negativo. O conversor faz isso instantaneamente.',
				},
				{
					q: 'Por que a distância de grande círculo difere da distância no mapa?',
					a: 'Uma régua sobre um mapa plano herda a distorção da projeção. A fórmula de haversine usa trigonometria esférica para medir a distância real sobre a curvatura da Terra, por isso corresponde às distâncias reais de voo.',
				},
				{
					q: 'Como seguir o rumo calculado com a bússola?',
					a: 'Anote o rumo inicial, abra a bússola e gire até que sua direção corresponda a esse número. Com uma bússola magnética, aplique primeiro a declinação magnética local.',
				},
				{
					q: 'Minhas coordenadas são enviadas a um servidor?',
					a: 'Não. Todas as conversões e cálculos de rumo são executados localmente no seu navegador, portanto suas coordenadas nunca saem do dispositivo.',
				},
			],
		},
	},
	it: {
		formats: {
			heading: 'Formati di coordinate spiegati',
			intro:
				'Ogni disciplina cartografica usa una notazione diversa. Il convertitore traduce tra i quattro standard più comuni:',
			items: [
				{
					title: 'Gradi decimali (DD)',
					body: 'Lo standard digitale usato dalle mappe web e dai ricevitori GPS, ad esempio 40,712800°, -74,006000°. Nord ed est sono positivi; sud e ovest negativi. Sei decimali risolvono circa 11 centimetri.',
				},
				{
					title: 'Gradi, minuti, secondi (DMS)',
					body: 'Il formato astronomico e marittimo tradizionale, ad esempio 40° 42′ 46,1″ N, 74° 0′ 21,6″ O. Un grado vale 60 minuti d’arco e un minuto 60 secondi; un secondo di latitudine corrisponde a circa 31 metri.',
				},
				{
					title: 'Universal Transverse Mercator (UTM)',
					body: 'Una griglia metrica che divide la Terra in 60 zone da 6° sul datum WGS84. Le posizioni sono espresse come est e nord in metri, motivo per cui l’UTM è diffuso nel soccorso, nella silvicoltura e nei rilievi sul campo.',
				},
				{
					title: 'Plus Codes (Open Location Code)',
					body: 'Un sistema di geocodifica aperto che trasforma latitudine e longitudine in una breve stringa alfanumerica, ad esempio 87G8P2X7+9P. I Plus Codes funzionano come indirizzi digitali per luoghi privi di un indirizzo stradale convenzionale.',
				},
			],
		},
		faq: {
			heading: 'Domande su rotta e coordinate',
			items: [
				{
					q: 'Come converto manualmente i gradi decimali in DMS?',
					a: 'La parte intera indica i gradi. Moltiplica la frazione decimale per 60 per ottenere i minuti, poi la frazione rimasta per 60 per i secondi. Per la latitudine sud o la longitudine ovest, rendi il risultato negativo. Il convertitore lo fa all’istante.',
				},
				{
					q: 'Perché la distanza sul cerchio massimo differisce da quella sulla mappa?',
					a: 'Una riga su una mappa piatta eredita la distorsione della proiezione. La formula dell’haversine usa la trigonometria sferica per misurare la vera distanza sulla superficie terrestre, ed è per questo che corrisponde alle distanze di volo reali.',
				},
				{
					q: 'Come seguo con la bussola la rotta calcolata?',
					a: 'Segnati la rotta iniziale, apri la bussola e ruota finché il tuo orientamento corrisponde a quel numero. Con una bussola magnetica, applica prima la declinazione magnetica locale.',
				},
				{
					q: 'Le mie coordinate vengono inviate a un server?',
					a: 'No. Tutte le conversioni e i calcoli di rotta avvengono localmente nel browser, quindi le coordinate non lasciano mai il dispositivo.',
				},
			],
		},
	},
	id: {
		formats: {
			heading: 'Format koordinat universal',
			intro:
				'Setiap disiplin pemetaan menggunakan notasi yang berbeda. Konverter menerjemahkan antara empat standar yang paling umum:',
			items: [
				{
					title: 'Derajat desimal (DD)',
					body: 'Standar digital yang dipakai peta web dan penerima GPS, misalnya 40,712800°, -74,006000°. Utara dan timur bernilai positif; selatan dan barat negatif. Enam angka desimal memberikan resolusi sekitar 11 sentimeter.',
				},
				{
					title: 'Derajat, menit, detik (DMS)',
					body: 'Format astronomi dan maritim tradisional, misalnya 40° 42′ 46,1″ LU, 74° 0′ 21,6″ BB. Satu derajat sama dengan 60 menit busur dan satu menit sama dengan 60 detik; satu detik lintang kira-kira 31 meter.',
				},
				{
					title: 'Universal Transverse Mercator (UTM)',
					body: 'Grid metrik yang membagi Bumi menjadi 60 zona masing-masing selebar 6° pada datum WGS84. Posisi dinyatakan sebagai timur dan utara dalam meter, sehingga UTM populer untuk pencarian dan penyelamatan, kehutanan, serta survei lapangan.',
				},
				{
					title: 'Plus Code (Open Location Code)',
					body: 'Sistem geokode terbuka yang mengubah lintang dan bujur menjadi rangkaian alfanumerik pendek, misalnya 87G8P2X7+9P. Plus Code berfungsi sebagai alamat digital untuk tempat yang tidak punya alamat jalan resmi.',
				},
			],
		},
		faq: {
			heading: 'Tanya jawab arah dan koordinat',
			items: [
				{
					q: 'Bagaimana cara mengubah derajat desimal ke DMS secara manual?',
					a: 'Bilangan bulatnya adalah derajat. Kalikan bagian desimal dengan 60 untuk menit, lalu kalikan sisa bagian dengan 60 untuk detik. Untuk lintang selatan atau bujur barat, beri tanda negatif. Konverter melakukan ini seketika.',
				},
				{
					q: 'Mengapa jarak lingkaran besar berbeda dengan jarak di peta?',
					a: 'Penggaris pada peta datar mewarisi distorsi proyeksi. Rumus haversine memakai trigonometri bola untuk mengukur jarak permukaan yang sesungguhnya mengikuti kelengkungan Bumi, sehingga cocok dengan jarak penerbangan nyata.',
				},
				{
					q: 'Bagaimana cara mengikuti arah yang dihitung dengan kompas?',
					a: 'Catat arah awal, buka kompas, lalu putar sampai arah Anda cocok dengan angka itu. Pada kompas magnetik, terapkan dulu deklinasi magnetik setempat.',
				},
				{
					q: 'Apakah koordinat saya dikirim ke server?',
					a: 'Tidak. Semua konversi dan perhitungan arah berjalan lokal di browser Anda, jadi koordinat tidak pernah keluar dari perangkat.',
				},
			],
		},
	},
	ja: {
		formats: {
			heading: '座標形式の種類',
			intro:
				'地図や測量の分野ごとに座標の表し方は異なります。この変換ツールは、よく使われる4つの形式を相互に変換します。',
			items: [
				{
					title: '十進度（DD）',
					body: 'ウェブ地図やGPS受信機で使われるデジタル形式です。例：40.712800°、-74.006000°。北と東は正、南と西は負の値になります。小数点以下6桁で約11センチメートルの精度になります。',
				},
				{
					title: '度分秒（DMS）',
					body: '天文学や海事で使われてきた伝統的な形式です。例：40° 42′ 46.1″ N、74° 0′ 21.6″ W。1度は60分、1分は60秒で、緯度1秒は約31メートルに相当します。',
				},
				{
					title: 'ユニバーサル横メルカトル（UTM）',
					body: 'WGS84測地系で地球を6°幅の60ゾーンに分けるメートル単位の格子です。位置は東距と北距でメートル表記されるため、救助、林業、現地測量でよく使われます。',
				},
				{
					title: 'Plus Codes（Open Location Code）',
					body: '緯度と経度を短い英数字に変換するオープンなジオコーディング方式です。例：87G8P2X7+9P。通常の住所がない場所のデジタル住所として使えます。',
				},
			],
		},
		faq: {
			heading: '方位と座標に関するFAQ',
			items: [
				{
					q: '十進度をDMSに手動で変換するには？',
					a: '整数部分が度です。小数部分に60を掛けて分を求め、残りの小数にさらに60を掛けて秒を求めます。南緯や西経の場合は結果を負にします。この変換ツールなら一瞬で計算できます。',
				},
				{
					q: '大圏距離はなぜ地図上の距離と違うのですか？',
					a: '平面地図上の定規は投影法によるひずみを受けます。ハバサイン公式は球面三角法を使って地球の曲率に沿った実際の距離を測るため、実際の飛行距離と一致します。',
				},
				{
					q: '計算した方位をコンパスでたどるには？',
					a: '最初の方位を控え、コンパスを開いて自分の向きがその数値と一致するまで回転します。磁気コンパスを使う場合は、先に現地の磁気偏角を補正してください。',
				},
				{
					q: '座標はサーバーに送信されますか？',
					a: 'いいえ。すべての変換と方位計算はブラウザ内でローカルに実行されるため、座標が端末の外に出ることはありません。',
				},
			],
		},
	},
	ko: {
		formats: {
			heading: '범용 좌표 형식',
			intro:
				'지도 제작 분야마다 좌표 표기법이 다릅니다. 이 변환기는 가장 널리 쓰이는 네 가지 표준을 서로 변환합니다.',
			items: [
				{
					title: '십진 도(DD)',
					body: '웹 지도와 GPS 수신기에서 쓰는 디지털 표준입니다. 예: 40.712800°, -74.006000°. 북쪽과 동쪽은 양수, 남쪽과 서쪽은 음수입니다. 소수점 여섯 자리는 약 11센티미터의 해상도를 제공합니다.',
				},
				{
					title: '도분초(DMS)',
					body: '천문학과 해양 분야에서 쓰던 전통적인 형식입니다. 예: 40° 42′ 46.1″ N, 74° 0′ 21.6″ W. 1도는 60분, 1분은 60초이며 위도 1초는 약 31미터에 해당합니다.',
				},
				{
					title: '유니버설 횡메르카토르(UTM)',
					body: 'WGS84 측지계에서 지구를 폭 6°의 60개 구역으로 나누는 미터 단위 격자입니다. 위치를 동향과 북향의 미터 값으로 표시하므로 구조, 임업, 현장 측량에서 인기가 높습니다.',
				},
				{
					title: '플러스 코드(Open Location Code)',
					body: '위도와 경도를 짧은 영숫자 문자열로 바꾸는 개방형 지오코딩 체계입니다. 예: 87G8P2X7+9P. 일반 도로 주소가 없는 장소의 디지털 주소로 쓸 수 있습니다.',
				},
			],
		},
		faq: {
			heading: '방위 및 좌표 FAQ',
			items: [
				{
					q: '십진 도를 DMS로 직접 변환하려면?',
					a: '정수 부분이 도입니다. 소수 부분에 60을 곱해 분을 구하고, 남은 소수에 다시 60을 곱해 초를 구합니다. 남위나 서경은 결과를 음수로 만듭니다. 이 변환기는 즉시 계산합니다.',
				},
				{
					q: '대권 거리가 지도상 거리와 다른 이유는?',
					a: '평면 지도 위의 자는 투영으로 생긴 왜곡을 그대로 반영합니다. 하버사인 공식은 구면 삼각법으로 지구 곡률을 따라 실제 표면 거리를 측정하므로 실제 비행 거리와 일치합니다.',
				},
				{
					q: '계산된 방위를 나침반으로 따라가려면?',
					a: '초기 방위를 적어 두고 나침반을 열어 자신의 방향이 그 숫자와 일치할 때까지 돌립니다. 자기 나침반을 쓴다면 먼저 현지 자편각을 보정하세요.',
				},
				{
					q: '좌표가 서버로 전송되나요?',
					a: '아니요. 모든 변환과 방위 계산은 브라우저에서 로컬로 실행되므로 좌표가 기기 밖으로 나가지 않습니다.',
				},
			],
		},
	},
	tr: {
		formats: {
			heading: 'Evrensel koordinat biçimleri',
			intro:
				'Her haritacılık disiplini farklı bir gösterim kullanır. Dönüştürücü, en yaygın dört standardı birbirine çevirir:',
			items: [
				{
					title: 'Ondalık derece (DD)',
					body: 'Web haritaları ve GPS alıcılarında kullanılan dijital standarttır; örneğin 40,712800°, -74,006000°. Kuzey ve doğu pozitif, güney ve batı negatiftir. Altı ondalık basamak yaklaşık 11 santimetre çözünürlük sağlar.',
				},
				{
					title: 'Derece, dakika, saniye (DMS)',
					body: 'Geleneksel astronomi ve denizcilik biçimidir; örneğin 40° 42′ 46,1″ K, 74° 0′ 21,6″ B. Bir derece 60 yay dakikası, bir dakika 60 saniyedir; bir saniye enlem yaklaşık 31 metreye karşılık gelir.',
				},
				{
					title: 'Universal Transverse Mercator (UTM)',
					body: 'WGS84 datumunda Dünya’yı 6° genişliğinde 60 bölgeye ayıran metrik bir ızgaradır. Konumlar doğu ve kuzey değerleri olarak metre cinsinden verilir; bu yüzden UTM arama kurtarma, ormancılık ve arazi ölçümünde yaygındır.',
				},
				{
					title: 'Plus Codes (Open Location Code)',
					body: 'Enlem ve boylamı kısa bir alfanümerik dizeye dönüştüren açık bir coğrafi kodlama sistemidir; örneğin 87G8P2X7+9P. Plus Codes, geleneksel sokak adresi olmayan yerler için dijital adres işlevi görür.',
				},
			],
		},
		faq: {
			heading: 'Rota ve koordinat SSS',
			items: [
				{
					q: 'Ondalık dereceyi DMS’ye elle nasıl çeviririm?',
					a: 'Tam sayı kısmı derecedir. Ondalık kısmı 60 ile çarparak dakikayı, kalan ondalığı tekrar 60 ile çarparak saniyeyi bulun. Güney enlemi veya batı boylamı için sonucu negatif yapın. Dönüştürücü bunu anında yapar.',
				},
				{
					q: 'Büyük daire mesafesi neden haritadaki mesafeden farklıdır?',
					a: 'Düz bir haritadaki cetvel, projeksiyonun bozulmasını devralır. Haversine formülü, Dünya’nın eğriliği boyunca gerçek yüzey mesafesini ölçmek için küresel trigonometri kullanır; bu nedenle gerçek uçuş mesafeleriyle örtüşür.',
				},
				{
					q: 'Hesaplanan rotayı pusulayla nasıl takip ederim?',
					a: 'Başlangıç rotasını not edin, pusulayı açın ve yönünüz o sayıyla eşleşene kadar dönün. Manyetik pusula kullanıyorsanız önce yerel manyetik sapmayı uygulayın.',
				},
				{
					q: 'Koordinatlarım bir sunucuya gönderiliyor mu?',
					a: 'Hayır. Tüm dönüşümler ve rota hesaplamaları tarayıcınızda yerel olarak çalışır; koordinatlarınız cihazdan hiç ayrılmaz.',
				},
			],
		},
	},
	ar: {
		formats: {
			heading: 'أنظمة الإحداثيات الشائعة',
			intro:
				'تستخدم كل تخصصات رسم الخرائط رموزًا مختلفة. يحوّل هذا المحوّل بين أربعة من أكثر المعايير شيوعًا:',
			items: [
				{
					title: 'الدرجات العشرية (DD)',
					body: 'المعيار الرقمي المستخدم في خرائط الويب وأجهزة استقبال GPS، مثل 40.712800° و-74.006000°. الشمال والشرق قيمتان موجبتان، والجنوب والغرب سالبتان. توفر ست خانات عشرية دقة تبلغ نحو 11 سنتيمترًا.',
				},
				{
					title: 'الدرجات والدقائق والثواني (DMS)',
					body: 'الصيغة الفلكية والبحرية التقليدية، مثل 40° 42′ 46.1″ شمالًا، 74° 0′ 21.6″ غربًا. الدرجة تساوي 60 دقيقة قوسية، والدقيقة تساوي 60 ثانية قوسية؛ والثانية الواحدة من خط العرض تعادل نحو 31 مترًا.',
				},
				{
					title: 'ميركاتور المستعرض العالمي (UTM)',
					body: 'شبكة مترية تقسم الأرض إلى 60 منطقة عرض كل منها 6° وفق مرجع WGS84. تُعطى المواقع كإحداثيات شرق وشمال بالأمتار، ما يجعل UTM شائعًا في البحث والإنقاذ والحراجة والمسح الميداني.',
				},
				{
					title: 'رموز Plus (Open Location Code)',
					body: 'نظام مفتوح للترميز الجغرافي يحوّل خط العرض وخط الطول إلى سلسلة أبجدية رقمية قصيرة، مثل 87G8P2X7+9P. تعمل رموز Plus كعناوين رقمية للأماكن التي تفتقر إلى عنوان شارع تقليدي.',
				},
			],
		},
		faq: {
			heading: 'أسئلة شائعة حول الاتجاه والإحداثيات',
			items: [
				{
					q: 'كيف أحوّل الدرجات العشرية إلى DMS يدويًا؟',
					a: 'العدد الصحيح هو الدرجات. اضرب الكسر العشري في 60 للحصول على الدقائق، ثم اضرب الكسر المتبقي في 60 للحصول على الثواني. لخط العرض الجنوبي أو خط الطول الغربي، اجعل النتيجة سالبة. يقوم المحوّل بذلك فورًا.',
				},
				{
					q: 'لماذا تختلف مسافة الدائرة العظمى عن المسافة على الخريطة؟',
					a: 'المسطرة على خريطة مسطحة ترث تشوّه الإسقاط. تستخدم صيغة هافرساين حساب المثلثات الكروية لقياس المسافة الحقيقية على سطح الأرض وفق انحنائها، ولهذا تطابق مسافات الطيران الفعلية.',
				},
				{
					q: 'كيف أتتبع الاتجاه المحسوب بالبوصلة؟',
					a: 'سجّل الاتجاه الأولي، ثم افتح البوصلة ودر حتى يطابق اتجاهك ذلك الرقم. عند استخدام بوصلة مغناطيسية، طبّق الانحراف المغناطيسي المحلي أولًا.',
				},
				{
					q: 'هل تُرسل إحداثياتي إلى خادم؟',
					a: 'لا. تُنفَّذ كل عمليات التحويل وحسابات الاتجاه محليًا في متصفحك، لذا لا تغادر إحداثياتك الجهاز أبدًا.',
				},
			],
		},
	},
	ur: {
		formats: {
			heading: 'یونیورسل کوآرڈینیٹ فارمیٹس',
			intro:
				'نقشہ سازی کی ہر شاخ الگ علامت استعمال کرتی ہے۔ یہ کنورٹر چار سب سے عام معیاروں کے درمیان ترجمہ کرتا ہے:',
			items: [
				{
					title: 'اعشاری درجات (DD)',
					body: 'ویب نقشوں اور GPS ریسیورز میں استعمال ہونے والا ڈیجیٹل معیار، مثلاً 40.712800°، -74.006000°۔ شمال اور مشرق مثبت ہیں؛ جنوب اور مغرب منفی۔ چھ اعشاری ہندسے تقریباً 11 سینٹی میٹر کی درستگی دیتے ہیں۔',
				},
				{
					title: 'درجات، منٹ، سیکنڈ (DMS)',
					body: 'روایتی فلکیاتی اور بحری فارمیٹ، مثلاً 40° 42′ 46.1″ شمال، 74° 0′ 21.6″ مغرب۔ ایک درجہ 60 قوسی منٹ اور ایک منٹ 60 قوسی سیکنڈ کے برابر ہے؛ عرض بلد کا ایک سیکنڈ تقریباً 31 میٹر ہوتا ہے۔',
				},
				{
					title: 'یونیورسل ٹرانسورس مرکیٹر (UTM)',
					body: 'ایک میٹرک گرڈ جو WGS84 ڈیٹم پر زمین کو 6° چوڑے 60 زونز میں تقسیم کرتا ہے۔ مقامات مشرقی اور شمالی قیمتوں کی صورت میں میٹر میں دیے جاتے ہیں، اسی لیے UTM ریسکیو، جنگلات اور فیلڈ سروے میں مقبول ہے۔',
				},
				{
					title: 'پلس کوڈز (Open Location Code)',
					body: 'ایک کھلا جیو کوڈنگ نظام جو عرض بلد اور طول بلد کو مختصر حروف و ہندسوں کی شکل میں بدلتا ہے، مثلاً 87G8P2X7+9P۔ پلس کوڈز اُن مقامات کے ڈیجیٹل پتے کے طور پر کام کرتے ہیں جہاں روایتی گلی کا پتہ نہیں ہوتا۔',
				},
			],
		},
		faq: {
			heading: 'سمت اور کوآرڈینیٹس سے متعلق سوالات',
			items: [
				{
					q: 'میں اعشاری درجات کو دستی طور پر DMS میں کیسے بدلوں؟',
					a: 'صحیح عدد درجے ہیں۔ منٹ حاصل کرنے کے لیے اعشاری حصے کو 60 سے ضرب دیں، پھر بقیہ حصے کو 60 سے ضرب دے کر سیکنڈ حاصل کریں۔ جنوبی عرض بلد یا مغربی طول بلد کے لیے نتیجہ منفی کریں۔ یہ کنورٹر یہ کام فوراً کر دیتا ہے۔',
				},
				{
					q: 'عظیم دائرے کا فاصلہ نقشے کے فاصلے سے مختلف کیوں ہوتا ہے؟',
					a: 'چپٹے نقشے پر رکھا ہوا پیمانہ پروجیکشن کی تحریف کو اپنے اندر لے لیتا ہے۔ ہیورسائن فارمولا کرہ ای مثلثات استعمال کرتے ہوئے زمین کے گھماؤ کے ساتھ حقیقی سطحی فاصلہ ناپتا ہے، اسی لیے یہ حقیقی پرواز کے فاصلوں سے میل کھاتا ہے۔',
				},
				{
					q: 'حساب شدہ سمت کو کمپاس سے کیسے جاری رکھوں؟',
					a: 'ابتدائی سمت نوٹ کریں، کمپاس کھولیں اور اُس وقت تک گھومیں جب تک آپ کی سمت اُس عدد سے نہ مل جائے۔ مقناطیسی کمپاس استعمال کریں تو پہلے مقامی مقناطیسی انحراف کا اطلاق کریں۔',
				},
				{
					q: 'کیا میرے کوآرڈینیٹس سرور پر بھیجے جاتے ہیں؟',
					a: 'نہیں۔ تمام تبدیلیاں اور سمت کے حساب آپ کے براؤزر میں مقامی طور پر چلتے ہیں، اس لیے آپ کے کوآرڈینیٹس کبھی ڈیوائس سے باہر نہیں جاتے۔',
				},
			],
		},
	},
	bn: {
		formats: {
			heading: 'সাধারণ স্থানাঙ্ক ফরম্যাট',
			intro:
				'মানচিত্র তৈরি ও জরিপের প্রতিটি শাখা আলাদা নোটেশন ব্যবহার করে। এই কনভার্টার চারটি সর্বাধিক প্রচলিত মানের মধ্যে রূপান্তর করে:',
			items: [
				{
					title: 'দশমিক ডিগ্রি (DD)',
					body: 'ওয়েব মানচিত্র ও জিপিএস রিসিভারে ব্যবহৃত ডিজিটাল মান, যেমন 40.712800°, -74.006000°। উত্তর ও পূর্ব ধনাত্মক; দক্ষিণ ও পশ্চিম ঋণাত্মক। ছয় দশমিক স্থান প্রায় 11 সেন্টিমিটার রেজোলিউশন দেয়।',
				},
				{
					title: 'ডিগ্রি, মিনিট, সেকেন্ড (DMS)',
					body: 'প্রচলিত জ্যোতির্বিজ্ঞান ও সামুদ্রিক নৌচলাচল ফরম্যাট, যেমন 40° 42′ 46.1″ উ, 74° 0′ 21.6″ প। এক ডিগ্রি 60 আর্কমিনিট এবং এক মিনিট 60 আর্কসেকেন্ড; অক্ষাংশের এক সেকেন্ড প্রায় 31 মিটারের সমান।',
				},
				{
					title: 'ইউনিভার্সাল ট্রান্সভার্স মার্কেটর (UTM)',
					body: 'একটি মেট্রিক গ্রিড যা WGS84 ডেটামে পৃথিবীকে 6° চওড়া 60টি অঞ্চলে ভাগ করে। অবস্থান পূর্ব ও উত্তর মান হিসেবে মিটারে দেওয়া হয়, তাই উদ্ধার, বনায়ন ও মাঠ জরিপে UTM জনপ্রিয়।',
				},
				{
					title: 'প্লাস কোড (Open Location Code)',
					body: 'একটি উন্মুক্ত জিওকোডিং পদ্ধতি যা অক্ষাংশ ও দ্রাঘিমাংশকে ছোট অক্ষর-সংখ্যার স্ট্রিংয়ে রূপান্তর করে, যেমন 87G8P2X7+9P। প্রচলিত রাস্তার ঠিকানা নেই এমন জায়গার ডিজিটাল ঠিকানা হিসেবে প্লাস কোড কাজ করে।',
				},
			],
		},
		faq: {
			heading: 'অভিমুখ ও স্থানাঙ্ক সম্পর্কে প্রশ্ন',
			items: [
				{
					q: 'দশমিক ডিগ্রি কীভাবে নিজে DMS-এ রূপান্তর করব?',
					a: 'পূর্ণসংখ্যার অংশটি ডিগ্রি। মিনিট পেতে দশমিক ভগ্নাংশকে 60 দিয়ে গুণ করুন, তারপর অবশিষ্ট ভগ্নাংশকে আবার 60 দিয়ে গুণ করে সেকেন্ড পান। দক্ষিণ অক্ষাংশ বা পশ্চিম দ্রাঘিমাংশের ক্ষেত্রে ফলাফল ঋণাত্মক করুন। কনভার্টার এটি সঙ্গে সঙ্গে করে।',
				},
				{
					q: 'মহাবৃত্তের দূরত্ব মানচিত্রের দূরত্ব থেকে আলাদা কেন?',
					a: 'সমতল মানচিত্রে রাখা স্কেল অভিক্ষেপের বিকৃতি বহন করে। হ্যাভারসাইন সূত্র গোলীয় ত্রিকোণমিতি ব্যবহার করে পৃথিবীর বক্রতা ধরে প্রকৃত পৃষ্ঠদূরত্ব মাপে, তাই এটি বাস্তব উড়ানের দূরত্বের সঙ্গে মেলে।',
				},
				{
					q: 'গণনা করা অভিমুখ কম্পাস দিয়ে কীভাবে অনুসরণ করব?',
					a: 'প্রাথমিক অভিমুখটি লিখে রাখুন, কম্পাস খুলুন এবং আপনার দিকটি সেই সংখ্যার সঙ্গে মিলে যাওয়া পর্যন্ত ঘুরুন। চৌম্বক কম্পাস ব্যবহার করলে আগে স্থানীয় চৌম্বক বিচ্যুতি প্রয়োগ করুন।',
				},
				{
					q: 'আমার স্থানাঙ্ক কি সার্ভারে পাঠানো হয়?',
					a: 'না। সব রূপান্তর ও অভিমুখের হিসাব আপনার ব্রাউজারে স্থানীয়ভাবে চলে, তাই স্থানাঙ্ক কখনো ডিভাইসের বাইরে যায় না।',
				},
			],
		},
	},
};
