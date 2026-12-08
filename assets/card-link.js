// Lets a search result open one card of a sheet: sheet.html?q=words#card-id
// Gives each card without an id of its own one made from its heading, opens the card and highlights the words.
(function () {
  function slug(text) {
    // Must match slug() in tools/build_search_index.py.
    return 'card-' + text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }
  function norm(text) { return text.toLowerCase().replace(/[-‐‑–—_]/g, ' ').replace(/[’‘]/g, "'"); }

  document.querySelectorAll('section').forEach(function (s) {
    var h = s.querySelector('h2');
    if (h && (!s.id || document.getElementById(s.id) !== s)) {
      var id = slug(h.textContent.replace(/\s+/g, ' ').trim());
      if (!document.getElementById(id)) s.id = id;
    }
  });

  function target() {
    var id = location.hash.slice(1);
    try { id = decodeURIComponent(id); } catch (e) {}
    return id && document.getElementById(id);
  }

  function openUp(el) {
    for (var d = el.closest('details'); d; d = d.parentElement && d.parentElement.closest('details')) d.open = true;
  }

  function show() {
    var card = target();
    if (!card) return;
    var own = card.tagName === 'SECTION' ? card.querySelector('details') : null;
    if (own) own.open = true;
    openUp(card);
    var query = norm(new URLSearchParams(location.search).get('q') || '').trim();
    var first = query.length > 1 ? highlight(card, query) : null;
    (first || card).scrollIntoView({ block: first ? 'center' : 'start' });
  }

  // Marks matches without changing the page, so formulas are left alone.
  function highlight(card, query) {
    var walker = document.createTreeWalker(card, NodeFilter.SHOW_TEXT);
    var found = function (words) {
      var ranges = [], node;
      walker.currentNode = card;
      while ((node = walker.nextNode())) {
        if (node.parentElement.closest('script, style, mjx-container')) continue;
        var text = norm(node.data);
        words.forEach(function (w) {
          for (var i = text.indexOf(w); i > -1; i = text.indexOf(w, i + w.length)) {
            var r = document.createRange();
            r.setStart(node, i);
            r.setEnd(node, i + w.length);
            ranges.push(r);
          }
        });
      }
      return ranges;
    };
    var ranges = found([query]);
    if (!ranges.length) ranges = found(query.split(/\s+/).filter(function (w) { return w.length > 1; }));
    ranges.forEach(function (r) { openUp(r.startContainer.parentElement); });
    if (window.CSS && CSS.highlights && window.Highlight) {
      var h = new Highlight();
      ranges.forEach(function (r) { h.add(r); });
      CSS.highlights.set('search', h);
      if (!document.getElementById('search-highlight')) {
        var style = document.createElement('style');
        style.id = 'search-highlight';
        style.textContent = '::highlight(search) { background: #fff0a8; color: #172026; }';
        document.head.appendChild(style);
      }
    }
    var body = ranges.filter(function (r) { return !r.startContainer.parentElement.closest('h2'); });
    return body.length ? body[0].startContainer.parentElement : null;
  }

  window.addEventListener('hashchange', show);
  show();
  // Formulas change the page's height once drawn, so line up again.
  window.addEventListener('load', function () {
    var math = window.MathJax && MathJax.startup && MathJax.startup.promise;
    if (math) math.then(show); else show();
  });
})();
