import type { Lang } from './ui';

export interface WhyChooseSet {
	title: string;
	paragraphs: string[];
}

export const whyChoose: Record<Lang, WhyChooseSet> = {
	en: {
		title: 'Why choose an online compass?',
		paragraphs: [
			'A physical compass is a wonderful instrument, but a digital online compass adds live accuracy: it shows not just north, but the exact degree of any heading, corrects for magnetic declination anywhere on Earth, and can be held in any orientation. This free online compass tool bundles that live compass with everything a navigator needs — GPS coordinates in decimal and DMS, the Qibla direction, a bearing calculator, and sun position for daytime orientation. It is fast, private, and ready whenever you need to find north.',
			'In field navigation and orienteering, tracking direction with a compass is frequently paired with pace counting (dead reckoning) to measure how far you have traveled along a bearing.',
			'Students, hikers, travelers, surveyors, and anyone who prays can use it without installing anything: open the page, allow the sensor if prompted, and the live dial is ready. There are no accounts, no ads blocking the needle, and no location data leaving your device.',
		],
	},
	es: {
		title: '¿Por qué elegir una brújula en línea?',
		paragraphs: [
			'Una brújula física es un instrumento magnífico, pero una brújula digital en línea añade precisión en tiempo real: no solo muestra el norte, sino el grado exacto de cualquier rumbo, corrige la declinación magnética en cualquier lugar del mundo y puede sostenerse en cualquier orientación. Esta herramienta gratuita combina esa brújula en vivo con coordenadas GPS en formato decimal y DMS, la dirección de la Qibla, una calculadora de rumbo y la posición del sol para orientarte de día. Es rápida, privada y está lista siempre que necesites encontrar el norte.',
			'En navegación de campo y orientación, seguir una dirección con la brújula suele combinarse con el conteo de pasos (navegación a estima) para medir cuánto has avanzado sobre un rumbo.',
			'Estudiantes, excursionistas, viajeros, topógrafos y cualquier persona que rece pueden usarla sin instalar nada: abre la página, permite el sensor si se solicita y el dial en vivo estará listo. No hay cuentas, ni anuncios que tapen la aguja, ni datos de ubicación que salgan de tu dispositivo.',
		],
	},
	fr: {
		title: 'Pourquoi choisir une boussole en ligne ?',
		paragraphs: [
			'Une boussole physique est un bel instrument, mais une boussole numérique en ligne ajoute une précision en temps réel : elle indique non seulement le nord, mais le degré exact de tout cap, corrige la déclinaison magnétique partout sur Terre et peut être tenue dans n’importe quelle orientation. Cet outil gratuit associe cette boussole live aux coordonnées GPS en décimal et DMS, à la direction de la Qibla, à un calculateur de cap et à la position du soleil pour s’orienter le jour. Il est rapide, confidentiel et prêt dès que vous avez besoin de trouver le nord.',
			'En navigation de terrain et en course d’orientation, le suivi d’un cap à la boussole est souvent associé au comptage des pas (navigation à l’estime) pour mesurer la distance parcourue sur un azimut.',
			'Étudiants, randonneurs, voyageurs, géomètres et toute personne qui prie peuvent l’utiliser sans rien installer : ouvrez la page, autorisez le capteur si demandé, et le cadran live est prêt. Pas de compte, pas de publicité qui masque l’aiguille, et aucune donnée de localisation ne quitte votre appareil.',
		],
	},
	de: {
		title: 'Warum einen Online-Kompass wählen?',
		paragraphs: [
			'Ein mechanischer Kompass ist ein wunderbares Instrument, doch ein digitaler Online-Kompass bietet Live-Genauigkeit: Er zeigt nicht nur Norden, sondern den exakten Grad jeder Peilung, korrigiert die magnetische Deklination überall auf der Erde und lässt sich in jeder Lage halten. Dieses kostenlose Tool vereint den Live-Kompass mit GPS-Koordinaten in Dezimal- und DMS-Form, der Qibla-Richtung, einem Kursrechner und dem Sonnenstand zur Orientierung am Tag. Es ist schnell, privat und jederzeit bereit, wenn du Norden finden musst.',
			'In der Feldnavigation und beim Orientierungslauf wird die Richtungsbestimmung mit dem Kompass oft mit Schrittzählen (Koppelnavigation) kombiniert, um die zurückgelegte Strecke entlang einer Peilung zu messen.',
			'Schüler, Wanderer, Reisende, Vermesser und alle, die beten, können ihn ohne Installation nutzen: Seite öffnen, Sensor bei Bedarf erlauben, und das Live-Zifferblatt ist bereit. Es gibt keine Konten, keine Werbung, die die Nadel verdeckt, und keine Standortdaten, die dein Gerät verlassen.',
		],
	},
	pt: {
		title: 'Por que escolher uma bússola online?',
		paragraphs: [
			'Uma bússola física é um instrumento maravilhoso, mas uma bússola digital online acrescenta precisão ao vivo: mostra não só o norte, mas o grau exato de qualquer rumo, corrige a declinação magnética em qualquer lugar da Terra e pode ser segurada em qualquer orientação. Esta ferramenta gratuita reúne essa bússola ao vivo com coordenadas GPS em decimal e DMS, a direção da Qibla, uma calculadora de rumo e a posição do sol para orientação diurna. É rápida, privada e está pronta sempre que você precisar encontrar o norte.',
			'Na navegação de campo e no orienteering, acompanhar a direção com a bússola costuma ser combinado com a contagem de passos (navegação estimada) para medir a distância percorrida ao longo de um rumo.',
			'Estudantes, caminhantes, viajantes, topógrafos e qualquer pessoa que reze podem usá-la sem instalar nada: abra a página, permita o sensor se solicitado e o mostrador ao vivo fica pronto. Não há contas, nem anúncios cobrindo a agulha, e nenhum dado de localização sai do seu dispositivo.',
		],
	},
	it: {
		title: 'Perché scegliere una bussola online?',
		paragraphs: [
			'Una bussola fisica è uno strumento meraviglioso, ma una bussola digitale online aggiunge precisione in tempo reale: mostra non solo il nord, ma il grado esatto di ogni rotta, corregge la declinazione magnetica ovunque sulla Terra e può essere tenuta in qualsiasi orientamento. Questo strumento gratuito unisce la bussola live alle coordinate GPS in decimale e DMS, alla direzione della Qibla, a un calcolatore di rotta e alla posizione del sole per orientarsi di giorno. È veloce, privato e pronto ogni volta che devi trovare il nord.',
			'Nella navigazione sul campo e nell’orienteering, seguire una direzione con la bussola è spesso abbinato al conteggio dei passi (navigazione stimata) per misurare la distanza percorsa lungo un azimut.',
			'Studenti, escursionisti, viaggiatori, geometri e chiunque preghi possono usarla senza installare nulla: apri la pagina, consenti il sensore se richiesto e il quadrante live è pronto. Nessun account, nessuna pubblicità che copre l’ago e nessun dato di posizione che lascia il dispositivo.',
		],
	},
	id: {
		title: 'Mengapa memilih kompas online?',
		paragraphs: [
			'Kompas fisik adalah alat yang hebat, tetapi kompas digital online menambah akurasi langsung: ia menunjukkan bukan hanya utara, melainkan derajat tepat setiap arah, mengoreksi deklinasi magnetik di mana pun di Bumi, dan dapat dipegang dalam orientasi apa pun. Alat gratis ini menggabungkan kompas langsung itu dengan koordinat GPS dalam desimal dan DMS, arah kiblat, kalkulator arah, serta posisi matahari untuk orientasi di siang hari. Alat ini cepat, privat, dan siap kapan pun Anda perlu menemukan utara.',
			'Dalam navigasi lapangan dan orienteering, melacak arah dengan kompas sering dipadukan dengan menghitung langkah (navigasi perkiraan) untuk mengukur jarak yang ditempuh sepanjang arah tertentu.',
			'Pelajar, pendaki, pelancong, juru ukur, dan siapa pun yang berdoa dapat memakainya tanpa memasang apa pun: buka halaman, izinkan sensor jika diminta, dan dial langsung siap. Tidak ada akun, tidak ada iklan yang menutupi jarum, dan tidak ada data lokasi yang keluar dari perangkat Anda.',
		],
	},
	ja: {
		title: 'オンラインコンパスを選ぶ理由',
		paragraphs: [
			'実物のコンパスは素晴らしい道具ですが、デジタルのオンラインコンパスはリアルタイムの精度を加えます。北を示すだけでなく、あらゆる方位の正確な角度を表示し、地球上どこでも磁気偏角を補正し、どの向きに持っても使えます。この無料ツールは、そのライブコンパスに、10進数とDMSのGPS座標、キブラの方向、方位計算機、日中の方位確認のための太陽位置をまとめています。速く、プライバシーが守られ、北を見つけたいときにいつでも使えます。',
			'野外ナビゲーションやオリエンテーリングでは、コンパスで方向を追うことと、歩数計測（推測航法）を組み合わせて、方位に沿ってどれだけ進んだかを測ることがよくあります。',
			'学生、ハイカー、旅行者、測量士、礼拝する人まで、何もインストールせずに使えます。ページを開き、求められたらセンサーを許可すれば、ライブダイヤルがすぐに使えます。アカウントも、針を隠す広告もなく、位置データが端末の外に出ることもありません。',
		],
	},
	ko: {
		title: '온라인 나침반을 선택하는 이유',
		paragraphs: [
			'실물 나침반은 훌륭한 도구이지만, 디지털 온라인 나침반은 실시간 정확도를 더합니다. 북쪽만 보여 주는 것이 아니라 모든 방위의 정확한 각도를 표시하고, 지구 어디서든 자편각을 보정하며, 어떤 방향으로 들고 있어도 사용할 수 있습니다. 이 무료 도구는 라이브 나침반과 함께 십진수 및 DMS 형식의 GPS 좌표, 키블라 방향, 방위 계산기, 낮 동안의 방향 확인을 위한 태양 위치를 제공합니다. 빠르고 개인정보를 존중하며, 북쪽을 찾아야 할 때 언제든 준비되어 있습니다.',
			'야외 내비게이션과 오리엔티어링에서는 나침반으로 방향을 추적하는 것과 보수 계산(추측 항법)을 결합해 방위를 따라 얼마나 이동했는지 측정하는 경우가 많습니다.',
			'학생, 등산객, 여행자, 측량사, 기도하는 사람 모두 아무것도 설치하지 않고 사용할 수 있습니다. 페이지를 열고 요청되면 센서를 허용하면 라이브 다이얼이 바로 준비됩니다. 계정도, 바늘을 가리는 광고도 없으며, 위치 데이터가 기기 밖으로 나가지 않습니다.',
		],
	},
	tr: {
		title: 'Neden çevrimiçi pusula seçmeli?',
		paragraphs: [
			'Fiziksel bir pusula harika bir araçtır, ancak dijital bir çevrimiçi pusula canlı doğruluk katar: yalnızca kuzeyi değil, her yönün tam derecesini gösterir, dünyanın her yerinde manyetik sapmayı düzeltir ve her konumda tutulabilir. Bu ücretsiz araç, canlı pusulayı ondalık ve DMS biçimindeki GPS koordinatları, kıble yönü, kerte hesaplayıcı ve gündüz yön bulmak için güneş konumuyla bir araya getirir. Hızlıdır, gizliliğe saygılıdır ve kuzeyi bulmanız gerektiğinde her zaman hazırdır.',
			'Saha navigasyonunda ve oryantiringde, pusulayla yön takibi çoğu zaman adım sayımı (tahmini seyir) ile birleştirilerek bir kerte boyunca ne kadar ilerlediğiniz ölçülür.',
			'Öğrenciler, yürüyüşçüler, gezginler, haritacılar ve ibadet eden herkes hiçbir şey yüklemeden kullanabilir: sayfayı açın, istenirse sensöre izin verin ve canlı kadran hazır. Hesap yok, iğneyi kapatan reklam yok ve konum verisi cihazınızdan çıkmıyor.',
		],
	},
	ar: {
		title: 'لماذا تختار بوصلة عبر الإنترنت؟',
		paragraphs: [
			'البوصلة المادية أداة رائعة، لكن البوصلة الرقمية عبر الإنترنت تضيف دقة فورية: فهي لا تُظهر الشمال فحسب، بل تعرض الدرجة الدقيقة لأي اتجاه، وتصحح الانحراف المغناطيسي في أي مكان على الأرض، ويمكن حملها بأي وضعية. تجمع هذه الأداة المجانية بين البوصلة الحية وإحداثيات GPS بالصيغة العشرية وDMS، واتجاه القبلة، وحاسبة الاتجاه، وموضع الشمس للتوجه نهارًا. إنها سريعة وتحافظ على الخصوصية وجاهزة كلما احتجت إلى إيجاد الشمال.',
			'في الملاحة الميدانية والرياضة التوجيهية، غالبًا ما يقترن تتبع الاتجاه بالبوصلة بعدّ الخطوات (الملاحة التقديرية) لقياس المسافة التي قطعتها على طول اتجاه معين.',
			'يمكن للطلاب والمتنزهين والمسافرين والمساحين وكل من يصلي استخدامها دون تثبيت أي شيء: افتح الصفحة، واسمح بالمستشعر إذا طُلب منك ذلك، وستكون اللوحة الحية جاهزة. لا حسابات، ولا إعلانات تحجب المؤشر، ولا تغادر بيانات الموقع جهازك.',
		],
	},
	ur: {
		title: 'آن لائن کمپاس کیوں منتخب کریں؟',
		paragraphs: [
			'طبعی کمپاس ایک شاندار آلہ ہے، لیکن ڈیجیٹل آن لائن کمپاس براہِ راست درستگی کا اضافہ کرتا ہے: یہ صرف شمال ہی نہیں بلکہ کسی بھی سمت کے درست درجات دکھاتا ہے، زمین پر ہر جگہ مقناطیسی انحراف کی تصحیح کرتا ہے، اور کسی بھی رخ میں پکڑا جا سکتا ہے۔ یہ مفت ٹول اسی لائیو کمپاس کو ڈیسیمل اور DMS میں GPS کوآرڈینیٹس، قبلہ کی سمت، سمت کیلکولیٹر اور دن میں سمت جاننے کے لیے سورج کی پوزیشن کے ساتھ جوڑتا ہے۔ یہ تیز، رازداری کے مطابق اور جب بھی شمال ڈھونڈنا ہو تیار رہتا ہے۔',
			'میدانی نیویگیشن اور اورینٹیرنگ میں کمپاس سے سمت کا تعاقب اکثر قدموں کی گنتی (تخمینی نیویگیشن) کے ساتھ ملایا جاتا ہے تاکہ کسی سمت میں طے شدہ فاصلہ ناپا جا سکے۔',
			'طلبہ، ہائیکرز، مسافر، سرویئرز اور نماز پڑھنے والا ہر شخص بغیر کچھ انسٹال کیے اسے استعمال کر سکتا ہے: صفحہ کھولیں، اگر کہا جائے تو سینسر کی اجازت دیں، اور لائیو ڈائل تیار ہو جائے گا۔ کوئی اکاؤنٹ نہیں، سوئی کو ڈھانپنے والے اشتہارات نہیں، اور کوئی مقام کا ڈیٹا آپ کے ڈیوائس سے باہر نہیں جاتا۔',
		],
	},
	bn: {
		title: 'কেন অনলাইন কম্পাস বেছে নেবেন?',
		paragraphs: [
			'একটি ভৌত কম্পাস চমৎকার যন্ত্র, তবে ডিজিটাল অনলাইন কম্পাস রিয়েল-টাইম নির্ভুলতা যোগ করে: এটি কেবল উত্তরই নয়, যেকোনো দিকের সঠিক ডিগ্রি দেখায়, পৃথিবীর যেকোনো জায়গায় চৌম্বক বিচ্যুতি সংশোধন করে এবং যেকোনো দিকে ধরে রাখা যায়। এই বিনামূল্যের টুলটি সেই লাইভ কম্পাসের সঙ্গে দশমিক ও DMS-এ GPS স্থানাঙ্ক, কিবলার দিক, দিক নির্ণয়ের ক্যালকুলেটর এবং দিনের বেলা দিক বোঝার জন্য সূর্যের অবস্থান একত্র করে। এটি দ্রুত, গোপনীয়তা-বান্ধব এবং উত্তর খুঁজতে হলেই প্রস্তুত।',
			'মাঠ পর্যায়ের নেভিগেশন ও ওরিয়েন্টিয়ারিংয়ে কম্পাস দিয়ে দিক অনুসরণ প্রায়শই পদক্ষেপ গণনার (আনুমানিক নেভিগেশন) সঙ্গে মিলিয়ে করা হয়, যাতে কোনো দিকে কতটা পথ পেরিয়েছেন তা মাপা যায়।',
			'শিক্ষার্থী, হাইকার, ভ্রমণকারী, জরিপকর্মী এবং নামাজ আদায়কারী যে কেউ কিছু ইনস্টল না করেই এটি ব্যবহার করতে পারেন: পৃষ্ঠা খুলুন, চাইলে সেন্সরের অনুমতি দিন, আর লাইভ ডায়াল প্রস্তুত। কোনো অ্যাকাউন্ট নেই, কাঁটা ঢেকে দেওয়া বিজ্ঞাপন নেই, এবং কোনো অবস্থান তথ্য আপনার ডিভাইসের বাইরে যায় না।',
		],
	},
};
