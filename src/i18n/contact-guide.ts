import type { Lang } from './ui';

export interface ContactGuideSet {
	eyebrow: string;
	helpTitle: string;
	help: string[];
	cannotTitle: string;
	cannot: string[];
	languagesTitle: string;
	languages: string;
}

export const contactGuide: Record<Lang, ContactGuideSet> = {
	en: {
		eyebrow: 'scope',
		helpTitle: 'What we can help with',
		help: [
			'Bug reports for any tool — the compass, level, speedometer, location, Qibla, bearing, sun, and moon pages.',
			'Accuracy or calibration problems, including readings that look wrong on a specific phone model.',
			'Privacy and security questions, or a responsible disclosure of a vulnerability.',
			'Corrections to a translation, a label, or a unit.',
			'Concrete ideas for a new tool or a missing feature.',
		],
		cannotTitle: 'What we cannot do',
		cannot: [
			'Recover location history or coordinates — nothing is stored on our servers.',
			'Provide emergency, navigation, legal, or religious rulings. For safety-critical decisions, use official charts and local guidance.',
			'Guarantee a fix or a delivery date; this is a free project maintained in spare time.',
			'Offer phone or account support, because there are no accounts.',
		],
		languagesTitle: 'Languages',
		languages:
			'We read every message, but replies are written in English. If you write in another language, a short English summary helps us respond faster — and translation corrections are always welcome.',
	},
	es: {
		eyebrow: 'alcance',
		helpTitle: 'En qué podemos ayudarte',
		help: [
			'Informes de errores de cualquier herramienta: brújula, nivel, velocímetro, ubicación, Qibla, rumbo, sol y luna.',
			'Problemas de precisión o calibración, incluidas lecturas que parecen incorrectas en un modelo de teléfono concreto.',
			'Preguntas sobre privacidad y seguridad, o la divulgación responsable de una vulnerabilidad.',
			'Correcciones de una traducción, una etiqueta o una unidad.',
			'Ideas concretas para una nueva herramienta o una función que falta.',
		],
		cannotTitle: 'Lo que no podemos hacer',
		cannot: [
			'Recuperar el historial de ubicación o las coordenadas: no se almacena nada en nuestros servidores.',
			'Ofrecer asesoramiento de emergencia, navegación, legal o religioso. Para decisiones críticas de seguridad, usa cartas náuticas y orientación oficiales.',
			'Garantizar una corrección o una fecha de entrega; es un proyecto gratuito mantenido en el tiempo libre.',
			'Ofrecer soporte telefónico o de cuenta, porque no hay cuentas.',
		],
		languagesTitle: 'Idiomas',
		languages:
			'Leemos todos los mensajes, pero respondemos en inglés. Si escribes en otro idioma, un breve resumen en inglés nos ayuda a responder más rápido, y las correcciones de traducción siempre son bienvenidas.',
	},
	fr: {
		eyebrow: 'périmètre',
		helpTitle: 'Ce pour quoi nous pouvons aider',
		help: [
			'Signaler un bug sur n’importe quel outil : boussole, niveau, tachymètre, position, Qibla, cap, soleil et lune.',
			'Les problèmes de précision ou de calibration, y compris des relevés qui semblent faux sur un modèle de téléphone précis.',
			'Les questions de confidentialité et de sécurité, ou la divulgation responsable d’une vulnérabilité.',
			'La correction d’une traduction, d’un libellé ou d’une unité.',
			'Des idées concrètes pour un nouvel outil ou une fonction manquante.',
		],
		cannotTitle: 'Ce que nous ne pouvons pas faire',
		cannot: [
			'Récupérer un historique de position ou des coordonnées : rien n’est stocké sur nos serveurs.',
			'Fournir des conseils d’urgence, de navigation, juridiques ou religieux. Pour les décisions critiques de sécurité, utilisez des cartes et des recommandations officielles.',
			'Garantir un correctif ou une date de livraison : ce projet gratuit est maintenu sur du temps libre.',
			'Proposer un support téléphonique ou de compte, car il n’y a pas de comptes.',
		],
		languagesTitle: 'Langues',
		languages:
			'Nous lisons chaque message, mais nous répondons en anglais. Si vous écrivez dans une autre langue, un court résumé en anglais nous aide à répondre plus vite — et les corrections de traduction sont toujours les bienvenues.',
	},
	de: {
		eyebrow: 'umfang',
		helpTitle: 'Wobei wir helfen können',
		help: [
			'Fehlerberichte zu jedem Tool – Kompass, Wasserwaage, Tacho, Standort, Qibla, Peilung, Sonne und Mond.',
			'Genauigkeits- oder Kalibrierungsprobleme, auch Messwerte, die auf einem bestimmten Handymodell falsch erscheinen.',
			'Fragen zu Datenschutz und Sicherheit oder die verantwortungsvolle Meldung einer Sicherheitslücke.',
			'Korrekturen an einer Übersetzung, einer Beschriftung oder einer Einheit.',
			'Konkrete Ideen für ein neues Tool oder eine fehlende Funktion.',
		],
		cannotTitle: 'Was wir nicht können',
		cannot: [
			'Standortverlauf oder Koordinaten wiederherstellen – auf unseren Servern wird nichts gespeichert.',
			'Notfall-, Navigations-, Rechts- oder Religionsberatung geben. Für sicherheitskritische Entscheidungen nutze offizielle Karten und örtliche Hinweise.',
			'Eine Korrektur oder einen Liefertermin garantieren; dies ist ein kostenloses Projekt, das in der Freizeit gepflegt wird.',
			'Telefon- oder Kontosupport anbieten, weil es keine Konten gibt.',
		],
		languagesTitle: 'Sprachen',
		languages:
			'Wir lesen jede Nachricht, antworten aber auf Englisch. Wenn du in einer anderen Sprache schreibst, hilft uns eine kurze englische Zusammenfassung, schneller zu antworten – und Übersetzungskorrekturen sind immer willkommen.',
	},
	pt: {
		eyebrow: 'escopo',
		helpTitle: 'Como podemos ajudar',
		help: [
			'Relatos de erros em qualquer ferramenta: bússola, nível, velocímetro, localização, Qibla, rumo, sol e lua.',
			'Problemas de precisão ou calibração, incluindo leituras que parecem erradas em um modelo específico de celular.',
			'Dúvidas sobre privacidade e segurança, ou o relato responsável de uma vulnerabilidade.',
			'Correções de uma tradução, de um rótulo ou de uma unidade.',
			'Ideias concretas para uma nova ferramenta ou um recurso que falta.',
		],
		cannotTitle: 'O que não podemos fazer',
		cannot: [
			'Recuperar histórico de localização ou coordenadas: nada é armazenado em nossos servidores.',
			'Oferecer orientação de emergência, navegação, jurídica ou religiosa. Para decisões críticas de segurança, use cartas e orientações oficiais.',
			'Garantir uma correção ou uma data de entrega; este é um projeto gratuito mantido nas horas vagas.',
			'Oferecer suporte por telefone ou de conta, porque não há contas.',
		],
		languagesTitle: 'Idiomas',
		languages:
			'Lemos todas as mensagens, mas respondemos em inglês. Se escrever em outro idioma, um breve resumo em inglês ajuda a respondermos mais rápido — e correções de tradução são sempre bem-vindas.',
	},
	it: {
		eyebrow: 'ambito',
		helpTitle: 'In cosa possiamo aiutare',
		help: [
			'Segnalazioni di bug per qualsiasi strumento: bussola, livella, tachimetro, posizione, Qibla, rotta, sole e luna.',
			'Problemi di precisione o calibrazione, comprese letture che sembrano errate su un modello di telefono specifico.',
			'Domande su privacy e sicurezza, o la segnalazione responsabile di una vulnerabilità.',
			'Correzioni di una traduzione, di un’etichetta o di un’unità.',
			'Idee concrete per un nuovo strumento o una funzione mancante.',
		],
		cannotTitle: 'Cosa non possiamo fare',
		cannot: [
			'Recuperare la cronologia delle posizioni o le coordinate: sui nostri server non viene salvato nulla.',
			'Fornire consulenza di emergenza, navigazione, legale o religiosa. Per decisioni critiche per la sicurezza, usa carte e indicazioni ufficiali.',
			'Garantire una correzione o una data di consegna; è un progetto gratuito mantenuto nel tempo libero.',
			'Offrire supporto telefonico o per l’account, perché non esistono account.',
		],
		languagesTitle: 'Lingue',
		languages:
			'Leggiamo ogni messaggio, ma rispondiamo in inglese. Se scrivi in un’altra lingua, un breve riepilogo in inglese ci aiuta a rispondere più in fretta — e le correzioni alle traduzioni sono sempre benvenute.',
	},
	id: {
		eyebrow: 'cakupan',
		helpTitle: 'Yang bisa kami bantu',
		help: [
			'Laporan bug untuk alat apa pun: kompas, waterpas, speedometer, lokasi, kiblat, arah, matahari, dan bulan.',
			'Masalah akurasi atau kalibrasi, termasuk pembacaan yang tampak salah pada model ponsel tertentu.',
			'Pertanyaan privasi dan keamanan, atau pelaporan kerentanan secara bertanggung jawab.',
			'Koreksi terjemahan, label, atau satuan.',
			'Ide konkret untuk alat baru atau fitur yang belum ada.',
		],
		cannotTitle: 'Yang tidak bisa kami lakukan',
		cannot: [
			'Memulihkan riwayat lokasi atau koordinat: tidak ada yang disimpan di server kami.',
			'Memberi nasihat darurat, navigasi, hukum, atau agama. Untuk keputusan yang kritis bagi keselamatan, gunakan peta dan panduan resmi.',
			'Menjamin perbaikan atau tanggal penyelesaian; ini proyek gratis yang dirawat di waktu luang.',
			'Menyediakan dukungan telepon atau akun, karena tidak ada akun.',
		],
		languagesTitle: 'Bahasa',
		languages:
			'Kami membaca setiap pesan, tetapi balasan ditulis dalam bahasa Inggris. Jika Anda menulis dalam bahasa lain, ringkasan singkat dalam bahasa Inggris membantu kami merespons lebih cepat — dan koreksi terjemahan selalu diterima.',
	},
	ja: {
		eyebrow: '対応範囲',
		helpTitle: 'お手伝いできること',
		help: [
			'各種ツールの不具合報告：コンパス、水平器、スピードメーター、位置情報、キブラ、方位、太陽、月のページ。',
			'精度やキャリブレーションの問題。特定のスマートフォン機種で値がおかしい場合も含みます。',
			'プライバシーやセキュリティに関する質問、または脆弱性の責任ある報告。',
			'翻訳、ラベル、単位の訂正。',
			'新しいツールや不足している機能についての具体的なアイデア。',
		],
		cannotTitle: 'できないこと',
		cannot: [
			'位置履歴や座標の復元。当社のサーバーには何も保存していません。',
			'緊急時、ナビゲーション、法律、宗教に関する助言。安全に関わる判断には公式の海図や現地の案内をご利用ください。',
			'修正や提供時期の保証。これは空き時間に維持している無料プロジェクトです。',
			'電話やアカウントのサポート。アカウントが存在しません。',
		],
		languagesTitle: '言語',
		languages:
			'すべてのメッセージに目を通しますが、返信は英語で行います。英語以外で書かれる場合は、短い英語の要約があると迅速に返信できます。翻訳の訂正もいつでも歓迎します。',
	},
	ko: {
		eyebrow: '지원 범위',
		helpTitle: '도움을 드릴 수 있는 일',
		help: [
			'모든 도구의 버그 신고: 나침반, 수평계, 속도계, 위치, 키블라, 방위, 태양, 달 페이지.',
			'정확도 또는 보정 문제. 특정 휴대폰 모델에서 값이 이상해 보이는 경우도 포함합니다.',
			'개인정보 및 보안 관련 질문, 또는 취약점의 책임 있는 공개.',
			'번역, 레이블, 단위의 수정.',
			'새 도구나 빠진 기능에 대한 구체적인 아이디어.',
		],
		cannotTitle: '할 수 없는 일',
		cannot: [
			'위치 기록이나 좌표 복구. 저희 서버에는 아무것도 저장되지 않습니다.',
			'응급, 내비게이션, 법률, 종교 관련 조언 제공. 안전이 중요한 결정에는 공식 해도와 현지 안내를 사용하세요.',
			'수정이나 제공 시점 보장. 이 프로젝트는 여가 시간에 유지하는 무료 프로젝트입니다.',
			'전화 또는 계정 지원. 계정이 없습니다.',
		],
		languagesTitle: '언어',
		languages:
			'모든 메시지를 읽지만 답변은 영어로 작성합니다. 다른 언어로 보내시는 경우 짧은 영어 요약을 덧붙여 주시면 더 빠르게 답변할 수 있으며, 번역 수정은 언제나 환영합니다.',
	},
	tr: {
		eyebrow: 'kapsam',
		helpTitle: 'Nelerde yardımcı olabiliriz',
		help: [
			'Her araç için hata bildirimi: pusula, su terazisi, hız göstergesi, konum, kıble, yön, güneş ve ay sayfaları.',
			'Belirli bir telefon modelinde yanlış görünen okumalar dahil doğruluk veya kalibrasyon sorunları.',
			'Gizlilik ve güvenlik soruları ya da bir güvenlik açığının sorumlu şekilde bildirilmesi.',
			'Bir çeviri, etiket veya birim düzeltmesi.',
			'Yeni bir araç veya eksik bir özellik için somut fikirler.',
		],
		cannotTitle: 'Yapamadıklarımız',
		cannot: [
			'Konum geçmişini veya koordinatları kurtarmak; sunucularımızda hiçbir şey saklanmıyor.',
			'Acil durum, navigasyon, hukuk veya din konularında tavsiye vermek. Güvenlik açısından kritik kararlar için resmî haritaları ve yerel yönlendirmeleri kullanın.',
			'Bir düzeltme veya teslim tarihi garanti etmek; bu, boş zamanlarda sürdürülen ücretsiz bir projedir.',
			'Telefon veya hesap desteği sunmak; hesap sistemi yok.',
		],
		languagesTitle: 'Diller',
		languages:
			'Her mesajı okuyoruz ancak yanıtları İngilizce yazıyoruz. Başka bir dilde yazarsanız kısa bir İngilizce özet daha hızlı yanıt vermemize yardımcı olur — çeviri düzeltmeleri her zaman memnuniyetle karşılanır.',
	},
	ar: {
		eyebrow: 'النطاق',
		helpTitle: 'ما يمكننا المساعدة فيه',
		help: [
			'الإبلاغ عن أخطاء في أي أداة: البوصلة، ميزان الاستواء، عداد السرعة، الموقع، القبلة، الاتجاه، الشمس والقمر.',
			'مشكلات الدقة أو المعايرة، بما في ذلك قراءات تبدو خاطئة على طراز هاتف معيّن.',
			'أسئلة الخصوصية والأمان، أو الإفصاح المسؤول عن ثغرة أمنية.',
			'تصحيح ترجمة أو تسمية أو وحدة قياس.',
			'أفكار محددة لأداة جديدة أو ميزة ناقصة.',
		],
		cannotTitle: 'ما لا يمكننا فعله',
		cannot: [
			'استعادة سجل الموقع أو الإحداثيات؛ لا يُخزَّن أي شيء على خوادمنا.',
			'تقديم مشورة طارئة أو ملاحية أو قانونية أو دينية. للقرارات الحساسة أمنيًا، استخدم الخرائط والإرشادات الرسمية.',
			'ضمان إصلاح أو موعد تسليم؛ فهذا مشروع مجاني يُصان في أوقات الفراغ.',
			'تقديم دعم هاتفي أو لحساب، لأنه لا توجد حسابات.',
		],
		languagesTitle: 'اللغات',
		languages:
			'نقرأ كل رسالة، لكننا نرد باللغة الإنجليزية. إذا كتبت بلغة أخرى، فإن ملخصًا قصيرًا بالإنجليزية يساعدنا على الرد أسرع — وتصحيحات الترجمة مرحّب بها دائمًا.',
	},
	ur: {
		eyebrow: 'دائرہ کار',
		helpTitle: 'ہم کن چیزوں میں مدد کر سکتے ہیں',
		help: [
			'کسی بھی ٹول میں خرابی کی اطلاع: کمپاس، لیول، اسپیڈومیٹر، مقام، قبلہ، سمت، سورج اور چاند کے صفحات۔',
			'درستگی یا کیلیبریشن کے مسائل، بشمول ایسی ریڈنگز جو کسی مخصوص فون ماڈل پر غلط لگیں۔',
			'رازداری اور سیکیورٹی سے متعلق سوالات، یا کسی کمزوری کا ذمہ دارانہ انکشاف۔',
			'ترجمے، لیبل یا اکائی میں تصحیح۔',
			'نئے ٹول یا کسی کمیاب خصوصیت کے لیے ٹھوس تجاویز۔',
		],
		cannotTitle: 'ہم کیا نہیں کر سکتے',
		cannot: [
			'مقام کی تاریخ یا کوآرڈینیٹس بحال کرنا؛ ہمارے سرورز پر کچھ محفوظ نہیں ہوتا۔',
			'ہنگامی، نیویگیشن، قانونی یا مذہبی مشورہ دینا۔ حفاظت کے لیے اہم فیصلوں میں سرکاری نقشے اور مقامی رہنمائی استعمال کریں۔',
			'کسی اصلاح یا فراہمی کی تاریخ کی ضمانت دینا؛ یہ ایک مفت منصوبہ ہے جو فرصت کے وقت سنبھالا جاتا ہے۔',
			'فون یا اکاؤنٹ سپورٹ فراہم کرنا، کیونکہ کوئی اکاؤنٹس نہیں ہیں۔',
		],
		languagesTitle: 'زبانیں',
		languages:
			'ہم ہر پیغام پڑھتے ہیں، مگر جواب انگریزی میں لکھتے ہیں۔ اگر آپ کسی دوسری زبان میں لکھیں تو مختصر انگریزی خلاصہ جلد جواب دینے میں مدد دیتا ہے — اور ترجمے کی تصحیحات کو ہمیشہ خوش آمدید کہا جاتا ہے۔',
	},
	bn: {
		eyebrow: 'পরিধি',
		helpTitle: 'যেসব বিষয়ে আমরা সাহায্য করতে পারি',
		help: [
			'যেকোনো টুলের বাগ রিপোর্ট: কম্পাস, লেভেল, স্পিডোমিটার, অবস্থান, কিবলা, দিক, সূর্য ও চাঁদের পৃষ্ঠা।',
			'নির্ভুলতা বা ক্যালিব্রেশনের সমস্যা, নির্দিষ্ট ফোন মডেলে ভুল মনে হওয়া রিডিংসহ।',
			'গোপনীয়তা ও নিরাপত্তা সংক্রান্ত প্রশ্ন, বা কোনো দুর্বলতার দায়িত্বশীল প্রকাশ।',
			'অনুবাদ, লেবেল বা এককের সংশোধন।',
			'নতুন টুল বা অনুপস্থিত ফিচারের জন্য সুনির্দিষ্ট ধারণা।',
		],
		cannotTitle: 'যা আমরা করতে পারি না',
		cannot: [
			'অবস্থানের ইতিহাস বা স্থানাঙ্ক পুনরুদ্ধার করা; আমাদের সার্ভারে কিছুই সংরক্ষণ করা হয় না।',
			'জরুরি, নেভিগেশন, আইনি বা ধর্মীয় পরামর্শ দেওয়া। নিরাপত্তার জন্য গুরুত্বপূর্ণ সিদ্ধান্তে সরকারি মানচিত্র ও স্থানীয় নির্দেশনা ব্যবহার করুন।',
			'কোনো সংশোধন বা সরবরাহের তারিখের নিশ্চয়তা দেওয়া; এটি অবসর সময়ে রক্ষণাবেক্ষণ করা একটি বিনামূল্যের প্রকল্প।',
			'ফোন বা অ্যাকাউন্ট সহায়তা দেওয়া, কারণ কোনো অ্যাকাউন্ট নেই।',
		],
		languagesTitle: 'ভাষা',
		languages:
			'আমরা প্রতিটি বার্তা পড়ি, তবে উত্তর ইংরেজিতে লিখি। আপনি অন্য ভাষায় লিখলে সংক্ষিপ্ত ইংরেজি সারাংশ দ্রুত উত্তর দিতে সাহায্য করে — এবং অনুবাদের সংশোধন সবসময় স্বাগত।',
	},
};
