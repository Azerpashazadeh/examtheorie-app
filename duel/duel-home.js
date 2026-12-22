/*!
 * ExamTheorie Homepage Duel Integration (duel-home.js)
 * 1. Places an impossible-to-miss Hero Duel promo card (with rules + 2X reward info + visual banner)
 * 2. Instant language sync on mobile & desktop (MutationObserver + .lang-opt click)
 * 3. Site-wide Realtime Presence on `duel:lobby` so logged-in users anywhere on the homepage
 *    appear online in /duel/ and receive instant live duel challenge popups!
 * 4. Active 2X reward banner inside #pricing-ol across all 7 languages.
 */
(function () {
  'use strict';

  const SUPABASE_URL = 'https://rvbcsakzfadhtlfeigus.supabase.co';
  const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ2YmNzYWt6ZmFkaHRsZmVpZ3VzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEzNjE0NTAsImV4cCI6MjA4NjkzNzQ1MH0.jU0Yt5pMurD9vhZeDTQCasQLkz-saZlhWekXDgUegRs';
  const INVITE_PREF_KEY = 'et_duel_invites_off';

  const COPY = {
    en: {
      nav: '⚔️ 1v1 Duel · 2X',
      tag: 'NEW · FREE 1v1 GAME · WIN 2X PACKAGE DURATION',
      title: 'Play the 1v1 Theory Duel — Beat Your Rival & Double Your Package (2X)!',
      rules: [
        'Free account required — take turns sending 10 real CBR questions (Sudden Death overtime on ties).',
        'Win to double (2X) any Daily (1–10d), 14-Day or 30-Day package bought within 24h (e.g. 3→6, 14→28, 30→60 days).',
        '2 reward chances per account: 1x vs. a live player + 1x vs. our AI Rival!'
      ],
      cta: '⚔️ Play Free & Win 2X Now →',
      x2: '🏆 Your Duel 2X Reward is ACTIVE! Any Daily (1–10d), 14-Day or 30-Day package you buy now will automatically get 2X duration (e.g. 3→6, 14→28, 30→60 days)!',
      inc_t: '⚔️ Incoming 1v1 Duel Challenge!',
      inc_d: '{name} challenges you to a live Theory Duel (win 2X package duration)!',
      accept: 'Accept ⚔️',
      decline: 'Decline',
      inv_on: '🔔 Duel invites: ON',
      inv_off: '🔕 Duel invites: OFF',
      mute_btn: '🔕 Mute duel invites'
    },
    tr: {
      nav: '⚔️ Canlı Düello · x2',
      tag: 'YENİ · ÜCRETSİZ 1v1 YARIŞMA · KAZAN, PAKETİNİ x2 YAP',
      title: 'Hadi Oyna ve Kazan! 1v1 Teori Düellosunda Paket Süreni 2 Katına (x2) Çıkar!',
      rules: [
        'Ücretsiz kayıt ol — rakibinle sırayla 10’ar CBR sorusu gönder (beraberlikte Altın Tur uzatma).',
        'Kazanınca 24 saat içinde alacağın Günlük (1–10 gün), 14 Günlük veya 30 Günlük paket otomatik x2 olur (3→6, 14→28, 30→60 gün).',
        'Her hesapta 2 ödül hakkı: 1 kez canlı oyuncuya karşı + 1 kez Akıllı Rakibe (Bot) karşı!'
      ],
      cta: '⚔️ Hemen Oyna ve x2 Kazan →',
      x2: '🏆 Düello x2 Ödülün AKTİF! Şimdi alacağın Günlük (1–10 gün), 14 Günlük veya 30 Günlük paketin süresi otomatik 2 katına çıkar (ör. 3→6, 14→28, 30→60 gün)!',
      inc_t: '⚔️ Canlı Düello Daveti Geldi!',
      inc_d: '{name} seni 1v1 Teori Düellosuna davet ediyor (kazanırsan x2 paket süresi)!',
      accept: 'Kabul Et ⚔️',
      decline: 'Reddet',
      inv_on: '🔔 Düello davetleri: Açık',
      inv_off: '🔕 Düello davetleri: Kapalı',
      mute_btn: '🔕 Düello davetlerini kapat'
    },
    nl: {
      nav: '⚔️ 1v1 Duel · 2X',
      tag: 'NIEUW · GRATIS 1v1 SPEL · WIN 2X PAKKETDUUR',
      title: 'Speel het 1v1 Theorie Duel — Win & Verdubbel je Pakketduur (2X)!',
      rules: [
        'Gratis account — stuur om de beurt 10 echte CBR-vragen (Sudden Death verlenging bij gelijkspel).',
        'Win en krijg automatisch 2X duur op Dagpakketten (1–10d), 14-Daags of 30-Daags binnen 24 uur (3→6, 14→28, 30→60 dagen).',
        '2 beloningskansen per account: 1x tegen een live speler + 1x tegen onze AI-Rivaal!'
      ],
      cta: '⚔️ Speel Gratis & Win 2X →',
      x2: '🏆 Je Duel 2X Beloning is ACTIEF! Elk Dagpakket (1–10d), 14-Daags of 30-Daags pakket krijgt automatisch 2X duur (bijv. 3→6, 14→28, 30→60 dagen)!',
      inc_t: '⚔️ Live Duel-uitdaging!',
      inc_d: '{name} daagt je uit voor een 1v1 Theorie Duel (win 2X pakketduur)!',
      accept: 'Accepteren ⚔️',
      decline: 'Weigeren',
      inv_on: '🔔 Duel-uitnodigingen: AAN',
      inv_off: '🔕 Duel-uitnodigingen: UIT',
      mute_btn: '🔕 Uitnodigingen uitzetten'
    },
    ar: {
      nav: '⚔️ تحدي 1 ضد 1 · 2X',
      tag: 'جديد · لعبة 1 ضد 1 مجانية · اربح ضعف مدة باقتك 2X',
      title: 'العب واربح الآن! تحدّى في التيوري 1 ضد 1 وضاعف مدة باقتك تلقائياً (2X)!',
      rules: [
        'سجّل مجاناً — أرسِل وتلقَّ 10 أسئلة CBR حقيقية بالتناوب (مع شوط إضافي حاسم عند التعادل).',
        'عند الفوز تتضاعف مدة أي باقة يومية (1–10 أيام) أو 14 أو 30 يوماً تشتريها خلال 24 ساعة (مثلاً 3←6، 14←28، 30←60 يوماً).',
        'فرصتان للفوز لكل حساب: مرة ضد لاعب حقيقي + مرة ضد المنافس الذكي!'
      ],
      cta: '⚔️ العب مجاناً واربح 2X ←',
      x2: '🏆 مكافأة التحدي 2X نشطة الآن! أي باقة يومية (1–10 أيام) أو 14 يوماً أو 30 يوماً تشتريها الآن ستتضاعف مدتها تلقائياً (مثلاً 3←6، 14←28، 30←60 يوماً)!',
      inc_t: '⚔️ دعوة لتحدي مباشر 1 ضد 1!',
      inc_d: '{name} يتحداك الآن في مباراة تيوري (اربح مضاعفة الباقة 2X)!',
      accept: 'قبول ⚔️',
      decline: 'رفض',
      inv_on: '🔔 دعوات التحدي: مفعّلة',
      inv_off: '🔕 دعوات التحدي: متوقفة',
      mute_btn: '🔕 إيقاف دعوات التحدي'
    },
    ru: {
      nav: '⚔️ Дуэль 1v1 · 2X',
      tag: 'НОВОЕ · БЕСПЛАТНАЯ ИГРА 1v1 · ВЫИГРАЙ 2X ДНЕЙ',
      title: 'Сыграй в 1v1 Дуэль по теории — Победи и Удвой Свой Пакет (2X)!',
      rules: [
        'Бесплатная регистрация — по 10 вопросов CBR по очереди (овертайм при ничьей до победы).',
        'Победи и удвой (2X) любой пакет 1–10, 14 или 30 дней в течение 24ч (3→6, 14→28, 30→60 дней).',
        '2 шанса на аккаунт: 1x против живого игрока + 1x против ИИ-соперника!'
      ],
      cta: '⚔️ Играть и Выиграть 2X →',
      x2: '🏆 Ваша награда Дуэли 2X АКТИВНА! Любой пакет на 1–10, 14 или 30 дней автоматически получит 2X срок (напр. 3→6, 14→28, 30→60 дней)!',
      inc_t: '⚔️ Вызов на Дуэль 1v1!',
      inc_d: '{name} вызывает вас на дуэль по теории (приз: 2X срок пакета)!',
      accept: 'Принять ⚔️',
      decline: 'Отклонить',
      inv_on: '🔔 Приглашения в дуэль: ВКЛ',
      inv_off: '🔕 Приглашения в дуэль: ВЫКЛ',
      mute_btn: '🔕 Отключить приглашения'
    },
    fa: {
      nav: '⚔️ دوئل ۱ به ۱ · 2X',
      tag: 'جدید · بازی رایگان ۱ به ۱ · برنده شو، پکیجت ۲ برابر شود',
      title: 'بازی کن و برنده شو! در دوئل ۱ به ۱ تئوری مدت پکیجت را ۲ برابر (2X) کن!',
      rules: [
        'ثبت‌نام رایگان — به‌نوبت ۱۰ سوال واقعی CBR بفرستید (وقت اضافه تا مشخص شدن برنده در تساوی).',
        'با برد، هر پکیج روزانه (۱–۱۰ روز)، ۱۴ یا ۳۰ روزه که تا ۲۴ ساعت بخرید خودکار ۲ برابر می‌شود (۳←۶، ۱۴←۲۸، ۳۰←۶۰ روز).',
        '۲ فرصت جایزه برای هر حساب: ۱ بار مقابل بازیکن واقعی + ۱ بار مقابل رقیب هوشمند!'
      ],
      cta: '⚔️ رایگان بازی کن و 2X ببر ←',
      x2: '🏆 جایزه 2X دوئل شما فعال است! هر پکیج روزانه (۱–۱۰ روز)، ۱۴ روزه یا ۳۰ روزه که الان بخرید خودکار ۲ برابر می‌شود (مثلاً ۳←۶، ۱۴←۲۸، ۳۰←۶۰ روز)!',
      inc_t: '⚔️ دعوت به دوئل زنده ۱ به ۱!',
      inc_d: '{name} تو را به دوئل تئوری دعوت کرد (جایزه ۲ برابر مدت پکیج)!',
      accept: 'قبول ⚔️',
      decline: 'رد',
      inv_on: '🔔 دعوت‌های دوئل: روشن',
      inv_off: '🔕 دعوت‌های دوئل: خاموش',
      mute_btn: '🔕 خاموش کردن دعوت‌های دوئل'
    },
    es: {
      nav: '⚔️ Duelo 1v1 · 2X',
      tag: 'NUEVO · JUEGO 1v1 GRATIS · GANA 2X DÍAS',
      title: '¡Juega al Duelo Teórico 1v1 — Vence a tu Rival y Duplica tu Paquete (2X)!',
      rules: [
        'Registro gratis — enviad 10 preguntas reales CBR por turnos (prórroga en caso de empate).',
        'Gana para duplicar (2X) paquetes Diarios (1–10d), 14 o 30 días comprados en 24h (3→6, 14→28, 30→60 días).',
        '2 oportunidades por cuenta: ¡1x contra jugador real + 1x contra nuestra IA!'
      ],
      cta: '⚔️ Jugar Gratis y Ganar 2X →',
      x2: '🏆 ¡Tu premio Duelo 2X está ACTIVO! Cualquier paquete Diario (1–10d), de 14 o 30 días obtendrá automáticamente 2X duración (ej. 3→6, 14→28, 30→60 días)!',
      inc_t: '⚔️ ¡Desafío de Duelo 1v1!',
      inc_d: '¡{name} te desafía a un Duelo en vivo (gana 2X duración)!',
      accept: 'Aceptar ⚔️',
      decline: 'Rechazar',
      inv_on: '🔔 Invitaciones de duelo: SÍ',
      inv_off: '🔕 Invitaciones de duelo: NO',
      mute_btn: '🔕 Silenciar invitaciones'
    }
  };

  let homeLobbyCh = null;
  let homeUser = null;
  let lastLangRendered = null;

  function isInvitesMuted() {
    try { return localStorage.getItem(INVITE_PREF_KEY) === '1'; } catch (_) { return false; }
  }

  function getSupabaseClient() {
    if (window.__etDuelHomeSb) return window.__etDuelHomeSb;
    if (window._supabase && window._supabase.auth) return window._supabase;
    if (window.supabase && typeof window.supabase.createClient === 'function') {
      window.__etDuelHomeSb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false }
      });
      return window.__etDuelHomeSb;
    }
    return null;
  }

  function getLang() {
    try {
      const bLang = (document.body?.getAttribute('data-lang') || '').slice(0, 2).toLowerCase();
      if (COPY[bLang]) return bLang;
      const hLang = (document.documentElement?.lang || '').slice(0, 2).toLowerCase();
      if (COPY[hLang]) return hLang;
      if (typeof window.currentLang === 'string' && COPY[window.currentLang]) return window.currentLang;
      const saved = (localStorage.getItem('et_lang') || '').slice(0, 2).toLowerCase();
      if (COPY[saved]) return saved;
    } catch (_) {}
    return 'en';
  }

  function injectStyles() {
    if (document.getElementById('et-duel-home-style')) return;
    const st = document.createElement('style');
    st.id = 'et-duel-home-style';
    st.textContent =
      '.et-duel-hero-box{max-width:1120px;margin:24px auto 10px;padding:22px 24px;border-radius:24px;' +
      'background:linear-gradient(135deg,#ffffff 0%,#eff6ff 52%,#fff7ed 100%);' +
      'border:2px solid #ff6b00;box-shadow:0 18px 46px rgba(255,107,0,0.16),0 8px 24px rgba(0,97,255,0.08);' +
      'display:grid;grid-template-columns:1.2fr 0.85fr;gap:22px;align-items:center;text-align:start;color:#0f172a;}' +
      '.et-duel-hero-box[dir="rtl"]{direction:rtl;text-align:right;}' +
      '.et-duel-tag{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:999px;font-size:11.5px;font-weight:900;' +
      'color:#ffffff;background:linear-gradient(135deg,#ff6b00,#f59e0b);letter-spacing:0.3px;margin-bottom:10px;}' +
      '.et-duel-hero-box h2{margin:0 0 10px;font-family:"Outfit","Noto Sans Arabic",sans-serif;font-size:clamp(20px,2.3vw,26px);font-weight:900;line-height:1.25;color:#0f172a;}' +
      '.et-duel-rules{margin:0 0 16px;padding:0;list-style:none;display:grid;gap:6px;}' +
      '.et-duel-rules li{font-size:13.5px;line-height:1.5;color:#334155;font-weight:600;display:flex;align-items:flex-start;gap:8px;}' +
      '.et-duel-rules li::before{content:"✓";color:#16a34a;font-weight:900;flex-shrink:0;}' +
      '.et-duel-cta{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:13px 24px;border-radius:14px;' +
      'background:linear-gradient(135deg,#ff6b00,#ff8800);color:#ffffff!important;text-decoration:none!important;font-weight:800;font-size:15px;' +
      'box-shadow:0 10px 26px rgba(255,107,0,0.34);transition:transform .16s ease,box-shadow .16s ease;}' +
      '.et-duel-cta:hover{transform:translateY(-2px);box-shadow:0 14px 32px rgba(255,107,0,0.45);}' +
      '.et-duel-img{width:100%;height:auto;border-radius:16px;display:block;border:1px solid #dbe6f4;}' +
      '.et-duel-nav-pill{background:linear-gradient(135deg,#ff6b00,#ff8800)!important;color:#ffffff!important;border-radius:999px!important;padding:7px 14px!important;font-weight:800!important;text-decoration:none!important;box-shadow:0 6px 16px rgba(255,107,0,0.28);}' +
      '.et-duel-x2-banner{display:none;margin:0 auto 14px;max-width:760px;padding:13px 18px;border-radius:14px;' +
      'background:linear-gradient(135deg,#fffbeb,#fff7ed);border:2px solid #f59e0b;color:#9a3412;' +
      'font-size:13.5px;font-weight:800;text-align:center;line-height:1.45;box-shadow:0 8px 20px rgba(245,158,11,0.2);}' +
      '.et-duel-invite-toast{position:fixed;right:18px;bottom:18px;z-index:2147483050;max-width:370px;width:calc(100vw - 32px);' +
      'background:#ffffff;border:2px solid #ff6b00;border-radius:20px;padding:18px;box-shadow:0 20px 55px rgba(15,23,42,0.28);' +
      'color:#0f172a;font-family:"Poppins","Noto Sans Arabic",system-ui,sans-serif;animation:etPopIn .25s ease;}' +
      '.et-duel-invite-toast[dir="rtl"]{right:auto;left:18px;direction:rtl;text-align:right;}' +
      '.et-duel-invite-toast h4{margin:0 0 6px;font-size:16px;font-weight:900;color:#0f172a;}' +
      '.et-duel-invite-toast p{margin:0 0 14px;font-size:13.5px;color:#475569;line-height:1.45;}' +
      '.et-duel-invite-btns{display:flex;gap:8px;}' +
      '.et-duel-invite-btns button{flex:1;padding:10px 14px;border-radius:12px;font-weight:800;font-size:13.5px;cursor:pointer;font-family:inherit;}' +
      '.et-duel-inv-acc{border:0;background:linear-gradient(135deg,#ff6b00,#ff8800);color:#fff;}' +
      '.et-duel-inv-dec{border:1px solid #cbd5e1;background:#f8fafc;color:#475569;}' +
      '.et-duel-inv-mute{display:block;width:100%;margin-top:8px;padding:6px;border:0;background:transparent;color:#64748b;font-size:12px;font-weight:600;cursor:pointer;text-decoration:underline;font-family:inherit;}' +
      '.et-duel-cta-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap;}' +
      '.et-duel-inv-toggle{display:none;border:1px solid #cbd5e1;background:#ffffff;color:#334155;border-radius:12px;padding:10px 14px;font-size:12.5px;font-weight:700;cursor:pointer;font-family:inherit;}' +
      '.et-duel-inv-toggle:hover{border-color:#0061ff;color:#0061ff;}' +
      '@keyframes etPopIn{from{opacity:0;transform:translateY(16px);}to{opacity:1;transform:translateY(0);}}' +
      '@media(max-width:860px){.et-duel-hero-box{grid-template-columns:1fr;padding:18px 16px;gap:16px;margin:18px 12px 10px;}.et-duel-cta{width:100%;}}';
    document.head.appendChild(st);
  }

  function renderUI(forceLang) {
    const l = (forceLang && COPY[forceLang]) ? forceLang : getLang();
    const c = COPY[l] || COPY.en;
    const isRtl = (l === 'ar' || l === 'fa');
    const duelUrl = '/duel/?lang=' + l;
    lastLangRendered = l;

    // 1. Glowing Desktop Nav Pill
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
      let navBtn = document.getElementById('navDuelLink');
      if (!navBtn) {
        navBtn = document.createElement('a');
        navBtn.id = 'navDuelLink';
        navBtn.className = 'nav-link et-duel-nav-pill';
        navLinks.appendChild(navBtn);
      }
      navBtn.href = duelUrl;
      navBtn.textContent = c.nav;
    }

    // 2. Mobile menu link
    const mobAuth = document.getElementById('mobAuthRow');
    if (mobAuth && mobAuth.parentNode) {
      let mobBtn = document.getElementById('mobDuelLink');
      if (!mobBtn) {
        mobBtn = document.createElement('a');
        mobBtn.id = 'mobDuelLink';
        mobBtn.className = 'mob-link';
        mobBtn.style.textDecoration = 'none';
        mobBtn.style.color = '#ea5c00';
        mobBtn.style.fontWeight = '900';
        mobAuth.parentNode.insertBefore(mobBtn, mobAuth);
      }
      mobBtn.href = duelUrl;
      mobBtn.textContent = c.nav;
    }

    // 3. Impossible-to-miss Hero Duel Card
    const heroSec = document.getElementById('hero-sec');
    const stageGrid = heroSec ? heroSec.querySelector('.et-stage-grid') : null;
    if (heroSec) {
      let card = document.getElementById('etDuelHeroBox');
      if (!card) {
        card = document.createElement('div');
        card.id = 'etDuelHeroBox';
        card.className = 'et-duel-hero-box';
        card.innerHTML =
          '<div><span class="et-duel-tag"></span><h2></h2><ul class="et-duel-rules"></ul><div class="et-duel-cta-row"><a class="et-duel-cta"></a><button type="button" class="et-duel-inv-toggle" id="etDuelInvToggle"></button></div></div>' +
          '<div><a class="et-duel-img-link"><img class="et-duel-img" src="/duel/duel-banner.svg" alt="1v1 Theory Duel" width="800" height="420" loading="eager" decoding="async" /></a></div>';
        if (stageGrid) heroSec.insertBefore(card, stageGrid);
        else heroSec.appendChild(card);
        const tBtn = card.querySelector('#etDuelInvToggle');
        if (tBtn) {
          tBtn.onclick = () => {
            const nextMuted = !isInvitesMuted();
            try { localStorage.setItem(INVITE_PREF_KEY, nextMuted ? '1' : '0'); } catch (_) {}
            updateInviteToggleUI();
            if (nextMuted) disconnectHomePresence();
            else syncSessionAndRewards();
          };
        }
      }
      card.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
      card.querySelector('.et-duel-tag').textContent = c.tag;
      card.querySelector('h2').textContent = c.title;
      const ul = card.querySelector('.et-duel-rules');
      ul.innerHTML = '';
      c.rules.forEach(r => {
        const li = document.createElement('li');
        li.textContent = r;
        ul.appendChild(li);
      });
      const cta = card.querySelector('.et-duel-cta');
      cta.href = duelUrl;
      cta.textContent = c.cta;
      card.querySelector('.et-duel-img-link').href = duelUrl;
      updateInviteToggleUI();
    }

    // 4. Pricing overlay active 2X reward banner placeholder
    const refBanner = document.getElementById('pricingRefBanner');
    if (refBanner && refBanner.parentNode && !document.getElementById('pricingDuelX2Banner')) {
      const b = document.createElement('div');
      b.id = 'pricingDuelX2Banner';
      b.className = 'et-duel-x2-banner';
      refBanner.parentNode.insertBefore(b, refBanner);
    }
    const x2El = document.getElementById('pricingDuelX2Banner');
    if (x2El) x2El.textContent = c.x2;

    // Update presence lang if connected
    if (homeLobbyCh && homeUser) {
      const meta = homeUser.user_metadata || {};
      const nm = String(meta.full_name || meta.name || (homeUser.email ? homeUser.email.split('@')[0] : 'Player')).trim().slice(0, 22);
      homeLobbyCh.track({ name: nm, lang: l, inMatch: false, searching: false }).catch(() => {});
    }
  }

  function showHomeChallengeToast(payload) {
    const existing = document.getElementById('etDuelInviteToast');
    if (existing) existing.remove();
    const l = getLang();
    const c = COPY[l] || COPY.en;
    const isRtl = (l === 'ar' || l === 'fa');

    const toast = document.createElement('div');
    toast.id = 'etDuelInviteToast';
    toast.className = 'et-duel-invite-toast';
    if (isRtl) toast.setAttribute('dir', 'rtl');

    const h4 = document.createElement('h4');
    h4.textContent = c.inc_t;
    const p = document.createElement('p');
    p.textContent = c.inc_d.replace('{name}', payload.fromName || 'Player');

    const btns = document.createElement('div');
    btns.className = 'et-duel-invite-btns';

    const acc = document.createElement('button');
    acc.type = 'button';
    acc.className = 'et-duel-inv-acc';
    acc.textContent = c.accept;
    acc.onclick = async () => {
      try {
        const meta = (homeUser && homeUser.user_metadata) || {};
        const nm = String(meta.full_name || meta.name || (homeUser && homeUser.email ? homeUser.email.split('@')[0] : 'Player')).trim().slice(0, 22);
        if (homeLobbyCh) {
          await homeLobbyCh.send({
            type: 'broadcast',
            event: 'challenge_reply',
            payload: { to: payload.from, from: homeUser.id, fromName: nm, roomCode: payload.roomCode, accepted: true }
          });
        }
      } catch (_) {}
      toast.remove();
      const q = new URLSearchParams({
        lang: l,
        room: payload.roomCode,
        oppId: payload.from || '',
        oppName: payload.fromName || 'Opponent'
      });
      window.location.href = '/duel/?' + q.toString();
    };

    const dec = document.createElement('button');
    dec.type = 'button';
    dec.className = 'et-duel-inv-dec';
    dec.textContent = c.decline;
    dec.onclick = () => {
      try {
        if (homeLobbyCh && homeUser) {
          homeLobbyCh.send({
            type: 'broadcast',
            event: 'challenge_reply',
            payload: { to: payload.from, from: homeUser.id, fromName: '', roomCode: payload.roomCode, accepted: false }
          });
        }
      } catch (_) {}
      toast.remove();
    };

    btns.appendChild(acc);
    btns.appendChild(dec);
    toast.appendChild(h4);
    toast.appendChild(p);
    toast.appendChild(btns);

    const muteBtn = document.createElement('button');
    muteBtn.type = 'button';
    muteBtn.className = 'et-duel-inv-mute';
    muteBtn.textContent = c.mute_btn;
    muteBtn.onclick = () => {
      try { localStorage.setItem(INVITE_PREF_KEY, '1'); } catch (_) {}
      try {
        if (homeLobbyCh && homeUser) {
          homeLobbyCh.send({
            type: 'broadcast',
            event: 'challenge_reply',
            payload: { to: payload.from, from: homeUser.id, fromName: '', roomCode: payload.roomCode, accepted: false }
          });
        }
      } catch (_) {}
      toast.remove();
      disconnectHomePresence();
      updateInviteToggleUI();
    };
    toast.appendChild(muteBtn);

    document.body.appendChild(toast);

    setTimeout(() => { if (toast.parentNode) toast.remove(); }, 28000);
  }

  function updateInviteToggleUI() {
    const tBtn = document.getElementById('etDuelInvToggle');
    if (!tBtn) return;
    if (!homeUser) { tBtn.style.display = 'none'; return; }
    const c = COPY[getLang()] || COPY.en;
    tBtn.style.display = 'inline-flex';
    tBtn.textContent = isInvitesMuted() ? c.inv_off : c.inv_on;
  }

  function disconnectHomePresence() {
    const sbClient = getSupabaseClient();
    if (homeLobbyCh && sbClient) {
      try { sbClient.removeChannel(homeLobbyCh); } catch (_) {}
    }
    homeLobbyCh = null;
  }

  function connectHomePresence(sbClient, user) {
    if (!sbClient || !user) return;
    homeUser = user;
    updateInviteToggleUI();
    if (isInvitesMuted()) {
      disconnectHomePresence();
      return;
    }
    if (homeLobbyCh) return;
    const meta = user.user_metadata || {};
    const nm = String(meta.full_name || meta.name || (user.email ? user.email.split('@')[0] : 'Player')).trim().slice(0, 22);

    homeLobbyCh = sbClient.channel('duel:lobby', { config: { presence: { key: user.id } } });
    homeLobbyCh.on('broadcast', { event: 'challenge' }, ({ payload }) => {
      if (!payload || payload.to !== user.id || isInvitesMuted()) return;
      showHomeChallengeToast(payload);
    });
    homeLobbyCh.subscribe(async (status) => {
      if (status === 'SUBSCRIBED') {
        await homeLobbyCh.track({ name: nm, lang: getLang(), inMatch: false, searching: false }).catch(() => {});
      }
    });
  }

  async function syncSessionAndRewards() {
    const x2El = document.getElementById('pricingDuelX2Banner');
    try {
      const sbClient = getSupabaseClient();
      if (!sbClient) return;
      const { data: { session } } = await sbClient.auth.getSession();
      if (!session || !session.user) {
        homeUser = null;
        disconnectHomePresence();
        updateInviteToggleUI();
        if (x2El) x2El.style.display = 'none';
        return;
      }
      connectHomePresence(sbClient, session.user);
      if (x2El) {
        const { data } = await sbClient
          .from('duel_rewards')
          .select('id, expires_at')
          .eq('user_id', session.user.id)
          .is('used_at', null)
          .gt('expires_at', new Date().toISOString())
          .limit(1);
        x2El.style.display = (data && data.length > 0) ? 'block' : 'none';
      }
    } catch (_) {}
  }

  function init() {
    injectStyles();
    renderUI();
    syncSessionAndRewards();

    // Instant language sync via MutationObserver on <body> and <html> (catches mobile & desktop switches!)
    if (typeof MutationObserver === 'function') {
      const mo = new MutationObserver(() => {
        const cur = getLang();
        if (cur !== lastLangRendered) renderUI(cur);
      });
      if (document.body) mo.observe(document.body, { attributes: true, attributeFilter: ['data-lang', 'class'] });
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
    }

    // Also catch direct clicks on any language switcher option
    document.addEventListener('click', (e) => {
      const opt = e.target && e.target.closest ? e.target.closest('.lang-opt[data-lang]') : null;
      if (opt) {
        const dl = opt.getAttribute('data-lang');
        if (dl && COPY[dl]) setTimeout(() => renderUI(dl), 10);
      }
    });

    // Hook auth state changes when Supabase client is ready
    setTimeout(() => {
      const sbClient = getSupabaseClient();
      if (sbClient && sbClient.auth && sbClient.auth.onAuthStateChange) {
        sbClient.auth.onAuthStateChange((_ev, session) => {
          if (session && session.user) connectHomePresence(sbClient, session.user);
          else { homeUser = null; disconnectHomePresence(); updateInviteToggleUI(); }
          syncSessionAndRewards();
        });
      }
      syncSessionAndRewards();
    }, 600);

    const origOpenPricing = window.openPricing;
    if (typeof origOpenPricing === 'function') {
      window.openPricing = function () {
        const res = origOpenPricing.apply(this, arguments);
        renderUI();
        syncSessionAndRewards();
        return res;
      };
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
