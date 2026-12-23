/*!
 * ExamTheorie Free Demo Result Auth Gate (demo-result-gate.js)
 * Option A: Visitors solve all 50 questions with zero friction (100% SEO dwell time),
 * then unlock their full score & 50-question answer review with a 2-second free account
 * (also highlighting the 1v1 Live Duel -> Win 2X Package Duration perk!).
 */
(function () {
  'use strict';

  var SUPABASE_URL = 'https://rvbcsakzfadhtlfeigus.supabase.co';
  var SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ2YmNzYWt6ZmFkaHRsZmVpZ3VzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEzNjE0NTAsImV4cCI6MjA4NjkzNzQ1MH0.jU0Yt5pMurD9vhZeDTQCasQLkz-saZlhWekXDgUegRs';

  var COPY = {
    tr: {
      rtl: false,
      home: '/tr/',
      badge: '🔎 Hatalarını İncele ve Öğren!',
      title: 'Yanlış Yaptığın Soruları ve Açıklamalarını Görmek İçin Ücretsiz Giriş Yap',
      sub: '2 saniyede ücretsiz hesap oluştur veya giriş yap — tüm 50 sorunun doğru/yanlış cevap anahtarı ve sesli açıklamaları hemen açılsın.',
      perkTitle: '⚔️ Ücretsiz Hesapla Ekstra Fırsat: 1v1 Teori Düellosu!',
      perkBody: 'Kayıt olduğunda diğer kullanıcılarla veya Akıllı Rakiple 1v1 Teori Düellosunda yarışabilir; kazanırsan Günlük (1–10 gün), 14 Günlük veya 30 Günlük paket süreni otomatik 2 katına (x2) çıkarabilirsin!',
      google: 'Google ile 1 Tıkla Devam Et',
      or: 'veya e-posta ile devam et',
      tabSignup: 'Ücretsiz Kayıt Ol',
      tabSignin: 'Giriş Yap',
      phName: 'Ad Soyad',
      phEmail: 'E-posta adresin',
      phPass: 'Şifre (en az 6 karakter)',
      btnSignup: 'Ücretsiz Kayıt Ol ve Hatalarımı Gör →',
      btnSignin: 'Giriş Yap ve Hatalarımı Gör →',
      note: 'Tamamen ücretsizdir • Kart bilgisi gerekmez',
      restoredTitle: '🎉 Sınav Sonucun Hazır!',
      restoredPass: 'Tebrikler, Geçtin! (Geçme barajı: 44/50)',
      restoredFail: 'Biraz Daha Pratik Gerekiyor (Geçme barajı: 44/50)',
      restoredScore: 'Doğru Sayısı:',
      restoredDuelBtn: '⚔️ 1v1 Düello Oyna · Paketini x2 Yap →',
      restoredPacksBtn: 'Tüm 50 Sınavı Aç (3€’dan Başlayan) →',
      restoredRetryBtn: 'Tekrar Çöz'
    },
    ar: {
      rtl: true,
      home: '/ar/',
      badge: '🔎 راجع أخطاءك وتعلّم منها!',
      title: 'سجّل مجاناً خلال ثانيتين لمراجعة أخطائك وشرح جميع الـ 50 سؤالاً',
      sub: 'أنشئ حساباً مجانياً أو سجّل الدخول لتظهر لك فوراً قائمة الأسئلة الصحيحة والخاطئة مع الشرح الصوتي المفصل لكل سؤال.',
      perkTitle: '⚔️ ميزة إضافية مجانية: تحدي التيوري 1 ضد 1!',
      perkBody: 'بحسابك المجاني يمكنك منافسة لاعبين حقيقيين أو المنافس الذكي في تحدي 1 ضد 1؛ وعند الفوز تتضاعف مدة باقتك (1–10، 14 أو 30 يوماً) تلقائياً (2X)!',
      google: 'المتابعة بنقرة واحدة عبر Google',
      or: 'أو عبر البريد الإلكتروني',
      tabSignup: 'حساب مجاني جديد',
      tabSignin: 'تسجيل الدخول',
      phName: 'الاسم الكامل',
      phEmail: 'البريد الإلكتروني',
      phPass: 'كلمة المرور (6 أحرف على الأقل)',
      btnSignup: 'سجّل مجاناً وراجع أخطائي ←',
      btnSignin: 'دخول ومراجعة أخطائي ←',
      note: 'مجاني 100% • لا يتطلب بطاقة بنكية',
      restoredTitle: '🎉 نتيجتك جاهزة!',
      restoredPass: 'مبروك، لقد نجحت! (حد النجاح: 44/50)',
      restoredFail: 'تحتاج إلى مزيد من التدريب (حد النجاح: 44/50)',
      restoredScore: 'الإجابات الصحيحة:',
      restoredDuelBtn: '⚔️ العب التحدي 1 ضد 1 · ضاعف باقتك 2X ←',
      restoredPacksBtn: 'افتح جميع الـ 50 امتحاناً (ابتداءً من 3€) ←',
      restoredRetryBtn: 'إعادة الامتحان'
    },
    nl: {
      rtl: false,
      home: '/nl/',
      badge: '🔎 Bekijk je Fouten & Uitleg!',
      title: 'Gratis Inloggen om je Fouten en Alle 50 Uitleggen te Bekijken',
      sub: 'Maak binnen 2 seconden een gratis account aan of log in om direct al je antwoorden en foutanalyse te openen.',
      perkTitle: '⚔️ Gratis Extra Voordeel: 1v1 Theorie Duel!',
      perkBody: 'Met je gratis account kun je 1-op-1 duelleren tegen andere leerlingen of onze AI-rivaal — win en verdubbel (2X) automatisch je Dagpakket (1–10d), 14-Daags of 30-Daags pakket!',
      google: 'Doorgaan met Google (1 klik)',
      or: 'of ga verder met e-mail',
      tabSignup: 'Gratis Registreren',
      tabSignin: 'Inloggen',
      phName: 'Volledige naam',
      phEmail: 'E-mailadres',
      phPass: 'Wachtwoord (min. 6 tekens)',
      btnSignup: 'Gratis Account & Bekijk Fouten →',
      btnSignin: 'Inloggen & Bekijk Fouten →',
      note: '100% gratis • Geen betaalgegevens nodig',
      restoredTitle: '🎉 Je Examenresultaat Is Klaar!',
      restoredPass: 'Gefeliciteerd, Geslaagd! (Slaaggrens: 44/50)',
      restoredFail: 'Nog Even Oefenen (Slaaggrens: 44/50)',
      restoredScore: 'Aantal Goed:',
      restoredDuelBtn: '⚔️ Speel 1v1 Duel · Win 2X Pakket →',
      restoredPacksBtn: 'Ontgrendel Alle 50 Examens (vanaf €3) →',
      restoredRetryBtn: 'Opnieuw Maken'
    },
    en: {
      rtl: false,
      home: '/',
      badge: '🔎 Review Your Mistakes & Explanations!',
      title: 'Free Sign In to Review Your Answers & All 50 Explanations',
      sub: 'Create a free account or sign in in 2 seconds to unlock your full 50-question answer review and detailed explanations.',
      perkTitle: '⚔️ Free Account Bonus: 1v1 Live Theory Duel!',
      perkBody: 'Your free account also unlocks our 1v1 Live Theory Duel vs. real learners or our AI rival — win to automatically double (2X) any Daily (1–10d), 14-Day or 30-Day package!',
      google: 'Continue with Google (1 Click)',
      or: 'or continue with email',
      tabSignup: 'Free Sign Up',
      tabSignin: 'Sign In',
      phName: 'Full Name',
      phEmail: 'Email address',
      phPass: 'Password (min 6 characters)',
      btnSignup: 'Free Sign Up & Review Mistakes →',
      btnSignin: 'Sign In & Review Mistakes →',
      note: '100% free • No credit card required',
      restoredTitle: '🎉 Your Exam Result Is Ready!',
      restoredPass: 'Congratulations, Passed! (Pass mark: 44/50)',
      restoredFail: 'Needs a Bit More Practice (Pass mark: 44/50)',
      restoredScore: 'Correct Answers:',
      restoredDuelBtn: '⚔️ Play 1v1 Duel · Win 2X Package →',
      restoredPacksBtn: 'Unlock All 50 Exams (from €3) →',
      restoredRetryBtn: 'Try Again'
    },
    ru: {
      rtl: false,
      home: '/ru/',
      badge: '🔎 Разберите свои ошибки!',
      title: 'Войдите бесплатно, чтобы посмотреть ошибки и разбор 50 вопросов',
      sub: 'Создайте бесплатный аккаунт за 2 секунды — все 50 вопросов с правильными ответами и объяснениями откроются сразу.',
      perkTitle: '⚔️ Бонус бесплатного аккаунта: Живая Дуэль 1v1!',
      perkBody: 'С бесплатным аккаунтом вы можете соревноваться 1 на 1 с другими игроками или ИИ — победите и автоматически удвойте (2X) срок пакета на 1–10, 14 или 30 дней!',
      google: 'Продолжить через Google (1 клик)',
      or: 'или через эл. почту',
      tabSignup: 'Бесплатная регистрация',
      tabSignin: 'Войти',
      phName: 'Имя и фамилия',
      phEmail: 'Электронная почта',
      phPass: 'Пароль (мин. 6 символов)',
      btnSignup: 'Зарегистрироваться и разобрать ошибки →',
      btnSignin: 'Войти и разобрать ошибки →',
      note: '100% бесплатно • Карта не требуется',
      restoredTitle: '🎉 Ваш результат готов!',
      restoredPass: 'Поздравляем, экзамен сдан! (Порог: 44/50)',
      restoredFail: 'Нужно ещё немного практики (Порог: 44/50)',
      restoredScore: 'Правильных ответов:',
      restoredDuelBtn: '⚔️ Играть в Дуэль 1v1 · Выиграть 2X →',
      restoredPacksBtn: 'Открыть все 50 экзаменов (от 3€) →',
      restoredRetryBtn: 'Пройти ещё раз'
    },
    fa: {
      rtl: true,
      home: '/fa/',
      badge: '🔎 اشتباهات خود را بررسی و یاد بگیرید!',
      title: 'برای مشاهده اشتباهات و پاسخ‌نامه تشریحی ۵۰ سوال، رایگان وارد شوید',
      sub: 'در ۲ ثانیه حساب رایگان بسازید یا وارد شوید تا تمام پاسخ‌های درست و غلط به همراه توضیح صوتی فوراً باز شود.',
      perkTitle: '⚔️ امتیاز ویژه حساب رایگان: دوئل زنده تئوری ۱ به ۱!',
      perkBody: 'با حساب رایگان می‌توانید با بازیکنان واقعی یا رقیب هوشمند دوئل کنید؛ با بردن، مدت پکیج روزانه (۱–۱۰ روز)، ۱۴ یا ۳۰ روزه شما خودکار ۲ برابر (2X) می‌شود!',
      google: 'ادامه با یک کلیک با Google',
      or: 'یا ادامه با ایمیل',
      tabSignup: 'ثبت‌نام رایگان',
      tabSignin: 'ورود',
      phName: 'نام و نام خانوادگی',
      phEmail: 'ایمیل شما',
      phPass: 'رمز عبور (حداقل ۶ کاراکتر)',
      btnSignup: 'ثبت‌نام رایگان و بررسی اشتباهات ←',
      btnSignin: 'ورود و بررسی اشتباهات ←',
      note: 'کاملاً رایگان • بدون نیاز به کارت بانکی',
      restoredTitle: '🎉 نتیجه آزمون شما آماده است!',
      restoredPass: 'تبریک، قبول شدید! (حد نصاب: ۴۴ از ۵۰)',
      restoredFail: 'نیاز به تمرین بیشتر (حد نصاب: ۴۴ از ۵۰)',
      restoredScore: 'پاسخ‌های درست:',
      restoredDuelBtn: '⚔️ بازی دوئل ۱ به ۱ · پکیج ۲ برابری ←',
      restoredPacksBtn: 'باز کردن هر ۵۰ آزمون (از ۳ یورو) ←',
      restoredRetryBtn: 'آزمون مجدد'
    },
    es: {
      rtl: false,
      home: '/es/',
      badge: '🔎 ¡Revisa tus errores y aprende!',
      title: 'Inicia sesión gratis para revisar tus fallos y las 50 explicaciones',
      sub: 'Crea una cuenta gratis en 2 segundos o inicia sesión para abrir todas tus respuestas y explicaciones detalladas.',
      perkTitle: '⚔️ Ventaja extra gratis: ¡Duelo Teórico 1v1 en vivo!',
      perkBody: 'Con tu cuenta gratuita puedes competir 1 contra 1 contra otros alumnos o nuestra IA — ¡gana para duplicar (2X) automáticamente tu paquete de 1–10, 14 o 30 días!',
      google: 'Continuar con Google (1 clic)',
      or: 'o continúa con tu correo',
      tabSignup: 'Registro Gratis',
      tabSignin: 'Iniciar Sesión',
      phName: 'Nombre completo',
      phEmail: 'Correo electrónico',
      phPass: 'Contraseña (mín. 6 caracteres)',
      btnSignup: 'Registrarse Gratis y Ver Errores →',
      btnSignin: 'Entrar y Ver Errores →',
      note: '100% gratis • Sin tarjeta de crédito',
      restoredTitle: '🎉 ¡Tu resultado está listo!',
      restoredPass: '¡Enhorabuena, Aprobado! (Mínimo: 44/50)',
      restoredFail: 'Necesitas un poco más de práctica (Mínimo: 44/50)',
      restoredScore: 'Respuestas correctas:',
      restoredDuelBtn: '⚔️ Jugar Duelo 1v1 · Ganar 2X →',
      restoredPacksBtn: 'Desbloquear los 50 Exámenes (desde 3€) →',
      restoredRetryBtn: 'Intentar de Nuevo'
    }
  };

  function detectLang() {
    try {
      var m = String(location.pathname || '').match(/deneme-(en|nl|tr|ar|ru|fa|es)(?:\.html)?/i);
      if (m) return m[1].toLowerCase();
      var dl = String((document.documentElement && document.documentElement.lang) || '').trim().toLowerCase().slice(0, 2);
      if (COPY[dl]) return dl;
    } catch (_) {}
    return 'en';
  }

  var lang = detectLang();
  var cfg = COPY[lang] || COPY.en;
  var PENDING_KEY = 'et_demo_pending_result_' + lang;
  var sb = null;
  var currentUser = null;
  var origProceedToResultDiv = null;
  var origFinalResultShow = null;
  var pendingAction = null;
  var gateUnlocked = false;
  var authMode = 'signup';
  var popupPoll = null;

  function getSb() {
    if (sb) return sb;
    if (window.supabase && typeof window.supabase.createClient === 'function') {
      sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      });
    }
    return sb;
  }

  function injectStyles() {
    if (document.getElementById('et-demo-gate-style')) return;
    var st = document.createElement('style');
    st.id = 'et-demo-gate-style';
    st.textContent =
      '.et-gate-bg{position:fixed;inset:0;z-index:2147483000;background:rgba(15,23,42,0.62);backdrop-filter:blur(7px);' +
      'display:flex;align-items:center;justify-content:center;padding:14px;overflow-y:auto;}' +
      '.et-gate-box{width:100%;max-width:470px;background:#ffffff;border-radius:22px;padding:24px 22px 20px;' +
      'box-shadow:0 26px 70px rgba(15,23,42,0.34);color:#0f172a;text-align:center;font-family:inherit;box-sizing:border-box;}' +
      '.et-gate-box[dir="rtl"]{direction:rtl;}' +
      '.et-gate-badge{display:inline-block;padding:5px 12px;border-radius:999px;font-size:12px;font-weight:800;' +
      'background:#dcfce7;color:#15803d;margin-bottom:10px;}' +
      '.et-gate-box h2{margin:0 0 8px;font-size:20px;line-height:1.3;font-weight:800;color:#0f172a;}' +
      '.et-gate-sub{margin:0 0 14px;font-size:13.5px;line-height:1.5;color:#475569;}' +
      '.et-gate-perk{margin:0 0 16px;padding:12px 14px;border-radius:14px;text-align:start;' +
      'background:linear-gradient(135deg,#fffbeb,#fff7ed);border:1.5px solid #fdba74;}' +
      '.et-gate-perk strong{display:block;font-size:13.5px;color:#9a3412;margin-bottom:4px;}' +
      '.et-gate-perk span{display:block;font-size:12.5px;line-height:1.48;color:#7c2d12;}' +
      '.et-gate-google{width:100%;display:flex;align-items:center;justify-content:center;gap:10px;padding:12px 16px;' +
      'border-radius:12px;border:1.5px solid #cbd5e1;background:#ffffff;color:#0f172a;font-size:14.5px;font-weight:700;' +
      'cursor:pointer;font-family:inherit;margin-bottom:12px;box-shadow:0 4px 12px rgba(15,23,42,0.06);}' +
      '.et-gate-google:hover{border-color:#0061ff;background:#f8fafc;}' +
      '.et-gate-or{font-size:12px;color:#64748b;margin:0 0 10px;font-weight:600;}' +
      '.et-gate-tabs{display:grid;grid-template-columns:1fr 1fr;gap:6px;background:#f1f5f9;padding:4px;border-radius:12px;margin-bottom:12px;}' +
      '.et-gate-tab{border:0;background:transparent;padding:8px;border-radius:9px;font-size:13px;font-weight:700;color:#475569;cursor:pointer;font-family:inherit;}' +
      '.et-gate-tab.active{background:#ffffff;color:#0061ff;box-shadow:0 2px 6px rgba(15,23,42,0.08);}' +
      '.et-gate-inp{width:100%;padding:11px 13px;border-radius:11px;border:1.5px solid #cbd5e1;font-size:14px;' +
      'font-family:inherit;margin-bottom:9px;box-sizing:border-box;color:#0f172a;background:#fff;}' +
      '.et-gate-inp:focus{outline:none;border-color:#0061ff;}' +
      '.et-gate-err{color:#dc2626;font-size:12.5px;font-weight:600;min-height:16px;margin-bottom:8px;}' +
      '.et-gate-submit{width:100%;border:0;border-radius:12px;padding:13px 16px;cursor:pointer;font-family:inherit;' +
      'background:linear-gradient(135deg,#ff6b00,#ff8800);color:#ffffff;font-size:14.5px;font-weight:800;' +
      'box-shadow:0 10px 22px rgba(255,107,0,0.28);}' +
      '.et-gate-note{margin-top:10px;font-size:12px;color:#64748b;font-weight:600;}' +
      '.et-restored-card{max-width:600px;margin:18px auto;padding:26px 22px;border-radius:20px;background:#fff;' +
      'border:1.5px solid #dbe6f4;box-shadow:0 16px 40px rgba(15,23,42,0.08);text-align:center;}' +
      '.et-restored-card[dir="rtl"]{direction:rtl;}' +
      '.et-restored-score{font-size:44px;font-weight:900;color:#0061ff;margin:10px 0 6px;line-height:1;}' +
      '.et-restored-btns{display:flex;flex-direction:column;gap:10px;margin-top:16px;}' +
      '.et-restored-btns a,.et-restored-btns button{display:inline-flex;align-items:center;justify-content:center;padding:13px 20px;' +
      'border-radius:13px;font-weight:800;font-size:14.5px;text-decoration:none;cursor:pointer;font-family:inherit;}';
    document.head.appendChild(st);
  }

  function snapshotScoreBeforeOAuth() {
    var correct = 0;
    var total = 50;
    try {
      if (typeof window.allQuestionsS3 !== 'undefined' && Array.isArray(window.allQuestionsS3) && window.allQuestionsS3.length > 0) {
        total = window.allQuestionsS3.length;
      }
      if (typeof window.correctAnswerS3 !== 'undefined' && window.correctAnswerS3) {
        if (Array.isArray(window.correctAnswerS3.questions)) {
          correct = window.correctAnswerS3.questions.filter(function (x) { return x && x.isCorrect === true; }).length;
        } else if (Number.isInteger(window.correctAnswerS3.correct)) {
          correct = window.correctAnswerS3.correct;
        }
      }
    } catch (_) {}
    try {
      sessionStorage.setItem(PENDING_KEY, JSON.stringify({
        correct: correct,
        total: total,
        savedAt: Date.now()
      }));
    } catch (_) {}
  }

  function unlockAndReview() {
    gateUnlocked = true;
    if (popupPoll) { clearInterval(popupPoll); popupPoll = null; }
    var modal = document.getElementById('etDemoGateModal');
    if (modal) modal.remove();
    try { sessionStorage.removeItem(PENDING_KEY); } catch (_) {}
    var fn = pendingAction || origProceedToResultDiv || origFinalResultShow;
    pendingAction = null;
    if (typeof fn === 'function') {
      fn();
    }
  }

  function openGateModal() {
    if (document.getElementById('etDemoGateModal')) return;
    injectStyles();

    var bg = document.createElement('div');
    bg.id = 'etDemoGateModal';
    bg.className = 'et-gate-bg';

    var box = document.createElement('div');
    box.className = 'et-gate-box';
    if (cfg.rtl) box.setAttribute('dir', 'rtl');

    box.innerHTML =
      '<div class="et-gate-badge"></div>' +
      '<h2></h2>' +
      '<p class="et-gate-sub"></p>' +
      '<div class="et-gate-perk"><strong></strong><span></span></div>' +
      '<button type="button" class="et-gate-google" id="etGateGoogleBtn">' +
        '<svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.31-8.16 2.31-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>' +
        '<span></span>' +
      '</button>' +
      '<div class="et-gate-or"></div>' +
      '<div class="et-gate-tabs">' +
        '<button type="button" class="et-gate-tab active" id="etGateTabUp"></button>' +
        '<button type="button" class="et-gate-tab" id="etGateTabIn"></button>' +
      '</div>' +
      '<div class="et-gate-err" id="etGateErr"></div>' +
      '<form id="etGateForm">' +
        '<input type="text" id="etGateName" class="et-gate-inp" autocomplete="name" />' +
        '<input type="email" id="etGateEmail" class="et-gate-inp" required autocomplete="email" />' +
        '<input type="password" id="etGatePass" class="et-gate-inp" required minlength="6" autocomplete="current-password" />' +
        '<button type="submit" class="et-gate-submit" id="etGateSubmit"></button>' +
      '</form>' +
      '<div class="et-gate-note"></div>';

    box.querySelector('.et-gate-badge').textContent = cfg.badge;
    box.querySelector('h2').textContent = cfg.title;
    box.querySelector('.et-gate-sub').textContent = cfg.sub;
    box.querySelector('.et-gate-perk strong').textContent = cfg.perkTitle;
    box.querySelector('.et-gate-perk span').textContent = cfg.perkBody;
    box.querySelector('#etGateGoogleBtn span').textContent = cfg.google;
    box.querySelector('.et-gate-or').textContent = cfg.or;
    box.querySelector('#etGateTabUp').textContent = cfg.tabSignup;
    box.querySelector('#etGateTabIn').textContent = cfg.tabSignin;
    box.querySelector('#etGateName').placeholder = cfg.phName;
    box.querySelector('#etGateEmail').placeholder = cfg.phEmail;
    box.querySelector('#etGatePass').placeholder = cfg.phPass;
    box.querySelector('#etGateSubmit').textContent = cfg.btnSignup;
    box.querySelector('.et-gate-note').textContent = cfg.note;

    bg.appendChild(box);
    document.body.appendChild(bg);

    var tabUp = box.querySelector('#etGateTabUp');
    var tabIn = box.querySelector('#etGateTabIn');
    var nameInp = box.querySelector('#etGateName');
    var submitBtn = box.querySelector('#etGateSubmit');
    var errEl = box.querySelector('#etGateErr');

    function setMode(m) {
      authMode = m;
      errEl.textContent = '';
      tabUp.classList.toggle('active', m === 'signup');
      tabIn.classList.toggle('active', m === 'signin');
      nameInp.style.display = m === 'signup' ? 'block' : 'none';
      submitBtn.textContent = m === 'signup' ? cfg.btnSignup : cfg.btnSignin;
    }

    tabUp.onclick = function () { setMode('signup'); };
    tabIn.onclick = function () { setMode('signin'); };

    box.querySelector('#etGateGoogleBtn').onclick = async function () {
      var client = getSb();
      if (!client) { unlockAndReview(); return; }
      snapshotScoreBeforeOAuth();
      var popupUrl = window.location.origin + '/duel/?auth_popup=1';
      try {
        var oauthRes = await client.auth.signInWithOAuth({
          provider: 'google',
          options: { redirectTo: popupUrl, skipBrowserRedirect: true }
        });
        if (oauthRes && oauthRes.data && oauthRes.data.url) {
          var w = 500, h = 640;
          var left = Math.max(0, Math.round((window.screen.width - w) / 2));
          var top = Math.max(0, Math.round((window.screen.height - h) / 2));
          var pop = window.open(oauthRes.data.url, 'et_google_auth', 'width=' + w + ',height=' + h + ',left=' + left + ',top=' + top);
          if (pop) {
            if (popupPoll) clearInterval(popupPoll);
            popupPoll = setInterval(function () {
              client.auth.getSession().then(function (r) {
                var u = (r && r.data && r.data.session && r.data.session.user) || null;
                if (u) {
                  currentUser = u;
                  try { if (!pop.closed) pop.close(); } catch (_) {}
                  unlockAndReview();
                } else if (pop.closed) {
                  clearInterval(popupPoll);
                  popupPoll = null;
                }
              }).catch(function () {});
            }, 700);
            return;
          }
        }
      } catch (_) {}
      // Fallback if popup is blocked on strict mobile browser
      var retUrl = window.location.origin + window.location.pathname + '?unlock=1';
      client.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: retUrl } });
    };

    box.querySelector('#etGateForm').addEventListener('submit', async function (e) {
      e.preventDefault();
      errEl.textContent = '';
      var client = getSb();
      if (!client) { unlockAndReview(); return; }

      var email = box.querySelector('#etGateEmail').value.trim();
      var password = box.querySelector('#etGatePass').value;
      var fullName = nameInp.value.trim();
      submitBtn.disabled = true;

      try {
        var res;
        if (authMode === 'signup') {
          res = await client.auth.signUp({
            email: email,
            password: password,
            options: { data: { full_name: fullName || email.split('@')[0] } }
          });
        } else {
          res = await client.auth.signInWithPassword({ email: email, password: password });
        }
        if (res.error) {
          errEl.textContent = res.error.message;
          submitBtn.disabled = false;
          return;
        }
        currentUser = (res.data && res.data.user) || true;
        unlockAndReview();
      } catch (err) {
        errEl.textContent = (err && err.message) || 'Error';
        submitBtn.disabled = false;
      }
    });
  }

  function maybeRestoreAfterOAuth() {
    var sp = new URLSearchParams(window.location.search);
    if (sp.get('unlock') !== '1') return;
    var raw = null;
    try { raw = sessionStorage.getItem(PENDING_KEY); } catch (_) {}
    if (!raw) return;
    try {
      var saved = JSON.parse(raw);
      if (!saved || Date.now() - (saved.savedAt || 0) > 30 * 60 * 1000) return;
      sessionStorage.removeItem(PENDING_KEY);
      history.replaceState(null, '', window.location.pathname);

      injectStyles();
      var welcome = document.getElementById('welcome-screen');
      if (welcome) welcome.style.display = 'none';
      var content = document.querySelector('.exam-content');
      if (!content) return;

      var passed = saved.correct >= 44;
      var card = document.createElement('div');
      card.className = 'et-restored-card';
      if (cfg.rtl) card.setAttribute('dir', 'rtl');
      card.innerHTML =
        '<div style="font-size:44px;line-height:1;">' + (passed ? '🏆' : '📊') + '</div>' +
        '<h2 style="margin:10px 0 4px;font-size:23px;"></h2>' +
        '<p style="margin:0;color:#475569;font-size:14.5px;"></p>' +
        '<div class="et-restored-score"></div>' +
        '<div class="et-restored-btns">' +
          '<a class="et-r-duel" style="background:linear-gradient(135deg,#ff6b00,#ff8800);color:#fff;" href="/duel/?lang=' + lang + '"></a>' +
          '<a class="et-r-packs" style="background:linear-gradient(135deg,#0061ff,#0095ff);color:#fff;" href="' + cfg.home + '?open=pricing"></a>' +
          '<button type="button" class="et-r-retry" style="background:#f8fafc;border:1.5px solid #cbd5e1;color:#334155;"></button>' +
        '</div>';
      card.querySelector('h2').textContent = cfg.restoredTitle;
      card.querySelector('p').textContent = passed ? cfg.restoredPass : cfg.restoredFail;
      card.querySelector('.et-restored-score').textContent = saved.correct + ' / ' + saved.total;
      card.querySelector('.et-r-duel').textContent = cfg.restoredDuelBtn;
      card.querySelector('.et-r-packs').textContent = cfg.restoredPacksBtn;
      card.querySelector('.et-r-retry').textContent = cfg.restoredRetryBtn;
      card.querySelector('.et-r-retry').onclick = function () { window.location.reload(); };
      content.prepend(card);
    } catch (_) {}
  }

  function init() {
    var client = getSb();
    if (client) {
      client.auth.getSession().then(function (r) {
        currentUser = (r && r.data && r.data.session && r.data.session.user) || null;
        if (currentUser) maybeRestoreAfterOAuth();
      }).catch(function () {});
      client.auth.onAuthStateChange(function (_ev, session) {
        currentUser = (session && session.user) || null;
        if (currentUser && document.getElementById('etDemoGateModal')) {
          unlockAndReview();
        } else if (currentUser) {
          maybeRestoreAfterOAuth();
        }
      });
    }

    // Gate BOTH the score screen (proceedToResultDiv) AND mistake review (finalResultShow)
    // so visitors cannot see their score or mistakes without a 2-second free account!
    function requireAuthFor(fn) {
      if (gateUnlocked || currentUser) {
        return fn();
      }
      var c = getSb();
      if (!c) return fn();
      c.auth.getSession().then(function (r) {
        currentUser = (r && r.data && r.data.session && r.data.session.user) || null;
        if (currentUser) {
          gateUnlocked = true;
          fn();
        } else {
          pendingAction = fn;
          openGateModal();
        }
      }).catch(function () {
        pendingAction = fn;
        openGateModal();
      });
    }

    if (typeof window.proceedToResultDiv === 'function' && !window.__etDemoProceedWrapped) {
      window.__etDemoProceedWrapped = true;
      origProceedToResultDiv = window.proceedToResultDiv;
      window.proceedToResultDiv = function () {
        var args = arguments;
        var ctx = this;
        requireAuthFor(function () { origProceedToResultDiv.apply(ctx, args); });
      };
    }

    if (typeof window.finalResultShow === 'function' && !window.__etDemoGateWrapped) {
      window.__etDemoGateWrapped = true;
      origFinalResultShow = window.finalResultShow;
      window.finalResultShow = function () {
        var args = arguments;
        var ctx = this;
        requireAuthFor(function () { origFinalResultShow.apply(ctx, args); });
      };
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
