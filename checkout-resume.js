/*!
 * ExamTheorie — Girişten sonra ödemeye devam (checkout-resume.js)
 *
 * Üye olmadan "Satın al"a basan ziyaretçi: kayıt penceresi açılır, seçtiği paket
 * hatırlanır, kayıt/giriş biter bitmez o paketin ödeme sayfasına geçilir.
 * Aktif paketi olan (veya paketi kontrol edilemeyen) kişi kendiliğinden ödemeye
 * gönderilmez; fiyat ekranı açık kalır.
 *
 * Fiyat burada tutulmaz: sayfadaki gerçek "Satın al" düğmesine basılır, böylece
 * kampanya ve sunucu fiyat kontrolü aynen geçerlidir. promo-newyear.js'ten SONRA yüklenmelidir.
 */
(function () {
  'use strict';

  var KEY = 'et_checkout_intent';
  var MAX_AGE = 30 * 60 * 1000;
  var MODALS = ['si', 'su', 'fp'];

  var COPY = {
    en: { step: 'Last step: create your account, then go straight to payment.', going: 'Taking you to payment…', active: 'You already have an active plan. You can still choose another one here.', retry: 'You are signed in. Press “Buy now” to continue.' },
    nl: { step: 'Laatste stap: maak je account aan en ga direct naar de betaling.', going: 'Je gaat naar de betaling…', active: 'Je hebt al een actief pakket. Je kunt hier nog een ander kiezen.', retry: 'Je bent ingelogd. Druk op de koopknop om verder te gaan.' },
    tr: { step: 'Son adım: hesabını oluştur, hemen ödemeye geç.', going: 'Ödeme sayfasına geçiliyor…', active: 'Zaten aktif bir paketin var. İstersen buradan başka bir paket seçebilirsin.', retry: 'Giriş yaptın. Devam etmek için satın alma düğmesine bas.' },
    ar: { step: 'الخطوة الأخيرة: أنشئ حسابك ثم انتقل مباشرة إلى الدفع.', going: 'جارٍ الانتقال إلى صفحة الدفع…', active: 'لديك اشتراك فعّال بالفعل. يمكنك اختيار باقة أخرى من هنا.', retry: 'تم تسجيل دخولك. اضغط على زر الشراء للمتابعة.' },
    ru: { step: 'Последний шаг: создайте аккаунт и сразу переходите к оплате.', going: 'Переходим к оплате…', active: 'У вас уже есть активный пакет. Здесь можно выбрать другой.', retry: 'Вы вошли в аккаунт. Нажмите кнопку покупки, чтобы продолжить.' },
    fa: { step: 'مرحلهٔ آخر: حساب خود را بسازید و مستقیم به پرداخت بروید.', going: 'در حال انتقال به صفحهٔ پرداخت…', active: 'شما همین حالا یک بستهٔ فعال دارید. می‌توانید از اینجا بستهٔ دیگری انتخاب کنید.', retry: 'وارد حساب شدید. برای ادامه دکمهٔ خرید را بزنید.' },
    es: { step: 'Último paso: crea tu cuenta y pasa directamente al pago.', going: 'Te llevamos al pago…', active: 'Ya tienes un plan activo. Aquí puedes elegir otro si quieres.', retry: 'Has iniciado sesión. Pulsa el botón de compra para continuar.' }
  };

  var resuming = false;

  function copy() {
    return COPY[(typeof currentLang === 'string' && currentLang) || 'en'] || COPY.en;
  }
  function user() {
    return typeof currentUser !== 'undefined' && currentUser ? currentUser : null;
  }

  // ── Seçilen paket (yalnızca bu sekmede, en fazla 30 dakika) ─────────────
  function readIntent() {
    try {
      var intent = JSON.parse(sessionStorage.getItem(KEY) || 'null');
      return intent && Date.now() - intent.at < MAX_AGE ? intent : null;
    } catch (_) { return null; }
  }
  function saveIntent(intent) {
    try { sessionStorage.setItem(KEY, JSON.stringify(intent)); } catch (_) {}
  }
  function clearIntent() {
    try { sessionStorage.removeItem(KEY); } catch (_) {}
    document.querySelectorAll('.et-checkout-step').forEach(function (node) { node.remove(); });
  }

  // ── Kayıt penceresi ─────────────────────────────────────────────────────
  function askAccount(intent) {
    clearIntent();
    intent.at = Date.now();
    saveIntent(intent);
    ['si', 'su'].forEach(function (id) {
      var message = document.getElementById(id + '-msg');
      if (!message) return;
      var note = document.createElement('div');
      note.className = 'et-checkout-step';
      note.style.cssText = 'margin:0 0 14px;padding:10px 12px;border-radius:12px;background:#e8f4ff;color:#0b4a86;font-size:13.5px;font-weight:600;line-height:1.45;text-align:center;';
      note.textContent = copy().step;
      message.before(note);
    });
    openModal('su');
  }

  // Pencere giriş yapılmadan kapatılırsa seçim unutulur: sonraki bir girişte ödeme açılmaz.
  function watchModals() {
    var timer = null;
    var observer = new MutationObserver(function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        var open = MODALS.some(function (id) {
          var modal = document.getElementById(id + '-modal');
          return modal && modal.classList.contains('active');
        });
        if (!open && !user() && !resuming) clearIntent();
      }, 500); // pencereler arası geçişte (kayıt ↔ giriş) kısa bir boşluk olur
    });
    MODALS.forEach(function (id) {
      var modal = document.getElementById(id + '-modal');
      if (modal) observer.observe(modal, { attributes: true, attributeFilter: ['class'] });
    });
  }

  // ── Girişten sonra ──────────────────────────────────────────────────────
  function cover(show) {
    var node = document.getElementById('et-checkout-cover');
    if (!show) { if (node) node.remove(); return; }
    if (node) return;
    node = document.createElement('div');
    node.id = 'et-checkout-cover';
    node.setAttribute('role', 'status');
    node.style.cssText = 'position:fixed;inset:0;z-index:4000;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(255,255,255,.94);color:#0f172a;font-size:18px;font-weight:700;text-align:center;';
    node.textContent = '⏳ ' + copy().going;
    document.body.append(node);
  }

  // 'none' | 'active' | 'unknown' — emin olunamazsa ödemeye gönderilmez.
  async function planState(userId) {
    var abort = new AbortController();
    var timer = setTimeout(function () { abort.abort(); }, 8000);
    try {
      var res = await fetch(supabaseUrl + '/rest/v1/user_access?user_id=eq.' + encodeURIComponent(userId) + '&select=plan_id', {
        headers: { apikey: supabaseKey, Authorization: 'Bearer ' + supabaseKey },
        signal: abort.signal
      });
      if (!res.ok) return 'unknown';
      var rows = await res.json();
      return Array.isArray(rows) ? (rows.length ? 'active' : 'none') : 'unknown';
    } catch (_) {
      return 'unknown';
    } finally {
      clearTimeout(timer);
    }
  }

  function buyButton(intent) {
    if (intent.planId === 'daily') {
      selectDay(intent.days);
      return document.getElementById('btnDailyBuy');
    }
    return document.querySelector('#pricing-ol .btn-buy[onclick*="startPayment(' + Number(intent.planId) + ',"]');
  }

  async function resume(signedInUser) {
    var intent = readIntent();
    if (!intent || resuming) return;
    resuming = true;
    clearIntent(); // tek kullanımlık: ödemeden geri dönen yeniden gönderilmez
    cover(true);
    try {
      var state = await planState(signedInUser.id);
      if (!user()) currentUser = signedInUser;
      MODALS.forEach(function (id) { closeModal(id); });
      openPricing();
      var button = state === 'none' ? buyButton(intent) : null;
      if (!button) {
        cover(false);
        showNotification(state === 'active' ? copy().active : copy().retry, 'info');
        return;
      }
      button.click();
      // Ödeme açılamazsa düğme eski haline döner; o zaman örtüyü kaldır.
      var checks = 0;
      var poll = setInterval(function () {
        if (!button.disabled || ++checks > 60) { clearInterval(poll); cover(false); }
      }, 250);
    } catch (error) {
      console.error('Checkout resume:', error);
      cover(false);
    } finally {
      resuming = false;
    }
  }

  function init() {
    if (document.documentElement.classList.contains('et-native-app')) return;
    if (!document.getElementById('su-modal') || typeof window.startPayment !== 'function' || typeof _supabase === 'undefined') return;

    // Seçim yalnızca Google'dan dönüşte sayfa yenilenmesini aşar.
    var saved = readIntent();
    if (!saved || !saved.google) clearIntent();

    var startPayment = window.startPayment;
    window.startPayment = function (planId) {
      if (!user()) { askAccount({ planId: String(planId) }); return; }
      return startPayment.apply(this, arguments);
    };
    var startDailyPayment = window.startDailyPayment;
    window.startDailyPayment = function () {
      if (!user()) { askAccount({ planId: 'daily', days: selectedDays }); return; }
      return startDailyPayment.apply(this, arguments);
    };
    var google = window.signInWithGoogle;
    window.signInWithGoogle = function () {
      var intent = readIntent();
      if (intent) { intent.google = true; saveIntent(intent); }
      return google.apply(this, arguments);
    };

    watchModals();
    _supabase.auth.onAuthStateChange(function (event, session) {
      if (session && session.user) {
        // Supabase bu geri çağrı bitmeden yeni istek beklememeli.
        if (event === 'SIGNED_IN' || event === 'INITIAL_SESSION') setTimeout(function () { resume(session.user); }, 0);
      } else if (event === 'INITIAL_SESSION') {
        clearIntent(); // Google girişinden vazgeçilmiş
      }
    });
    // Ödeme sayfasından "geri" ile dönülürse örtü ekranda kalmasın.
    window.addEventListener('pageshow', function (e) { if (e.persisted) cover(false); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
