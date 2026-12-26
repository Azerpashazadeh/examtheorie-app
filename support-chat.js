/*!
 * ExamTheorie — Canlı destek (support-chat.js)
 *
 * Önce sitenin kendi penceresinde hazır cevaplar, istenirse Tawk.to ile canlı görüşme.
 * - Tawk.to yalnızca "Bir kişiyle görüş" tıklanınca ya da çerez penceresinde
 *   Tawk.to'yu da kapsayan analiz izni (v >= 2) verilmişse yüklenir.
 * - Sınav sayfalarına eklenmez; Android uygulamasında çalışmaz.
 * - TAWK_PROPERTY boşken ziyaretçiye hiçbir şey gösterilmez (deneme: ?chatpreview=1).
 */
(function () {
  'use strict';

  var TAWK_PROPERTY = '6b2f1f8c78ccbe4401de09b0';
  var TAWK_WIDGET = '1kao16f8j';
  // İsteğe bağlı: dile özel Tawk.to pencereleri, ör. { tr: 'widget-id' }
  var TAWK_WIDGET_BY_LANG = {};

  var PROMO_ENDS_AT = Date.UTC(2027, 0, 3, 23, 0, 0); // promo-newyear.js ile aynı
  var NUDGE_DELAY = 30000;
  var NUDGE_KEY = 'et_chat_nudge';
  var CONSENT_KEY = 'et_consent_v1';

  var root = document.documentElement;
  if (root.classList.contains('et-native-app') || /ExamTheorieAndroid/i.test(navigator.userAgent)) return;
  var preview = new URLSearchParams(location.search).get('chatpreview') === '1';
  if (!TAWK_PROPERTY && !preview) return;

  // Sıra: [soru, cevap]. "offer" yalnızca kampanya sürerken görünür.
  var T = {
    en: {
      open: 'Help', close: 'Close', title: 'ExamTheorie support', hi: 'Hello! How can I help you?', person: 'Talk to a person', loading: 'Opening chat…',
      fail: 'The chat could not be opened. Please try again or email info@examtheorie.nl.', safe: 'Never share your password or card details.', free: 'Open the free exam',
      offer: ['When does the New Year offer end?', '1 year of full access costs €20 instead of €58.99 until 3 January, 23:59 (Dutch time). One-time payment.'],
      qa: [['Which package should I choose?', 'Is your exam very soon? You can choose 1 to 10 days. If you need more time, there are 14, 30 and 60 day packages and a 1-year package. All packages include the same 7 languages and 50 practice exams.'],
        ['How do I pay?', 'Choose a package, sign in and pay by iDEAL or card. It is a one-time payment: there is no subscription and no automatic renewal.'],
        ['Can I try it for free?', 'Yes. There is a free exam with 50 questions.'],
        ['Does it work on my phone?', 'Yes. It works in the browser on your phone, tablet and computer with the same account.'],
        ['I paid but have no access', 'Refresh the page and check that you are signed in with the account you paid with. Then sign out and sign in again. Still not working? Talk to a person and tell us the email address of your account.']]
    },
    nl: {
      open: 'Hulp', close: 'Sluiten', title: 'ExamTheorie support', hi: 'Hallo! Hoe kan ik je helpen?', person: 'Praat met een medewerker', loading: 'Chat wordt geopend…',
      fail: 'De chat kon niet worden geopend. Probeer het opnieuw of mail naar info@examtheorie.nl.', safe: 'Deel nooit je wachtwoord of kaartgegevens.', free: 'Open het gratis examen',
      offer: ['Wanneer eindigt de nieuwjaarsactie?', '1 jaar volledige toegang kost €20 in plaats van €58,99 t/m 3 januari 23:59 uur. Eenmalige betaling.'],
      qa: [['Welk pakket moet ik kiezen?', 'Heb je heel binnenkort examen? Dan kun je 1 tot 10 dagen kiezen. Heb je meer tijd nodig, dan zijn er pakketten van 14, 30 en 60 dagen en van 1 jaar. Alle pakketten bevatten dezelfde 7 talen en 50 oefenexamens.'],
        ['Hoe betaal ik?', 'Kies een pakket, log in en betaal met iDEAL of kaart. Het is een eenmalige betaling: geen abonnement en geen automatische verlenging.'],
        ['Kan ik het gratis proberen?', 'Ja. Er is een gratis examen met 50 vragen.'],
        ['Werkt het op mijn telefoon?', 'Ja. Het werkt met hetzelfde account in de browser van je telefoon, tablet en computer.'],
        ['Ik heb betaald maar geen toegang', 'Vernieuw de pagina en controleer of je bent ingelogd met het account waarmee je hebt betaald. Log daarna uit en weer in. Werkt het nog niet? Praat met een medewerker en geef het e-mailadres van je account door.']]
    },
    tr: {
      open: 'Yardım', close: 'Kapat', title: 'ExamTheorie destek', hi: 'Merhaba! Nasıl yardımcı olabilirim?', person: 'Bir kişiyle görüş', loading: 'Sohbet açılıyor…',
      fail: 'Sohbet açılamadı. Tekrar deneyin veya info@examtheorie.nl adresine yazın.', safe: 'Şifrenizi veya kart bilgilerinizi asla paylaşmayın.', free: 'Ücretsiz sınavı aç',
      offer: ['Yılbaşı fırsatı ne zaman bitiyor?', '1 yıl tam erişim, 3 Ocak 23:59\'a kadar (Hollanda saati) 58,99 € yerine 20 €. Tek seferlik ödeme.'],
      qa: [['Hangi paketi seçmeliyim?', 'Sınavınız çok yakınsa 1-10 günlük erişim seçebilirsiniz. Daha fazla zamana ihtiyacınız varsa 14, 30 ve 60 günlük paketler ile 1 yıllık paket var. Hepsinde aynı 7 dil ve 50 deneme sınavı bulunur.'],
        ['Nasıl ödeme yaparım?', 'Paketi seçin, giriş yapın ve iDEAL veya kartla ödeyin. Ödeme tek seferliktir; abonelik ve otomatik yenileme yoktur.'],
        ['Ücretsiz deneyebilir miyim?', 'Evet. 50 soruluk ücretsiz bir sınav var.'],
        ['Telefonda çalışır mı?', 'Evet. Aynı hesapla telefon, tablet ve bilgisayar tarayıcısında çalışır.'],
        ['Ödedim ama açılmadı', 'Sayfayı yenileyin ve ödeme yaptığınız hesapla giriş yaptığınızı kontrol edin. Sonra çıkış yapıp yeniden girin. Hâlâ açılmadıysa bir kişiyle görüşün ve hesabınızın e-posta adresini yazın.']]
    },
    ar: {
      open: 'مساعدة', close: 'إغلاق', title: 'دعم ExamTheorie', hi: 'مرحبًا! كيف يمكنني مساعدتك؟', person: 'تحدث مع شخص', loading: 'جارٍ فتح المحادثة…',
      fail: 'تعذر فتح المحادثة. حاول مرة أخرى أو راسلنا على info@examtheorie.nl.', safe: 'لا تشارك كلمة المرور أو بيانات البطاقة أبدًا.', free: 'افتح الاختبار المجاني',
      offer: ['متى ينتهي عرض رأس السنة؟', 'اشتراك سنة كاملة بسعر 20€ بدلاً من 58.99€ حتى 3 يناير الساعة 23:59 بتوقيت هولندا. دفعة واحدة فقط.'],
      qa: [['أي باقة أختار؟', 'إذا كان امتحانك قريبًا جدًا يمكنك اختيار من 1 إلى 10 أيام. وإذا كنت تحتاج إلى وقت أطول فهناك باقات 14 و30 و60 يومًا وباقة سنة. جميع الباقات تشمل اللغات السبع نفسها و50 اختبارًا تجريبيًا.'],
        ['كيف أدفع؟', 'اختر الباقة وسجّل الدخول ثم ادفع عبر iDEAL أو بالبطاقة. الدفع مرة واحدة فقط، بدون اشتراك متكرر وبدون تجديد تلقائي.'],
        ['هل يمكنني التجربة مجانًا؟', 'نعم. يوجد اختبار مجاني من 50 سؤالاً.'],
        ['هل يعمل على الهاتف؟', 'نعم. يعمل بالحساب نفسه في متصفح الهاتف والجهاز اللوحي والكمبيوتر.'],
        ['دفعت ولم يُفتح الاشتراك', 'حدّث الصفحة وتأكد أنك سجلت الدخول بالحساب الذي دفعت به. ثم سجّل الخروج وادخل من جديد. إذا لم ينجح ذلك فتحدث مع شخص واكتب البريد الإلكتروني لحسابك.']]
    },
    ru: {
      open: 'Помощь', close: 'Закрыть', title: 'Поддержка ExamTheorie', hi: 'Здравствуйте! Чем могу помочь?', person: 'Написать человеку', loading: 'Открываем чат…',
      fail: 'Не удалось открыть чат. Попробуйте ещё раз или напишите на info@examtheorie.nl.', safe: 'Никогда не сообщайте пароль и данные карты.', free: 'Открыть бесплатный экзамен',
      offer: ['Когда закончится новогодняя акция?', '1 год полного доступа стоит 20 € вместо 58,99 € до 3 января, 23:59 по времени Нидерландов. Разовый платёж.'],
      qa: [['Какой пакет выбрать?', 'Если экзамен совсем скоро, можно выбрать от 1 до 10 дней. Если нужно больше времени, есть пакеты на 14, 30 и 60 дней и на 1 год. Во всех пакетах те же 7 языков и 50 пробных экзаменов.'],
        ['Как оплатить?', 'Выберите пакет, войдите в аккаунт и оплатите через iDEAL или картой. Это разовый платёж: без подписки и автоматического продления.'],
        ['Можно попробовать бесплатно?', 'Да. Есть бесплатный экзамен из 50 вопросов.'],
        ['Работает ли на телефоне?', 'Да. С одним аккаунтом работает в браузере телефона, планшета и компьютера.'],
        ['Я оплатил(а), но доступа нет', 'Обновите страницу и проверьте, что вы вошли в аккаунт, с которого оплачивали. Затем выйдите и войдите снова. Не помогло? Напишите человеку и укажите email вашего аккаунта.']]
    },
    fa: {
      open: 'راهنما', close: 'بستن', title: 'پشتیبانی ExamTheorie', hi: 'سلام! چطور می‌توانم کمکتان کنم؟', person: 'گفتگو با یک نفر', loading: 'در حال باز کردن گفتگو…',
      fail: 'گفتگو باز نشد. دوباره تلاش کنید یا به info@examtheorie.nl ایمیل بزنید.', safe: 'هرگز رمز عبور یا اطلاعات کارت خود را نفرستید.', free: 'باز کردن آزمون رایگان',
      offer: ['پیشنهاد سال نو کی تمام می‌شود؟', 'یک سال دسترسی کامل تا ۳ ژانویه ساعت ۲۳:۵۹ به وقت هلند ۲۰ یورو به‌جای ۵۸٫۹۹ یورو است. پرداخت فقط یک‌بار.'],
      qa: [['کدام بسته را انتخاب کنم؟', 'اگر آزمونتان خیلی نزدیک است، می‌توانید ۱ تا ۱۰ روز را انتخاب کنید. اگر زمان بیشتری لازم دارید، بسته‌های ۱۴، ۳۰ و ۶۰ روزه و یک‌ساله هم هست. همه بسته‌ها همان ۷ زبان و ۵۰ آزمون تمرینی را دارند.'],
        ['چطور پرداخت کنم؟', 'بسته را انتخاب کنید، وارد حساب شوید و با iDEAL یا کارت پرداخت کنید. پرداخت یک‌باره است؛ اشتراک و تمدید خودکار ندارد.'],
        ['می‌توانم رایگان امتحان کنم؟', 'بله. یک آزمون رایگان ۵۰ سؤالی وجود دارد.'],
        ['روی گوشی کار می‌کند؟', 'بله. با همان حساب در مرورگر گوشی، تبلت و کامپیوتر کار می‌کند.'],
        ['پرداخت کردم ولی باز نشد', 'صفحه را تازه کنید و مطمئن شوید با همان حسابی وارد شده‌اید که با آن پرداخت کردید. سپس خارج شوید و دوباره وارد شوید. اگر درست نشد، با یک نفر گفتگو کنید و ایمیل حسابتان را بنویسید.']]
    },
    es: {
      open: 'Ayuda', close: 'Cerrar', title: 'Soporte ExamTheorie', hi: '¡Hola! ¿Cómo puedo ayudarte?', person: 'Hablar con una persona', loading: 'Abriendo el chat…',
      fail: 'No se pudo abrir el chat. Inténtalo de nuevo o escribe a info@examtheorie.nl.', safe: 'Nunca compartas tu contraseña ni los datos de tu tarjeta.', free: 'Abrir el examen gratuito',
      offer: ['¿Cuándo termina la oferta de Año Nuevo?', '1 año de acceso completo cuesta 20 € en lugar de 58,99 € hasta el 3 de enero a las 23:59 (hora neerlandesa). Pago único.'],
      qa: [['¿Qué paquete elijo?', 'Si tu examen es muy pronto, puedes elegir de 1 a 10 días. Si necesitas más tiempo, hay paquetes de 14, 30 y 60 días y de 1 año. Todos incluyen los mismos 7 idiomas y 50 exámenes de práctica.'],
        ['¿Cómo pago?', 'Elige un paquete, inicia sesión y paga con iDEAL o tarjeta. Es un pago único: sin suscripción ni renovación automática.'],
        ['¿Puedo probarlo gratis?', 'Sí. Hay un examen gratuito de 50 preguntas.'],
        ['¿Funciona en el móvil?', 'Sí. Funciona con la misma cuenta en el navegador del móvil, la tableta y el ordenador.'],
        ['He pagado pero no tengo acceso', 'Actualiza la página y comprueba que has iniciado sesión con la cuenta con la que pagaste. Después cierra sesión y vuelve a entrar. ¿Sigue sin funcionar? Habla con una persona e indica el correo de tu cuenta.']]
    }
  };

  var CSS = '#et-chat{position:fixed;right:16px;bottom:16px;z-index:2500;font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;color:#0f172a}' +
    '#et-chat[hidden],#et-chat [hidden]{display:none!important}#et-chat *{box-sizing:border-box}#et-chat button{font:inherit;cursor:pointer}' +
    '#et-chat button:focus-visible,#et-chat a:focus-visible{outline:3px solid #facc15;outline-offset:2px}' +
    '.et-chat-open{display:flex;align-items:center;gap:8px;margin-inline-start:auto;border:0;border-radius:28px;padding:13px 18px;background:#0061ff;color:#fff;font-weight:600!important;box-shadow:0 6px 20px rgba(0,0,0,.35)}' +
    '.et-chat-nudge{display:flex;align-items:center;margin:0 0 10px;background:#fff;border-radius:14px;box-shadow:0 6px 20px rgba(0,0,0,.3);max-width:280px}' +
    '.et-chat-nudge button{background:none;border:0;color:#0f172a;padding:12px 14px;text-align:start}.et-chat-nudge button+button{padding:12px;color:#475569}' +
    '.et-chat-panel{width:min(350px,calc(100vw - 32px));max-height:min(540px,calc(100vh - 110px));display:flex;flex-direction:column;background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 12px 40px rgba(0,0,0,.45)}' +
    '.et-chat-head{display:flex;justify-content:space-between;align-items:center;background:#0b2a5b;color:#fff;padding:8px 8px 8px 16px;font-weight:600}[dir=rtl] .et-chat-head{padding:8px 16px 8px 8px}' +
    '.et-chat-head button{background:none;border:0;color:#fff;width:44px;height:44px;font-size:22px!important}' +
    '.et-chat-log{padding:14px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;background:#f1f5f9;flex:1}' +
    '.et-chat-log p{margin:0;padding:10px 13px;border-radius:14px;background:#fff;max-width:92%;align-self:flex-start;overflow-wrap:anywhere}.et-chat-log p.me{background:#0061ff;color:#fff;align-self:flex-end}' +
    '.et-chat-log a{display:block;margin-top:6px;color:#0052d6;font-weight:600}' +
    '.et-chat-q{border:1px solid #94a3b8;background:#fff;color:#0f172a;border-radius:12px;padding:10px 13px;text-align:start}' +
    '.et-chat-foot{padding:12px 14px;border-top:1px solid #e2e8f0}.et-chat-foot button{width:100%;border:0;border-radius:12px;padding:12px;background:#15803d;color:#fff;font-weight:600!important}.et-chat-foot small{display:block;margin-top:8px;color:#475569;text-align:center;font-size:12px}';

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    if (tag === 'button') n.type = 'button';
    return n;
  }
  function lang() {
    var l = String(root.lang || 'en').slice(0, 2).toLowerCase();
    return T[l] ? l : 'en';
  }
  function store(key, value) {
    try { if (value === undefined) return localStorage.getItem(key); localStorage.setItem(key, value); } catch (_) {}
    return null;
  }

  var box, opener, nudge, panel, log, person, tawkState = 'none', tawkInUse = false;

  /* ── Tawk.to ── */
  function hasLiveConsent() {
    try { var c = JSON.parse(store(CONSENT_KEY) || 'null'); return !!c && c.analytics === true && c.v >= 2; } catch (_) { return false; }
  }
  function useTawk() { // Tawk.to penceresi önde: kendi düğmemizi gizle
    tawkInUse = true;
    panel.hidden = true;
    sync();
  }
  function openTawk() {
    var api = window.Tawk_API;
    useTawk();
    api.showWidget();
    api.maximize();
  }
  function loadTawk(openWhenReady) {
    if (openWhenReady) loadTawk.open = true;
    if (tawkState === 'ready') { if (openWhenReady) openTawk(); return; }
    if (tawkState === 'loading') return;
    if (!TAWK_PROPERTY || !TAWK_WIDGET) { if (openWhenReady) failed(); return; }
    tawkState = 'loading';
    var api = window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();
    api.customStyle = { zIndex: 2600 };
    var timer = setTimeout(failed, 15000);
    api.onLoad = function () {
      clearTimeout(timer);
      tawkState = 'ready';
      person.disabled = false;
      person.textContent = T[lang()].person;
      if (loadTawk.open) openTawk();
      else if (api.isChatOngoing && api.isChatOngoing()) useTawk();
      else api.hideWidget();
    };
    // Destek ekibi ilk mesajı atarsa ya da sohbet başlarsa Tawk.to düğmesi görünür kalsın.
    api.onChatStarted = function () { useTawk(); api.showWidget(); };
    api.onChatMinimized = function () {
      if (api.isChatOngoing && api.isChatOngoing()) return;
      api.hideWidget();
      tawkInUse = false;
      sync();
    };
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://embed.tawk.to/' + TAWK_PROPERTY + '/' + (TAWK_WIDGET_BY_LANG[lang()] || TAWK_WIDGET);
    s.charset = 'UTF-8';
    s.setAttribute('crossorigin', '*');
    s.onerror = function () { clearTimeout(timer); s.remove(); failed(); };
    document.head.appendChild(s);
  }
  function failed() {
    if (tawkState !== 'ready') tawkState = 'none';
    person.disabled = false;
    person.textContent = T[lang()].person;
    if (!panel.hidden) say(T[lang()].fail);
    loadTawk.open = false;
  }

  /* ── Kendi penceremiz ── */
  function say(text, mine) {
    var p = el('p', mine ? 'me' : '', text);
    log.appendChild(p);
    return p;
  }
  function render() {
    var t = T[lang()], items = t.qa.slice();
    box.dir = lang() === 'ar' || lang() === 'fa' ? 'rtl' : 'ltr';
    opener.textContent = '💬 ' + t.open;
    nudge.firstChild.textContent = t.hi;
    nudge.lastChild.setAttribute('aria-label', t.close);
    panel.setAttribute('aria-label', t.title);
    panel.querySelector('.et-chat-head span').textContent = t.title;
    panel.querySelector('.et-chat-head button').setAttribute('aria-label', t.close);
    person.textContent = t.person;
    panel.querySelector('small').textContent = t.safe;
    if (Date.now() < PROMO_ENDS_AT) items.splice(1, 0, t.offer);
    log.textContent = '';
    say(t.hi);
    items.forEach(function (qa) {
      var b = el('button', 'et-chat-q', qa[0]);
      b.onclick = function () {
        b.remove();
        var asked = say(qa[0], true), answer = say(qa[1]);
        if (qa === t.qa[2]) {
          var a = el('a', '', t.free);
          a.href = '/deneme-' + lang();
          answer.appendChild(a);
        }
        // Kalan sorular cevabın altında dursun
        log.querySelectorAll('.et-chat-q').forEach(function (q) { log.appendChild(q); });
        log.scrollTop = asked.offsetTop - log.offsetTop - 8;
      };
      log.appendChild(b);
    });
  }
  function hideNudge() {
    nudge.hidden = true;
    store(NUDGE_KEY, String(Date.now()));
  }
  function toggle(open) {
    hideNudge();
    panel.hidden = !open;
    opener.hidden = open;
    (open ? panel.querySelector('.et-chat-head button') : opener).focus();
  }
  function cookieOpen() {
    var c = document.getElementById('et-cookie');
    return !!c && !c.hidden;
  }
  function sync() {
    box.hidden = tawkInUse || cookieOpen();
    opener.hidden = !panel.hidden;
  }
  function maybeNudge() {
    if (Date.now() - Number(store(NUDGE_KEY) || 0) < 864e5) return;
    var busy = box.hidden || !panel.hidden || document.hidden || [].some.call(document.querySelectorAll('.modal-bg,.reset-banner-overlay'), function (m) { return getComputedStyle(m).display !== 'none'; });
    if (busy) { setTimeout(maybeNudge, 10000); return; }
    nudge.hidden = false;
  }

  function mount() {
    document.head.appendChild(el('style', '', CSS));
    box = el('div'); box.id = 'et-chat';
    nudge = el('div', 'et-chat-nudge'); nudge.hidden = true;
    var n1 = el('button'), n2 = el('button', '', '✕');
    n1.onclick = function () { toggle(true); };
    n2.onclick = hideNudge;
    nudge.append(n1, n2);
    panel = el('section', 'et-chat-panel'); panel.hidden = true; panel.setAttribute('role', 'dialog');
    var head = el('div', 'et-chat-head'), x = el('button', '', '✕');
    x.onclick = function () { toggle(false); };
    head.append(el('span'), x);
    log = el('div', 'et-chat-log'); log.setAttribute('aria-live', 'polite');
    var foot = el('div', 'et-chat-foot');
    person = el('button');
    person.onclick = function () {
      if (tawkState !== 'ready') { person.disabled = true; person.textContent = T[lang()].loading; }
      loadTawk(true);
    };
    foot.append(person, el('small'));
    panel.append(head, log, foot);
    panel.onkeydown = function (e) { if (e.key === 'Escape') toggle(false); };
    opener = el('button', 'et-chat-open');
    opener.onclick = function () { toggle(true); };
    box.append(nudge, panel, opener);
    document.body.appendChild(box);
    render();
    sync();
    new MutationObserver(render).observe(root, { attributes: true, attributeFilter: ['lang'] });
    var c = document.getElementById('et-cookie');
    if (c) new MutationObserver(sync).observe(c, { attributes: true, attributeFilter: ['hidden'] });
    window.addEventListener('et-consent-saved', function () { if (hasLiveConsent()) loadTawk(false); });
    if (hasLiveConsent()) loadTawk(false);
    setTimeout(maybeNudge, NUDGE_DELAY);
  }
  // Çerez penceresi önce kurulsun diye load beklenir.
  if (document.readyState === 'complete') mount(); else window.addEventListener('load', mount, { once: true });
})();
