#!/usr/bin/env node
'use strict';

/**
 * Upgrades Topic 1 (Yolun Kullanımı — K1-01..K1-09) to full-lesson back-side depth:
 *  - 5-6 detailed deepPoints per card
 *  - 2-3 concrete exam scenarios (✓ Doğru / ✕ Yanlış)
 *  - Side-by-side compare cards (with or without RVV SVG signs)
 *  - Golden memoryTip
 *  - 2 verified real field photos per card
 *  - 3 verified unique CBR radio questions per card (quizKeys)
 */

const fs = require('fs');
const path = require('path');

const T_FILE = path.resolve(__dirname, 'data', 'topics-tr.json');
const MAP_FILE = path.resolve(__dirname, '..', '..', 'rule-atlas-prototype', 'data', 'k1_quiz_map.json');

const data = JSON.parse(fs.readFileSync(T_FILE, 'utf8'));
const qMap = JSON.parse(fs.readFileSync(MAP_FILE, 'utf8'));

const RICH = {
  'K1-01': {
    deepIntro: 'Hollanda RVV 1990’a göre her sürücünün temel görevi yolun mümkün olduğunca SAĞ tarafında ilerlemektir. Sol ve orta şeritler yalnızca sollama, şerit seçimi veya yoğun trafik için kullanılır.',
    deepPoints: [
      '<strong>Temel kural (Sağ şerit):</strong> Sağ şerit boşsa otoyolda da şehir içinde de mutlaka sağ şeride geç. "Orta şeritte sabit gidiyorum" demek cezai ihlaldir (onnodig links rijden).',
      '<strong>Kesintisiz beyaz çizgi:</strong> Üzerinden geçmek, şerit değiştirmek ve sollamak kesinlikle yasaktır.',
      '<strong>Kesik + kesintisiz çizgi:</strong> Kesik çizgi <em>senin tarafındaysa</em> geçebilirsin; kesintisiz senin tarafındaysa yasak.',
      '<strong>Çift sürekli çizgi:</strong> İki şeridi kesin olarak ayırır; sollamak ve U dönüşü yasaktır.',
      '<strong>Blok çizgi (blokmarkering):</strong> Kavşak/çıkış/katılım şeridini ayırır; sağındaki blok şeritte ilerleyen araç soldakini geçebilir.',
      '<strong>Taralı alan (verdrijvingsvlak):</strong> Girmek, üzerinden geçmek ve durmak tamamen yasaktır.'
    ],
    memoryTip: 'Sol şerit bir "bekleme salonu" değil, sadece bir "geçiş koridoru"dur — işin bitince sağa dön!',
    examples: [
      { ok: true, text: '3 şeritli otoyolda sağ şerit boşken sol şeritteki kamyonu geçip tekrar sağ şeride dönüyorsun.' },
      { ok: false, text: 'Gece bomboş 3 şeritli otoyolda "rahat olduğu için" sürekli orta şeritte 100 km/s ile ilerliyorsun.' },
      { ok: true, text: 'Yol ayrımında çizginin kesik kısmı senin tarafında olduğu için şerit değiştirip sollama yapıyorsun.' }
    ],
    compare: [
      { title: 'Kesik Beyaz Çizgi', text: 'Güvenli ise şerit değiştirme ve sollama SERBEST.' },
      { title: 'Sürekli Beyaz Çizgi', text: 'Şerit değiştirme ve sollamak YASAK.' },
      { title: 'Kesik + Sürekli', text: 'Sadece çizginin kesik tarafındakine SERBEST.' },
      { title: 'Blok Çizgi', text: 'Yan şerit ayrımı; sağdaki şerit soldakini geçebilir.' }
    ],
    fieldPhoto: '/theory/images/traffic-rules/keep-right-rule.jpg',
    fieldCaption: 'Boş sağ şerit varken orta veya sol şeritte kalınmaz.',
    extraPhoto: '/theory/images/traffic-signs/marking-continuous-broken-combination.jpg',
    extraCaption: 'Kesik ve sürekli çizgi yan yanayken yalnızca kesik taraftaki sürücü geçebilir.',
    quizKeys: qMap.t1_konum
  },
  'K1-02': {
    deepIntro: 'Sollama, kazaların en ağır sonuçlandığı manevralardan biridir. Standart kural her zaman SOLDAN sollamaktır; ancak Hollanda kanunu yalnızca 4 özel durumda sağdan sollamaya izin verir.',
    deepPoints: [
      '<strong>Doğru sollama sırası:</strong> İç ayna → Dış ayna → Sinyal → Omuz üstü kör nokta kontrolü → Soldan geçiş → Tekrar sağa dönüş.',
      '<strong>Sağdan sollamanın serbest olduğu 4 durum:</strong> (1) Yoğun trafik (file), (2) Blok çizginin sağında, (3) Sola dönecek aracı sağdan geçme, (4) Döner kavşak içinde.',
      '<strong>Tramvay özel kuralı:</strong> Normalde soldan sollanır; solda yer yoksa veya güvenlik gerektiriyorsa sağdan da geçilebilir.',
      '<strong>Sollama kesinlikle yasak yerler:</strong> Yaya geçidi (zebra) önünde ve üzerinde, kesintisiz çizgide, F1 levhasında ve görüşün kapalı olduğu viraj/tepede.',
      '<strong>F1 levhası inceliği:</strong> Yalnızca <em>motorlu taşıtları</em> sollamayı yasaklar — bisikletli veya mopedliyi güvenli mesafeyle geçebilirsin.',
      '<strong>Önündeki araç sağdan hatalı solluyorsa:</strong> Hızlanıp engelleme! WVW Madde 5 gereği geçişine izin ver.'
    ],
    memoryTip: 'Zebraya yaklaşırken öndeki araç yavaşladıysa sakın geçme — büyük ihtimalle senin görmediğin bir yaya geçiyordur!',
    examples: [
      { ok: true, text: 'Önündeki araç sola dönüş sinyali verip ortaya yanaştığında sağında yeterli yer varsa sağdan geçiyorsun.' },
      { ok: false, text: 'Yaya geçidinin hemen önünde durmuş bir kamyoneti görüşün kapalıyken sol şeritten hızla geçiyorsun.' },
      { ok: true, text: 'F1 (sollama yasak) levhasından sonra tek sıra giden bir bisikletliyi geniş mesafe bırakarak geçiyorsun.' }
    ],
    compare: [
      { code: 'F1', title: 'Sollama Yasağı', text: 'Motorlu araç sollamak ✕ · Bisiklet/moped ✓' },
      { title: 'Sağdan Geçiş ✓', text: 'File, blok çizgi, sola dönen araç, rotonde.' },
      { title: 'Asla Sollanmaz ✕', text: 'Zebra üstü/önü, kör tepe/viraj, kesiksiz çizgi.' }
    ],
    fieldPhoto: '/theory/images/traffic-rules/overtake-on-left.jpg',
    fieldCaption: 'Standart sollama soldan yapılır; kör nokta kontrolü unutulmaz.',
    extraPhoto: '/theory/images/traffic-rules/no-overtake-pedestrian-crossing.jpg',
    extraCaption: 'Yaya geçidi üzerinde ve hemen önünde araç sollamak kesinlikle yasaktır.',
    quizKeys: qMap.t1_sollama
  },
  'K1-03': {
    deepIntro: 'Hız sınırı levhası görmediğin her yerde Hollanda’nın standart (varsayılan) hız limitleri devreye girer. Yol tipini anlamak için levhalara ve yol çizgilerine birlikte bak.',
    deepPoints: [
      '<strong>Erf / Woonerf (G7):</strong> Yürüme hızı — en fazla <strong>15 km/s</strong>.',
      '<strong>Yerleşim yeri içi (H1 sonrası):</strong> Levha yoksa <strong>50 km/s</strong> (birçok mahallede 30 Zone).',
      '<strong>Yerleşim yeri dışı normal yol (H2 sonrası):</strong> Levha yoksa <strong>80 km/s</strong>.',
      '<strong>Motorlu yol / Autoweg (G3):</strong> Levha yoksa <strong>100 km/s</strong>. İki beyaz çizgi arasındaki <em>yeşil orta şerit</em> bunu doğrular!',
      '<strong>Otoyol / Autosnelweg (G1):</strong> Gündüz (<strong>06:00–19:00</strong>) genel üst sınır <strong>100 km/s</strong>; gece (<strong>19:00–06:00</strong>) aksi levha yoksa <strong>130 km/s</strong>.',
      '<strong>Zone vs normal A1 levhası:</strong> Normal hız levhası bir sonraki kavşakta biter; <em>ZONE</em> levhası ise Einde Zone görene kadar kavşaklarda da bozulmaz!'
    ],
    memoryTip: 'Merdiven: 15 (Erf) → 30 (Zone) → 50 (Şehir) → 80 (Şehir dışı) → 100 (Autoweg / Gündüz Otoyol) → 130 (Gece Otoyol).',
    examples: [
      { ok: true, text: 'Saat 21:00’de 100 km/s tabelası olmayan bir otoyolda hava açıkken 125 km/s ile gidiyorsun.' },
      { ok: false, text: 'Saat 14:00’te gündüz otoyolda "levha göremedim" diye 130 km/s hızla sürüyorsun (gündüz 100 km/s!).' },
      { ok: false, text: '30 Zone içinde kavşaktan sağa döndüğün için hızı 50 km/s’e çıkarıyorsun (Zone bitmedi!).' }
    ],
    compare: [
      { code: 'G7', title: 'Erf (15 km/s)', text: 'Yürüme hızı; çıkışta herkese yol ver.' },
      { code: 'H1', title: 'Şehir İçi (50)', text: 'Aksi levha yoksa varsayılan 50 km/s.' },
      { code: 'G3', title: 'Autoweg (100)', text: 'Yeşil orta çizgi + min. 50 km/s araç.' },
      { code: 'G1', title: 'Otoyol (100/130)', text: '06–19: 100 · 19–06: 130 km/s.' }
    ],
    fieldPhoto: '/theory/images/traffic-signs/speed-limit-road-marking.jpg',
    fieldCaption: 'Yol yüzeyindeki işaretler ve kenar levhaları azami hızı gösterir.',
    extraPhoto: '/theory/images/traffic-signs/sign-zone-application.jpg',
    extraCaption: 'Zone levhası tüm bölgede geçerlidir; kavşaklardan sonra da sona ermez.',
    quizKeys: qMap.t1_hiz_genel
  },
  'K1-04': {
    deepIntro: 'CBR sınavında en çok puan kaybettiren ikili: Park etmek (parkeren) ile Durmak (stilstaan). Yolcu hemen inip biniyorsa veya yük aralıksız yüklenip boşaltılıyorsa bu park değil durmadır.',
    deepPoints: [
      '<strong>DURMAK (stilstaan) bile yasak yerler:</strong> Yaya geçidi üzeri, kavşak içi, tünel içi, bisiklet şeridi/yolu, hemzemin geçit, sürekli sarı çizgi ve E2 (çarpı) levhası.',
      '<strong>Sadece PARK yasak yerler:</strong> Kavşağa/yaya geçidine/demiryoluna <strong>5 m</strong> mesafe içinde, araç giriş-çıkışı (uitrit) önünde, kesik sarı çizgide, E1 (tek çizgi) levhasında ve otobüs durağında (indirme/bindirme ✓).',
      '<strong>Mavi Bölge / Park Diski (E10):</strong> Yalnızca mavi çizgili alanlarda, mavi park diskiyle park edilir.',
      '<strong>Park diski yuvarlama kuralı:</strong> Geldiğin saati bir sonraki yarım saate yuvarla (ör. 14:05 geldiysen <strong>14:30</strong>, 14:30 geldiysen 14:30).',
      '<strong>Otobüs durağı damalı çizgi:</strong> Bekleyip park edemezsin; ama hemen yolcu indirmek/bindirmek serbesttir.',
      '<strong>Yön kuralı:</strong> E1 ve E2 levhaları yalnızca levhanın yerleştirildiği <em>yol tarafında</em> geçerlidir.'
    ],
    memoryTip: 'E1 (tek çizgi) = park ✕ / yolcu ✓. E2 (çarpı X) = park ✕ / yolcu ✕. Kesik sarı = E1, düz sarı = E2.',
    examples: [
      { ok: true, text: 'Kesik sarı çizgide veya E1 levhası altında durup yolcunu hemen indiriyor ve devam ediyorsun.' },
      { ok: false, text: 'E1 levhasının altında "2 dakika markete giriyorum, dörtlüler açık" diyerek aracı bırakıyorsun.' },
      { ok: true, text: 'Mavi bölgeye saat 10:12’de park edip park diskini bir sonraki yarım saate (10:30) ayarlıyorsun.' }
    ],
    compare: [
      { code: 'E1', title: 'Park Yasak', text: 'Park ✕ · Yolcu/Yük ✓ · Kesik sarı çizgi' },
      { code: 'E2', title: 'Durmak Yasak', text: 'Park ✕ · Yolcu/Yük ✕ · Düz sarı çizgi' },
      { code: 'E10', title: 'Mavi Zone', text: 'Mavi çizgi + yuvarlanmış park diski' }
    ],
    fieldPhoto: '/theory/images/traffic-rules/parking-disc-blue-zone.jpg',
    fieldCaption: 'Mavi çizgili bölgede (E10) varış saati bir sonraki yarım saate yuvarlanır.',
    extraPhoto: '/theory/images/traffic-rules/no-stop-yellow-line.jpg',
    extraCaption: 'Sürekli sarı çizgide durmak ve yolcu indirmek bile yasaktır.',
    quizKeys: qMap.t1_park_durma
  },
  'K1-05': {
    deepIntro: 'Hollanda’da bisiklet altyapısı 3 ayrı sınıfa ayrılır: Bisiklet yolu (fietspad), Bisiklet şeridi (fietsstrook) ve Öneri şeridi (suggestiestrook). Üçünün kuralları birbirinden farklıdır!',
    deepPoints: [
      '<strong>Zorunlu bisiklet yolu (G11):</strong> Ana yoldan ayrı veya levhalıdır; otomobil asla giremez, park edemez ve duramaz.',
      '<strong>Düz çizgili bisiklet şeridi (sembollü):</strong> Otomobil için girmek, üzerinden geçmek, durmak ve park etmek tamamen yasaktır.',
      '<strong>Kesik çizgili bisiklet şeridi (sembollü):</strong> Gerekiyorsa sürücü üzerinden geçebilir/kullanabilir; ama durmak ve park etmek yasaktır!',
      '<strong>Öneri şeridi (suggestiestrook):</strong> Kırmızı asfaltlı olsa da üzerinde <em>bisiklet sembolü yoktur</em>. Yasal olarak normal yolun parçasıdır; park yasağı yoksa durmak bile farklı değerlendirilir.',
      '<strong>Dönüş sırasında:</strong> Sağa dönerken bisiklet şeridini kesmeden önce ayna + sağ omuz kör nokta kontrolü şarttır!'
    ],
    memoryTip: 'Bisiklet sembolü + DÜZ çizgi = dokunma! Bisiklet sembolü + KESİK çizgi = geçebilirsin ama park ✕!',
    examples: [
      { ok: true, text: 'Kesik çizgili bisiklet şeridine, yakınında bisikletli yokken sağa dönüş hazırlığı için geçiyorsun.' },
      { ok: false, text: 'Üzerinde bisiklet sembolü olan düz çizgili kırmızı şeritte "kısa süreliğine" duruyorsun.' },
      { ok: true, text: 'Kırmızı asfaltlı ama bisiklet sembolü bulunmayan öneri şeridinde (suggestiestrook) kurallara uyarak ilerliyorsun.' }
    ],
    compare: [
      { code: 'G11', title: 'Bisiklet Yolu', text: 'Otomobil girmesi tamamen yasak.' },
      { title: 'Düz Bisiklet Şeridi', text: 'Sembollü düz çizgi: geçme ✕, park ✕.' },
      { title: 'Kesik Bisiklet Şeridi', text: 'Sembollü kesik çizgi: geçme ✓, park ✕.' },
      { title: 'Öneri Şeridi', text: 'Sembol YOK: yasal bisiklet şeridi değil.' }
    ],
    fieldPhoto: '/theory/images/traffic-rules/solid-bike-lane-no-entry.jpg',
    fieldCaption: 'Bisiklet sembollü kesiksiz şeride otomobil giremez ve duramaz.',
    extraPhoto: '/theory/images/traffic-signs/marking-bicycle-symbol.jpg',
    extraCaption: 'Yol üzerindeki bisiklet sembolü şeridin yasal statüsünü belirler.',
    quizKeys: qMap.t1_bisiklet_serit
  },
  'K1-06': {
    deepIntro: 'Dönüşten önce doğru konumlanmak (voorsorteren) hem kendi güvenliğini hem arkadaki trafiğin akışını korur. En kritik ayrıntı: yol tek yönlü mü, yoksa iki yönlü mü?',
    deepPoints: [
      '<strong>Sağa dönüş (her yolda):</strong> Mümkün olduğunca sağa yanaş — ancak düz bisiklet şeridini veya kaldırım kenarını gereksiz kapatma.',
      '<strong>İki yönlü yolda sola dönüş:</strong> Karşıdan gelen trafiğe engel olmadan yolun <em>eksen çizgisine (ortasına)</em> yakın konumlan.',
      '<strong>Tek yönlü yolda sola dönüş (C3):</strong> Karşıdan araç gelmeyeceği için yolun <em>en sol kenarına</em> yanaş!',
      '<strong>Erken sinyal:</strong> Şehir içinde ve dışında dönüşten önce arkadakilerin tepki vereceği kadar erken sinyal yak.',
      '<strong>Büyük araçlar:</strong> Kamyon/otobüs sağa dönerken önce sola açılabilir; arkasındaki sağ boşluğa asla dalma!'
    ],
    memoryTip: 'İki yönlüde sola = ORTAYA. Tek yönlüde sola = EN SOLA. Sağa = SAĞA.',
    examples: [
      { ok: true, text: 'Tek yönlü sokaktan sola dönerken yolun sol kenarına yanaşıp sağından düz gidecek araçlara yer bırakıyorsun.' },
      { ok: false, text: 'Sağa dönüş sinyali vermiş bir kamyonetin sağındaki boşluğa girip geçmeye çalışıyorsun.' },
      { ok: true, text: 'İki yönlü yolda sola dönmek için orta çizginin hemen sağında bekliyorsun.' }
    ],
    compare: [
      { title: 'Sağa Dönüş', text: 'Sağ kenara yanaş; bisiklet şeridine dikkat.' },
      { title: 'İki Yön → Sola', text: 'Yol ortasının (eksen çizgisi) sağına konumlan.' },
      { code: 'C3', title: 'Tek Yön → Sola', text: 'En sol kenara yanaş (karşı trafik yok).' }
    ],
    fieldPhoto: '/theory/images/traffic-rules/turn-positioning.jpg',
    fieldCaption: 'Dönüşte doğru konumlanma kavşak tıkanıklığını ve kazaları önler.',
    extraPhoto: '/theory/images/traffic-signs/direction-arrows-road.jpg',
    extraCaption: 'Yol üzerindeki yön oklarına kavşağa girmeden önce uyulmalıdır.',
    quizKeys: qMap.t1_donus
  },
  'K1-07': {
    deepIntro: 'Sınavda hız sorusu çözerken sadece yol tipine değil, kendi aracının cinsine de bak! Çünkü bazı araçlarda 130 km/s levhası olsa bile çok daha düşük özel üst sınırlar geçerlidir.',
    deepPoints: [
      '<strong>Otomobil + römork/karavan (toplam ≤3.500 kg):</strong> Otoyol ve autoweg’de en fazla <strong>90 km/s</strong>; şehir dışı normal yolda <strong>80 km/s</strong>.',
      '<strong>Ağır araç / kamyon (>3.500 kg):</strong> Otoyol ve autoweg’de en fazla <strong>80 km/s</strong>.',
      '<strong>Bromfiets (moped, sarı plaka):</strong> Şehir içi yolda <strong>45 km/s</strong>, şehir içi bisiklet yolunda <strong>30 km/s</strong>, şehir dışı bisiklet yolunda <strong>40 km/s</strong>.',
      '<strong>Snorfiets (mavi plaka):</strong> En fazla <strong>25 km/s</strong> (kask zorunlu!).',
      '<strong>Brommobiel (mini 4 tekerlekli):</strong> En fazla <strong>45 km/s</strong>; otoyol ve autoweg’e giremez.',
      '<strong>Traktör / tarım aracı (T):</strong> Normalde <strong>25–40 km/s</strong> (araç onayına ve yola bağlı).'
    ],
    memoryTip: 'Römork bağladığın an otoyol tavanın 90 km/s’dir — 100 veya 130 levhası seni ilgilendirmez!',
    examples: [
      { ok: true, text: 'Karavanlı aracınla 100 km/s levhalı otoyolda 90 km/s’yi geçmeden ilerliyorsun.' },
      { ok: false, text: 'Şehir içindeki bisiklet yolunda (G12a) sarı plakalı mopedle 45 km/s gidiyorsun (limit 30!).' },
      { ok: false, text: 'Brommobiel (mini araba) ile G3 motorlu yola (autoweg) giriyorsun.' }
    ],
    compare: [
      { title: 'Otomobil + Römork', text: 'G1/G3: 90 km/s · Şehir dışı: 80 km/s' },
      { title: 'Kamyon (>3.500 kg)', text: 'Otoyol / Autoweg: 80 km/s' },
      { title: 'Moped (Sarı Plaka)', text: 'Yol: 45 · Şehir içi bisiklet yolu: 30 km/s' },
      { title: 'Snorfiets (Mavi)', text: 'En fazla 25 km/s (kask zorunlu)' }
    ],
    fieldPhoto: '/theory/images/traffic-rules/motorway-restricted-users.jpg',
    fieldCaption: 'Traktör, moped, bisiklet ve brommobiel otoyol/autoweg’e giremez.',
    extraPhoto: '/theory/images/traffic-rules/moped-path-rules.jpg',
    extraCaption: 'Mopedin hız limiti yolda ve bisiklet yolunda farklıdır.',
    quizKeys: qMap.t1_ozel_hiz
  },
  'K1-08': {
    deepIntro: 'Engelli Park Kartı (GPK / mavi kart) sahibine önemli park kolaylıkları tanır — ancak bu kart "istediğim her yere park edebilirim" izni değildir. Hangi yerde izin var, hangisinde kesin yasak mutlaka ayır.',
    deepPoints: [
      '<strong>Kartın geçerli sayılma şartı:</strong> Geçerli mavi kart ön camın iç tarafında dışarıdan net okunacak biçimde durmalıdır.',
      '<strong>İzinli yerler (park diskiyle maks. 3 saat):</strong> E1 park yasağı levhası altı, kesik sarı çizgi ve genel zaman sınırlı park alanları.',
      '<strong>Ücretli park alanları:</strong> Belediyeden belediyeye değişebilir; girişteki levha/kuralı kontrol et.',
      '<strong>Plakalı E6 levhası:</strong> E6 altında belirli bir plaka yazıyorsa o yer <em>yalnızca o araca</em> aittir.',
      '<strong>GPK ile bile KESİNLİKLE YASAK yerler:</strong> E2 durmak yasak, sürekli sarı çizgi, yaya geçidi (zebra), kavşak içi, tünel ve trafik güvenliğini bozan noktalar!',
      '<strong>Yabancı kartlar:</strong> AB/AEA ve Hollanda tarafından tanınan yabancı engelli park kartları da aynı şartlarda geçerlidir.'
    ],
    memoryTip: 'GPK = E1 & kesik sarı çizgide 3 saat (diskle) ✓ · E2, düz sarı çizgi ve yaya geçidinde ASLA ✕!',
    examples: [
      { ok: true, text: 'Engelli yolcuyla birlikte E1 park yasağı altında ön cama mavi kart + 3 saatlik park diski koyuyorsun.' },
      { ok: false, text: 'Engelli kartı olan annenin arabasıyla tek başına markete gidip engelli yerine park ediyorsun.' },
      { ok: false, text: 'Engelli kartın olduğu için sürekli sarı çizginin üzerine park ediyorsun.' }
    ],
    compare: [
      { code: 'E6', title: 'GPK İzinli ✓', text: 'E1 / kesik sarı çizgide park diskiyle 3 saat.' },
      { code: 'E2', title: 'GPK ile de Yasak ✕', text: 'Düz sarı çizgi, zebra, kavşak, tünel.' },
      { title: 'Plakalı E6', text: 'Sadece altındaki plaka sahibi park edebilir.' }
    ],
    fieldPhoto: '/theory/images/special-provisions/disability-card-displayed-windscreen.jpg',
    fieldCaption: 'Geçerli mavi engelli park kartı ön camda net şekilde görünür olmalıdır.',
    extraPhoto: '/theory/images/special-provisions/three-hour-parking-disc-rule.jpg',
    extraCaption: 'Park yasağında (E1/kesik sarı) en fazla 3 saat için park diski şarttır.',
    quizKeys: qMap.t1_engelli
  },
  'K1-09': {
    deepIntro: 'Fermuar geçişi (ritsen) ve yoğun trafik (file) kuralları trafiğin daha hızlı ve stressiz akmasını sağlar. Şerit erken boşaltmak değil, sonuna kadar kullanmak doğrudur!',
    deepPoints: [
      '<strong>Fermuar (ritsen) kuralı:</strong> Bir şerit kapanıyorsa kapanma noktasına kadar her iki şeridi de doldur; tam birleşmede 1 soldan 1 sağdan sırayla geç.',
      '<strong>Önündeki sürücünün görevi:</strong> Biten şeritten gelen tek bir araca birleşme noktasında güvenli boşluk aç.',
      '<strong>File (yoğun trafik) içinde sağdan geçme:</strong> Tüm şeritler dolu ve yavaş akıyorsa sağ şeridin daha hızlı gitmesi serbesttir!',
      '<strong>Zikzak yasağı:</strong> Yoğun trafikte bir şeritten diğerine sürekli atlamak tehlikeli ve gereksizdir.',
      '<strong>Kuyruk sonu uyarısı:</strong> Otoyolda ani duran/yavaşlayan trafik görünce dörtlü flaşörlerini yakıp arkadaki sürücüyü uyar.'
    ],
    memoryTip: 'Biten şeridi 500 m önceden boşaltma — sonuna kadar sür ve tam birleşmede fermuar gibi 1-1 birleş!',
    examples: [
      { ok: true, text: 'Sol şerit 300 m ileride kapanıyorsa sonuna kadar ilerleyip fermuar düzeniyle sağ şeride katılıyorsun.' },
      { ok: false, text: 'Sağ şeritteki araçlar yavaşlıyor diye erken soldan girenleri engellemek için iki şeridin ortasında sürüyorsun.' },
      { ok: true, text: 'Otoyolda yoğun trafikte (file) kendi sağ şeridin daha hızlı aktığı için sol şerittekileri sağdan geçiyorsun.' }
    ],
    compare: [
      { title: 'Fermuar (Ritsen) ✓', text: 'Sonuna kadar sür → birleşmede 1’er 1’er geç.' },
      { title: 'File (Yoğun Trafik) ✓', text: 'Sağ şerit hızlı akıyorsa geçmek serbest.' },
      { title: 'Şerit Blokajı ✕', text: 'İki şeridin ortasına geçip geçişi kesmek yasak.' }
    ],
    fieldPhoto: '/theory/images/traffic-rules/traffic-jam-rules.jpg',
    fieldCaption: 'Yoğun trafikte sağ şeridin daha hızlı akması sağdan sollama ihlali değildir.',
    extraPhoto: '/theory/images/traffic-signs/marking-block-markings.jpg',
    extraCaption: 'Blok çizgili birleşme şeritleri trafiği düzenler; erken sıkışma yapma.',
    quizKeys: qMap.t1_ritsen
  }
};

const t1 = data.topics.find((t) => t.id === 1);
if (!t1) throw new Error('Topic 1 not found');
t1.cards = t1.cards.map((c) => (RICH[c.id] ? { ...c, ...RICH[c.id] } : c));
data.updatedAt = '2026-12-19';
fs.writeFileSync(T_FILE, JSON.stringify(data, null, 2), 'utf8');
console.log('UPGRADED TOPIC 1 (9 FULL-LESSON CARDS):');
for (const c of t1.cards) {
  console.log(`  ${c.id}: pts=${c.deepPoints.length} ex=${c.examples.length} cmp=${c.compare.length} photos=${(c.fieldPhoto?1:0)+(c.extraPhoto?1:0)} quizzes=${c.quizKeys.length}`);
}
