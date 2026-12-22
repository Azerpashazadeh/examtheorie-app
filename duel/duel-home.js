/*!
 * ExamTheorie Homepage Duel Integration (duel-home.js)
 * Injects localized 7-language Live Duel nav button, visual Duel showcase card
 * (with /duel/duel-banner.svg), and active 2X reward banner inside #pricing-ol.
 */
(function () {
  'use strict';

  const COPY = {
    en: {
      nav: '⚔️ Live Duel',
      tag: 'NEW · FREE 1v1 GAME · WIN 2X PACKAGE',
      title: '1v1 Theory Duel — Challenge Players & Win 2X Days!',
      desc: 'Send 10 real CBR questions in turns to another learner or our AI rival (with Sudden Death overtime on ties). Win to automatically double your 1–30 day package duration!',
      cta: 'Play Free 1v1 Duel →',
      x2: '🏆 Your Duel 2X Reward is ACTIVE! Any Daily (1–10d), 14-Day or 30-Day package you buy now will automatically get 2X duration (e.g. 3→6 days, 14→28 days, 30→60 days)!'
    },
    tr: {
      nav: '⚔️ Canlı Düello',
      tag: 'YENİ · ÜCRETSİZ 1v1 YARIŞMA · KAZAN x2 SÜRE',
      title: '1v1 Teori Düellosu — Yarış, Kazan, Paketini x2 Yap!',
      desc: 'Başka bir kullanıcıya veya Akıllı Rakibe sırayla 10 CBR sorusu gönder (beraberlikte Altın Tur uzatma). Kazandığında 1–30 günlük paket süren otomatik 2 katına çıkar!',
      cta: 'Ücretsiz Düelloya Gir →',
      x2: '🏆 Düello x2 Ödülün AKTİF! Şimdi alacağın Günlük (1–10 gün), 14 Günlük veya 30 Günlük paketin süresi otomatik 2 katına çıkar (ör. 3→6 gün, 14→28 gün, 30→60 gün)!'
    },
    nl: {
      nav: '⚔️ Live Duel',
      tag: 'NIEUW · GRATIS 1v1 SPEL · WIN 2X PAKKETDUUR',
      title: '1v1 Theorie Duel — Daag Uit & Verdubbel je Pakket!',
      desc: 'Stuur om de beurt 10 echte CBR-vragen naar een andere speler of onze AI-rivaal (met Sudden Death bij gelijkspel). Win en krijg automatisch 2X dagen op 1–30 dagen pakketten!',
      cta: 'Speel Gratis 1v1 Duel →',
      x2: '🏆 Je Duel 2X Beloning is ACTIEF! Elk Dagpakket (1–10d), 14-Daags of 30-Daags pakket dat je nu koopt krijgt automatisch 2X duur (bijv. 3→6, 14→28, 30→60 dagen)!'
    },
    ar: {
      nav: '⚔️ تحدي مباشر',
      tag: 'جديد · لعبة 1 ضد 1 مجانية · اربح 2X مدة الباقة',
      title: 'تحدي التيوري 1 ضد 1 — نافس واربح ضعف مدة باقتك!',
      desc: 'أرسل 10 أسئلة CBR حقيقية بالتناوب للاعب آخر أو للمنافس الذكي (مع شوط إضافي حاسم عند التعادل). اربح التحدي لتتضاعف مدة باقتك (1–30 يوماً) تلقائياً!',
      cta: 'ابدأ التحدي مجاناً ←',
      x2: '🏆 مكافأة التحدي 2X نشطة الآن! أي باقة يومية (1–10 أيام) أو 14 يوماً أو 30 يوماً تشتريها الآن ستتضاعف مدتها تلقائياً (مثلاً 3←6 أيام، 14←28، 30←60 يوماً)!'
    },
    ru: {
      nav: '⚔️ Дуэль 1v1',
      tag: 'НОВОЕ · БЕСПЛАТНАЯ ИГРА 1v1 · ВЫИГРАЙ 2X ДНЕЙ',
      title: '1v1 Теория-Дуэль — Соревнуйся и Удвой Свой Пакет!',
      desc: 'Отправляйте по очереди 10 вопросов CBR другому игроку или ИИ-сопернику (с овертаймом при ничьей). Победите и автоматически удвойте срок пакета 1–30 дней!',
      cta: 'Играть в Дуэль Бесплатно →',
      x2: '🏆 Ваша награда Дуэли 2X АКТИВНА! Любой пакет на 1–10, 14 или 30 дней автоматически получит 2X срок (напр. 3→6, 14→28, 30→60 дней)!'
    },
    fa: {
      nav: '⚔️ دوئل زنده',
      tag: 'جدید · بازی رایگان ۱ به ۱ · برنده شو، پکیج ۲ برابر',
      title: 'دوئل زنده تئوری ۱ به ۱ — رقابت کن و پکیجت را ۲ برابر کن!',
      desc: 'به‌نوبت ۱۰ سوال واقعی CBR برای بازیکن دیگر یا رقیب هوشمند بفرست (با وقت اضافه در تساوی). برنده شو تا مدت پکیج ۱ تا ۳۰ روزه‌ات خودکار ۲ برابر شود!',
      cta: 'شروع رایگان دوئل ←',
      x2: '🏆 جایزه 2X دوئل شما فعال است! هر پکیج روزانه (۱–۱۰ روز)، ۱۴ روزه یا ۳۰ روزه که الان بخرید خودکار ۲ برابر می‌شود (مثلاً ۳←۶، ۱۴←۲۸، ۳۰←۶۰ روز)!'
    },
    es: {
      nav: '⚔️ Duelo 1v1',
      tag: 'NUEVO · JUEGO 1v1 GRATIS · GANA 2X DÍAS',
      title: 'Duelo Teórico 1v1 — ¡Compite y Duplica tu Paquete!',
      desc: 'Envía 10 preguntas reales CBR por turnos a otro jugador o a nuestra IA (con prórroga en empate). ¡Gana para duplicar automáticamente tus paquetes de 1–30 días!',
      cta: 'Jugar Duelo Gratis →',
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
      '.et-duel-showcase{max-width:1120px;margin:0 auto 24px;padding:22px;border-radius:24px;' +
      'background:linear-gradient(135deg,#ffffff 0%,#f0f7ff 55%,#fff7ed 100%);' +
      'border:1.5px solid rgba(255,107,0,0.28);box-shadow:0 16px 40px rgba(15,23,42,0.08);' +
      'display:grid;grid-template-columns:1.1fr 0.95fr;gap:24px;align-items:center;text-decoration:none;color:#0f172a;' +
      'transition:transform .18s ease,box-shadow .18s ease;}' +
      '.et-duel-showcase:hover{transform:translateY(-3px);box-shadow:0 22px 50px rgba(0,97,255,0.14);}' +
      '.et-duel-tag{display:inline-block;padding:5px 12px;border-radius:999px;font-size:11.5px;font-weight:800;' +
      'color:#ea5c00;background:#fff7ed;border:1px solid rgba(255,107,0,0.28);margin-bottom:10px;}' +
      '.et-duel-showcase h3{margin:0 0 8px;font-family:"Outfit","Noto Sans Arabic",sans-serif;font-size:clamp(20px,2.4vw,26px);font-weight:900;line-height:1.25;color:#0f172a;}' +
      '.et-duel-showcase p{margin:0 0 16px;font-size:14.5px;line-height:1.6;color:#475569;}' +
      '.et-duel-cta{display:inline-flex;align-items:center;gap:8px;padding:12px 22px;border-radius:14px;' +
      'background:linear-gradient(135deg,#ff6b00,#ff8800);color:#fff;font-weight:800;font-size:14.5px;' +
      'box-shadow:0 10px 24px rgba(255,107,0,0.3);}' +
      '.et-duel-img{width:100%;height:auto;border-radius:16px;display:block;border:1px solid #dbe6f4;}' +
      '.et-duel-x2-banner{display:none;margin:0 auto 14px;max-width:760px;padding:13px 18px;border-radius:14px;' +
      'background:linear-gradient(135deg,#fffbeb,#fff7ed);border:2px solid #f59e0b;color:#9a3412;' +
      'font-size:13.5px;font-weight:800;text-align:center;line-height:1.45;box-shadow:0 8px 20px rgba(245,158,11,0.2);}' +
      '@media(max-width:820px){.et-duel-showcase{grid-template-columns:1fr;padding:18px;gap:16px;}}';
    document.head.appendChild(st);
  }

  function renderUI() {
    const l = getLang();
    const c = COPY[l] || COPY.en;
    const duelUrl = '/duel/?lang=' + l;

    // 1. Desktop nav button
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
      let navBtn = document.getElementById('navDuelLink');
      if (!navBtn) {
        navBtn = document.createElement('a');
        navBtn.id = 'navDuelLink';
        navBtn.className = 'nav-link';
        navBtn.style.textDecoration = 'none';
        navBtn.style.color = '#ea5c00';
        navBtn.style.fontWeight = '800';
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
        mobBtn.style.fontWeight = '800';
        mobAuth.parentNode.insertBefore(mobBtn, mobAuth);
      }
      mobBtn.href = duelUrl;
      mobBtn.textContent = c.nav;
    }

    // 3. Visual Duel Showcase Card above .seo-free-grid
    const freeGrid = document.querySelector('.seo-free-grid');
    if (freeGrid && freeGrid.parentNode) {
      let card = document.getElementById('etDuelShowcase');
      if (!card) {
        card = document.createElement('a');
        card.id = 'etDuelShowcase';
        card.className = 'et-duel-showcase';
        card.innerHTML =
          '<div><span class="et-duel-tag"></span><h3></h3><p></p><span class="et-duel-cta"></span></div>' +
          '<div><img class="et-duel-img" src="/duel/duel-banner.svg" alt="1v1 Theory Duel" width="800" height="420" loading="lazy" decoding="async" /></div>';
        freeGrid.parentNode.insertBefore(card, freeGrid);
      }
      card.href = duelUrl;
      card.querySelector('.et-duel-tag').textContent = c.tag;
      card.querySelector('h3').textContent = c.title;
      card.querySelector('p').textContent = c.desc;
      card.querySelector('.et-duel-cta').textContent = c.cta;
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

    // Re-sync when language changes or pricing overlay opens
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
