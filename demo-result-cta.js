/*!
 * ExamTheorie Free Demo Result CTA (demo-result-cta.js)
 * Shows a localized, score-aware upgrade card on both result views
 * (#viewResultContainerId and #finalResultContainerId) and fixes
 * #btnExternalLink to point to the user's own language homepage.
 */
(function () {
  'use strict';

  var COPY = {
    ar: {
      rtl: true,
      home: 'https://examtheorie.nl/ar/',
      pricing: 'https://examtheorie.nl/ar/?open=pricing',
      badge: 'هذا كان الامتحان التجريبي 1 من أصل 50',
      titleFail: 'تحتاج إلى مزيد من التدريب قبل امتحان CBR الحقيقي',
      titlePass: 'نتيجة رائعة! هل أنت مستعد لبقية الأسئلة الحقيقية؟',
      bodyFail: 'افتح الآن الـ 49 امتحاناً تجريبياً المتبقية بنظام CBR 2026 مع الشرح الصوتي بالعربي وميزة حفظ الأسئلة الصعبة لتنجح من المحاولة الأولى.',
      bodyPass: 'لا تعتمد على امتحان واحد فقط — تدرّب على جميع الـ 50 امتحاناً حقيقياً بنظام CBR 2026 مع الشرح الصوتي بالعربي لتضمن النجاح 100%.',
      cta: 'افتح جميع الـ 50 امتحاناً الآن ←',
      sub: 'دفع لمرة واحدة ابتداءً من 3€ • بدون اشتراك شهري',
      review: {
        title: 'هل أفادك الامتحان التجريبي المجاني؟',
        body: 'خصّص 10 ثوانٍ لمشاركة تجربتك على Google لمساعدة المتقدمين الآخرين.',
        btn: 'قيّمنا على Google ←'
      }
    },
    tr: {
      rtl: false,
      home: 'https://examtheorie.nl/tr/',
      pricing: 'https://examtheorie.nl/tr/?open=pricing',
      badge: 'Bu 50 sınavdan sadece 1. ücretsiz denemeydi',
      titleFail: 'Gerçek CBR sınavından önce biraz daha pratik gerekiyor',
      titlePass: 'Harika skor! Gerçek sınavda sürprizle karşılaşma',
      bodyFail: 'Kalan 49 gerçek CBR 2026 sınavını, Türkçe sesli açıklamaları ve Zorlandığım Sorular listesini hemen aç — ilk seferde geç.',
      bodyPass: 'Tek bir sınavla yetinme — farklı sorulardan oluşan tüm 50 gerçek CBR sınavını Türkçe sesli anlatımla çözüp sınavı garantile.',
      cta: 'Tüm 50 Sınavı Aç →',
      sub: '3€\'dan başlayan tek seferlik paketler • Abonelik yok',
      review: {
        title: 'Ücretsiz deneme sınavımız işine yaradı mı?',
        body: '10 saniyeni ayırıp Google\'da deneyimini paylaşırsan yeni adaylara büyük destek olursun.',
        btn: 'Google\'da Değerlendir →'
      }
    },
    nl: {
      rtl: false,
      home: 'https://examtheorie.nl/nl/',
      pricing: 'https://examtheorie.nl/nl/?open=pricing',
      badge: 'Dit was gratis oefenexamen 1 van de 50',
      titleFail: 'Nog even extra oefenen voor het echte CBR-examen',
      titlePass: 'Goed gedaan! Klaar voor de andere 49 echte examens?',
      bodyFail: 'Ontgrendel direct de overige 49 CBR 2026 oefenexamens met duidelijke uitleg, audio en je eigen moeilijke-vragenlijst.',
      bodyPass: 'Vergroot je slaagkans naar 100% door alle 50 verschillende CBR 2026 oefenexamens en volledige theoriehoofdstukken te oefenen.',
      cta: 'Ontgrendel alle 50 examens →',
      sub: 'Eenmalige betaling vanaf €3 • Geen abonnement',
      review: {
        title: 'Was dit gratis proefexamen nuttig voor je?',
        body: 'Deel in 10 seconden je ervaring op Google en help andere kandidaten.',
        btn: 'Beoordeel op Google →'
      }
    },
    en: {
      rtl: false,
      home: 'https://examtheorie.nl/',
      pricing: 'https://examtheorie.nl/?open=pricing',
      badge: 'This was free practice exam 1 of 50',
      titleFail: 'A little more practice before your real CBR exam',
      titlePass: 'Great score! Ready for the other 49 real exams?',
      bodyFail: 'Unlock all 49 remaining 2026 CBR mock exams with audio explanations and Saved Hard Questions to pass on your first try.',
      bodyPass: 'Don\'t stop at one test — master all 50 unique 2026 CBR practice exams and full RVV theory chapters to guarantee your pass.',
      cta: 'Unlock All 50 Exams →',
      sub: 'One-time payment from €3 • No subscription',
      review: {
        title: 'Did you find this free mock exam helpful?',
        body: 'Take 10 seconds to share your experience on Google and help fellow learners.',
        btn: 'Review on Google →'
      }
    },
    ru: {
      rtl: false,
      home: 'https://examtheorie.nl/ru/',
      pricing: 'https://examtheorie.nl/ru/?open=pricing',
      badge: 'Это был бесплатный тест 1 из 50',
      titleFail: 'Нужно ещё немного практики перед экзаменом CBR',
      titlePass: 'Отличный результат! Готовы к остальным 49 тестам?',
      bodyFail: 'Откройте оставшиеся 49 реальных экзаменов CBR 2026 с русской озвучкой, разбором ошибок и списком сложных вопросов.',
      bodyPass: 'Закрепите успех: пройдите все 50 уникальных экзаменов CBR 2026 с объяснениями на русском языке, чтобы сдать с первого раза.',
      cta: 'Открыть все 50 экзаменов →',
      sub: 'Разовая оплата от 3€ • Без подписки',
      review: {
        title: 'Был ли полезен этот бесплатный тест?',
        body: 'Уделите 10 секунд и поделитесь впечатлением в Google — это поможет другим ученикам.',
        btn: 'Оставить отзыв в Google →'
      }
    },
    fa: {
      rtl: true,
      home: 'https://examtheorie.nl/fa/',
      pricing: 'https://examtheorie.nl/fa/?open=pricing',
      badge: 'این آزمون رایگان ۱ از ۵۰ آزمون بود',
      titleFail: 'قبل از آزمون اصلی CBR به تمرین بیشتری نیاز دارید',
      titlePass: 'نتیجه عالی! آماده ۴۹ آزمون واقعی دیگر هستید؟',
      bodyFail: 'همین حالا ۴۹ آزمون واقعی باقی‌مانده CBR 2026 را با توضیح صوتی فارسی و لیست سوالات سخت باز کنید تا در اولین تلاش قبول شوید.',
      bodyPass: 'به یک آزمون بسنده نکنید — با تمرین هر ۵۰ آزمون متفاوت CBR 2026 و آموزش‌های فارسی، قبولی خود را تضمین کنید.',
      cta: 'باز کردن هر ۵۰ آزمون ←',
      sub: 'پرداخت یک‌باره از ۳ یورو • بدون اشتراک ماهانه',
      review: {
        title: 'آیا این آزمون آزمایشی رایگان برایتان مفید بود؟',
        body: 'در ۱۰ ثانیه تجربه خود را در Google ثبت کنید تا به دیگر داوطلبان کمک کنید.',
        btn: 'ثبت نظر در Google ←'
      }
    },
    es: {
      rtl: false,
      home: 'https://examtheorie.nl/es/',
      pricing: 'https://examtheorie.nl/es/?open=pricing',
      badge: 'Este fue el examen gratuito 1 de 50',
      titleFail: 'Necesitas un poco más de práctica antes del examen CBR',
      titlePass: '¡Excelente puntuación! ¿Listo para los otros 49 exámenes?',
      bodyFail: 'Desbloquea los 49 exámenes reales CBR 2026 restantes con explicaciones en audio y lista de preguntas difíciles para aprobar a la primera.',
      bodyPass: 'No te quedes con un solo test: practica los 50 exámenes reales CBR 2026 diferentes en español para asegurar tu aprobado.',
      cta: 'Desbloquear los 50 exámenes →',
      sub: 'Pago único desde 3€ • Sin suscripción',
      review: {
        title: '¿Te resultó útil este examen gratuito?',
        body: 'Dedica 10 segundos a compartir tu experiencia en Google y ayuda a otros estudiantes.',
        btn: 'Valorar en Google →'
      }
    }
  };

  function detectLang() {
    try {
      var m = String(location.pathname || '').match(/deneme-(en|nl|tr|ar|ru|fa|es)(?:\.html)?/i);
      if (m) return m[1].toLowerCase();
      var docLang = String((document.documentElement && document.documentElement.lang) || '').trim().toLowerCase().slice(0, 2);
      if (COPY[docLang]) return docLang;
    } catch (_) {}
    return 'en';
  }

  function getCorrectCount() {
    try {
      if (typeof window.correctAnswerS3 !== 'undefined' && window.correctAnswerS3) {
        if (Array.isArray(window.correctAnswerS3.questions)) {
          return window.correctAnswerS3.questions.filter(function (x) { return x && x.isCorrect === true; }).length;
        }
        if (Number.isInteger(window.correctAnswerS3.correct)) {
          return window.correctAnswerS3.correct;
        }
      }
    } catch (_) {}
    return null;
  }

  function injectStyles() {
    if (document.getElementById('et-demo-cta-style')) return;
    var style = document.createElement('style');
    style.id = 'et-demo-cta-style';
    style.textContent =
      '.et-demo-cta{margin:22px auto 6px;max-width:640px;padding:22px 22px 20px;border-radius:18px;' +
      'background:linear-gradient(135deg,#f0f7ff 0%,#fff7ed 100%);border:1.5px solid rgba(255,107,0,0.28);' +
      'box-shadow:0 12px 30px rgba(15,23,42,0.08);text-align:center;font-family:inherit;box-sizing:border-box;}' +
      '.et-demo-cta[dir="rtl"]{direction:rtl;}' +
      '.et-demo-cta-badge{display:inline-block;padding:4px 12px;border-radius:999px;font-size:12px;font-weight:700;' +
      'color:#004ecc;background:rgba(0,97,255,0.10);margin-bottom:10px;}' +
      '.et-demo-cta h3{margin:0 0 8px;font-size:19px;line-height:1.35;font-weight:800;color:#0f172a;}' +
      '.et-demo-cta p{margin:0 0 16px;font-size:14.5px;line-height:1.55;color:#334155;}' +
      '.et-demo-cta-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;' +
      'padding:14px 28px;border-radius:14px;background:linear-gradient(135deg,#ff6b00,#ff8800);' +
      'color:#ffffff!important;text-decoration:none!important;font-size:15.5px;font-weight:800;' +
      'box-shadow:0 10px 24px rgba(255,107,0,0.32);transition:transform .16s ease,box-shadow .16s ease;}' +
      '.et-demo-cta-btn:hover{transform:translateY(-2px);box-shadow:0 14px 30px rgba(255,107,0,0.42);}' +
      '.et-demo-cta-sub{margin-top:10px;font-size:12.5px;font-weight:600;color:#64748b;}' +
      '.et-review-card{margin:12px auto 6px;max-width:640px;padding:16px 20px;border-radius:16px;' +
      'background:#ffffff;border:1.5px solid #e2e8f0;box-shadow:0 6px 18px rgba(15,23,42,0.05);' +
      'display:flex;align-items:center;justify-content:space-between;gap:16px;text-align:left;box-sizing:border-box;}' +
      '.et-review-card[dir="rtl"]{direction:rtl;text-align:right;}' +
      '.et-review-left{display:flex;align-items:center;gap:14px;min-width:0;}' +
      '.et-review-g{width:40px;height:40px;flex-shrink:0;border-radius:12px;background:#f8fafc;border:1px solid #e2e8f0;' +
      'display:flex;align-items:center;justify-content:center;}' +
      '.et-review-stars{color:#f59e0b;font-size:14px;letter-spacing:1.5px;line-height:1;margin-bottom:4px;}' +
      '.et-review-title{margin:0 0 2px;font-size:14.5px;font-weight:800;color:#0f172a;line-height:1.3;}' +
      '.et-review-body{margin:0;font-size:13px;color:#475569;line-height:1.45;}' +
      '.et-review-btn{flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;padding:10px 18px;' +
      'border-radius:12px;background:#eff6ff;border:1.5px solid rgba(0,97,255,0.22);color:#004ecc!important;' +
      'text-decoration:none!important;font-size:13.5px;font-weight:700;white-space:nowrap;transition:background .15s ease,transform .15s ease;}' +
      '.et-review-btn:hover{background:#dbeafe;transform:translateY(-1px);}' +
      '@media(max-width:600px){.et-demo-cta{padding:18px 16px;margin-top:18px;}.et-demo-cta h3{font-size:17px;}.et-demo-cta-btn{width:100%;padding:14px 18px;box-sizing:border-box;}' +
      '.et-review-card{flex-direction:column;align-items:stretch;text-align:center;padding:16px;}.et-review-left{flex-direction:column;text-align:center;}.et-review-btn{width:100%;box-sizing:border-box;}}';
    document.head.appendChild(style);
  }

  function buildCard(id, cfg, passed) {
    var card = document.createElement('div');
    card.id = id;
    card.className = 'et-demo-cta';
    if (cfg.rtl) card.setAttribute('dir', 'rtl');

    var badge = document.createElement('div');
    badge.className = 'et-demo-cta-badge';
    badge.textContent = cfg.badge;

    var h3 = document.createElement('h3');
    h3.textContent = passed ? cfg.titlePass : cfg.titleFail;

    var p = document.createElement('p');
    p.textContent = passed ? cfg.bodyPass : cfg.bodyFail;

    var btn = document.createElement('a');
    btn.className = 'et-demo-cta-btn';
    btn.href = cfg.pricing;
    btn.textContent = cfg.cta;

    var sub = document.createElement('div');
    sub.className = 'et-demo-cta-sub';
    sub.textContent = cfg.sub;

    card.appendChild(badge);
    card.appendChild(h3);
    card.appendChild(p);
    card.appendChild(btn);
    card.appendChild(sub);
    return card;
  }

  var GOOGLE_REVIEW_URL = 'https://g.page/r/CU9e9nu73q8aEBM/review';

  function buildReviewCard(id, cfg) {
    if (!cfg.review) return null;
    var box = document.createElement('div');
    box.id = id;
    box.className = 'et-review-card';
    if (cfg.rtl) box.setAttribute('dir', 'rtl');

    var left = document.createElement('div');
    left.className = 'et-review-left';

    var gWrap = document.createElement('div');
    gWrap.className = 'et-review-g';
    gWrap.setAttribute('aria-hidden', 'true');
    gWrap.innerHTML =
      '<svg width="22" height="22" viewBox="0 0 48 48">' +
      '<path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>' +
      '<path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>' +
      '<path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>' +
      '<path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.31-8.16 2.31-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>' +
      '</svg>';

    var textWrap = document.createElement('div');
    var stars = document.createElement('div');
    stars.className = 'et-review-stars';
    stars.setAttribute('aria-label', '5/5');
    stars.textContent = '★★★★★';

    var title = document.createElement('div');
    title.className = 'et-review-title';
    title.textContent = cfg.review.title;

    var body = document.createElement('p');
    body.className = 'et-review-body';
    body.textContent = cfg.review.body;

    textWrap.appendChild(stars);
    textWrap.appendChild(title);
    textWrap.appendChild(body);
    left.appendChild(gWrap);
    left.appendChild(textWrap);

    var btn = document.createElement('a');
    btn.className = 'et-review-btn';
    btn.href = GOOGLE_REVIEW_URL;
    btn.target = '_blank';
    btn.rel = 'noopener noreferrer';
    btn.textContent = cfg.review.btn;

    box.appendChild(left);
    box.appendChild(btn);
    return box;
  }

  function init() {
    var lang = detectLang();
    var cfg = COPY[lang] || COPY.en;
    injectStyles();

    // Fix footer external link button so it opens the user's own language homepage
    var extBtn = document.getElementById('btnExternalLink');
    if (extBtn) {
      extBtn.setAttribute('onclick', "window.open('" + cfg.home + "', '_blank')");
    }

    var viewBox = document.getElementById('viewResultContainerId');
    var finalBox = document.getElementById('finalResultContainerId');

    function syncCards() {
      var correct = getCorrectCount();
      var passed = correct !== null && correct >= 44;

      if (viewBox && !viewBox.classList.contains('hidden')) {
        var existing1 = document.getElementById('et-demo-cta-1');
        if (!existing1) {
          viewBox.appendChild(buildCard('et-demo-cta-1', cfg, passed));
          var rev1 = buildReviewCard('et-demo-rev-1', cfg);
          if (rev1) viewBox.appendChild(rev1);
        } else {
          existing1.querySelector('h3').textContent = passed ? cfg.titlePass : cfg.titleFail;
          existing1.querySelector('p').textContent = passed ? cfg.bodyPass : cfg.bodyFail;
        }
      }

      if (finalBox && !finalBox.classList.contains('hidden')) {
        var existing2 = document.getElementById('et-demo-cta-2');
        if (!existing2) {
          finalBox.appendChild(buildCard('et-demo-cta-2', cfg, passed));
          var rev2 = buildReviewCard('et-demo-rev-2', cfg);
          if (rev2) finalBox.appendChild(rev2);
        } else {
          existing2.querySelector('h3').textContent = passed ? cfg.titlePass : cfg.titleFail;
          existing2.querySelector('p').textContent = passed ? cfg.bodyPass : cfg.bodyFail;
        }
      }
    }

    if (typeof MutationObserver === 'function') {
      var obs = new MutationObserver(syncCards);
      if (viewBox) obs.observe(viewBox, { attributes: true, attributeFilter: ['class', 'style'] });
      if (finalBox) obs.observe(finalBox, { attributes: true, attributeFilter: ['class', 'style'] });
    }
    syncCards();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
