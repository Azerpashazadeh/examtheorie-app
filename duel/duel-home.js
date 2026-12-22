/*!
 * ExamTheorie Homepage Duel Integration (duel-home.js)
 * Places an impossible-to-miss Hero Duel promo card (with rules + 2X reward info + visual banner),
 * glowing top/mobile nav pill, and active 2X reward banner inside #pricing-ol across all 7 languages.
 */
(function () {
  'use strict';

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
      x2: '🏆 Your Duel 2X Reward is ACTIVE! Any Daily (1–10d), 14-Day or 30-Day package you buy now will automatically get 2X duration (e.g. 3→6, 14→28, 30→60 days)!'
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
      x2: '🏆 Düello x2 Ödülün AKTİF! Şimdi alacağın Günlük (1–10 gün), 14 Günlük veya 30 Günlük paketin süresi otomatik 2 katına çıkar (ör. 3→6, 14→28, 30→60 gün)!'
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
      x2: '🏆 Je Duel 2X Beloning is ACTIEF! Elk Dagpakket (1–10d), 14-Daags of 30-Daags pakket krijgt automatisch 2X duur (bijv. 3→6, 14→28, 30→60 dagen)!'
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
      x2: '🏆 مكافأة التحدي 2X نشطة الآن! أي باقة يومية (1–10 أيام) أو 14 يوماً أو 30 يوماً تشتريها الآن ستتضاعف مدتها تلقائياً (مثلاً 3←6، 14←28، 30←60 يوماً)!'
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
      x2: '🏆 Ваша награда Дуэли 2X АКТИВНА! Любой пакет на 1–10, 14 или 30 дней автоматически получит 2X срок (напр. 3→6, 14→28, 30→60 дней)!'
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
      x2: '🏆 جایزه 2X دوئل شما فعال است! هر پکیج روزانه (۱–۱۰ روز)، ۱۴ روزه یا ۳۰ روزه که الان بخرید خودکار ۲ برابر می‌شود (مثلاً ۳←۶، ۱۴←۲۸، ۳۰←۶۰ روز)!'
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
      x2: '🏆 ¡Tu premio Duelo 2X está ACTIVO! Cualquier paquete Diario (1–10d), de 14 o 30 días obtendrá automáticamente 2X duración (ej. 3→6, 14→28, 30→60 días)!'
    }
  };

  function getLang() {
    try {
      if (typeof window.currentLang === 'string' && COPY[window.currentLang]) return window.currentLang;
      const dl = (document.body?.getAttribute('data-lang') || document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
      if (COPY[dl]) return dl;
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
      '@media(max-width:860px){.et-duel-hero-box{grid-template-columns:1fr;padding:18px 16px;gap:16px;margin:18px 12px 10px;}.et-duel-cta{width:100%;}}';
    document.head.appendChild(st);
  }

  function renderUI() {
    const l = getLang();
    const c = COPY[l] || COPY.en;
    const duelUrl = '/duel/?lang=' + l;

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

    // 3. Impossible-to-miss Hero Duel Card (placed right below hero-inner, BEFORE .et-stage-grid!)
    const heroSec = document.getElementById('hero-sec');
    const stageGrid = heroSec ? heroSec.querySelector('.et-stage-grid') : null;
    if (heroSec) {
      let card = document.getElementById('etDuelHeroBox');
      if (!card) {
        card = document.createElement('div');
        card.id = 'etDuelHeroBox';
        card.className = 'et-duel-hero-box';
        card.innerHTML =
          '<div><span class="et-duel-tag"></span><h2></h2><ul class="et-duel-rules"></ul><a class="et-duel-cta"></a></div>' +
          '<div><a class="et-duel-img-link"><img class="et-duel-img" src="/duel/duel-banner.svg" alt="1v1 Theory Duel" width="800" height="420" loading="eager" decoding="async" /></a></div>';
        if (stageGrid) heroSec.insertBefore(card, stageGrid);
        else heroSec.appendChild(card);
      }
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
  }

  async function syncDuelX2Banner() {
    const x2El = document.getElementById('pricingDuelX2Banner');
    if (!x2El) return;
    try {
      const sbClient = window._supabase;
      if (!sbClient) return;
      const { data: { session } } = await sbClient.auth.getSession();
      if (!session || !session.user) { x2El.style.display = 'none'; return; }
      const { data } = await sbClient
        .from('duel_rewards')
        .select('id, expires_at')
        .eq('user_id', session.user.id)
        .is('used_at', null)
        .gt('expires_at', new Date().toISOString())
        .limit(1);
      x2El.style.display = (data && data.length > 0) ? 'block' : 'none';
    } catch (_) {}
  }

  function init() {
    injectStyles();
    renderUI();
    syncDuelX2Banner();

    const origSetLang = window.setLang;
    if (typeof origSetLang === 'function') {
      window.setLang = function () {
        const res = origSetLang.apply(this, arguments);
        setTimeout(() => { renderUI(); syncDuelX2Banner(); }, 40);
        return res;
      };
    }
    const origOpenPricing = window.openPricing;
    if (typeof origOpenPricing === 'function') {
      window.openPricing = function () {
        const res = origOpenPricing.apply(this, arguments);
        renderUI();
        syncDuelX2Banner();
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
