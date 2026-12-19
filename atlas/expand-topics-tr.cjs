#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const T_FILE = path.resolve(__dirname, 'data', 'topics-tr.json');
const data = JSON.parse(fs.readFileSync(T_FILE, 'utf8'));

const ADD = {
  1: [
    {
      id: 'K1-06', group: 'Dönüşler', tag: 'Voorsorteren', nlTerm: 'Voorsorteren / Afslaan',
      hot: true, hasException: true, signs: [{ code: 'D4', label: 'Düz git' }],
      title: 'Dönüşte Konumlanma (Voorsorteren)',
      rule: 'Sağa dönerken mümkün olduğunca sağa yanaş (bisiklet şeridini engelleme). Sola dönerken tek yönlü yolda en sola, iki yönlü yolda yol eksenine yakın konumlan.',
      exception: 'Büyük araçlar (kamyon/otobüs) geniş dönüş açısı için önce ters yöne açılabilir; sağında asla sıkışma!',
      trap: 'Dönüşte öncelik kuralları: karşıdan düz gelen araca ve aynı yoldaki yayaya/bisikletliye mutlaka yol ver.',
      deepIntro: 'Doğru şerit seçimi (voorsorteren) arkandaki trafiğin akmasını sağlar ve kavşakta kör nokta kazalarını azaltır.',
      deepPoints: [
        '<strong>İki yönlü yolda sola dönüş:</strong> Yolun tam ortasına (eksen çizgisinin sağında) konumlan.',
        '<strong>Tek yönlü yolda sola dönüş:</strong> Yolun en sol kenarına yanaş.'
      ],
      fieldPhoto: '/theory/images/traffic-rules/turn-positioning.jpg',
      fieldCaption: 'Sağa ve sola dönüşlerde doğru konumlanma arkadaki akışı güvenli kılar.',
      quizKey: 't1_donus'
    },
    {
      id: 'K1-07', group: 'Özel Hızlar', tag: 'Araç Bazlı Hız', nlTerm: 'Bijzondere maximumsnelheden',
      hot: true, hasException: true, signs: [{ code: 'A1', label: 'Azami hız' }],
      title: 'Römork, Moped, Kamyon ve Traktör Hız Sınırları',
      rule: 'Otomobil + römork (≤3.500 kg): otoyol/autoweg 90 km/s · şehir dışı 80 km/s. Moped (bromfiets): yol 45 / şehir içi bisiklet yolu 30 km/s. Snorfiets: 25 km/s.',
      exception: '3.500 kg üzerindeki kamyon/ağır kombinasyonlarda otoyol üst sınırı 80 km/s’dir.',
      trap: '130 km/s otoyol levhası olsa bile römork veya karavan çekiyorsan 90 km/s’i geçemezsin!',
      deepIntro: 'Sınavda sıkça "bu araç en fazla kaçla gider?" sorusu gelir; araç türünü mutlaka oku.',
      deepPoints: [
        '<strong>Brommobiel (mini araba):</strong> Tasarım/yasal üst sınır 45 km/s; otoyol ve autoweg’e giremez.',
        '<strong>Traktör (T):</strong> Genel sınır 25–40 km/s (araca ve yola bağlı).'
      ],
      quizKey: 't1_ozel_hiz'
    },
    {
      id: 'K1-08', group: 'Engelli Park', tag: 'RVV Madde 85 • GPK', nlTerm: 'Gehandicaptenparkeerkaart (E6)',
      hot: true, hasException: true, signs: [{ code: 'E6', label: 'Engelli park' }],
      title: 'Engelli Park Kartı (GPK) Ne Verir, Ne Vermez?',
      rule: 'Geçerli GPK (mavi kart) ön camda açıkça göründüğünde, E1 park yasağında ve kesik sarı çizgide park diskiyle EN FAZLA 3 saat park edilebilir.',
      exception: 'Yalnızca engelli yolcunun araca binmesi veya inmesi amacıyla kullanılır; sağlıklı akraban kendi işi için kullanamaz!',
      trap: 'GPK kartın olsa bile SÜREKLİ sarı çizgide, E2 durmak yasak levhasında, yaya geçidinde, kavşakta ve tünelde ASLA park edemezsin!',
      deepIntro: 'Hollanda dışında düzenlenen AB/AEA ve tanınan yabancı engelli kartları da aynı şekil ve şartlarda geçerlidir.',
      deepPoints: [
        '<strong>3 saat sınırı:</strong> Park diskini (blauwe parkeerschijf) kartla birlikte ön cama koy.',
        '<strong>Araç plakası E6 altındaysa:</strong> O yer yalnızca belirtilen plakaya ayrılmıştır.'
      ],
      fieldPhoto: '/theory/images/special-provisions/disability-card-displayed-windscreen.jpg',
      fieldCaption: 'Engelli park kartı ön camda görünür şekilde ve gerektiğinde park diskiyle kullanılır.',
      extraPhoto: '/theory/images/special-provisions/three-hour-parking-disc-rule.jpg',
      extraCaption: 'E1/kesik sarı çizgide en fazla 3 saat park diski kuralı uygulanır.',
      quizKey: 't1_engelli'
    },
    {
      id: 'K1-09', group: 'Fermuar & File', tag: 'Ritsen / File', nlTerm: 'Ritsen / File rijden',
      hot: true, hasException: false, signs: [{ code: 'L7', label: 'Şerit sayısı' }],
      title: 'Fermuar Geçişi (Ritsen) ve Trafik Sıkışıklığı',
      rule: 'İki şerit bire düşerken erken sola/sağa sıkışıp boş şeridi kapatma: biten şeritteki araçlar tam birleşme noktasında fermuar gibi sırayla (1’er 1’er) geçer.',
      exception: null,
      trap: 'Yoğun trafikte (file) SAĞDAKİ şerit daha hızlı akıyorsa sağdan geçmek serbesttir; ama şeritler arası zikzak yapmak yasaktır.',
      deepIntro: 'Fermuar geçişi yolun tamamını kullanarak trafik kuyruğunu kısaltır.',
      deepPoints: [
        '<strong>Son 100 m:</strong> Sağ/sol şerit sürücüsü birleşmeye gelen araca yer açmalıdır.'
      ],
      fieldPhoto: '/theory/images/traffic-rules/traffic-jam-rules.jpg',
      fieldCaption: 'Yoğun trafikte sağ şeridin hızlı akması normaldir; fermuar düzeniyle birleşilir.',
      quizKey: 't1_ritsen'
    }
  ],
  2: [
    {
      id: 'K2-09', group: 'Öncelikli Yol', tag: 'Ek Levha • Kalın Çizgi', nlTerm: 'Afslaande voorrangsweg',
      hot: true, hasException: true, signs: [{ code: 'B1', label: 'Öncelikli yol' }],
      title: 'Öncelikli Yolun Yön Değiştirdiği Kavşaklar',
      rule: 'B1 veya B6 altında siyah-beyaz kalın çizgili ek levha varsa, KALIN çizgi öncelikli yolun döndüğü yönü gösterir; ince çizgiler yan yollardır.',
      exception: 'Öncelikli yolu takip etmek için şerit değiştiriyor olsan bile dönüş yönüne uygun sinyal vermek zorundasın!',
      trap: 'Kalın çizgi sola dönüyorsa düz giden araç artık öncelikli yoldan çıkıyor demektir — önceliğini kaybetme/karıştırma.',
      deepIntro: 'Önce kalın çizginin hangi iki kolu bağladığına bak: o iki kol arasındaki araçlar her zaman yan yollardan önce geçer.',
      deepPoints: [
        '<strong>Aynı kalın çizgi üzerindekiler:</strong> Birbirlerine karşı normal dönüş/sağdan gelen kuralını uygular.'
      ],
      fieldPhoto: '/theory/images/traffic-rules/give-way-when-turning.jpg',
      fieldCaption: 'Öncelikli yol dönüyorsa dönüş sinyalini mutlaka yak.',
      quizKey: 't2_oncelik_egik'
    },
    {
      id: 'K2-10', group: 'Görevli & Okul', tag: 'Verkeersbrigadier', nlTerm: 'Verkeersbrigadier / Lollipop',
      hot: true, hasException: false, signs: [{ code: 'F10', label: 'DUR işareti' }],
      title: 'Okul Geçidi Görevlisi & Yol Çalışması Yetkilisi',
      rule: 'Turuncu/sarı yelekli, tanınabilir resmi okul geçidi görevlisi (verkeersbrigadier) veya trafik görevlisinin DUR işaretine uymak zorunludur.',
      exception: null,
      trap: 'Yol çalışması işaretçisi/görevlisi F10 levhasını kaldırdığında ışık yeşil olsa bile durmak zorundasın!',
      deepIntro: 'Görevli talimatları trafik piramidinin 1. basamağındadır.',
      deepPoints: [
        '<strong>Güvenli hız:</strong> Okul geçidine yaklaşırken ayağını frenin üzerinde hazır tut.'
      ],
      fieldPhoto: '/theory/images/traffic-controllers/gesture-f10-traffic-warden.jpg',
      fieldCaption: 'Yetkili okul/trafik görevlisinin F10 dur işareti bağlayıcıdır.',
      quizKey: 't2_okul_gorevli'
    }
  ],
  3: [
    {
      id: 'K3-07', group: 'Geri & U Dönüşü', tag: 'Yasaklı Manevralar', nlTerm: 'Achteruitrijden / Keren',
      hot: true, hasException: false, signs: [{ code: 'F7', label: 'U dönüşü yasak' }],
      title: 'Geri Gitme ve U Dönüşünün Yasak Olduğu Yerler',
      rule: 'Otoyolda (G1), motorlu yolda (G3), tek yönlü yolda (C3), tünelde, hemzemin geçitte ve görüşün kısıtlı olduğu viraj/tepe üstünde geri gitmek & U dönüşü yasaktır.',
      exception: null,
      trap: 'Geri vitese aldığında zaten özel manevra yapıyorsun: yayalar dahil tüm trafiğe yol vermek zorundasın!',
      deepIntro: 'Geri gitmek her zaman son çaredir; uzun mesafe geri gitmek yerine ileriden güvenli dönüş yap.',
      deepPoints: [
        '<strong>Tek yönlü sokak:</strong> Geri vitesle geriye doğru girmek kesinlikle yasaktır.'
      ],
      fieldPhoto: '/theory/images/traffic-rules/reversing-safely.jpg',
      fieldCaption: 'Geri gitmek özel manevradır; yaya dahil herkese yol verilir.',
      quizKey: 't3_geri_u'
    },
    {
      id: 'K3-08', group: 'Moped & Snorfiets', tag: 'G11 / G12a / G13', nlTerm: 'Bromfiets / Snorfiets',
      hot: true, hasException: true, signs: [{ code: 'G11', label: 'Bisiklet yolu' }, { code: 'G12a', label: 'Moped+bisiklet yolu' }, { code: 'G13', label: 'İsteğe bağlı' }],
      title: 'Bisiklet, Moped ve Snorfiets Nerede Sürer?',
      rule: 'G11: bisiklet ve snorfiets (mavi plaka) kullanır. G12a (bisiklet + moped): bromfiets (sarı plaka) de zorunlu olarak buradan gider.',
      exception: 'Bazı şehirlerde sarı plakalı mopedler ana yoldan (rijbaan) gitmek zorundadır (C13 / G12b sonu).',
      trap: 'Elektrikli/normal bisiklet ve snorfiets’in aksine, bromfiets (moped) 30 km/s veya şehir içi ana yola inebilir — sağ şeride dikkat et!',
      deepIntro: 'Mavi plaka = snorfiets (25 km/s) · Sarı plaka = bromfiets/moped (45 km/s).',
      deepPoints: [
        '<strong>Kask zorunluluğu:</strong> Hollanda’da hem bromfiets hem snorfiets sürücüsü için kask zorunludur!'
      ],
      fieldPhoto: '/theory/images/traffic-rules/moped-path-rules.jpg',
      fieldCaption: 'G12a levhası moped ve bisikletin zorunlu ortak yolunu gösterir.',
      quizKey: 't3_moped_yer'
    },
    {
      id: 'K3-09', group: 'Özel Kullanıcılar', tag: 'Engelli Aracı & Atlı', nlTerm: 'Gehandicaptenvoertuig / Ruiter',
      hot: false, hasException: true, signs: [{ code: 'G9', label: 'At yolu' }],
      title: 'Engelli Aracı (Gehandicaptenvoertuig) ve Atlılar',
      rule: 'Engelli aracı kaldırımda (maks. 6 km/s), bisiklet yolunda veya normal yolda gidebilir. Kaldırım dışındayken "sürücü" kurallarına tabidir.',
      exception: 'Atlı (ruiter) bir "sürücü"dür — fakat yayayla yan yana yürüyen atlı yaya sayılır.',
      trap: 'Atlıların yanında korna çalma, ani hızlanma ve yakın geçme; at ürküp yola fırlayabilir!',
      deepIntro: 'Öncelikli araç sorusunda engelli aracını yoldayken gördüğünde sağdan geliyorsa yol ver.',
      deepPoints: [
        '<strong>Kaldırımda engelli aracı:</strong> Yaya kuralları (maks. 6 km/s) geçerlidir.'
      ],
      fieldPhoto: '/theory/images/traffic-rules/horse-rider-path.jpg',
      fieldCaption: 'Atlılar sürücüdür; yanlarından yavaş ve sessiz geçilir.',
      quizKey: 't3_engelli_arac'
    }
  ],
  4: [
    {
      id: 'K4-07', group: 'Kemer İstisnası', tag: 'RVV Madde 88', nlTerm: 'Gordelvrijstelling',
      hot: true, hasException: true, signs: [],
      title: 'Emniyet Kemeri & Çocuk Koltuğu İstisnaları',
      rule: 'Emniyet kemeri takma zorunluluğu her koltukta geçerlidir; yalnızca geri giderken, taksi sürücüsü/yolcu taşırken (belirli durumlarda) ve resmi tıbbi muafiyet belgesiyle istisna vardır.',
      exception: '3. çocuk arka koltuğa koltuk sığmıyorsa (iki koltuk zaten takılıysa) 3 yaş üstü çocuk orta koltukta normal kemerle oturabilir (kısa mesafe, aynı aile dışı hariç!).',
      trap: 'Hamile olmak emniyet kemeri takmama sebebi DEĞİLDİR — alt kemer karnın altından geçirilir.',
      deepIntro: 'Özel tıbbi muafiyeti (CBR/RDW onaylı) polis kontrolünde yanında bulundurmalısın.',
      deepPoints: [
        '<strong>Geri vites:</strong> Arkaya rahat bakabilmek için kemer geçici olarak çözülebilir.'
      ],
      fieldPhoto: '/theory/images/traffic-rules/seatbelt-mandatory.jpg',
      fieldCaption: 'Emniyet kemeri önde ve arkada tüm koltuklarda zorunludur.',
      quizKey: 't4_kemer_istisna'
    },
    {
      id: 'K4-08', group: 'Korna & Selektör', tag: 'RVV Madde 28', nlTerm: 'Claxon / Lichtsignaal',
      hot: true, hasException: false, signs: [],
      title: 'Korna ve Selektör Ne Zaman Kullanılır?',
      rule: 'Korna ve kısa far selektörü YALNIZCA yakın bir tehlikeyi önlemek için kullanılır.',
      exception: null,
      trap: 'Selamlaşmak, teşekkür etmek, sinirlenmek veya yeşil ışıkta öndekini acele ettirmek için korna çalmak yasaktır!',
      deepIntro: 'Gece sessiz saatlerde yerleşim içinde mümkünse sesli korna yerine kısa far uyarısı tercih edilir (tehlikeyi önlemek şartıyla).',
      deepPoints: [
        '<strong>Gereksiz gürültü:</strong> Egzoz bağırtmak veya yüksek müzikle rahatsızlık vermek de yasaktır.'
      ],
      fieldPhoto: '/theory/images/traffic-rules/horn-flash-warning.jpg',
      fieldCaption: 'Korna ve selektör yalnızca yakın bir tehlikeyi önlemek için kullanılır.',
      quizKey: 't4_korna'
    },
    {
      id: 'K4-09', group: 'Kask & Konfor', tag: 'Kask Zorunluluğu', nlTerm: 'Helmplicht',
      hot: true, hasException: true, signs: [],
      title: 'Kask Zorunluluğu (Motosiklet, Moped & Snorfiets)',
      rule: 'Motosiklet, bromfiets (sarı plaka) ve snorfiets (mavi plaka) sürücüsü ve yolcuları onaylı, çene kayışı bağlı kask takmak zorundadır.',
      exception: 'Fabrika çıkışı emniyet kemerli kapalı kabinli araçlar (ör. brommobiel) kasktan muaftır.',
      trap: 'Mavi plakalı snorfiets (25 km/s) için 2023’ten beri Hollanda genelinde kask zorunludur!',
      deepIntro: 'Kask ECE onay işaretli olmalı ve kayışı sıkıca bağlanmalıdır.',
      deepPoints: [
        '<strong>Oturma pozisyonu:</strong> Direksiyonu iki elle rahat kavrayacak, fren pedalına tam basacak mesafede otur.'
      ],
      fieldPhoto: '/theory/images/traffic-rules/helmet-obligation.jpg',
      fieldCaption: 'Motosiklet, moped ve snorfiets’te onaylı kask zorunludur.',
      quizKey: 't4_kask'
    }
  ],
  5: [
    {
      id: 'K5-08', group: 'D Serisi', tag: 'Zorunluluk Levhaları', nlTerm: 'Gebodsborden (D-serie)',
      hot: true, hasException: false, signs: [{ code: 'D1', label: 'Döner kavşak' }, { code: 'D2', label: 'Sağdan geç' }, { code: 'D4', label: 'Sadece düz' }, { code: 'D5', label: 'Sağa dön' }],
      title: 'Zorunluluk Levhaları — Mavi Daire (D Serisi)',
      rule: 'Mavi zeminli beyaz oklu yuvarlak levhalar (D serisi) mecburi yön bildirir: ok yönünden başka yöne gidemezsin.',
      exception: null,
      trap: 'D2 (aşağı sağa ok) bir engelin sağından geçme zorunluluğudur — solundan geçmek yasaktır!',
      deepIntro: 'Renk kodu: Kırmızı daire = YASAK (C), Mavi daire = ZORUNLULUK (D).',
      deepPoints: [
        '<strong>D6 / D7:</strong> Çift yönlü izin veya sadece belirtilen iki yöne dönüş mecburiyeti.'
      ],
      compare: [
        { code: 'D2', title: 'Sağdan Geç', text: 'Refüjün/engelin sağından geç.' },
        { code: 'D4', title: 'Sadece Düz', text: 'Sağa veya sola dönüş yasak.' },
        { code: 'D5', title: 'Zorunlu Dönüş', text: 'Yalnızca ok yönüne dön.' }
      ],
      quizKey: 't5_d_serisi'
    },
    {
      id: 'K5-09', group: 'J Serisi', tag: 'Uyarı Levhaları', nlTerm: 'Waarschuwingsborden (J-serie)',
      hot: true, hasException: false, signs: [{ code: 'J2', label: 'Sağa viraj' }, { code: 'J20', label: 'Kaygan yol' }, { code: 'J21', label: 'Çocuklar' }, { code: 'J31', label: 'Yan rüzgar' }],
      title: 'Uyarı Levhaları — Kırmızı Üçgen (J Serisi)',
      rule: 'Kırmızı çerçeveli beyaz üçgen levhalar (J serisi) ilerideki tehlikeye karşı uyarır; genellikle tehlikeden önce konur.',
      exception: null,
      trap: 'J serisi levhalar tek başına yasak veya öncelik vermez; hızını düşürüp dikkatini artırmanı ister.',
      deepIntro: 'J2 keskin viraj, J20 kaygan yol, J21 çocuklar, J27 büyük hayvan, J31 kuvvetli yan rüzgar.',
      deepPoints: [
        '<strong>Altındaki "200 m":</strong> Tehlike 200 metre ileride başlar.'
      ],
      quizKey: 't5_j_uyari'
    },
    {
      id: 'K5-10', group: 'Yol Çizgileri', tag: 'Markeringen', nlTerm: 'Wegmarkeringen',
      hot: true, hasException: true, signs: [],
      title: 'Yol Çizgileri Sözlüğü (Düz, Kesik, Blok, Taralı)',
      rule: 'Kesiksiz beyaz çizgi = geçme/sollama yasak. Blok çizgi = yan şeritleri ayırır (sağdan geçme mümkün!). Taralı alan (verdrijvingsvlak) = girme/park yasak.',
      exception: 'Kesik + düz birleşiminde kesik çizgi SENİN tarafındaysa üzerinden geçebilirsin.',
      trap: 'Sürekli sarı çizgi = durmak bile yasak (E2). Kesik sarı çizgi = sadece park yasak (E1).',
      deepIntro: 'Çizgiler levhalar kadar yasal güce sahiptir.',
      deepPoints: [
        '<strong>Köpekbalığı dişleri:</strong> Sürücülere yol ver (B6).',
        '<strong>Düz durma çizgisi:</strong> Işık/STOP’ta burada tamamen dur.'
      ],
      fieldPhoto: '/theory/images/traffic-signs/marking-continuous-white-line.jpg',
      fieldCaption: 'Sürekli beyaz çizgi sollamak ve şerit değiştirmek için geçilemez.',
      extraPhoto: '/theory/images/traffic-signs/marking-block-markings.jpg',
      extraCaption: 'Blok çizgili yan şeritte sağdaki araç sola göre daha hızlı ilerleyebilir.',
      quizKey: 't5_cizgi'
    },
    {
      id: 'K5-11', group: 'Trafik Işıkları', tag: 'Sinyaller', nlTerm: 'Verkeerslichten (Oranje / Pijl / 9-oog)',
      hot: true, hasException: true, signs: [],
      title: 'Sarı Işık, Yeşil Ok & Tramvay/Otobüs Işığı (9-Oog)',
      rule: 'Sabit sarı ışık = güvenli durabiliyorsan DUR! Yanıp sönen sarı = dikkat + genel kurallar/levhalar geçerli. Yeşil ok = o yönde karşı trafik durdurulmuştur.',
      exception: 'Düz yeşil ışıkta (oksus yuvarlak) sola dönerken karşıdan düz gelene yol vermek zorundasın.',
      trap: 'Siyah kutu içindeki beyaz noktalı "negen-oog" ışığı yalnızca TRAMVAY ve OTOBÜS içindir — otomobil sürücüsü için değil!',
      deepIntro: 'Yuvarlak yeşil ile oklu yeşil arasındaki fark sınavda çok sorulur.',
      deepPoints: [
        '<strong>Yeşil ok:</strong> Dönüş yolundaki herkes (yayalar dahil) kırmızıda bekler.'
      ],
      fieldPhoto: '/theory/images/traffic-signs/tram-bus-traffic-light.jpg',
      fieldCaption: '9 gözlü (negen-oog) ışık yalnızca tramvay ve toplu taşıma otobüsü içindir.',
      quizKey: 't5_isik'
    },
    {
      id: 'K5-12', group: 'Polis El İşaretleri', tag: 'Aanwijzingen', nlTerm: 'Aanwijzingen verkeersregelaar',
      hot: true, hasException: false, signs: [{ code: 'F10', label: 'DUR işareti' }],
      title: 'Polis & Görevli El İşaretleri (Dur / Geç / Yavaşla)',
      rule: 'Görevlinin yüzü veya sırtı sana dönükse DUR. Omzu/yanı sana dönükse GEÇ. Avuç içi aşağı yukarı hareket = YAVAŞLA.',
      exception: null,
      trap: 'Polis kolunu dikey yukarı kaldırdıysa kavşağı boşaltıp TÜM yönler için DUR demektir!',
      deepIntro: 'Görevli işaretleri kırmızı/yeşil ışıktan her zaman üstündür.',
      deepPoints: [
        '<strong>Stop lambası/çubuğu:</strong> Arkadaki kırmızı "STOP" ışığına uymak zorunludur.'
      ],
      fieldPhoto: '/theory/images/traffic-controllers/official-gesture-signals-overview.jpg',
      fieldCaption: 'Tüm 8 resmi trafik görevlisi hareketi özeti.',
      quizKey: 't5_polis_el'
    }
  ],
  6: [
    {
      id: 'K6-06', group: 'Kayma Kontrolü', tag: 'Slippen', nlTerm: 'Voorkomen en corrigeren van slip',
      hot: true, hasException: false, signs: [{ code: 'J20', label: 'Kaygan yol' }],
      title: 'Kayma (Savrulma) Anında Doğru Tepki',
      rule: 'Araç kaymaya başlarsa: gazdan ayağını çek, debriyaja bas (varsa), gitmek istediğin yöne bak ve direksiyonu yumuşakça o yöne çevir.',
      exception: null,
      trap: 'Kayarken panikle ani frene asılmak ve direksiyonu tersine kırmak takla/çarpma riskini büyütür!',
      deepIntro: 'ABS varsa sert frende direksiyon hakimiyetini koruyabilirsin ama yine de ani hamleden kaçın.',
      deepPoints: [
        '<strong>Önleme:</strong> Viraja girmeden önce yavaşla, viraj içinde sert fren yapma.'
      ],
      fieldPhoto: '/theory/images/driving-skills-road-safety/responding-to-skid.jpg',
      fieldCaption: 'Kayma anında bakışını güvenli çıkış yönüne çevir ve yumuşak düzelt.',
      quizKey: 't6_kayma'
    },
    {
      id: 'K6-07', group: 'Kış & Hava', tag: 'Olumsuz Hava', nlTerm: 'Winter- en slechtweeromstandigheden',
      hot: false, hasException: false, signs: [],
      title: 'Kış, Sis ve Gece Sürüşü Hazırlığı',
      rule: 'Yola çıkmadan önce TÜM camları, aynaları ve farları temizle (küçük bir delik açmak yasaktır!). Sis/karda hızı düşür ve mesafeyi 2 katına çıkar.',
      exception: null,
      trap: 'Tavanında buz/kar tabakası birikmiş araçla yola çıkmak tehlike oluşturur (WVW Madde 5).',
      deepIntro: 'Islak yapraklar, köprü üstleri ve gölgeli kesimler ilk buzlanan noktalardır.',
      deepPoints: [
        '<strong>Kış lastiği:</strong> NL’de zorunlu değil; ancak önerilen diş derinliği en az 4 mm.'
      ],
      fieldPhoto: '/theory/images/driving-skills-road-safety/winter-driving-preparation.jpg',
      fieldCaption: 'Tüm camlar, aynalar ve farlar yola çıkmadan tamamen temizlenmelidir.',
      quizKey: 't6_hava_gece'
    },
    {
      id: 'K6-08', group: 'Sıfır Emisyon', tag: 'Zero-Emissie vs Milieu', nlTerm: 'Zero-emissiezone / Ontheffing',
      hot: true, hasException: true, signs: [{ code: 'C22e', label: 'Çevre bölgesi' }],
      title: 'Milieuzone ile Sıfır Emisyon Bölgesi Farkı',
      rule: 'Milieuzone genellikle eski dizel binek araçları kısıtlar; Zero-emissiezone (sıfır emisyon) ise ticari minibüs ve kamyonların emisyonsuz (elektrik/hidrojen) olmasını şart koşar.',
      exception: 'Geçici belediye muafiyeti (ontheffing) olan özel araçlar giriş yapabilir.',
      trap: 'Girişteki levhanın altındaki beyaz ek levhada hangi araç sınıfı/emisyon kodunun yasaklandığını mutlaka oku!',
      deepIntro: 'Denetim otomatik plaka tanıma kameralarıyla (ANPR) 7/24 yapılır.',
      deepPoints: [
        '<strong>ANPR kamera:</strong> Plaka RDW emisyon veri tabanından otomatik kontrol edilir.'
      ],
      fieldPhoto: '/theory/images/speed-environmental-zones/zero-emission-zone-vans-trucks.jpg',
      fieldCaption: 'Sıfır emisyon bölgesi öncelikle ticari araç ve kamyonları kapsar.',
      quizKey: 't6_zero_em'
    }
  ],
  7: [
    {
      id: 'K7-07', group: 'Sürüş Yasağı', tag: 'WVW Madde 8', nlTerm: 'Rijverbod vs Ontzegging',
      hot: true, hasException: false, signs: [],
      title: 'Sürüş Yasağı (Rijverbod) vs Ehliyet Askısı Farkı',
      rule: 'Sürüş yasağı (rijverbod) bisiklet dahil TÜM araçları kapsar! Ehliyet askısı/el koyma ise yalnızca ehliyet gerektiren motorlu taşıtları kapsar.',
      exception: null,
      trap: 'Polis sana geçici sürüş yasağı verdiyse eve BİSİKLETLE bile gidemezsin.',
      deepIntro: 'Sürüş yasağı genelde saatlik verilir (ör. alkol etkisindeyken), ehliyet askısı ise mahkeme/savcılık kararıdır.',
      deepPoints: [
        '<strong>Alkol + uyuşturucu:</strong> Sıfır tolerans uygulanır.'
      ],
      quizKey: 't7_alkol_yasak'
    },
    {
      id: 'K7-08', group: 'İlaç & Sağlık', tag: 'Sürüş Uygunluğu', nlTerm: 'Medicijnen / Gezondheidsverklaring',
      hot: true, hasException: true, signs: [],
      title: 'Sarı Etiketli İlaçlar ve Sağlık Beyanı',
      rule: 'Sürüş yeteneğini veya dikkatini düşüren ilaç (reçeteli olsa bile!) ya da sağlık sorunuyla araç kullanamazsın.',
      exception: 'Doktor veya eczacıya danışıp prospektüsü kontrol et; bazı ilaçların yalnızca ilk haftası risklidir.',
      trap: 'Bilinen sağlık sorununu CBR Sağlık Beyanında (Gezondheidsverklaring) gizlemek ehliyet geçerliliğini etkiler.',
      deepIntro: 'Sarı etiketli ilaç kutusu mutlaka dikkat ve uyuşukluk riski demektir.',
      deepPoints: [
        '<strong>Yorgunluk:</strong> İlaçsız bile uykusuz sürüş Madde 5/8 riski doğurur.'
      ],
      quizKey: 't7_ilac'
    },
    {
      id: 'K7-09', group: 'RDW & Plaka', tag: 'Kenteken / WOK', nlTerm: 'Kenteken / WOK-status',
      hot: true, hasException: true, signs: [],
      title: 'Tescil, Plaka, Değişiklik ve WOK Statüsü',
      rule: 'Araç ruhsattaki bilgilere uymalı, orijinal ve okunaklı plaka taşımalıdır (çıkartma/kaplama yasak).',
      exception: 'Taşındığında karttaki adresi değiştirmen gerekmez; RDW belediyeden otomatik günceller.',
      trap: 'Onaysız egzoz veya ağır hasar araca WOK (trafiğe çıkış yasağı) getirebilir. Sahibi belirsiz araç çekilmeden önce maks. 2 gün tekerlek kilidiyle tutulabilir.',
      deepIntro: 'Satın aldığın aracın ruhsat ve sigortasını aynı gün üzerine alman şarttır.',
      deepPoints: [
        '<strong>Römork plakası:</strong> ≤750 kg beyaz kopya plaka, >750 kg kendi sarı plakası.'
      ],
      quizKey: 't7_plaka'
    },
    {
      id: 'K7-10', group: 'Ehliyet Kurumları', tag: 'CBR / Gemeente / RDW', nlTerm: 'Rijbewijs geldigheid',
      hot: true, hasException: true, signs: [],
      title: 'Orijinal Ehliyet, Kurumlar & 65/75 Yaş Geçerlilik',
      rule: 'Yanında orijinal, sağlam ve geçerli ehliyet bulunmalı (fotokopi geçersiz). 65 yaş altında B ehliyeti 10 yıl, 75+ yaşta her yenileme 5 yıl + sağlık muayenesi.',
      exception: 'B veya A ehliyeti aldığında AM (moped) kategorisi otomatik eklenir.',
      trap: 'Sınavı CBR yapar, belgeyi belediye (gemeente) verir, sicili RDW tutar. Çalıntı bildirilen eski kart sonradan bulunsa bile geçersizdir!',
      deepIntro: '5 yılda iki kez 1,3 ‰ (570 µg/l) üstü alkol cezası ehliyeti geçersiz kılabilir.',
      deepPoints: [
        '<strong>İsim/cinsiyet değişimi:</strong> Yeni ehliyet çıkarılması gerekir.'
      ],
      quizKey: 't7_ehliyet_bul'
    },
    {
      id: 'K7-11', group: 'Sınav Yapısı', tag: 'CBR Teori Sınavı', nlTerm: 'Autotheorie-examen (50/30/44)',
      hot: true, hasException: false, signs: [],
      title: 'CBR B Teori Sınavı Yapısı & Geçerlilik',
      rule: 'Sınav 50 sorudan oluşur, süre 30 dakikadır, geçmek için en az 44 doğru gerekir ve sonuç anında açıklanır.',
      exception: null,
      trap: '1 Ekim 2026’dan itibaren ADAS sorularının içeriği güncellenmiştir (soru sayısı değişmedi!).',
      deepIntro: 'Geçtiğin teori sınavı 1,5 yıl (18 ay) geçerlidir.',
      deepPoints: [
        '<strong>Ek süre:</strong> Bireysel/okumalı sınavlarda CBR üzerinden ek süre talep edilebilir.'
      ],
      quizKey: 't7_ehliyet_sure'
    }
  ],
  8: [
    {
      id: 'K8-06', group: 'ADAS Detay', tag: '1 Ekim 2026 Güncel', nlTerm: 'ACC / LKA / AEB / ISA / ABS / ESP',
      hot: true, hasException: true, signs: [],
      title: 'ADAS Sistemleri Yan Yana (ABS, ESP, ACC, LKA, AEB, ISA)',
      rule: 'ABS = frende direksiyon kontrolü. ESP = savrulmayı önleme. ACC = mesafeyi koruyan hız sabitleyici. LKA = şeritte tutma. AEB = acil fren desteği. ISA = hız uyarısı.',
      exception: 'Sis, kar, çamur, kirli sensör ve silik çizgiler tüm ADAS sistemlerini yanıltabilir!',
      trap: 'Hiçbir sürüş destek sistemi sürücünün yasal sorumluluğunu devralmaz; geçici hız levhasını ISA kaçırabilir!',
      deepIntro: '1 Ekim 2026 güncellemesinde CBR, sistemlerin SINIRLARINI ve sürücü sorumluluğunu özellikle sorgular.',
      deepPoints: [
        '<strong>ACC:</strong> Duran trafiğe yaklaşırken her zaman tek başına duramayabilir.',
        '<strong>LKA:</strong> Sinyal vermeden şerit değiştirirsen direksiyonu geri itebilir.'
      ],
      quizKey: 't8_adas_detay'
    },
    {
      id: 'K8-07', group: 'Görüş & Cam', tag: 'Cam & Silecek', nlTerm: 'Ruiten / Ruitenwissers',
      hot: false, hasException: false, signs: [],
      title: 'Camlar, Silecekler, Buğu & Temiz Görüş',
      rule: 'Ön cam, yan ön camlar ve aynalar net görüş sağlamalıdır; çatlak/buğu/kir görüşü bozamaz.',
      exception: null,
      trap: 'Ön cama renkli film veya koyu güneşlik şerit çekerek görüş alanını daraltmak yasaktır.',
      deepIntro: 'Kışın sadece direksiyon hizasında küçük bir delik açarak sürmek ciddi tehlike/ceza sebebidir.',
      deepPoints: [
        '<strong>Silecek suyu:</strong> Kışın donmayı önleyen antifrizli cam suyu kullan.'
      ],
      quizKey: 't8_gorus_cam'
    },
    {
      id: 'K8-08', group: 'Römork Bağlantı', tag: 'Kopma Kablosu', nlTerm: 'Losbreekreminrichting / Hulpkoppeling',
      hot: true, hasException: true, signs: [],
      title: 'Römork Bağlantısı ve Güvenlik (Kopma) Kablosu',
      rule: 'Frenli römorkta (>750 kg genelde) ince kopma fren kablosu (losbreekreminrichting) araçtaki sabit halkaya (veya özel kancaya) bağlanır.',
      exception: 'Frensiz hafif römorklarda (≤750 kg) yardımcı güvenlik kablosu (hulpkoppeling) kullanılır.',
      trap: 'Kabloyu gevşekçe çeki demiri topuzunun etrafına dolamak yanlış ve tehlikelidir — ayrılırsa römorkla birlikte fırlar!',
      deepIntro: 'Bağlantıdan sonra aydınlatma, sinyal ve fren lambalarının çalıştığını mutlaka test et.',
      deepPoints: [
        '<strong>El freni & lastik:</strong> Yola çıkmadan römork el frenini indir ve lastik basıncını kontrol et.'
      ],
      quizKey: 't8_romork_bag'
    }
  ],
  9: [
    {
      id: 'K9-05', group: 'Kapı & Otobüs', tag: 'Şehir İçi Risk', nlTerm: 'Portier / Uitstappende passagiers',
      hot: true, hasException: false, signs: [],
      title: 'Park Halindeki Araç Kapısı & Otobüs Arkası Riski',
      rule: 'Park etmiş araçların hemen yanından geçerken aniden açılabilecek bir kapı veya araçların arasından fırlayacak bir yaya için kapı mesafesi bırak ve gazı bırak.',
      exception: null,
      trap: 'Durmuş otobüs veya tramvayın hemen önünden/arkasından geçen yolcu görüşünü tamamen kapatır!',
      deepIntro: 'Hollanda’da bisikletlilerin kapıya çarpması (dooring) en yaygın kazalardandır — kapıyı sağ elle açma alışkanlığı (Dutch Reach) hayat kurtarır.',
      deepPoints: [
        '<strong>Tepki:</strong> Belirsiz riskte gazı bırak, kapı açılırken veya yaya belirirse fren yap.'
      ],
      quizKey: 't9_kapi_otobus'
    },
    {
      id: 'K9-06', group: 'Kamyon & Rüzgar', tag: 'Kör Nokta', nlTerm: 'Vrachtwagen dode hoek / Zijwind',
      hot: true, hasException: false, signs: [{ code: 'J31', label: 'Yan rüzgar' }],
      title: 'Büyük Araç (Kamyon) Kör Noktası & Yan Rüzgar',
      rule: 'Kamyonun özellikle sağ tarafındaki ve hemen önündeki kör noktada asla bekleme; sollarken yanında uzun süre kalma.',
      exception: null,
      trap: 'Kamyonu geçerken veya köprü çıkışında ani yan rüzgar aracı şeritten savurabilir — iki elle sıkı tut!',
      deepIntro: 'Kamyon aynasında şoförün yüzünü göremiyorsan o da seni görmüyordur.',
      deepPoints: [
        '<strong>Dönüşte:</strong> Sağa dönecek kamyonun sağından kesinlikle geçme.'
      ],
      quizKey: 't9_kamyon_kor'
    }
  ]
};

let added = 0;
for (const topic of data.topics) {
  const extras = ADD[topic.id] || [];
  const ids = new Set(topic.cards.map((c) => c.id));
  for (const card of extras) {
    if (!ids.has(card.id)) {
      topic.cards.push(card);
      ids.add(card.id);
      added++;
    }
  }
}

const total = data.topics.reduce((a, t) => a + t.cards.length, 0);
fs.writeFileSync(T_FILE, JSON.stringify(data, null, 2), 'utf8');
console.log(`EXPANDED +${added} CARDS -> TOTAL ${data.topics.length} TOPICS / ${total} CARDS`);
