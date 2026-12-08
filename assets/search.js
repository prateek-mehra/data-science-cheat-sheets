// Search box on index.html. Data comes from assets/search-index.js, loaded on first use.
(function () {
  var box = document.getElementById('q'), clear = document.getElementById('q-clear');
  var status = document.getElementById('q-status'), list = document.getElementById('results');
  var browse = document.getElementById('browse'), data = null, loading = false, failed = false;

  // Each change keeps the text's length, so positions also hold in the original.
  function norm(text) { return text.toLowerCase().replace(/[-‐‑–—_]/g, ' ').replace(/[’‘]/g, "'"); }

  function load() {
    if (data || loading) return;
    loading = true;
    failed = false;
    var s = document.createElement('script');
    s.src = 'assets/search-index.js';
    s.onload = function () {
      data = window.SEARCH_INDEX.map(function (e) {
        return { e: e, sheet: norm(e.s), title: norm(e.t), texts: e.x.map(norm) };
      });
      run();
    };
    s.onerror = function () { loading = false; failed = true; s.remove(); run(); };
    document.head.appendChild(s);
  }

  function count(text, word) {
    var n = 0;
    for (var i = text.indexOf(word); i > -1; i = text.indexOf(word, i + word.length)) n++;
    return n;
  }
  function startsWord(text, word) {
    for (var i = text.indexOf(word); i > -1; i = text.indexOf(word, i + 1)) {
      if (i === 0 || !/[a-z0-9]/.test(text[i - 1])) return true;
    }
    return false;
  }

  // For several words, each must start a word, and one of 1 or 2 letters must be the whole word ("k means").
  function hasWord(text, word) {
    for (var i = text.indexOf(word); i > -1; i = text.indexOf(word, i + 1)) {
      var before = i === 0 || !/[a-z0-9]/.test(text[i - 1]);
      var after = word.length > 2 || !/[a-z0-9]/.test(text[i + word.length] || '');
      if (before && after) return true;
    }
    return false;
  }

  // A card matches if it holds every word. Best: in the title, then as a whole phrase, then by count.
  function search(query) {
    var words = query.split(/\s+/);
    return data.map(function (d) {
      var all = d.title + ' \n ' + d.sheet + ' \n ' + d.texts.join(' \n ');
      if (!words.every(function (w) { return words.length > 1 ? hasWord(all, w) : all.indexOf(w) > -1; })) return null;
      var phrase = all.indexOf(query) > -1;
      var marks = phrase ? [query] : words;
      var n = marks.reduce(function (sum, w) {
        return sum + count(d.title, w) + d.texts.reduce(function (t, x) { return t + count(x, w); }, 0);
      }, 0);
      if (!n) n = 1;
      var score = Math.min(n, 12) + (phrase ? 20 : 0) + (startsWord(all, marks[0]) ? 15 : 0);
      if (d.title === query) score += 100;
      if (words.every(function (w) { return startsWord(d.title, w); })) score += 60;
      else if (words.every(function (w) { return d.title.indexOf(w) > -1; })) score += 30;
      var best = 0, top = -1;
      d.texts.forEach(function (x, i) {
        var s = marks.reduce(function (t, w) { return t + (x.indexOf(w) > -1 ? 10 : 0) + (startsWord(x, w) ? 5 : 0); }, 0);
        if (s && x.length < 30) s -= 4;
        if (s > top) { top = s; best = i; }
      });
      return { e: d.e, marks: marks, n: n, score: score, text: d.e.x[best] || '' };
    }).filter(Boolean).sort(function (a, b) { return b.score - a.score; });
  }

  function cut(text, marks) {
    var at = -1, t = norm(text);
    marks.forEach(function (w) { var i = t.indexOf(w); if (i > -1 && (at < 0 || i < at)) at = i; });
    var from = Math.max(0, at - 70), to = Math.min(text.length, from + 210);
    if (from) from = text.indexOf(' ', from) + 1;
    if (to < text.length) to = Math.max(text.lastIndexOf(' ', to), Math.max(at, 0) + 1);
    return (from ? '… ' : '') + text.slice(from, to) + (to < text.length ? ' …' : '');
  }

  function el(tag, cls, parent) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (parent) parent.appendChild(e);
    return e;
  }
  function mark(parent, text, marks) {
    var t = norm(text), i = 0;
    while (i < text.length) {
      var at = -1, len = 0;
      marks.forEach(function (w) {
        var k = t.indexOf(w, i);
        if (k > -1 && (at < 0 || k < at || (k === at && w.length > len))) { at = k; len = w.length; }
      });
      if (at < 0) break;
      parent.append(text.slice(i, at));
      el('mark', '', parent).textContent = text.slice(at, at + len);
      i = at + len;
    }
    parent.append(text.slice(i));
  }
  function plural(n, word) { return n + ' ' + word + (n === 1 ? '' : 's'); }

  function run() {
    var typed = box.value.trim(), query = norm(typed).replace(/\s+/g, ' ').trim();
    clear.hidden = !box.value;
    var on = query.length > 1;
    browse.hidden = on;
    list.textContent = '';
    status.textContent = typed && !on ? 'Keep typing' : '';
    try { history.replaceState(null, '', on ? '#q=' + encodeURIComponent(typed) : location.pathname + location.search); } catch (e) {}
    if (!on) return;
    if (failed) { status.textContent = "Couldn't load the search data. Reload the page to try again."; return; }
    if (!data) { status.textContent = 'Searching…'; load(); return; }
    var hits = search(query), sheets = {};
    hits.forEach(function (h) { sheets[h.e.s] = 1; });
    status.textContent = hits.length
      ? plural(hits.length, 'result') + ' in ' + plural(Object.keys(sheets).length, 'sheet')
      : 'No results for "' + typed + '". Try fewer or shorter words.';
    hits.forEach(function (h) {
      var li = el('li', 'result', list), a = el('a', '', li), parts = h.e.u.split('#');
      a.href = parts[0] + '?q=' + encodeURIComponent(typed) + (parts[1] ? '#' + parts[1] : '');
      el('span', 'where', a).textContent = h.e.s + (h.n > 1 ? ' · ' + h.n + ' mentions' : '');
      mark(el('span', 'title', a), h.e.t, h.marks);
      mark(el('span', 'snippet', li), cut(h.text, h.marks), h.marks);
    });
  }

  function fromHash() {
    var m = location.hash.match(/^#q=(.*)$/);
    if (!m) return;
    try { box.value = decodeURIComponent(m[1]); } catch (e) { return; }
    load();
    run();
  }

  box.addEventListener('focus', load);
  box.addEventListener('input', run);
  clear.addEventListener('click', function () { box.value = ''; run(); box.focus(); });
  document.getElementById('search').addEventListener('submit', function (e) { e.preventDefault(); box.blur(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && document.activeElement !== box) { e.preventDefault(); box.focus(); box.select(); }
    if (e.key === 'Escape' && document.activeElement === box) { box.value = ''; run(); }
  });
  window.addEventListener('pageshow', fromHash);
  fromHash();
})();
