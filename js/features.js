/* ClickCodeCrack — Playground, Pricing, CrackAI, Languages, Templates.
   Original demo features; everything runs locally in the browser. */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  function toast(msg) {
    var wrap = $('#toastWrap'); if (!wrap) return;
    var t = document.createElement('div');
    t.className = 'toast'; t.textContent = msg;
    wrap.appendChild(t);
    setTimeout(function () { t.classList.add('show'); }, 30);
    setTimeout(function () { t.classList.remove('show'); setTimeout(function () { t.remove(); }, 350); }, 3400);
  }
  function scrollToId(id) {
    var el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------------- Templates ---------------- */
  var TEMPLATES = {
    hello: {
      name: 'Hello Website', icon: '👋', desc: 'Apni pehli website — heading, button aur rang.',
      html: '<h1>Hello, World! 👋</h1>\n<p>Ye meri pehli website hai, ClickCodeCrack par bani.</p>\n<button onclick="greet()">Click Karo 🚀</button>\n<p id="msg"></p>',
      css: 'body{font-family:sans-serif;text-align:center;padding:40px;background:#e8f7ee;color:#0a2e1f}\nh1{color:#0b7a43}\nbutton{background:#0b7a43;color:#fff;border:none;padding:12px 26px;border-radius:999px;font-size:16px;cursor:pointer}\nbutton:hover{background:#065f46}',
      js: 'function greet(){\n  document.getElementById("msg").textContent = "Badhai ho! Tumne apna pehla JavaScript chalaya 🎉";\n}'
    },
    counter: {
      name: 'Counter App', icon: '🔢', desc: 'Plus-minus counter — JavaScript ki perfect practice.',
      html: '<h1>Counter App</h1>\n<div class="count" id="count">0</div>\n<button onclick="change(-1)">− Minus</button>\n<button onclick="change(1)">+ Plus</button>\n<button onclick="resetCount()">Reset</button>',
      css: 'body{font-family:sans-serif;text-align:center;padding:40px;background:#fff7e8;color:#33240a}\n.count{font-size:72px;font-weight:900;color:#d97706;margin:16px}\nbutton{background:#f59e0b;color:#fff;border:none;padding:12px 20px;margin:4px;border-radius:12px;font-size:16px;cursor:pointer}',
      js: 'let n = 0;\nfunction show(){ document.getElementById("count").textContent = n; }\nfunction change(d){ n += d; show(); }\nfunction resetCount(){ n = 0; show(); }'
    },
    todo: {
      name: 'Todo List', icon: '✅', desc: 'Kaam ki list banao, tick karo, delete karo.',
      html: '<h1>Meri Todo List ✅</h1>\n<input id="task" placeholder="Naya kaam likho…">\n<button onclick="addTask()">Add Karo</button>\n<ul id="list"></ul>',
      css: 'body{font-family:sans-serif;max-width:420px;margin:30px auto;padding:20px;background:#eef4ff;color:#10233f}\ninput{padding:11px;border:2px solid #b9cdf5;border-radius:10px;width:62%}\nbutton{background:#2563eb;color:#fff;border:none;padding:11px 16px;border-radius:10px;cursor:pointer}\nli{background:#fff;margin:8px 0;padding:11px 14px;border-radius:10px;list-style:none;cursor:pointer}\nli.done{text-decoration:line-through;opacity:.55}',
      js: 'function addTask(){\n  const input = document.getElementById("task");\n  if(!input.value.trim()) return;\n  const li = document.createElement("li");\n  li.textContent = input.value;\n  li.onclick = () => li.classList.toggle("done");\n  document.getElementById("list").appendChild(li);\n  input.value = "";\n}'
    },
    portfolio: {
      name: 'Portfolio Card', icon: '💼', desc: 'Apna naam, skill aur photo wala profile card.',
      html: '<div class="card">\n  <div class="avatar">👨‍💻</div>\n  <h1>Tumhara Naam</h1>\n  <p>Web Developer · HTML · CSS · JavaScript</p>\n  <button onclick="hire()">Hire Me</button>\n  <p id="note"></p>\n</div>',
      css: 'body{font-family:sans-serif;background:linear-gradient(135deg,#0a2e4f,#0b7a43);min-height:90vh;display:grid;place-items:center;margin:0}\n.card{background:#fff;border-radius:22px;padding:34px;text-align:center;box-shadow:0 24px 50px rgba(0,0,0,.35);max-width:320px}\n.avatar{font-size:64px}\nh1{margin:8px 0;color:#0a2e4f}\nbutton{background:#0b7a43;color:#fff;border:none;padding:12px 28px;border-radius:999px;cursor:pointer;font-size:16px}',
      js: 'function hire(){\n  document.getElementById("note").textContent = "Dhanyavaad! Main jald reply karunga 🙏";\n}'
    }
  };

  /* ---------------- Playground ---------------- */
  var pg = { tab: 'html', code: { html: '', css: '', js: '' }, template: 'hello' };
  var FILE_NAMES = { html: 'index.html', css: 'style.css', js: 'script.js' };

  function pgSave() {
    try {
      localStorage.setItem('ccc_playground', JSON.stringify({ code: pg.code, template: pg.template }));
      var s = $('#pgSaved'); if (s) s.textContent = '✓ Saved on this device · ' + new Date().toLocaleTimeString();
    } catch (e) { /* storage optional */ }
  }
  function pgLoadSaved() {
    try {
      var raw = localStorage.getItem('ccc_playground');
      if (!raw) return false;
      var data = JSON.parse(raw);
      if (data && data.code && typeof data.code.html === 'string') {
        pg.code = data.code; pg.template = data.template || 'hello';
        return true;
      }
    } catch (e) { /* ignore */ }
    return false;
  }
  function pgShowTab(tab) {
    var editor = $('#pgEditor'); if (!editor) return;
    pg.code[pg.tab] = editor.value;
    pg.tab = tab;
    editor.value = pg.code[tab];
    $('#pgFileName').textContent = FILE_NAMES[tab];
    $$('.pg-tab').forEach(function (b) {
      var active = b.dataset.pgTab === tab;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }
  function pgRun() {
    var editor = $('#pgEditor'), frame = $('#pgPreview');
    if (!editor || !frame) return;
    pg.code[pg.tab] = editor.value;
    var doc = '<!DOCTYPE html><html><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<style>' + pg.code.css + '</style></head><body>' + pg.code.html +
      '<script>' + pg.code.js.replace(/<\/script>/gi, '<\\/script>') + '<\/script></body></html>';
    frame.srcdoc = doc;
    pgSave();
  }
  function pgLoadTemplate(key, announce) {
    var t = TEMPLATES[key]; if (!t) return;
    pg.template = key;
    pg.code = { html: t.html, css: t.css, js: t.js };
    var sel = $('#pgTemplateSelect'); if (sel) sel.value = key;
    pg.tab = 'html';
    var editor = $('#pgEditor'); if (editor) editor.value = pg.code.html;
    $$('.pg-tab').forEach(function (b) {
      var active = b.dataset.pgTab === 'html';
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    var fn = $('#pgFileName'); if (fn) fn.textContent = FILE_NAMES.html;
    pgRun();
    if (announce) toast(t.icon + ' ' + t.name + ' template playground me load ho gaya — ab ise apna banao!');
  }
  function initPlayground() {
    var editor = $('#pgEditor'); if (!editor) return;
    if (!pgLoadSaved()) {
      var t = TEMPLATES.hello;
      pg.code = { html: t.html, css: t.css, js: t.js };
    }
    var sel = $('#pgTemplateSelect'); if (sel) sel.value = pg.template;
    editor.value = pg.code.html;
    pgRun();
    $$('.pg-tab').forEach(function (b) {
      b.addEventListener('click', function () { pgShowTab(b.dataset.pgTab); });
    });
    var debounce = null;
    editor.addEventListener('input', function () {
      pg.code[pg.tab] = editor.value;
      clearTimeout(debounce);
      debounce = setTimeout(pgRun, 700);
    });
    editor.addEventListener('keydown', function (e) {
      if (e.key === 'Tab') {
        e.preventDefault();
        var s = editor.selectionStart;
        editor.setRangeText('  ', s, editor.selectionEnd, 'end');
        editor.dispatchEvent(new Event('input'));
      }
    });
    $('#pgRun').addEventListener('click', function () { pgRun(); toast('▶ Code run ho gaya — preview dekho!'); });
    $('#pgReset').addEventListener('click', function () { pgLoadTemplate(pg.template, true); });
    if (sel) sel.addEventListener('change', function () { pgLoadTemplate(sel.value, true); });
  }

  /* ---------------- Templates grid ---------------- */
  function initTemplates() {
    var grid = $('#templateGrid'); if (!grid) return;
    grid.innerHTML = Object.keys(TEMPLATES).map(function (key) {
      var t = TEMPLATES[key];
      return '<article class="template-card reveal in">' +
        '<span class="template-icon" aria-hidden="true">' + t.icon + '</span>' +
        '<h3>' + t.name + '</h3><p>' + t.desc + '</p>' +
        '<button class="btn btn-primary" type="button" data-template="' + key + '">Use Template</button></article>';
    }).join('');
    $$('#templateGrid [data-template]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        pgLoadTemplate(btn.dataset.template, true);
        scrollToId('playground');
      });
    });
  }

  /* ---------------- Languages ---------------- */
  var LANGUAGES = [
    { name: 'HTML', icon: '🌐', color: '#e34f26', action: 'template', value: 'hello', hint: 'Website ka structure' },
    { name: 'CSS', icon: '🎨', color: '#2563eb', action: 'template', value: 'portfolio', hint: 'Design aur rang' },
    { name: 'JavaScript', icon: '⚡', color: '#d97706', action: 'template', value: 'counter', hint: 'Website ko zinda karo' },
    { name: 'Python', icon: '🐍', color: '#0b7a43', action: 'search', value: 'Python', hint: 'AI aur data ki bhasha' },
    { name: 'Java', icon: '☕', color: '#b45309', action: 'search', value: 'Java', hint: 'Placement favourite' },
    { name: 'React', icon: '⚛️', color: '#0891b2', action: 'search', value: 'React', hint: 'Modern frontend' },
    { name: 'Node.js', icon: '🟢', color: '#15803d', action: 'search', value: 'Node', hint: 'Backend JavaScript' },
    { name: 'SQL', icon: '🗄️', color: '#7c3aed', action: 'search', value: 'SQL', hint: 'Database queries' }
  ];
  function initLanguages() {
    var grid = $('#languageGrid'); if (!grid) return;
    grid.innerHTML = LANGUAGES.map(function (l, i) {
      return '<button type="button" class="language-card reveal in" data-lang="' + i + '" style="--lang:' + l.color + '">' +
        '<span class="language-icon" aria-hidden="true">' + l.icon + '</span>' +
        '<strong>' + l.name + '</strong><small>' + l.hint + '</small></button>';
    }).join('');
    $$('#languageGrid [data-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var l = LANGUAGES[Number(btn.dataset.lang)];
        if (l.action === 'template') {
          pgLoadTemplate(l.value, true);
          scrollToId('playground');
        } else {
          var input = $('#filterSearch');
          if (input) {
            input.value = l.value;
            input.dispatchEvent(new Event('input', { bubbles: true }));
          }
          scrollToId('courses');
          toast(l.icon + ' ' + l.name + ' ke courses dikha raha hoon');
        }
      });
    });
  }

  /* ---------------- Pricing ---------------- */
  function initPricing() {
    var monthly = $('#priceMonthly'), annual = $('#priceAnnual');
    if (!monthly || !annual) return;
    function setPeriod(period) {
      var isAnnual = period === 'annual';
      monthly.classList.toggle('active', !isAnnual);
      annual.classList.toggle('active', isAnnual);
      monthly.setAttribute('aria-pressed', String(!isAnnual));
      annual.setAttribute('aria-pressed', String(isAnnual));
      $$('.price-amount').forEach(function (el) {
        el.textContent = isAnnual ? el.dataset.annual : el.dataset.monthly;
        el.classList.remove('price-pop'); void el.offsetWidth; el.classList.add('price-pop');
      });
      $$('.price-period').forEach(function (el) { el.textContent = '/month'; });
      var note = $('#pricingNote');
      if (note) note.textContent = isAnnual
        ? 'Annual billing · Ek saath payment par har mahine 40% bachat · Kabhi bhi cancel karo'
        : 'Monthly billing · Kabhi bhi cancel karo · Annual plan me har mahine 40% bachat';
    }
    monthly.addEventListener('click', function () { setPeriod('monthly'); });
    annual.addEventListener('click', function () { setPeriod('annual'); });
    $$('.price-cta').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var plan = btn.dataset.plan;
        if (plan === 'Free') {
          scrollToId('playground');
          toast('🎉 Free plan ready hai — playground me coding start karo!');
        } else {
          var reg = $('#registerBtn');
          scrollToId('courses');
          toast('💳 ' + plan + ' plan ke liye pehle free account banao, phir course choose karo.');
          if (reg) setTimeout(function () { reg.click(); }, 700);
        }
      });
    });
  }

  /* ---------------- CrackAI ---------------- */
  var CHIPS = ['HTML kya hai?', 'CSS kaise seekhu?', 'JavaScript samjhao', 'DSA kahan se start karu?', 'Mera code error de raha hai', 'Kaunsa course lu?'];
  function crackAnswer(qRaw) {
    var q = ' ' + qRaw.toLowerCase() + ' ';
    if (/(hello|hi|namaste|hey)/.test(q)) return 'Namaste! 👋 Main CrackAI hoon. HTML, CSS, JavaScript, DSA ya course choose karne me — jo poochna hai, poochho!';
    if (q.indexOf('html') > -1) return 'HTML website ka skeleton hai 🦴 — heading, paragraph, button, image, sab HTML se banta hai. Upar playground me "Hello Website" template kholo aur <h1> ka text badal kar Run dabao, turant samajh aa jayega!';
    if (q.indexOf('css') > -1) return 'CSS website ka makeup hai 🎨 — rang, size, spacing, layout. Pehle color aur font-size badalna seekho, phir flexbox. Playground ke Portfolio Card template me style.css tab khol kar rang badal kar dekho!';
    if (q.indexOf('javascript') > -1 || q.indexOf(' js ') > -1) return 'JavaScript website ko zinda karta hai ⚡ — button click par kuch hona, counter badhna, list me item judna. Counter App template iski best pehli practice hai. Phir variables → functions → DOM, is order me seekho.';
    if (q.indexOf('dsa') > -1 || q.indexOf('data structure') > -1) return 'DSA ka sahi order: Arrays → Strings → Linked List → Stack/Queue → Trees → Graphs → DP 🧠 Roz LogicLagao ka ek question solve karo aur DSA course ke modules order me complete karo. Consistency hi interview crack karti hai!';
    if (q.indexOf('error') > -1 || q.indexOf('debug') > -1 || q.indexOf('bug') > -1) return 'Error aaya? Ghabrao mat 🛠️ Pehle error ki last line padho — wahi asli wajah batati hai. Phir check karo: bracket band hua? spelling sahi hai? variable pehle banaya tha? Ek-ek line comment karke dekho ki error kahan rukta hai.';
    if (q.indexOf('course') > -1 || q.indexOf('kaunsa') > -1 || q.indexOf('konsa') > -1) return 'Goal batao, course main batata hoon 🎯 Job chahiye to Placement Prep, website banana hai to Development (Frontend/MERN), exam hai to GATE, aur data/AI me interest hai to AI & Data Science category dekho. Beginner ho to "Beginner" level filter lagao.';
    if (q.indexOf('python') > -1) return 'Python sabse asaan shuruaat hai 🐍 — print(), variables, loops, phir functions. AI aur Data Science ke liye yehi pehli seedhi hai. Courses me "Python" search karke dekho!';
    if (q.indexOf('java') > -1) return 'Java placement interviews ki favourite hai ☕ — OOP concepts (class, object, inheritance) ache se samjho, phir collections aur DSA practice. Java search karke related course dekho.';
    if (q.indexOf('react') > -1) return 'React modern websites banane ki library hai ⚛️ Pehle JavaScript strong karo (functions, arrays, DOM), phir components aur props seekho. Development category me React wale courses milenge.';
    if (q.indexOf('price') > -1 || q.indexOf('fees') > -1 || q.indexOf('cost') > -1) return 'Playground aur LogicLagao bilkul free hain 🎉 Plus plan ₹499/month aur Pro ₹999/month hai — annual par 40% bachat. Neeche Pricing section me poori detail hai.';
    if (q.indexOf('certificate') > -1) return 'Haan! 🏆 Course ke saare modules complete karne par verifiable certificate milta hai, jo resume aur LinkedIn par add kar sakte ho.';
    if (q.indexOf('job') > -1 || q.indexOf('placement') > -1 || q.indexOf('interview') > -1) return 'Placement ka formula: ek language strong + DSA roz practice + 2-3 real projects + mock interviews 🎯 Placement Prep category se start karo aur LogicLagao streak kabhi mat todo.';
    return 'Achha sawal! 🤔 Main abhi demo tutor hoon, isliye HTML, CSS, JavaScript, Python, Java, React, DSA, errors aur course guidance par best jawab deta hoon. Inme se kuch poochh kar dekho — ya upar wale chips try karo!';
  }
  function addMsg(text, who) {
    var box = $('#chatMessages'); if (!box) return null;
    var div = document.createElement('div');
    div.className = 'chat-msg ' + who;
    div.textContent = text;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
    return div;
  }
  function askCrackAI(question) {
    if (!question.trim()) return;
    addMsg(question, 'user');
    var typing = addMsg('CrackAI soch raha hai…', 'bot typing');
    setTimeout(function () {
      if (typing) typing.remove();
      addMsg(crackAnswer(question), 'bot');
    }, 650);
  }
  function initCrackAI() {
    var form = $('#chatForm'); if (!form) return;
    addMsg('Hi! Main CrackAI hoon 🤖 Tumhara coding tutor. Koi bhi coding sawal poochho — simple bhasha me samjhaunga.', 'bot');
    var chips = $('#chatChips');
    if (chips) {
      chips.innerHTML = CHIPS.map(function (c) {
        return '<button type="button" class="chat-chip">' + c + '</button>';
      }).join('');
      $$('#chatChips .chat-chip').forEach(function (chip) {
        chip.addEventListener('click', function () { askCrackAI(chip.textContent); });
      });
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = $('#chatInput');
      askCrackAI(input.value);
      input.value = '';
      input.focus();
    });
  }

  function init() {
    initPlayground();
    initTemplates();
    initLanguages();
    initPricing();
    initCrackAI();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  // Exposed for tests / future wiring.
  window.CCC_FEATURES = { loadTemplate: pgLoadTemplate, run: pgRun, answer: crackAnswer, templates: TEMPLATES };
})();
