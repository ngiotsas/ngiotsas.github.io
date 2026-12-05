// Shared behavior for nick.giotsas.
// The header nav and footer used to be copy-pasted into every page (index/work/about/contact).
// Now each page just leaves an empty <header class="nav" data-page="..."></header> and
// <footer class="wrap"></footer>, and this file is the single place that fills them in —
// same idea as styles.css being the one shared stylesheet, just for markup instead of CSS.
(function () {
  var PAGES = [
    { key: 'home',    href: 'index.html',   label: 'home',    port: ':7'   },
    { key: 'work',    href: 'work.html',    label: 'work',    port: ':443' },
    { key: 'guides',  href: 'guides.html',  label: 'guides',  port: ':70'  },
    { key: 'about',   href: 'about.html',   label: 'about',   port: ':22'  },
    { key: 'contact', href: 'contact.html', label: 'contact', port: ':25'  }
  ];

  // Pages in subfolders (e.g. guides/) load this as ../main.js, so build nav links
  // relative to wherever this script lives instead of the current page.
  var BASE = '';
  try {
    BASE = document.currentScript.src.replace(/main\.js([?#].*)?$/, '');
  } catch (e) {
    /* no-op: fall back to page-relative links */
  }

  function buildHeaderHTML(activeKey) {
    var links = PAGES.map(function (p) {
      var cls = p.key === activeKey ? ' class="active"' : '';
      return '<a href="' + BASE + p.href + '" data-nav="' + p.key + '"' + cls + '>' +
        '<span class="port">' + p.port + '</span> ' + p.label + '</a>';
    }).join('\n      ');

    return (
      '<div class="wrap nav-inner">\n' +
      '    <a class="brand" href="' + BASE + 'index.html" data-nav="home">nick<span class="dot">.</span>giotsas</a>\n' +
      '    <nav class="links">\n      ' + links + '\n    </nav>\n' +
      '  </div>'
    );
  }

  // 88x31 buttons shown along the bottom of the footer; the CC licence badge sits apart on the right.
  // The full collection lives on the plain 88x31/index.html page.
  var BADGES = [
    { src: 'giotsastechbutton.gif', alt: 'Powered by GIOTSASTECH' },
    { src: 'redxen.gif',            alt: 'RedXen.eu', href: 'https://redxen.eu/' },
    { src: 'vanic.png',             alt: 'Vanic', href: 'https://vanic.cc/' },
    { src: 'chaox-wbanner.gif',     alt: 'Chaox', href: 'https://chaox.ro/' },
    { src: 'bestviewedwith.gif',    alt: 'This page best viewed with:' },
    { src: 'best_chrome.gif',       alt: 'Best viewed with Chrome' },
    { src: 'anythingbut.gif',       alt: 'Anything but Chrome' },
    { src: 'anydamn.gif',           alt: 'Any Damn Browser' },
    { src: 'get.gif',               alt: 'Get Firefox', href: 'https://www.mozilla.org/firefox/' },
    { src: 'bitwarden.gif',         alt: 'Bitwarden' },
    { src: 'qbittorrent.png',       alt: 'qBittorrent: Don\'t forget to seed!' },
    { src: 'winrar.gif',            alt: 'Now! download WinRAR', href: 'https://www.win-rar.com/download.html' },
    { src: 'cssdif.gif',            alt: 'CSS is difficult' },
    { src: 'https://jigsaw.w3.org/css-validator/images/vcss-blue', alt: 'Valid CSS!',
      href: 'https://jigsaw.w3.org/css-validator/check/referer' }
  ];

  var MARQUEE_HTML =
    '<div class="top-marquee" role="marquee" aria-label="Best viewed with Chromium, WebKit and Firefox">' +
    '<span aria-hidden="true">★ BEST VIEWED WITH CHROMIUM, WEBKIT AND FIREFOX ★</span></div>';

  var FOOTER_HTML =
    '<span>© <span id="year"></span> Nick Giotsas — served over TLS, mostly.</span>\n' +
    '  <span><time id="clock"></time> · uptime: since forever</span>\n' +
    '  <div class="footer-badges">\n' +
    '    <div class="badges">' + BADGES.map(function (b) {
      var src = /^https?:/.test(b.src) ? b.src : BASE + 'images/' + b.src;
      var alt = b.alt.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      var img = '<img src="' + src + '" alt="' + alt + '" width="88" height="31" loading="lazy">';
      return b.href ? '<a href="' + b.href + '" target="_blank" rel="noopener">' + img + '</a>' : img;
    }).join('') + '<a class="badges-more" href="' + BASE + '88x31/index.html">all 88x31 buttons →</a></div>\n' +
    '    <div class="license">' +
    '<a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" rel="license noopener" target="_blank">' +
    '<img src="' + BASE + 'images/by-nc-nd.eu.png" alt="Creative Commons BY-NC-ND licence" height="31" loading="lazy"></a>' +
    '<p class="license-text"><a href="https://ngiotsas.github.io">Nick Giotsas Website</a> © 2026 by ' +
    '<a href="https://otexnikossas.deviantart.com">NIKOS GIOTSAS</a> is licensed under ' +
    '<a href="https://creativecommons.org/licenses/by-nc-nd/4.0/">CC BY-NC-ND 4.0</a>' +
    ['cc', 'by', 'nc-eu', 'nd'].map(function (i) {
      return '<img src="https://mirrors.creativecommons.org/presskit/icons/' + i + '.svg" alt="">';
    }).join('') + '</p></div>\n' +
    '  </div>';

  try {
    var header = document.querySelector('header.nav');
    if (header) {
      var activeKey = header.getAttribute('data-page') || 'home';
      header.innerHTML = buildHeaderHTML(activeKey);
      header.insertAdjacentHTML('beforebegin', MARQUEE_HTML);
    }
  } catch (e) {
    /* no-op: worst case the page has no nav bar */
  }

  try {
    var footer = document.querySelector('footer.wrap');
    if (footer) footer.innerHTML = FOOTER_HTML;
  } catch (e) {
    /* no-op: worst case the page has no footer */
  }

  try {
    var year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
  } catch (e) {
    /* no-op: footer just shows nothing if this fails */
  }

  // Live clock in the footer, visitor's local time, e.g. "Mon-23-Nov 2026 18:00".
  try {
    var clock = document.getElementById('clock');
    if (clock) {
      var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      var pad = function (n) { return (n < 10 ? '0' : '') + n; };
      var tick = function () {
        var d = new Date();
        clock.textContent = DAYS[d.getDay()] + '-' + pad(d.getDate()) + '-' + MONTHS[d.getMonth()] + ' ' +
          d.getFullYear() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
        clock.setAttribute('datetime', d.toISOString());
        setTimeout(tick, 60000 - d.getSeconds() * 1000 - d.getMilliseconds());
      };
      tick();
    }
  } catch (e) {
    /* no-op: footer just shows no clock if this fails */
  }

  // Easter egg: click empty background 5 times in a row and you get asked about cucumbers.
  try {
    var clicks = 0, lastClick = 0;
    var isBackground = function (el) {
      return el === document.documentElement || el === document.body ||
        (el.matches && el.matches('main, main > .page, footer.wrap'));
    };
    var askCucumber = function () {
      if (document.getElementById('cucumber')) return;
      var dlg = document.createElement('dialog');
      dlg.id = 'cucumber';
      dlg.className = 'cucumber';
      dlg.innerHTML =
        '<p class="cucumber-q"><span class="prompt">$</span> cucumber?</p>' +
        '<div class="cucumber-a">' +
        '<button class="btn primary" data-answer="y">[y]es</button>' +
        '<button class="btn ghost" data-answer="n">[n]o</button></div>';
      var answer = function (a) {
        if (a === 'y') window.location.href = 'https://treloaggouri.vanic.cc/';
        else dlg.close();
      };
      dlg.addEventListener('click', function (e) {
        var a = e.target.getAttribute && e.target.getAttribute('data-answer');
        if (a) answer(a);
        else if (e.target === dlg) dlg.close();
      });
      dlg.addEventListener('keydown', function (e) {
        var k = e.key.toLowerCase();
        if (k === 'y' || k === 'n') { e.preventDefault(); answer(k); }
      });
      dlg.addEventListener('close', function () { dlg.remove(); });
      document.body.appendChild(dlg);
      dlg.showModal();
    };
    document.addEventListener('click', function (e) {
      if (!isBackground(e.target)) { clicks = 0; return; }
      var now = Date.now();
      clicks = now - lastClick < 1500 ? clicks + 1 : 1;
      lastClick = now;
      if (clicks >= 5) { clicks = 0; askCucumber(); }
    });
  } catch (e) {
    /* no-op: no cucumbers today */
  }

  // Page-view counter: GoatCounter's 1x1 image pixel (no cookies, no personal data).
  // Only counts on the live site, so local previews don't show up in the stats.
  try {
    if (location.hostname === 'ngiotsas.github.io') {
      new Image().src = 'https://otexnikossas.goatcounter.com/count' +
        '?p=' + encodeURIComponent(location.pathname) +
        '&t=' + encodeURIComponent(document.title) +
        '&r=' + encodeURIComponent(document.referrer) +
        '&rnd=' + Math.random().toString(36).slice(2);
    }
  } catch (e) {
    /* no-op: the visit just isn't counted */
  }
})();
