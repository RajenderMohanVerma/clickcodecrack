/* ClickCodeCrack — separated pages router + learning features.
   Pages: #/about #/contact #/faq #/privacy #/terms #/bookmarks
          #/playground #/templates #/logiclagao #/crackai (solo views)
   Features: Continue Learning, Recently Viewed, Bookmarks, progress
   stats, contact form (mailto), keyboard shortcuts. All localStorage. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>\"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  function store(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function toast(msg) {
    var wrap = $('#toastWrap'); if (!wrap) return;
    var t = document.createElement('div'); t.className = 'toast'; t.textContent = msg;
    wrap.appendChild(t); setTimeout(function () { t.remove(); }, 3400);
  }

  var PAGES = {
    about: { id: 'page-about', title: 'About Us — ClickCodeCrack' },
    contact: { id: 'page-contact', title: 'Contact Us — ClickCodeCrack' },
    faq: { id: 'faq', title: 'FAQ — ClickCodeCrack' },
    privacy: { id: 'page-privacy', title: 'Privacy Policy — ClickCodeCrack' },
    terms: { id: 'page-terms', title: 'Terms of Use — ClickCodeCrack' },
    bookmarks: { id: 'page-bookmarks', title: 'My Bookmarks — ClickCodeCrack' },
    playground: { id: 'playground', title: 'Code Playground — ClickCodeCrack' },
    templates: { id: 'templates', title: 'Website Templates — ClickCodeCrack' },
    logiclagao: { id: 'logiclagao', title: 'LogicLagao Daily Challenge — ClickCodeCrack' },
    crackai: { id: 'crackai', title: 'CrackAI Tutor — ClickCodeCrack' }
  };
  var HOME_TITLE = 'ClickCodeCrack — Create a Website, Online Code Editor & Coding Courses in India';

  function showPage(name) {
    var page = PAGES[name]; if (!page) return false;
    $$('main > section').forEach(function (sec) { sec.hidden = sec.id !== page.id; });
    document.body.dataset.view = 'page-' + name;
    document.title = page.title;
    if (name === 'bookmarks') renderBookmarks();
    window.scrollTo(0, 0);
    return true;
  }
  function router() {
    var m = (location.hash || '').match(/^#\/([a-z]+)$/);
    if (m && PAGES[m[1]]) { showPage(m[1]); return; }
    if (/^#\/(tutorials|domain)/.test(location.hash)) return; /* tutorials router owns it */
    /* home / in-page anchor: tutorials router already set home view;
       make sure page views stay hidden */
    $$('main > section.page-view').forEach(function (sec) { sec.hidden = true; });
    if (!location.hash || location.hash === '#home') document.title = HOME_TITLE;
    renderContinue();
  }

  /* ---------- learning data ---------- */
  function topicsTotal() {
    var ui = window.CCC_TUTORIALS_UI;
    if (ui && ui.data) return ui.data.reduce(function (n, d) { return n + d.topics.length; }, 0);
    return 1184;
  }
  function progress() {
    var read = store('ccc_tutorials_read', []);
    var domains = {};
    read.forEach(function (k) { domains[String(k).split('/')[0]] = true; });
    var days = store('ccc_activity_days', []);
    var streak = 0, d = new Date();
    function key(dt) { return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0'); }
    if (days.indexOf(key(d)) === -1) d.setDate(d.getDate() - 1);
    while (days.indexOf(key(d)) > -1) { streak++; d.setDate(d.getDate() - 1); }
    return { read: read.length, total: topicsTotal(), domains: Object.keys(domains).length, streak: streak };
  }
  function topicLink(item) {
    return '<a class="learn-item" href="' + esc(item.hash) + '"><strong>' + esc(item.title) +
      '</strong><small>' + esc(item.domainName) + '</small></a>';
  }
  function renderContinue() {
    var sec = $('#continueLearning'), box = $('#continueContent');
    var last = store('ccc_last_topic', null);
    var recent = store('ccc_recent_topics', []);
    var p = progress();
    if (sec && box) {
      if (!last && !recent.length && !p.read) { sec.hidden = true; }
      else {
        sec.hidden = false;
        box.innerHTML = '<div class="continue-card reveal in">' +
          '<div class="continue-main"><h2>▶ Continue Learning</h2>' +
          (last ? '<p>Last opened: <strong>' + esc(last.title) + '</strong> · ' + esc(last.domainName) + '</p>' +
            '<a class="btn btn-primary" href="' + esc(last.hash) + '">Resume Topic →</a> '
            : '<p>Pick a domain and start your first topic.</p><a class="btn btn-primary" href="#/tutorials">All Tutorials</a> ') +
          '<a class="btn btn-outline" href="#/bookmarks">🔖 My Bookmarks</a></div>' +
          '<div class="continue-stats">' +
            '<div><strong>' + p.read + ' / ' + p.total.toLocaleString('en-IN') + '</strong><span>Topics Read</span></div>' +
            '<div><strong>' + p.domains + '</strong><span>Domains Started</span></div>' +
            '<div><strong>🔥 ' + p.streak + '</strong><span>Day Streak</span></div>' +
          '</div>' +
          (recent.length ? '<div class="continue-recent"><h3>Recently Viewed</h3><div class="learn-list">' +
            recent.slice(0, 5).map(topicLink).join('') + '</div></div>' : '') +
          '</div>';
      }
    }
    var ls = $('#learningStats');
    if (ls) {
      ls.innerHTML = '<h3 class="dash-subtitle">My Learning Progress</h3><div class="dash-stats">' +
        '<div class="dash-stat"><div class="num">' + p.read + ' / ' + p.total.toLocaleString('en-IN') + '</div><div class="lbl">Topics Read</div></div>' +
        '<div class="dash-stat"><div class="num">' + p.domains + '</div><div class="lbl">Domains Started</div></div>' +
        '<div class="dash-stat"><div class="num">🔥 ' + p.streak + '</div><div class="lbl">Learning Streak (Days)</div></div>' +
        '<div class="dash-stat"><div class="num">' + store('ccc_bookmarks', []).length + '</div><div class="lbl">Bookmarked Topics</div></div></div>' +
        '<p class="dash-links"><a class="btn btn-outline" href="#/bookmarks">🔖 Bookmarks & Recent</a>' +
        (last ? ' <a class="btn btn-primary" href="' + esc(last.hash) + '">▶ Resume: ' + esc(last.title) + '</a>' : '') + '</p>';
    }
  }
  function renderBookmarks() {
    var marks = store('ccc_bookmarks', []);
    var recent = store('ccc_recent_topics', []);
    var bl = $('#bookmarksList'), rl = $('#recentList');
    if (bl) bl.innerHTML = marks.length
      ? '<div class="learn-list">' + marks.map(function (m) {
          return '<span class="learn-item-wrap">' + topicLink(m) +
            '<button type="button" class="btn btn-outline learn-remove" data-remove-bookmark="' + esc(m.hash) + '">Remove</button></span>';
        }).join('') + '</div>'
      : '<p>No bookmarks yet. Open any topic and tap <strong>🔖 Bookmark</strong> in the notes toolbar.</p>' +
        '<p><a class="btn btn-primary" href="#/tutorials">Browse Tutorials</a></p>';
    if (rl) rl.innerHTML = recent.length
      ? '<div class="learn-list">' + recent.map(topicLink).join('') + '</div>'
      : '<p>Topics you open will appear here.</p>';
    $$('[data-remove-bookmark]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var list = store('ccc_bookmarks', []).filter(function (m) { return m.hash !== btn.dataset.removeBookmark; });
        try { localStorage.setItem('ccc_bookmarks', JSON.stringify(list)); } catch (e) {}
        renderBookmarks(); renderContinue(); toast('Bookmark removed');
      });
    });
  }

  /* ---------- contact form ---------- */
  function initContact() {
    var form = $('#contactForm'); if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = $('#contactName').value.trim();
      var email = $('#contactEmail').value.trim();
      var subject = $('#contactSubject').value.trim();
      var message = $('#contactMessage').value.trim();
      var err = $('#contactError');
      var problem = !name ? 'Please enter your name.'
        : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Please enter a valid email address.'
        : !subject ? 'Please enter a subject.'
        : message.length < 10 ? 'Please write a message of at least 10 characters.' : '';
      if (problem) { err.textContent = problem; err.hidden = false; return; }
      err.hidden = true;
      var body = 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message;
      window.location.href = 'mailto:rajendramohan7800@gmail.com?subject=' +
        encodeURIComponent('[ClickCodeCrack] ' + subject) + '&body=' + encodeURIComponent(body);
      toast('✉️ Email app khul raha hai — wahan Send dabao');
    });
  }

  /* ---------- keyboard shortcuts ---------- */
  function initShortcuts() {
    document.addEventListener('keydown', function (e) {
      var tag = (e.target && e.target.tagName) || '';
      var typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target.isContentEditable;
      if (e.key === '/' && !typing) {
        e.preventDefault();
        var input = $('#tutorialSearch') && !$('#tutorials').hidden ? $('#tutorialSearch')
          : $('#catalogFilter') && !$('#catalog').hidden ? $('#catalogFilter') : $('#heroSearchInput');
        if (input) { input.focus(); input.scrollIntoView({ block: 'center' }); }
      } else if (!typing && /^#\/domain\//.test(location.hash)) {
        if (e.key === 'ArrowRight') { var n = $('#tutorialNext'); if (n && !n.disabled) n.click(); }
        if (e.key === 'ArrowLeft') { var p = $('#tutorialPrev'); if (p && !p.disabled) p.click(); }
      }
    });
  }

  function init() {
    $$('.page-back').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (window.history.length > 1) window.history.back();
        else location.hash = '#home';
      });
    });
    initContact();
    initShortcuts();
    window.addEventListener('hashchange', router);
    window.addEventListener('ccc:topic', renderContinue);
    window.addEventListener('ccc:bookmark', function () { renderContinue(); renderBookmarks(); });
    router();
    renderContinue();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  window.CCC_PAGES = { showPage: showPage, progress: progress, renderContinue: renderContinue };
})();
