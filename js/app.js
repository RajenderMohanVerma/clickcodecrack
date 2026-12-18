/* ClickCodeCrack — app logic.
   Demo mode (no database): auth/enrollments/wishlist/progress in localStorage.
   Server mode (DATABASE_URL set on Vercel): /api/auth + /api/enrollments. */
(function () {
  'use strict';
  var DATA = window.CCC_DATA;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var inr = function (n) { return '₹' + Number(n).toLocaleString('en-IN'); };
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };

  var state = {
    user: null,            // {name, email}
    serverMode: false,
    enrolled: {},          // courseId -> {progress: [moduleIndex,...], enrolledAt}
    wishlist: store.get('ccc_wishlist', []),
    pendingAction: null,   // function to run after login
    filters: { q: '', cat: 'all', level: 'all', type: 'all', sort: 'popular' }
  };

  var catById = {};
  DATA.categories.forEach(function (c) { catById[c.id] = c; });
  var courseById = {};
  DATA.courses.forEach(function (c) { courseById[c.id] = c; });

  /* ---------------- Toast ---------------- */
  function toast(msg, kind) {
    var wrap = $('#toastWrap');
    var el = document.createElement('div');
    el.className = 'toast' + (kind ? ' ' + kind : '');
    el.innerHTML = '<span>' + (kind === 'error' ? '⚠️' : kind === 'warn' ? '💡' : '✅') + '</span><span>' + esc(msg) + '</span>';
    wrap.appendChild(el);
    setTimeout(function () { el.classList.add('leaving'); setTimeout(function () { el.remove(); }, 360); }, 4200);
  }

  /* ---------------- Ripple ---------------- */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.btn');
    if (!btn || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var rect = btn.getBoundingClientRect();
    var size = Math.max(rect.width, rect.height);
    var ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
    btn.appendChild(ripple);
    setTimeout(function () { ripple.remove(); }, 600);
  });

  /* ---------------- Stars / formatting ---------------- */
  function stars(rating) {
    var full = Math.round(rating);
    var out = '';
    for (var i = 1; i <= 5; i++) out += i <= full ? '★' : '☆';
    return '<span class="stars" aria-hidden="true">' + out + '</span>';
  }
  function interestedFmt(n) { return n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k+' : String(n); }
  function discount(c) { return Math.round((1 - c.price / c.mrp) * 100); }

  /* ---------------- Course cards ---------------- */
  function courseCard(c, i) {
    var cat = catById[c.cat];
    var wished = state.wishlist.indexOf(c.id) > -1;
    var enrolled = !!state.enrolled[c.id];
    return '<article class="course-card" data-course="' + c.id + '" tabindex="0" role="button" ' +
      'aria-label="View Course: ' + esc(c.title) + '" style="--hue:' + cat.hue + ';animation-delay:' + Math.min(i * 60, 420) + 'ms">' +
      '<div class="course-thumb">' +
        '<div class="thumb-top"><span class="type-badge' + (c.type === 'Live' ? ' live' : '') + '">' +
          (c.type === 'Live' ? 'Live Course' : 'Self-Paced') + '</span>' +
          '<button type="button" class="wishlist-btn' + (wished ? ' active' : '') + '" data-wishlist="' + c.id + '" ' +
          'aria-label="' + (wished ? 'Remove from Wishlist' : 'Add to Wishlist') + ': ' + esc(c.title) + '">' +
          (wished ? '❤️' : '🤍') + '</button></div>' +
        '<span class="thumb-cat">' + cat.icon + ' ' + esc(cat.name) + '</span>' +
        (c.type === 'Live' && c.seats ? '<span class="seats-badge">⏳ Only ' + c.seats + ' Seats Left</span>' : '') +
      '</div>' +
      '<div class="course-body">' +
        '<h3 class="course-title">' + esc(c.title) + '</h3>' +
        '<div class="course-meta"><span class="rating">' + c.rating.toFixed(1) + ' ' + stars(c.rating) + '</span>' +
        '<span>(' + c.reviews.toLocaleString('en-IN') + ' reviews)</span></div>' +
        '<div class="course-meta"><span>👥 ' + interestedFmt(c.interested) + ' interested</span>' +
        '<span>🕒 ' + esc(c.duration) + '</span><span>🎬 ' + c.lessons + ' Lessons</span></div>' +
        '<span class="course-level">Level: ' + esc(c.level) + '</span>' +
        '<div class="course-price"><span class="price-now">' + inr(c.price) + '</span>' +
        '<span class="price-mrp">' + inr(c.mrp) + '</span><span class="price-off">' + discount(c) + '% OFF</span></div>' +
        '<div class="course-actions">' +
          '<button type="button" class="btn btn-outline" data-view="' + c.id + '">View Details</button>' +
          (enrolled
            ? '<button type="button" class="btn btn-primary" data-continue="' + c.id + '">Continue ▶</button>'
            : '<button type="button" class="btn btn-primary" data-enroll="' + c.id + '">Enroll Now</button>') +
        '</div>' +
        (enrolled ? '<span class="enrolled-tag">✅ Enrolled — progress saved in Dashboard</span>' : '') +
      '</div></article>';
  }

  function renderGrid(el, courses) {
    if (!el) return;
    el.innerHTML = courses.map(courseCard).join('');
  }

  function renderSections() {
    renderGrid($('#popularGrid'), DATA.courses.filter(function (c) { return c.popular; }).slice(0, 8));
    renderGrid($('#liveGrid'), DATA.courses.filter(function (c) { return c.type === 'Live'; }).slice(0, 8));
    renderGrid($('#selfPacedGrid'), DATA.courses.filter(function (c) { return c.type === 'Self-Paced'; }));
    renderAllCourses();
    renderWishlistGrid();
  }

  function filteredCourses() {
    var f = state.filters;
    var list = DATA.courses.filter(function (c) {
      if (f.cat !== 'all' && c.cat !== f.cat) return false;
      if (f.level !== 'all' && c.level !== f.level) return false;
      if (f.type !== 'all' && c.type !== f.type) return false;
      if (f.q) {
        var hay = (c.title + ' ' + catById[c.cat].name + ' ' + c.instructor + ' ' + c.desc + ' ' + c.learn.join(' ')).toLowerCase();
        if (hay.indexOf(f.q.toLowerCase()) === -1) return false;
      }
      return true;
    });
    if (f.sort === 'rating') list.sort(function (a, b) { return b.rating - a.rating; });
    else if (f.sort === 'price-low') list.sort(function (a, b) { return a.price - b.price; });
    else if (f.sort === 'price-high') list.sort(function (a, b) { return b.price - a.price; });
    else list.sort(function (a, b) { return b.interested - a.interested; });
    return list;
  }

  function renderAllCourses() {
    var list = filteredCourses();
    renderGrid($('#allCoursesGrid'), list);
    $('#emptyState').hidden = list.length > 0;
    $('#resultCount').textContent = list.length + (list.length === 1 ? ' course' : ' courses') + ' found' +
      (state.filters.cat !== 'all' ? ' in ' + catById[state.filters.cat].name : '');
  }

  /* ---------------- Categories / marquee / mentors / FAQ / testimonials ---------------- */
  function renderCategories() {
    $('#categoryGrid').innerHTML = DATA.categories.map(function (cat) {
      var count = DATA.courses.filter(function (c) { return c.cat === cat.id; }).length;
      return '<button type="button" class="category-card" data-category="' + cat.id + '" style="--hue:' + cat.hue + '" ' +
        'aria-label="Browse ' + esc(cat.name) + ' Courses">' +
        '<span class="category-icon">' + cat.icon + '</span><h3>' + esc(cat.name) + '</h3>' +
        '<p>' + esc(cat.tagline) + '</p><span class="category-count">' + count + ' Courses</span></button>';
    }).join('');
    var sel = $('#filterCategory');
    DATA.categories.forEach(function (cat) {
      var opt = document.createElement('option');
      opt.value = cat.id; opt.textContent = cat.name;
      sel.appendChild(opt);
    });
  }

  function renderMarquee() {
    var items = DATA.skills.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('');
    $('#skillsMarquee').innerHTML = items + items; // duplicated for seamless loop
  }

  function renderMentors() {
    $('#mentorGrid').innerHTML = DATA.mentors.map(function (m) {
      return '<article class="mentor-card reveal"><div class="mentor-avatar" style="--hue:' + m.hue + '">' + esc(m.initial) + '</div>' +
        '<h3>' + esc(m.name) + '</h3><p class="mentor-role">' + esc(m.role) + '</p><small>' + esc(m.detail) + '</small></article>';
    }).join('');
  }

  function renderFaqs() {
    $('#faqList').innerHTML = DATA.faqs.map(function (f, i) {
      return '<div class="faq-item"><button type="button" class="faq-q" aria-expanded="false" data-faq="' + i + '">' +
        '<span>' + esc(f.q) + '</span><span class="faq-icon">+</span></button>' +
        '<div class="faq-a"><p>' + esc(f.a) + '</p></div></div>';
    }).join('');
    $$('.faq-q').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.parentElement;
        var answer = $('.faq-a', item);
        var open = item.classList.contains('open');
        $$('.faq-item.open').forEach(function (it) {
          it.classList.remove('open');
          $('.faq-a', it).style.maxHeight = '0px';
          $('.faq-q', it).setAttribute('aria-expanded', 'false');
        });
        if (!open) {
          item.classList.add('open');
          answer.style.maxHeight = answer.scrollHeight + 'px';
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  var testiIndex = 0, testiTimer = null;
  function renderTestimonials() {
    $('#testimonialTrack').innerHTML = DATA.testimonials.map(function (t) {
      var st = '';
      for (var i = 1; i <= 5; i++) st += i <= t.stars ? '★' : '☆';
      return '<article class="testimonial-card"><div class="testimonial-stars" aria-label="' + t.stars + ' out of 5 stars">' + st + '</div>' +
        '<blockquote>“' + esc(t.text) + '”</blockquote>' +
        '<div class="t-name">' + esc(t.name) + '</div><div class="t-meta">' + esc(t.meta) + '</div>' +
        '<span class="t-course">📚 ' + esc(t.course) + '</span></article>';
    }).join('');
    $('#testimonialDots').innerHTML = DATA.testimonials.map(function (_, i) {
      return '<button type="button" data-dot="' + i + '" aria-label="Go to Testimonial ' + (i + 1) + '"></button>';
    }).join('');
    $$('#testimonialDots button').forEach(function (d) {
      d.addEventListener('click', function () { goTestimonial(Number(d.dataset.dot)); restartTestiTimer(); });
    });
    goTestimonial(0);
    restartTestiTimer();
    // Touch swipe
    var startX = null;
    var viewport = $('.testimonial-viewport');
    viewport.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
    viewport.addEventListener('touchend', function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 45) { goTestimonial(testiIndex + (dx < 0 ? 1 : -1)); restartTestiTimer(); }
      startX = null;
    }, { passive: true });
  }
  function goTestimonial(i) {
    var n = DATA.testimonials.length;
    testiIndex = ((i % n) + n) % n;
    $('#testimonialTrack').style.transform = 'translateX(-' + testiIndex * 100 + '%)';
    $$('#testimonialDots button').forEach(function (d, di) { d.classList.toggle('active', di === testiIndex); });
  }
  function restartTestiTimer() {
    clearInterval(testiTimer);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    testiTimer = setInterval(function () { goTestimonial(testiIndex + 1); }, 5000);
  }

  /* ---------------- Course detail modal ---------------- */
  var lastFocus = null;
  function openModal(id) {
    lastFocus = document.activeElement;
    var m = $(id);
    m.hidden = false;
    document.body.style.overflow = 'hidden';
    var focusable = $('button, input, select, [tabindex]', m);
    if (focusable) setTimeout(function () { focusable.focus(); }, 60);
  }
  function closeModal(m) {
    m.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $$('.modal-overlay').forEach(function (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay || e.target.closest('[data-close]')) closeModal(overlay);
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') $$('.modal-overlay:not([hidden])').forEach(closeModal);
  });

  function progressPct(course) {
    var e = state.enrolled[course.id];
    if (!e) return 0;
    return Math.round((e.progress.length / course.modules.length) * 100);
  }

  function openCourse(id) {
    var c = courseById[id];
    if (!c) return;
    var cat = catById[c.cat];
    var enrolled = !!state.enrolled[c.id];
    var pct = progressPct(c);
    var initials = c.instructor.split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2).toUpperCase();
    $('#courseModalBody').innerHTML =
      '<div class="course-detail-hero" style="--hue:' + cat.hue + '">' +
        '<span class="type-badge' + (c.type === 'Live' ? ' live' : '') + '">' + (c.type === 'Live' ? 'Live Course' : 'Self-Paced Course') + '</span>' +
        '<h2 id="courseModalTitle">' + esc(c.title) + '</h2><p>' + esc(c.desc) + '</p></div>' +
      '<div class="detail-body">' +
        '<div class="detail-meta">' +
          '<span class="rating">★ ' + c.rating.toFixed(1) + ' (' + c.reviews.toLocaleString('en-IN') + ' reviews)</span>' +
          '<span>👥 ' + interestedFmt(c.interested) + ' interested</span>' +
          '<span>🕒 ' + esc(c.duration) + '</span><span>🎬 ' + c.lessons + ' Lessons</span>' +
          '<span>📊 Level: ' + esc(c.level) + '</span>' +
          (c.type === 'Live' && c.seats ? '<span>⏳ Only ' + c.seats + ' Seats Left</span>' : '<span>♾️ Lifetime Access</span>') +
        '</div>' +
        (enrolled ? '<p class="progress-note">✅ You are enrolled · ' + pct + '% complete — Dashboard me lessons complete mark karo.</p>' +
          '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' : '') +
        '<h3>What You Will Learn</h3><ul class="learn-grid">' +
          c.learn.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul>' +
        '<h3>Course Curriculum</h3><div class="module-list">' +
          c.modules.map(function (m, i) {
            var done = enrolled && state.enrolled[c.id].progress.indexOf(i) > -1;
            return '<div class="module-item"><span class="module-num">' + (done ? '✓' : i + 1) + '</span>' +
              '<span><strong>Module ' + (i + 1) + ': ' + esc(m) + '</strong>' +
              '<small>' + (done ? 'Completed ✅' : 'Concepts + Practice Questions + Assignment') + '</small></span></div>';
          }).join('') + '</div>' +
        '<h3>Course Outcomes</h3><ul class="learn-grid">' +
          c.outcomes.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul>' +
        '<h3>Your Instructor</h3><div class="instructor-box">' +
          '<div class="mentor-avatar" style="--hue:' + cat.hue + '">' + esc(initials) + '</div>' +
          '<div><h4>' + esc(c.instructor) + '</h4><p>' + esc(c.role) + '</p></div></div>' +
      '</div>' +
      '<div class="detail-enroll"><div class="course-price"><span class="price-now">' + inr(c.price) + '</span>' +
        '<span class="price-mrp">' + inr(c.mrp) + '</span><span class="price-off">' + discount(c) + '% OFF</span></div>' +
        (enrolled
          ? '<button type="button" class="btn btn-primary btn-lg" data-continue="' + c.id + '">Continue Learning ▶</button>'
          : '<button type="button" class="btn btn-primary btn-lg" data-enroll="' + c.id + '">Enroll Now — ' + inr(c.price) + '</button>') +
      '</div>';
    openModal('#courseModal');
  }

  /* ---------------- Wishlist ---------------- */
  function toggleWishlist(id) {
    var idx = state.wishlist.indexOf(id);
    if (idx > -1) {
      state.wishlist.splice(idx, 1);
      toast('Wishlist se remove kar diya: ' + courseById[id].title, 'warn');
    } else {
      state.wishlist.push(id);
      toast('Wishlist me add ho gaya ❤️ ' + courseById[id].title);
    }
    store.set('ccc_wishlist', state.wishlist);
    renderSections();
    renderDashboard();
  }
  function renderWishlistGrid() {
    var grid = $('#dashWishlist');
    if (!grid) return;
    var list = state.wishlist.map(function (id) { return courseById[id]; }).filter(Boolean);
    grid.innerHTML = list.length ? list.map(courseCard).join('')
      : '<div class="dash-empty">❤️ Wishlist khaali hai.<br><a class="btn btn-primary" href="#courses">Courses Explore Karo</a></div>';
  }

  /* ---------------- Auth (demo + server) ---------------- */
  async function hashPassword(password, salt) {
    var text = salt + '::' + password;
    try {
      var buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
      return Array.prototype.map.call(new Uint8Array(buf), function (b) {
        return b.toString(16).padStart(2, '0');
      }).join('');
    } catch (e) {
      var h = 5381;
      for (var i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) >>> 0;
      return 'fallback-' + h.toString(16);
    }
  }

  function saveLocalEnrollments() {
    if (!state.user) return;
    var all = store.get('ccc_enrollments', {});
    all[state.user.email] = state.enrolled;
    store.set('ccc_enrollments', all);
  }
  function loadLocalEnrollments() {
    var all = store.get('ccc_enrollments', {});
    state.enrolled = (state.user && all[state.user.email]) || {};
  }

  async function api(path, options) {
    var res = await fetch(path, Object.assign({
      headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin'
    }, options || {}));
    var data = await res.json().catch(function () { return {}; });
    if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
    return data;
  }

  async function detectServerMode() {
    try {
      var health = await api('/api/health');
      state.serverMode = !!health.database;
      if (state.serverMode) {
        $('#modeNote').textContent = 'Connected mode: your account is saved securely on the server.';
        $('#authNote').textContent = 'Your account is saved securely on the server.';
        try {
          var me = await api('/api/auth?action=me');
          if (me.user) { state.user = me.user; await loadServerEnrollments(); }
        } catch (e) { /* not logged in */ }
      }
    } catch (e) { state.serverMode = false; }
    if (!state.serverMode) {
      var session = store.get('ccc_session', null);
      if (session && session.email) { state.user = session; loadLocalEnrollments(); }
    }
    updateAuthUI();
    renderSections();
    renderDashboard();
  }

  async function loadServerEnrollments() {
    try {
      var data = await api('/api/enrollments');
      state.enrolled = {};
      (data.enrollments || []).forEach(function (e) {
        state.enrolled[e.course_id] = { progress: e.progress || [], enrolledAt: e.created_at };
      });
    } catch (e) { state.enrolled = {}; }
  }

  var authMode = 'login';
  function setAuthMode(mode) {
    authMode = mode;
    $('#tabLogin').classList.toggle('active', mode === 'login');
    $('#tabRegister').classList.toggle('active', mode === 'register');
    $('#tabLogin').setAttribute('aria-selected', mode === 'login');
    $('#tabRegister').setAttribute('aria-selected', mode === 'register');
    $('#nameField').hidden = mode === 'login';
    $('#authTitle').textContent = mode === 'login' ? 'Welcome Back 👋' : 'Create Your Account 🚀';
    $('#authSubtitle').textContent = mode === 'login'
      ? 'Login karke apni learning continue karo.'
      : 'Free account banao aur courses enroll karo.';
    $('#authSubmit').textContent = mode === 'login' ? 'Login' : 'Create Account';
    $('#authPassword').autocomplete = mode === 'login' ? 'current-password' : 'new-password';
    $('#authError').hidden = true;
  }
  function openAuth(mode) { setAuthMode(mode || 'login'); openModal('#authModal'); }

  function authError(msg) {
    var el = $('#authError');
    el.textContent = msg;
    el.hidden = false;
  }

  async function handleAuthSubmit(e) {
    e.preventDefault();
    var name = $('#authName').value.trim();
    var email = $('#authEmail').value.trim().toLowerCase();
    var password = $('#authPassword').value;
    if (authMode === 'register' && name.length < 2) return authError('Please enter your full name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return authError('Please enter a valid email address.');
    if (password.length < 6) return authError('Password must be at least 6 characters.');

    var submit = $('#authSubmit');
    submit.disabled = true;
    submit.textContent = 'Please wait…';
    try {
      if (state.serverMode) {
        var data = await api('/api/auth?action=' + authMode, {
          method: 'POST', body: JSON.stringify({ name: name, email: email, password: password })
        });
        state.user = data.user;
        await loadServerEnrollments();
      } else {
        var users = store.get('ccc_users', {});
        if (authMode === 'register') {
          if (users[email]) throw new Error('This email is already registered. Please login.');
          var salt = Math.random().toString(36).slice(2, 10);
          users[email] = { name: name, salt: salt, hash: await hashPassword(password, salt) };
          store.set('ccc_users', users);
          state.user = { name: name, email: email };
        } else {
          var u = users[email];
          if (!u) throw new Error('No account found with this email. Please register first.');
          var hash = await hashPassword(password, u.salt);
          if (hash !== u.hash) throw new Error('Wrong password. Please try again.');
          state.user = { name: u.name, email: email };
        }
        store.set('ccc_session', state.user);
        loadLocalEnrollments();
      }
      closeModal($('#authModal'));
      updateAuthUI();
      renderSections();
      renderDashboard();
      toast((authMode === 'register' ? 'Account ban gaya! Welcome, ' : 'Welcome back, ') + state.user.name.split(' ')[0] + ' 🎉');
      if (state.pendingAction) {
        var action = state.pendingAction;
        state.pendingAction = null;
        setTimeout(action, 350);
      }
    } catch (err) {
      authError(err.message);
    } finally {
      submit.disabled = false;
      submit.textContent = authMode === 'login' ? 'Login' : 'Create Account';
    }
  }

  async function logout() {
    if (state.serverMode) { try { await api('/api/auth?action=logout', { method: 'POST' }); } catch (e) {} }
    state.user = null;
    state.enrolled = {};
    store.del('ccc_session');
    updateAuthUI();
    renderSections();
    renderDashboard();
    $('#dashboard').hidden = true;
    toast('Logout ho gaya. Phir milenge! 👋', 'warn');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateAuthUI() {
    var loggedIn = !!state.user;
    $('#authArea').hidden = loggedIn;
    $('#profileWrap').hidden = !loggedIn;
    $('#drawerDashboard').hidden = !loggedIn;
    if (loggedIn) {
      $('#avatarInitial').textContent = state.user.name.trim()[0].toUpperCase();
      $('#profileName').textContent = state.user.name;
      $('#profileEmail').textContent = state.user.email;
    }
  }

  function requireLogin(action, message) {
    if (state.user) { action(); return; }
    state.pendingAction = action;
    toast(message || 'Pehle login karo, phir ye step complete hoga.', 'warn');
    openAuth('login');
  }

  /* ---------------- Enroll + progress ---------------- */
  async function enroll(courseId) {
    var c = courseById[courseId];
    if (state.enrolled[courseId]) { goDashboard(); return; }
    if (state.serverMode) {
      try {
        await api('/api/enrollments', { method: 'POST', body: JSON.stringify({ courseId: courseId }) });
      } catch (err) { toast(err.message, 'error'); return; }
    }
    state.enrolled[courseId] = { progress: [], enrolledAt: new Date().toISOString() };
    if (!state.serverMode) saveLocalEnrollments();
    renderSections();
    renderDashboard();
    if (!$('#courseModal').hidden) openCourse(courseId);
    toast('Enroll ho gaya 🎉 ' + c.title + ' — Dashboard me progress track karo.');
  }

  async function toggleLesson(courseId, moduleIndex, done) {
    var entry = state.enrolled[courseId];
    if (!entry) return;
    var idx = entry.progress.indexOf(moduleIndex);
    if (done && idx === -1) entry.progress.push(moduleIndex);
    if (!done && idx > -1) entry.progress.splice(idx, 1);
    entry.progress.sort(function (a, b) { return a - b; });
    if (state.serverMode) {
      try {
        await api('/api/enrollments', {
          method: 'PUT', body: JSON.stringify({ courseId: courseId, progress: entry.progress })
        });
      } catch (err) { toast('Progress save nahi hua: ' + err.message, 'error'); }
    } else {
      saveLocalEnrollments();
    }
    var c = courseById[courseId];
    if (entry.progress.length === c.modules.length) {
      toast('Course complete! 🏆 Certificate ke liye eligible ho gaye: ' + c.title);
    }
    renderDashboard();
    renderSections();
  }

  /* ---------------- Dashboard ---------------- */
  function renderDashboard() {
    var dash = $('#dashboard');
    if (!state.user) { dash.hidden = true; return; }
    var enrolledIds = Object.keys(state.enrolled);
    var completed = enrolledIds.filter(function (id) {
      return courseById[id] && state.enrolled[id].progress.length === courseById[id].modules.length;
    }).length;
    var logic = store.get('ccc_logic', { streak: 0 });
    $('#dashboardWelcome').textContent = 'Welcome back, ' + state.user.name.split(' ')[0] + '! Apni progress yahan dekho aur seekhna continue karo.';
    $('#dashStats').innerHTML =
      stat(enrolledIds.length, 'Enrolled Courses') +
      stat(completed, 'Completed Courses') +
      stat(state.wishlist.length, 'Wishlist Courses') +
      stat('🔥 ' + (logic.streak || 0), 'LogicLagao Streak');
    var grid = $('#dashEnrolled');
    if (!enrolledIds.length) {
      grid.innerHTML = '<div class="dash-empty">📚 Abhi koi course enroll nahi kiya.<br>' +
        '<a class="btn btn-primary" href="#courses">Pehla Course Choose Karo</a></div>';
    } else {
      grid.innerHTML = enrolledIds.map(function (id) {
        var c = courseById[id];
        if (!c) return '';
        var pct = progressPct(c);
        return '<article class="dash-course"><h4>' + esc(c.title) + '</h4>' +
          '<span class="course-level">' + catById[c.cat].icon + ' ' + esc(catById[c.cat].name) + ' · ' + esc(c.type) + '</span>' +
          '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
          '<span class="progress-label">' + pct + '% complete · ' + state.enrolled[id].progress.length + '/' + c.modules.length + ' modules</span>' +
          '<div class="lesson-list">' + c.modules.map(function (m, i) {
            var done = state.enrolled[id].progress.indexOf(i) > -1;
            return '<label class="lesson-item' + (done ? ' done' : '') + '">' +
              '<input type="checkbox" data-lesson="' + id + ':' + i + '"' + (done ? ' checked' : '') + '>' +
              '<span>Module ' + (i + 1) + ': ' + esc(m) + '</span></label>';
          }).join('') + '</div>' +
          '<button type="button" class="btn btn-outline" data-view="' + id + '">Course Details Dekho</button></article>';
      }).join('');
      $$('#dashEnrolled input[data-lesson]').forEach(function (box) {
        box.addEventListener('change', function () {
          var parts = box.dataset.lesson.split(':');
          toggleLesson(parts[0], Number(parts[1]), box.checked);
        });
      });
    }
    renderWishlistGrid();
    function stat(num, lbl) {
      return '<div class="dash-stat"><div class="num">' + num + '</div><div class="lbl">' + lbl + '</div></div>';
    }
  }

  function goDashboard() {
    requireLogin(function () {
      renderDashboard();
      $('#dashboard').hidden = false;
      $('#dashboard').scrollIntoView({ behavior: 'smooth' });
    }, 'Dashboard dekhne ke liye pehle login karo.');
  }

  /* ---------------- LogicLagao ---------------- */
  var logicState = { index: 0, answered: false, practice: false, timer: null, seconds: 60 };
  function todayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function dailyIndex() {
    var now = new Date();
    var dayNumber = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
    return dayNumber % DATA.logicQuestions.length;
  }
  function renderStreak() {
    var logic = store.get('ccc_logic', { streak: 0, lastDate: null });
    $('#streakCount').textContent = (logic.streak || 0) + ' Day Streak';
    $('#streakHint').textContent = logic.lastDate === todayKey()
      ? 'Aaj ka challenge complete ✅ Kal phir aana!'
      : 'Aaj ka question solve karke streak badhao';
  }
  function startLogicTimer() {
    clearInterval(logicState.timer);
    logicState.seconds = 60;
    var el = $('#logicTimer');
    el.textContent = '⏱ 60s';
    el.classList.remove('low');
    logicState.timer = setInterval(function () {
      logicState.seconds--;
      if (logicState.seconds <= 0) {
        clearInterval(logicState.timer);
        el.textContent = '⏱ Time Up';
        el.classList.add('low');
        if (!logicState.answered) toast('Time up! Koi baat nahi — araam se soch kar answer do. ⏰', 'warn');
        return;
      }
      el.textContent = '⏱ ' + logicState.seconds + 's';
      el.classList.toggle('low', logicState.seconds <= 10);
    }, 1000);
  }
  function renderLogic(index, practice) {
    logicState.index = index;
    logicState.practice = !!practice;
    logicState.answered = false;
    var q = DATA.logicQuestions[index];
    var logic = store.get('ccc_logic', { answered: {} });
    var already = !practice && logic.answered && logic.answered[todayKey()] !== undefined;
    $('#logicTopic').textContent = '🧩 ' + q.topic;
    $('#logicDate').textContent = practice
      ? 'Practice Question · Streak par asar nahi padega'
      : 'Aaj ka Challenge · ' + new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });
    $('#logicQuestion').textContent = q.q;
    $('#logicFeedback').hidden = true;
    $('#logicNextBtn').hidden = true;
    $('#logicHintBtn').hidden = false;
    var letters = ['A', 'B', 'C', 'D'];
    $('#logicOptions').innerHTML = q.options.map(function (opt, i) {
      return '<button type="button" class="logic-option" data-option="' + i + '">' +
        '<span class="opt-letter">' + letters[i] + '</span><span>' + esc(opt) + '</span></button>';
    }).join('');
    $$('#logicOptions .logic-option').forEach(function (btn) {
      btn.addEventListener('click', function () { answerLogic(Number(btn.dataset.option)); });
    });
    if (already) {
      answerLogic(logic.answered[todayKey()], true);
    } else {
      startLogicTimer();
    }
    renderStreak();
  }
  function answerLogic(choice, restoring) {
    if (logicState.answered && !restoring) return;
    logicState.answered = true;
    clearInterval(logicState.timer);
    var q = DATA.logicQuestions[logicState.index];
    var correct = choice === q.answer;
    $$('#logicOptions .logic-option').forEach(function (btn, i) {
      btn.disabled = true;
      if (i === q.answer) btn.classList.add('correct');
      else if (i === choice) btn.classList.add('wrong');
    });
    var fb = $('#logicFeedback');
    fb.hidden = false;
    fb.className = 'logic-feedback ' + (correct ? 'good' : 'bad');
    fb.innerHTML = '<strong>' + (correct ? '🎉 Sahi Jawab! Logic lag gaya!' : '❌ Galat Jawab — koi baat nahi, seekho!') + '</strong>' +
      esc(q.explain);
    $('#logicHintBtn').hidden = true;
    $('#logicNextBtn').hidden = false;
    if (!logicState.practice && !restoring) {
      var logic = store.get('ccc_logic', { streak: 0, lastDate: null, answered: {} });
      logic.answered = logic.answered || {};
      if (logic.answered[todayKey()] === undefined) {
        var yesterday = new Date(Date.now() - 86400000);
        var yKey = yesterday.getFullYear() + '-' + String(yesterday.getMonth() + 1).padStart(2, '0') + '-' + String(yesterday.getDate()).padStart(2, '0');
        logic.streak = logic.lastDate === yKey ? (logic.streak || 0) + 1 : 1;
        logic.lastDate = todayKey();
        logic.answered[todayKey()] = choice;
        store.set('ccc_logic', logic);
        toast(correct ? 'Streak badh gaya 🔥 ' + logic.streak + ' din!' : 'Streak safe hai 🔥 Kal phir try karna!');
      }
    }
    renderStreak();
    if (state.user) renderDashboard();
  }

  /* ---------------- Filters & search ---------------- */
  function applyFiltersFromUI(scroll) {
    state.filters.q = $('#filterSearch').value.trim();
    state.filters.cat = $('#filterCategory').value;
    state.filters.level = $('#filterLevel').value;
    state.filters.type = $('#filterType').value;
    state.filters.sort = $('#filterSort').value;
    renderAllCourses();
    if (scroll) $('#courses').scrollIntoView({ behavior: 'smooth' });
  }
  function resetFilters() {
    $('#filterSearch').value = '';
    $('#heroSearchInput').value = '';
    $('#filterCategory').value = 'all';
    $('#filterLevel').value = 'all';
    $('#filterType').value = 'all';
    $('#filterSort').value = 'popular';
    applyFiltersFromUI(false);
  }
  function setCategoryFilter(catId) {
    $('#filterCategory').value = catId;
    applyFiltersFromUI(true);
    toast(catById[catId].icon + ' ' + catById[catId].name + ' courses dikha rahe hain.');
  }

  /* ---------------- Global click delegation ---------------- */
  document.addEventListener('click', function (e) {
    var wishlistBtn = e.target.closest('[data-wishlist]');
    if (wishlistBtn) { e.stopPropagation(); toggleWishlist(wishlistBtn.dataset.wishlist); return; }
    var enrollBtn = e.target.closest('[data-enroll]');
    if (enrollBtn) {
      e.stopPropagation();
      var cid = enrollBtn.dataset.enroll;
      requireLogin(function () { enroll(cid); }, 'Enroll karne ke liye pehle login karo — phir enrollment auto-complete hoga.');
      return;
    }
    var continueBtn = e.target.closest('[data-continue]');
    if (continueBtn) {
      e.stopPropagation();
      closeModal($('#courseModal'));
      goDashboard();
      return;
    }
    var viewBtn = e.target.closest('[data-view]');
    if (viewBtn) { e.stopPropagation(); openCourse(viewBtn.dataset.view); return; }
    var catCard = e.target.closest('[data-category]');
    if (catCard) { setCategoryFilter(catCard.dataset.category); return; }
    var card = e.target.closest('.course-card[data-course]');
    if (card) { openCourse(card.dataset.course); }
  });
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('course-card')) {
      e.preventDefault();
      openCourse(e.target.dataset.course);
    }
  });

  /* ---------------- Header / nav / theme ---------------- */
  function initHeader() {
    var header = $('#siteHeader');
    var backTop = $('#backToTop');
    window.addEventListener('scroll', function () {
      header.classList.toggle('scrolled', window.scrollY > 12);
      backTop.hidden = window.scrollY < 600;
      // Bottom nav active state
      var sections = [['home', '#home'], ['courses', '#courses'], ['logic', '#logiclagao'], ['dashboard', '#dashboard']];
      var current = 'home';
      sections.forEach(function (s) {
        var el = $(s[1]);
        if (el && !el.hidden && el.getBoundingClientRect().top <= window.innerHeight * 0.45) current = s[0];
      });
      $$('.bottom-nav a').forEach(function (a) { a.classList.toggle('active', a.dataset.bottom === current); });
    }, { passive: true });
    backTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

    var drawer = $('#mobileDrawer');
    var menuBtn = $('#menuBtn');
    menuBtn.addEventListener('click', function () {
      var open = drawer.hidden;
      drawer.hidden = !open;
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.textContent = open ? '✕' : '☰';
    });
    $$('#mobileDrawer a').forEach(function (a) {
      a.addEventListener('click', function () {
        drawer.hidden = true;
        menuBtn.textContent = '☰';
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    $('#headerSearchBtn').addEventListener('click', function () {
      $('#courses').scrollIntoView({ behavior: 'smooth' });
      setTimeout(function () { $('#filterSearch').focus(); }, 550);
    });

    var themeBtn = $('#themeToggle');
    function syncThemeIcon() {
      themeBtn.textContent = document.documentElement.getAttribute('data-theme') === 'dark' ? '☀️' : '🌙';
    }
    syncThemeIcon();
    themeBtn.addEventListener('click', function () {
      var dark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (dark) document.documentElement.removeAttribute('data-theme');
      else document.documentElement.setAttribute('data-theme', 'dark');
      store.set('ccc_theme', dark ? 'light' : 'dark');
      try { localStorage.setItem('ccc_theme', dark ? 'light' : 'dark'); } catch (e) {}
      syncThemeIcon();
      toast(dark ? 'Light mode on ☀️' : 'Dark mode on 🌙');
    });

    $('#loginBtn').addEventListener('click', function () { openAuth('login'); });
    $('#registerBtn').addEventListener('click', function () { openAuth('register'); });
    $('#tabLogin').addEventListener('click', function () { setAuthMode('login'); });
    $('#tabRegister').addEventListener('click', function () { setAuthMode('register'); });
    $('#authForm').addEventListener('submit', handleAuthSubmit);
    $('#togglePassword').addEventListener('click', function () {
      var input = $('#authPassword');
      input.type = input.type === 'password' ? 'text' : 'password';
      this.textContent = input.type === 'password' ? '👁️' : '🙈';
    });

    var profileMenu = $('#profileMenu');
    $('#avatarBtn').addEventListener('click', function (e) {
      e.stopPropagation();
      profileMenu.hidden = !profileMenu.hidden;
      this.setAttribute('aria-expanded', String(!profileMenu.hidden));
    });
    document.addEventListener('click', function (e) {
      if (!profileMenu.hidden && !e.target.closest('.profile-wrap')) profileMenu.hidden = true;
    });
    $$('#profileMenu button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        profileMenu.hidden = true;
        var action = btn.dataset.menu;
        if (action === 'dashboard') goDashboard();
        else if (action === 'wishlist') {
          goDashboard();
          setTimeout(function () {
            var el = $('#dashWishlist');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }, 500);
        } else if (action === 'logic') $('#logiclagao').scrollIntoView({ behavior: 'smooth' });
        else if (action === 'install') promptInstall();
        else if (action === 'logout') logout();
      });
    });

    $('#bottomDashboard').addEventListener('click', function (e) {
      if (!state.user) { e.preventDefault(); goDashboard(); }
      else { $('#dashboard').hidden = false; renderDashboard(); }
    });
    $('#drawerDashboard').addEventListener('click', function () {
      $('#dashboard').hidden = false;
      renderDashboard();
    });
  }

  /* ---------------- PWA install ---------------- */
  var deferredInstall = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredInstall = e;
  });
  window.addEventListener('appinstalled', function () {
    deferredInstall = null;
    toast('ClickCodeCrack app install ho gaya 🎉 Home screen se kholo!');
  });
  function isIOS() { return /iphone|ipad|ipod/i.test(navigator.userAgent); }
  function isStandalone() {
    return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  }
  async function promptInstall() {
    if (isStandalone()) { toast('App pehle se installed hai 📲 Tum app mode me hi ho!'); return; }
    if (deferredInstall) {
      deferredInstall.prompt();
      var choice = await deferredInstall.userChoice.catch(function () { return null; });
      deferredInstall = null;
      if (choice && choice.outcome === 'accepted') toast('Install ho raha hai… 🎉');
      else toast('Koi baat nahi — baad me Install App button se kar lena.', 'warn');
      return;
    }
    if (isIOS()) {
      toast('iPhone par: Safari me Share button (⬆️) dabao, phir "Add to Home Screen" choose karo 📲', 'warn');
    } else {
      toast('Browser menu (⋮) kholo aur "Install App" / "Add to Home Screen" choose karo 📲', 'warn');
    }
  }
  function initInstall() {
    ['installBtn', 'installBtnCta', 'installBtnFooter', 'drawerInstall', 'bottomInstall'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('click', promptInstall);
    });
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('/sw.js').catch(function () { /* offline support optional */ });
      });
    }
  }

  /* ---------------- Reveal + counters (with safety fallback) ---------------- */
  function initReveal() {
    var els = $$('.reveal');
    if (!('IntersectionObserver' in window) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; // stay visible
    els.forEach(function (el) { el.classList.add('reveal-init'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (el) { io.observe(el); });
    // Safety: nothing may stay blank if observer misbehaves.
    setTimeout(function () { els.forEach(function (el) { el.classList.add('in'); }); }, location.hash ? 350 : 1800);
  }
  function initCounters() {
    var counters = $$('.counter');
    function finish(el) {
      var target = parseFloat(el.dataset.target);
      var decimals = Number(el.dataset.decimals || 0);
      el.textContent = target.toFixed(decimals);
    }
    if (!('IntersectionObserver' in window) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      counters.forEach(finish);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        var el = entry.target;
        var target = parseFloat(el.dataset.target);
        var decimals = Number(el.dataset.decimals || 0);
        var start = null;
        function step(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / 1500, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = (target * eased).toFixed(decimals);
          if (p < 1) requestAnimationFrame(step);
          else finish(el);
        }
        requestAnimationFrame(step);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { io.observe(el); });
    setTimeout(function () { counters.forEach(finish); }, 3500); // safety
  }

  /* ---------------- Forms & filters wiring ---------------- */
  function initForms() {
    $('#heroSearchForm').addEventListener('submit', function (e) {
      e.preventDefault();
      $('#filterSearch').value = $('#heroSearchInput').value;
      applyFiltersFromUI(true);
    });
    var debounce = null;
    $('#filterSearch').addEventListener('input', function () {
      clearTimeout(debounce);
      debounce = setTimeout(function () { applyFiltersFromUI(false); }, 180);
    });
    ['filterCategory', 'filterLevel', 'filterType', 'filterSort'].forEach(function (id) {
      document.getElementById(id).addEventListener('change', function () { applyFiltersFromUI(false); });
    });
    $('#filterReset').addEventListener('click', resetFilters);
    $('#emptyReset').addEventListener('click', resetFilters);
    $('#testiPrev').addEventListener('click', function () { goTestimonial(testiIndex - 1); restartTestiTimer(); });
    $('#testiNext').addEventListener('click', function () { goTestimonial(testiIndex + 1); restartTestiTimer(); });

    $('#newsletterForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var email = $('#newsletterEmail').value.trim().toLowerCase();
      var err = $('#newsletterError');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        err.textContent = 'Please enter a valid email address.';
        err.hidden = false;
        return;
      }
      err.hidden = true;
      var list = store.get('ccc_newsletter', []);
      if (list.indexOf(email) > -1) {
        toast('Tum pehle se subscribed ho 📬 Dhanyavaad!', 'warn');
      } else {
        list.push(email);
        store.set('ccc_newsletter', list);
        toast('Subscribe ho gaya 🎉 Har hafte free learning tips milenge.');
      }
      $('#newsletterEmail').value = '';
    });

    $('#logicHintBtn').addEventListener('click', function () {
      var q = DATA.logicQuestions[logicState.index];
      toast('💡 Hint: Ye ' + q.topic + ' ka question hai. Pehle wo options hatao jo pakka galat hain, phir bache hue par logic lagao!', 'warn');
    });
    $('#logicNextBtn').addEventListener('click', function () {
      var next = (logicState.index + 1 + Math.floor(Math.random() * 5)) % DATA.logicQuestions.length;
      renderLogic(next, true);
      $('#logicCard').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* ---------------- Boot ---------------- */
  function skeletonGrids() {
    ['popularGrid', 'allCoursesGrid', 'liveGrid', 'selfPacedGrid'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.innerHTML = '<div class="skeleton"></div>'.repeat(4);
    });
  }
  function init() {
    $('#year').textContent = new Date().getFullYear();
    skeletonGrids();
    renderCategories();
    renderMarquee();
    renderMentors();
    renderFaqs();
    renderTestimonials();
    renderLogic(dailyIndex(), false);
    initHeader();
    initForms();
    initInstall();
    // Small delay so skeleton shimmer is perceptible but content never waits long.
    setTimeout(function () {
      renderSections();
      initReveal();
      initCounters();
    }, 240);
    detectServerMode();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
