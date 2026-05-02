/* Sports Zone games — penalty, cricket, athletics, swimming.
   Each is a self-contained IIFE. No dependencies, no tracking. */
(function () {
  'use strict';

  function rnd(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function getBest(name) { try { return parseInt(localStorage.getItem('sm-best-' + name) || '0', 10); } catch (e) { return 0; } }
  function setBest(name, v) { try { localStorage.setItem('sm-best-' + name, String(v)); } catch (e) {} }
  function avg(arr) { return arr.reduce(function (s, x) { return s + x; }, 0) / arr.length; }
  function round2(x) { return Math.round(x * 100) / 100; }

  // ----- Tab switcher -------------------------------------------------------
  document.addEventListener('DOMContentLoaded', function () {
    var tabs = document.querySelectorAll('#sport-tabs button');
    var panels = {
      penalty: document.getElementById('sport-penalty'),
      cricket: document.getElementById('sport-cricket'),
      athletics: document.getElementById('sport-athletics'),
      swim: document.getElementById('sport-swim')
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
    tabs.forEach(function (b) { b.addEventListener('click', function () { activate(b.dataset.game); }); });
    var initial = (location.hash || '').replace('#', '');
    if (initial && panels[initial]) activate(initial); else activate('penalty');
  });

  // =========================================================================
  // PENALTY SHOOTOUT
  // =========================================================================
  (function penalty() {
    var qEl = document.getElementById('pen-question');
    var input = document.getElementById('pen-input');
    var submit = document.getElementById('pen-submit');
    var fb = document.getElementById('pen-feedback');
    var aim = document.getElementById('pen-aim');
    var scoreEl = document.getElementById('pen-score');
    var savedEl = document.getElementById('pen-saved');
    var bestEl = document.getElementById('pen-best');
    var endP = document.getElementById('pen-end');
    var resultEl = document.getElementById('pen-result');
    var restart = document.getElementById('pen-restart');
    var keeper = document.getElementById('keeper');
    var ball = document.getElementById('ball');
    if (!qEl) return;

    // 5 zones: top-left, bottom-left, centre, bottom-right, top-right
    var ZONES = [
      { x: 105, y: 60 }, { x: 130, y: 130 }, { x: 200, y: 100 },
      { x: 270, y: 130 }, { x: 295, y: 60 }
    ];
    var state = { round: 0, score: 0, saved: 0, currentMaths: 0, mathsCorrect: false };
    bestEl.textContent = getBest('penalty');

    function nextRound() {
      if (state.round >= 5) return finish();
      state.round++;
      // maths warm-up — multiplication or addition
      var a, b, ans, op;
      if (Math.random() < 0.5) { a = rnd(2, 12); b = rnd(2, 12); ans = a * b; op = '×'; }
      else { a = rnd(20, 90); b = rnd(10, 50); ans = a + b; op = '+'; }
      state.currentMaths = ans;
      state.mathsCorrect = false;
      qEl.textContent = 'Penalty ' + state.round + ' of 5 — solve: ' + a + ' ' + op + ' ' + b;
      input.value = ''; input.focus();
      fb.textContent = ''; fb.className = 'feedback';
      aim.hidden = true;
      Array.from(aim.querySelectorAll('button')).forEach(function (b) { b.disabled = false; });
      // Reset visuals
      ball.setAttribute('cx', 200); ball.setAttribute('cy', 190);
      keeper.setAttribute('transform', 'translate(200,80)');
    }

    function checkMaths() {
      var v = parseInt(input.value, 10);
      if (isNaN(v)) { input.focus(); return; }
      if (v === state.currentMaths) {
        state.mathsCorrect = true;
        fb.textContent = '✔ Maths sorted! Now pick your spot.'; fb.className = 'feedback good';
      } else {
        state.mathsCorrect = false;
        fb.textContent = '✖ It was ' + state.currentMaths + '. The keeper is reading you!'; fb.className = 'feedback bad';
      }
      aim.hidden = false;
    }

    function shoot(zone) {
      Array.from(aim.querySelectorAll('button')).forEach(function (b) { b.disabled = true; });
      var keeperZone = rnd(0, 4);
      // If maths was wrong, keeper is more likely to guess right (dive at your zone)
      if (!state.mathsCorrect && Math.random() < 0.5) keeperZone = zone;

      var target = ZONES[zone];
      var keeperT = ZONES[keeperZone];

      // Animate ball + keeper using setAttribute over time
      var steps = 12; var step = 0;
      var startX = 200, startY = 190;
      var kStartX = 200, kStartY = 80;
      var anim = setInterval(function () {
        step++;
        var t = step / steps;
        ball.setAttribute('cx', startX + (target.x - startX) * t);
        ball.setAttribute('cy', startY + (target.y - startY) * t);
        keeper.setAttribute('transform', 'translate(' +
          (kStartX + (keeperT.x - kStartX) * t) + ',' +
          (kStartY + (keeperT.y - kStartY) * t) + ')');
        if (step >= steps) {
          clearInterval(anim);
          var saved = (zone === keeperZone);
          if (saved) {
            state.saved++; savedEl.textContent = state.saved;
            fb.textContent = '🥅 Saved!'; fb.className = 'feedback bad';
          } else {
            state.score++; scoreEl.textContent = state.score;
            fb.textContent = '⚽ GOAL!'; fb.className = 'feedback good';
          }
          setTimeout(nextRound, 1200);
        }
      }, 50);
    }

    function finish() {
      var section = document.getElementById('pen-game');
      if (section) section.hidden = true;
      endP.hidden = false;
      resultEl.textContent = 'You scored ' + state.score + ' out of 5 penalties.';
      if (state.score > getBest('penalty')) {
        setBest('penalty', state.score); bestEl.textContent = state.score;
        resultEl.textContent += ' New best!';
      }
    }

    if (submit) submit.addEventListener('click', checkMaths);
    if (input) input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); checkMaths(); }
    });
    aim.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () { shoot(parseInt(b.dataset.aim, 10)); });
    });
    if (restart) restart.addEventListener('click', function () {
      state = { round: 0, score: 0, saved: 0, currentMaths: 0, mathsCorrect: false };
      scoreEl.textContent = 0; savedEl.textContent = 0;
      var section = document.getElementById('pen-game');
      if (section) section.hidden = false;
      endP.hidden = true;
      nextRound();
    });
    nextRound();
  })();

  // =========================================================================
  // CRICKET RUN CHASE
  // =========================================================================
  (function cricket() {
    var pick = document.getElementById('ck-pick');
    var setup = document.getElementById('ck-setup');
    var game = document.getElementById('ck-game');
    var endP = document.getElementById('ck-end');
    var qEl = document.getElementById('ck-question');
    var input = document.getElementById('ck-input');
    var fb = document.getElementById('ck-feedback');
    var runsPick = document.getElementById('ck-runs-pick');
    var runsEl = document.getElementById('ck-runs');
    var targetEl = document.getElementById('ck-target');
    var livesEl = document.getElementById('ck-lives');
    var resultEl = document.getElementById('ck-result');
    var restart = document.getElementById('ck-restart');
    if (!pick) return;

    var MATCHES = [
      { name: 'T10 Friendly', target: 30 },
      { name: 'School Cup',   target: 60 },
      { name: 'County Final', target: 100 }
    ];
    var state = { target: 0, runs: 0, lives: 3, current: 0, awaitingShot: false, locked: false };

    MATCHES.forEach(function (m) {
      var b = document.createElement('button');
      b.className = 'answer-btn';
      b.innerHTML = m.name + '<br><small>Target: ' + m.target + '</small>';
      b.addEventListener('click', function () { startMatch(m.target); });
      pick.appendChild(b);
    });

    function startMatch(target) {
      state = { target: target, runs: 0, lives: 3, current: 0, awaitingShot: false, locked: false };
      setup.hidden = true; endP.hidden = true; game.hidden = false;
      runsEl.textContent = 0; targetEl.textContent = target; livesEl.textContent = 3;
      ball();
    }

    function ball() {
      // Difficulty scales with runs needed
      var remaining = state.target - state.runs;
      var hardish = remaining < 15;
      var a, b, op, ans;
      var t = rnd(0, hardish ? 3 : 2);
      if (t === 0) { a = rnd(10, 99); b = rnd(10, 99); ans = a + b; op = '+'; }
      else if (t === 1) { a = rnd(50, 200); b = rnd(10, 50); ans = a - b; op = '−'; }
      else if (t === 2) { a = rnd(2, 12); b = rnd(2, 12); ans = a * b; op = '×'; }
      else { var r = rnd(2, 12); ans = rnd(2, 12); a = r * ans; b = r; op = '÷'; }
      state.current = ans;
      state.awaitingShot = false;
      state.locked = false;
      qEl.textContent = a + ' ' + op + ' ' + b + ' = ?';
      input.disabled = false;
      input.value = ''; input.focus();
      fb.textContent = ''; fb.className = 'feedback';
      runsPick.hidden = true;
      Array.from(runsPick.querySelectorAll('button')).forEach(function (b) { b.disabled = false; });
    }

    function check() {
      if (state.awaitingShot || state.locked) return;
      var v = parseInt(input.value, 10);
      if (isNaN(v)) { input.focus(); return; }
      if (v === state.current) {
        state.awaitingShot = true;
        input.disabled = true;
        fb.textContent = '✔ Stay at the crease — pick your shot!'; fb.className = 'feedback good';
        runsPick.hidden = false;
      } else {
        state.locked = true;
        input.disabled = true;
        state.lives--; livesEl.textContent = state.lives;
        fb.textContent = '✖ Bowled out! Answer was ' + state.current + '.'; fb.className = 'feedback bad';
        if (state.lives <= 0) return finish(false);
        setTimeout(ball, 1100);
      }
    }

    function takeRuns(r) {
      if (!state.awaitingShot) return;
      state.awaitingShot = false;
      state.locked = true;
      Array.from(runsPick.querySelectorAll('button')).forEach(function (b) { b.disabled = true; });
      // Risk increases with bigger shots
      var caughtChance = r === 6 ? 0.30 : r === 4 ? 0.18 : r === 3 ? 0.12 : 0.04;
      if (Math.random() < caughtChance) {
        state.lives--; livesEl.textContent = state.lives;
        fb.textContent = '🏏 CAUGHT going for ' + r + '! '; fb.className = 'feedback bad';
        if (state.lives <= 0) return finish(false);
      } else {
        state.runs += r; runsEl.textContent = state.runs;
        fb.textContent = '🏏 ' + r + ' run' + (r > 1 ? 's' : '') + '!'; fb.className = 'feedback good';
        if (state.runs >= state.target) return finish(true);
      }
      setTimeout(ball, 1100);
    }

    function finish(won) {
      game.hidden = true; endP.hidden = false;
      resultEl.textContent = won
        ? '🏆 Match won! ' + state.runs + '/' + state.target + ' with ' + state.lives + ' wicket' + (state.lives > 1 ? 's' : '') + ' to spare.'
        : '😔 All out for ' + state.runs + '. Target was ' + state.target + '.';
    }

    if (input) input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); check(); }
    });
    runsPick.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () { takeRuns(parseInt(b.dataset.runs, 10)); });
    });
    if (restart) restart.addEventListener('click', function () {
      input.disabled = false;
      endP.hidden = true; setup.hidden = false;
    });
  })();

  // =========================================================================
  // ATHLETICS STADIUM
  // =========================================================================
  (function athletics() {
    var eventEl = document.getElementById('at-event');
    var tableEl = document.getElementById('at-table');
    var qEl = document.getElementById('at-question');
    var input = document.getElementById('at-input');
    var submit = document.getElementById('at-submit');
    var fb = document.getElementById('at-feedback');
    var scoreEl = document.getElementById('at-score');
    var endP = document.getElementById('at-end');
    var resultEl = document.getElementById('at-result');
    var restart = document.getElementById('at-restart');
    if (!eventEl) return;

    var EVENTS = [
      { name: '100m sprint', unit: 's', range: [12, 18], decimals: 2 },
      { name: '400m run',    unit: 's', range: [55, 95], decimals: 1 },
      { name: 'Long jump',   unit: 'm', range: [3, 5],   decimals: 2 },
      { name: 'High jump',   unit: 'm', range: [1.0, 1.6], decimals: 2 },
      { name: 'Javelin',     unit: 'm', range: [10, 30], decimals: 1 }
    ];

    var state = { idx: 0, score: 0, current: null };

    function nextEvent() {
      if (state.idx >= 5) return finish();
      var ev = EVENTS[state.idx]; state.idx++;
      eventEl.textContent = 'Event ' + state.idx + ': ' + ev.name;
      // 4 athletes
      var names = shuffle(['Aisha', 'Ben', 'Cara', 'Dev', 'Esi', 'Finn', 'Gemma', 'Henry']).slice(0, 4);
      var values = [];
      for (var i = 0; i < 4; i++) {
        var v = ev.range[0] + Math.random() * (ev.range[1] - ev.range[0]);
        values.push(parseFloat(v.toFixed(ev.decimals)));
      }
      // Render table
      var html = '<thead><tr><th style="text-align:left;padding:.4rem;">Athlete</th><th style="text-align:right;padding:.4rem;">Result (' + ev.unit + ')</th></tr></thead><tbody>';
      for (var j = 0; j < 4; j++) {
        html += '<tr><td style="padding:.4rem;border-top:1px solid var(--c-line);">' + names[j] + '</td><td style="padding:.4rem;text-align:right;border-top:1px solid var(--c-line);font-family:Consolas,monospace;">' + values[j].toFixed(ev.decimals) + '</td></tr>';
      }
      html += '</tbody>';
      tableEl.innerHTML = html;

      // Pick a question type
      var qType = rnd(0, 3);
      var question, answer;
      var lowerIsBetter = (ev.unit === 's');
      if (qType === 0) {
        question = 'What is the average ' + ev.name + ' result? (to 2 d.p.)';
        answer = round2(avg(values));
      } else if (qType === 1) {
        question = 'What is the difference between the best and worst result? (to 2 d.p.)';
        var sorted = values.slice().sort(function (a, b) { return a - b; });
        answer = round2(sorted[sorted.length - 1] - sorted[0]);
      } else if (qType === 2) {
        question = 'Who came first? (Type 1, 2, 3 or 4 — top to bottom in the table.)';
        var idx, target;
        if (lowerIsBetter) { target = Math.min.apply(null, values); }
        else { target = Math.max.apply(null, values); }
        idx = values.indexOf(target);
        answer = idx + 1;
      } else {
        // Sum of all results (for fun arithmetic)
        question = 'What is the sum of all four results? (to 2 d.p.)';
        answer = round2(values.reduce(function (s, x) { return s + x; }, 0));
      }
      state.current = answer;
      qEl.textContent = question;
      input.value = ''; input.focus();
      fb.textContent = ''; fb.className = 'feedback';
    }

    function check() {
      var v = parseFloat(input.value);
      if (isNaN(v)) { input.focus(); return; }
      var ok = Math.abs(v - state.current) < 0.06; // tolerance for rounding
      if (ok) {
        state.score++; scoreEl.textContent = state.score;
        fb.textContent = '✔ Correct!'; fb.className = 'feedback good';
      } else {
        fb.textContent = '✖ It was ' + state.current; fb.className = 'feedback bad';
      }
      setTimeout(nextEvent, 1100);
    }

    function finish() {
      var section = document.getElementById('at-game');
      if (section) section.hidden = true;
      endP.hidden = false;
      resultEl.textContent = 'You scored ' + state.score + '/5.' +
        (state.score === 5 ? ' Gold medal!' : state.score >= 3 ? ' Silver medal!' : ' Try again to climb the podium!');
    }

    if (submit) submit.addEventListener('click', check);
    if (input) input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); check(); }
    });
    if (restart) restart.addEventListener('click', function () {
      state = { idx: 0, score: 0, current: null };
      scoreEl.textContent = 0;
      var section = document.getElementById('at-game');
      if (section) section.hidden = false;
      endP.hidden = true;
      nextEvent();
    });
    nextEvent();
  })();

  // =========================================================================
  // SWIMMING POOL LENGTHS
  // =========================================================================
  (function swimming() {
    var qEl = document.getElementById('sw-question');
    var input = document.getElementById('sw-input');
    var submit = document.getElementById('sw-submit');
    var fb = document.getElementById('sw-feedback');
    var stroke = document.getElementById('sw-stroke');
    var distEl = document.getElementById('sw-dist');
    var targetEl = document.getElementById('sw-target');
    var energyEl = document.getElementById('sw-energy');
    var endP = document.getElementById('sw-end');
    var resultEl = document.getElementById('sw-result');
    var restart = document.getElementById('sw-restart');
    var swimmer = document.getElementById('swimmer');
    if (!qEl) return;

    var TARGET = 400; // metres
    var POOL = 25;    // metres per length
    var state = { dist: 0, energy: 10, current: 0, dirRight: true };
    targetEl.textContent = TARGET;

    function next() {
      if (state.dist >= TARGET) return finish(true);
      if (state.energy <= 0) return finish(false);
      // Maths challenge — multiples of 25, length conversions, etc.
      var t = rnd(0, 3);
      var q, a;
      if (t === 0) {
        var lengths = rnd(2, 16);
        q = lengths + ' lengths × 25 m = ? m';
        a = lengths * 25;
      } else if (t === 1) {
        var m = rnd(1, 12) * 25;
        q = m + ' m ÷ 25 m = ? lengths';
        a = m / 25;
      } else if (t === 2) {
        var len = rnd(2, 8);
        var time = rnd(20, 40);
        q = 'You swim ' + len + ' lengths in ' + (len * time) + ' seconds. How long is one length (in seconds)?';
        a = time;
      } else {
        var dist1 = rnd(1, 8) * 25;
        var dist2 = rnd(1, 8) * 25;
        q = dist1 + ' m + ' + dist2 + ' m = ? m';
        a = dist1 + dist2;
      }
      state.current = a;
      qEl.textContent = q;
      input.value = ''; input.focus();
      fb.textContent = ''; fb.className = 'feedback';
      stroke.hidden = true;
      Array.from(stroke.querySelectorAll('button')).forEach(function (b) { b.disabled = false; });
    }

    function check() {
      var v = parseInt(input.value, 10);
      if (isNaN(v)) { input.focus(); return; }
      if (v === state.current) {
        fb.textContent = '✔ Choose your stroke!'; fb.className = 'feedback good';
        stroke.hidden = false;
      } else {
        state.energy = Math.max(0, state.energy - 2);
        energyEl.textContent = state.energy;
        fb.textContent = '✖ It was ' + state.current + '. (Lost 2 energy.)';
        fb.className = 'feedback bad';
        if (state.energy <= 0) return finish(false);
        setTimeout(next, 1000);
      }
    }

    function pickStroke(lengths, energyCost) {
      Array.from(stroke.querySelectorAll('button')).forEach(function (b) { b.disabled = true; });
      var added = lengths * POOL;
      state.dist = Math.min(TARGET, state.dist + added);
      state.energy = Math.min(15, Math.max(0, state.energy - energyCost));
      distEl.textContent = state.dist;
      energyEl.textContent = state.energy;
      // Animate swimmer along pool — proportional to total dist
      var pct = state.dist / TARGET;
      var x = 20 + pct * 360;
      swimmer.setAttribute('cx', x);
      fb.textContent = '🏊 +' + added + ' m';
      fb.className = 'feedback good';
      setTimeout(next, 900);
    }

    function finish(won) {
      var section = document.getElementById('sw-game');
      if (section) section.hidden = true;
      endP.hidden = false;
      resultEl.textContent = won
        ? '🏊 You completed ' + TARGET + ' m! Brilliant swim.'
        : '😅 You ran out of energy at ' + state.dist + ' m. Build up that stamina!';
    }

    if (submit) submit.addEventListener('click', check);
    if (input) input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); check(); }
    });
    stroke.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () {
        pickStroke(parseInt(b.dataset.stroke, 10), parseInt(b.dataset.cost, 10));
      });
    });
    if (restart) restart.addEventListener('click', function () {
      state = { dist: 0, energy: 10, current: 0, dirRight: true };
      distEl.textContent = 0; energyEl.textContent = 10;
      swimmer.setAttribute('cx', 20);
      var section = document.getElementById('sw-game');
      if (section) section.hidden = false;
      endP.hidden = true;
      next();
    });
    next();
  })();

})();
