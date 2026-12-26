/*!
 * ExamTheorie — Yılbaşı kampanyası (promo-newyear.js)
 * 1 yıllık paket 58,99 € yerine 20 € — 3 Ocak 2027 23:59 (Amsterdam) sonuna kadar.
 *
 * Süre dolunca kendiliğinden kapanır; eski fiyat ve paketler geri gelir.
 * Asıl fiyat kontrolü sunucudadır: supabase/functions/mollie-create-payment.
 * Buradaki tarih veya fiyat değişirse orada da değişmelidir.
 */
(function () {
  'use strict';

  var ENDS_AT = Date.UTC(2027, 0, 3, 23, 0, 0); // 4 Ocak 2027 00:00 Amsterdam
  var PLAN_ID = 4;
  var PRICE = '20.00';
  var ACTIVE_CLASS = 'et-promo-ny';

  // Android uygulamasında satın alma ve fiyat gösterilmez (mobile-app-bridge.js).
  function isNativeApp() {
    return document.documentElement.classList.contains('et-native-app');
  }
  function isActive() {
    return Date.now() < ENDS_AT && !isNativeApp();
  }

  var COPY = {
    en: { badge: '🎉 New Year offer', title: '1 year of full access for €20', was: 'instead of €58.99', until: 'Until 3 January', cta: 'View the offer', once: 'One-time payment · No subscription', units: ['days', 'hours', 'min', 'sec'] },
    nl: { badge: '🎉 Nieuwjaarsactie', title: '1 jaar volledige toegang voor €20', was: 'in plaats van €58,99', until: 'T/m 3 januari', cta: 'Bekijk de actie', once: 'Eenmalige betaling · Geen abonnement', units: ['dagen', 'uur', 'min', 'sec'] },
    tr: { badge: '🎉 Yılbaşı fırsatı', title: '1 yıl tam erişim sadece 20\u00a0€', was: '58,99\u00a0€ yerine', until: '3 Ocak\'a kadar', cta: 'Fırsatı Gör', once: 'Tek seferlik ödeme · Abonelik yok', units: ['gün', 'saat', 'dakika', 'saniye'] },
    ar: { badge: '🎉 عرض رأس السنة', title: 'اشتراك سنة كاملة بـ\u00a020€ فقط', was: 'بدلاً من 58.99€', until: 'حتى 3 يناير', cta: 'شاهد العرض', once: 'دفعة واحدة · بدون اشتراك متجدد', units: ['يوم', 'ساعة', 'دقيقة', 'ثانية'] },
    ru: { badge: '🎉 Новогодняя акция', title: '1 год полного доступа за 20\u00a0€', was: 'вместо 58,99\u00a0€', until: 'До 3 января', cta: 'Посмотреть', once: 'Разовый платёж · Без подписки', units: ['дн.', 'ч.', 'мин.', 'сек.'] },
    fa: { badge: '🎉 پیشنهاد سال نو', title: 'یک سال دسترسی کامل فقط ۲۰\u00a0یورو', was: 'به‌جای ۵۸٫۹۹ یورو', until: 'تا ۳ ژانویه', cta: 'مشاهده پیشنهاد', once: 'پرداخت یک‌باره · بدون اشتراک', units: ['روز', 'ساعت', 'دقیقه', 'ثانیه'] },
    es: { badge: '🎉 Oferta de Año Nuevo', title: '1 año de acceso completo por 20\u00a0€', was: 'en lugar de 58,99\u00a0€', until: 'Hasta el 3 de enero', cta: 'Ver la oferta', once: 'Pago único · Sin suscripción', units: ['días', 'horas', 'min', 'seg'] }
  };

  function copy() {
    var fromPath = location.pathname.match(/deneme-(en|nl|tr|ar|ru|fa|es)/i);
    var lang = fromPath ? fromPath[1] : document.documentElement.lang;
    return COPY[String(lang || 'en').slice(0, 2).toLowerCase()] || COPY.en;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  // Hediye uzatan Noel Baba (süs amaçlı çizim).
  var SANTA_SVG =
    '<svg viewBox="0 0 120 110" width="100%" height="100%" focusable="false">' +
    '<path d="M22 108c0-30 12-44 32-44s32 14 32 44z" fill="#dc2626"/>' +
    '<path d="M49 65h10v43H49z" fill="#fff"/><path d="M22 90h64v8H22z" fill="#1f2937"/><rect x="47" y="88" width="14" height="12" rx="2" fill="#facc15"/>' +
    '<circle cx="54" cy="44" r="19" fill="#fcd9bd"/>' +
    '<path d="M33 44c0 26 10 36 21 36s21-10 21-36c-5 9-12 11-21 11s-16-2-21-11z" fill="#fff"/>' +
    '<path d="M34 34C36 14 50 4 66 8c12 3 18 12 20 22-6-6-10-7-14-6l3 10z" fill="#dc2626"/>' +
    '<rect x="31" y="30" width="46" height="10" rx="5" fill="#fff"/><circle cx="87" cy="32" r="6" fill="#fff"/>' +
    '<circle cx="47" cy="45" r="2.4" fill="#1f2937"/><circle cx="61" cy="45" r="2.4" fill="#1f2937"/><circle cx="54" cy="50" r="3.4" fill="#f87171"/>' +
    '<path d="M47 57q7 6 14 0" fill="none" stroke="#b91c1c" stroke-width="2.2" stroke-linecap="round"/>' +
    '<g class="et-promo-gift"><path d="M78 74l18 4" stroke="#dc2626" stroke-width="12" stroke-linecap="round"/><circle cx="98" cy="79" r="6.5" fill="#fff"/>' +
    '<rect x="86" y="50" width="30" height="26" rx="3" fill="#16a34a"/><path d="M98 50h6v26h-6zM86 60h30v5H86z" fill="#facc15"/>' +
    '<path d="M101 50c-12-2-12-13-5-12 4 1 5 7 5 12 0-5 1-11 5-12 7-1 7 10-5 12z" fill="#facc15"/></g></svg>';

  function buildSanta() {
    var santa = el('span', 'et-promo-santa et-promo-only');
    santa.setAttribute('aria-hidden', 'true');
    santa.innerHTML = SANTA_SVG;
    return santa;
  }

  function buildCountdown() {
    var box = el('span', 'et-promo-count et-promo-only');
    box.setAttribute('role', 'timer');
    for (var i = 0; i < 4; i++) {
      var cell = el('span', 'et-promo-cell');
      cell.append(el('span', 'et-promo-num'), el('span', 'et-promo-unit'));
      box.append(cell);
    }
    return box;
  }

  function tick() {
    var left = Math.max(0, Math.floor((ENDS_AT - Date.now()) / 1000));
    var parts = [Math.floor(left / 86400), Math.floor(left / 3600) % 24, Math.floor(left / 60) % 60, left % 60];
    var c = copy();
    document.querySelectorAll('.et-promo-count').forEach(function (box) {
      box.querySelectorAll('.et-promo-cell').forEach(function (cell, i) {
        cell.firstChild.textContent = parts[i].toLocaleString(c === COPY.fa ? 'fa-IR' : 'en-US', { minimumIntegerDigits: 2 });
        cell.lastChild.textContent = c.units[i];
      });
    });
  }

  function injectStyles() {
    var style = el('style');
    style.id = 'et-promo-style';
    style.textContent =
      '.et-promo-only{display:none!important;}' +
      'html.' + ACTIVE_CLASS + ' .et-promo-only{display:block!important;}' +
      'html.' + ACTIVE_CLASS + ' a.et-promo-bar.et-promo-only{display:flex!important;}' +
      'html.' + ACTIVE_CLASS + ' .et-promo-hide{display:none!important;}' +
      'html.' + ACTIVE_CLASS + ' .et-promo-count.et-promo-only{display:inline-flex!important;}' +
      // Bant
      '.et-promo-bar{position:relative;overflow:hidden;align-items:center;justify-content:center;gap:18px;max-width:820px;' +
      'margin:0 auto 24px;padding:16px 20px;border-radius:20px;border:2px solid #facc15;text-decoration:none;color:#fff;' +
      'background:linear-gradient(120deg,#991b1b,#dc2626,#b91c1c,#991b1b);background-size:300% 100%;' +
      'box-shadow:0 14px 34px rgba(153,27,27,.35);animation:et-promo-bg 8s ease-in-out infinite alternate;}' +
      '.et-promo-body{position:relative;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;}' +
      '.et-promo-body .et-promo-t-badge{font-size:15px;font-weight:700;color:#fef08a;}' +
      '.et-promo-body b{text-wrap:balance;font-size:24px;font-weight:800;line-height:1.25;}' +
      '.et-promo-body small{font-size:14px;font-weight:600;color:#fff;}' +
      '.et-promo-go{padding:11px 24px;border-radius:12px;background:#facc15;color:#450a0a;font-size:16px;font-weight:800;animation:et-promo-pulse 1.6s ease-in-out infinite;}' +
      '.et-promo-santa{flex:none;width:120px;height:110px;animation:et-promo-bob 2.4s ease-in-out infinite;}' +
      '[dir="rtl"] .et-promo-santa svg,body.ar .et-promo-santa svg{transform:scaleX(-1);}' +
      '.et-promo-card .et-promo-santa svg{transform:scaleX(-1);}' +
      '[dir="rtl"] .et-promo-card .et-promo-santa svg,body.ar .et-promo-card .et-promo-santa svg{transform:none;}' +
      '.et-promo-bar .et-promo-santa{box-sizing:border-box;width:124px;height:124px;padding:10px;border-radius:50%;background:#fef2f2;border:3px solid #facc15;}' +
      '.et-promo-gift{transform-origin:78px 74px;animation:et-promo-give 1.8s ease-in-out infinite;}' +
      '.et-promo-flake{position:absolute;top:-24px;color:#fff;opacity:.45;pointer-events:none;animation:et-promo-snow linear infinite;}' +
      // Üst menünün altındaki çam süsü (sayfayla birlikte kayar, tıklamayı engellemez)
      '.et-promo-garland{position:absolute;top:76px;left:0;right:0;height:66px;z-index:5;pointer-events:none;background:url(/promo/garland.svg?v=1) center top repeat-x;}' +
      '.et-promo-garland i{position:absolute;inset:0;background:url(/promo/garland-lights-1.svg?v=1) center top repeat-x;animation:et-promo-twinkle 3.2s ease-in-out infinite;}' +
      '.et-promo-garland i+i{background-image:url(/promo/garland-lights-2.svg?v=1);animation-delay:-1.6s;}' +
      '@keyframes et-promo-twinkle{50%{opacity:.25;}}' +
      'html.' + ACTIVE_CLASS + ' #hero-sec .hero-inner{padding-top:42px;}' +
      // Geri sayım (rakam sırası RTL dillerde de gün → saniye kalır)
      '.et-promo-count{direction:ltr;gap:6px;}' +
      '.et-promo-cell{display:flex;flex-direction:column;align-items:center;min-width:58px;padding:6px 6px 5px;border-radius:10px;background:#450a0a;color:#fff;}' +
      '.et-promo-num{font-size:23px;font-weight:800;line-height:1.1;font-variant-numeric:tabular-nums;}' +
      '.et-promo-unit{font-size:12px;font-weight:600;color:#fecaca;}' +
      '@keyframes et-promo-bg{to{background-position:100% 0;}}' +
      '@keyframes et-promo-pulse{50%{transform:scale(1.06);}}' +
      '@keyframes et-promo-bob{50%{transform:translateY(-6px) rotate(-3deg);}}' +
      '@keyframes et-promo-give{50%{transform:rotate(-14deg) translate(2px,-3px);}}' +
      '@keyframes et-promo-snow{to{transform:translate(18px,360px) rotate(180deg);}}' +
      '@media(max-width:600px){.et-promo-bar{flex-direction:column;gap:8px;padding:14px 12px 16px;}.et-promo-bar .et-promo-santa{width:84px;height:84px;padding:7px;}' +
      '.et-promo-body b{font-size:19px;}.et-promo-cell{min-width:48px;}.et-promo-num{font-size:19px;}.et-promo-count{gap:4px;}}' +
      '@media(prefers-reduced-motion:reduce){.et-promo-bar,.et-promo-go,.et-promo-santa,.et-promo-gift,.et-promo-garland i{animation:none;}.et-promo-flake{display:none;}}' +
      'html.' + ACTIVE_CLASS + ' .pricing-grid{grid-template-columns:minmax(0,420px);justify-content:center;margin-bottom:28px;}' +
      'html.' + ACTIVE_CLASS + ' .et-promo-card{position:relative;border:2px solid #dc2626;}' +
      '.et-promo-card .et-promo-santa{position:absolute;top:10px;inset-inline-end:12px;}' +
      '.et-promo-card .et-promo-count{margin:8px 0 12px;}' +
      'html.' + ACTIVE_CLASS + ' .et-promo-card .btn-buy{background:#b91c1c;border-color:#b91c1c;color:#fff;}' +
      '.et-promo-tag{width:fit-content;margin:34px 0 12px;padding:5px 12px;border-radius:999px;background:#b91c1c;color:#fff;font-size:13px;font-weight:700;}' +
      '.et-promo-was{margin:6px 0 4px;font-size:15px;font-weight:600;color:#475569;}' +
      '.et-promo-until{margin-bottom:6px;font-size:14px;font-weight:700;color:#b91c1c;}' +
      '.et-promo-note{margin:0 0 14px;padding:10px 12px;border-radius:12px;background:#fef2f2;color:#991b1b;font-size:15px;font-weight:700;line-height:1.45;}';
    document.head.appendChild(style);
  }

  // ── Ana sayfa: üst bant + fiyat penceresi ────────────────────────────────
  function buildBar() {
    var hero = document.querySelector('#hero-sec .hero-inner');
    if (!hero) return;
    var bar = el('a', 'et-promo-bar et-promo-only');
    bar.href = '?open=pricing';
    var body = el('span', 'et-promo-body');
    body.append(el('span', 'et-promo-t-badge'), el('b', 'et-promo-t-title'), el('small', 'et-promo-t-terms'), buildCountdown(), el('span', 'et-promo-go et-promo-t-cta'));
    for (var i = 0; i < 12; i++) {
      var flake = el('span', 'et-promo-flake', '❄');
      flake.setAttribute('aria-hidden', 'true');
      flake.style.cssText = 'left:' + (3 + i * 8) + '%;font-size:' + (10 + (i * 5) % 9) + 'px;animation-duration:' + (6 + (i * 7) % 5) + 's;animation-delay:-' + (i * 1.7) + 's';
      bar.append(flake);
    }
    bar.append(buildSanta(), body);
    bar.addEventListener('click', function (e) {
      e.preventDefault();
      window.openPricing();
    });
    hero.prepend(bar);
  }

  function buildGarland() {
    var garland = el('div', 'et-promo-garland et-promo-only');
    garland.setAttribute('aria-hidden', 'true');
    garland.append(el('i'), el('i'));
    document.body.prepend(garland);
  }

  function buildCard() {
    var grid = document.querySelector('#pricing-ol .pricing-grid');
    var button = grid && grid.querySelector('.btn-buy[onclick*="startPayment(' + PLAN_ID + ',"]');
    var card = button && button.closest('.p-card');
    if (!card) return;

    grid.querySelectorAll('.p-card').forEach(function (other) {
      if (other !== card) other.classList.add('et-promo-hide');
    });
    card.classList.add('et-promo-card');

    var amount = card.querySelector('.p-amount');
    var promoAmount = el('div', 'p-amount et-promo-only');
    promoAmount.append(el('span', '', '€'), '20');
    amount.classList.add('et-promo-hide');
    card.querySelector('.p-sub').classList.add('et-promo-hide');
    amount.after(promoAmount, el('div', 'et-promo-was et-promo-only et-promo-t-was'), el('div', 'et-promo-until et-promo-only et-promo-t-until'), buildCountdown());
    card.append(buildSanta());
    card.querySelector('.p-name').before(el('div', 'et-promo-tag et-promo-only et-promo-t-badge'));
  }

  // Kampanyada yıllık kart günlük paketin üstünde durur; bitince eski sıraya döner.
  function orderPricing(active) {
    var grid = document.querySelector('#pricing-ol .pricing-grid');
    var daily = document.querySelector('#pricing-ol .daily-picker-wrap');
    var divider = document.querySelector('#pricing-ol .daily-divider');
    if (!grid || !daily || !divider) return;
    divider.classList.add('et-promo-hide');
    if (active && daily.previousElementSibling !== grid) daily.before(grid);
    if (!active && divider.nextElementSibling !== grid) divider.after(grid);
  }

  function setText(selector, text) {
    document.querySelectorAll(selector).forEach(function (node) { node.textContent = text; });
  }

  function render() {
    var active = isActive();
    document.documentElement.classList.toggle(ACTIVE_CLASS, active);
    orderPricing(active);
    if (!active) return;
    tick();
    var c = copy();
    setText('.et-promo-t-badge', c.badge);
    setText('.et-promo-t-title', c.title);
    setText('.et-promo-t-terms', c.was + ' · ' + c.until);
    setText('.et-promo-t-cta', c.cta);
    setText('.et-promo-t-was', c.was);
    setText('.et-promo-t-until', c.until);
  }

  function hookPayment() {
    var original = window.startPayment;
    if (typeof original !== 'function') return;
    window.startPayment = function (planId, planName, amount, days) {
      var promo = Number(planId) === PLAN_ID && isActive();
      return original(planId, planName, promo ? PRICE : amount, days);
    };
  }

  function hookLanguage() {
    var original = window.applyLang;
    if (typeof original !== 'function') return;
    window.applyLang = function () {
      var result = original.apply(this, arguments);
      render();
      return result;
    };
  }

  // ── Ücretsiz test sonucu: demo-result-cta.js kartına kampanya satırı ─────
  function decorateResultCards() {
    if (!isActive()) return;
    document.querySelectorAll('.et-demo-cta:not([data-promo])').forEach(function (card) {
      var c = copy();
      card.setAttribute('data-promo', '1');
      card.querySelector('.et-demo-cta-btn').before(
        el('div', 'et-promo-note et-promo-only', c.badge + ' — ' + c.title + ' (' + c.was + '). ' + c.until + '.')
      );
      card.querySelector('.et-demo-cta-sub').textContent = c.once;
    });
  }

  function init() {
    injectStyles();
    if (document.getElementById('pricing-ol')) {
      buildGarland();
      buildBar();
      buildCard();
      hookPayment();
      hookLanguage();
    }
    var results = ['viewResultContainerId', 'finalResultContainerId'].map(function (id) { return document.getElementById(id); }).filter(Boolean);
    if (results.length) {
      var observer = new MutationObserver(decorateResultCards);
      results.forEach(function (box) { observer.observe(box, { childList: true }); });
      decorateResultCards();
    }
    render();
    // Saniyede bir sayaç; açık kalan sayfada da süre dolunca kampanya kapanır.
    setInterval(function () {
      if (isActive()) tick();
      else if (document.documentElement.classList.contains(ACTIVE_CLASS)) render();
    }, 1000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
