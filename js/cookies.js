/* =====================================================================
   MCAP · Banner y preferencias de cookies (ES / EN / PT)

   - Se carga con  <script src="js/cookies.js"></script>  después del script de idiomas.
   - Guarda la elección en localStorage ("mcap-cookie-consent").
   - Cualquier elemento con el atributo  data-cookie-settings  abre el panel.
   - Para cargar analítica o marketing SOLO con consentimiento, escucha el evento
     "mcap:cookie-consent" (también se dispara al cargar la página si ya había
     una elección guardada):

       document.addEventListener('mcap:cookie-consent', function (e) {
         if (e.detail.analytics) {
           // aquí se carga Google Analytics
         }
         if (e.detail.marketing) {
           // aquí se cargan los píxeles de marketing
         }
       });
   ===================================================================== */
(function () {
  'use strict';

  var KEY = 'mcap-cookie-consent';
  var VERSION = 1;
  var POLICY_URL = 'politica-cookies.html';
  var GTM_ID = 'GTM-TDDRW9GW';

  /*
   * Google Tag Manager is loaded only after the visitor has consented to
   * analytics or marketing cookies. Consent Mode v2 is initialized as denied
   * before GTM is requested, then updated with the visitor's choice.
   * The GA4 Google tag must be configured inside this GTM container.
   */
  function ensureGoogleConsentMode() {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () {
      window.dataLayer.push(arguments);
    };
    window.gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      functionality_storage: 'granted',
      security_storage: 'granted',
      wait_for_update: 500
    });
  }

  function loadGoogleTagManager() {
  if (window.__mcapGtmLoaded) return;

  window.__mcapGtmLoaded = true;

  // Inicialización estándar de Google Tag Manager
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    'gtm.start': new Date().getTime(),
    event: 'gtm.js'
  });

  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(GTM_ID);

  script.onerror = function () {
    window.__mcapGtmLoaded = false;
  };

  document.head.appendChild(script);
}

  function clearAnalyticsCookies() {
    var names = document.cookie ? document.cookie.split(';') : [];
    var host = window.location.hostname;
    var domains = [null];
    if (host && host.indexOf('.') !== -1) {
      var parts = host.split('.');
      domains.push('.' + parts.slice(-2).join('.'));
    }
    names.forEach(function (item) {
      var name = item.split('=')[0].trim();
      if (!/^(_ga($|_)|_gid$|_gat)/.test(name)) return;
      domains.forEach(function (domain) {
        var cookie = name + '=; Max-Age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax';
        if (domain) cookie += '; domain=' + domain;
        document.cookie = cookie;
      });
    });
  }

  function applyGoogleConsent(consent) {
    if (!consent) return;
    window.gtag('consent', 'update', {
      analytics_storage: consent.analytics ? 'granted' : 'denied',
      ad_storage: consent.marketing ? 'granted' : 'denied',
      ad_user_data: consent.marketing ? 'granted' : 'denied',
      ad_personalization: consent.marketing ? 'granted' : 'denied'
    });
    if (consent.analytics || consent.marketing) {
      loadGoogleTagManager();
    }
    if (!consent.analytics) {
      clearAnalyticsCookies();
    }
  }

  // Set denied before any possible Google tag can be loaded.
  ensureGoogleConsentMode();
  document.addEventListener('mcap:cookie-consent', function (event) {
    applyGoogleConsent(event.detail);
  });

  var TXT = {
    es: {
      bannerLabel: 'Aviso de cookies',
      text: 'Utilizamos cookies técnicas propias necesarias para la navegación y cookies de análisis de terceros para medir la actividad estadística del sitio web. Puede aceptar todas las cookies, rechazarlas o configurar sus preferencias a continuación. <a href="' + POLICY_URL + '">Política de cookies</a>',
      accept: 'Aceptar', reject: 'Rechazar', configure: 'Configurar',
      title: 'Configuración de cookies', close: 'Cerrar',
      necTitle: 'Necesarias (siempre activas)',
      necDesc: 'Estas cookies son necesarias para el correcto funcionamiento de la página web y no pueden ser desactivadas en nuestros sistemas. Permiten funciones básicas como la navegación por la página, el acceso a áreas seguras, la gestión de la sesión o la configuración de preferencias esenciales.',
      anaTitle: 'Analíticas',
      anaDesc: 'Estas cookies nos permiten obtener información sobre cómo los usuarios interactúan con la página web, como las páginas visitadas, el tiempo de navegación, los errores detectados o las funcionalidades más utilizadas. La información obtenida se utiliza con fines estadísticos y de mejora del funcionamiento, contenido y experiencia de usuario de la página web. Estas cookies solo se instalarán si presta su consentimiento.',
      mktTitle: 'Marketing',
      mktDesc: 'Estas cookies permiten gestionar espacios publicitarios y mostrar contenidos o anuncios personalizados en función de sus hábitos de navegación, preferencias o perfil de usuario. También pueden ser utilizadas por terceros para crear perfiles basados en su navegación y mostrarle publicidad personalizada en esta u otras páginas web. Estas cookies solo se instalarán si presta su consentimiento.',
      save: 'Guardar', cancel: 'Cancelar', fab: 'Configuración de cookies'
    },
    en: {
      bannerLabel: 'Cookie notice',
      text: 'We use our own technical cookies necessary for navigation and third-party analytical cookies to measure website statistical activity. You can accept all cookies, reject them, or configure your preferences below. <a href="' + POLICY_URL + '">Cookie policy</a>',
      accept: 'Accept', reject: 'Reject', configure: 'Settings',
      title: 'Cookie settings', close: 'Close',
      necTitle: 'Necessary (always active)',
      necDesc: 'These cookies are necessary for the proper functioning of the website and cannot be disabled in our systems. They enable basic functions such as page navigation, access to secure areas, session management and essential preference settings.',
      anaTitle: 'Analytics',
      anaDesc: 'These cookies allow us to obtain information about how users interact with the website, such as pages visited, browsing time, detected errors and the most frequently used features. The information collected is used for statistical purposes and to improve the website’s performance, content and user experience. These cookies will only be installed if you provide your consent.',
      mktTitle: 'Marketing',
      mktDesc: 'These cookies allow advertising spaces to be managed and personalised content or advertisements to be displayed based on your browsing habits, preferences or user profile. They may also be used by third parties to create profiles based on your browsing activity and show you personalised advertising on this or other websites. These cookies will only be installed if you provide your consent.',
      save: 'Save', cancel: 'Cancel', fab: 'Cookie settings'
    },
    pt: {
      bannerLabel: 'Aviso de cookies',
      text: 'Utilizamos cookies técnicas próprias necessárias para a navegação e cookies de análise de terceiros para medir a atividade estatística do sítio web. Pode aceitar todos os cookies, rejeitá-los ou configurar as suas preferências abaixo. <a href="' + POLICY_URL + '">Política de cookies</a>',
      accept: 'Aceitar', reject: 'Rejeitar', configure: 'Configurar',
      title: 'Configuração de cookies', close: 'Fechar',
      necTitle: 'Necessários (sempre ativos)',
      necDesc: 'Estes cookies são necessários para o correto funcionamento do sítio web e não podem ser desativados nos nossos sistemas. Permitem funções básicas como a navegação na página, o acesso a áreas seguras, a gestão da sessão e a configuração de preferências essenciais.',
      anaTitle: 'Analíticos',
      anaDesc: 'Estes cookies permitem-nos obter informações sobre a forma como os utilizadores interagem com o sítio web, tais como páginas visitadas, tempo de navegação, erros detetados ou funcionalidades mais utilizadas. As informações obtidas são utilizadas para fins estatísticos e para melhorar o funcionamento, o conteúdo e a experiência do utilizador. Estes cookies só serão instalados se der o seu consentimento.',
      mktTitle: 'Marketing',
      mktDesc: 'Estes cookies permitem gerir espaços publicitários e apresentar conteúdos ou anúncios personalizados com base nos seus hábitos de navegação, preferências ou perfil de utilizador. Também podem ser utilizados por terceiros para criar perfis com base na sua navegação e apresentar publicidade personalizada neste ou noutros sítios web. Estes cookies só serão instalados se der o seu consentimento.',
      save: 'Guardar', cancel: 'Cancelar', fab: 'Configuração de cookies'
    }
  };

  function lang() {
    var l = window.MCAP_I18N && window.MCAP_I18N.lang;
    if (!l) {
      try {
        l = localStorage.getItem('mcap-lang') ||
            localStorage.getItem('mcap-language') || 'es';
      } catch (e) { l = 'es'; }
    }
    return TXT[l] ? l : 'es';
  }
  function t(k) { return TXT[lang()][k]; }

  /* ---------- consentimiento ---------- */
  function readConsent() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY));
      return v && v.v === VERSION ? v : null;
    } catch (e) { return null; }
  }
  function emit(c) {
    document.dispatchEvent(new CustomEvent('mcap:cookie-consent', { detail: c }));
  }
  function saveConsent(analytics, marketing) {
    var c = { v: VERSION, necessary: true, analytics: !!analytics, marketing: !!marketing, date: new Date().toISOString() };
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
    emit(c);
    return c;
  }

  /* ---------- DOM ---------- */
  var COOKIE_ICON = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2a10 10 0 1 0 10 10 1 1 0 0 0-1.2-.98 3 3 0 0 1-3.6-3.6A1 1 0 0 0 16.4 6.3 3 3 0 0 1 13 3.1 1 1 0 0 0 12 2zM8.5 8a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm-1 6.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4zM13 13a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm3.5 3.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/></svg>';

  var banner, modal, fab, lastFocus = null;

  function build() {
    banner = document.createElement('div');
    banner.id = 'cookie-banner';
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'region');
    banner.hidden = true;
    banner.innerHTML =
      '<p class="ck-text" data-ck="text"></p>' +
      '<div class="ck-actions">' +
        '<button type="button" class="ck-btn ck-primary" data-act="accept" data-ck="accept"></button>' +
        '<button type="button" class="ck-btn ck-secondary" data-act="reject" data-ck="reject"></button>' +
        '<button type="button" class="ck-btn ck-link" data-act="configure" data-ck="configure"></button>' +
      '</div>';

    modal = document.createElement('div');
    modal.id = 'cookie-modal';
    modal.className = 'cookie-modal';
    modal.hidden = true;
    modal.innerHTML =
      '<div class="cookie-panel" role="dialog" aria-modal="true" aria-labelledby="ck-title">' +
        '<button type="button" class="ck-x" data-act="cancel" data-ck-label="close">&times;</button>' +
        '<h3 id="ck-title" data-ck="title"></h3>' +
        '<div class="ck-row"><div class="ck-head"><strong data-ck="necTitle"></strong>' +
          '<input type="checkbox" class="ck-switch" checked disabled aria-label=""></div>' +
          '<p class="ck-desc" data-ck="necDesc"></p></div>' +
        '<div class="ck-row"><div class="ck-head"><label for="ck-analytics"><strong data-ck="anaTitle"></strong></label>' +
          '<input type="checkbox" class="ck-switch" id="ck-analytics"></div>' +
          '<p class="ck-desc" data-ck="anaDesc"></p></div>' +
        '<div class="ck-row"><div class="ck-head"><label for="ck-marketing"><strong data-ck="mktTitle"></strong></label>' +
          '<input type="checkbox" class="ck-switch" id="ck-marketing"></div>' +
          '<p class="ck-desc" data-ck="mktDesc"></p></div>' +
        '<div class="ck-actions ck-actions-panel">' +
          '<button type="button" class="ck-btn ck-primary" data-act="save" data-ck="save"></button>' +
          '<button type="button" class="ck-btn ck-secondary" data-act="cancel" data-ck="cancel"></button>' +
        '</div>' +
      '</div>';

    fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'cookie-fab';
    fab.setAttribute('data-act', 'configure');
    fab.hidden = true;
    fab.innerHTML = COOKIE_ICON;

    document.body.appendChild(banner);
    document.body.appendChild(modal);
    document.body.appendChild(fab);
    render();
  }

  function render() {
    var d = TXT[lang()];
    [banner, modal].forEach(function (root) {
      root.querySelectorAll('[data-ck]').forEach(function (el) {
        el.innerHTML = d[el.getAttribute('data-ck')];
      });
    });
    banner.setAttribute('aria-label', d.bannerLabel);
    modal.querySelector('.ck-x').setAttribute('aria-label', d.close);
    modal.querySelector('input[disabled]').setAttribute('aria-label', d.necTitle);
    fab.setAttribute('aria-label', d.fab);
    fab.setAttribute('title', d.fab);
  }

  /* ---------- mostrar / ocultar ---------- */
  function refresh() {
    var has = !!readConsent();
    banner.hidden = has;
    fab.hidden = !has || !modal.hidden;
  }

  function openPanel() {
    var c = readConsent();
    document.getElementById('ck-analytics').checked = !!(c && c.analytics);
    document.getElementById('ck-marketing').checked = !!(c && c.marketing);
    lastFocus = document.activeElement;
    modal.hidden = false;
    fab.hidden = true;
    document.documentElement.classList.add('ck-lock');
    var first = modal.querySelector('#ck-analytics');
    if (first) first.focus();
  }
  function closePanel() {
    modal.hidden = true;
    document.documentElement.classList.remove('ck-lock');
    refresh();
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
  }

  function onAct(act) {
    if (act === 'accept') { saveConsent(true, true); if (!modal.hidden) closePanel(); refresh(); }
    else if (act === 'reject') { saveConsent(false, false); refresh(); }
    else if (act === 'configure') { openPanel(); }
    else if (act === 'cancel') { closePanel(); }
    else if (act === 'save') {
      saveConsent(document.getElementById('ck-analytics').checked, document.getElementById('ck-marketing').checked);
      closePanel();
    }
  }

  function init() {
    build();

    document.addEventListener('click', function (e) {
      var s = e.target.closest && e.target.closest('[data-cookie-settings]');
      if (s) { e.preventDefault(); openPanel(); return; }
      var b = e.target.closest && e.target.closest('[data-act]');
      if (b && (banner.contains(b) || modal.contains(b) || b === fab)) { onAct(b.getAttribute('data-act')); return; }
      if (e.target === modal) closePanel();   // clic fuera del panel
    });

    document.addEventListener('keydown', function (e) {
      if (modal.hidden) return;
      if (e.key === 'Escape') { closePanel(); return; }
      if (e.key === 'Tab') {            // el foco se queda dentro del panel
        var f = modal.querySelectorAll('button, input:not([disabled]), a[href]');
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    document.addEventListener('mcap:languagechange', render);

    window.MCAP_COOKIES = {
      get: readConsent,
      open: openPanel,
      reset: function () { try { localStorage.removeItem(KEY); } catch (e) {} refresh(); }
    };

    var c = readConsent();
    if (c) emit(c);          // elección previa: avisa a quien cargue analítica
    refresh();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
