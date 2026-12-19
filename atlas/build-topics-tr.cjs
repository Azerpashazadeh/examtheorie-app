#!/usr/bin/env node
'use strict';

/**
 * Generates examtheorie-app/atlas/data/topics-tr.json
 * All 9 official CBR B theory topics (including 1 Oct 2026 ADAS update).
 * Future languages reuse the exact same schema: topics-{lang}.json.
 */

const fs = require('fs');
const path = require('path');

const OUT_FILE = path.resolve(__dirname, 'data', 'topics-tr.json');
fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });

const TOPICS = [
  {
    id: 1,
    slug: 'yolun-kullanimi',
    short: 'Yolun Kullanımı',
    title: 'Yolun Kullanımı',
    nlTitle: 'Gebruik van de weg',
    free: true,
    color: '#0070f3',
    classicHref: '/theory/tr/traffic-rules',
    desc: 'Şerit seçimi, sağdan sürüş, sollama, hız sınırları, durma ve park kuralları.',
    numbers: [
      ['50 km/s', 'Yerleşim yeri içi varsayılan hız', 'Başka levha yoksa (H1 sonrası)'],
      ['80 km/s', 'Yerleşim yeri dışı normal yol', 'Yeşil çizgi: 100 km/s olabilir'],
      ['100 / 130 km/s', 'Otoyol (G1) gündüz / gece hızı', '06:00–19:00 arası 100 km/s (levhaya bak!)'],
      ['5 metre', 'Kavşak & yaya geçidi park yasağı', 'Sadece park değil, köşede bekleme de riskli'],
      ['30 km/s', 'Hız bölgesi (Zone) yaygın limiti', 'Einde Zone levhasına kadar devam eder']
    ],
    cards: [
      {
        id: 'K1-01', group: 'Konum & Şerit', tag: 'Sağdan Sürüş', nlTerm: 'Plaats op de weg / Rechts houden',
        hot: true, hasException: true, signs: [{ code: 'D2', label: 'Sağdan geç' }],
        title: 'Yolun Sağında Kalma & Şerit Disiplini',
        rule: 'Otomobil sürücüsü mümkün olduğunca yolun sağ tarafını kullanır; çok şeritli yollarda gereksiz yere sol veya orta şeritte ilerleyemez.',
        exception: 'Döner kavşak öncesinde, yoğun trafikte (file) veya dönüş için yön seçerken uygun şeride önceden geçebilirsin.',
        trap: 'Bisiklet sembollü KESİKLİ bisiklet şeridine (fietsstrook) engel olmadan girebilirsin; ama KESİKSİZ çizgili bisiklet şeridine girmek ve durmak yasaktır!',
        deepIntro: 'Hollanda’da en sık yapılan hatalardan biri "orta şeritte rahat gitmek"tir. Sol şeritler yalnızca sollama ve yoğunluk içindir.',
        deepPoints: [
          '<strong>Kesintisiz beyaz çizgi:</strong> Şerit değiştirmek ve üzerinden geçmek yasaktır.',
          '<strong>Kesik + kesintisiz çizgi:</strong> Kesik çizgi senin tarafındaysa geçebilirsin; kesintisiz senin tarafındaysa yasak.',
          '<strong>Bisiklet şeridi ayrımı:</strong> Kesik çizgili şeridi kullanabilirsin (park/duraklama yasak!), düz çizgiliye asla girme.'
        ],
        fieldPhoto: '/theory/images/traffic-rules/keep-right-rule.jpg',
        fieldCaption: 'Gereksiz yere sol veya orta şeritte kalma; sağ şerit boşsa sağa geç.',
        quizKey: 't1_konum'
      },
      {
        id: 'K1-02', group: 'Sollama', tag: 'RVV Madde 11 • Sollama', nlTerm: 'Inhalen (Links / Rechts)',
        hot: true, hasException: true, signs: [{ code: 'F1', label: 'Sollama yasağı' }],
        title: 'Sollama Kuralları & Sağdan Sollama İstisnaları',
        rule: 'Sollama kural olarak SOLDAN yapılır; sollama öncesinde ayna + kör nokta kontrolü ve sinyal zorunludur.',
        exception: 'Sağdan sollama yalnızca 4 durumda serbesttir: 1) Blok çizgili şerit sağında, 2) Yoğun trafik (file), 3) Sola dönecek aracı sağdan geçme, 4) Döner kavşak içinde.',
        trap: 'Yaya geçidi (zebra) önünde veya üzerinde, kesintisiz çizgide ve kör tepe/virajda sollama yapmak kesinlikle yasaktır. Tramvay ise sağda yer varsa sağdan da sollanabilir.',
        deepIntro: 'Bir araç sola dönüş sinyali verip sola yanaştıysa sağdan geçmek serbesttir; ama sadece bu yüzden "normal yolda sağdan sollama serbest" sanma!',
        deepPoints: [
          '<strong>F1 (Sollama yasağı):</strong> Yalnızca motorlu taşıtları sollamayı yasaklar; bisiklet/mopedi güvenli mesafeyle geçebilirsin.',
          '<strong>Önündeki araç sağdan solluyorsa:</strong> Trafik polisi gibi hızlanıp engelleme; güvenliğini koru (WVW Madde 5).',
          '<strong>Sollama sonrası:</strong> Sol şeritte oyalanma, güvenli boşluk oluşunca sağa dön.'
        ],
        fieldPhoto: '/theory/images/traffic-rules/overtake-on-left.jpg',
        fieldCaption: 'Standart sollama daima soldan yapılır; kör noktayı kontrol etmeyi unutma.',
        quizKey: 't1_sollama'
      },
      {
        id: 'K1-03', group: 'Azami Hız', tag: 'Hız Limitleri', nlTerm: 'Maximumsnelheid (50/80/100/130)',
        hot: true, hasException: true, signs: [{ code: 'A1', label: 'Azami hız' }, { code: 'H1', label: 'Şehir girişi' }],
        title: 'Hollanda Standart Hız Sınırları',
        rule: 'Başka levha yoksa: Erf 15 · Şehir içi 50 · Şehir dışı normal yol 80 · Autoweg (G3) 100 · Otoyol (G1) gündüz 100 / gece 130 km/s.',
        exception: 'Şehir dışı yolda iki beyaz çizgi arasında YEŞİL çizgi varsa bu yolun aksine levha yoksa 100 km/s (autoweg) olduğunu gösterir.',
        trap: 'Römorklu araçta (≤ 3.500 kg toplam) otoyolda ve motorlu yolda en fazla 90 km/s hızla gidebilirsin — 100/130 levhası olsa bile!',
        deepIntro: 'Hız sınırını hatırlamıyorsan yol çizgisine bak: yeşil orta çizgi = 100 km/s autoweg, çift beyaz çizgi = 80 km/s şehir dışı.',
        deepPoints: [
          '<strong>06:00–19:00 otoyol:</strong> Hollanda’da genel gündüz sınırı 100 km/s’dir.',
          '<strong>19:00–06:00 otoyol:</strong> Aksini gösteren levha yoksa 130 km/s.',
          '<strong>Römork kuralı:</strong> Römork/karavan çekiyorsan G1 ve G3’te azami 90 km/s.'
        ],
        fieldPhoto: '/theory/images/traffic-signs/speed-limit-road-marking.jpg',
        fieldCaption: 'Yol çizgileri ve levhalar birlikte hız sınırını netleştirir.',
        quizKey: 't1_hiz_genel'
      },
      {
        id: 'K1-04', group: 'Park & Durma', tag: '5 Metre Kuralı', nlTerm: 'Parkeren en stilstaan',
        hot: true, hasException: true, signs: [{ code: 'E1', label: 'Park yasak' }, { code: 'E2', label: 'Durmak yasak' }, { code: 'E10', label: 'Mavi bölge' }],
        title: 'Durma & Park Etme Yasakları (5 Metre)',
        rule: 'Kavşaktan, yaya geçidinden ve demiryolundan 5 metre içinde PARK yasaktır. Ayrıca yaya geçidi üzerinde, bisiklet şeridinde, otobüs durağında (damalı çizgi) ve sarı sürekli çizgide DURMAK bile yasaktır.',
        exception: 'Mavi park bölgesinde (E10) yalnızca mavi çizgili alanlarda, mavi park diskini varış saatini bir sonraki yarım saate yuvarlayarak koyarsan park edebilirsin.',
        trap: 'Tünel içinde ve kavşak ortasında gönüllü durmak kesinlikle yasaktır. Otobüs durağı çizgilerinde durmak yasaktır ama hemen yolcu indirmek/bindirmek serbesttir!',
        deepIntro: 'Park (aracı bırakma) ile durma (hemen yolcu indir/bindir veya hızlı yük/boşalt) farkı sınavda onlarca soruda karşına çıkar.',
        deepPoints: [
          '<strong>Durmak (stilstaan) yasak yerler:</strong> Yaya geçidi üzeri, tünel, kavşak, bisiklet şeridi, sürekli sarı çizgi, E2 levhası.',
          '<strong>Yalnızca park yasak yerler:</strong> Kavşağa 5 m, araç giriş-çıkışı önü (uitrit), kesik sarı çizgi, E1 levhası, otobüs durağı (indirme/bindirme ✓).',
          '<strong>Park diski (E10):</strong> Saat 14:10’da geldiysen diski 14:30’a ayarla!'
        ],
        fieldPhoto: '/theory/images/traffic-rules/parking-disc-blue-zone.jpg',
        fieldCaption: 'Mavi çizgili bölgede (E10) mavi park diski zorunludur.',
        quizKey: 't1_park_durma'
      },
      {
        id: 'K1-05', group: 'Bisiklet & Şerit', tag: 'Bisiklet Şeridi / Yolu', nlTerm: 'Fietsstrook / Fietspad',
        hot: true, hasException: true, signs: [{ code: 'G11', label: 'Zorunlu bisiklet yolu' }],
        title: 'Bisiklet Yolu vs Bisiklet Şeridi Ayrımı',
        rule: 'G11 mavi yuvarlak levhalı zorunlu bisiklet yoluna (fietspad) otomobil giremez. Kesik çizgili bisiklet şeridi ise ana yolun parçasıdır.',
        exception: 'Sürücü yalnızca dönüş hazırlığında veya acil kaçışta kesik çizgili şeride geçebilir; bisikletlileri asla sıkıştırma.',
        trap: 'Bir bisiklet şeridinde HER ZAMAN bisiklet sembolü bulunmak zorunda değildir — ancak sembol yoksa yasal "bisiklet şeridi" sayılmaz, sadece öneri şerididir (suggestiestrook)!',
        deepIntro: 'Bu ince fark Hollanda CBR sınavının klasik favorisidir: Sembol varsa = gerçek fietsstrook; sembol yoksa = suggestiestrook (üzerinde durmak bile farklı değerlendirilir).',
        deepPoints: [
          '<strong>Sembol + kesik çizgi:</strong> Kullanılabilir ama park/duraklama yasak.',
          '<strong>Sembol + düz çizgi:</strong> Girmek, üzerinden geçmek ve durmak tamamen yasak.',
          '<strong>Sembol yok (kırmızı asfalt):</strong> Öneri şeridi (suggestiestrook).'
        ],
        fieldPhoto: '/theory/images/traffic-rules/solid-bike-lane-no-entry.jpg',
        fieldCaption: 'Bisiklet sembollü düz çizgili şeride otomobil giremez ve park edemez.',
        quizKey: 't1_bisiklet_serit'
      }
    ]
  },
  {
    id: 2,
    slug: 'gecis-hakki',
    short: 'Geçiş Hakkı',
    title: 'Geçiş Hakkı ve Yol Verme',
    nlTitle: 'Voorrang en voor laten gaan',
    free: false,
    color: '#15803d',
    classicHref: '/theory/tr/traffic-rules',
    desc: 'Eşdeğer kavşak, dönüşte yaya, tramvay önceliği, döner kavşak, özel manevra ve acil araçlar.',
    numbers: [
      ['1. Polis / Görevli', 'En üst öncelik basamağı', 'Işık ve levhaları geçersiz kılar'],
      ['2. Trafik Işığı', 'Çalışıyorsa B6/B7’yi ezer', 'Arızalıysa levhalara dönülür'],
      ['90° Yaya', 'Zebra yoksa önceliği YOK', 'Aynı yolda dönüşte ise VAR'],
      ['Mavi + Siren', 'Acil araç öncelik şartı', 'Sadece mavi ışık yeterli değil']
    ],
    cards: [
      {
        id: 'K2-01', group: 'Eşdeğer Kavşak', tag: 'RVV Madde 15', nlTerm: 'Rechts gaat voor',
        hot: true, hasException: true, signs: [{ code: 'J8', label: 'Eşdeğer kavşak' }],
        title: 'Eşdeğer Kavşakta Sağdan Gelene Yol Ver',
        rule: 'Levha, ışık veya köpekbalığı dişi yoksa sağdan gelen TÜM SÜRÜCÜLERE (bisiklet, moped, at arabası dahil) yol verirsin.',
        exception: 'Sağdan gelen YAYA "sürücü" değildir. Toprak yoldan (onverharde weg) asfalt yola çıkan sürücü de öncelikli değildir.',
        trap: 'Tramvay eşdeğer kavşakta sağdan da soldan da gelse diğer tüm sürücülerden önce geçer!',
        deepIntro: 'Öncelik kuralı aracın büyüklüğüne değil "sürücü" olup olmadığına bakar. Bisikletli otomobille eşit haklı sürücüdür.',
        deepPoints: [
          '<strong>Sürücü sayılanlar:</strong> Otomobil, bisiklet, moped, motosiklet, traktör, atlı araba.',
          '<strong>Toprak/çakıl yol:</strong> Asfalt yoldakilere her zaman yol verir.'
        ],
        fieldPhoto: '/theory/images/traffic-rules/give-way-to-right.jpg',
        fieldCaption: 'Levha olmayan eşdeğer kavşakta sağdan gelen tüm sürücüler önceliklidir.',
        quizKey: 't2_sagdan'
      },
      {
        id: 'K2-02', group: 'Yaya & Dönüş', tag: 'RVV Madde 18 & 49', nlTerm: 'Rechtdoor op dezelfde weg / Zebra',
        hot: true, hasException: true, signs: [{ code: 'L2', label: 'Yaya geçidi' }],
        title: 'Dönüşte Yayalara Yol Verme & Zebra Geçidi',
        rule: 'Dönüş yaparken AYNI YOLDA düz giden herkese (yaya dahil) yol verirsin. Zebrada (L2) geçen veya geçmek üzere bekleyen yayaya her zaman durursun.',
        exception: 'Zebra YOKSA ve yaya yolunu 90° dik keserek geçiyorsa yasal olarak yol vermek zorunda değilsin.',
        trap: 'Yaya geçidi önünde ve üzerinde araç sollamak kesinlikle yasaktır!',
        deepIntro: 'Bu kuralın 3D anlatım videosu hazırlandı; siteye R2 bağlantısıyla eklenecek.',
        deepPoints: [
          '<strong>Yeşil ışıkta dönüş:</strong> Döndüğün yoldaki yayaya da yeşil yanıyorsa yayaya yol ver.',
          '<strong>Otobüs/tramvay durağı:</strong> Orta adası olmayan duraktan inen yolculara yol ver.'
        ],
        fieldPhoto: '/theory/images/traffic-rules/pedestrian-crossing-priority.jpg',
        fieldCaption: 'Zebra geçidinde geçmekte olan veya bekleyen yayaya yol verilir.',
        extraPhoto: '/theory/images/traffic-rules/give-way-when-turning.jpg',
        extraCaption: 'Dönüşte aynı yolda düz ilerleyen yayalara da öncelik ver.',
        videoNote: '9:16 3D video hazır (R2’ye yüklenince doğrudan burada oynatılacak).',
        quizKey: 't2_yaya'
      },
      {
        id: 'K2-03', group: 'Tramvay', tag: 'Tramvay İstisnaları', nlTerm: 'Tram heeft voorrang (tenzij...)',
        hot: true, hasException: true, signs: [{ code: 'B6', label: 'Yol ver' }],
        title: 'Tramvay Önceliği ve İstisna Durumlar',
        rule: 'Eşdeğer kavşakta tramvay yönüne bakılmaksızın tüm sürücülerden önce geçer.',
        exception: 'Tramvay B6/B7 levhasına, kırmızı ışığa, polis talimatına, sirenli acil araca ve askeri konvoy/cenaze kortejine uymak zorundadır!',
        trap: '"Tramvay her zaman önceliklidir" cümlesi YANLIŞTIR! Orta adası olmayan durakta tramvaydan inen yolculara yol ver.',
        deepIntro: 'Ağır raylı araç olduğu için eşdeğer kavşaklarda ayrıcalıklıdır ama trafik işaretlerinin üstünde değildir.',
        deepPoints: [
          '<strong>Depodan çıkış / özel manevra:</strong> Tramvay özel manevra yaparken öncelikli değildir.',
          '<strong>İnen yolcular:</strong> Orta ada yoksa tüm sürücüler bekler.'
        ],
        fieldPhoto: '/theory/images/traffic-rules/tram-bus-passengers-boarding.jpg',
        fieldCaption: 'Orta adasız tramvay durağında inen ve binen yolculara yol verilir.',
        videoNote: '9:16 3D tramvay videosu hazır (R2 bağlantısı sonrası aktif olacak).',
        quizKey: 't2_tramvay'
      },
      {
        id: 'K2-04', group: 'Döner Kavşak', tag: 'D1 • Rotonde', nlTerm: 'Rotonde (Voorrang & Richting)',
        hot: true, hasException: true, signs: [{ code: 'D1', label: 'Döner kavşak' }, { code: 'B6', label: 'Yol ver' }],
        title: 'Döner Kavşak (Rotonde) Öncelik & Sinyal',
        rule: 'Girişte B6 ve köpekbalığı dişleri varsa kavşak İÇİNDEKİ sürücüler önceliklidir. Çıkarken sağa sinyal vermek zorunludur.',
        exception: 'Köpekbalığı dişi YOKSA sağdan gelen önceliği uygulanır — kavşak içindeki araç girene yol verir.',
        trap: 'Tek şeritli döner kavşağa girerken sola sinyal verme zorunluluğun yoktur; çıkıştan bir önceki çıkışı geçer geçmez sağa sinyal yak!',
        deepIntro: 'Bisiklet yolu etrafı dönüyorsa köpekbalığı dişlerinin bisikletliye mi sana mı dönük olduğuna mutlaka dikkat et.',
        deepPoints: [
          '<strong>Şerit seçimi:</strong> Hemen sağa çıkacaksan sağ; düz/sola devam edeceksen iç şeridi seçebilirsin.'
        ],
        fieldPhoto: '/theory/images/traffic-rules/roundabout-priority.jpg',
        fieldCaption: 'Köpekbalığı dişi varsa döner kavşak içindeki araç/bisiklet önceliklidir.',
        extraPhoto: '/theory/images/traffic-rules/roundabout-signalling.jpg',
        extraCaption: 'Çıkacağın çıkıştan hemen önce sağa dönüş sinyali ver.',
        videoNote: '9:16 3D rotonde videosu hazır (R2 bağlantısı sonrası aktif olacak).',
        quizKey: 't2_rotonde'
      },
      {
        id: 'K2-05', group: 'Özel Manevra', tag: 'RVV Madde 54', nlTerm: 'Bijzondere manoeuvre / Uitrit',
        hot: true, hasException: true, signs: [{ code: 'G7', label: 'Erf çıkışı' }],
        title: 'Özel Manevralar & Çıkış (Uitrit) Kuralı',
        rule: 'Uitrit/Erf çıkışı, parktan kalkış, geri gitme, U dönüşü ve şerit değiştirme özel manevradır: YAYALAR dahil TÜM trafiğe yol ver.',
        exception: 'Yerleşim yeri içinde sinyal verip duraktan kalkış yapan belediye otobüsüne yol verilmelidir.',
        trap: 'Sinyal yakmak öncelik hakkı vermez; yalnızca niyetini bildirir.',
        deepIntro: 'Tekerleklerin bir "çıkış / şerit değiştirme / geri vites" hareketi yapıyorsa en alt öncelik basamağındasın.',
        deepPoints: [
          '<strong>Çıkışlar:</strong> Garaj, benzin istasyonu, park alanı ve G7 Erf çıkışı aynı kurala tabidir.'
        ],
        fieldPhoto: '/theory/images/traffic-rules/special-manoeuvre-yield.jpg',
        fieldCaption: 'Özel manevra sırasında yayalar dahil tüm trafik kullanıcılarına yol ver.',
        quizKey: 't2_manevra'
      },
      {
        id: 'K2-06', group: 'Acil Araç', tag: 'Voorrangsvoertuig', nlTerm: 'Blauw zwaailicht + sirene',
        hot: true, hasException: true, signs: [{ code: 'J37', label: 'Dikkat' }],
        title: 'Öncelikli Acil Araçlara Yol Verme',
        rule: 'Aracın yasal öncelikli araç sayılması için mavi tepe ışığı VE sireninin İKİSİNİN BİRLİKTE çalışması şarttır.',
        exception: 'Sadece mavi ışık yanıyorsa (siren kapalıysa) yasal olarak öncelikli değildir.',
        trap: 'Ambulansa yol açacağım diye kırmızı ışıkta kavşak ortasına fırlayıp kaza riski yaratma; güvenli şekilde kenara çekil.',
        deepIntro: 'Sarı/turuncu veya yeşil çakar lambalar yalnızca uyarıdır; geçiş önceliği sağlamaz.',
        deepPoints: [
          '<strong>Doğru davranış:</strong> Hızla panik yapmadan güvenli boşluk ve geçiş koridoru oluştur.'
        ],
        fieldPhoto: '/theory/images/traffic-rules/priority-vehicle-make-way.jpg',
        fieldCaption: 'Mavi ışık ve siren birlikte açıkken acil araca yol verilir.',
        quizKey: 't2_acil'
      },
      {
        id: 'K2-07', group: 'Konvoy & Cenaze', tag: 'Kortej Kuralı', nlTerm: 'Militaire colonne / Rouwstoet',
        hot: true, hasException: true, signs: [{ code: 'J37', label: 'Kortej uyarısı' }],
        title: 'Askeri Konvoy ve Cenaze Kortejini Bölme Yasağı',
        rule: 'İlk aracı kavşağa GİRMİŞ askeri konvoyu veya resmi bayraklı cenaze kortejini araya girerek bölemezsin.',
        exception: 'İlk araç henüz kavşağa GİRMEDİYSE normal öncelik kuralları geçerlidir.',
        trap: 'Askeri konvoy: 1. araçta 2 mavi bayrak, orta araçlarda 1 mavi, son araçta 1 yeşil bayrak. Cenaze: siyah/beyaz bayrak.',
        deepIntro: 'Kortej tek bir uzun araç gibi düşünülür; ortasına girmek yasaktır.',
        deepPoints: [
          '<strong>Yeşil ışık yanıyor olsa bile:</strong> Kavşak içinde akan kortej bitene kadar bekle.'
        ],
        fieldPhoto: '/theory/images/traffic-rules/do-not-cut-convoy.jpg',
        fieldCaption: 'İlk aracı kavşağa girmiş konvoyun veya cenaze kortejinin arasına girilmez.',
        quizKey: 't2_konvoy'
      },
      {
        id: 'K2-08', group: 'Kavşak Blokajı', tag: 'RVV Madde 14', nlTerm: 'Kruising niet blokkeren',
        hot: true, hasException: false, signs: [{ code: 'B1', label: 'Öncelikli yol' }],
        title: 'Yeşil Işıkta Bile Kavşağı Tıkama Yasağı',
        rule: 'Yeşil ışık yansa bile çıkış doluysa kavşağa, yaya geçidine veya hemzemin geçide girip ortada duramazsın.',
        exception: null,
        trap: 'Aynı kural bisiklet geçitleri ve demiryolu rayları için de geçerlidir.',
        deepIntro: 'Çıkışta aracının tamamı sığacak yer yoksa giriş çizgisinin gerisinde bekle.',
        deepPoints: [
          '<strong>Acil durum:</strong> Tıkalı kavşak ambulans ve itfaiyenin geçişini de kilitler.'
        ],
        fieldPhoto: '/theory/images/traffic-rules/do-not-block-intersection.jpg',
        fieldCaption: 'Ön taraf doluysa yeşil ışıkta bile kavşak ortasına girme.',
        quizKey: 't2_kavsak_tika'
      }
    ]
  },
  {
    id: 3,
    slug: 'ozel-yollar',
    short: 'Özel Yollar & Manevra',
    title: 'Özel Yollar, Bölümler ve Manevralar',
    nlTitle: 'Bijzondere wegen, weggedeelten & manoeuvres',
    free: false,
    color: '#0891b2',
    classicHref: '/theory/tr/traffic-rules',
    desc: 'Otoyol (G1), motorlu yol (G3), Erf (G7), hemzemin geçit, tünel ve belediye otobüsü kuralları.',
    numbers: [
      ['60 km/s', 'Otoyol (G1) min. araç kapasitesi', 'Yasal olarak bu hıza ulaşabilmeli'],
      ['50 km/s', 'Autoweg (G3) min. araç kapasitesi', 'Bisiklet, moped ve traktör giremez'],
      ['15 km/s', 'Erf (G7) yürüme hızı sınırı', 'Park yalnızca P işaretli ceplerde'],
      ['90 km/s', 'Römorklu araç otoyol üst sınırı', 'Toplam ≤ 3.500 kg için']
    ],
    cards: [
      {
        id: 'K3-01', group: 'Otoyol', tag: 'G1 • Autosnelweg', nlTerm: 'Autosnelweg (60+ km/u)',
        hot: true, hasException: true, signs: [{ code: 'G1', label: 'Otoyol' }, { code: 'G2', label: 'Otoyol sonu' }],
        title: 'Otoyol (G1) Giriş Şartları & Banket Yasağı',
        rule: 'Otoyola yasal olarak en az 60 km/s ulaşabilen motorlu araçlar girebilir. Durmak, bankette beklemek, geri gitmek ve U dönüşü yasaktır.',
        exception: 'Yalnızca arıza veya acil durumda dörtlü flaşörle bankette (vluchtstrook) durulabilir.',
        trap: 'Hızlanma şeridinde (invoegstrook) trafiğin hızına ulaşmadan yavaşça şeride dalma! Geri gitmek veya kaçırdığın çıkışa dönmek ağır suçtur.',
        deepIntro: 'Çift şerit + köprü simgesi otoyolu (G1) temsil eder.',
        deepPoints: [
          '<strong>Katılım (Invoegen):</strong> Hızlanma şeridinde mümkün olduğunca trafik hızına uyum sağla.',
          '<strong>Arıza:</strong> Mümkünse çıkışa veya acil cebe kadar sür; yolcular bariyer arkasına geçsin.'
        ],
        fieldPhoto: '/theory/images/traffic-rules/motorway-rules.jpg',
        fieldCaption: 'Otoyolda bankette beklemek, geri gitmek ve U dönüşü yapmak kesinlikle yasaktır.',
        quizKey: 't3_otoyol'
      },
      {
        id: 'K3-02', group: 'Motorlu Yol', tag: 'G3 • Autoweg', nlTerm: 'Autoweg (50+ km/u)',
        hot: true, hasException: true, signs: [{ code: 'G3', label: 'Motorlu yol' }, { code: 'G4', label: 'Autoweg sonu' }],
        title: 'Motorlu Yol (Autoweg / G3) Farkı',
        rule: 'Autoweg’e en az 50 km/s yapabilen araçlar girebilir; aksi levha yoksa üst sınır 100 km/s’dir.',
        exception: 'G1 otoyoldan farklı olarak bazı autoweg’lerde karşı trafik aynı yolda akar ve hemzemin kavşak bulunabilir.',
        trap: 'Traktör, moped, bisiklet ve yaya G1’e de G3’e de asla giremez.',
        deepIntro: 'Mavi kare içinde tek otomobil = G3 (Autoweg / 50+ km/s).',
        deepPoints: [
          '<strong>Yeşil orta çizgi:</strong> Bir yolda orta çizgiler arasında yeşil şerit varsa bu 100 km/s autoweg işaretidir.'
        ],
        fieldPhoto: '/theory/images/traffic-rules/expressway-sign-g3.jpg',
        fieldCaption: 'G3 motorlu yolda giriş eşiği 50 km/s, standart üst sınır 100 km/s’dir.',
        quizKey: 't3_autoweg'
      },
      {
        id: 'K3-03', group: 'Erf / Yaşam Alanı', tag: 'G7 • 15 km/s', nlTerm: 'Erf / Woonerf (Stapvoets)',
        hot: true, hasException: true, signs: [{ code: 'G7', label: 'Erf başlangıcı' }, { code: 'G8', label: 'Erf sonu' }],
        title: 'Erf (Yerleşim Alanı) Kuralları',
        rule: 'Erf içinde azami hız yürüme hızıdır (15 km/s). Yayalar yolun tamamını kullanabilir, çocuklar oynayabilir.',
        exception: 'Park YALNIZCA "P" işaretli veya çizgili park yerlerinde serbesttir — kaldırım kenarına park edilemez.',
        trap: 'Erf’ten (G8) çıkarken yaya ve bisikletliler dahil herkese yol vermek zorundasın (özel manevra!).',
        deepIntro: 'Sınavda en sık sorulan iki Erf tuzağı: 1) Park sadece "P" ceplerinde, 2) Çıkışta herkese yol ver.',
        deepPoints: [
          '<strong>Hız:</strong> 15 km/s (stapvoets).',
          '<strong>Park:</strong> "P" işareti olmayan yere park yasak.'
        ],
        fieldPhoto: '/theory/images/traffic-rules/erf-walking-pace.jpg',
        fieldCaption: 'Erf alanında yürüme hızıyla (15 km/s) ilerlenir ve yayalar tüm yolu kullanabilir.',
        quizKey: 't3_erf'
      },
      {
        id: 'K3-04', group: 'Hemzemin & Tünel', tag: 'Demiryolu Geçidi', nlTerm: 'Overweg / Tunnel',
        hot: true, hasException: false, signs: [{ code: 'J10', label: 'Bariyerli geçit' }, { code: 'J11', label: 'Bariyersiz geçit' }],
        title: 'Demiryolu (Hemzemin) Geçit Kuralları',
        rule: 'Kırmızı ışık yanıp sönerken, zil çalarken veya bariyer kapanırken durma çizgisinde dur; ışıklar tamamen sönmeden geçme.',
        exception: null,
        trap: 'Tren geçip bariyer yükselse bile ışık sönmüyorsa BEKLE — ikinci yönden başka bir tren geliyor olabilir!',
        deepIntro: 'Çift raylı geçitte tek bir kırmızı çapraz işarete değil altındaki ikinci işarete de dikkat et.',
        deepPoints: [
          '<strong>Geri gitme & durma:</strong> Hemzemin geçit üzerinde ve 5 m içinde park etmek yasaktır.'
        ],
        fieldPhoto: '/theory/images/traffic-rules/level-crossing-rules.jpg',
        fieldCaption: 'Kırmızı ışık tamamen sönene kadar hemzemin geçitten geçme.',
        quizKey: 't3_hemzemin'
      },
      {
        id: 'K3-05', group: 'Tünel', tag: 'Tünel Güvenliği', nlTerm: 'Tunnelregels',
        hot: false, hasException: false, signs: [{ code: 'J37', label: 'Tünel dikkati' }],
        title: 'Tünel İçinde Yasaklar ve Farlar',
        rule: 'Tünelde durmak, park etmek, geri gitmek ve U dönüşü yapmak kesinlikle yasaktır. Kısa farlarını açık tut ve güneş gözlüğünü çıkar.',
        exception: null,
        trap: 'Tünelde arıza/yangın halinde dörtlüleri yak, motoru kapat ve anahtarı araçta bırakıp acil çıkışa yürü.',
        deepIntro: 'Giriş ve çıkışta göz adaptasyonu için hızını ve takip mesafeni önceden ayarla.',
        deepPoints: [
          '<strong>Tünel içi:</strong> Yalnızca kısa far (gündüz farı bazen arka lambaları yakmaz!).'
        ],
        fieldPhoto: '/theory/images/traffic-rules/no-stop-tunnel.jpg',
        fieldCaption: 'Tünel içinde gönüllü durmak, park etmek ve geri gitmek yasaktır.',
        quizKey: 't3_tunel'
      },
      {
        id: 'K3-06', group: 'Otobüs', tag: 'RVV Madde 56', nlTerm: 'Wegrijdende bus binnen bebouwde kom',
        hot: true, hasException: true, signs: [{ code: 'H1', label: 'Şehir içi' }, { code: 'H2', label: 'Şehir dışı' }],
        title: 'Duraktan Kalkan Otobüs Kuralı',
        rule: 'Yerleşim yeri İÇİNDE duraktan kalkış sinyali veren otobüse yol vermek zorundasın.',
        exception: 'Yerleşim yeri DIŞINDA (H2 sonrası) otobüse yol verme zorunluluğun yoktur!',
        trap: 'Bu kural yalnızca toplu taşıma otobüsü (bus) içindir; şehir dışında bekleyen otobüs senin geçmeni bekler.',
        deepIntro: 'Sınavda fotoğrafın yerleşim içi (H1 / kaldırım / sokak lambaları) mi dışı (H2) mı olduğuna mutlaka bak.',
        deepPoints: [
          '<strong>Şehir içi:</strong> Sinyal verip kalkan otobüse yol ver.',
          '<strong>Şehir dışı:</strong> Zorunluluk yok (yine de güvenliği koru).'
        ],
        fieldPhoto: '/theory/images/traffic-rules/no-stop-bus-stop.jpg',
        fieldCaption: 'Otobüs durağında park yasaktır; yerleşim içinde kalkan otobüse yol verilir.',
        quizKey: 't3_otobus'
      }
    ]
  },
  {
    id: 4,
    slug: 'guvenli-kullanim-acil',
    short: 'Güvenli Kullanım & Acil',
    title: 'Aracı Güvenli Kullanma ve Acil Durumlar',
    nlTitle: 'Veilig bedienen & handelen bij nood',
    free: false,
    color: '#e11d48',
    classicHref: '/theory/tr/traffic-rules',
    desc: 'Aydınlatma/sis farı, emniyet kemeri & çocuk koltuğu, telefon yasağı, arıza üçgeni ve çekme kuralları.',
    numbers: [
      ['< 200 m', 'Ön sis farı görüş eşiği', 'Yoğun sis, şiddetli yağmur/kar'],
      ['< 50 m', 'Arka sis farı görüş eşiği', 'Yağmurda arka sis farı YASAK!'],
      ['1,35 m', 'Çocuk koltuğu boy sınırı', '1,35 m altı onaylı koltuk/yükseltici'],
      ['~30 m', 'Reflektörlü üçgen mesafesi', 'Araç arkasına, görünür yere'],
      ['5 metre', 'Çekme halatı maks. uzunluğu', 'Otoyolda çekmek yalnızca çıkışa kadar']
    ],
    cards: [
      {
        id: 'K4-01', group: 'Aydınlatma', tag: 'Farlar & Sis', nlTerm: 'Dimlicht / Mistlicht',
        hot: true, hasException: true, signs: [],
        title: 'Kısa Far, Uzun Far ve Sis Farı Eşikleri',
        rule: 'Gece ve görüş kısıtlandığında kısa far (dimlicht) zorunludur. Ön sis farı görüş < 200 m olduğunda; arka sis farı YALNIZCA sis/karda görüş < 50 m olduğunda yakılır.',
        exception: 'Arka sis farı şiddetli YAĞMURDA kesinlikle yasaktır — ıslak asfaltta arkadakilerin gözünü kamaştırır!',
        trap: 'Karşıdan araç veya bisikletli gelirken ve bir aracın hemen arkasındayken uzun farı (grootlicht) mutlaka kapat.',
        deepIntro: 'Sis farı soruları neredeyse her deneme sınavında çıkar: Ön = 200 m, Arka = 50 m (yağmurda arka ✕).',
        deepPoints: [
          '<strong>Park lambası:</strong> Tek başına sürüşte kullanılamaz; yalnızca gece yerleşim dışı karanlık park için.',
          '<strong>Gündüz farı (DRL):</strong> Tünel/sis/alacakaranlıkta kısa farı elle aç ki arka lambalar da yansın.'
        ],
        fieldPhoto: '/theory/images/traffic-rules/fog-lights-use.jpg',
        fieldCaption: 'Ön sis farı <200 m; arka sis farı sadece sis/karda <50 m (yağmurda yasak).',
        quizKey: 't4_far'
      },
      {
        id: 'K4-02', group: 'Kemer & Çocuk', tag: 'Emniyet Kemeri', nlTerm: 'Autogordel / Kinderzitje (1,35 m)',
        hot: true, hasException: true, signs: [],
        title: 'Emniyet Kemeri ve 1,35 m Çocuk Koltuğu Kuralı',
        rule: 'Önde ve arkada kemer takılı tüm koltuklarda emniyet kemeri zorunludur. 1,35 m’den kısa çocuklar onaylı çocuk koltuğu/yükselticisinde oturmalıdır.',
        exception: 'Ön koltuğa ters bakan (arkaya dönük) bebek koltuğu koyarsan ÖN YOLCU HAVA YASTIĞINI (airbag) mutlaka devre dışı bırak!',
        trap: '12 yaşından küçük çocukların kemersiz oturmasından sürücü sorumludur. Hamileler de kemer takmak zorundadır (alt kemer karnın altından geçer).',
        deepIntro: 'Kural yaşa değil BOY uzunluğuna bakar: 1,35 metre!',
        deepPoints: [
          '<strong>1,35 m ve üzeri:</strong> Normal emniyet kemeri yeterlidir.',
          '<strong>Arka koltuk:</strong> Kemer varsa arka koltukta da takılması zorunludur.'
        ],
        fieldPhoto: '/theory/images/traffic-rules/child-seat-requirement.jpg',
        fieldCaption: '1,35 m altındaki çocuklarda onaylı koltuk ve aktif airbag kontrolü şarttır.',
        quizKey: 't4_kemer'
      },
      {
        id: 'K4-03', group: 'Telefon Yasağı', tag: 'RVV Madde 61a', nlTerm: 'Vasthouden mobiele telefoon',
        hot: true, hasException: true, signs: [],
        title: 'Araç Kullanırken Telefon Tutma Yasağı',
        rule: 'Sürüş sırasında telefonu (veya başka elektronik cihazı) ELİNDE tutmak kesinlikle yasaktır — buna bisiklet sürmek de dahildir!',
        exception: 'Araç tamamen DURUYORSA (ör. kırmızı ışıkta veya park halindeyken) veya telefon tutucuda/eller serbest (handsfree) ise serbesttir.',
        trap: 'Ekranı kapalı olsa bile telefonu elinde tutmak cezai ihlaldir! Trafik sıkışıklığında yavaşça ilerlerken de yasaktır.',
        deepIntro: 'Soru daima "araba hareket halinde mi?" diye sorar: Yavaş akan trafik = hareket halinde = YASAK.',
        deepPoints: [
          '<strong>Kırmızı ışıkta duruş:</strong> Yasal olarak sürüş sayılmaz; ama yeşil yanınca dikkatini yola ver.'
        ],
        fieldPhoto: '/theory/images/traffic-rules/no-phone-while-driving.jpg',
        fieldCaption: 'Sürüş sırasında (yavaş akan trafik dahil) telefonu elde tutmak yasaktır.',
        quizKey: 't4_telefon'
      },
      {
        id: 'K4-04', group: 'Arıza & Üçgen', tag: 'Acil Durum', nlTerm: 'Gevarendriehoek (~30 m)',
        hot: true, hasException: true, signs: [],
        title: 'Arıza, Reflektörlü Üçgen & Dörtlü Flaşör',
        rule: 'Araç trafiği tehlikeye atıyorsa ve dörtlü flaşörler görünmüyorsa/çalışmıyorsa aracın yaklaşık 30 m arkasına reflektörlü üçgen yerleştir.',
        exception: 'Dörtlü flaşörler (waarschuwingslichten) açık ve net görünüyorsa üçgen koymak zorunlu değildir — yine de otoyolda güvenli şekilde koymak önerilir.',
        trap: 'Otoyolda arıza yaparsan araç içinde oturma! Reflektör yeleği giyip bariyerin arkasına geç ve yardım çağır.',
        deepIntro: 'Üçgeni daima trafiğin geldiği yöne, diğer sürücülerin viraj/tepe arkasından erken görebileceği noktaya koy.',
        deepPoints: [
          '<strong>Mesafe:</strong> Yaklaşık 30 metre geriye.'
        ],
        fieldPhoto: '/theory/images/traffic-rules/warning-triangle-placement.jpg',
        fieldCaption: 'Reflektörlü üçgen aracın yaklaşık 30 m arkasına, görünür şekilde yerleştirilir.',
        quizKey: 't4_ariza'
      },
      {
        id: 'K4-05', group: 'Dörtlü Flaşör', tag: 'İkaz Kullanımı', nlTerm: 'Waarschuwingslichten',
        hot: false, hasException: false, signs: [],
        title: 'Dörtlü İkaz Lambaları Ne Zaman Kullanılır?',
        rule: 'Dörtlü flaşör yalnızca arıza, kaza veya otoyolda aniden oluşan trafik sıkışıklığını (file) arkadakilere bildirmek için yakılır.',
        exception: null,
        trap: 'Çift sıra park etmek veya "2 dakika ekmek alıp geleceğim" demek için dörtlü flaşör yakmak yasal değildir!',
        deepIntro: 'Dörtlü flaşör bir "park izni" değil, bir "tehlike uyarısı"dır.',
        deepPoints: [
          '<strong>Kuyruk sonu:</strong> Ani yavaşlamada arkadaki sürücüyü uyarmak için kullan.'
        ],
        fieldPhoto: '/theory/images/traffic-rules/traffic-jam-rules.jpg',
        fieldCaption: 'Ani trafik sıkışıklığı sonunda dörtlü flaşörler arkadakileri uyarır.',
        quizKey: 't4_dortlu'
      },
      {
        id: 'K4-06', group: 'Araç Çekme', tag: 'Sleepkabel (5 m)', nlTerm: 'Slepen van een voertuig',
        hot: true, hasException: true, signs: [],
        title: 'Arızalı Aracı Çekme Kuralları',
        rule: 'İki araç arasındaki çekme halatı/çubuğu EN FAZLA 5 metre olabilir; her iki aracın da sürücü belgesi olan sürücüsü olmalıdır.',
        exception: 'Otoyolda (G1) arızalanan aracı yalnızca EN YAKIN ÇIKIŞA veya güvenli park yerine kadar çekebilirsin — uzun yol boyunca çekmek yasaktır.',
        trap: 'İki tekerlekli araç (motosiklet/moped) başka aracı çekemez ve çekilemez! Halatla çekilen aracın içinde yolcu taşınmaz (sadece sürücü).',
        deepIntro: 'Çekme sırasında öndeki/arkadaki aracın fren veya direksiyonu çalışmıyorsa halat değil sert çekme demiri/çekici gerekir.',
        deepPoints: [
          '<strong>Azami uzunluk:</strong> 5 metre.',
          '<strong>Kısa far / dörtlü:</strong> Çekilen aracın elektrik sistemi çalışıyorsa arkada görünürlük sağla.'
        ],
        fieldPhoto: '/theory/images/traffic-rules/towing-broken-vehicle.jpg',
        fieldCaption: 'Çekme halatı en fazla 5 m olabilir; otoyolda en yakın çıkışta terk edilmelidir.',
        quizKey: 't4_cekme'
      }
    ]
  },
  {
    id: 5,
    slug: 'trafik-isaretleri',
    short: 'Trafik İşaretleri',
    title: 'Trafik İşaretleri ve Talimatlar',
    nlTitle: 'Verkeerstekens en aanwijzingen',
    free: false,
    color: '#ff7a00',
    classicHref: '/theory/tr/traffic-signs-theory',
    desc: 'RVV 1990 levhaları (B, C, E, F, G serileri), onderbord, matris tabelaları ve polis işaretleri.',
    numbers: [
      ['1. Görevli', 'Polis / trafik görevlisi', 'Kırmızı ışık dahil her şeyi ezer'],
      ['2. Işık', 'Trafik ışıkları (sinyal)', 'Çalışıyorsa levhaları ezer'],
      ['3. Levha', 'Levha & yol çizgileri', 'Genel kuralları ezer'],
      ['4. Genel', 'Sağdan gelen vb. kurallar', 'Hiçbir işaret yoksa geçerli']
    ],
    cards: [
      {
        id: 'K5-01', group: 'Öncelik Levhası', tag: 'B Serisi', nlTerm: 'Voorrangsbord / Haaientanden',
        hot: true, hasException: true,
        signs: [{ code: 'B1', label: 'Öncelikli yol' }, { code: 'B3', label: 'Tek kavşak' }, { code: 'B6', label: 'Yol ver' }, { code: 'B7', label: 'STOP' }],
        title: 'Öncelikli Yol, Tek Kavşak ve Yol Ver Levhaları',
        rule: 'B1 sarı baklava B2 görene kadar her kavşakta öncelik verir; B3 sadece önündeki tek kavşak için geçerlidir.',
        exception: 'B6 ve köpekbalığı dişleri yalnızca SÜRÜCÜLERE yol vermeyi emreder; yayaya öncelik vermez.',
        trap: 'B7 (STOP) levhasında yol bomboş olsa bile tekerlekleri tam durdurmak (0 km/s) şarttır.',
        deepIntro: 'Şekiller benzersizdir: baklava = B1, ters üçgen = B6, sekizgen = B7.',
        deepPoints: [
          '<strong>B1 → B2:</strong> Öncelikli yol B2 levhasıyla sona erer.',
          '<strong>B3:</strong> Bir sonraki kavşakta sağdan gelen önceliklidir.'
        ],
        compare: [
          { code: 'B1', title: 'Sürekli Öncelik', text: 'B2 görene kadar devam eder.' },
          { code: 'B3', title: 'Tek Kavşak', text: 'Yalnızca bu kavşakta geçerli.' },
          { code: 'B6', title: 'Yol Ver', text: 'Boşsa durmadan geçebilirsin.' },
          { code: 'B7', title: 'Mutlak STOP', text: 'Mutlaka tam duruş yap.' }
        ],
        fieldPhoto: '/theory/images/traffic-signs/marking-give-way-line.jpg',
        fieldCaption: 'Köpekbalığı dişleri (haaientanden) sürücülere yol verme çizgisidir.',
        quizKey: 't5_oncelik'
      },
      {
        id: 'K5-02', group: 'Park & Durma', tag: 'E Serisi', nlTerm: 'Parkeerverbod / Stilstaanverbod',
        hot: true, hasException: true,
        signs: [{ code: 'E1', label: 'Park yasak' }, { code: 'E2', label: 'Durmak yasak' }, { code: 'E10', label: 'Mavi Zone' }],
        title: 'Park Yasak (E1) ile Durmak Yasak (E2) Farkı',
        rule: 'E1 (tek çizgi) parkı yasaklar; hızlı yolcu indir/bindir ve yük/boşalt serbesttir. E2 (çarpı) her türlü duruşu yasaklar.',
        exception: 'Trafik sıkışıklığı veya tehlike nedeniyle zorunlu durmak E2 ihlali değildir.',
        trap: 'Kesik sarı çizgi = E1 (park yasak), sürekli sarı çizgi = E2 (durmak bile yasak).',
        deepIntro: '"X = tekerlek durmasın!" diye kodlarsan asla karıştırmazsın.',
        deepPoints: [
          '<strong>E1 & E2 kapsamı:</strong> Sadece levhanın konduğu yol tarafında geçerlidir.',
          '<strong>E10 Zone:</strong> Tüm bölgede mavi çizgi + park diski zorunludur.'
        ],
        compare: [
          { code: 'E1', title: 'Park Yasak', text: 'Park ✕ · Yolcu/Yük ✓' },
          { code: 'E2', title: 'Durmak Yasak', text: 'Park ✕ · Yolcu/Yük ✕' },
          { code: 'E10', title: 'Mavi Zone', text: 'Park diski zorunlu.' }
        ],
        fieldPhoto: '/theory/images/traffic-signs/marking-yellow-lines.jpg',
        fieldCaption: 'Kesikli sarı = park yasak, kesiksiz sarı = durmak yasak.',
        quizKey: 't5_park_e1e2'
      },
      {
        id: 'K5-03', group: 'Giriş Yasak', tag: 'C Serisi', nlTerm: 'Geslotenverklaring / Eenrichtingsweg',
        hot: true, hasException: true,
        signs: [{ code: 'C1', label: 'İki yönlü kapalı' }, { code: 'C2', label: 'Girilmez' }, { code: 'C3', label: 'Tek yönlü yol' }, { code: 'C6', label: '3+ tekerlek yasak' }],
        title: 'Giriş Yasak Levhaları & Tek Yönlü Yol',
        rule: 'C1 her iki yönden tüm taşıtlara kapalıdır; C2 sadece bu yönden girişi yasaklar; C3 tek yönlü yolu gösterir.',
        exception: '"uitgezonderd fietsers" ek levhası varsa bisikletliler ters yönden gelebilir.',
        trap: 'Tek yönlü yolda (C3) geri vitesle gitmek ve dönmek yasaktır. C6 levhasında motosikletler içeri girebilir (2 tekerlekli!).',
        deepIntro: 'C serisi kırmızı çerçeveli beyaz dairelerdir.',
        deepPoints: [
          '<strong>C1:</strong> Bisiklet dahil tüm taşıtlar giremez; sadece yayalar geçer.',
          '<strong>C6:</strong> Otomobil/kamyonet giremez, motosiklet/bisiklet girer.'
        ],
        compare: [
          { code: 'C1', title: 'Tamamen Kapalı', text: 'Bisiklet dahil tüm taşıtlar ✕' },
          { code: 'C2', title: 'Girilmez', text: 'Bu yönden girme; ters yön açık.' },
          { code: 'C6', title: '3+ Tekerlek Motorlu', text: 'Motosiklet girebilir ✓' }
        ],
        fieldPhoto: '/theory/images/traffic-signs/obey-traffic-signs.jpg',
        fieldCaption: 'C serisi levhalar tüm sürücüler için bağlayıcıdır.',
        quizKey: 't5_giris_c'
      },
      {
        id: 'K5-04', group: 'Hız & Zone', tag: 'Zone Levhası', nlTerm: '30 Zone / Einde Zone',
        hot: true, hasException: true,
        signs: [{ code: 'A1', label: 'Azami hız' }, { code: 'A2', label: 'Sınır sonu' }, { code: 'G7', label: 'Erf (15)' }],
        title: 'Normal Hız Levhası vs ZONE Levhası',
        rule: 'Normal A1 hız levhası bir sonraki kavşakta biter; ZONE levhası ise Einde Zone levhasını görene kadar kavşaklarda da sürer.',
        exception: 'G7 (Erf) bölgesinde yürüme hızı (15 km/s) uygulanır.',
        trap: 'Kavşaktan dönünce 30 Zone bitmez!',
        deepIntro: 'Levhanın üzerinde "ZONE" yazıp yazmadığını her zaman kontrol et.',
        deepPoints: [
          '<strong>A2:</strong> Önceki hız sınırını sonlandırır.'
        ],
        fieldPhoto: '/theory/images/traffic-signs/sign-zone-application.jpg',
        fieldCaption: 'Zone levhası bölge çıkışına kadar tüm sokaklarda geçerlidir.',
        quizKey: 't5_hiz_zone'
      },
      {
        id: 'K5-05', group: 'Dar Geçiş', tag: 'F5 / F6', nlTerm: 'Smalle doorgang',
        hot: true, hasException: false,
        signs: [{ code: 'F5', label: 'Karşıdakine yol ver' }, { code: 'F6', label: 'Öncelik senin' }],
        title: 'Dar Geçişte Karşıdan Gelen Önceliği (F5 / F6)',
        rule: 'F5 (kırmızı çerçeve, kırmızı ok senin yönün): karşıdakine yol ver. F6 (mavi kare, büyük beyaz ok senin yönün): önce geç.',
        exception: null,
        trap: 'Kırmızı = DUR (F5). Mavi kare / beyaz ok = GEÇ (F6).',
        deepIntro: 'Yasak dairesi kırmızıdır (bekle), bilgi karesi mavidir (geç).',
        deepPoints: [
          '<strong>İçerdeki araç:</strong> Dar alanda zaten ilerleyen araç varsa çıkmasına izin ver.'
        ],
        compare: [
          { code: 'F5', title: 'Sen Bekle', text: 'Kırmızı yuvarlak levha.' },
          { code: 'F6', title: 'Sen Geç', text: 'Mavi kare levha.' }
        ],
        fieldPhoto: '/theory/images/traffic-signs/sign-overrides-rule.jpg',
        fieldCaption: 'Öncelik levhaları genel trafik kurallarının üstündedir.',
        quizKey: 't5_dar_f5f6'
      },
      {
        id: 'K5-06', group: 'Ek Levha', tag: 'Onderbord', nlTerm: 'Onderbord (Ek / Alt Levha)',
        hot: true, hasException: true,
        signs: [{ code: 'E1', label: 'Ana levha' }, { code: 'E9', label: 'İzinli park' }],
        title: 'Ek Levhalar (Onderbord) ve Ok Anlamları',
        rule: 'Alt beyaz levha (onderbord) ana kurala saat, gün, mesafe veya araç türü şartı ekler.',
        exception: '"uitgezonderd ..." (hariç) yazıyorsa o grup muaftır; sadece sembol varsa kural YALNIZCA o gruba uygulanır.',
        trap: '"200 m" = 200 m sonra başlar. Çift yönlü ok "↑ 200 m ↓" = 200 m boyunca devam eder!',
        deepIntro: 'Soruda hata yapmamak için önce ana levhayı, hemen ardından altındaki beyaz metni oku.',
        deepPoints: [
          '<strong>Saat/gün:</strong> "ma-vr 08-18h" yalnızca belirtilen saatlerde geçerli demektir.'
        ],
        fieldPhoto: '/theory/images/traffic-signs/supplementary-board-onderbord.jpg',
        fieldCaption: 'Ek levha (onderbord) kuralın kapsamını veya istisnasını belirler.',
        quizKey: 't5_onderbord'
      },
      {
        id: 'K5-07', group: 'Görevli & Matris', tag: 'Üstünlük & Matris', nlTerm: 'Aanwijzingen / Matrixbord',
        hot: true, hasException: true,
        signs: [{ code: 'F10', label: 'DUR talimatı' }],
        title: 'Polis / Görevli İşaretleri & Matris Tabelaları',
        rule: 'Görevli talimatı KIRMIZI ışık dahil tüm ışıkları ve levhaları ezer. Matriste KIRMIZI ÇARPI (X) = şerit kapalı, BEYAZ OK = şeridi boşalt.',
        exception: 'Trafik ışığı sönük/arızalıysa levhalara uyulur.',
        trap: 'Matris hız rakamı yanıp sönen ışıklarla bile o anki yasal üst sınırdır.',
        deepIntro: 'Yüz/sırt sana dönükse DUR; omzu/yanı sana dönükse GEÇ.',
        deepPoints: [
          '<strong>Altın Piramit:</strong> 1) Görevli → 2) Işık → 3) Levha/Çizgi → 4) Genel Kural.'
        ],
        fieldPhoto: '/theory/images/traffic-signs/motorway-matrix-lane-signals.jpg',
        fieldCaption: 'Matris tabelada kırmızı çarpı şeridin kapalı olduğunu, ok boşaltılacağını bildirir.',
        extraPhoto: '/theory/images/traffic-controllers/official-gesture-signals-overview.jpg',
        extraCaption: 'Yetkili trafik görevlisi el işaretleri özeti.',
        quizKey: 't5_matris'
      }
    ]
  },
  {
    id: 6,
    slug: 'sorumlu-cevre-surus',
    short: 'Sorumlu & Çevre Sürüş',
    title: 'Sorumlu Trafik Katılımı ve Çevre Bilinçli Sürüş',
    nlTitle: 'Verantwoord verkeersgedrag & milieubewust rijden',
    free: false,
    color: '#10b981',
    classicHref: '/theory/tr/driving-skills-road-safety',
    desc: 'Ekonomik sürüş (Het Nieuwe Rijden), takip mesafesi (2 saniye), kayma/aquaplaning, yorgunluk ve çevre bölgeleri.',
    numbers: [
      ['2 saniye', 'Kuru havada min. takip mesafesi', 'Islak/karda 3–4 saniye'],
      ['2.000–2.500 d/d', 'Ekonomik vites yükseltme', 'Benzinli araç için erken vites'],
      ['2 saatte 15 dk', 'Uzun yolda önerilen mola', 'Yorgunluk tepki süresini uzatır'],
      ['>1 dk', 'Motoru durdurma eşiği', 'Beklemede gereksiz rölantiden kaçın']
    ],
    cards: [
      {
        id: 'K6-01', group: 'Çevre & Eco', tag: 'Het Nieuwe Rijden', nlTerm: 'Milieubewust rijden',
        hot: true, hasException: false, signs: [],
        title: 'Tasarruflu Sürüş (Eco) ve Lastik Basıncı',
        rule: 'Erken vites büyüt (2.000–2.500 devir), sabit hızda git, ileriyi okuyup gazdan erken çek ve kullanmadığın tavan kutusunu sök.',
        exception: null,
        trap: 'Düşük lastik basıncı hem yakıt tüketimini artırır hem de fren mesafesini uzatıp lastik patlama riskini büyütür!',
        deepIntro: 'Doğru vites, sabit hız ve düzenli lastik basıncı %10–15 yakıt tasarrufu sağlar.',
        deepPoints: [
          '<strong>Rölanti:</strong> Uzun bekleyişte (>1 dk) veya kapalı bariyerde motoru kapat.'
        ],
        fieldPhoto: '/theory/images/driving-skills-road-safety/vehicle-roadworthiness-check.jpg',
        fieldCaption: 'Lastik basıncını düzenli kontrol etmek güvenlik ve yakıt tasarrufu sağlar.',
        quizKey: 't6_cevre_eco'
      },
      {
        id: 'K6-02', group: 'Takip Mesafesi', tag: '2 Saniye Kuralı', nlTerm: 'Twee-secondenregel / Stopafstand',
        hot: true, hasException: true, signs: [],
        title: '2 Saniye Kuralı & Duruş Mesafesi',
        rule: 'Kuru havada öndeki araçla en az 2 saniye mesafe bırak (yaklaşık hızın yarısı kadar metre: 100 km/s → ~50 m).',
        exception: 'Yağmur, sis, kar, buz ve ağır römorkta mesafeyi en az 3–4 saniyeye çıkar.',
        trap: 'Hız 2 katına çıkarsa FREN mesafesi 2 katına değil 4 katına çıkar!',
        deepIntro: 'Duruş mesafesi = Tepki mesafesi (~1 sn) + Fren mesafesi.',
        deepPoints: [
          '<strong>Kayıp kontrol:</strong> Yorgunluk, alkol ve telefon tepki süresini doğrudan büyütür.'
        ],
        fieldPhoto: '/theory/images/driving-skills-road-safety/two-second-following-gap.jpg',
        fieldCaption: 'Kuru yolda 2 saniye takip mesafesi güvenli duruş için temel eşiktir.',
        quizKey: 't6_mesafe'
      },
      {
        id: 'K6-03', group: 'Kayma & Aquaplane', tag: 'Su Kızaklama', nlTerm: 'Aquaplaning / Slippen',
        hot: true, hasException: false, signs: [{ code: 'J20', label: 'Kaygan yol' }],
        title: 'Su Kızaklama (Aquaplaning) ve Kaymada Tepki',
        rule: 'Aquaplaning’de lastikler su üzerinde yüzer: GAZI bırak, debriyaja bas (varsa), direksiyonu düz tut ve ANİ fren/dönüş yapma!',
        exception: null,
        trap: 'Derin su birikintisinde ani fren yapmak aracın kontrolünü tamamen kaybettirir.',
        deepIntro: 'Lastik diş derinliği azaldıkça ve hız arttıkça aquaplaning riski hızla yükselir.',
        deepPoints: [
          '<strong>Buz/kar:</strong> Yumuşak gaz, yumuşak direksiyon, yüksek vites ve geniş mesafe.'
        ],
        fieldPhoto: '/theory/images/driving-skills-road-safety/aquaplaning.jpg',
        fieldCaption: 'Su kızaklamada gazı bırak, direksiyonu düz tut, sert frene basma.',
        quizKey: 't6_aquaplane'
      },
      {
        id: 'K6-04', group: 'Yorgunluk', tag: 'Sürüş Güvenliği', nlTerm: 'Vermoeidheid',
        hot: true, hasException: false, signs: [],
        title: 'Yorgunluk ve Uzun Yol Molası',
        rule: 'Göz kırpma artışı, şerit tutmada zorlanma veya esneme varsa hemen güvenli bir yerde dur; 2 saatte bir 15 dk mola ver.',
        exception: null,
        trap: 'Kahve, yüksek sesli müzik veya camı açmak uykusuzluğu gidermez — tek gerçek çözüm kısa uyku/moladır.',
        deepIntro: 'Uykusuz direksiyona geçmek alkollü sürüş kadar tehlikelidir (WVW Madde 5).',
        deepPoints: [
          '<strong>Sarı etiketli ilaçlar:</strong> Uyku yapabilir; sürüş öncesi prospektüsü kontrol et.'
        ],
        fieldPhoto: '/theory/images/driving-skills-road-safety/fatigue-warning-signs.jpg',
        fieldCaption: 'Yorgunluk belirtileri başladığında tek çözüm güvenli mola vermektir.',
        quizKey: 't6_yorgunluk'
      },
      {
        id: 'K6-05', group: 'Çevre Bölgesi', tag: 'Milieuzone', nlTerm: 'Milieuzone / Zero-emissiezone',
        hot: true, hasException: true, signs: [{ code: 'C22e', label: 'Çevre bölgesi' }],
        title: 'Çevre Bölgeleri (Milieuzone) & Sıfır Emisyon',
        rule: 'Milieuzone’a yalnızca izinli emisyon sınıfındaki (ör. dizelde yüksek Euro/emisyon) araçlar girebilir; denetim kamera (ANPR) ile yapılır.',
        exception: 'Belediyeden alınmış geçici muafiyet (ontheffing) veya yaşlı/özel araç istisnası varsa giriş mümkün olabilir.',
        trap: 'Aynı kurallar farklı şehirlerde farklı emisyon sınıfıyla uygulanabilir — girişteki levhayı ve altındaki kodu oku!',
        deepIntro: 'Bazı şehir merkezlerinde ticari minibüs ve kamyonlar için sıfır emisyon bölgesi (zero-emissiezone) de aktiftir.',
        deepPoints: [
          '<strong>Kamera kontrolü:</strong> Giriş/çıkış plakayı otomatik okuyup RDW verisinden kontrol eder.'
        ],
        fieldPhoto: '/theory/images/speed-environmental-zones/milieuzone-diesel-vehicles.jpg',
        fieldCaption: 'Çevre bölgesi (milieuzone) kameralarla (ANPR) otomatik denetlenir.',
        quizKey: 't6_milieu'
      }
    ]
  },
  {
    id: 7,
    slug: 'mevzuat',
    short: 'Mevzuat (Wetgeving)',
    title: 'Mevzuat (Wetgeving)',
    nlTitle: 'Wetgeving en documenten',
    free: false,
    color: '#7c3aed',
    classicHref: '/theory/tr/road-traffic-act',
    desc: 'WVW 1994 (Madde 5, 7, 8), alkol sınırları, CBR kursları, APK, WA sigorta, ehliyet, 2toDrive ve römork ağırlıkları.',
    numbers: [
      ['0,2 ‰ / 0,5 ‰', 'Yeni / deneyimli alkol sınırı', 'Yeni: 5 yıl (18 altı AM/T: 7 yıl)'],
      ['0,8 ‰ / 1,3 ‰', 'Polis ehliyete el koyma eşiği', 'Yeni >0,8 ‰ · Deneyimli >1,3 ‰'],
      ['4–2–2–1 / 3–1–1', 'Benzin-EV / Dizel-LPG APK', 'İlk tescilden itibaren yıllar'],
      ['750 kg / 3.500 kg', 'Plaka / B sınıfı sınırları', 'B+ (Kod 96): maks. 4.250 kg'],
      ['17 yaş / 75 yaş', '2toDrive / sağlık muayenesi', '75+: 5 yıl + doktor raporu']
    ],
    cards: [
      {
        id: 'K7-01', group: 'WVW Madde 5', tag: 'WVW Madde 5', nlTerm: 'Gevaar en hinder veroorzaken',
        hot: true, hasException: true, signs: [],
        title: 'Genel Davranış Kuralı (Tehlike & Engel)',
        rule: 'Hiçbir yol kullanıcısını tehlikeye atamaz, gereksiz yere engelleyemez veya trafiği aksatamazsın.',
        exception: 'Kendi önceliğin olsa bile bir tehlike oluşuyorsa hakkından vazgeçip güvenliği seçmek zorundasın.',
        trap: '"Yeşil ışığım yanıyordu" savunması WVW Madde 5 karşısında geçersizdir!',
        deepIntro: 'Hollanda trafik hukukunun çatı maddesidir.',
        deepPoints: [
          '<strong>Kapsam:</strong> Tüm sürücüler ve yayalar dahildir.'
        ],
        videoNote: '9:16 M-01 videosu hazır (site/reklamsız ve sosyal/reklamlı üretim desteğiyle).',
        quizKey: 't7_davranis'
      },
      {
        id: 'K7-02', group: 'WVW Madde 7', tag: 'WVW Madde 7', nlTerm: 'Verlaten plaats ongeval',
        hot: true, hasException: true, signs: [],
        title: 'Kaza Sonrası Olay Yerini Terk Etme Yasağı',
        rule: 'Kazaya karıştıysan olay yerini terk edemezsin; kimlik ve araç bilgilerini paylaşmak, yaralı varsa yardım etmek zorundasın.',
        exception: 'Küçük maddi hasarlı kazada trafiği tehlikeye atmamak için önce aracı güvenli kenara al.',
        trap: 'Park halindeki araca sürtüp kimse yok diye uzaklaşmak da suçtur; bilgi bırakmadan ayrılamazsın.',
        deepIntro: 'Kaza tutanağı (Europees schadeformulier) araçta zorunlu değildir ama bulundurmak çok faydalıdır.',
        deepPoints: [
          '<strong>Polis:</strong> Yaralanma, ağır hasar veya karşı taraf bilgi vermekten kaçınırsa çağrılır.'
        ],
        quizKey: 't7_kaza'
      },
      {
        id: 'K7-03', group: 'Alkol & Sürüş', tag: 'WVW Madde 8', nlTerm: 'Alcohol en drugs',
        hot: true, hasException: true, signs: [],
        title: 'Alkol Limitleri (Yeni vs Deneyimli)',
        rule: 'Deneyimli sürücü için üst sınır 0,5 ‰ (220 µg/l); yeni sürücü için 0,2 ‰ (88 µg/l)’dir.',
        exception: 'Yeni sürücü dönemi 5 yıldır; 18 yaşından önce moped/traktör ehliyeti aldıysan 7 yıl sürer.',
        trap: '1 standart bira = 1 şarap = 1 sert içki aynı saf alkolü içerir; su/kahve alkolü düşürmez. Bisikletliler için de 0,5 ‰ geçerlidir.',
        deepIntro: 'Zorunlu ehliyet el koyma eşiği: yeni sürücüde >0,8 ‰, deneyimli sürücüde >1,3 ‰.',
        deepPoints: [
          '<strong>Sürüş yasağı (rijverbod):</strong> Bisiklet dahil TÜM araçları kapsar.',
          '<strong>Ehliyet askısı:</strong> Yalnızca ehliyet gerektiren motorlu taşıtları kapsar.',
          '<strong>Alkol + uyuşturucu:</strong> Sıfır tolerans!'
        ],
        quizKey: 't7_alkol_limit'
      },
      {
        id: 'K7-04', group: 'CBR Kursları', tag: 'LEMA/EMA/EMD/EMG', nlTerm: 'CBR vorderingsprocedure',
        hot: false, hasException: true, signs: [],
        title: 'Zorunlu CBR Kursları ve Sağlık İncelemesi',
        rule: 'Polis tehlikeli, alkollü veya uyuşturuculu sürüşte CBR’a bildirir; CBR zorunlu kurs veya tıbbi inceleme uygulayabilir.',
        exception: 'Adli ceza süreci ile CBR idari tedbiri birbirinden ayrı yürür.',
        trap: 'LEMG 50–59 km/s aşırı hızda (yol çalışmasında 30+), EMG agresif sürüşte verilir. Katılmazsan ehliyetin geçersiz olur.',
        deepIntro: 'LEMA/EMA = alkol, EMD = uyuşturucu, LEMG = hız, EMG = davranış.',
        deepPoints: [
          '<strong>İtiraz/işbirliği:</strong> Sağlık muayenesi ve kursa katılmamak ehliyet iptaline yol açar.'
        ],
        quizKey: 't7_emg'
      },
      {
        id: 'K7-05', group: 'APK & Sigorta', tag: 'APK & WAM', nlTerm: 'APK / WA-verzekering',
        hot: true, hasException: true, signs: [],
        title: 'APK Muayene Takvimi & Zorunlu WA Sigortası',
        rule: 'Benzin/EV APK: 4 – 2 – 2 – 1 yıl. Dizel/LPG APK: 3 – 1 – 1 yıl. Araç adına geçtiği anda en az WA sigortası zorunludur.',
        exception: 'RDW’den resmi askıya alma (schorsen) yapılıp kamuya açık yoldan kaldırılırsa sigorta/APK durur.',
        trap: 'Hollanda’da polis kontrolünde APK raporu taşımak zorunlu değil (yurt dışında gerekir); ama garajda yatan araç bile sigortasız kalamaz!',
        deepIntro: 'Hırsızlık ve kendi hasarın temel WA sigortasına dahil değildir.',
        deepPoints: [
          '<strong>Römork sigortası:</strong> Bağlıyken çekici aracın WA sigortası kapsar.'
        ],
        quizKey: 't7_apk_dizel'
      },
      {
        id: 'K7-06', group: '2toDrive & B/BE', tag: 'Römork & Sınav', nlTerm: '2toDrive / Code 96 / BE',
        hot: true, hasException: true, signs: [],
        title: '2toDrive (17 Yaş) ve B / Kod 96 / BE Römork Sınırları',
        rule: 'B ehliyeti maks. 3.500 kg ve 8 yolcu (sürücü hariç) kapsar. Römork ≤ 750 kg ise toplam 3.500 kg’ı aşsa bile B yeter. 17 yaşında refakatli sürüş (1–5 kişi) sadece NL içindedir.',
        exception: 'Römork > 750 kg ise: toplam ≤ 3.500 kg → B; 3.501–4.250 kg → B+ (Kod 96); > 4.250 kg → BE.',
        trap: 'Her zaman boş ağırlığa değil azami yüklü ağırlığa (TMM) bak! 17 yaşında B alanlar mopedi (AM) tek başına sürebilir.',
        deepIntro: '750 kg üzeri römorkun kendi sarı plakası ve ruhsatı zorunludur (≤ 750 kg beyaz kopya plaka).',
        deepPoints: [
          '<strong>Refakatçi şartı:</strong> 27+ yaş, 5 yıllık geçerli NL B ehliyeti, son 4 yılda ağır suç/kurs yok.',
          '<strong>B ehliyet geçerliliği:</strong> 65 yaş altı 10 yıl; 75+ her yenilemede sağlık muayenesi.'
        ],
        quizKey: 't7_b_romork'
      }
    ]
  },
  {
    id: 8,
    slug: 'arac-bilgisi-adas',
    short: 'Araç Bilgisi (ADAS)',
    title: 'Araç Bilgisi ve Sürüş Destek Sistemleri',
    nlTitle: 'Voertuigkennis & ADAS (2026 güncel)',
    free: false,
    color: '#2563eb',
    classicHref: '/theory/tr/driving-skills-road-safety',
    desc: 'Yük çıkıntısı, lastik diş derinliği, kör nokta, gösterge sembolleri ve 1 Ekim 2026 ADAS güncellemeleri.',
    numbers: [
      ['1,6 mm', 'Asgari lastik diş derinliği', 'Kış lastiğinde 4 mm önerilir'],
      ['1 m / 20 cm', 'Arka çıkıntı / yan çıkıntı', 'İşaret levhası gerektiren sınır'],
      ['50 cm × 50 cm', 'Kırmızı-beyaz uyarı levhası', '1 m+ taşan yük için zorunlu'],
      ['1 Ekim 2026', 'CBR ADAS soru güncellemesi', 'Soru sayısı değişmedi (50 soru)']
    ],
    cards: [
      {
        id: 'K8-01', group: 'Yük Taşıma', tag: 'Yük Sınırları', nlTerm: 'Lading en uitstekende delen',
        hot: true, hasException: true, signs: [],
        title: 'Yük Çıkıntısı ve Uyarı İşareti Kuralları',
        rule: 'Bölünemeyen yük arkadan 1 m’den fazla (veya toplam uzunluğun arkadan fazlası) taşarsa 50×50 cm kırmızı-beyaz çizgili levha tak.',
        exception: 'Gece ve kötü görüşte arkada kırmızı ışık, önde beyaz ışık zorunludur.',
        trap: 'Yük yanlardan en fazla 20 cm taşabilir; önden çıkıntı (bölünemeyen hariç) yasaktır ve plaka/ışıklar asla kapanamaz!',
        deepIntro: 'Römork veya araç üzerinde sabitlenmemiş gevşek yük taşımak WVW Madde 5 ihlalidir.',
        deepPoints: [
          '<strong>Bölünebilir yük:</strong> Aracın arkasına veya yanına taşmamalıdır.'
        ],
        fieldPhoto: '/theory/images/traffic-rules/designated-seats-only.jpg',
        fieldCaption: 'Yolcular yalnızca koltuklarda, yük ise güvenli ve görünür şekilde taşınmalıdır.',
        quizKey: 't8_yuk'
      },
      {
        id: 'K8-02', group: 'Lastik & Teknik', tag: '1,6 mm Kuralı', nlTerm: 'Profieldiepte (1,6 mm)',
        hot: true, hasException: true, signs: [],
        title: 'Lastik Diş Derinliği ve Teknik Kontroller',
        rule: 'Otomobilde tüm lastiklerin yasal asgari diş derinliği 1,6 mm’dir. Aynı aksta farklı türde/yapıda lastik kullanma.',
        exception: 'Yasal alt sınır 1,6 mm olsa da ıslak ve kış yolları için 2–4 mm arası önerilir.',
        trap: 'Hollanda’da kış lastiği yasal olarak ZORUNLU değildir (Almanya gibi komşu ülkelerde hava şartlarına göre zorunludur!).',
        deepIntro: 'Gösterge panelindeki lastik basıncı uyarısını ve diş derinliğini yolculuk öncesi kontrol et.',
        deepPoints: [
          '<strong>Fren ve direksiyon:</strong> Çekme/titreme veya yumuşak pedal varsa yola çıkma.'
        ],
        fieldPhoto: '/theory/images/driving-skills-road-safety/vehicle-roadworthiness-check.jpg',
        fieldCaption: 'Lastik diş derinliği yasal alt sınırı 1,6 mm’dir.',
        quizKey: 't8_lastik'
      },
      {
        id: 'K8-03', group: 'Ayna & Kör Nokta', tag: 'Dode Hoek', nlTerm: 'Spiegels & Dode hoek',
        hot: true, hasException: true, signs: [],
        title: 'Aynalar ve Kör Nokta Kontrolü',
        rule: 'Her şerit değişikliğinde, dönüşte ve kalkışta: 1) İç ayna → 2) Dış ayna → 3) Omuz üstü (kör nokta) kontrolü yap.',
        exception: 'Römork görüşü kapatıyorsa ekstra geniş yan ayna (caravanspiegel) takmak zorunludur.',
        trap: 'Kör nokta sensörü (BSM) yanmasa bile bisikletliyi/motosikleti gözle kontrol etmek daima sürücünün sorumluluğudur!',
        deepIntro: 'Kamyon ve otobüslerin sağ tarafı en geniş kör noktadır; sağında asla bekleme.',
        deepPoints: [
          '<strong>Sıralama:</strong> İç ayna → Dış ayna → Sinyal → Kör nokta → Manevra.'
        ],
        fieldPhoto: '/theory/images/driving-skills-road-safety/being-visible-to-others.jpg',
        fieldCaption: 'Büyük araçların kör noktasında kalmaktan ve ani şerit değişiminden kaçın.',
        quizKey: 't8_ayna_kor'
      },
      {
        id: 'K8-04', group: 'Gösterge Paneli', tag: 'Uyarı Işıkları', nlTerm: 'Controlelampjes dashboard',
        hot: true, hasException: false, signs: [],
        title: 'Gösterge Paneli Renk Anlamları',
        rule: 'KIRMIZI = Acil tehlike (yağ, hararet, fren, akü) → Güvenle dur! SARI/TURUNCU = Kontrol/uyarı (motor, ABS, lastik). YEŞİL/MAVİ = Bilgi (kısa/uzun far).',
        exception: null,
        trap: 'Mavi ışık uzun farı (grootlicht) gösterir; karşıdan gelen varsa hemen kısa fara al. Kırmızı yağ ışığı yanarken sürmeye devam etmek motoru kilitler.',
        deepIntro: 'Renk mantığı trafik ışığıyla aynıdır: Kırmızı = DUR, Sarı = DİKKAT/SERVİS, Yeşil/Mavi = AKTİF.',
        deepPoints: [
          '<strong>Kırmızı fren lambası:</strong> El freni çekili veya hidrolik arızası olabilir.'
        ],
        quizKey: 't8_gosterge'
      },
      {
        id: 'K8-05', group: 'ADAS (2026)', tag: '1 Ekim 2026 Güncel', nlTerm: 'Rijhulpsystemen (ADAS)',
        hot: true, hasException: true, signs: [],
        title: 'Sürüş Destek Sistemleri (ADAS) & Sorumluluk',
        rule: 'Cruise Control, ABS, ESP, Şerit Takip (LKA), Kör Nokta Uyarısı ve Otomatik Acil Fren (AEB) sürücüyü DESTEKLER; sorumluluğu asla devralmaz.',
        exception: 'Yağmur, kar, çamur, silik yol çizgisi veya güneş parlaması kamera/sensörleri kör edebilir!',
        trap: '1 Ekim 2026 CBR güncellemesi: Sistem devredeyken bile eller direksiyonda, göz yolda olmalı; Adaptive Cruise Control’e güvenip takip mesafesini ve hız sınırını ihmal etme!',
        deepIntro: 'ABS sert frende tekerleklerin kilitlenmesini önleyip yön vermeni sağlar; ESP savrulmayı dengeler. Ama hiçbiri fizik kurallarını ve buzlanmayı yok etmez.',
        deepPoints: [
          '<strong>AEB (Otomatik Fren):</strong> Yaya veya bisikletliyi her zaman algılayamayabilir.',
          '<strong>ISA / Tabela Okuma:</strong> Geçici çalışma/matris tabelalarını kaçırabilir — gözün hep yolda olsun!',
          '<strong>LKA (Şerit Takip):</strong> Sinyal vermeden şerit değiştirirsen direksiyona müdahale edebilir.'
        ],
        quizKey: 't8_adas'
      }
    ]
  },
  {
    id: 9,
    slug: 'tehlikeyi-fark-etme',
    short: 'Tehlikeyi Fark Etme',
    title: 'Tehlikeyi Fark Etme (Entegre)',
    nlTitle: 'Gevaarherkenning (Geïntegreerd)',
    free: false,
    color: '#dc2626',
    classicHref: '/theory/tr/driving-skills-road-safety',
    desc: 'Animasyonlu sahnelerde tehlikeyi önceden görme: Fren Yap / Gazı Bırak / Devam Et karar mantığı.',
    numbers: [
      ['3 Tepki', 'Fren · Gazı Bırak · Devam', 'Ani tehlike → Fren · Belirsiz → Gazı bırak'],
      ['8 sn', 'Klasik odak/tepki pratiği', 'Önce geniş tara, sonra detaya odaklan'],
      ['Okul / Top', 'En kritik gizli tehlike', 'Topun arkasından çocuk fırlayabilir']
    ],
    cards: [
      {
        id: 'K9-01', group: 'Karar Mantığı', tag: '3 Altın Tepki', nlTerm: 'Remmen / Gas loslaten / Niets doen',
        hot: true, hasException: true, signs: [],
        title: 'Fren Yap vs Gazı Bırak vs Devam Et',
        rule: 'Anında çarpışma/engel riski varsa → FREN. Belirsiz ama potansiyel risk (kavşak, yan kapı, bisikletli) → GAZI BIRAK. Yol açık, net ve risk yoksa → DEVAM ET.',
        exception: 'Çok sert fren yapmadan önce dikiz aynasından arkadaki aracı da hesaba kat — ama önündeki hayat daha önceliklidir.',
        trap: 'Her tehlikeli görünen karede "Fren Yap" seçmek yanlıştır! Risk henüz uzak veya belirsizse doğru cevap genellikle "Gazı Bırak"tır.',
        deepIntro: 'Doğru tepkiyi seçmek için önce hız göstergesine bak: 50 km/s ile park edilmiş araçların arasından geçmek riskliyken, 25 km/s’de devam etmek güvenli olabilir.',
        deepPoints: [
          '<strong>1. Hız göstergesi:</strong> Şu anki hızın ortama uygun mu?',
          '<strong>2. Aynalar:</strong> Arkanda yakın takip eden var mı?',
          '<strong>3. Kaçış alanı:</strong> Çocuk, hayvan veya açılan kapı riski var mı?'
        ],
        fieldPhoto: '/theory/images/driving-skills-road-safety/stopping-distance-phases.jpg',
        fieldCaption: 'Tehlikeyi erken fark etmek tepki süreni kısaltıp güvenli duruş sağlar.',
        quizKey: 't9_fren'
      },
      {
        id: 'K9-02', group: 'Çocuk & Okul', tag: 'Gizli Tehlike', nlTerm: 'Spelende kinderen / Bal',
        hot: true, hasException: false, signs: [{ code: 'J21', label: 'Çocuklar' }],
        title: 'Yola Yuvarlanan Top & Okul Çevresi',
        rule: 'Yola bir top yuvarlanıyorsa veya okul/otobüs çevresindeysen her an bir çocuğun koşacağını varsay ve ayağını frene hazırla.',
        exception: null,
        trap: 'Çocuklar mesafe ve hız algısını yetişkinler gibi değerlendiremez; göz teması kursan bile koşabilirler.',
        deepIntro: 'Park edilmiş yüksek minibüsler ve duran okul otobüsleri görüşü tamamen kapatır.',
        deepPoints: [
          '<strong>Tepki:</strong> Belirgin tehlikede fren; sadece J21 levhası ve boş kaldırımda gazı bırak.'
        ],
        quizKey: 't9_cocuk_top'
      },
      {
        id: 'K9-03', group: 'Hayvan Tehlikesi', tag: 'Orman & Yol', nlTerm: 'Dieren / Overstekend wild',
        hot: true, hasException: false, signs: [{ code: 'J27', label: 'Büyük hayvan' }, { code: 'J28', label: 'Küçük hayvan' }],
        title: 'Yola Çıkan Hayvan ve Atlıya Tepki',
        rule: 'Büyük hayvan (geyik/inek) önünde kontrolsüz manevra yapıp ağaca/karşı şeride kırma; direksiyonu sabit tut ve güvenli şekilde fren yap. Atlıyı yavaş ve sessiz geç.',
        exception: null,
        trap: 'Bir geyik gördüğünde arkasından ikincisinin gelme ihtimali çok yüksektir; atın yanında korna çalmak ve yüksek gaz vermek tehlikelidir!',
        deepIntro: 'Küçük hayvanlarda karşı şeride veya hendeğe ani kırış çok daha büyük kazaya yol açar.',
        deepPoints: [
          '<strong>Alacakaranlık:</strong> Orman yollarında hızı düşür.'
        ],
        fieldPhoto: '/theory/images/traffic-rules/animals-on-road.jpg',
        fieldCaption: 'Hayvanların yanında ani hareketten ve kornadan kaçın.',
        quizKey: 't9_hayvan'
      },
      {
        id: 'K9-04', group: 'Görüş Kısıtı', tag: 'Kör Viraj & Tepe', nlTerm: 'Zichtafstand / Bocht',
        hot: true, hasException: false, signs: [{ code: 'J2', label: 'Sağa viraj' }],
        title: 'Görüş Mesafesi İçinde Durabilme Kuralı',
        rule: 'Her zaman GÖREBİLDİĞİN yol mesafesi içinde tamamen durabilecek kadar hızla ilerle.',
        exception: null,
        trap: 'Kör virajda veya tepe üstünde sollama yapmak ve yol ortasına taşmak ölümcül risktir.',
        deepIntro: 'Tek şeritli dar kırsal yolda görüş mesafesinin YARISI içinde durabilecek hızda gitmelisin (karşıdan gelen de olabilir!).',
        deepPoints: [
          '<strong>Yağmur / sis / gece:</strong> Görüş kısaldıkça hız da aynı oranda düşürülmeli.'
        ],
        fieldPhoto: '/theory/images/driving-skills-road-safety/visible-distance-rule.jpg',
        fieldCaption: 'Her zaman görebildiğin mesafe içinde durabileceğin hızda sür.',
        quizKey: 't9_gorus'
      }
    ]
  }
];

const totalCards = TOPICS.reduce((a, t) => a + t.cards.length, 0);
fs.writeFileSync(OUT_FILE, JSON.stringify({ lang: 'tr', updatedAt: '2026-12-19', topics: TOPICS }, null, 2), 'utf8');
console.log(`SAVED ${TOPICS.length} TOPICS / ${totalCards} HIGH-YIELD CARDS -> ${OUT_FILE}`);
