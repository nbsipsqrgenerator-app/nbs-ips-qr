// Shared by every page: interface language choice and the footer.
// nginx caches *.js for a week, so pages load this as site.js?v=N; bump N on change.
var Site = (function () {
  var KEY = 'qrLang';
  var LANGS = ['sr', 'ru', 'en'];
  var REPO = 'https://github.com/nbsipsqrgenerator-app/nbs-ips-qr';

  var T = {
    sr: {
      about: 'O servisu', privacy: 'Privatnost', terms: 'Uslovi korišćenja',
      back: '← Nazad na generator',
      source: 'Izvorni kod je otvoren i dostupan na <a href="' + REPO + '">GitHub-u</a> pod MIT licencom.'
    },
    ru: {
      about: 'О сервисе', privacy: 'Конфиденциальность', terms: 'Условия использования',
      back: '← К генератору',
      source: 'Исходный код открыт и доступен на <a href="' + REPO + '">GitHub</a> под лицензией MIT.'
    },
    en: {
      about: 'About', privacy: 'Privacy', terms: 'Terms',
      back: '← Back to the generator',
      source: 'The source code is open and available on <a href="' + REPO + '">GitHub</a> under the MIT licence.'
    }
  };

  // Saved choice > browser language > Serbian.
  function detect() {
    try {
      var saved = localStorage.getItem(KEY);
      if (LANGS.indexOf(saved) > -1) return saved;
    } catch (e) {}
    var prefs = (navigator.languages && navigator.languages.length)
      ? navigator.languages : [navigator.language || ''];
    for (var i = 0; i < prefs.length; i++) {
      var code = String(prefs[i]).toLowerCase().split('-')[0];
      if (code === 'sr' || code === 'hr' || code === 'bs' || code === 'me') return 'sr';
      if (code === 'ru' || code === 'uk' || code === 'be') return 'ru';
      if (code === 'en') return 'en';
    }
    return 'sr';
  }

  function save(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  function footer(lang) {
    var el = document.getElementById('siteFooter');
    if (!el) return;
    var t = T[lang] || T.sr;
    var here = location.pathname.split('/').pop();
    var link = function (href, label) {
      return '<a href="' + href + '"' + (href === here ? ' aria-current="page"' : '') + '>' + label + '</a>';
    };
    el.innerHTML =
      '<nav>' + link('about.html', t.about) + ' · ' + link('privacy.html', t.privacy) +
      ' · ' + link('terms.html', t.terms) + '</nav><p>' + t.source + '</p>';
  }

  // About / Privacy / Terms: each page holds one <article lang="…"> per language
  // and shows only the chosen one. Without JS all three stay visible.
  function page() {
    var sel = document.getElementById('langSel');
    function apply(lang) {
      if (LANGS.indexOf(lang) < 0) lang = 'sr';
      document.documentElement.lang = lang;
      sel.value = lang;
      document.querySelectorAll('article[lang]').forEach(function (a) {
        var on = a.lang === lang;
        a.classList.toggle('on', on);
        if (on) document.title = a.getAttribute('data-title') + ' — NBS IPS QR Generator';
      });
      document.getElementById('backLink').textContent = T[lang].back;
      footer(lang);
    }
    sel.addEventListener('change', function () { save(sel.value); apply(sel.value); });
    apply(detect());
  }

  document.documentElement.classList.add('js');
  return { LANGS: LANGS, detect: detect, save: save, footer: footer, page: page };
})();
