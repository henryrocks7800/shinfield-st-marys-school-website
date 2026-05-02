/* Maths Games — five mini games on one page, no dependencies.
   Each game is wrapped in its own IIFE so they can't clobber each other.
   localStorage is used only to remember best scores per game (no PII). */
(function () {
  'use strict';

  // ----- Helpers ------------------------------------------------------------
  function rnd(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }
  function bestKey(name) { return 'sm-best-' + name; }
  function getBest(name) {
    try { return parseInt(localStorage.getItem(bestKey(name)) || '0', 10); }
    catch (e) { return 0; }
  }
  function setBest(name, v) {
    try { localStorage.setItem(bestKey(name), String(v)); } catch (e) {}
  }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function simplify(n, d) { var g = gcd(n, d); return [n / g, d / g]; }

  // ----- Tab switcher -------------------------------------------------------
  document.addEventListener('DOMContentLoaded', function () {
    var tabs = document.querySelectorAll('#game-tabs button');
    var panels = {
      times: document.getElementById('game-times'),
      bonds: document.getElementById('game-bonds'),
      fractions: document.getElementById('game-fractions'),
      place: document.getElementById('game-place'),
      marathon: document.getElementById('game-marathon')
    };
    function activate(name) {
      tabs.forEach(function (b) {
        var on = b.dataset.game === name;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      Object.keys(panels).forEach(function (k) {
        if (panels[k]) panels[k].hidden = (k !== name);
      });
      try { history.replaceState(null, '', '#' + name); } catch (e) {}
    }
    tabs.forEach(function (b) {
      b.addEventListener('click', function () { activate(b.dataset.game); });
    });
    var initial = (location.hash || '').replace('#', '');
    if (initial && panels[initial]) activate(initial); else activate('times');
  });

  // =========================================================================
  // GAME 1 — TIMES TABLES QUEST
  // =========================================================================
  (function timesTables() {
    var pick = document.getElementById('times-pick');
    var setup = document.getElementById('times-setup');
    var game = document.getElementById('times-game');
    var endP = document.getElementById('times-end');
    var qEl = document.getElementById('times-question');
    var ansEl = document.getElementById('times-answers');
    var fb = document.getElementById('times-feedback');
    var scoreEl = document.getElementById('times-score');
    var streakEl = document.getElementById('times-streak');
    var bestEl = document.getElementById('times-best');
    var totalEl = document.getElementById('times-total');
    var prog = document.getElementById('times-progress');
    var resultEl = document.getElementById('times-result');
    var restart = document.getElementById('times-restart');
    if (!pick) return;

    var TOTAL = 10;
    var state = { table: 0, q: 0, score: 0, streak: 0 };
    bestEl.textContent = getBest('times');
    totalEl.textContent = TOTAL;

    // build table picker (2..12)
    [2,3,4,5,6,7,8,9,10,11,12].forEach(function (n) {
      var b = document.createElement('button');
      b.className = 'answer-btn';
      b.textContent = n + '×';
      b.addEventListener('click', function () { startQuest(n); });
      pick.appendChild(b);
    });

    function startQuest(n) {
      state = { table: n, q: 0, score: 0, streak: 0 };
      setup.hidden = true; endP.hidden = true; game.hidden = false;
      scoreEl.textContent = 0; streakEl.textContent = 0;
      nextQ();
    }
    function nextQ() {
      if (state.q >= TOTAL) return finish();
      state.q++;
      var b = rnd(1, 12);
      var answer = state.table * b;
      qEl.textContent = state.table + ' × ' + b + ' = ?';
      // build 4 options, one correct, three plausible distractors
      var options = new Set([answer]);
      while (options.size < 4) {
        var off = rnd(-5, 5);
        if (off === 0) continue;
        var v = answer + off * (rnd(0,1) ? 1 : state.table);
        if (v > 0) options.add(v);
      }
      ansEl.innerHTML = '';
      shuffle(Array.from(options)).forEach(function (opt) {
        var btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = opt;
        btn.addEventListener('click', function () { judge(btn, opt, answer); });
        ansEl.appendChild(btn);
      });
      prog.style.width = ((state.q - 1) / TOTAL * 100) + '%';
      fb.textContent = ''; fb.className = 'feedback';
    }
    function judge(btn, picked, answer) {
      Array.from(ansEl.children).forEach(function (b) { b.disabled = true; });
      if (picked === answer) {
        btn.classList.add('correct');
        state.score++; state.streak++;
        fb.textContent = '✔ Brilliant!'; fb.className = 'feedback good';
      } else {
        btn.classList.add('wrong');
        Array.from(ansEl.children).forEach(function (b) {
          if (parseInt(b.textContent, 10) === answer) b.classList.add('correct');
        });
        state.streak = 0;
        fb.textContent = '✖ The answer was ' + answer + '.';
        fb.className = 'feedback bad';
      }
      scoreEl.textContent = state.score;
      streakEl.textContent = state.streak;
      setTimeout(nextQ, 850);
    }
    function finish() {
      game.hidden = true; endP.hidden = false;
      prog.style.width = '100%';
      var stars = state.score === TOTAL ? '⭐⭐⭐' : (state.score >= 7 ? '⭐⭐' : (state.score >= 4 ? '⭐' : ''));
      resultEl.textContent = 'You scored ' + state.score + '/' + TOTAL + '. ' + stars;
      if (state.score > getBest('times')) {
        setBest('times', state.score);
        bestEl.textContent = state.score;
        resultEl.textContent += ' New best!';
      }
    }
    if (restart) restart.addEventListener('click', function () {
      endP.hidden = true; setup.hidden = false;
      prog.style.width = '0%';
    });
  })();

  // =========================================================================
  // GAME 2 — NUMBER BONDS BLITZ (60s)
  // =========================================================================
  (function numberBonds() {
    var pick = document.getElementById('bonds-pick');
    var setup = document.getElementById('bonds-setup');
    var game = document.getElementById('bonds-game');
    var endP = document.getElementById('bonds-end');
    var qEl = document.getElementById('bonds-question');
    var input = document.getElementById('bonds-input');
    var submit = document.getElementById('bonds-submit');
    var fb = document.getElementById('bonds-feedback');
    var scoreEl = document.getElementById('bonds-score');
    var timeEl = document.getElementById('bonds-time');
    var bestEl = document.getElementById('bonds-best');
    var resultEl = document.getElementById('bonds-result');
    var restart = document.getElementById('bonds-restart');
    if (!pick) return;

    var TARGETS = [10, 20, 50, 100, 1000];
    var state = { target: 0, score: 0, time: 60, current: 0, timer: null };
    bestEl.textContent = getBest('bonds');

    TARGETS.forEach(function (n) {
      var b = document.createElement('button');
      b.className = 'answer-btn';
      b.textContent = 'To ' + n;
      b.addEventListener('click', function () { startBlitz(n); });
      pick.appendChild(b);
    });

    function startBlitz(target) {
      state = { target: target, score: 0, time: 60, current: 0, timer: null };
      setup.hidden = true; endP.hidden = true; game.hidden = false;
      scoreEl.textContent = 0; timeEl.textContent = 60;
      nextQ();
      state.timer = setInterval(tick, 1000);
      input.focus();
    }
    function nextQ() {
      // Pick first number such that target - first >= 0
      var max = state.target;
      var step = state.target >= 100 ? 5 : 1;
      var first = rnd(1, Math.max(1, (max - step) / step)) * step;
      if (first >= state.target) first = state.target - step;
      state.current = state.target - first;
      qEl.textContent = first + ' + ? = ' + state.target;
      input.value = ''; input.focus();
      fb.textContent = ''; fb.className = 'feedback';
    }
    function tick() {
      state.time--; timeEl.textContent = state.time;
      if (state.time <= 0) finish();
    }
    function check() {
      var v = parseInt(input.value, 10);
      if (isNaN(v)) { input.focus(); return; }
      if (v === state.current) {
        state.score++; scoreEl.textContent = state.score;
        fb.textContent = '✔'; fb.className = 'feedback good';
      } else {
        fb.textContent = '✖ It was ' + state.current; fb.className = 'feedback bad';
      }
      setTimeout(nextQ, 350);
    }
    function finish() {
      clearInterval(state.timer);
      game.hidden = true; endP.hidden = false;
      resultEl.textContent = 'You answered ' + state.score + ' bonds correctly.';
      if (state.score > getBest('bonds')) {
        setBest('bonds', state.score);
        bestEl.textContent = state.score;
        resultEl.textContent += ' New best!';
      }
    }
    if (submit) submit.addEventListener('click', check);
    if (input) input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); check(); }
    });
    if (restart) restart.addEventListener('click', function () {
      endP.hidden = true; setup.hidden = false;
    });
  })();

  // =========================================================================
  // GAME 3 — FRACTION PIZZA
  // =========================================================================
  (function fractions() {
    var pizza = document.getElementById('frac-pizza');
    var ansEl = document.getElementById('frac-answers');
    var fb = document.getElementById('frac-feedback');
    var scoreEl = document.getElementById('frac-score');
    var streakEl = document.getElementById('frac-streak');
    var totalEl = document.getElementById('frac-total');
    var endP = document.getElementById('frac-end');
    var resultEl = document.getElementById('frac-result');
    var restart = document.getElementById('frac-restart');
    var promptEl = document.getElementById('frac-prompt');
    if (!pizza) return;

    var TOTAL = 8;
    var state = { q: 0, score: 0, streak: 0 };
    totalEl.textContent = TOTAL;

    function drawPizza(slices, eaten) {
      var cx = 100, cy = 100, r = 80;
      var paths = '';
      for (var i = 0; i < slices; i++) {
        var a1 = (i / slices) * Math.PI * 2 - Math.PI / 2;
        var a2 = ((i + 1) / slices) * Math.PI * 2 - Math.PI / 2;
        var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
        var x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
        var fill = i < eaten ? '#fdfaf2' : '#ffc857';
        var stroke = i < eaten ? '#c0a85a' : '#e08a00';
        paths += '<path d="M' + cx + ',' + cy + ' L' + x1 + ',' + y1 +
                 ' A' + r + ',' + r + ' 0 0,1 ' + x2 + ',' + y2 + ' Z" fill="' + fill +
                 '" stroke="' + stroke + '" stroke-width="2"/>';
        if (i >= eaten) {
          // toppings on remaining slices
          var midA = (a1 + a2) / 2;
          var tx = cx + r * 0.55 * Math.cos(midA);
          var ty = cy + r * 0.55 * Math.sin(midA);
          paths += '<circle cx="' + tx + '" cy="' + ty + '" r="6" fill="#c0392b"/>';
        }
      }
      pizza.innerHTML = '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 4) + '" fill="#7a4b1f"/>' + paths;
    }

    function nextQ() {
      if (state.q >= TOTAL) return finish();
      state.q++;
      var slices = [2,3,4,5,6,8][rnd(0,5)];
      var eaten = rnd(1, slices - 1);
      drawPizza(slices, eaten);
      // 4 multi choice options - the right answer in simplified or unsimplified form
      var opts = new Set();
      opts.add(eaten + '/' + slices);
      while (opts.size < 4) {
        var fakeN = rnd(1, slices - 1);
        var fakeD = [2,3,4,5,6,8][rnd(0,5)];
        if (fakeN >= fakeD) continue;
        opts.add(fakeN + '/' + fakeD);
      }
      promptEl.textContent = 'How much pizza has been eaten?';
      ansEl.innerHTML = '';
      shuffle(Array.from(opts)).forEach(function (opt) {
        var btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = opt;
        btn.addEventListener('click', function () { judge(btn, opt, eaten + '/' + slices); });
        ansEl.appendChild(btn);
      });
      fb.textContent = ''; fb.className = 'feedback';
    }
    function judge(btn, picked, correct) {
      Array.from(ansEl.children).forEach(function (b) { b.disabled = true; });
      // accept either equivalent form
      var pParts = picked.split('/').map(Number);
      var cParts = correct.split('/').map(Number);
      var pSimp = simplify(pParts[0], pParts[1]);
      var cSimp = simplify(cParts[0], cParts[1]);
      var ok = pSimp[0] === cSimp[0] && pSimp[1] === cSimp[1];
      if (ok) {
        btn.classList.add('correct');
        state.score++; state.streak++;
        fb.textContent = '✔ Tasty!'; fb.className = 'feedback good';
      } else {
        btn.classList.add('wrong');
        Array.from(ansEl.children).forEach(function (b) {
          if (b.textContent === correct) b.classList.add('correct');
        });
        state.streak = 0;
        fb.textContent = '✖ It was ' + correct;
        fb.className = 'feedback bad';
      }
      scoreEl.textContent = state.score;
      streakEl.textContent = state.streak;
      setTimeout(nextQ, 900);
    }
    function finish() {
      endP.hidden = false;
      pizza.parentElement.parentElement.style.opacity = .6;
      resultEl.textContent = 'You scored ' + state.score + '/' + TOTAL + '.';
      if (state.score > getBest('fractions')) {
        setBest('fractions', state.score);
        resultEl.textContent += ' New best!';
      }
    }
    if (restart) restart.addEventListener('click', function () {
      state = { q: 0, score: 0, streak: 0 };
      scoreEl.textContent = 0; streakEl.textContent = 0;
      endP.hidden = true;
      pizza.parentElement.parentElement.style.opacity = 1;
      nextQ();
    });
    nextQ();
  })();

  // =========================================================================
  // GAME 4 — PLACE VALUE ROCKET
  // =========================================================================
  (function placeValue() {
    var numEl = document.getElementById('place-number');
    var ansEl = document.getElementById('place-answers');
    var fb = document.getElementById('place-feedback');
    var scoreEl = document.getElementById('place-score');
    var altEl = document.getElementById('place-alt');
    var totalEl = document.getElementById('place-total');
    var endP = document.getElementById('place-end');
    var resultEl = document.getElementById('place-result');
    var restart = document.getElementById('place-restart');
    var rocketG = document.getElementById('rocket-g');
    if (!numEl) return;

    var TOTAL = 10;
    var state = { q: 0, score: 0, alt: 0 };
    totalEl.textContent = TOTAL;

    var PLACES = [
      { name: 'ones',          value: 1 },
      { name: 'tens',          value: 10 },
      { name: 'hundreds',      value: 100 },
      { name: 'thousands',     value: 1000 },
      { name: 'ten thousands', value: 10000 },
      { name: 'hundred thousands', value: 100000 }
    ];

    function nextQ() {
      if (state.q >= TOTAL) return finish();
      state.q++;
      var len = rnd(3, 6); // digits
      var digits = [];
      for (var i = 0; i < len; i++) digits.push(i === 0 ? rnd(1, 9) : rnd(0, 9));
      var hi = rnd(0, len - 1);
      var digit = digits[hi];
      var place = PLACES[len - 1 - hi];
      var answer = digit * place.value;

      // build display: highlight chosen digit
      var display = digits.map(function (d, idx) {
        return idx === hi
          ? '<span style="background:#ffc857;color:#4a3500;padding:0 .15em;border-radius:6px;">' + d + '</span>'
          : d;
      });
      // pretty grouping for thousands
      if (len > 3) {
        display.splice(len - 3, 0, ',');
      }
      numEl.innerHTML = display.join('');

      // 4 options: correct, plus three plausible. Build a finite candidate list
      // first so zero digits and short numbers cannot trap the page in a loop.
      var opts = new Set([answer]);
      var candidates = [];
      function addCandidate(v) {
        if (v !== answer && v >= 0) candidates.push(v);
      }
      PLACES.slice(0, len).forEach(function (p) {
        addCandidate(digit * p.value);
        addCandidate(p.value);
        addCandidate(2 * p.value);
        addCandidate(5 * p.value);
      });
      for (var d = 0; d <= 9; d++) addCandidate(d * place.value);
      shuffle(candidates).forEach(function (v) {
        if (opts.size < 4) opts.add(v);
      });
      var fallback = place.value;
      while (opts.size < 4) {
        opts.add(answer + fallback);
        fallback += place.value;
      }
      ansEl.innerHTML = '';
      shuffle(Array.from(opts)).forEach(function (opt) {
        var btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = opt.toLocaleString('en-GB');
        btn.addEventListener('click', function () { judge(btn, opt, answer); });
        ansEl.appendChild(btn);
      });
      fb.textContent = ''; fb.className = 'feedback';
    }
    function judge(btn, picked, answer) {
      Array.from(ansEl.children).forEach(function (b) { b.disabled = true; });
      if (picked === answer) {
        btn.classList.add('correct');
        state.score++;
        state.alt += rnd(120, 220);
        altEl.textContent = state.alt;
        fb.textContent = '✔ Lift‑off!'; fb.className = 'feedback good';
        // bump rocket up
        var y = -260 + (state.score * 20);
        rocketG.setAttribute('transform', 'translate(80,' + (260 - state.score * 20) + ')');
      } else {
        btn.classList.add('wrong');
        Array.from(ansEl.children).forEach(function (b) {
          if (b.textContent === answer.toLocaleString('en-GB')) b.classList.add('correct');
        });
        fb.textContent = '✖ It was ' + answer.toLocaleString('en-GB');
        fb.className = 'feedback bad';
      }
      scoreEl.textContent = state.score;
      setTimeout(nextQ, 900);
    }
    function finish() {
      endP.hidden = false;
      resultEl.textContent = 'You reached ' + state.alt + 'km! Score: ' + state.score + '/' + TOTAL + '.';
      if (state.score > getBest('place')) {
        setBest('place', state.score);
        resultEl.textContent += ' New best!';
      }
    }
    if (restart) restart.addEventListener('click', function () {
      state = { q: 0, score: 0, alt: 0 };
      scoreEl.textContent = 0; altEl.textContent = 0;
      rocketG.setAttribute('transform', 'translate(80,260)');
      endP.hidden = true;
      nextQ();
    });
    nextQ();
  })();

  // =========================================================================
  // GAME 5 — MENTAL MARATHON
  // =========================================================================
  (function marathon() {
    var pick = document.getElementById('mar-pick');
    var setup = document.getElementById('mar-setup');
    var game = document.getElementById('mar-game');
    var endP = document.getElementById('mar-end');
    var qEl = document.getElementById('mar-question');
    var input = document.getElementById('mar-input');
    var submit = document.getElementById('mar-submit');
    var skip = document.getElementById('mar-skip');
    var fb = document.getElementById('mar-feedback');
    var scoreEl = document.getElementById('mar-score');
    var timeEl = document.getElementById('mar-time');
    var bestEl = document.getElementById('mar-best');
    var resultEl = document.getElementById('mar-result');
    var restart = document.getElementById('mar-restart');
    if (!pick) return;

    var DIFF = {
      easy:   { add: [1, 20], sub: [1, 20], mul: [2, 6],  div: false },
      medium: { add: [1, 100], sub: [1, 100], mul: [2, 12], div: [2, 12] },
      hard:   { add: [10, 999], sub: [10, 999], mul: [2, 50], div: [2, 12] }
    };
    var state = { d: 'medium', score: 0, time: 60, current: 0, timer: null };
    bestEl.textContent = getBest('marathon');

    Object.keys(DIFF).forEach(function (k) {
      var b = document.createElement('button');
      b.className = 'answer-btn';
      b.textContent = k.charAt(0).toUpperCase() + k.slice(1);
      b.addEventListener('click', function () { startMar(k); });
      pick.appendChild(b);
    });

    function startMar(d) {
      state = { d: d, score: 0, time: 60, current: 0, timer: null };
      setup.hidden = true; endP.hidden = true; game.hidden = false;
      scoreEl.textContent = 0; timeEl.textContent = 60;
      nextQ();
      state.timer = setInterval(tick, 1000);
      input.focus();
    }
    function nextQ() {
      var diff = DIFF[state.d];
      var ops = ['+', '-', '×'];
      if (diff.div) ops.push('÷');
      var op = ops[rnd(0, ops.length - 1)];
      var a, b, ans;
      if (op === '+') {
        a = rnd(diff.add[0], diff.add[1]); b = rnd(diff.add[0], diff.add[1]);
        ans = a + b;
      } else if (op === '-') {
        a = rnd(diff.sub[0], diff.sub[1]); b = rnd(diff.sub[0], a);
        ans = a - b;
      } else if (op === '×') {
        a = rnd(diff.mul[0], diff.mul[1]); b = rnd(diff.mul[0], diff.mul[1]);
        ans = a * b;
      } else {
        // division — make sure divides evenly
        b = rnd(diff.div[0], diff.div[1]);
        ans = rnd(diff.div[0], diff.div[1]);
        a = b * ans;
      }
      state.current = ans;
      qEl.textContent = a + ' ' + op + ' ' + b + ' = ?';
      input.value = ''; input.focus();
      fb.textContent = ''; fb.className = 'feedback';
    }
    function tick() {
      state.time--; timeEl.textContent = state.time;
      if (state.time <= 0) finish();
    }
    function check() {
      var v = parseInt(input.value, 10);
      if (isNaN(v)) { input.focus(); return; }
      if (v === state.current) {
        state.score++; scoreEl.textContent = state.score;
        fb.textContent = '✔'; fb.className = 'feedback good';
      } else {
        fb.textContent = '✖ ' + state.current; fb.className = 'feedback bad';
      }
      setTimeout(nextQ, 300);
    }
    function finish() {
      clearInterval(state.timer);
      game.hidden = true; endP.hidden = false;
      resultEl.textContent = 'You scored ' + state.score + ' (difficulty: ' + state.d + ').';
      if (state.score > getBest('marathon')) {
        setBest('marathon', state.score);
        bestEl.textContent = state.score;
        resultEl.textContent += ' New best!';
      }
    }
    if (submit) submit.addEventListener('click', check);
    if (skip) skip.addEventListener('click', function () {
      fb.textContent = 'Skipped — was ' + state.current; fb.className = 'feedback bad';
      setTimeout(nextQ, 250);
    });
    if (input) input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); check(); }
    });
    if (restart) restart.addEventListener('click', function () {
      endP.hidden = true; setup.hidden = false;
    });
  })();

})();
