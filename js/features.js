/* ClickCodeCrack — Playground, CrackAI, Languages, Templates, W3-style Nav.
   Original demo features; everything runs locally in the browser. */
(function () {
  'use strict';
  var $ = function (s, root) { return (root || document).querySelector(s); };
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
    if (/^#\/(tutorials|domain)/.test(location.hash)) { location.hash = '#' + id; return; }
    var el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------------- Templates ---------------- */
  var TEMPLATES = {
    hello: {
      name: 'Hello Website', icon: '👋', cat: 'Beginner', desc: 'Apni pehli website — heading, button aur rang.',
      html: '<h1>Hello, World! 👋</h1>\n<p>Ye meri pehli website hai, ClickCodeCrack par bani.</p>\n<button onclick="greet()">Click Karo 🚀</button>\n<p id="msg"></p>',
      css: 'body{font-family:sans-serif;text-align:center;padding:40px;background:#e8f7ee;color:#0a2e1f}\nh1{color:#0b7a43}\nbutton{background:#0b7a43;color:#fff;border:none;padding:12px 26px;border-radius:999px;font-size:16px;cursor:pointer}\nbutton:hover{background:#065f46}',
      js: 'function greet(){\n  document.getElementById("msg").textContent = "Badhai ho! Tumne apna pehla JavaScript chalaya 🎉";\n}'
    },
    counter: {
      name: 'Counter App', icon: '🔢', cat: 'App', desc: 'Plus-minus counter — JavaScript ki perfect practice.',
      html: '<h1>Counter App</h1>\n<div class="count" id="count">0</div>\n<button onclick="change(-1)">− Minus</button>\n<button onclick="change(1)">+ Plus</button>\n<button onclick="resetCount()">Reset</button>',
      css: 'body{font-family:sans-serif;text-align:center;padding:40px;background:#fff7e8;color:#33240a}\n.count{font-size:72px;font-weight:900;color:#d97706;margin:16px}\nbutton{background:#f59e0b;color:#fff;border:none;padding:12px 20px;margin:4px;border-radius:12px;font-size:16px;cursor:pointer}',
      js: 'let n = 0;\nfunction show(){ document.getElementById("count").textContent = n; }\nfunction change(d){ n += d; show(); }\nfunction resetCount(){ n = 0; show(); }'
    },
    todo: {
      name: 'Todo List', icon: '✅', cat: 'App', desc: 'Kaam ki list banao, tick karo, delete karo.',
      html: '<h1>Meri Todo List ✅</h1>\n<input id="task" placeholder="Naya kaam likho…">\n<button onclick="addTask()">Add Karo</button>\n<ul id="list"></ul>',
      css: 'body{font-family:sans-serif;max-width:420px;margin:30px auto;padding:20px;background:#eef4ff;color:#10233f}\ninput{padding:11px;border:2px solid #b9cdf5;border-radius:10px;width:62%}\nbutton{background:#2563eb;color:#fff;border:none;padding:11px 16px;border-radius:10px;cursor:pointer}\nli{background:#fff;margin:8px 0;padding:11px 14px;border-radius:10px;list-style:none;cursor:pointer}\nli.done{text-decoration:line-through;opacity:.55}',
      js: 'function addTask(){\n  const input = document.getElementById("task");\n  if(!input.value.trim()) return;\n  const li = document.createElement("li");\n  li.textContent = input.value;\n  li.onclick = () => li.classList.toggle("done");\n  document.getElementById("list").appendChild(li);\n  input.value = "";\n}'
    },
    portfolio: {
      name: 'Portfolio Card', icon: '💼', cat: 'Portfolio', desc: 'Apna naam, skill aur photo wala profile card.',
      html: '<div class="card">\n  <div class="avatar">👨‍💻</div>\n  <h1>Tumhara Naam</h1>\n  <p>Web Developer · HTML · CSS · JavaScript</p>\n  <button onclick="hire()">Hire Me</button>\n  <p id="note"></p>\n</div>',
      css: 'body{font-family:sans-serif;background:linear-gradient(135deg,#0a2e4f,#0b7a43);min-height:90vh;display:grid;place-items:center;margin:0}\n.card{background:#fff;border-radius:22px;padding:34px;text-align:center;box-shadow:0 24px 50px rgba(0,0,0,.35);max-width:320px}\n.avatar{font-size:64px}\nh1{margin:8px 0;color:#0a2e4f}\nbutton{background:#0b7a43;color:#fff;border:none;padding:12px 28px;border-radius:999px;cursor:pointer;font-size:16px}',
      js: 'function hire(){\n  document.getElementById("note").textContent = "Dhanyavaad! Main jald reply karunga 🙏";\n}'
    }
,
    calculator: {
      name: 'Calculator', icon: '🧮', cat: 'App', desc: 'Buttons wala calculator — events aur logic practice.',
      html: '<h1>Calculator 🧮</h1>\n<div id="display">0</div>\n<div class="pad">\n<button onclick="press(\'7\')">7</button><button onclick="press(\'8\')">8</button><button onclick="press(\'9\')">9</button><button onclick="press(\'/\')">÷</button>\n<button onclick="press(\'4\')">4</button><button onclick="press(\'5\')">5</button><button onclick="press(\'6\')">6</button><button onclick="press(\'*\')">×</button>\n<button onclick="press(\'1\')">1</button><button onclick="press(\'2\')">2</button><button onclick="press(\'3\')">3</button><button onclick="press(\'-\')">−</button>\n<button onclick="clearAll()">C</button><button onclick="press(\'0\')">0</button><button onclick="equals()">=</button><button onclick="press(\'+\')">+</button>\n</div>',
      css: 'body{font-family:sans-serif;text-align:center;padding:30px;background:#10233f;color:#fff}\n#display{background:#fff;color:#10233f;font-size:34px;font-weight:900;border-radius:14px;padding:14px;margin:16px auto;max-width:300px;min-height:44px;word-break:break-all}\n.pad{display:grid;grid-template-columns:repeat(4,68px);gap:8px;justify-content:center}\nbutton{padding:15px 0;font-size:19px;border:none;border-radius:12px;background:#1d3a63;color:#fff;cursor:pointer}\nbutton:hover{background:#0b7a43}',
      js: 'let expr = "";\nfunction show(){ document.getElementById("display").textContent = expr || "0"; }\nfunction press(k){ expr += k; show(); }\nfunction clearAll(){ expr = ""; show(); }\nfunction equals(){ try { expr = String(Function("return (" + expr + ")")()); } catch(e){ expr = "Error"; } show(); if(expr==="Error") expr=""; }'
    },
    quiz: {
      name: 'Quiz Game', icon: '🎯', cat: 'Game', desc: 'Score wala quiz — apne sawal khud add karo.',
      html: '<h1>Quiz Game 🎯</h1>\n<p id="q"></p>\n<div id="opts"></div>\n<p id="score"></p>',
      css: 'body{font-family:sans-serif;text-align:center;padding:34px;background:#fdf2f8;color:#4a1030}\n#q{font-size:21px;font-weight:800}\n#opts button{display:block;margin:9px auto;width:min(320px,90%);padding:13px;border:2px solid #ec4899;background:#fff;border-radius:12px;font-size:16px;cursor:pointer}\n#opts button:hover{background:#ec4899;color:#fff}\n#score{font-weight:900;color:#be185d}',
      js: 'const quiz = [\n {q:"HTML ka full form kya hai?", o:["HyperText Markup Language","HighText Machine Language","Hyperlink Text Mode"], a:0},\n {q:"CSS kis kaam aata hai?", o:["Database","Design aur rang","Server chalana"], a:1},\n {q:"JavaScript me variable kaise banta hai?", o:["var x = 5","int x = 5","x := 5"], a:0}\n];\nlet i = 0, score = 0;\nfunction render(){\n if(i >= quiz.length){ document.getElementById("q").textContent = "Quiz khatam! 🎉"; document.getElementById("opts").innerHTML=""; document.getElementById("score").textContent = "Tumhara score: " + score + " / " + quiz.length; return; }\n document.getElementById("q").textContent = quiz[i].q;\n document.getElementById("opts").innerHTML = quiz[i].o.map((o,j)=>"<button onclick=\\"pick("+j+")\\">"+o+"</button>").join("");\n}\nfunction pick(j){ if(j === quiz[i].a) score++; i++; render(); }\nrender();'
    },
    clock: {
      name: 'Digital Clock', icon: '⏰', cat: 'Beginner', desc: 'Live ghadi — setInterval ka asaan example.',
      html: '<h1>Digital Clock ⏰</h1>\n<div id="clock">--:--:--</div>\n<p id="date"></p>',
      css: 'body{font-family:sans-serif;text-align:center;padding:44px;background:#0a1628;color:#fff}\n#clock{font-size:56px;font-weight:900;color:#2ed39a;letter-spacing:2px}\n#date{color:#9fb8c8;font-weight:700}',
      js: 'function tick(){\n const now = new Date();\n document.getElementById("clock").textContent = now.toLocaleTimeString("en-IN");\n document.getElementById("date").textContent = now.toLocaleDateString("en-IN", {weekday:"long", day:"numeric", month:"long", year:"numeric"});\n}\nsetInterval(tick, 1000); tick();'
    },
    landing: {
      name: 'Landing Page', icon: '🚀', cat: 'Portfolio', desc: 'Product launch page — hero, features, button.',
      html: '<nav><strong>🚀 MyProduct</strong><button onclick="join()">Join Now</button></nav>\n<h1>Apna kaam 2x fast karo</h1>\n<p>Ek simple tool jo students aur creators ke liye bana hai.</p>\n<button class="cta" onclick="join()">Free Start Karo</button>\n<div class="feats"><div>⚡ Fast</div><div>🔒 Safe</div><div>📱 Mobile Friendly</div></div>\n<p id="msg"></p>',
      css: 'body{font-family:sans-serif;text-align:center;padding:26px;background:linear-gradient(160deg,#e8f7ee,#fff);color:#0a2e1f;margin:0}\nnav{display:flex;justify-content:space-between;align-items:center;max-width:760px;margin:auto}\nh1{font-size:40px;margin:44px 0 8px}\nbutton{background:#04aa6d;color:#fff;border:none;padding:11px 22px;border-radius:999px;font-size:15px;cursor:pointer}\n.cta{padding:15px 34px;font-size:18px;margin-top:14px}\n.feats{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:36px}\n.feats div{background:#fff;border-radius:14px;padding:16px 22px;font-weight:800;box-shadow:0 8px 22px rgba(0,0,0,.08)}',
      js: 'function join(){ document.getElementById("msg").textContent = "Welcome aboard! 🎉 Tumne apna pehla landing page banaya."; }'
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
    function render(cat) {
      grid.innerHTML = Object.keys(TEMPLATES).filter(function (key) {
        return cat === 'All' || TEMPLATES[key].cat === cat;
      }).map(function (key) {
        var t = TEMPLATES[key];
        return '<article class="template-card reveal in">' +
          '<span class="template-icon" aria-hidden="true">' + t.icon + '</span>' +
          '<span class="template-cat">' + t.cat + '</span>' +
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
    render('All');
    $$('#templateFilters [data-tcat]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        $$('#templateFilters [data-tcat]').forEach(function (c) {
          c.classList.toggle('active', c === chip);
          c.setAttribute('aria-pressed', String(c === chip));
        });
        render(chip.dataset.tcat);
      });
    });
  }

  /* ---------------- Languages ---------------- */
  var LANGUAGES = [
    { name: 'HTML', domain: 'html', icon: '🌐', color: '#e34f26', action: 'template', value: 'hello', hint: 'Website ka structure', topics: ['Tags & Elements','Forms & Inputs','Tables & Lists','Semantic Layout'] },
    { name: 'CSS', domain: 'css', icon: '🎨', color: '#2563eb', action: 'template', value: 'portfolio', hint: 'Design aur rang', topics: ['Selectors & Colors','Flexbox & Grid','Responsive Design','Animations'] },
    { name: 'JavaScript', domain: 'javascript', icon: '⚡', color: '#d97706', action: 'template', value: 'counter', hint: 'Website ko zinda karo', topics: ['Variables & Functions','DOM & Events','Arrays & Objects','Fetch & APIs'] },
    { name: 'Python', domain: 'python', icon: '🐍', color: '#0b7a43', action: 'search', value: 'Python', hint: 'AI aur data ki bhasha', topics: ['Syntax & Loops','Functions & OOP','Pandas Basics','Mini Projects'] },
    { name: 'Java', domain: 'java', icon: '☕', color: '#b45309', action: 'search', value: 'Java', hint: 'Placement favourite', topics: ['OOP Concepts','Collections','Exception Handling','DSA in Java'] },
    { name: 'React', domain: 'react', icon: '⚛️', color: '#0891b2', action: 'search', value: 'React', hint: 'Modern frontend', topics: ['Components & Props','Hooks & State','Routing','API Integration'] },
    { name: 'Node.js', domain: 'node', icon: '🟢', color: '#15803d', action: 'search', value: 'Node', hint: 'Backend JavaScript', topics: ['Modules & NPM','Express APIs','Auth & JWT','Deployment'] },
    { name: 'SQL', domain: 'sql', icon: '🗄️', color: '#7c3aed', action: 'search', value: 'SQL', hint: 'Database queries', topics: ['SELECT & WHERE','JOINs','GROUP BY','Subqueries'] }
  ];
  function initLanguages() {
    var grid = $('#languageGrid'); if (!grid) return;
    grid.innerHTML = LANGUAGES.map(function (l, i) {
      return '<article class="language-card reveal in" style="--lang:' + l.color + '">' +
        '<span class="language-icon" aria-hidden="true">' + l.icon + '</span>' +
        '<strong>' + l.name + '</strong><small>' + l.hint + '</small>' +
        '<ul class="lang-topics">' + l.topics.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' +
        '<button type="button" class="btn btn-outline lang-cta" data-lang="' + i + '">' +
        'Read Syllabus & Notes' + '</button></article>';
    }).join('');
    $$('#languageGrid [data-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var l = LANGUAGES[Number(btn.dataset.lang)];
        if (window.CCC_TUTORIALS_UI) window.CCC_TUTORIALS_UI.openDomain(l.domain, 0, true);
        else scrollToId('tutorials');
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
    if (q.indexOf('price') > -1 || q.indexOf('fees') > -1 || q.indexOf('cost') > -1) return 'Sab kuch free hai 🎉 Playground, templates, LogicLagao aur course enrollment — koi premium plan nahi, kahin payment nahi manga jata.';
    if (q.indexOf('certificate') > -1) return 'Dashboard me tumhara module progress aur streak record hota hai 📊 Wahi tumhari learning ka saboot hai — projects playground me banao aur portfolio me dikhao.';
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


  /* ---------------- W3-style header dropdowns + language subnav ---------------- */
  function closeDropdowns(except) {
    $$('.nav-dropdown.open').forEach(function (dd) {
      if (dd === except) return;
      dd.classList.remove('open');
      $('.nav-drop-menu', dd).hidden = true;
      $('.nav-drop-btn', dd).setAttribute('aria-expanded', 'false');
    });
  }
  function runNavAction(action) {
    if (!action) return;
    var parts = action.split(':'); var kind = parts[0]; var value = parts.slice(1).join(':');
    if (kind === 'tutorial') { location.hash = '#/domain/' + value; }
    else if (kind === 'route') { location.hash = '#/' + value; }
    else if (kind === 'template') { pgLoadTemplate(value, true); scrollToId('playground'); }
    else if (kind === 'scroll') { scrollToId(value); }
    else if (kind === 'search') {
      var input = $('#filterSearch'); var cat = $('#filterCategory');
      if (cat) { cat.value = 'all'; cat.dispatchEvent(new Event('change', { bubbles: true })); }
      if (input) { input.value = value; input.dispatchEvent(new Event('input', { bubbles: true })); }
      scrollToId('courses'); toast('🔍 ' + value + ' ke free courses dikha raha hoon');
    } else if (kind === 'filter') {
      var sel = $('#filterCategory'); var search = $('#filterSearch');
      if (search) { search.value = ''; search.dispatchEvent(new Event('input', { bubbles: true })); }
      if (sel) { sel.value = value; sel.dispatchEvent(new Event('change', { bubbles: true })); }
      scrollToId('courses');
    } else if (kind === 'install') {
      var btn = $('#installBtn') || $('#bottomInstall');
      if (btn) btn.click();
    }
  }
  function initNav() {
    $$('.nav-dropdown').forEach(function (dd) {
      var btn = $('.nav-drop-btn', dd); var menu = $('.nav-drop-menu', dd);
      function open() { closeDropdowns(dd); dd.classList.add('open'); menu.hidden = false; btn.setAttribute('aria-expanded', 'true'); }
      function close() { dd.classList.remove('open'); menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); }
      var hoverOpened = false;
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        if (dd.classList.contains('open') && !hoverOpened) close();
        else { open(); hoverOpened = false; }
      });
      dd.addEventListener('mouseenter', function () {
        if (window.matchMedia('(hover:hover) and (min-width:1241px)').matches) { open(); hoverOpened = true; }
      });
      dd.addEventListener('mouseleave', function () {
        if (hoverOpened) { close(); hoverOpened = false; }
      });
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.nav-dropdown')) closeDropdowns(null);
      var item = e.target.closest('[data-nav-action]');
      if (item) { closeDropdowns(null); runNavAction(item.dataset.navAction); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeDropdowns(null);
    });
  }

  /* ---------------- Privacy / Terms modal ---------------- */
  var POLICIES = {
    privacy: { title: 'Privacy Policy', body:
      '<p><strong>ClickCodeCrack</strong> par tumhari privacy simple hai:</p><ul>' +
      '<li>Playground ka code aur LogicLagao streak tumhare apne device par save hota hai.</li>' +
      '<li>Demo mode me account aur enrollment bhi isi device par rehte hain; server mode me account securely save hota hai.</li>' +
      '<li>Hum tumhara data bechte nahi hain aur ads ke liye tracking nahi karte.</li>' +
      '<li>Koi sawal ho to <a href="mailto:rajendramohan7800@gmail.com">rajendramohan7800@gmail.com</a> par likho.</li></ul>' },
    terms: { title: 'Terms of Use', body:
      '<p><strong>ClickCodeCrack</strong> use karne ke simple niyam:</p><ul>' +
      '<li>Saare courses, playground aur templates free learning ke liye hain.</li>' +
      '<li>Apna account aur password kisi ke saath share mat karo.</li>' +
      '<li>Playground me banaya code tumhara apna hai — use kahin bhi use kar sakte ho.</li>' +
      '<li>Site ka content bina permission copy karke bechna mana hai.</li></ul>' }
  };
  function initPolicy() {
    var modal = $('#policyModal'); if (!modal) return;
    $$('[data-policy]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = POLICIES[btn.dataset.policy]; if (!p) return;
        $('#policyTitle').textContent = p.title;
        $('#policyBody').innerHTML = p.body;
        modal.hidden = false;
        document.body.style.overflow = 'hidden';
        var close = $('.modal-close', modal); if (close) close.focus();
      });
    });
    modal.addEventListener('click', function (e) {
      if (e.target === modal || e.target.closest('[data-close]')) {
        modal.hidden = true; document.body.style.overflow = '';
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.hidden) { modal.hidden = true; document.body.style.overflow = ''; }
    });
  }

  function init() {
    initPlayground();
    initTemplates();
    initLanguages();
    initNav();
    initPolicy();
    initCrackAI();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  // Exposed for tests / future wiring.
  function pgLoadCode(code) {
    pg.template = 'custom';
    pg.code = { html: code.html || '', css: code.css || '', js: code.js || '' };
    pg.tab = 'html';
    var editor = $('#pgEditor'); if (editor) editor.value = pg.code.html;
    $$('.pg-tab').forEach(function (b) {
      var active = b.dataset.pgTab === 'html';
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    var fn = $('#pgFileName'); if (fn) fn.textContent = FILE_NAMES.html;
    pgRun();
    toast('▶ Example playground me load ho gaya — Run karke dekho!');
  }
  window.CCC_FEATURES = { loadTemplate: pgLoadTemplate, loadCode: pgLoadCode, run: pgRun, answer: crackAnswer, templates: TEMPLATES };
})();
