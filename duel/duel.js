(function () {
  'use strict';

  const SUPABASE_URL = 'https://rvbcsakzfadhtlfeigus.supabase.co';
  const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ2YmNzYWt6ZmFkaHRsZmVpZ3VzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEzNjE0NTAsImV4cCI6MjA4NjkzNzQ1MH0.jU0Yt5pMurD9vhZeDTQCasQLkz-saZlhWekXDgUegRs';
  const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
  });

  const LANGS = ['en', 'nl', 'tr', 'ar', 'ru', 'fa', 'es'];
  const RTL = { ar: true, fa: true };
  const HOME = { en: '/', nl: '/nl/', tr: '/tr/', ar: '/ar/', ru: '/ru/', fa: '/fa/', es: '/es/' };

  const I18N = {
    en: {
      pill: '⚔️ LIVE 1v1 · WIN 2X PACKAGE',
      hero_title: '1v1 Dutch Driving Theory Duel',
      hero_desc: 'Send real CBR theory questions to another player or our AI rival in turns (10 questions each + Sudden Death overtime). Win to automatically double your 1–30 day package duration!',
      signup_play: 'Free Sign Up & Play →', signin: 'Sign In', back_home: '← Home',
      lobby_title: 'Ready for a Theory Duel?',
      lobby_desc: 'Each player sends 10 random questions from our 321-question CBR bank. Tied after 10? Sudden Death overtime continues until a winner is crowned!',
      online_title: '🟢 Players Ready for a Duel', challenge: '⚔️ Challenge',
      m_quick_t: 'Quick Match', m_quick_d: 'Matches you with a live player searching right now — or launches an AI rival if none is waiting.', m_quick_b: 'Find Match →',
      m_bot_t: 'Duel vs. AI Rival', m_bot_d: 'Start immediately with zero wait. Beat the AI rival to unlock your 2X package duration reward!', m_bot_b: 'Play vs. AI →',
      m_friend_t: 'Invite a Friend', m_friend_d: 'Create a private room link, share it on WhatsApp, and challenge your friend 1-on-1 in your own languages.', m_friend_b: 'Create Room Link',
      leave: 'Leave Match', play_again: 'Play Again', view_packs: 'View Packages →',
      r_pvp: 'PvP 2X Right', r_bot: 'AI Bot 2X Right', r_ready: 'Available', r_active: 'ACTIVE (24h)', r_used: 'Used',
      r_use_btn: '🎁 Use 2X Reward Now →',
      your_turn_send: 'Your turn! Send a random question to your opponent:',
      btn_send_q: '⚡ Send Question to Opponent',
      opp_sending: 'Opponent is picking a question for you...',
      your_turn_ans: 'Opponent sent you this question! Answer in time:',
      opp_answering: 'Waiting for opponent to answer your question...',
      overtime: '⚡ SUDDEN DEATH OVERTIME',
      round_lbl: 'Turn',
      correct: '✅ Correct!', wrong: '❌ Incorrect', timeout: '⏱ Time is up!',
      opp_correct: 'Opponent answered correctly!', opp_wrong: 'Opponent missed it!',
      you_win: 'You Won the Duel!', you_lose: 'Opponent Won This Time!',
      reward_unlocked_t: '🏆 2X Package Reward Unlocked!',
      reward_unlocked_d: 'Valid for 24 hours on Daily (1–10d), 14-Day & 30-Day packages (e.g. 3 days → 6 days, 14 → 28 days, 30 → 60 days). Applied automatically at checkout!',
      reward_already_d: 'Great victory! You already claimed your 2X reward for this mode.',
      use_x2_cta: '🎁 Claim My 2X Package Now →',
      searching_t: 'Searching for a live opponent...', searching_d: 'Looking for players online right now. Starting AI rival shortly if none joins.',
      cancel: 'Cancel', start_ai_now: 'Play AI Now',
      room_t: 'Private Duel Room Ready!', room_d: 'Send this link to your friend. The duel starts the moment they open it:',
      copy_link: 'Copy Link', copied: 'Copied ✓', share_wa: 'WhatsApp',
      inc_t: 'Incoming Duel Challenge!', inc_d: '{name} challenges you to a 1v1 Theory Duel!',
      accept: 'Accept ⚔️', decline: 'Decline',
      waiting_acc_t: 'Challenge Sent!', waiting_acc_d: 'Waiting for {name} to accept...',
      declined: 'Challenge was declined.', opp_left: 'Opponent left the match.',
      ai_name: 'CBR AI Coach', you: 'You',
      chat_title: '💬 Live Chat', chat_ph: 'Write a message...', chat_send: 'Send',
      chat_mute: '🔕 Mute chat', chat_unmute: '🔔 Enable chat',
      chat_muted_note: 'You muted messages for this match.',
      q_gl: '👋 Good luck!', q_nice: '👏 Nice one!', q_hard: '😅 Tough question!',
      q_fast: '🔥 So fast!', q_again: '🔄 Rematch?', q_gg: '🤝 Good game!',
      seo_h: 'How the Free 1v1 CBR Theory Duel Works',
      seo_p1: 'ExamTheorie 1v1 Theory Duel is a free, real-time Dutch driving theory (CBR Rijbewijs B) multiplayer quiz game available in 7 languages. Compete against live online learners, invite a friend with a private WhatsApp link, or practice immediately against our AI rival.',
      seo_p2: 'Every duel draws from a dedicated 321-question CBR RVV 1990 pool (139 traffic rules & road safety questions plus 182 official Dutch traffic sign questions) — completely separate from our 50 full CBR mock exams. Both players see the exact same questions in their own chosen language.'
    },
    tr: {
      pill: '⚔️ CANLI 1v1 · KAZAN, PAKETİNİ x2 YAP',
      hero_title: '1v1 Hollanda Ehliyet Teori Düellosu',
      hero_desc: 'Başka bir kullanıcıya veya Akıllı Rakibe (Bot) sırayla CBR soruları gönder (kişi başı 10 soru + beraberlikte Altın Tur uzatma). Kazan ve 1–30 günlük paket süreni otomatik 2 katına çıkar!',
      signup_play: 'Ücretsiz Kayıt Ol ve Oyna →', signin: 'Giriş Yap', back_home: '← Ana Sayfa',
      lobby_title: 'Teori Düellosuna Hazır mısın?',
      lobby_desc: '321 soruluk özel CBR havuzundan sırayla birbirinize 10’ar soru gönderin. Berabere kalırsanız biri kazanana kadar Altın Tur devam eder!',
      online_title: '🟢 Şu An Düelloya Hazır Oyuncular', challenge: '⚔️ Meydan Oku',
      m_quick_t: 'Hızlı Maç', m_quick_d: 'Şu an arayan gerçek bir oyuncuyla eşleştirir — bekleyen yoksa anında Akıllı Rakiple başlatır.', m_quick_b: 'Rakip Bul →',
      m_bot_t: 'Akıllı Rakibe (Bot) Karşı', m_bot_d: 'Hiç beklemeden hemen başla. Bot’u yenerek 24 saatlik x2 paket süresi ödülünü aç!', m_bot_b: 'Bot ile Oyna →',
      m_friend_t: 'Arkadaşını Davet Et', m_friend_d: 'Özel oda linki oluştur, WhatsApp’tan arkadaşına at ve kendi dillerinizde 1’e 1 canlı yarışın.', m_friend_b: 'Oda Linki Oluştur',
      leave: 'Maçtan Çık', play_again: 'Tekrar Oyna', view_packs: 'Paketleri Gör →',
      r_pvp: 'Canlı x2 Hakkı', r_bot: 'Bot x2 Hakkı', r_ready: 'Hazır', r_active: 'AKTİF (24s)', r_used: 'Kullanıldı',
      r_use_btn: '🎁 x2 Ödülümü Kullan →',
      your_turn_send: 'Sıra sende! Havuzdan rakibine rastgele 1 soru gönder:',
      btn_send_q: '⚡ Rakibe Soru Gönder',
      opp_sending: 'Rakibin senin için soru seçiyor...',
      your_turn_ans: 'Rakibin sana bu soruyu gönderdi! Süre bitmeden cevapla:',
      opp_answering: 'Rakibin gönderdiğin soruyu cevaplıyor...',
      overtime: '⚡ ALTIN TUR (UZATMA)',
      round_lbl: 'Tur',
      correct: '✅ Doğru Bildin!', wrong: '❌ Yanlış Cevap', timeout: '⏱ Süre Doldu!',
      opp_correct: 'Rakibin doğru bildi!', opp_wrong: 'Rakibin yanlış yaptı!',
      you_win: 'Düelloyu Kazandın!', you_lose: 'Bu Sefer Rakibin Kazandı!',
      reward_unlocked_t: '🏆 x2 Paket Ödülün Açıldı!',
      reward_unlocked_d: '24 saat içinde alacağın Günlük (1–10 gün), 14 Günlük veya 30 Günlük paketin süresi otomatik 2 katına çıkar (ör. 3 gün → 6 gün, 14 → 28 gün, 30 → 60 gün)!',
      reward_already_d: 'Tebrikler! Bu moddaki x2 ödül hakkını daha önce kazandın.',
      use_x2_cta: '🎁 x2 Paketimi Şimdi Al →',
      searching_t: 'Canlı rakip aranıyor...', searching_d: 'Şu an eşleşmeye hazır oyuncu aranıyor; bulunamazsa Akıllı Rakip ile başlayacak.',
      cancel: 'İptal', start_ai_now: 'Hemen Botla Başla',
      room_t: 'Özel Düello Odası Hazır!', room_d: 'Bu linki arkadaşına gönder; linki açtığı anda maç başlar:',
      copy_link: 'Linki Kopyala', copied: 'Kopyalandı ✓', share_wa: 'WhatsApp',
      inc_t: 'Düello Daveti Geldi!', inc_d: '{name} seni 1v1 Teori Düellosuna davet ediyor!',
      accept: 'Kabul Et ⚔️', decline: 'Reddet',
      waiting_acc_t: 'Davet Gönderildi!', waiting_acc_d: '{name} kabul etmesi bekleniyor...',
      declined: 'Davet reddedildi.', opp_left: 'Rakip maçtan ayrıldı.',
      ai_name: 'CBR Akıllı Rakip', you: 'Sen',
      chat_title: '💬 Canlı Sohbet', chat_ph: 'Mesaj yaz...', chat_send: 'Gönder',
      chat_mute: '🔕 Mesaj almak istemiyorum', chat_unmute: '🔔 Mesajları aç',
      chat_muted_note: 'Bu maçta mesaj almayı kapattın.',
      q_gl: '👋 İyi şanslar!', q_nice: '👏 Harika!', q_hard: '😅 Zor soruydu!',
      q_fast: '🔥 Çok hızlısın!', q_again: '🔄 Bir el daha?', q_gg: '🤝 Tebrikler!',
      seo_h: 'Ücretsiz 1v1 CBR Teori Düellosu Nasıl Çalışır?',
      seo_p1: 'ExamTheorie 1v1 Teori Düellosu, 7 dilde oynanabilen ücretsiz ve canlı bir Hollanda ehliyet teorisi (CBR B sınıfı) bilgi yarışmasıdır. Çevrimiçi oyuncularla yarışabilir, WhatsApp üzerinden özel oda linkiyle arkadaşını davet edebilir veya hemen Akıllı Rakibe karşı pratik yapabilirsin.',
      seo_p2: 'Her düello, 50 resmi deneme sınavımızdan tamamen ayrı 321 soruluk özel CBR RVV 1990 havuzundan (139 trafik kuralı ve sürüş güvenliği sorusu + 182 resmi Hollanda trafik levhası sorusu) seçilir. İki oyuncu da aynı soruları kendi seçtiği dilde görür.'
    },
    nl: {
      pill: '⚔️ LIVE 1v1 · WIN 2X PAKKETDUUR',
      hero_title: '1v1 CBR Auto Theorie Duel',
      hero_desc: 'Stuur om de beurt echte CBR-vragen naar een andere speler of onze AI-rivaal (10 vragen elk + Sudden Death verlenging). Win en verdubbel automatisch je 1–30 dagen pakket!',
      signup_play: 'Gratis Registreren & Spelen →', signin: 'Inloggen', back_home: '← Home',
      lobby_title: 'Klaar voor een Theorie Duel?',
      lobby_desc: 'Elke speler stuurt 10 willekeurige vragen uit onze 321-vragen CBR-bank. Gelijkspel na 10? Sudden Death gaat door tot er een winnaar is!',
      online_title: '🟢 Spelers Klaar voor een Duel', challenge: '⚔️ Daag uit',
      m_quick_t: 'Snelle Match', m_quick_d: 'Koppelt je direct aan een online speler — of start met onze AI-rivaal als er niemand wacht.', m_quick_b: 'Zoek Match →',
      m_bot_t: 'Duel vs. AI-Rivaal', m_bot_d: 'Direct starten zonder wachten. Versla de AI om je 2X pakketduur beloning vrij te spelen!', m_bot_b: 'Speel vs. AI →',
      m_friend_t: 'Nodig een Vriend Uit', m_friend_d: 'Maak een privé-link, deel via WhatsApp en speel 1-op-1 in jullie eigen taal.', m_friend_b: 'Maak Kamerlink',
      leave: 'Verlaat Match', play_again: 'Opnieuw Spelen', view_packs: 'Bekijk Pakketten →',
      r_pvp: 'PvP 2X Recht', r_bot: 'AI Bot 2X Recht', r_ready: 'Beschikbaar', r_active: 'ACTIEF (24u)', r_used: 'Gebruikt',
      r_use_btn: '🎁 Gebruik 2X Beloning →',
      your_turn_send: 'Jouw beurt! Stuur een willekeurige vraag naar je tegenstander:',
      btn_send_q: '⚡ Stuur Vraag',
      opp_sending: 'Tegenstander kiest een vraag voor jou...',
      your_turn_ans: 'Je tegenstander stuurde deze vraag! Beantwoord op tijd:',
      opp_answering: 'Wachten tot tegenstander antwoordt...',
      overtime: '⚡ SUDDEN DEATH VERLENGING',
      round_lbl: 'Beurt',
      correct: '✅ Goed!', wrong: '❌ Fout', timeout: '⏱ Tijd om!',
      opp_correct: 'Tegenstander had het goed!', opp_wrong: 'Tegenstander had het fout!',
      you_win: 'Je hebt het Duel Gewonnen!', you_lose: 'Tegenstander Heeft Gewonnen!',
      reward_unlocked_t: '🏆 2X Pakketbeloning Vrijgespeeld!',
      reward_unlocked_d: '24 uur geldig op Dagpakketten (1–10d), 14-Daags & 30-Daags pakket (bijv. 3 → 6 dagen, 14 → 28 dagen, 30 → 60 dagen). Automatisch toegepast!',
      reward_already_d: 'Mooie overwinning! Je hebt de 2X beloning voor deze modus al geclaimd.',
      use_x2_cta: '🎁 Claim Mijn 2X Pakket →',
      searching_t: 'Tegenstander zoeken...', searching_d: 'Bezig met zoeken naar een live speler; anders starten we direct met de AI.',
      cancel: 'Annuleren', start_ai_now: 'Direct vs. AI',
      room_t: 'Privé Duelkamer Klaar!', room_d: 'Deel deze link met je vriend — het duel start zodra hij/zij opent:',
      copy_link: 'Kopieer Link', copied: 'Gekopieerd ✓', share_wa: 'WhatsApp',
      inc_t: 'Duel-uitdaging!', inc_d: '{name} daagt je uit voor een 1v1 Theorie Duel!',
      accept: 'Accepteren ⚔️', decline: 'Weigeren',
      waiting_acc_t: 'Uitdaging Verstuurd!', waiting_acc_d: 'Wachten op {name}...',
      declined: 'Uitdaging geweigerd.', opp_left: 'Tegenstander heeft de match verlaten.',
      ai_name: 'CBR AI Coach', you: 'Jij',
      chat_title: '💬 Live Chat', chat_ph: 'Typ een bericht...', chat_send: 'Stuur',
      chat_mute: '🔕 Geen berichten ontvangen', chat_unmute: '🔔 Chat aanzetten',
      chat_muted_note: 'Je hebt berichten voor deze match uitgezet.',
      q_gl: '👋 Veel succes!', q_nice: '👏 Goed gedaan!', q_hard: '😅 Lastige vraag!',
      q_fast: '🔥 Lekker snel!', q_again: '🔄 Nog een potje?', q_gg: '🤝 Goed gespeeld!',
      seo_h: 'Hoe het Gratis 1v1 CBR Theorie Duel Werkt',
      seo_p1: 'ExamTheorie 1v1 Theorie Duel is een gratis live multiplayer quiz voor het Nederlandse CBR auto theorie-examen (Rijbewijs B) in 7 talen. Speel tegen online leerlingen, nodig een vriend uit via een WhatsApp-link of oefen direct tegen onze AI-rivaal.',
      seo_p2: 'Elk duel gebruikt een aparte CBR RVV 1990 vragenbank van 321 vragen (139 verkeersregels & veiligheid + 182 officiële Nederlandse verkeersborden) — volledig gescheiden van onze 50 volledige proefexamens. Beide spelers zien dezelfde vragen in hun eigen taal.'
    },
    ar: {
      pill: '⚔️ تحدي مباشر 1 ضد 1 · اربح مضاعفة باقتك 2X',
      hero_title: 'تحدي التيوري الهولندي 1 ضد 1',
      hero_desc: 'أرسل أسئلة CBR حقيقية للاعب آخر أو للمنافس الذكي بالتناوب (10 أسئلة لكل لاعب + أشواط إضافية عند التعادل). اربح التحدي لضمان مضاعفة مدة باقتك (1–30 يوماً) تلقائياً!',
      signup_play: 'سجّل مجاناً والعب الآن ←', signin: 'تسجيل الدخول', back_home: 'الرئيسية →',
      lobby_title: 'هل أنت مستعد لتحدي التيوري؟',
      lobby_desc: 'يرسل كل لاعب 10 أسئلة عشوائية من بنك خاص يضم 321 سؤالاً. تعادل بعد 10 أسئلة؟ يستمر التحدي حتى يفوز أحدكما!',
      online_title: '🟢 لاعبون جاهزون للتحدي الآن', challenge: '⚔️ تحدّى',
      m_quick_t: 'مباراة سريعة', m_quick_d: 'تطابقك فوراً مع لاعب حقيقي متصل الآن — أو تبدأ ضد المنافس الذكي بدون انتظار.', m_quick_b: 'ابحث عن منافس ←',
      m_bot_t: 'تحدي ضد الذكاء الاصطناعي', m_bot_d: 'ابدأ فوراً بدون انتظار. اهزم المنافس الذكي لفتح مكافأة مضاعفة الباقة 2X!', m_bot_b: 'العب ضد الذكاء الاصطناعي ←',
      m_friend_t: 'ادعُ صديقاً', m_friend_d: 'أنشئ رابط غرفة خاصة وشاركه عبر واتساب لتتنافسا 1 ضد 1 كلٌ بلغته.', m_friend_b: 'إنشاء رابط غرفة',
      leave: 'مغادرة المباراة', play_again: 'العب مجدداً', view_packs: 'عرض الباقات ←',
      r_pvp: 'حق 2X ضد لاعب', r_bot: 'حق 2X ضد البوت', r_ready: 'متاح', r_active: 'نشط (24 ساعة)', r_used: 'مُستخدم',
      r_use_btn: '🎁 استخدم مكافأة 2X الآن ←',
      your_turn_send: 'دورك! أرسل سؤالاً عشوائياً لمنافسك:',
      btn_send_q: '⚡ أرسل سؤالاً للمنافس',
      opp_sending: 'منافسك يختار سؤالاً لك...',
      your_turn_ans: 'أرسل لك منافسك هذا السؤال! أجب قبل انتهاء الوقت:',
      opp_answering: 'بانتظار إجابة منافسك على سؤالك...',
      overtime: '⚡ شوط إضافي حاسم',
      round_lbl: 'جولة',
      correct: '✅ إجابة صحيحة!', wrong: '❌ إجابة خاطئة', timeout: '⏱ انتهى الوقت!',
      opp_correct: 'أجاب منافسك بشكل صحيح!', opp_wrong: 'أخطأ منافسك!',
      you_win: 'لقد فزت بالتحدي!', you_lose: 'فاز منافسك هذه المرة!',
      reward_unlocked_t: '🏆 تم فتح مكافأة مضاعفة الباقة 2X!',
      reward_unlocked_d: 'صالحة لمدة 24 ساعة على الباقات اليومية (1–10 أيام) و14 يوماً و30 يوماً (مثلاً 3 أيام ← 6 أيام، 14 ← 28 يوماً، 30 ← 60 يوماً) وتُطبّق تلقائياً!',
      reward_already_d: 'فوز رائع! لقد حصلت مسبقاً على مكافأة 2X لهذا الوضع.',
      use_x2_cta: '🎁 فعّل باقتي المضاعفة 2X ←',
      searching_t: 'جارٍ البحث عن منافس مباشر...', searching_d: 'نبحث عن لاعب متصل الآن؛ وإلا ستبدأ المباراة مع المنافس الذكي فوراً.',
      cancel: 'إلغاء', start_ai_now: 'العب ضد البوت الآن',
      room_t: 'غرفة التحدي الخاصة جاهزة!', room_d: 'أرسل هذا الرابط لصديقك وسيبدأ التحدي فور فتحه:',
      copy_link: 'نسخ الرابط', copied: 'تم النسخ ✓', share_wa: 'واتساب',
      inc_t: 'دعوة لتحدي مباشر!', inc_d: '{name} يتحداك في مباراة تيوري 1 ضد 1!',
      accept: 'قبول ⚔️', decline: 'رفض',
      waiting_acc_t: 'تم إرسال الدعوة!', waiting_acc_d: 'بانتظار قبول {name}...',
      declined: 'تم رفض الدعوة.', opp_left: 'غادر المنافس المباراة.',
      ai_name: 'منافس CBR الذكي', you: 'أنت',
      chat_title: '💬 الدردشة المباشرة', chat_ph: 'اكتب رسالة...', chat_send: 'إرسال',
      chat_mute: '🔕 لا أريد استقبال الرسائل', chat_unmute: '🔔 تفعيل الدردشة',
      chat_muted_note: 'تم إيقاف استقبال الرسائل لهذه المباراة.',
      q_gl: '👋 بالتوفيق!', q_nice: '👏 أحسنت!', q_hard: '😅 سؤال صعب!',
      q_fast: '🔥 سريع جداً!', q_again: '🔄 جولة أخرى؟', q_gg: '🤝 مباراة رائعة!',
      seo_h: 'كيف يعمل تحدي التيوري الهولندي المجاني 1 ضد 1؟',
      seo_p1: 'تحدي التيوري 1 ضد 1 من ExamTheorie هو لعبة تنافسية مجانية ومباشرة لاختبار نظرية القيادة الهولندية (CBR الفئة B) بـ 7 لغات. نافس لاعبين متصلين الآن، أو ادعُ صديقاً عبر رابط واتساب خاص، أو تدرّب فوراً ضد المنافس الذكي.',
      seo_p2: 'يعتمد كل تحدٍّ على بنك خاص يضم 321 سؤالاً وفق نظام RVV 1990 (139 سؤالاً في قواعد المرور والسلامة + 182 سؤالاً في إشارات المرور الهولندية الرسمية) — منفصل تماماً عن الـ 50 امتحاناً تجريبياً. يرى كل لاعب نفس الأسئلة بلغته الخاصة.'
    },
    ru: {
      pill: '⚔️ LIVE 1v1 · ВЫИГРАЙ 2X ПАКЕТ',
      hero_title: '1v1 Дуэль по теории ПДД Нидерландов',
      hero_desc: 'Отправляйте друг другу вопросы CBR по очереди (по 10 вопросов + овертайм при ничьей). Победите и удвойте срок пакета (1–30 дней) автоматически!',
      signup_play: 'Бесплатная регистрация и игра →', signin: 'Войти', back_home: '← Главная',
      lobby_title: 'Готовы к дуэли по теории?',
      lobby_desc: 'По 10 случайных вопросов из банка 321 вопроса CBR. Ничья? Овертайм продолжается до победы!',
      online_title: '🟢 Игроки готовы к дуэли', challenge: '⚔️ Вызвать',
      m_quick_t: 'Быстрый матч', m_quick_d: 'Подберёт живого соперника онлайн или сразу запустит матч с ИИ.', m_quick_b: 'Найти матч →',
      m_bot_t: 'Дуэль с ИИ-соперником', m_bot_d: 'Начните мгновенно. Победите ИИ и получите награду 2X к сроку пакета!', m_bot_b: 'Играть с ИИ →',
      m_friend_t: 'Пригласить друга', m_friend_d: 'Создайте ссылку на комнату, отправьте в WhatsApp и играйте 1 на 1 каждый на своём языке.', m_friend_b: 'Создать ссылку',
      leave: 'Выйти из матча', play_again: 'Играть снова', view_packs: 'Смотреть пакеты →',
      r_pvp: '2X против игрока', r_bot: '2X против ИИ', r_ready: 'Доступно', r_active: 'АКТИВНО (24ч)', r_used: 'Использовано',
      r_use_btn: '🎁 Использовать 2X →',
      your_turn_send: 'Ваш ход! Отправьте случайный вопрос сопернику:',
      btn_send_q: '⚡ Отправить вопрос',
      opp_sending: 'Соперник выбирает вопрос для вас...',
      your_turn_ans: 'Соперник отправил вам вопрос! Ответьте вовремя:',
      opp_answering: 'Ждём ответ соперника...',
      overtime: '⚡ ОВЕРТАЙМ ДО ПОБЕДЫ',
      round_lbl: 'Раунд',
      correct: '✅ Верно!', wrong: '❌ Неверно', timeout: '⏱ Время вышло!',
      opp_correct: 'Соперник ответил верно!', opp_wrong: 'Соперник ошибся!',
      you_win: 'Вы выиграли дуэль!', you_lose: 'В этот раз победил соперник!',
      reward_unlocked_t: '🏆 Награда 2X разблокирована!',
      reward_unlocked_d: 'Действует 24 часа на пакеты 1–10, 14 и 30 дней (например, 3 → 6 дней, 14 → 28 дней, 30 → 60 дней). Применяется автоматически!',
      reward_already_d: 'Отличная победа! Награда 2X в этом режиме уже получена.',
      use_x2_cta: '🎁 Забрать пакет 2X →',
      searching_t: 'Поиск живого соперника...', searching_d: 'Ищем игрока онлайн; если никого нет, сразу начнём с ИИ.',
      cancel: 'Отмена', start_ai_now: 'Играть с ИИ сейчас',
      room_t: 'Приватная комната готова!', room_d: 'Отправьте ссылку другу — дуэль начнётся сразу после входа:',
      copy_link: 'Копировать', copied: 'Скопировано ✓', share_wa: 'WhatsApp',
      inc_t: 'Вызов на дуэль!', inc_d: '{name} вызывает вас на 1v1 дуэль по теории!',
      accept: 'Принять ⚔️', decline: 'Отклонить',
      waiting_acc_t: 'Вызов отправлен!', waiting_acc_d: 'Ждём ответа от {name}...',
      declined: 'Вызов отклонён.', opp_left: 'Соперник покинул матч.',
      ai_name: 'ИИ-тренер CBR', you: 'Вы',
      chat_title: '💬 Чат матча', chat_ph: 'Напишите сообщение...', chat_send: 'Отправить',
      chat_mute: '🔕 Не получать сообщения', chat_unmute: '🔔 Включить чат',
      chat_muted_note: 'Вы отключили сообщения в этом матче.',
      q_gl: '👋 Удачи!', q_nice: '👏 Отлично!', q_hard: '😅 Сложный вопрос!',
      q_fast: '🔥 Очень быстро!', q_again: '🔄 Ещё партию?', q_gg: '🤝 Хорошая игра!',
      seo_h: 'Как работает бесплатная 1v1 дуэль по теории CBR',
      seo_p1: 'ExamTheorie 1v1 Дуэль — это бесплатная онлайн-викторина по теории ПДД Нидерландов (CBR категории B) на 7 языках. Соревнуйтесь с игроками онлайн, приглашайте друзей по ссылке в WhatsApp или тренируйтесь сразу против ИИ-соперника.',
      seo_p2: 'В каждой дуэли используются 321 вопрос из отдельного банка CBR RVV 1990 (139 вопросов по правилам и безопасности + 182 вопроса по официальным дорожным знакам Нидерландов) — полностью отдельно от 50 полных экзаменов. Оба игрока видят вопросы на своём языке.'
    },
    fa: {
      pill: '⚔️ دوئل زنده ۱ به ۱ · برنده شو، پکیجت ۲ برابر شود',
      hero_title: 'دوئل زنده تئوری رانندگی هلند ۱ به ۱',
      hero_desc: 'به‌نوبت سوالات واقعی CBR را برای بازیکن دیگر یا رقیب هوشمند بفرستید (هر نفر ۱۰ سوال + وقت اضافه در صورت تساوی). برنده شوید تا مدت پکیج ۱ تا ۳۰ روزه شما خودکار ۲ برابر شود!',
      signup_play: 'ثبت‌نام رایگان و شروع بازی ←', signin: 'ورود', back_home: 'صفحه اصلی →',
      lobby_title: 'آماده دوئل تئوری هستی؟',
      lobby_desc: 'هر بازیکن ۱۰ سوال تصادفی از بانک ۳۲۱ سوالی CBR می‌فرستد. مساوی شد؟ وقت اضافه تا مشخص شدن برنده ادامه دارد!',
      online_title: '🟢 بازیکنان آماده دوئل', challenge: '⚔️ دعوت به دوئل',
      m_quick_t: 'بازی سریع', m_quick_d: 'شما را به بازیکن آنلاین وصل می‌کند یا بدون معطلی با رقیب هوشمند شروع می‌کند.', m_quick_b: 'پیدا کردن حریف ←',
      m_bot_t: 'دوئل با رقیب هوشمند', m_bot_d: 'فوری و بدون انتظار شروع کن. رقیب هوشمند را ببر و جایزه ۲ برابر مدت پکیج را باز کن!', m_bot_b: 'بازی با رقیب هوشمند ←',
      m_friend_t: 'دعوت از دوست', m_friend_d: 'لینک اتاق خصوصی بساز، در واتساپ بفرست و با زبان خودتان ۱ به ۱ رقابت کنید.', m_friend_b: 'ساخت لینک اتاق',
      leave: 'خروج از بازی', play_again: 'بازی دوباره', view_packs: 'مشاهده پکیج‌ها ←',
      r_pvp: 'سهمیه 2X آنلاین', r_bot: 'سهمیه 2X ربات', r_ready: 'آماده', r_active: 'فعال (۲۴ ساعت)', r_used: 'استفاده شده',
      r_use_btn: '🎁 استفاده از جایزه 2X ←',
      your_turn_send: 'نوبت توست! یک سوال تصادفی برای حریف بفرست:',
      btn_send_q: '⚡ ارسال سوال به حریف',
      opp_sending: 'حریف در حال انتخاب سوال برای توست...',
      your_turn_ans: 'حریف این سوال را فرستاد! قبل از اتمام وقت پاسخ بده:',
      opp_answering: 'منتظر پاسخ حریف به سوال تو...',
      overtime: '⚡ وقت اضافه (مرگ ناگهانی)',
      round_lbl: 'دور',
      correct: '✅ درست بود!', wrong: '❌ اشتباه بود', timeout: '⏱ وقت تمام شد!',
      opp_correct: 'حریف درست جواب داد!', opp_wrong: 'حریف اشتباه جواب داد!',
      you_win: 'برنده دوئل شدی!', you_lose: 'این بار حریف برنده شد!',
      reward_unlocked_t: '🏆 جایزه ۲ برابر شدن پکیج باز شد!',
      reward_unlocked_d: 'تا ۲۴ ساعت روی پکیج‌های روزانه (۱–۱۰ روز)، ۱۴ روزه و ۳۰ روزه خودکار اعمال می‌شود (مثلاً ۳ روز ← ۶ روز، ۱۴ ← ۲۸ روز، ۳۰ ← ۶۰ روز)!',
      reward_already_d: 'برد عالی! قبلاً جایزه 2X این بخش را دریافت کرده‌ای.',
      use_x2_cta: '🎁 دریافت پکیج ۲ برابری ←',
      searching_t: 'در حال جستجوی حریف آنلاین...', searching_d: 'اگر بازیکنی منتظر نباشد، فوری با رقیب هوشمند شروع می‌شود.',
      cancel: 'لغو', start_ai_now: 'شروع فوری با ربات',
      room_t: 'اتاق خصوصی آماده است!', room_d: 'این لینک را برای دوستت بفرست؛ به‌محض باز کردن بازی شروع می‌شود:',
      copy_link: 'کپی لینک', copied: 'کپی شد ✓', share_wa: 'واتساپ',
      inc_t: 'دعوت به دوئل!', inc_d: '{name} تو را به دوئل ۱ به ۱ دعوت کرد!',
      accept: 'قبول ⚔️', decline: 'رد',
      waiting_acc_t: 'دعوت ارسال شد!', waiting_acc_d: 'منتظر تایید {name}...',
      declined: 'دعوت رد شد.', opp_left: 'حریف بازی را ترک کرد.',
      ai_name: 'رقیب هوشمند CBR', you: 'تو',
      chat_title: '💬 گفتگوی زنده', chat_ph: 'پیام بنویس...', chat_send: 'ارسال',
      chat_mute: '🔕 پیام نمی‌خواهم', chat_unmute: '🔔 فعال‌سازی گفتگو',
      chat_muted_note: 'دریافت پیام برای این بازی خاموش است.',
      q_gl: '👋 موفق باشی!', q_nice: '👏 آفرین!', q_hard: '😅 سوال سختی بود!',
      q_fast: '🔥 خیلی سریعی!', q_again: '🔄 یک دست دیگه؟', q_gg: '🤝 بازی خوبی بود!',
      seo_h: 'دوئل رایگان ۱ به ۱ تئوری CBR چگونه کار می‌کند؟',
      seo_p1: 'دوئل ۱ به ۱ ExamTheorie یک بازی آنلاین و رایگان برای تمرین تئوری رانندگی هلند (CBR گواهینامه B) به ۷ زبان است. با کاربران آنلاین رقابت کنید، دوستتان را با لینک واتساپ دعوت کنید یا بلافاصله با رقیب هوشمند تمرین کنید.',
      seo_p2: 'هر دوئل از بانک اختصاصی ۳۲۱ سوالی CBR RVV 1990 (۱۳۹ سوال قوانین راهنمایی و ایمنی + ۱۸۲ سوال تابلوهای رسمی هلند) استفاده می‌کند که کاملاً جدا از ۵۰ آزمون اصلی است. هر دو بازیکن همان سوالات را به زبان خودشان می‌بینند.'
    },
    es: {
      pill: '⚔️ DUELO 1v1 EN VIVO · GANA 2X DURACIÓN',
      hero_title: 'Duelo 1v1 de Teoría CBR Holanda',
      hero_desc: 'Envía preguntas reales del CBR por turnos a otro jugador o a nuestra IA (10 preguntas cada uno + prórroga de muerte súbita). ¡Gana y duplica automáticamente tu paquete de 1–30 días!',
      signup_play: 'Regístrate Gratis y Juega →', signin: 'Iniciar Sesión', back_home: '← Inicio',
      lobby_title: '¿Listo para un Duelo Teórico?',
      lobby_desc: 'Cada jugador envía 10 preguntas aleatorias de nuestro banco de 321 preguntas CBR. ¿Empate? ¡Prórroga hasta que haya un ganador!',
      online_title: '🟢 Jugadores Listos para Duelo', challenge: '⚔️ Desafiar',
      m_quick_t: 'Partida Rápida', m_quick_d: 'Te empareja al instante con un jugador en línea — o inicia contra la IA sin esperar.', m_quick_b: 'Buscar Partida →',
      m_bot_t: 'Duelo vs. Rival IA', m_bot_d: 'Empieza al instante sin esperar. ¡Vence a la IA y desbloquea tu premio 2X!', m_bot_b: 'Jugar vs. IA →',
      m_friend_t: 'Invitar a un Amigo', m_friend_d: 'Crea un enlace privado, compártelo por WhatsApp y competid 1 contra 1 cada uno en su idioma.', m_friend_b: 'Crear Enlace',
      leave: 'Salir', play_again: 'Jugar de Nuevo', view_packs: 'Ver Paquetes →',
      r_pvp: 'Premio 2X PvP', r_bot: 'Premio 2X IA', r_ready: 'Disponible', r_active: 'ACTIVO (24h)', r_used: 'Usado',
      r_use_btn: '🎁 Usar Mi Premio 2X →',
      your_turn_send: '¡Tu turno! Envía una pregunta aleatoria a tu rival:',
      btn_send_q: '⚡ Enviar Pregunta',
      opp_sending: 'Tu rival está eligiendo una pregunta para ti...',
      your_turn_ans: '¡Tu rival te envió esta pregunta! Responde a tiempo:',
      opp_answering: 'Esperando a que tu rival responda...',
      overtime: '⚡ PRÓRROGA DE MUERTE SÚBITA',
      round_lbl: 'Turno',
      correct: '✅ ¡Correcto!', wrong: '❌ Incorrecto', timeout: '⏱ ¡Se acabó el tiempo!',
      opp_correct: '¡Tu rival acertó!', opp_wrong: '¡Tu rival falló!',
      you_win: '¡Ganaste el Duelo!', you_lose: '¡Tu Rival Ganó Esta Vez!',
      reward_unlocked_t: '🏆 ¡Premio 2X Desbloqueado!',
      reward_unlocked_d: 'Válido 24 horas en paquetes Diarios (1–10d), 14 Días y 30 Días (ej. 3 → 6 días, 14 → 28 días, 30 → 60 días). ¡Se aplica automáticamente!',
      reward_already_d: '¡Gran victoria! Ya reclamaste tu premio 2X en este modo.',
      use_x2_cta: '🎁 Activar Mi Paquete 2X →',
      searching_t: 'Buscando rival en línea...', searching_d: 'Buscando jugadores conectados; si no hay ninguno, empezaremos contra la IA.',
      cancel: 'Cancelar', start_ai_now: 'Jugar vs. IA',
      room_t: '¡Sala Privada Lista!', room_d: 'Envía este enlace a tu amigo — el duelo empieza al abrirlo:',
      copy_link: 'Copiar Enlace', copied: 'Copiado ✓', share_wa: 'WhatsApp',
      inc_t: '¡Desafío de Duelo!', inc_d: '¡{name} te desafía a un Duelo 1v1!',
      accept: 'Aceptar ⚔️', decline: 'Rechazar',
      waiting_acc_t: '¡Desafío Enviado!', waiting_acc_d: 'Esperando a {name}...',
      declined: 'Desafío rechazado.', opp_left: 'El rival abandonó la partida.',
      ai_name: 'IA Entrenador CBR', you: 'Tú',
      chat_title: '💬 Chat en vivo', chat_ph: 'Escribe un mensaje...', chat_send: 'Enviar',
      chat_mute: '🔕 No recibir mensajes', chat_unmute: '🔔 Activar chat',
      chat_muted_note: 'Has silenciado los mensajes en esta partida.',
      q_gl: '👋 ¡Buena suerte!', q_nice: '👏 ¡Bien hecho!', q_hard: '😅 ¡Pregunta difícil!',
      q_fast: '🔥 ¡Qué rápido!', q_again: '🔄 ¿Revancha?', q_gg: '🤝 ¡Buena partida!',
      seo_h: 'Cómo Funciona el Duelo Teórico CBR 1v1 Gratis',
      seo_p1: 'El Duelo Teórico 1v1 de ExamTheorie es un juego multijugador gratuito en tiempo real para el examen teórico de conducir de Países Bajos (CBR B) en 7 idiomas. Compite contra alumnos en línea, invita a un amigo por WhatsApp o practica al instante contra nuestra IA.',
      seo_p2: 'Cada duelo utiliza un banco dedicado de 321 preguntas CBR RVV 1990 (139 de normas y seguridad vial + 182 de señales oficiales neerlandesas), totalmente independiente de los 50 exámenes completos. Ambos jugadores ven las mismas preguntas en su propio idioma.'
    }
  };

  let lang = detectLang();
  let pool = [];
  let user = null;
  let myName = '';
  let rewards = [];
  let lobbyCh = null;
  let roomCh = null;
  let authMode = 'signup';
  let quickTimer = null;
  let onlineOthers = [];
  const presenceCache = new Map();
  let presencePruneTimer = null;

  // Active Match State
  let match = null;
  let ansTimer = null;
  let helloInterval = null;
  let chatMuted = false;

  function detectLang() {
    const p = new URLSearchParams(location.search).get('lang');
    if (p && LANGS.includes(p.toLowerCase())) return p.toLowerCase();
    const saved = localStorage.getItem('et_lang');
    if (saved && LANGS.includes(saved)) return saved;
    const ref = document.referrer || '';
    const m = ref.match(/examtheorie\.nl\/(nl|tr|ar|ru|fa|es)\//i);
    if (m) return m[1].toLowerCase();
    return 'en';
  }

  function t(key, vars) {
    let s = (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
    if (vars) Object.keys(vars).forEach(k => { s = s.replace('{' + k + '}', vars[k]); });
    return s;
  }

  function applyLang() {
    localStorage.setItem('et_lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = RTL[lang] ? 'rtl' : 'ltr';
    document.getElementById('langSelect').value = lang;
    const home = HOME[lang] || '/';
    document.getElementById('homeLink').href = home;
    document.getElementById('backHomeBtn').href = home;
    document.getElementById('backHomeBtn').textContent = t('back_home');
    document.getElementById('rewardUseBtn').href = home + '?open=pricing';
    document.getElementById('btnResultPricing').href = home + '?open=pricing';
    document.querySelectorAll('[data-t]').forEach(el => {
      el.textContent = t(el.getAttribute('data-t'));
    });
    loadPool(lang);
    renderRewards();
    if (match && match.mode === 'pvp') syncChatUI();
  }

  async function loadPool(l) {
    try {
      const res = await fetch('/duel/duel-pool-' + l + '.json?v=20261222a');
      if (res.ok) pool = await res.json();
    } catch (_) {}
  }

  function showView(id) {
    ['viewAuth', 'viewLobby', 'viewArena', 'viewResult'].forEach(v => {
      document.getElementById(v).classList.toggle('hidden', v !== id);
    });
    const seoEl = document.getElementById('duelSeoInfo');
    if (seoEl) seoEl.classList.toggle('hidden', id === 'viewArena');
  }

  async function refreshRewards() {
    if (!user) return;
    try {
      const { data } = await sb.from('duel_rewards').select('*').eq('user_id', user.id);
      rewards = data || [];
    } catch (_) { rewards = []; }
    renderRewards();
  }

  function renderRewards() {
    const chips = document.getElementById('rewardChips');
    const useBtn = document.getElementById('rewardUseBtn');
    if (!chips) return;
    const now = Date.now();
    const bySrc = { pvp: null, bot: null };
    rewards.forEach(r => { bySrc[r.source] = r; });

    let hasActive = false;
    chips.innerHTML = '';
    ['pvp', 'bot'].forEach(src => {
      const r = bySrc[src];
      const chip = document.createElement('span');
      let state = 'ready', lbl = t('r_ready');
      if (r) {
        if (r.used_at) { state = 'used'; lbl = t('r_used'); }
        else if (new Date(r.expires_at).getTime() > now) { state = 'active'; lbl = t('r_active'); hasActive = true; }
        else { state = 'used'; lbl = t('r_used'); }
      }
      chip.className = 'r-chip ' + state;
      chip.textContent = t(src === 'pvp' ? 'r_pvp' : 'r_bot') + ': ' + lbl;
      chips.appendChild(chip);
    });

    if (hasActive) {
      useBtn.textContent = t('r_use_btn');
      useBtn.classList.remove('hidden');
    } else {
      useBtn.classList.add('hidden');
    }
  }

  function getDisplayName(u) {
    const meta = (u && u.user_metadata) || {};
    const full = meta.full_name || meta.name || (u && u.email ? u.email.split('@')[0] : 'Player');
    return String(full).trim().slice(0, 22) || 'Player';
  }

  // ─── SUPABASE LOBBY PRESENCE ───
  function connectLobby() {
    if (!user || lobbyCh) return;
    lobbyCh = sb.channel('duel:lobby', { config: { presence: { key: user.id } } });

    function flushPresenceList() {
      const now = Date.now();
      const visible = [];
      let hasExpiring = false;
      presenceCache.forEach((p, uid) => {
        const age = now - p.lastSeen;
        if (age <= 5000) {
          visible.push(p);
          if (age > 0) hasExpiring = true;
        } else {
          presenceCache.delete(uid);
        }
      });
      onlineOthers = visible;
      renderOnlineList(visible);
      if (hasExpiring && !presencePruneTimer) {
        presencePruneTimer = setTimeout(() => {
          presencePruneTimer = null;
          flushPresenceList();
        }, 1200);
      }
    }

    lobbyCh.on('presence', { event: 'sync' }, () => {
      const state = lobbyCh.presenceState();
      const now = Date.now();
      const activeIds = new Set();
      Object.keys(state).forEach(uid => {
        if (uid === user.id) return;
        const arr = state[uid];
        if (arr && arr.length) {
          const p = arr[0];
          if (p.inMatch) {
            presenceCache.delete(uid);
          } else {
            activeIds.add(uid);
            presenceCache.set(uid, {
              id: uid,
              name: p.name || 'Player',
              lang: p.lang || 'en',
              searching: !!p.searching,
              lastSeen: now
            });
          }
        }
      });
      // Anyone missing from state gets a 5s grace window before removal (zero flicker!)
      presenceCache.forEach((p, uid) => {
        if (!activeIds.has(uid) && p.lastSeen === now) {
          p.lastSeen = now - 1;
        }
      });
      flushPresenceList();

      // Auto-pair if I am searching in Quick Match and another player is also searching
      if (quickTimer && !match) {
        const partner = onlineOthers.find(o => o.searching && user.id < o.id);
        if (partner) {
          const code = makeRoomCode();
          clearTimeout(quickTimer);
          quickTimer = null;
          lobbyCh.send({
            type: 'broadcast',
            event: 'quick_pair',
            payload: { to: partner.id, from: user.id, fromName: myName, roomCode: code }
          });
          hideRoomModal();
          joinPvpRoom(code, true, partner.id, partner.name);
        }
      }
    });

    lobbyCh.on('broadcast', { event: 'challenge' }, ({ payload }) => {
      if (!payload || payload.to !== user.id || match) return;
      showIncomingChallenge(payload);
    });

    lobbyCh.on('broadcast', { event: 'challenge_reply' }, ({ payload }) => {
      if (!payload || payload.to !== user.id) return;
      if (match) return;
      if (payload.accepted) {
        if (quickTimer) { clearTimeout(quickTimer); quickTimer = null; }
        hideRoomModal();
        joinPvpRoom(payload.roomCode, true, payload.from, payload.fromName);
      } else if (!quickTimer) {
        showRoomModal(t('declined'), '', [{ label: 'OK', cls: 'btn-ghost', fn: hideRoomModal }]);
      }
    });

    lobbyCh.on('broadcast', { event: 'quick_pair' }, ({ payload }) => {
      if (!payload || payload.to !== user.id || match) return;
      if (quickTimer) { clearTimeout(quickTimer); quickTimer = null; }
      hideRoomModal();
      joinPvpRoom(payload.roomCode, false, payload.from, payload.fromName);
    });

    lobbyCh.subscribe(async (status) => {
      if (status === 'SUBSCRIBED') {
        await lobbyCh.track({ name: myName, lang, inMatch: false, searching: false });
      }
    });
  }

  function updateLobbyPresence(inMatch, searching) {
    if (lobbyCh) {
      lobbyCh.track({ name: myName, lang, inMatch: !!inMatch, searching: !!searching }).catch(() => {});
    }
  }

  function renderOnlineList(others) {
    const card = document.getElementById('onlineCard');
    const list = document.getElementById('onlineList');
    if (!others.length) {
      card.classList.add('hidden');
      list.innerHTML = '';
      return;
    }
    card.classList.remove('hidden');
    list.innerHTML = '';
    others.forEach(p => {
      const row = document.createElement('div');
      row.className = 'player-row';
      row.innerHTML =
        '<div class="p-meta"><span class="dot-on"></span><span class="p-name"></span><span class="p-lang"></span></div>' +
        '<button type="button" class="btn-sm"></button>';
      row.querySelector('.p-name').textContent = p.name;
      row.querySelector('.p-lang').textContent = p.lang.toUpperCase();
      const btn = row.querySelector('.btn-sm');
      btn.textContent = t('challenge');
      btn.onclick = () => sendChallenge(p);
      list.appendChild(row);
    });
  }

  function makeRoomCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let s = '';
    for (let i = 0; i < 6; i++) s += chars[Math.floor(Math.random() * chars.length)];
    return s;
  }

  function sendChallenge(target) {
    const code = makeRoomCode();
    lobbyCh.send({
      type: 'broadcast',
      event: 'challenge',
      payload: { to: target.id, from: user.id, fromName: myName, roomCode: code }
    });
    showRoomModal(
      t('waiting_acc_t'),
      t('waiting_acc_d', { name: target.name }),
      [{ label: t('cancel'), cls: 'btn-ghost', fn: hideRoomModal }]
    );
  }

  function showIncomingChallenge(p) {
    showRoomModal(
      t('inc_t'),
      t('inc_d', { name: p.fromName }),
      [
        {
          label: t('accept'),
          cls: 'btn-primary',
          fn: () => {
            lobbyCh.send({
              type: 'broadcast',
              event: 'challenge_reply',
              payload: { to: p.from, from: user.id, fromName: myName, roomCode: p.roomCode, accepted: true }
            });
            hideRoomModal();
            joinPvpRoom(p.roomCode, false, p.from, p.fromName);
          }
        },
        {
          label: t('decline'),
          cls: 'btn-ghost',
          fn: () => {
            lobbyCh.send({
              type: 'broadcast',
              event: 'challenge_reply',
              payload: { to: p.from, from: user.id, fromName: myName, roomCode: p.roomCode, accepted: false }
            });
            hideRoomModal();
          }
        }
      ]
    );
  }

  // ─── QUICK MATCH, FRIEND ROOM, BOT MATCH ───
  function startQuickMatch() {
    // 1. If another player is already actively searching, pair immediately!
    const searchingPartner = onlineOthers.find(o => o.searching);
    if (searchingPartner && lobbyCh) {
      const code = makeRoomCode();
      lobbyCh.send({
        type: 'broadcast',
        event: 'quick_pair',
        payload: { to: searchingPartner.id, from: user.id, fromName: myName, roomCode: code }
      });
      hideRoomModal();
      joinPvpRoom(code, true, searchingPartner.id, searchingPartner.name);
      return;
    }

    // 2. If any real players are online & available (in /duel/ or on homepage), invite ALL available players so the first to accept joins immediately!
    if (onlineOthers.length > 0 && lobbyCh) {
      const code = makeRoomCode();
      const names = onlineOthers.map(o => o.name).slice(0, 3).join(', ');
      const sendAllInvites = () => {
        onlineOthers.forEach(target => {
          lobbyCh.send({
            type: 'broadcast',
            event: 'challenge',
            payload: { to: target.id, from: user.id, fromName: myName, roomCode: code }
          });
        });
      };
      sendAllInvites();
      // Retry once after 900ms in case a peer just finished subscribing
      setTimeout(() => { if (quickTimer && !match) sendAllInvites(); }, 900);

      showRoomModal(
        t('waiting_acc_t'),
        t('waiting_acc_d', { name: names }),
        [
          { label: t('start_ai_now'), cls: 'btn-primary', fn: () => { cancelQuickMatch(); startBotMatch(); } },
          { label: t('cancel'), cls: 'btn-ghost', fn: cancelQuickMatch }
        ]
      );
      quickTimer = setTimeout(() => {
        quickTimer = null;
        if (!match) {
          hideRoomModal();
          startBotMatch();
        }
      }, 15000);
      return;
    }

    // 3. Otherwise search for 5.5s, then fall back to AI Rival
    updateLobbyPresence(false, true);
    showRoomModal(
      t('searching_t'),
      t('searching_d'),
      [
        { label: t('start_ai_now'), cls: 'btn-primary', fn: () => { cancelQuickMatch(); startBotMatch(); } },
        { label: t('cancel'), cls: 'btn-ghost', fn: cancelQuickMatch }
      ]
    );
    quickTimer = setTimeout(() => {
      quickTimer = null;
      updateLobbyPresence(false, false);
      hideRoomModal();
      startBotMatch();
    }, 5500);
  }

  function cancelQuickMatch() {
    if (quickTimer) { clearTimeout(quickTimer); quickTimer = null; }
    updateLobbyPresence(false, false);
    hideRoomModal();
  }

  function createFriendRoom() {
    const code = makeRoomCode();
    const url = 'https://examtheorie.nl/duel/?room=' + code;
    const linkBox = document.getElementById('roomLinkBox');
    linkBox.textContent = url;
    linkBox.classList.remove('hidden');

    showRoomModal(
      t('room_t'),
      t('room_d'),
      [
        {
          label: t('copy_link'),
          cls: 'btn-primary',
          fn: (btn) => {
            navigator.clipboard?.writeText(url).catch(() => {});
            btn.textContent = t('copied');
          }
        },
        {
          label: t('share_wa'),
          cls: 'btn-blue',
          fn: () => {
            window.open('https://wa.me/?text=' + encodeURIComponent(t('hero_title') + ' ⚔️ ' + url), '_blank');
          }
        },
        {
          label: t('cancel'),
          cls: 'btn-ghost',
          fn: () => { leaveRoomChannel(); hideRoomModal(); }
        }
      ],
      true
    );

    joinPvpRoom(code, true, null, 'Friend', true);
  }

  function joinPvpRoom(code, isHost, oppId, oppName, waitingForFriend) {
    leaveRoomChannel();
    updateLobbyPresence(true, false);

    roomCh = sb.channel('duel:room:' + code, { config: { broadcast: { self: false } } });
    let started = false;

    const begin = (remoteId, remoteName) => {
      if (started) return;
      started = true;
      hideRoomModal();
      startMatchState({
        mode: 'pvp',
        roomCode: code,
        isHost,
        oppId: remoteId || oppId,
        oppName: remoteName || oppName || 'Opponent'
      });
    };

    roomCh.on('broadcast', { event: 'hello' }, ({ payload }) => {
      if (!payload || payload.uid === user.id) return;
      if (helloInterval) { clearInterval(helloInterval); helloInterval = null; }
      roomCh.send({ type: 'broadcast', event: 'hello_ack', payload: { uid: user.id, name: myName } });
      begin(payload.uid, payload.name);
    });

    roomCh.on('broadcast', { event: 'hello_ack' }, ({ payload }) => {
      if (!payload || payload.uid === user.id) return;
      if (helloInterval) { clearInterval(helloInterval); helloInterval = null; }
      begin(payload.uid, payload.name);
    });

    roomCh.on('broadcast', { event: 'chat' }, ({ payload }) => {
      if (!match || !payload || payload.senderId === user.id || chatMuted) return;
      const msgText = payload.qKey ? t('q_' + payload.qKey) : payload.text;
      if (msgText) appendChatMsg(payload.senderName || match.oppName, msgText, false);
    });

    roomCh.on('broadcast', { event: 'question' }, ({ payload }) => {
      if (!match || !payload || payload.senderId === user.id) return;
      onReceiveQuestion(payload.qid, payload.order);
    });

    roomCh.on('broadcast', { event: 'answer' }, ({ payload }) => {
      if (!match || !payload || payload.answererId === user.id) return;
      onOpponentAnswered(payload.chosenIdx, payload.isCorrect);
    });

    roomCh.on('broadcast', { event: 'leave' }, () => {
      if (!match) return;
      alert(t('opp_left'));
      exitMatch();
    });

    roomCh.subscribe((status) => {
      if (status === 'SUBSCRIBED') {
        const pingHello = () => {
          if (roomCh) roomCh.send({ type: 'broadcast', event: 'hello', payload: { uid: user.id, name: myName } });
        };
        pingHello();
        let tries = 0;
        helloInterval = setInterval(() => {
          tries++;
          if (started || tries > 10) { clearInterval(helloInterval); helloInterval = null; return; }
          pingHello();
        }, 1200);
        if (!waitingForFriend && oppId) {
          setTimeout(() => begin(oppId, oppName), 900);
        }
      }
    });
  }

  function leaveRoomChannel() {
    if (helloInterval) { clearInterval(helloInterval); helloInterval = null; }
    if (roomCh) {
      try { sb.removeChannel(roomCh); } catch (_) {}
      roomCh = null;
    }
  }

  function startBotMatch() {
    leaveRoomChannel();
    updateLobbyPresence(true, false);
    startMatchState({
      mode: 'bot',
      roomCode: null,
      isHost: true,
      oppId: null,
      oppName: t('ai_name')
    });
  }

  // ─── MATCH ENGINE (10 QUESTIONS EACH = 20 TURNS + SUDDEN DEATH OVERTIME) ───
  function startMatchState(cfg) {
    match = {
      mode: cfg.mode,
      roomCode: cfg.roomCode,
      isHost: cfg.isHost,
      oppId: cfg.oppId,
      oppName: cfg.oppName,
      myScore: 0,
      oppScore: 0,
      turn: 1, // odd turns: host sends, guest answers; even turns: guest sends, host answers
      usedQids: new Set(),
      currentQ: null,
      currentOrder: null,
      answered: false
    };
    document.getElementById('sbMyName').textContent = myName || t('you');
    document.getElementById('sbOppName').textContent = match.oppName;
    setupChatPanel(match.mode === 'pvp');
    showView('viewArena');
    renderTurn();
  }

  // ─── LIVE PVP CHAT ───
  function setupChatPanel(enabled) {
    const box = document.getElementById('chatBox');
    const msgs = document.getElementById('chatMsgs');
    if (!box || !msgs) return;
    msgs.innerHTML = '';
    chatMuted = false;
    if (!enabled) {
      box.classList.add('hidden');
      return;
    }
    box.classList.remove('hidden');
    syncChatUI();
  }

  function syncChatUI() {
    document.getElementById('chatTitle').textContent = t('chat_title');
    document.getElementById('chatInput').placeholder = t('chat_ph');
    document.getElementById('chatSendBtn').textContent = t('chat_send');
    const muteBtn = document.getElementById('btnChatMute');
    muteBtn.textContent = chatMuted ? t('chat_unmute') : t('chat_mute');
    muteBtn.classList.toggle('muted', chatMuted);
    document.getElementById('chatBody').classList.toggle('hidden', chatMuted);
    const note = document.getElementById('chatMutedNote');
    note.textContent = t('chat_muted_note');
    note.classList.toggle('hidden', !chatMuted);
    document.querySelectorAll('#chatQuick .chat-qbtn[data-qk]').forEach(btn => {
      btn.textContent = t('q_' + btn.getAttribute('data-qk'));
    });
  }

  function appendChatMsg(who, text, isMe) {
    const msgs = document.getElementById('chatMsgs');
    if (!msgs) return;
    const div = document.createElement('div');
    div.className = 'chat-msg ' + (isMe ? 'me' : 'opp');
    const w = document.createElement('span');
    w.className = 'cm-who';
    w.textContent = who;
    const b = document.createElement('span');
    b.textContent = text;
    div.appendChild(w);
    div.appendChild(b);
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function sendQuickChat(qKey) {
    if (!match || match.mode !== 'pvp' || !roomCh || chatMuted || !qKey) return;
    appendChatMsg(myName || t('you'), t('q_' + qKey), true);
    roomCh.send({
      type: 'broadcast',
      event: 'chat',
      payload: { senderId: user.id, senderName: myName || t('you'), qKey }
    });
  }

  function sendChatMessage(rawText) {
    if (!match || match.mode !== 'pvp' || !roomCh || chatMuted) return;
    const text = String(rawText || '').trim().slice(0, 200);
    if (!text) return;
    appendChatMsg(myName || t('you'), text, true);
    roomCh.send({
      type: 'broadcast',
      event: 'chat',
      payload: { senderId: user.id, senderName: myName || t('you'), text }
    });
  }

  function isMyTurnToSend() {
    const hostSends = (match.turn % 2 === 1);
    return match.isHost ? hostSends : !hostSends;
  }

  function updateScoreboard() {
    document.getElementById('sbMyScore').textContent = match.myScore;
    document.getElementById('sbOppScore').textContent = match.oppScore;
    const pill = document.getElementById('roundPill');
    if (match.turn > 20) {
      pill.textContent = t('overtime') + ' #' + Math.ceil((match.turn - 20) / 2);
      pill.classList.add('ot');
    } else {
      pill.textContent = t('round_lbl') + ' ' + match.turn + ' / 20';
      pill.classList.remove('ot');
    }
  }

  function clearAnsTimer() {
    if (ansTimer) { clearInterval(ansTimer); ansTimer = null; }
    document.getElementById('timerTxt').textContent = '--';
    document.getElementById('timerTxt').classList.remove('warn');
  }

  function renderTurn() {
    clearAnsTimer();
    updateScoreboard();
    match.currentQ = null;
    match.answered = false;

    const banner = document.getElementById('turnBanner');
    const sendArea = document.getElementById('sendArea');
    const qArea = document.getElementById('questionArea');
    document.getElementById('qExp').classList.add('hidden');
    qArea.classList.add('hidden');

    if (isMyTurnToSend()) {
      banner.className = 'turn-banner send';
      banner.textContent = t('your_turn_send');
      document.getElementById('btnSendQ').textContent = t('btn_send_q');
      sendArea.classList.remove('hidden');
    } else {
      sendArea.classList.add('hidden');
      banner.className = 'turn-banner wait';
      banner.textContent = t('opp_sending');
      if (match.mode === 'bot') {
        setTimeout(() => {
          if (!match) return;
          const qid = pickUnusedQid();
          const order = shuffledIndices(pool[qid].o.length);
          onReceiveQuestion(qid, order);
        }, 1200);
      }
    }
  }

  function pickUnusedQid() {
    if (!pool.length) return 0;
    if (match.usedQids.size >= pool.length) match.usedQids.clear();
    let qid;
    do { qid = Math.floor(Math.random() * pool.length); } while (match.usedQids.has(qid));
    match.usedQids.add(qid);
    return qid;
  }

  function shuffledIndices(n) {
    const arr = Array.from({ length: n }, (_, i) => i);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function handleSendQuestion() {
    if (!match || !isMyTurnToSend()) return;
    const qid = pickUnusedQid();
    const q = pool[qid];
    const order = shuffledIndices(q.o.length);
    match.currentQ = q;
    match.currentOrder = order;

    document.getElementById('sendArea').classList.add('hidden');
    const banner = document.getElementById('turnBanner');
    banner.className = 'turn-banner wait';
    banner.textContent = t('opp_answering');
    renderQuestionCard(q, order, false);

    if (match.mode === 'pvp' && roomCh) {
      roomCh.send({ type: 'broadcast', event: 'question', payload: { senderId: user.id, qid, order } });
    } else if (match.mode === 'bot') {
      const delay = 2200 + Math.floor(Math.random() * 2400);
      setTimeout(() => {
        if (!match || match.answered) return;
        const botCorrect = Math.random() < 0.72;
        const correctDispIdx = order.indexOf(q.a);
        let chosen = correctDispIdx;
        if (!botCorrect) {
          const wrongs = order.map((_, idx) => idx).filter(idx => idx !== correctDispIdx);
          chosen = wrongs[Math.floor(Math.random() * wrongs.length)];
        }
        onOpponentAnswered(chosen, botCorrect);
      }, delay);
    }
  }

  function onReceiveQuestion(qid, order) {
    const q = pool[qid] || pool[0];
    match.usedQids.add(qid);
    match.currentQ = q;
    match.currentOrder = order || shuffledIndices(q.o.length);

    const banner = document.getElementById('turnBanner');
    banner.className = 'turn-banner answer';
    banner.textContent = t('your_turn_ans');
    renderQuestionCard(q, match.currentOrder, true);

    let left = 25;
    const tEl = document.getElementById('timerTxt');
    tEl.textContent = left + 's';
    ansTimer = setInterval(() => {
      left--;
      tEl.textContent = Math.max(0, left) + 's';
      if (left <= 5) tEl.classList.add('warn');
      if (left <= 0) {
        clearAnsTimer();
        if (!match.answered) submitMyAnswer(-1);
      }
    }, 1000);
  }

  function renderQuestionCard(q, order, interactive) {
    const qArea = document.getElementById('questionArea');
    qArea.classList.remove('hidden');
    document.getElementById('qTopic').textContent = q.t || '';
    const img = document.getElementById('qImg');
    if (q.i) { img.src = q.i; img.classList.remove('hidden'); }
    else { img.classList.add('hidden'); img.removeAttribute('src'); }
    document.getElementById('qText').textContent = q.q;

    const optsEl = document.getElementById('qOpts');
    optsEl.innerHTML = '';
    order.forEach((origIdx, dispIdx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'opt-btn';
      b.textContent = q.o[origIdx];
      b.disabled = !interactive;
      if (interactive) b.onclick = () => submitMyAnswer(dispIdx);
      optsEl.appendChild(b);
    });
  }

  function submitMyAnswer(dispIdx) {
    if (!match || match.answered) return;
    match.answered = true;
    clearAnsTimer();

    const q = match.currentQ;
    const correctDisp = match.currentOrder.indexOf(q.a);
    const isCorrect = dispIdx === correctDisp;
    if (isCorrect) match.myScore++;
    updateScoreboard();

    revealAnswer(dispIdx, correctDisp, isCorrect, dispIdx === -1 ? t('timeout') : (isCorrect ? t('correct') : t('wrong')), q.e);

    if (match.mode === 'pvp' && roomCh) {
      roomCh.send({ type: 'broadcast', event: 'answer', payload: { answererId: user.id, chosenIdx: dispIdx, isCorrect } });
    }
    setTimeout(advanceTurn, 2300);
  }

  function onOpponentAnswered(dispIdx, isCorrect) {
    if (!match || match.answered) return;
    match.answered = true;
    if (isCorrect) match.oppScore++;
    updateScoreboard();

    const q = match.currentQ;
    const correctDisp = match.currentOrder.indexOf(q.a);
    revealAnswer(dispIdx, correctDisp, isCorrect, isCorrect ? t('opp_correct') : t('opp_wrong'), q.e);
    setTimeout(advanceTurn, 2300);
  }

  function revealAnswer(chosenDisp, correctDisp, isCorrect, headline, expText) {
    const btns = document.querySelectorAll('#qOpts .opt-btn');
    btns.forEach((b, idx) => {
      b.disabled = true;
      if (idx === correctDisp) b.classList.add('correct');
      else if (idx === chosenDisp && !isCorrect) b.classList.add('wrong');
    });
    const exp = document.getElementById('qExp');
    exp.className = 'exp-box ' + (isCorrect ? 'ok' : 'bad');
    exp.textContent = headline + (expText ? ' — ' + expText : '');
    exp.classList.remove('hidden');
  }

  function advanceTurn() {
    if (!match) return;
    // Check end condition after every pair of turns (even turn >= 20):
    // If tied -> Sudden Death Overtime automatically continues!
    if (match.turn >= 20 && match.turn % 2 === 0 && match.myScore !== match.oppScore) {
      finishMatch();
      return;
    }
    match.turn++;
    renderTurn();
  }

  async function finishMatch() {
    clearAnsTimer();
    const m = match;
    match = null;
    leaveRoomChannel();
    updateLobbyPresence(false, false);

    const won = m.myScore > m.oppScore;
    document.getElementById('resEmoji').textContent = won ? '🏆' : '💪';
    document.getElementById('resTitle').textContent = won ? t('you_win') : t('you_lose');
    document.getElementById('resScore').textContent = `${myName || t('you')} ${m.myScore} — ${m.oppScore} ${m.oppName}`;

    const rBox = document.getElementById('resRewardBox');
    rBox.classList.add('hidden');
    showView('viewResult');

    // Record match & claim x2 reward if winner
    try {
      const { data } = await sb.rpc('claim_duel_win_reward', {
        p_source: m.mode,
        p_my_score: m.myScore,
        p_opp_score: m.oppScore,
        p_rounds: m.turn,
        p_room_code: m.roomCode,
        p_opp_id: m.oppId
      });
      await refreshRewards();
      if (won && data && data.ok) {
        rBox.classList.remove('hidden');
        if (data.granted) {
          rBox.innerHTML =
            '<h4>' + t('reward_unlocked_t') + '</h4>' +
            '<p>' + t('reward_unlocked_d') + '</p>' +
            '<a class="btn-primary" href="' + (HOME[lang] || '/') + '?open=pricing">' + t('use_x2_cta') + '</a>';
        } else {
          rBox.innerHTML = '<h4>🏆 ' + t('you_win') + '</h4><p>' + t('reward_already_d') + '</p>';
        }
      }
    } catch (_) {}
  }

  function exitMatch() {
    clearAnsTimer();
    if (match && match.mode === 'pvp' && roomCh) {
      roomCh.send({ type: 'broadcast', event: 'leave', payload: { uid: user.id } });
    }
    match = null;
    leaveRoomChannel();
    updateLobbyPresence(false, false);
    showView('viewLobby');
  }

  // ─── MODALS & AUTH ───
  function showRoomModal(title, sub, buttons, keepLinkBox) {
    document.getElementById('roomModalTitle').textContent = title;
    document.getElementById('roomModalSub').textContent = sub;
    if (!keepLinkBox) document.getElementById('roomLinkBox').classList.add('hidden');
    const row = document.getElementById('roomModalBtns');
    row.innerHTML = '';
    (buttons || []).forEach(b => {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = b.cls || 'btn-ghost';
      el.textContent = b.label;
      el.onclick = () => b.fn(el);
      row.appendChild(el);
    });
    document.getElementById('roomModal').classList.remove('hidden');
  }

  function hideRoomModal() {
    document.getElementById('roomModal').classList.add('hidden');
  }

  function openAuth(mode) {
    authMode = mode;
    document.getElementById('authErr').textContent = '';
    document.getElementById('authModalTitle').textContent = mode === 'signup' ? t('signup_play') : t('signin');
    document.getElementById('authName').classList.toggle('hidden', mode !== 'signup');
    document.getElementById('authSubmitBtn').textContent = mode === 'signup' ? t('signup_play') : t('signin');
    document.getElementById('authModal').classList.remove('hidden');
  }

  async function onAuthSubmit(e) {
    e.preventDefault();
    const errEl = document.getElementById('authErr');
    errEl.textContent = '';
    const email = document.getElementById('authEmail').value.trim();
    const password = document.getElementById('authPass').value;
    const name = document.getElementById('authName').value.trim();

    if (authMode === 'signup') {
      const { error } = await sb.auth.signUp({ email, password, options: { data: { full_name: name || email.split('@')[0] } } });
      if (error) { errEl.textContent = error.message; return; }
    } else {
      const { error } = await sb.auth.signInWithPassword({ email, password });
      if (error) { errEl.textContent = error.message; return; }
    }
    document.getElementById('authModal').classList.add('hidden');
  }

  let lastSessionUid = null;

  function onSession(session) {
    user = session ? session.user : null;
    if (user && new URLSearchParams(location.search).get('auth_popup') === '1') {
      try { window.close(); } catch (_) {}
      return;
    }
    if (!user) {
      lastSessionUid = null;
      document.getElementById('userChip').classList.add('hidden');
      showView('viewAuth');
      return;
    }
    myName = getDisplayName(user);
    const chip = document.getElementById('userChip');
    chip.textContent = '👤 ' + myName;
    chip.classList.remove('hidden');

    // Auto-join private room if ?room=CODE is in URL
    const sp = new URLSearchParams(location.search);
    const roomParam = sp.get('room');
    if (roomParam && /^[A-Z0-9]{4,12}$/i.test(roomParam.trim())) {
      const cleanCode = roomParam.trim().toUpperCase();
      const oppIdParam = sp.get('oppId') || null;
      const oppNameParam = sp.get('oppName') || 'Friend';
      history.replaceState(null, '', '/duel/?lang=' + lang);
      showView('viewLobby');
      refreshRewards();
      try { connectLobby(); } catch (_) {}
      joinPvpRoom(cleanCode, false, oppIdParam, oppNameParam, false);
      return;
    }

    // Show lobby IMMEDIATELY (never block UI on network/DB calls)
    if (!match) showView('viewLobby');
    if (lastSessionUid !== user.id) {
      lastSessionUid = user.id;
      refreshRewards();
      try { connectLobby(); } catch (_) {}
    }
  }

  // ─── BOOT ───
  document.getElementById('langSelect').addEventListener('change', (e) => { lang = e.target.value; applyLang(); });
  document.getElementById('btnOpenSignup').onclick = () => openAuth('signup');
  document.getElementById('btnOpenSignin').onclick = () => openAuth('signin');
  document.getElementById('btnCloseAuth').onclick = () => document.getElementById('authModal').classList.add('hidden');
  document.getElementById('authForm').addEventListener('submit', onAuthSubmit);
  document.getElementById('btnGoogleAuth').onclick = () => {
    sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: window.location.href } });
  };
  document.getElementById('btnQuickMatch').onclick = startQuickMatch;
  document.getElementById('btnBotMatch').onclick = startBotMatch;
  document.getElementById('btnFriendRoom').onclick = createFriendRoom;
  document.getElementById('btnSendQ').onclick = handleSendQuestion;
  document.getElementById('btnLeaveMatch').onclick = exitMatch;
  document.getElementById('btnPlayAgain').onclick = () => showView('viewLobby');
  document.getElementById('btnChatMute').onclick = () => { chatMuted = !chatMuted; syncChatUI(); };
  document.getElementById('chatForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = document.getElementById('chatInput');
    sendChatMessage(inp.value);
    inp.value = '';
  });
  document.querySelectorAll('#chatQuick .chat-qbtn[data-qk]').forEach(btn => {
    btn.addEventListener('click', () => sendQuickChat(btn.getAttribute('data-qk')));
  });

  applyLang();
  showView('viewAuth');
  sb.auth.getSession()
    .then(({ data }) => onSession(data && data.session ? data.session : null))
    .catch(() => showView('viewAuth'));
  sb.auth.onAuthStateChange((_ev, session) => onSession(session));
})();
