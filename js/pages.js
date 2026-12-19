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
    if (name === 'about') animateCounters();
    if (name === 'faq') filterFaqs();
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
      var onHome = !document.body.dataset.view || document.body.dataset.view === 'home';
      if (!onHome || (!last && !recent.length && !p.read)) { sec.hidden = true; }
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
  var bookmarkQuery = '', bookmarkSortMode = 'recent', lastRemoved = null;
  function renderBookmarks() {
    var marks = store('ccc_bookmarks', []);
    var recent = store('ccc_recent_topics', []);
    var prog = progress();
    var pct = prog.total ? Math.min(100, Math.round(prog.read / prog.total * 100)) : 0;
    var stats = $('#bookmarkStats');
    if (stats) stats.innerHTML =
      '<div class="pg-stat-card"><strong>' + marks.length + '</strong><span>🔖 Bookmarks Saved</span></div>' +
      '<div class="pg-stat-card"><strong>' + recent.length + '</strong><span>🕘 Recently Viewed</span></div>' +
      '<div class="pg-stat-card"><strong>' + prog.read.toLocaleString('en-IN') + ' / ' + prog.total.toLocaleString('en-IN') + '</strong><span>✅ Topics Read</span></div>' +
      '<div class="pg-stat-card"><div class="pg-ring" style="--pct:' + pct + '"><div class="pg-ring-inner"><strong>' + pct + '%</strong><span>Complete</span></div></div><span>🔥 ' + prog.streak + ' Day Streak</span></div>';
    var shown = marks.filter(function (m) {
      return !bookmarkQuery || (m.title + ' ' + m.domainName).toLowerCase().indexOf(bookmarkQuery) > -1;
    });
    if (bookmarkSortMode === 'domain') shown.sort(function (a, b) { return a.domainName.localeCompare(b.domainName) || a.title.localeCompare(b.title); });
    else if (bookmarkSortMode === 'title') shown.sort(function (a, b) { return a.title.localeCompare(b.title); });
    var bl = $('#bookmarksList'), rl = $('#recentList');
    if (bl) bl.innerHTML = shown.length
      ? '<div class="learn-list">' + shown.map(function (m) {
          return '<span class="learn-item-wrap">' + topicLink(m) +
            '<button type="button" class="btn btn-outline learn-remove" data-remove-bookmark="' + esc(m.hash) + '">Remove</button></span>';
        }).join('') + '</div>'
      : marks.length
        ? '<div class="pg-empty"><span class="pg-ico">🔎</span><h3>No bookmark matches your search</h3><p>Try a different topic or domain name.</p></div>'
        : '<div class="pg-empty"><span class="pg-ico">🔖</span><h3>No bookmarks yet</h3>' +
          '<p>Open any topic and tap <strong>🔖 Bookmark</strong> in the notes toolbar — it will appear here.</p>' +
          '<p><a class="btn btn-primary" href="#/tutorials">Browse Tutorials</a></p></div>';
    if (rl) rl.innerHTML = recent.length
      ? '<div class="learn-list">' + recent.map(topicLink).join('') + '</div>'
      : '<div class="pg-empty"><span class="pg-ico">🕘</span><h3>Nothing viewed yet</h3><p>Topics you open will appear here so you can jump back quickly.</p>' +
        '<p><a class="btn btn-primary" href="#/tutorials">Start Learning</a></p></div>';
    $$('[data-remove-bookmark]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var all = store('ccc_bookmarks', []);
        var idx = all.findIndex(function (m) { return m.hash === btn.dataset.removeBookmark; });
        if (idx === -1) return;
        lastRemoved = { item: all[idx], index: idx };
        all.splice(idx, 1);
        try { localStorage.setItem('ccc_bookmarks', JSON.stringify(all)); } catch (e) {}
        renderBookmarks(); renderContinue();
        toastAction('Bookmark removed', 'Undo', function () {
          var cur = store('ccc_bookmarks', []);
          cur.splice(Math.min(lastRemoved.index, cur.length), 0, lastRemoved.item);
          try { localStorage.setItem('ccc_bookmarks', JSON.stringify(cur)); } catch (e) {}
          renderBookmarks(); renderContinue(); toast('Bookmark restored 🔖');
        });
      });
    });
  }
  function toastAction(msg, label, fn) {
    var wrap = $('#toastWrap'); if (!wrap) { toast(msg); return; }
    var t = document.createElement('div'); t.className = 'toast';
    var span = document.createElement('span'); span.textContent = msg; t.appendChild(span);
    var b = document.createElement('button'); b.type = 'button'; b.className = 'toast-action'; b.textContent = label;
    b.addEventListener('click', function () { t.remove(); fn(); });
    t.appendChild(b); wrap.appendChild(t);
    setTimeout(function () { t.remove(); }, 6000);
  }

  /* ---------- contact form ---------- */
  function initContact() {
    var form = $('#contactForm'); if (!form) return;
    var copyBtn = $('#copyEmailBtn');
    if (copyBtn) copyBtn.addEventListener('click', function () {
      var done = function () { toast('📋 Email copied: rajendramohan7800@gmail.com'); };
      if (navigator.clipboard && navigator.clipboard.writeText)
        navigator.clipboard.writeText('rajendramohan7800@gmail.com').then(done, done);
      else done();
    });
    var subjectInput = $('#contactSubject');
    $$('#subjectChips button').forEach(function (chip) {
      chip.addEventListener('click', function () {
        $$('#subjectChips button').forEach(function (c) { c.classList.remove('active'); });
        chip.classList.add('active');
        if (!subjectInput.value.trim() || subjectInput.dataset.fromChip) {
          subjectInput.value = chip.dataset.subject; subjectInput.dataset.fromChip = '1';
        }
        subjectInput.focus();
      });
    });
    var msg = $('#contactMessage'), count = $('#charCount');
    if (msg && count) msg.addEventListener('input', function () {
      count.textContent = msg.value.length + ' / 2000';
    });
    function fieldError(inputId, errId, text) {
      var input = $(inputId), err = $(errId);
      if (input) input.classList.toggle('invalid', !!text);
      if (err) { err.textContent = text || ''; err.hidden = !text; }
      return !text;
    }
    ['contactName','contactEmail','contactSubject','contactMessage'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('input', function () { el.classList.remove('invalid'); });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = $('#contactName').value.trim();
      var email = $('#contactEmail').value.trim();
      var subject = subjectInput.value.trim();
      var message = msg.value.trim();
      var ok = true;
      ok = fieldError('#contactName', '#errName', name ? '' : 'Please enter your name.') && ok;
      ok = fieldError('#contactEmail', '#errEmail',
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Please enter a valid email address.') && ok;
      ok = fieldError('#contactSubject', '#errSubject', subject ? '' : 'Please enter a subject.') && ok;
      ok = fieldError('#contactMessage', '#errMessage',
        message.length >= 10 ? '' : 'Please write a message of at least 10 characters.') && ok;
      var err = $('#contactError'), success = $('#contactSuccess'), btn = $('#contactSubmit');
      if (!ok) { err.textContent = 'Please fix the highlighted fields above.'; err.hidden = false; return; }
      err.hidden = true; success.hidden = true;
      btn.disabled = true; btn.textContent = 'Sending… ⏳';
      fetch('https://formsubmit.co/ajax/rajendramohan7800@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          name: name, email: email, subject: subject, message: message,
          _subject: '[ClickCodeCrack] ' + subject, _template: 'table', _captcha: 'false'
        })
      }).then(function (res) {
        if (!res.ok) throw new Error('send failed');
        return res.json().catch(function () { return {}; });
      }).then(function () {
        success.hidden = false;
        toast('✅ Message sent! We will reply soon.');
        form.reset(); if (count) count.textContent = '0 / 2000';
        $$('#subjectChips button').forEach(function (c) { c.classList.remove('active'); });
      }).catch(function () {
        err.innerHTML = 'Message could not be sent right now. Please email us directly at ' +
          '<a href="mailto:rajendramohan7800@gmail.com?subject=' + encodeURIComponent('[ClickCodeCrack] ' + subject) +
          '&body=' + encodeURIComponent(message) + '">rajendramohan7800@gmail.com</a>.';
        err.hidden = false;
      }).then(function () {
        btn.disabled = false; btn.textContent = 'Send Message ➤';
      });
    });
  }

  /* ---------- about counters ---------- */
  function animateCounters() {
    $$('.pg-counter').forEach(function (el) {
      var target = parseFloat(el.dataset.target);
      if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) {
        el.textContent = target.toLocaleString('en-IN'); return;
      }
      var start = null, dur = 1400;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min(1, (ts - start) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString('en-IN');
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  /* ---------- FAQ search + category filter ---------- */
  var faqCat = 'All';
  function filterFaqs() {
    var input = $('#faqSearch');
    var q = input ? input.value.trim().toLowerCase() : '';
    var items = $$('#faqList .faq-item'), shown = 0;
    items.forEach(function (item) {
      var match = (faqCat === 'All' || item.dataset.cat === faqCat) &&
        (!q || (item.dataset.search || '').indexOf(q) > -1);
      item.hidden = !match;
      if (match) shown++;
    });
    var count = $('#faqCount');
    if (count) count.textContent = shown + ' of ' + items.length + ' questions' +
      (faqCat !== 'All' ? ' in ' + faqCat : '') + (q ? ' matching “' + input.value.trim() + '”' : '');
    var empty = $('#faqEmpty'); if (empty) empty.hidden = shown !== 0;
    var clear = $('#faqSearchClear'); if (clear) clear.hidden = !q;
  }
  function initFaq() {
    var input = $('#faqSearch'); if (!input) return;
    input.addEventListener('input', filterFaqs);
    var clear = $('#faqSearchClear');
    if (clear) clear.addEventListener('click', function () { input.value = ''; filterFaqs(); input.focus(); });
    $$('#faqChips button').forEach(function (chip) {
      chip.addEventListener('click', function () {
        $$('#faqChips button').forEach(function (c) { c.classList.remove('active'); });
        chip.classList.add('active'); faqCat = chip.dataset.faqCat; filterFaqs();
      });
    });
    var reset = $('#faqReset');
    if (reset) reset.addEventListener('click', function () {
      input.value = ''; faqCat = 'All';
      $$('#faqChips button').forEach(function (c) { c.classList.toggle('active', c.dataset.faqCat === 'All'); });
      filterFaqs();
    });
    filterFaqs();
  }

  /* ---------- legal pages: TOC, print, download ---------- */
  function initLegal() {
    $$('[data-legal-target]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var sec = document.getElementById(btn.dataset.legalTarget);
        if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        var nav = btn.closest('.pg-toc');
        if (nav) $$('button', nav).forEach(function (b) { b.classList.toggle('active', b === btn); });
      });
    });
    $$('[data-legal-print]').forEach(function (btn) {
      btn.addEventListener('click', function () { window.print(); });
    });
    $$('[data-legal-download]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var page = btn.closest('.page-view');
        var text = page ? page.innerText.replace(/\n{3,}/g, '\n\n') : '';
        var blob = new Blob(['ClickCodeCrack — ' + btn.dataset.legalDownload + '\n\n' + text],
          { type: 'text/plain;charset=utf-8' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'clickcodecrack-' + btn.dataset.legalDownload.toLowerCase().replace(/\s+/g, '-') + '.txt';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
        toast('⬇️ Downloaded');
      });
    });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var btn = $('[data-legal-target="' + entry.target.id + '"]');
          if (!btn) return;
          var nav = btn.closest('.pg-toc');
          if (nav) $$('button', nav).forEach(function (b) { b.classList.toggle('active', b === btn); });
        });
      }, { rootMargin: '-30% 0px -60% 0px' });
      $$('.pg-legal-sec').forEach(function (sec) { io.observe(sec); });
    }
  }

  /* ---------- bookmarks tools ---------- */
  function initBookmarkTools() {
    var search = $('#bookmarkSearch'), sort = $('#bookmarkSort');
    if (search) search.addEventListener('input', function () {
      bookmarkQuery = search.value.trim().toLowerCase(); renderBookmarks();
    });
    if (sort) sort.addEventListener('change', function () {
      bookmarkSortMode = sort.value; renderBookmarks();
    });
  }

  /* ---------- keyboard shortcuts ---------- */
  function initShortcuts() {
    document.addEventListener('keydown', function (e) {
      var tag = (e.target && e.target.tagName) || '';
      var typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target.isContentEditable;
      if (e.key === '/' && !typing) {
        e.preventDefault();
        var input = ($('#faqSearch') && !$('#faq').hidden) ? $('#faqSearch') : $('#tutorialSearch') && !$('#tutorials').hidden ? $('#tutorialSearch')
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
    initFaq();
    initLegal();
    initBookmarkTools();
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
