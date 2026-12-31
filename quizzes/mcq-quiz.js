/* Shared engine for the multiple-choice quizzes. The page sets <body data-quiz="key">, then loads
   <key>-question-bank.js, mcq-quizzes.js (quiz settings) and this file. Each question shows its four
   choices in a fresh random order; choices[0] in the bank is the correct one. Stage and difficulty
   are never shown. Finished rounds are POSTed to tools/quiz_server.py, which appends them to
   quizzes/<key>-rounds.js; the reports page builds a card from each. See AGENTS.md. */
(function () {
  const KEY = document.body.dataset.quiz;
  const CFG = window.MCQ_QUIZZES[KEY];
  const BANK = window[CFG.bank] || [];
  const TIME = { easy: 20, medium: 35, hard: 60 };
  /* Round sizes keep the AGENTS.md difficulty mix (~25% easy / 50% medium / 25% hard). */
  const ROUNDS = { lightning: { name: 'Lightning 5', easy: 1, medium: 3, hard: 1 },
                   quick: { name: 'Quick 10', easy: 2, medium: 5, hard: 3 },
                   full: { name: 'Full 30', easy: 7, medium: 15, hard: 8 } };
  const LETTERS = 'ABCD';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  document.title = CFG.name;
  document.querySelector('main').innerHTML = `
  <header>
    <div class="mascot" id="mascot">🤔</div>
    <div class="titles">
      <a class="back" href="../index.html">← Back to cheat sheets</a>
      <h1>${esc(CFG.name)}</h1>
      <div class="subtitle">Pick the right answer before the clock runs out.</div>
    </div>
  </header>
  <section id="start" class="card"><div class="center">
    <div class="q" style="font-size:18px">Ready? Pick a round</div>
    <ul class="rules">
      <li>Each round draws fresh questions from a bank of ${BANK.length}, spread across ${Object.keys(CFG.stages).length} topics: ${esc(CFG.blurb)}</li>
      <li>Every question has four choices and exactly one correct answer. Click it, or press <code>1</code>–<code>4</code> / <code>A</code>–<code>D</code>.</li>
      <li>Each question has its own countdown. When it runs out the question counts as unanswered.</li>
      <li><strong>+1</strong> correct · <strong>0</strong> skip / timeout · <strong>−1</strong> wrong. Press <code>Esc</code> to skip, <code>Enter</code> for the next question.</li>
    </ul><br>
    <div class="btns" style="justify-content:center">
      <button class="btn primary" data-round="lightning">⚡ Lightning · 5</button>
      <button class="btn" data-round="quick">Quick round · 10</button>
      <button class="btn" data-round="full">Full round · 30</button>
    </div>
    <p class="subtitle" style="margin-top:14px"><a href="${CFG.reports}">Past reports →</a></p>
  </div></section>
  <section id="quiz" class="hidden">
    <div class="bar"><div class="pips" id="pips"></div><div class="score" id="score">0 pts</div></div>
    <div class="card">
      <div class="card-head"><span id="qnum">Q1</span>
        <span class="timer" id="timer"><svg class="ring" viewBox="0 0 26 26"><circle class="track" cx="13" cy="13" r="10"/><circle class="prog" id="ringProg" cx="13" cy="13" r="10" stroke-dasharray="62.83" stroke-dashoffset="0"/></svg><span class="secs" id="secs"></span></span>
      </div>
      <div class="card-body">
        <p class="q" id="qtext"></p>
        <pre class="code hidden" id="qcode"></pre>
        <div class="choices" id="choices"></div>
        <div class="btns">
          <button class="btn" id="skipBtn">Skip</button>
          <button class="btn primary hidden" id="nextBtn">Next →</button>
          <span class="kbd" id="kbdHint"></span>
        </div>
        <div class="feedback" id="feedback"></div>
      </div>
    </div>
  </section>
  <section id="results" class="hidden">
    <div class="card"><div class="center" style="padding-bottom:12px">
      <div class="q" style="font-size:20px" id="resultTitle"></div>
      <div class="subtitle" id="resultSub"></div>
      <div class="metrics" id="metrics"></div>
      <div class="btns" style="justify-content:center">
        <button class="btn primary" id="againBtn">Play again</button>
        <a id="reportLink" href="${CFG.reports}"><button class="btn">View full report →</button></a>
      </div>
      <p class="subtitle" style="margin-top:10px" id="saveNote"></p>
    </div></div>
    <h2 class="sec">Learnings noted</h2>
    <div id="learnings"></div>
  </section>`;

  const $ = id => document.getElementById(id);
  let QUESTIONS = [], round = null, lastKind = 'quick';
  let idx = 0, score = 0, results = [], timerId = null, remaining = 0, limit = 0, answered = false, startedAt = 0, shown = [];
  const CIRC = 62.83;

  function shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function buildRound(kind) {
    // Exact difficulty mix per round; within it, always take a question from the least-used stage
    // so short rounds cover as many topics as possible (ties broken at random).
    round = ROUNDS[kind];
    const chosen = [], used = {};
    for (const d of ['hard', 'medium', 'easy']) {
      const pool = shuffle(BANK.filter(q => q.difficulty === d));
      for (let k = 0; k < round[d] && pool.length; k++) {
        let best = 0;
        pool.forEach((q, i) => { if ((used[q.stage] || 0) < (used[pool[best].stage] || 0)) best = i; });
        const q = pool.splice(best, 1)[0];
        chosen.push(q); used[q.stage] = (used[q.stage] || 0) + 1;
      }
    }
    return shuffle(chosen);
  }
  function mood(face, anim) {
    const m = $('mascot'); m.textContent = face;
    m.classList.remove('bounce', 'shake'); void m.offsetWidth;
    if (anim) m.classList.add(anim);
  }
  function renderPips() {
    $('pips').innerHTML = QUESTIONS.map((_, i) => `<span class="${results[i] ? results[i].status : (i === idx ? 'current' : '')}"></span>`).join('');
    $('score').textContent = `${score} pt${Math.abs(score) === 1 ? '' : 's'}`;
  }
  function start(kind) {
    if (kind) lastKind = kind;
    QUESTIONS = buildRound(lastKind);
    idx = 0; score = 0; results = []; startedAt = Date.now();
    $('start').classList.add('hidden'); $('results').classList.add('hidden'); $('quiz').classList.remove('hidden');
    show();
  }
  function show() {
    const q = QUESTIONS[idx]; answered = false;
    shown = shuffle(q.choices);
    $('qnum').textContent = `Q${idx + 1} / ${QUESTIONS.length}`;
    $('qtext').textContent = q.q;
    $('qcode').textContent = q.code || ''; $('qcode').classList.toggle('hidden', !q.code);
    $('choices').innerHTML = shown.map((c, i) => `<button class="choice" data-i="${i}"><span class="key">${LETTERS[i]}</span><span>${esc(c)}</span></button>`).join('');
    $('feedback').className = 'feedback';
    $('skipBtn').classList.remove('hidden'); $('nextBtn').classList.add('hidden');
    $('kbdHint').textContent = '1–4 or A–D = answer · Esc = skip';
    mood('🤔'); renderPips();
    limit = TIME[q.difficulty]; remaining = limit; q._t0 = Date.now(); tick();
    clearInterval(timerId); timerId = setInterval(() => { remaining--; tick(); if (remaining <= 0) finish('timeout'); }, 1000);
  }
  function tick() {
    $('secs').textContent = `${Math.max(remaining, 0)}s`;
    $('ringProg').style.strokeDashoffset = CIRC * (1 - Math.max(remaining, 0) / limit);
    $('timer').classList.toggle('low', remaining <= 5);
  }
  function finish(kind, pick) {
    if (answered) return; answered = true; clearInterval(timerId);
    const q = QUESTIONS[idx], answer = q.choices[0];
    const picked = kind === 'pick' ? shown[pick] : '';
    const status = kind === 'pick' ? (picked === answer ? 'correct' : 'wrong') : 'skip';
    score += status === 'correct' ? 1 : status === 'wrong' ? -1 : 0;
    results[idx] = { q, picked, shown: [...shown], status, kind: status === 'skip' ? kind : 'answer',
                     secs: Math.min(Math.round((Date.now() - q._t0) / 1000), limit), limit };
    document.querySelectorAll('.choice').forEach((b, i) => {
      b.disabled = true;
      if (shown[i] === answer) b.classList.add('right');
      else if (kind === 'pick' && i === pick) b.classList.add('picked-wrong');
      else b.classList.add('dim');
    });
    const fb = $('feedback');
    if (status === 'correct') { fb.className = 'feedback show ok'; fb.innerHTML = '<div class="verdict">✓ Correct! +1</div>'; mood('😄', 'bounce'); }
    else if (status === 'wrong') { fb.className = 'feedback show bad'; fb.innerHTML = `<div class="verdict">✗ Not quite (−1)</div>Answer: <strong>${esc(answer)}</strong>`; mood('😬', 'shake'); }
    else { fb.className = 'feedback show skip'; fb.innerHTML = `<div class="verdict">${kind === 'timeout' ? '⏰ Time’s up' : '↷ Skipped'} (0)</div>Answer: <strong>${esc(answer)}</strong>`; mood('😐'); }
    fb.innerHTML += `<div class="learn">💡 ${esc(q.learn)}</div>`;
    $('skipBtn').classList.add('hidden'); $('nextBtn').classList.remove('hidden');
    $('nextBtn').textContent = idx === QUESTIONS.length - 1 ? 'See results →' : 'Next →';
    $('kbdHint').textContent = 'Enter = next';
    $('nextBtn').focus(); renderPips();
  }
  function next() { idx++; if (idx < QUESTIONS.length) show(); else showResults(); }

  let lastDuration = 0;
  const count = st => results.filter(r => r.status === st).length;
  function showResults() {
    clearInterval(timerId);
    $('quiz').classList.add('hidden'); $('results').classList.remove('hidden');
    lastDuration = Math.round((Date.now() - startedAt) / 1000);
    const total = QUESTIONS.length, c = count('correct'), w = count('wrong'), s = count('skip'), att = c + w;
    const good = c >= total / 2;
    mood(good ? '😄' : '😬', good ? 'bounce' : null);
    $('resultTitle').textContent = c === total ? 'Perfect round!' : good ? 'Solid round!' : 'Worth another go';
    $('resultSub').textContent = `${round.name} · ${new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })} · total time ${fmt(lastDuration)}`;
    const m = [[score > 0 ? `+${score}` : score, 'Net score'], [`${c}/${total}`, 'Correct'], [w, 'Wrong'],
               [s, 'Skipped / timeout'], [att ? (100 * c / att).toFixed(1) + '%' : '—', 'Accuracy (attempted)'], [(100 * c / total).toFixed(1) + '%', 'Accuracy (all)']];
    $('metrics').innerHTML = m.map(([v, l]) => `<div class="metric"><strong>${v}</strong><span>${l}</span></div>`).join('');
    const order = results.map((r, i) => ({ r, i })).sort((a, b) => (a.r.status === 'correct') - (b.r.status === 'correct'));
    $('learnings').innerHTML = order.map(({ r, i }) => {
      const tag = r.status === 'correct' ? '<span class="tag ok">CORRECT</span>' : r.status === 'wrong' ? '<span class="tag bad">WRONG</span>' : `<span class="tag skip">${r.kind === 'timeout' ? 'TIMEOUT' : 'SKIPPED'}</span>`;
      const opts = r.shown.map((c, k) => `<li class="${c === r.q.choices[0] ? 'right' : c === r.picked ? 'picked' : ''}">${LETTERS[k]}. ${esc(c)}</li>`).join('');
      return `<div class="learning">${tag}<strong>Q${i + 1}. ${esc(r.q.q)}</strong>
        ${r.q.code ? `<pre>${esc(r.q.code)}</pre>` : ''}<ol class="opts">${opts}</ol>
        <div class="row"><b>You picked</b>${r.picked ? esc(r.picked) : '<i>nothing</i>'}</div>
        ${r.status !== 'correct' ? `<div class="row"><b>Answer</b>${esc(r.q.choices[0])}</div>` : ''}
        <div class="row"><b>Learned</b>${esc(r.q.learn)}</div>
        <div class="row"><b>Time</b>${r.secs}s of ${r.limit}s</div></div>`;
    }).join('');
    saveHistory();
  }

  /* When a round ends it is posted to the local save server (tools/quiz_server.py). If the server isn't
     running, the round waits in browser storage and is sent the next time the quiz is opened through it. */
  function pending() { try { return JSON.parse(localStorage.getItem(CFG.pendingKey) || '[]'); } catch (e) { return []; } }
  function setPending(list) { try { localStorage.setItem(CFG.pendingKey, JSON.stringify(list)); } catch (e) {} }
  async function flushPending() {
    const list = pending();
    if (!list.length || !location.protocol.startsWith('http')) return null;
    try {
      const res = await fetch(CFG.saveUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(list) });
      if (!res.ok) return null;
      const { numbers } = await res.json();
      const sent = new Set(list.map(r => r.uid));
      setPending(pending().filter(r => !sent.has(r.uid)));
      return numbers;
    } catch (e) { return null; }
  }
  async function saveHistory() {
    const rec = { uid: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, date: new Date().toISOString(),
      round: round.name, score, duration: lastDuration, limits: { ...TIME },
      items: results.map(r => ({ id: r.q.id, stage: r.q.stage, difficulty: r.q.difficulty, question: r.q.q, code: r.q.code || '',
        choices: r.shown, picked: r.picked, answer: r.q.choices[0], status: r.status, endedBy: r.kind, learn: r.q.learn, secs: r.secs, limit: r.limit })) };
    setPending([...pending(), rec]);
    $('saveNote').textContent = 'Saving to the repo…';
    const numbers = await flushPending();
    if (numbers) {
      const n = String(numbers[numbers.length - 1]).padStart(3, '0');
      $('reportLink').href = `${CFG.reports}#${CFG.prefix}-${n}`;
      $('saveNote').textContent = `Saved to the repo as ${CFG.name} ${n}.`;
    } else {
      $('reportLink').href = CFG.reports;
      $('saveNote').innerHTML = 'Not saved to the repo yet: the save server isn\'t running. It\'s kept in this browser and will be saved next time you open the quiz via <code>python3 tools/quiz_server.py</code>.';
    }
  }
  flushPending();

  document.querySelectorAll('[data-round]').forEach(b => { b.onclick = () => start(b.dataset.round); });
  $('choices').addEventListener('click', e => { const b = e.target.closest('.choice'); if (b && !answered) finish('pick', +b.dataset.i); });
  $('againBtn').onclick = () => start();
  $('skipBtn').onclick = () => finish('skip');
  $('nextBtn').onclick = next;
  document.addEventListener('keydown', e => {
    if ($('quiz').classList.contains('hidden') || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.toUpperCase();
    if (!answered && /^[1-4]$/.test(k)) finish('pick', +k - 1);
    else if (!answered && LETTERS.includes(k) && k.length === 1) finish('pick', LETTERS.indexOf(k));
    else if (e.key === 'Escape' && !answered) finish('skip');
    else if (e.key === 'Enter' && answered) { e.preventDefault(); next(); }
  });
})();
