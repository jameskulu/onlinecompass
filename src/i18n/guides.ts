import type { Lang } from './ui';

export interface SunTerm {
	title: string;
	body: string;
}

export interface GuideSet {
	qibla: {
		heading: string;
		intro: string;
		city: string;
		bearing: string;
		direction: string;
		km: string;
		mi: string;
	};
	cityNames: string[];
	compass16: string[];
	sun: {
		heading: string;
		intro: string;
		items: SunTerm[];
	};
	elevation: {
		heading: string;
		body: string[];
	};
}

export const guides: Record<Lang, GuideSet> = {
	en: {
		qibla: {
			heading: 'Qibla direction compass degrees & distance for major cities',
			intro:
				'Below is a reference guide showing the great-circle Qibla bearing in compass degrees, cardinal direction, and approximate distance to the Holy Kaaba in Mecca (21.4225° N, 39.8262° E) from key cities worldwide:',
			city: 'City',
			bearing: 'Qibla bearing',
			direction: 'Direction',
			km: 'Distance (km)',
			mi: 'Distance (mi)',
		},
		cityNames: [
			'London, UK',
			'Paris, France',
			'Berlin, Germany',
			'Istanbul, Turkey',
			'Cairo, Egypt',
			'Dubai, UAE',
			'Karachi, Pakistan',
			'Jakarta, Indonesia',
			'Singapore',
			'New York, USA',
			'Toronto, Canada',
			'Los Angeles, USA',
			'Sydney, Australia',
			'Tokyo, Japan',
		],
		compass16: ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'],
		sun: {
			heading: 'Solar altitude, elevation & zenith angle explained',
			intro:
				"When designing solar arrays, surveying architecture, or setting up daylight photography, two angles determine how direct the sun's rays are:",
			items: [
				{
					title: 'Solar altitude (elevation angle)',
					body: 'The angular height of the sun above the horizon, ranging from 0° at the horizon to 90° if the sun is directly overhead. Higher solar altitude delivers stronger solar irradiance per square metre.',
				},
				{
					title: 'Solar zenith angle',
					body: 'The angle between the sun and the vertical zenith (straight up). The zenith angle is simply 90° − solar altitude. At solar noon, when the sun reaches its peak altitude of 65°, the zenith angle is 25°.',
				},
				{
					title: 'Solar noon',
					body: 'The exact moment when the sun crosses the celestial meridian and reaches its highest elevation of the day. This is when shadows are shortest and point true north (in the Northern Hemisphere) or true south (in the Southern Hemisphere).',
				},
			],
		},
		elevation: {
			heading: 'Your elevation above sea level',
			body: [
				'Alongside your coordinates the tool shows your elevation — your height above sea level, in both metres and feet. On many phones the GPS chip reports it directly, so you can watch your altitude change as you climb a hill or descend into a valley. If the reading shows “not reported”, the device simply has no barometer or altitude fix available; the rest of the coordinates still work, and a phone held still outdoors with a clear sky often starts reporting it within a few seconds.',
				'Elevation is handy for hiking and trail planning, for checking the height of a viewpoint, and for field work where “how high am I?” matters as much as “where am I?”. Tap Copy coords or Share and the elevation is included automatically whenever your device provides it.',
			],
		},
	},
	es: {
		qibla: {
			heading: 'Grados y distancia de la Qibla en las principales ciudades',
			intro:
				'A continuación tienes una guía de referencia con el rumbo de la Qibla en grados, la dirección cardinal y la distancia aproximada a la Kaaba de La Meca (21,4225° N, 39,8262° E) desde ciudades clave de todo el mundo:',
			city: 'Ciudad',
			bearing: 'Rumbo de la Qibla',
			direction: 'Dirección',
			km: 'Distancia (km)',
			mi: 'Distancia (mi)',
		},
		cityNames: [
			'Londres, Reino Unido',
			'París, Francia',
			'Berlín, Alemania',
			'Estambul, Turquía',
			'El Cairo, Egipto',
			'Dubái, Emiratos Árabes Unidos',
			'Karachi, Pakistán',
			'Yakarta, Indonesia',
			'Singapur',
			'Nueva York, EE. UU.',
			'Toronto, Canadá',
			'Los Ángeles, EE. UU.',
			'Sídney, Australia',
			'Tokio, Japón',
		],
		compass16: ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSO', 'SO', 'OSO', 'O', 'ONO', 'NO', 'NNO'],
		sun: {
			heading: 'Altitud solar, elevación y ángulo cenital explicados',
			intro:
				'Al diseñar paneles solares, realizar estudios de arquitectura o planificar fotografía con luz natural, dos ángulos determinan cuán directos son los rayos del sol:',
			items: [
				{
					title: 'Altitud solar (ángulo de elevación)',
					body: 'La altura angular del sol sobre el horizonte, desde 0° en el horizonte hasta 90° si el sol está justo encima. Una mayor altitud solar entrega una irradiancia más intensa por metro cuadrado.',
				},
				{
					title: 'Ángulo cenital solar',
					body: 'El ángulo entre el sol y el cenit vertical (justo encima). El ángulo cenital es simplemente 90° − altitud solar. En el mediodía solar, cuando el sol alcanza su altitud máxima de 65°, el ángulo cenital es 25°.',
				},
				{
					title: 'Mediodía solar',
					body: 'El momento exacto en que el sol cruza el meridiano celeste y alcanza su mayor elevación del día. Es cuando las sombras son más cortas y apuntan al norte verdadero (hemisferio norte) o al sur verdadero (hemisferio sur).',
				},
			],
		},
		elevation: {
			heading: 'Tu altitud sobre el nivel del mar',
			body: [
				'Junto a las coordenadas, la herramienta muestra tu altitud: tu altura sobre el nivel del mar, en metros y pies. En muchos teléfonos el chip GPS la informa directamente, así que puedes ver cómo cambia al subir una colina o bajar a un valle. Si aparece «no disponible», el dispositivo simplemente no tiene barómetro ni una lectura de altitud; el resto de las coordenadas sigue funcionando, y un teléfono quieto al aire libre con cielo despejado suele empezar a mostrarla en unos segundos.',
				'La altitud resulta útil para senderismo y planificación de rutas, para comprobar la altura de un mirador y para trabajo de campo donde «¿a qué altura estoy?» importa tanto como «¿dónde estoy?». Pulsa Copiar coordenadas o Compartir y la altitud se incluye automáticamente siempre que tu dispositivo la proporcione.',
			],
		},
	},
	fr: {
		qibla: {
			heading: 'Degrés et distance de la Qibla pour les grandes villes',
			intro:
				'Voici un guide de référence indiquant l’azimut de la Qibla en degrés, la direction cardinale et la distance approximative à la Kaaba de La Mecque (21,4225° N, 39,8262° E) depuis les principales villes du monde :',
			city: 'Ville',
			bearing: 'Azimut de la Qibla',
			direction: 'Direction',
			km: 'Distance (km)',
			mi: 'Distance (mi)',
		},
		cityNames: [
			'Londres, Royaume-Uni',
			'Paris, France',
			'Berlin, Allemagne',
			'Istanbul, Turquie',
			'Le Caire, Égypte',
			'Dubaï, Émirats arabes unis',
			'Karachi, Pakistan',
			'Jakarta, Indonésie',
			'Singapour',
			'New York, États-Unis',
			'Toronto, Canada',
			'Los Angeles, États-Unis',
			'Sydney, Australie',
			'Tokyo, Japon',
		],
		compass16: ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSO', 'SO', 'OSO', 'O', 'ONO', 'NO', 'NNO'],
		sun: {
			heading: 'Altitude solaire, élévation et angle zénithal expliqués',
			intro:
				'Lors de la conception de panneaux solaires, d’études d’architecture ou de la préparation de photos en lumière naturelle, deux angles déterminent la direction des rayons du soleil :',
			items: [
				{
					title: 'Altitude solaire (angle d’élévation)',
					body: 'La hauteur angulaire du soleil au-dessus de l’horizon, de 0° à l’horizon à 90° lorsque le soleil est exactement au zénith. Plus l’altitude solaire est élevée, plus l’irradiance reçue par mètre carré est forte.',
				},
				{
					title: 'Angle zénithal solaire',
					body: 'L’angle entre le soleil et le zénith vertical (directement au-dessus). L’angle zénithal vaut simplement 90° − altitude solaire. Au midi solaire, lorsque le soleil atteint son altitude maximale de 65°, l’angle zénithal est de 25°.',
				},
				{
					title: 'Midi solaire',
					body: 'L’instant exact où le soleil passe le méridien céleste et atteint sa plus haute élévation de la journée. C’est le moment où les ombres sont les plus courtes et pointent vers le nord vrai (hémisphère nord) ou le sud vrai (hémisphère sud).',
				},
			],
		},
		elevation: {
			heading: 'Votre altitude au-dessus du niveau de la mer',
			body: [
				'Avec vos coordonnées, l’outil affiche votre altitude : votre hauteur au-dessus du niveau de la mer, en mètres et en pieds. Sur de nombreux téléphones, la puce GPS la fournit directement ; vous pouvez donc voir l’altitude changer en montant une colline ou en descendant dans une vallée. Si la mention « non disponible » apparaît, l’appareil n’a simplement pas de baromètre ni de mesure d’altitude ; le reste des coordonnées fonctionne toujours, et un téléphone immobile en extérieur sous un ciel dégagé commence souvent à l’afficher en quelques secondes.',
				'L’altitude est utile pour la randonnée et la préparation d’itinéraires, pour vérifier la hauteur d’un point de vue et pour le travail de terrain, où « à quelle hauteur suis-je ? » compte autant que « où suis-je ? ». Touchez Copier les coordonnées ou Partager : l’altitude est incluse automatiquement dès que votre appareil la fournit.',
			],
		},
	},
	de: {
		qibla: {
			heading: 'Qibla-Kurs in Grad und Entfernung für große Städte',
			intro:
				'Hier findest du eine Referenztabelle mit dem Qibla-Kurs in Grad, der Himmelsrichtung und der ungefähren Entfernung zur Kaaba in Mekka (21,4225° N, 39,8262° E) von wichtigen Städten weltweit:',
			city: 'Stadt',
			bearing: 'Qibla-Kurs',
			direction: 'Richtung',
			km: 'Entfernung (km)',
			mi: 'Entfernung (mi)',
		},
		cityNames: [
			'London, Vereinigtes Königreich',
			'Paris, Frankreich',
			'Berlin, Deutschland',
			'Istanbul, Türkei',
			'Kairo, Ägypten',
			'Dubai, VAE',
			'Karatschi, Pakistan',
			'Jakarta, Indonesien',
			'Singapur',
			'New York, USA',
			'Toronto, Kanada',
			'Los Angeles, USA',
			'Sydney, Australien',
			'Tokio, Japan',
		],
		compass16: ['N', 'NNO', 'NO', 'ONO', 'O', 'OSO', 'SO', 'SSO', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'],
		sun: {
			heading: 'Sonnenhöhe, Elevationswinkel und Zenitwinkel erklärt',
			intro:
				'Bei der Planung von Solarmodulen, bei architektonischen Vermessungen oder bei der Vorbereitung von Tageslichtfotos bestimmen zwei Winkel, wie direkt die Sonnenstrahlen einfallen:',
			items: [
				{
					title: 'Sonnenhöhe (Elevationswinkel)',
					body: 'Die Winkelhöhe der Sonne über dem Horizont: 0° am Horizont bis 90°, wenn die Sonne senkrecht steht. Eine höhere Sonnenhöhe liefert eine stärkere Bestrahlungsstärke pro Quadratmeter.',
				},
				{
					title: 'Zenitwinkel der Sonne',
					body: 'Der Winkel zwischen der Sonne und dem senkrechten Zenit (direkt nach oben). Der Zenitwinkel ist einfach 90° − Sonnenhöhe. Am wahren Mittag, wenn die Sonne ihre höchste Höhe von 65° erreicht, beträgt der Zenitwinkel 25°.',
				},
				{
					title: 'Sonnenmittag',
					body: 'Der genaue Moment, in dem die Sonne den Himmelsmeridian überquert und ihre höchste Höhe des Tages erreicht. Dann sind die Schatten am kürzesten und zeigen nach wahrem Norden (Nordhalbkugel) bzw. wahrem Süden (Südhalbkugel).',
				},
			],
		},
		elevation: {
			heading: 'Deine Höhe über dem Meeresspiegel',
			body: [
				'Neben den Koordinaten zeigt das Tool deine Höhe über dem Meeresspiegel – in Metern und Fuß. Bei vielen Smartphones liefert der GPS-Chip diesen Wert direkt, sodass du beobachten kannst, wie sich die Höhe beim Aufstieg auf einen Hügel oder beim Abstieg in ein Tal ändert. Steht dort „nicht verfügbar“, hat das Gerät schlicht keinen Barometer oder keine Höhenmessung; die übrigen Koordinaten funktionieren weiterhin, und ein ruhig im Freien gehaltenes Telefon unter klarem Himmel beginnt oft nach wenigen Sekunden mit der Anzeige.',
				'Die Höhenangabe ist praktisch für Wandern und Routenplanung, um die Höhe eines Aussichtspunkts zu prüfen, und für Feldarbeit, bei der „wie hoch bin ich?“ genauso zählt wie „wo bin ich?“. Tippe auf Koordinaten kopieren oder Teilen – die Höhe wird automatisch übernommen, sobald dein Gerät sie bereitstellt.',
			],
		},
	},
	pt: {
		qibla: {
			heading: 'Graus e distância da Qibla nas principais cidades',
			intro:
				'A seguir está um guia de referência com o rumo da Qibla em graus, a direção cardinal e a distância aproximada até a Caaba em Meca (21,4225° N, 39,8262° E) a partir de cidades importantes ao redor do mundo:',
			city: 'Cidade',
			bearing: 'Rumo da Qibla',
			direction: 'Direção',
			km: 'Distância (km)',
			mi: 'Distância (mi)',
		},
		cityNames: [
			'Londres, Reino Unido',
			'Paris, França',
			'Berlim, Alemanha',
			'Istambul, Turquia',
			'Cairo, Egito',
			'Dubai, Emirados Árabes Unidos',
			'Karachi, Paquistão',
			'Jacarta, Indonésia',
			'Singapura',
			'Nova York, EUA',
			'Toronto, Canadá',
			'Los Angeles, EUA',
			'Sydney, Austrália',
			'Tóquio, Japão',
		],
		compass16: ['N', 'NNE', 'NE', 'ENE', 'L', 'LSE', 'SE', 'SSE', 'S', 'SSO', 'SO', 'OSO', 'O', 'ONO', 'NO', 'NNO'],
		sun: {
			heading: 'Altitude solar, elevação e ângulo zenital explicados',
			intro:
				'Ao projetar painéis solares, fazer levantamentos arquitetônicos ou planejar fotografia com luz natural, dois ângulos determinam quão diretos são os raios do sol:',
			items: [
				{
					title: 'Altitude solar (ângulo de elevação)',
					body: 'A altura angular do sol acima do horizonte, de 0° no horizonte a 90° se o sol estiver exatamente a pino. Uma altitude solar maior entrega irradiância mais intensa por metro quadrado.',
				},
				{
					title: 'Ângulo zenital solar',
					body: 'O ângulo entre o sol e o zênite vertical (diretamente acima). O ângulo zenital é simplesmente 90° − altitude solar. No meio-dia solar, quando o sol atinge sua altitude máxima de 65°, o ângulo zenital é 25°.',
				},
				{
					title: 'Meio-dia solar',
					body: 'O momento exato em que o sol cruza o meridiano celeste e atinge sua maior elevação do dia. É quando as sombras ficam mais curtas e apontam para o norte verdadeiro (hemisfério norte) ou para o sul verdadeiro (hemisfério sul).',
				},
			],
		},
		elevation: {
			heading: 'Sua altitude acima do nível do mar',
			body: [
				'Junto com as coordenadas, a ferramenta mostra sua altitude: sua altura acima do nível do mar, em metros e pés. Em muitos celulares o chip GPS informa isso diretamente, então você pode ver a altitude mudar ao subir uma colina ou descer para um vale. Se aparecer “não informada”, o aparelho simplesmente não tem barômetro nem leitura de altitude; o restante das coordenadas continua funcionando, e um celular parado ao ar livre com céu limpo costuma começar a informá-la em poucos segundos.',
				'A altitude é útil para trilhas e planejamento de rotas, para conferir a altura de um mirante e para trabalho de campo em que “a que altura estou?” importa tanto quanto “onde estou?”. Toque em Copiar coordenadas ou Compartilhar e a altitude é incluída automaticamente sempre que o aparelho a fornecer.',
			],
		},
	},
	it: {
		qibla: {
			heading: 'Gradi e distanza della Qibla nelle principali città',
			intro:
				'Di seguito trovi una guida di riferimento con l’azimut della Qibla in gradi, il punto cardinale e la distanza approssimativa dalla Kaaba alla Mecca (21,4225° N, 39,8262° E) da alcune città importanti del mondo:',
			city: 'Città',
			bearing: 'Azimut della Qibla',
			direction: 'Direzione',
			km: 'Distanza (km)',
			mi: 'Distanza (mi)',
		},
		cityNames: [
			'Londra, Regno Unito',
			'Parigi, Francia',
			'Berlino, Germania',
			'Istanbul, Turchia',
			'Il Cairo, Egitto',
			'Dubai, Emirati Arabi Uniti',
			'Karachi, Pakistan',
			'Giacarta, Indonesia',
			'Singapore',
			'New York, USA',
			'Toronto, Canada',
			'Los Angeles, USA',
			'Sydney, Australia',
			'Tokyo, Giappone',
		],
		compass16: ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSO', 'SO', 'OSO', 'O', 'ONO', 'NO', 'NNO'],
		sun: {
			heading: 'Altitudine solare, elevazione e angolo zenitale spiegati',
			intro:
				'Quando si progettano pannelli solari, si eseguono rilievi architettonici o si pianifica la fotografia in luce naturale, due angoli determinano quanto diretti sono i raggi del sole:',
			items: [
				{
					title: 'Altitudine solare (angolo di elevazione)',
					body: 'L’altezza angolare del sole sopra l’orizzonte, da 0° all’orizzonte a 90° se il sole è esattamente sopra la testa. Un’altitudine solare maggiore offre un’irradianza più intensa per metro quadrato.',
				},
				{
					title: 'Angolo zenitale solare',
					body: 'L’angolo tra il sole e lo zenit verticale (direttamente sopra). L’angolo zenitale è semplicemente 90° − altitudine solare. Al mezzogiorno solare, quando il sole raggiunge la sua altitudine massima di 65°, l’angolo zenitale è 25°.',
				},
				{
					title: 'Mezzogiorno solare',
					body: 'Il momento esatto in cui il sole attraversa il meridiano celeste e raggiunge la massima elevazione della giornata. È quando le ombre sono più corte e puntano verso il nord vero (emisfero nord) o il sud vero (emisfero sud).',
				},
			],
		},
		elevation: {
			heading: 'La tua altitudine sul livello del mare',
			body: [
				'Accanto alle coordinate, lo strumento mostra la tua altitudine: la tua altezza sul livello del mare, in metri e piedi. Su molti telefoni il chip GPS la riporta direttamente, così puoi vedere l’altitudine cambiare mentre sali su una collina o scendi in una valle. Se compare “non disponibile”, il dispositivo semplicemente non ha un barometro o una lettura altimetrica; il resto delle coordinate funziona comunque, e un telefono tenuto fermo all’aperto con cielo sereno spesso inizia a mostrarla entro pochi secondi.',
				'L’altitudine è utile per escursioni e pianificazione di itinerari, per controllare l’altezza di un punto panoramico e per il lavoro sul campo, dove “a che altezza sono?” conta quanto “dove sono?”. Tocca Copia coordinate o Condividi: l’altitudine viene inclusa automaticamente ogni volta che il dispositivo la fornisce.',
			],
		},
	},
	id: {
		qibla: {
			heading: 'Derajat dan jarak kiblat di kota-kota besar',
			intro:
				'Berikut panduan referensi yang menunjukkan arah kiblat dalam derajat, arah mata angin, dan perkiraan jarak ke Ka’bah di Mekah (21,4225° LU, 39,8262° BT) dari sejumlah kota utama dunia:',
			city: 'Kota',
			bearing: 'Arah kiblat',
			direction: 'Arah',
			km: 'Jarak (km)',
			mi: 'Jarak (mi)',
		},
		cityNames: [
			'London, Inggris',
			'Paris, Prancis',
			'Berlin, Jerman',
			'Istanbul, Turki',
			'Kairo, Mesir',
			'Dubai, UEA',
			'Karachi, Pakistan',
			'Jakarta, Indonesia',
			'Singapura',
			'New York, AS',
			'Toronto, Kanada',
			'Los Angeles, AS',
			'Sydney, Australia',
			'Tokyo, Jepang',
		],
		compass16: ['U', 'UTL', 'TL', 'TTL', 'T', 'TTG', 'TG', 'STG', 'S', 'SBD', 'BD', 'BBD', 'B', 'BBL', 'BL', 'UBL'],
		sun: {
			heading: 'Altitudo matahari, elevasi, dan sudut zenith dijelaskan',
			intro:
				'Saat merancang panel surya, melakukan survei arsitektur, atau merencanakan fotografi cahaya alami, dua sudut menentukan seberapa langsung sinar matahari:',
			items: [
				{
					title: 'Altitudo matahari (sudut elevasi)',
					body: 'Ketinggian sudut matahari di atas horizon, dari 0° di horizon hingga 90° jika matahari tepat di atas kepala. Altitudo matahari yang lebih tinggi menghasilkan iradiansi yang lebih kuat per meter persegi.',
				},
				{
					title: 'Sudut zenith matahari',
					body: 'Sudut antara matahari dan zenith vertikal (tepat di atas). Sudut zenith adalah 90° − altitudo matahari. Pada tengah hari matahari, saat matahari mencapai ketinggian puncaknya 65°, sudut zenith adalah 25°.',
				},
				{
					title: 'Tengah hari matahari',
					body: 'Momen tepat ketika matahari melintasi meridian langit dan mencapai elevasi tertinggi hari itu. Saat itulah bayangan paling pendek dan mengarah ke utara sebenarnya (belahan bumi utara) atau selatan sebenarnya (belahan bumi selatan).',
				},
			],
		},
		elevation: {
			heading: 'Ketinggian Anda di atas permukaan laut',
			body: [
				'Selain koordinat, alat ini menampilkan ketinggian Anda di atas permukaan laut dalam meter dan kaki. Pada banyak ponsel, chip GPS melaporkannya langsung, sehingga Anda bisa melihat ketinggian berubah saat mendaki bukit atau turun ke lembah. Jika tertulis “tidak dilaporkan”, perangkat memang tidak memiliki barometer atau pembacaan ketinggian; koordinat lainnya tetap berfungsi, dan ponsel yang diam di luar ruangan dengan langit cerah biasanya mulai melaporkannya dalam beberapa detik.',
				'Ketinggian berguna untuk mendaki dan merencanakan jalur, memeriksa ketinggian titik pandang, dan kerja lapangan saat “seberapa tinggi saya?” sama pentingnya dengan “di mana saya?”. Ketuk Salin koordinat atau Bagikan dan ketinggian akan disertakan otomatis setiap kali perangkat Anda menyediakannya.',
			],
		},
	},
	ja: {
		qibla: {
			heading: '主要都市のキブラ方位と距離',
			intro:
				'以下は、世界の主要都市からメッカのカアバ（北緯21.4225°、東経39.8262°）までのキブラ方位を、コンパス度数・方角・おおよその距離で示した参考表です。',
			city: '都市',
			bearing: 'キブラ方位',
			direction: '方角',
			km: '距離 (km)',
			mi: '距離 (mi)',
		},
		cityNames: [
			'ロンドン（イギリス）',
			'パリ（フランス）',
			'ベルリン（ドイツ）',
			'イスタンブール（トルコ）',
			'カイロ（エジプト）',
			'ドバイ（アラブ首長国連邦）',
			'カラチ（パキスタン）',
			'ジャカルタ（インドネシア）',
			'シンガポール',
			'ニューヨーク（アメリカ）',
			'トロント（カナダ）',
			'ロサンゼルス（アメリカ）',
			'シドニー（オーストラリア）',
			'東京（日本）',
		],
		compass16: ['北', '北北東', '北東', '東北東', '東', '東南東', '南東', '南南東', '南', '南南西', '南西', '西南西', '西', '西北西', '北西', '北北西'],
		sun: {
			heading: '太陽高度・仰角・天頂角の解説',
			intro:
				'太陽光パネルの設計、建築の測量、自然光撮影の計画では、太陽光線の入射の直接性を決める2つの角度が重要になります。',
			items: [
				{
					title: '太陽高度（仰角）',
					body: '地平線から太陽までの角度で、地平線で0°、太陽が真上にあるとき90°です。太陽高度が高いほど、1平方メートルあたりの日射強度が大きくなります。',
				},
				{
					title: '太陽天頂角',
					body: '太陽と真上の天頂との間の角度です。天頂角は「90° − 太陽高度」で求められます。太陽がその日の最高高度65°に達する南中時には、天頂角は25°になります。',
				},
				{
					title: '南中（太陽正午）',
					body: '太陽が天の子午線を通過し、その日の最高高度に達する正確な瞬間です。このとき影が最も短くなり、北半球では真北を、南半球では真南を指します。',
				},
			],
		},
		elevation: {
			heading: '海抜高度（標高）',
			body: [
				'座標とあわせて、このツールは海抜高度（標高）をメートルとフィートの両方で表示します。多くのスマートフォンではGPSチップがこの値を直接報告するため、丘を登ったり谷へ下りたりするときの高度の変化を確認できます。「報告なし」と表示される場合、その端末に気圧計や高度の取得機能がないだけです。ほかの座標は引き続き機能し、晴天の屋外で端末を静止させておくと、数秒で表示が始まることがよくあります。',
				'標高は、ハイキングや登山ルートの計画、展望台の高さの確認、「今どこにいるか」と同じくらい「今どのくらいの高さにいるか」が重要なフィールドワークに役立ちます。「座標をコピー」または「共有」をタップすると、端末が高度を提供している場合は自動的に含まれます。',
			],
		},
	},
	ko: {
		qibla: {
			heading: '주요 도시별 키블라 방위와 거리',
			intro:
				'아래는 전 세계 주요 도시에서 메카의 카바(북위 21.4225°, 동경 39.8262°)까지의 키블라 방위를 나침반 각도, 방향, 대략적인 거리로 정리한 참고표입니다.',
			city: '도시',
			bearing: '키블라 방위',
			direction: '방향',
			km: '거리 (km)',
			mi: '거리 (mi)',
		},
		cityNames: [
			'런던(영국)',
			'파리(프랑스)',
			'베를린(독일)',
			'이스탄불(튀르키예)',
			'카이로(이집트)',
			'두바이(아랍에미리트)',
			'카라치(파키스탄)',
			'자카르타(인도네시아)',
			'싱가포르',
			'뉴욕(미국)',
			'토론토(캐나다)',
			'로스앤젤레스(미국)',
			'시드니(호주)',
			'도쿄(일본)',
		],
		compass16: ['북', '북북동', '북동', '동북동', '동', '동남동', '남동', '남남동', '남', '남남서', '남서', '서남서', '서', '서북서', '북서', '북북서'],
		sun: {
			heading: '태양 고도, 앙각, 천정각 설명',
			intro:
				'태양광 패널을 설계하거나 건축 측량을 하거나 자연광 사진을 계획할 때, 햇빛이 얼마나 직접적으로 들어오는지를 결정하는 두 가지 각도가 있습니다.',
			items: [
				{
					title: '태양 고도(앙각)',
					body: '지평선 위로 태양이 떠 있는 각도 높이로, 지평선에서 0°, 태양이 바로 머리 위에 있을 때 90°입니다. 태양 고도가 높을수록 제곱미터당 일사 강도가 더 강해집니다.',
				},
				{
					title: '태양 천정각',
					body: '태양과 수직 천정(바로 위) 사이의 각도입니다. 천정각은 간단히 90° − 태양 고도입니다. 태양이 그날 최고 고도인 65°에 도달하는 태양 정오에는 천정각이 25°가 됩니다.',
				},
				{
					title: '태양 정오',
					body: '태양이 천구 자오선을 지나 그날 가장 높은 고도에 도달하는 정확한 순간입니다. 이때 그림자가 가장 짧아지며, 북반구에서는 진북을, 남반구에서는 진남을 가리킵니다.',
				},
			],
		},
		elevation: {
			heading: '해발 고도',
			body: [
				'좌표와 함께 이 도구는 해발 고도를 미터와 피트로 모두 표시합니다. 많은 스마트폰에서 GPS 칩이 이 값을 직접 보고하므로, 언덕을 오르거나 계곡으로 내려갈 때 고도가 어떻게 변하는지 확인할 수 있습니다. “보고되지 않음”으로 표시되면 기기에 기압계나 고도 측정 기능이 없을 뿐입니다. 나머지 좌표는 계속 작동하며, 맑은 날 야외에서 휴대폰을 가만히 들고 있으면 몇 초 안에 표시되기 시작하는 경우가 많습니다.',
				'고도는 하이킹과 등산로 계획, 전망대의 높이 확인, 그리고 “지금 어디에 있는가”만큼 “지금 얼마나 높이 있는가”가 중요한 현장 작업에 유용합니다. “좌표 복사” 또는 “공유”를 누르면 기기가 고도를 제공할 때마다 자동으로 포함됩니다.',
			],
		},
	},
	tr: {
		qibla: {
			heading: 'Büyük şehirler için kıble yönü dereceleri ve mesafesi',
			intro:
				'Aşağıda, dünya genelindeki önemli şehirlerden Mekke’deki Kâbe’ye (21,4225° K, 39,8262° D) kıble yönünü derece, pusula yönü ve yaklaşık mesafe olarak gösteren bir başvuru tablosu yer alıyor:',
			city: 'Şehir',
			bearing: 'Kıble yönü',
			direction: 'Yön',
			km: 'Mesafe (km)',
			mi: 'Mesafe (mi)',
		},
		cityNames: [
			'Londra, Birleşik Krallık',
			'Paris, Fransa',
			'Berlin, Almanya',
			'İstanbul, Türkiye',
			'Kahire, Mısır',
			'Dubai, BAE',
			'Karaçi, Pakistan',
			'Cakarta, Endonezya',
			'Singapur',
			'New York, ABD',
			'Toronto, Kanada',
			'Los Angeles, ABD',
			'Sidney, Avustralya',
			'Tokyo, Japonya',
		],
		compass16: ['K', 'KKD', 'KD', 'DKD', 'D', 'DGD', 'GD', 'GGD', 'G', 'GGB', 'GB', 'BGB', 'B', 'BKB', 'KB', 'KKB'],
		sun: {
			heading: 'Güneş yüksekliği, yükselim açısı ve zenit açısı açıklandı',
			intro:
				'Güneş panelleri tasarlarken, mimari ölçüm yaparken veya gün ışığında fotoğraf çekmeyi planlarken, güneş ışınlarının ne kadar dik geldiğini iki açı belirler:',
			items: [
				{
					title: 'Güneş yüksekliği (yükselim açısı)',
					body: 'Güneşin ufuk üzerindeki açısal yüksekliği; ufukta 0°, güneş tam tepedeyken 90°. Daha yüksek güneş yüksekliği, metrekare başına daha güçlü ışınım sağlar.',
				},
				{
					title: 'Güneş zenit açısı',
					body: 'Güneş ile dikey zenit (tam tepesi) arasındaki açıdır. Zenit açısı basitçe 90° − güneş yüksekliğidir. Güneşin günün en yüksek 65° değerine ulaştığı güneş öğlesinde zenit açısı 25° olur.',
				},
				{
					title: 'Güneş öğlesi',
					body: 'Güneşin gökyüzü meridyenini geçtiği ve günün en yüksek yüksekliğine ulaştığı tam andır. Gölgelerin en kısa olduğu ve kuzey yarım kürede gerçek kuzeyi, güney yarım kürede gerçek güneyi gösterdiği zamandır.',
				},
			],
		},
		elevation: {
			heading: 'Deniz seviyesinden yüksekliğiniz',
			body: [
				'Koordinatlarınızın yanı sıra araç, deniz seviyesinden yüksekliğinizi hem metre hem de fit olarak gösterir. Birçok telefonda GPS çipi bunu doğrudan bildirir; böylece bir tepeye tırmanırken veya bir vadiye inerken yüksekliğin nasıl değiştiğini izleyebilirsiniz. “Bildirilmiyor” yazıyorsa, cihazda barometre veya yükseklik ölçümü yok demektir; koordinatların geri kalanı çalışmaya devam eder ve açık havada sabit tutulan bir telefon genellikle birkaç saniye içinde değeri göstermeye başlar.',
				'Yükseklik, yürüyüş ve rota planlaması, bir manzara noktasının yüksekliğini kontrol etme ve “ne kadar yüksekteyim?” sorusunun “neredeyim?” kadar önemli olduğu saha çalışmaları için kullanışlıdır. “Koordinatları kopyala” veya “Paylaş”a dokunun; cihazınız sağladığında yükseklik otomatik olarak eklenir.',
			],
		},
	},
	ar: {
		qibla: {
			heading: 'درجات اتجاه القبلة والمسافة إلى المدن الكبرى',
			intro:
				'فيما يلي دليل مرجعي يوضح اتجاه القبلة بالدرجات، والجهة الأصلية، والمسافة التقريبية إلى الكعبة المشرفة في مكة (21.4225° شمالًا، 39.8262° شرقًا) من مدن رئيسية حول العالم:',
			city: 'المدينة',
			bearing: 'اتجاه القبلة',
			direction: 'الجهة',
			km: 'المسافة (كم)',
			mi: 'المسافة (ميل)',
		},
		cityNames: [
			'لندن، المملكة المتحدة',
			'باريس، فرنسا',
			'برلين، ألمانيا',
			'إسطنبول، تركيا',
			'القاهرة، مصر',
			'دبي، الإمارات العربية المتحدة',
			'كراتشي، باكستان',
			'جاكرتا، إندونيسيا',
			'سنغافورة',
			'نيويورك، الولايات المتحدة',
			'تورونتو، كندا',
			'لوس أنجلوس، الولايات المتحدة',
			'سيدني، أستراليا',
			'طوكيو، اليابان',
		],
		compass16: [
			'شمال',
			'شمال شمال شرق',
			'شمال شرق',
			'شرق شمال شرق',
			'شرق',
			'شرق جنوب شرق',
			'جنوب شرق',
			'جنوب جنوب شرق',
			'جنوب',
			'جنوب جنوب غرب',
			'جنوب غرب',
			'غرب جنوب غرب',
			'غرب',
			'غرب شمال غرب',
			'شمال غرب',
			'شمال شمال غرب',
		],
		sun: {
			heading: 'شرح الارتفاع الشمسي وزاوية الارتفاع وزاوية السمت',
			intro:
				'عند تصميم الألواح الشمسية أو إجراء مسح معماري أو التخطيط لتصوير ضوء النهار، تحدد زاويتان مدى مباشرة أشعة الشمس:',
			items: [
				{
					title: 'الارتفاع الشمسي (زاوية الارتفاع)',
					body: 'الارتفاع الزاوي للشمس فوق الأفق، من 0° عند الأفق إلى 90° عندما تكون الشمس فوق الرأس مباشرة. كلما زاد الارتفاع الشمسي، زادت شدة الإشعاع الشمسي لكل متر مربع.',
				},
				{
					title: 'زاوية السمت الشمسية',
					body: 'الزاوية بين الشمس والسمت الرأسي (إلى الأعلى مباشرة). زاوية السمت هي ببساطة 90° − الارتفاع الشمسي. عند الظهيرة الشمسية، حين تبلغ الشمس أقصى ارتفاع لها وهو 65°، تكون زاوية السمت 25°.',
				},
				{
					title: 'الظهيرة الشمسية',
					body: 'اللحظة الدقيقة التي تعبر فيها الشمس خط الزوال السماوي وتبلغ أعلى ارتفاع لها في اليوم. عندها تكون الظلال في أقصر طول لها وتشير إلى الشمال الحقيقي (في نصف الكرة الشمالي) أو الجنوب الحقيقي (في نصف الكرة الجنوبي).',
				},
			],
		},
		elevation: {
			heading: 'ارتفاعك عن سطح البحر',
			body: [
				'إلى جانب الإحداثيات، تعرض الأداة ارتفاعك عن سطح البحر بالمتر والقدم. في كثير من الهواتف يبلغ شريحة GPS عن ذلك مباشرة، لذا يمكنك مراقبة تغيّر الارتفاع عند صعود تل أو النزول إلى وادٍ. إذا ظهرت عبارة «غير مُبلَّغ عنه»، فالجهاز ببساطة لا يملك بارومترًا أو قراءة ارتفاع؛ وتظل بقية الإحداثيات تعمل، وغالبًا ما يبدأ الهاتف الثابت في الخارج تحت سماء صافية في عرضه خلال ثوانٍ.',
				'الارتفاع مفيد للمشي لمسافات طويلة وتخطيط المسارات، وللتحقق من ارتفاع نقطة مشاهدة، وللعمل الميداني حيث يكون سؤال «كم ارتفاعي؟» مهمًا بقدر «أين أنا؟». اضغط على «نسخ الإحداثيات» أو «مشاركة» ليُضاف الارتفاع تلقائيًا كلما وفّره جهازك.',
			],
		},
	},
	ur: {
		qibla: {
			heading: 'بڑے شہروں کے لیے قبلہ کی سمت کے درجات اور فاصلہ',
			intro:
				'ذیل میں دنیا بھر کے اہم شہروں سے مکہ مکرمہ میں کعبہ مشرفہ (21.4225° شمال، 39.8262° مشرق) تک قبلہ کی سمت کو درجات، سمت اور تخمینی فاصلے کے ساتھ دکھانے والی حوالہ جدول ہے:',
			city: 'شہر',
			bearing: 'قبلہ کی سمت',
			direction: 'سمت',
			km: 'فاصلہ (کلومیٹر)',
			mi: 'فاصلہ (میل)',
		},
		cityNames: [
			'لندن، برطانیہ',
			'پیرس، فرانس',
			'برلن، جرمنی',
			'استنبول، ترکی',
			'قاہرہ، مصر',
			'دبئی، متحدہ عرب امارات',
			'کراچی، پاکستان',
			'جکارتہ، انڈونیشیا',
			'سنگاپور',
			'نیویارک، امریکہ',
			'ٹورنٹو، کینیڈا',
			'لاس اینجلس، امریکہ',
			'سڈنی، آسٹریلیا',
			'ٹوکیو، جاپان',
		],
		compass16: [
			'شمال',
			'شمال شمال مشرق',
			'شمال مشرق',
			'مشرق شمال مشرق',
			'مشرق',
			'مشرق جنوب مشرق',
			'جنوب مشرق',
			'جنوب جنوب مشرق',
			'جنوب',
			'جنوب جنوب مغرب',
			'جنوب مغرب',
			'مغرب جنوب مغرب',
			'مغرب',
			'مغرب شمال مغرب',
			'شمال مغرب',
			'شمال شمال مغرب',
		],
		sun: {
			heading: 'شمسی ارتفاع، بلندی کا زاویہ اور زینتھ زاویہ کی وضاحت',
			intro:
				'شمسی پینل ڈیزائن کرتے وقت، تعمیراتی سروے کرتے وقت یا دن کی روشنی میں فوٹوگرافی کی منصوبہ بندی کرتے وقت دو زاویے طے کرتے ہیں کہ سورج کی کرنیں کتنی سیدھی پڑتی ہیں:',
			items: [
				{
					title: 'شمسی ارتفاع (بلندی کا زاویہ)',
					body: 'افق کے اوپر سورج کی زاویائی بلندی، افق پر 0° سے لے کر 90° تک جب سورج بالکل سر پر ہو۔ زیادہ شمسی ارتفاع فی مربع میٹر زیادہ شدید شعاعی توانائی دیتا ہے۔',
				},
				{
					title: 'شمسی زینتھ زاویہ',
					body: 'سورج اور عمودی زینتھ (بالکل اوپر) کے درمیان زاویہ۔ زینتھ زاویہ سادہ طور پر 90° − شمسی ارتفاع ہے۔ شمسی دوپہر میں، جب سورج اپنی بلند ترین 65° اونچائی تک پہنچتا ہے، زینتھ زاویہ 25° ہوتا ہے۔',
				},
				{
					title: 'شمسی دوپہر',
					body: 'وہ درست لمحہ جب سورج آسمانی نصف النہار کو عبور کرتا ہے اور دن کی بلند ترین اونچائی تک پہنچتا ہے۔ اسی وقت سائے سب سے چھوٹے ہوتے ہیں اور شمالی نصف کرہ میں حقیقی شمال کی طرف، جبکہ جنوبی نصف کرہ میں حقیقی جنوب کی طرف اشارہ کرتے ہیں۔',
				},
			],
		},
		elevation: {
			heading: 'سطح سمندر سے آپ کی بلندی',
			body: [
				'کوآرڈینیٹس کے ساتھ ساتھ یہ ٹول سطح سمندر سے آپ کی بلندی میٹر اور فٹ دونوں میں دکھاتا ہے۔ بہت سے فونز میں GPS چپ یہ قدر براہِ راست بتاتی ہے، اس لیے آپ پہاڑی پر چڑھتے یا وادی میں اترتے وقت بلندی کی تبدیلی دیکھ سکتے ہیں۔ اگر ”رپورٹ نہیں ہوئی“ لکھا ہو تو اس کا مطلب ہے کہ ڈیوائس میں بیرومیٹر یا بلندی کی پیمائش موجود نہیں؛ باقی کوآرڈینیٹس پھر بھی کام کرتے ہیں، اور صاف آسمان کے نیچے باہر رکھا ہوا فون عموماً چند سیکنڈ میں یہ قدر دکھانے لگتا ہے۔',
				'بلندی ہائیکنگ اور راستوں کی منصوبہ بندی، کسی نظارے کی جگہ کی اونچائی جانچنے، اور فیلڈ ورک کے لیے مفید ہے جہاں ”میں کتنی اونچائی پر ہوں؟“ بھی اتنا ہی اہم ہے جتنا ”میں کہاں ہوں؟“۔ ”کوآرڈینیٹس کاپی کریں“ یا ”شیئر کریں“ پر ٹیپ کریں؛ جب بھی آپ کا ڈیوائس بلندی فراہم کرے گا، یہ خود بخود شامل ہو جائے گی۔',
			],
		},
	},
	bn: {
		qibla: {
			heading: 'প্রধান শহরগুলোর জন্য কিবলার দিকের ডিগ্রি ও দূরত্ব',
			intro:
				'নিচে বিশ্বের গুরুত্বপূর্ণ শহরগুলো থেকে মক্কার পবিত্র কাবা (২১.৪২২৫° উত্তর, ৩৯.৮২৬২° পূর্ব) পর্যন্ত কিবলার দিক ডিগ্রি, দিক এবং আনুমানিক দূরত্বের একটি রেফারেন্স তালিকা দেওয়া হলো:',
			city: 'শহর',
			bearing: 'কিবলার দিক',
			direction: 'দিক',
			km: 'দূরত্ব (কিমি)',
			mi: 'দূরত্ব (মাইল)',
		},
		cityNames: [
			'লন্ডন, যুক্তরাজ্য',
			'প্যারিস, ফ্রান্স',
			'বার্লিন, জার্মানি',
			'ইস্তাম্বুল, তুরস্ক',
			'কায়রো, মিশর',
			'দুবাই, সংযুক্ত আরব আমিরাত',
			'করাচি, পাকিস্তান',
			'জাকার্তা, ইন্দোনেশিয়া',
			'সিঙ্গাপুর',
			'নিউ ইয়র্ক, যুক্তরাষ্ট্র',
			'টরন্টো, কানাডা',
			'লস অ্যাঞ্জেলেস, যুক্তরাষ্ট্র',
			'সিডনি, অস্ট্রেলিয়া',
			'টোকিও, জাপান',
		],
		compass16: [
			'উত্তর',
			'উত্তর-উত্তরপূর্ব',
			'উত্তরপূর্ব',
			'পূর্ব-উত্তরপূর্ব',
			'পূর্ব',
			'পূর্ব-দক্ষিণপূর্ব',
			'দক্ষিণপূর্ব',
			'দক্ষিণ-দক্ষিণপূর্ব',
			'দক্ষিণ',
			'দক্ষিণ-দক্ষিণপশ্চিম',
			'দক্ষিণপশ্চিম',
			'পশ্চিম-দক্ষিণপশ্চিম',
			'পশ্চিম',
			'পশ্চিম-উত্তরপশ্চিম',
			'উত্তরপশ্চিম',
			'উত্তর-উত্তরপশ্চিম',
		],
		sun: {
			heading: 'সৌর উচ্চতা, উন্নতি কোণ ও জেনিথ কোণ ব্যাখ্যা',
			intro:
				'সৌর প্যানেল ডিজাইন, স্থাপত্য জরিপ বা দিনের আলোয় ফটোগ্রাফির পরিকল্পনা করার সময় সূর্যের রশ্মি কতটা সরাসরি পড়ে তা দুইটি কোণ নির্ধারণ করে:',
			items: [
				{
					title: 'সৌর উচ্চতা (উন্নতি কোণ)',
					body: 'দিগন্তের উপরে সূর্যের কৌণিক উচ্চতা, দিগন্তে ০° থেকে সূর্য ঠিক মাথার উপরে থাকলে ৯০° পর্যন্ত। সৌর উচ্চতা যত বেশি, প্রতি বর্গমিটারে সৌর বিকিরণের তীব্রতাও তত বেশি।',
				},
				{
					title: 'সৌর জেনিথ কোণ',
					body: 'সূর্য এবং উল্লম্ব জেনিথের (ঠিক উপরে) মধ্যবর্তী কোণ। জেনিথ কোণ সহজভাবে ৯০° − সৌর উচ্চতা। সৌর দুপুরে, যখন সূর্য দিনের সর্বোচ্চ ৬৫° উচ্চতায় পৌঁছায়, তখন জেনিথ কোণ ২৫° হয়।',
				},
				{
					title: 'সৌর দুপুর',
					body: 'যে সঠিক মুহূর্তে সূর্য আকাশের মধ্যরেখা অতিক্রম করে এবং দিনের সর্বোচ্চ উচ্চতায় পৌঁছায়। তখনই ছায়া সবচেয়ে ছোট হয় এবং উত্তর গোলার্ধে সত্যিকারের উত্তর দিকে, আর দক্ষিণ গোলার্ধে সত্যিকারের দক্ষিণ দিকে নির্দেশ করে।',
				},
			],
		},
		elevation: {
			heading: 'সমুদ্রপৃষ্ঠ থেকে আপনার উচ্চতা',
			body: [
				'স্থানাঙ্কের পাশাপাশি টুলটি সমুদ্রপৃষ্ঠ থেকে আপনার উচ্চতা মিটার ও ফুট দুইভাবেই দেখায়। অনেক ফোনে GPS চিপ এটি সরাসরি জানায়, তাই পাহাড়ে উঠতে বা উপত্যকায় নামতে উচ্চতা কীভাবে বদলায় তা দেখতে পারেন। “জানানো হয়নি” দেখালে বোঝায় ডিভাইসে ব্যারোমিটার বা উচ্চতা মাপার সুবিধা নেই; বাকি স্থানাঙ্কগুলো তখনও কাজ করে, এবং পরিষ্কার আকাশের নিচে বাইরে স্থির রাখা ফোন সাধারণত কয়েক সেকেন্ডের মধ্যেই এটি দেখাতে শুরু করে।',
				'উচ্চতা হাইকিং ও পথ পরিকল্পনা, কোনো দর্শনস্থলের উচ্চতা যাচাই এবং ফিল্ডওয়ার্কে কাজে লাগে, যেখানে “আমি কত উঁচুতে আছি?” প্রশ্নটি “আমি কোথায় আছি?”-এর মতোই গুরুত্বপূর্ণ। “স্থানাঙ্ক কপি করুন” বা “শেয়ার করুন” চাপুন; আপনার ডিভাইস উচ্চতা সরবরাহ করলে এটি স্বয়ংক্রিয়ভাবে যুক্ত হবে।',
			],
		},
	},
};
