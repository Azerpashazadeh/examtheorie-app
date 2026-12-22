/*!
 * ExamTheorie Global Live Duel Invite Listener (duel-global-invite.js)
 * Ultra-lightweight, non-blocking site-wide presence & challenge toast for
 * test pages, free demos, theory chapters, and guides.
 * Zero network cost for logged-out visitors / crawlers (only activates when a
 * Supabase auth token exists in localStorage).
 */
(function () {
  'use strict';
  if (window.__etDuelGlobalLoaded) return;
  window.__etDuelGlobalLoaded = true;

  var SUPABASE_URL = 'https://rvbcsakzfadhtlfeigus.supabase.co';
  var SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ2YmNzYWt6ZmFkaHRsZmVpZ3VzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEzNjE0NTAsImV4cCI6MjA4NjkzNzQ1MH0.jU0Yt5pMurD9vhZeDTQCasQLkz-saZlhWekXDgUegRs';
  var AUTH_TOKEN_KEY = 'sb-rvbcsakzfadhtlfeigus-auth-token';
  var INVITE_PREF_KEY = 'et_duel_invites_off';

  // Skip if user muted invites or is not logged in (zero overhead for guests/SEO bots!)
  try {
    if (localStorage.getItem(INVITE_PREF_KEY) === '1') return;
    if (!localStorage.getItem(AUTH_TOKEN_KEY)) return;
  } catch (_) {
    return;
  }

  var COPY = {
    en: { t: '⚔️ 1v1 Duel Challenge!', d: '{name} invites you to a Theory Duel (win 2X days)', acc: 'Accept ⚔️', dec: 'Dismiss', mute: '🔕 Mute invites' },
    tr: { t: '⚔️ 1v1 Düello Daveti!', d: '{name} seni Teori Düellosuna davet ediyor (kazan x2 gün)', acc: 'Kabul Et ⚔️', dec: 'Kapat', mute: '🔕 Davetleri kapat' },
    nl: { t: '⚔️ 1v1 Duel-uitdaging!', d: '{name} nodigt je uit voor een Theorie Duel (win 2X dagen)', acc: 'Accepteren ⚔️', dec: 'Sluiten', mute: '🔕 Uitnodigingen uit' },
    ar: { t: '⚔️ دعوة تحدي 1 ضد 1!', d: '{name} يدعوك لتحدي التيوري (اربح 2X مدة الباقة)', acc: 'قبول ⚔️', dec: 'تجاهل', mute: '🔕 إيقاف الدعوات' },
    ru: { t: '⚔️ Вызов на Дуэль 1v1!', d: '{name} зовёт на дуэль по теории (приз: 2X дней)', acc: 'Принять ⚔️', dec: 'Закрыть', mute: '🔕 Отключить вызовы' },
    fa: { t: '⚔️ دعوت دوئل ۱ به ۱!', d: '{name} تو را به دوئل تئوری دعوت کرد (جایزه 2X)', acc: 'قبول ⚔️', dec: 'بستن', mute: '🔕 خاموش کردن دعوت‌ها' },
    es: { t: '⚔️ ¡Desafío de Duelo 1v1!', d: '{name} te invita a un Duelo Teórico (gana 2X días)', acc: 'Aceptar ⚔️', dec: 'Cerrar', mute: '🔕 Silenciar avisos' }
  };

  function detectLang() {
    try {
      var p = location.pathname || '';
      var m = p.match(/(?:\/(?:theory|guides)\/|-(?:en|nl|tr|ar|ru|fa|es)\b)(en|nl|tr|ar|ru|fa|es)?/i);
      var dl = (document.documentElement.lang || '').slice(0, 2).toLowerCase();
      if (COPY[dl]) return dl;
      var saved = (localStorage.getItem('et_lang') || '').slice(0, 2).toLowerCase();
      if (COPY[saved]) return saved;
      if (m && m[1] && COPY[m[1].toLowerCase()]) return m[1].toLowerCase();
    } catch (_) {}
    return 'en';
  }

  function isExamPage() {
    return /\/(test-|deneme-|saved-practice)/i.test(location.pathname || '');
  }

  function injectStyles() {
    if (document.getElementById('et-global-duel-style')) return;
    var st = document.createElement('style');
    st.id = 'et-global-duel-style';
    st.textContent =
      '.et-g-duel-toast{position:fixed;right:14px;bottom:14px;z-index:2147483050;max-width:320px;width:calc(100vw - 28px);' +
      'background:rgba(255,255,255,0.97);backdrop-filter:blur(8px);border:2px solid #ff6b00;border-radius:16px;' +
      'padding:13px 14px;box-shadow:0 16px 42px rgba(15,23,42,0.24);color:#0f172a;font-family:system-ui,-apple-system,sans-serif;' +
      'pointer-events:auto;animation:etGPop .22s ease;}' +
      '.et-g-duel-toast[dir="rtl"]{right:auto;left:14px;direction:rtl;text-align:right;}' +
      '.et-g-duel-toast h4{margin:0 0 4px;font-size:14.5px;font-weight:800;color:#0f172a;}' +
      '.et-g-duel-toast p{margin:0 0 10px;font-size:12.5px;color:#475569;line-height:1.4;}' +
      '.et-g-duel-btns{display:flex;gap:6px;}' +
      '.et-g-duel-btns button{flex:1;padding:8px 10px;border-radius:10px;font-weight:800;font-size:12.5px;cursor:pointer;font-family:inherit;}' +
      '.et-g-duel-acc{border:0;background:linear-gradient(135deg,#ff6b00,#ff8800);color:#fff;}' +
      '.et-g-duel-dec{border:1px solid #cbd5e1;background:#f8fafc;color:#475569;}' +
      '.et-g-duel-mute{display:block;width:100%;margin-top:6px;padding:3px;border:0;background:transparent;color:#64748b;font-size:11px;font-weight:600;cursor:pointer;text-decoration:underline;font-family:inherit;}' +
      '@keyframes etGPop{from{opacity:0;transform:translateY(12px);}to{opacity:1;transform:translateY(0);}}';
    document.head.appendChild(st);
  }

  function loadSupabaseSdk(cb) {
    if (window.supabase && typeof window.supabase.createClient === 'function') {
      cb();
      return;
    }
    var s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js';
    s.async = true;
    s.onload = cb;
    document.head.appendChild(s);
  }

  function start() {
    if (!window.supabase || typeof window.supabase.createClient !== 'function') return;
    var sb = window.__etDuelGlobalSb || window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false }
    });
    window.__etDuelGlobalSb = sb;

    sb.auth.getSession().then(function (res) {
      var user = res && res.data && res.data.session && res.data.session.user;
      if (!user) return;
      if (localStorage.getItem(INVITE_PREF_KEY) === '1') return;

      var lang = detectLang();
      var meta = user.user_metadata || {};
      var nm = String(meta.full_name || meta.name || (user.email ? user.email.split('@')[0] : 'Player')).trim().slice(0, 22);

      var ch = sb.channel('duel:lobby', { config: { presence: { key: user.id } } });

      ch.on('broadcast', { event: 'challenge' }, function (msg) {
        var payload = msg && msg.payload;
        if (!payload || payload.to !== user.id) return;
        try { if (localStorage.getItem(INVITE_PREF_KEY) === '1') return; } catch (_) {}
        showToast(ch, sb, user, nm, payload);
      });

      ch.subscribe(function (status) {
        if (status === 'SUBSCRIBED') {
          ch.track({ name: nm, lang: lang, inMatch: false, searching: false }).catch(function () {});
        }
      });
    }).catch(function () {});
  }

  function showToast(ch, sb, user, myName, payload) {
    injectStyles();
    var old = document.getElementById('etGlobalDuelToast');
    if (old) old.remove();

    var lang = detectLang();
    var c = COPY[lang] || COPY.en;
    var rtl = (lang === 'ar' || lang === 'fa');

    var box = document.createElement('div');
    box.id = 'etGlobalDuelToast';
    box.className = 'et-g-duel-toast';
    if (rtl) box.setAttribute('dir', 'rtl');

    var h4 = document.createElement('h4');
    h4.textContent = c.t;
    var p = document.createElement('p');
    p.textContent = c.d.replace('{name}', payload.fromName || 'Player');

    var btns = document.createElement('div');
    btns.className = 'et-g-duel-btns';

    var acc = document.createElement('button');
    acc.type = 'button';
    acc.className = 'et-g-duel-acc';
    acc.textContent = c.acc;
    acc.onclick = function () {
      try {
        ch.send({
          type: 'broadcast',
          event: 'challenge_reply',
          payload: { to: payload.from, from: user.id, fromName: myName, roomCode: payload.roomCode, accepted: true }
        });
      } catch (_) {}
      box.remove();
      var q = new URLSearchParams({
        lang: lang,
        room: payload.roomCode,
        oppId: payload.from || '',
        oppName: payload.fromName || 'Opponent'
      });
      var url = '/duel/?' + q.toString();
      // If inside an active exam, open in a new tab so the exam progress is never lost!
      if (isExamPage()) {
        var win = window.open(url, '_blank');
        if (!win) window.location.href = url;
      } else {
        window.location.href = url;
      }
    };

    var dec = document.createElement('button');
    dec.type = 'button';
    dec.className = 'et-g-duel-dec';
    dec.textContent = c.dec;
    dec.onclick = function () {
      try {
        ch.send({
          type: 'broadcast',
          event: 'challenge_reply',
          payload: { to: payload.from, from: user.id, fromName: '', roomCode: payload.roomCode, accepted: false }
        });
      } catch (_) {}
      box.remove();
    };

    var mute = document.createElement('button');
    mute.type = 'button';
    mute.className = 'et-g-duel-mute';
    mute.textContent = c.mute;
    mute.onclick = function () {
      try { localStorage.setItem(INVITE_PREF_KEY, '1'); } catch (_) {}
      try { sb.removeChannel(ch); } catch (_) {}
      box.remove();
    };

    btns.appendChild(acc);
    btns.appendChild(dec);
    box.appendChild(h4);
    box.appendChild(p);
    box.appendChild(btns);
    box.appendChild(mute);
    document.body.appendChild(box);

    setTimeout(function () { if (box.parentNode) box.remove(); }, 25000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { loadSupabaseSdk(start); }, { once: true });
  } else {
    loadSupabaseSdk(start);
  }
})();
