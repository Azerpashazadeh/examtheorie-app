/*!
 * ExamTheorie Free Demo Anonymous Tracker (demo-tracker.js)
 * Non-invasive: records anonymous started/completed events for deneme-*.html
 */
(function () {
  'use strict';

  var ENDPOINT = 'https://rvbcsakzfadhtlfeigus.supabase.co/functions/v1/track-demo-test';

  function makeUuid() {
    try {
      if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
        return crypto.randomUUID();
      }
    } catch (_) {}
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      var r = (Math.random() * 16) | 0;
      var v = c === 'x' ? r : ((r & 0x3) | 0x8);
      return v.toString(16);
    });
  }

  function detectLang() {
    try {
      var m = String(location.pathname || '').match(/deneme-(en|nl|tr|ar|ru|fa|es)(?:\.html)?/i);
      if (m) return m[1].toLowerCase();
      var docLang = String((document.documentElement && document.documentElement.lang) || '').trim().toLowerCase().slice(0, 2);
      if (['en', 'nl', 'tr', 'ar', 'ru', 'fa', 'es'].indexOf(docLang) !== -1) return docLang;
    } catch (_) {}
    return 'en';
  }

  function detectDeviceType() {
    try {
      var ua = navigator.userAgent || '';
      if (/Mobi|Android|iPhone|iPad|iPod/i.test(ua)) return 'mobile';
      if (typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse) and (max-width: 1100px)').matches) {
        return 'mobile';
      }
      if (window.innerWidth && window.innerWidth <= 720) return 'mobile';
    } catch (_) {}
    return 'desktop';
  }

  function isVisible(el) {
    if (!el) return false;
    if (el.classList && el.classList.contains('hidden')) return false;
    if (el.style && el.style.display === 'none') return false;
    return true;
  }

  function hasNonEmptyAnswer(ua) {
    if (ua === null || ua === undefined) return false;
    if (Array.isArray(ua)) return ua.length > 0;
    if (typeof ua === 'object') return Boolean(ua.id && ua.target);
    return String(ua).trim().length > 0;
  }

  var sessionId = makeUuid();
  var lang = detectLang();
  var deviceType = detectDeviceType();
  var startedSent = false;
  var completedSent = false;
  var startedAtMs = null;

  function getLoggedInUserId() {
    try {
      var raw = localStorage.getItem('sb-rvbcsakzfadhtlfeigus-auth-token');
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      var uid = (parsed && parsed.user && parsed.user.id) || (parsed && parsed.currentSession && parsed.currentSession.user && parsed.currentSession.user.id) || null;
      return typeof uid === 'string' && uid.length >= 32 ? uid : null;
    } catch (_) {
      return null;
    }
  }

  function postEvent(payload) {
    try {
      fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        keepalive: true
      }).catch(function () {});
    } catch (_) {}
  }

  function sendStarted() {
    if (startedSent) return;
    startedSent = true;
    startedAtMs = Date.now();
    postEvent({
      sessionId: sessionId,
      event: 'started',
      language: lang,
      deviceType: deviceType,
      userId: getLoggedInUserId()
    });
  }

  function sendCompleted() {
    if (completedSent) return;
    completedSent = true;
    if (!startedSent) startedSent = true;

    var totalQuestions = 50;
    var answeredCount = null;
    var correctCount = null;
    var durationSeconds = null;

    try {
      if (typeof window.allQuestionsS3 !== 'undefined' && Array.isArray(window.allQuestionsS3) && window.allQuestionsS3.length > 0) {
        totalQuestions = window.allQuestionsS3.length;
      }
      if (typeof window.quizAnswersS3 !== 'undefined' && Array.isArray(window.quizAnswersS3) && window.quizAnswersS3.length > 0) {
        answeredCount = window.quizAnswersS3.filter(function (q) { return q && hasNonEmptyAnswer(q.userAnswer); }).length;
      } else if (typeof window.correctAnswerS3 !== 'undefined' && window.correctAnswerS3 && Number.isInteger(window.correctAnswerS3.answer)) {
        answeredCount = window.correctAnswerS3.answer;
      }
      if (typeof window.correctAnswerS3 !== 'undefined' && window.correctAnswerS3 && Array.isArray(window.correctAnswerS3.questions)) {
        correctCount = window.correctAnswerS3.questions.filter(function (x) { return x && x.isCorrect === true; }).length;
      } else if (typeof window.correctAnswerS3 !== 'undefined' && window.correctAnswerS3 && Number.isInteger(window.correctAnswerS3.correct)) {
        correctCount = window.correctAnswerS3.correct;
      }
      if (typeof window.TIME_LIMIT_S3 === 'number' && typeof window.timeLeft_S3 === 'number') {
        var rawElapsed = Math.round(window.TIME_LIMIT_S3 - window.timeLeft_S3);
        if (Number.isFinite(rawElapsed) && rawElapsed >= 0 && rawElapsed <= 7200) {
          durationSeconds = rawElapsed;
        }
      } else if (startedAtMs) {
        durationSeconds = Math.max(0, Math.min(7200, Math.round((Date.now() - startedAtMs) / 1000)));
      }
    } catch (_) {}

    postEvent({
      sessionId: sessionId,
      event: 'completed',
      language: lang,
      deviceType: deviceType,
      userId: getLoggedInUserId(),
      answeredCount: answeredCount,
      correctCount: correctCount,
      totalQuestions: totalQuestions,
      durationSeconds: durationSeconds
    });
  }

  function init() {
    var startBtn = document.getElementById('startSection3Button');
    if (startBtn) {
      startBtn.addEventListener('click', sendStarted);
    }

    var quizBox = document.querySelector('.quiz-container-s3');
    var resultBox = document.getElementById('viewResultContainerId');

    function checkDomState() {
      if (!startedSent && quizBox && isVisible(quizBox) && quizBox.querySelector('.questionS3')) {
        sendStarted();
      }
      if (!completedSent && resultBox && isVisible(resultBox)) {
        sendCompleted();
      }
    }

    checkDomState();

    if (typeof MutationObserver !== 'undefined' && document.body) {
      var obs = new MutationObserver(checkDomState);
      obs.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class', 'style']
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
