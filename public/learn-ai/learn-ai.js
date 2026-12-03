(function () {
  'use strict';
  var KEY = 'learnai';
  var state = { done: {} };
  var save = function () {};

  var list = document.getElementById('chapter-list');
  var filters = document.getElementById('part-filters');
  var toast = document.getElementById('copy-toast');
  var activePart = -1;
  var total = LEARN_AI.length;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function chapterHtml(ch, i) {
    var done = !!state.done[ch.id];
    var steps = ch.steps.map(function (s) { return '<li><strong>' + esc(s[0]) + '</strong><span>' + esc(s[1]) + '</span></li>'; }).join('');
    var features = ch.features.map(function (f) { return '<div class="feature"><h4>' + esc(f[0]) + '</h4><p>' + esc(f[1]) + '</p></div>'; }).join('');
    var prompts = ch.prompts.map(function (p, j) {
      var pid = ch.id + '-p' + j;
      return '<figure class="prompt"><figcaption><span>' + esc(p[0]) + '</span><button class="copy" type="button" data-copy="' + pid + '">Copy prompt</button></figcaption><pre id="' + pid + '" tabindex="0">' + esc(p[1]) + '</pre></figure>';
    }).join('');
    var tips = ch.tips.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
    var avoid = ch.avoid.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
    var links = ch.links.length ? '<p class="tool-links"><span>Official links:</span> ' + ch.links.map(function (l) { return '<a href="' + esc(l[1]) + '" target="_blank" rel="noopener noreferrer">' + esc(l[0]) + ' ↗</a>'; }).join('') + '</p>' : '';
    return '<details class="chapter' + (done ? ' is-done' : '') + '" id="ch-' + ch.id + '" data-part="' + ch.part + '">' +
      '<summary><span class="ch-no">' + pad(i + 1) + '</span><span class="ch-head"><b>' + esc(ch.title) + '</b><small>' + esc(ch.tools) + '</small></span><span class="ch-meta"><span class="ch-time">' + ch.time + ' min</span><span class="ch-status">' + (done ? 'Done ✓' : '') + '</span></span></summary>' +
      '<div class="ch-body">' +
        '<p class="ch-summary">' + esc(ch.summary) + '</p>' +
        '<p>' + esc(ch.why) + '</p>' +
        '<h3>Shuru kaise karein</h3><ol class="steps">' + steps + '</ol>' +
        '<h3>Poora use: power features</h3><div class="features">' + features + '</div>' +
        '<h3>Ready-to-use prompts</h3><p class="muted">[brackets] wali jagah apni details bharo.</p>' + prompts +
        '<div class="tip-grid"><div class="tip-box"><h3>Pro tips</h3><ul>' + tips + '</ul></div><div class="tip-box avoid"><h3>Ye galti mat karna</h3><ul>' + avoid + '</ul></div></div>' +
        '<div class="practice"><p class="eyebrow">Practice task</p><p>' + esc(ch.task) + '</p>' +
          '<label class="done-toggle"><input type="checkbox" data-done="' + ch.id + '"' + (done ? ' checked' : '') + '><span>Task ho gaya, chapter complete</span></label></div>' +
        links +
      '</div></details>';
  }

  function render() {
    var html = '';
    LEARN_AI_PARTS.forEach(function (part, p) {
      if (activePart !== -1 && activePart !== p) return;
      html += '<div class="part"><p class="part-label"><span>' + esc(part.n) + '</span> ' + esc(part.t) + '</p><p class="part-desc">' + esc(part.d) + '</p>';
      LEARN_AI.forEach(function (ch, i) { if (ch.part === p) html += chapterHtml(ch, i); });
      html += '</div>';
    });
    list.innerHTML = html;
  }

  function renderFilters() {
    var html = '<button type="button" data-part="-1" aria-pressed="' + (activePart === -1) + '">Sab</button>';
    LEARN_AI_PARTS.forEach(function (part, p) { html += '<button type="button" data-part="' + p + '" aria-pressed="' + (activePart === p) + '">' + esc(part.t) + '</button>'; });
    filters.innerHTML = html;
  }

  function updateProgress() {
    var count = LEARN_AI.filter(function (ch) { return state.done[ch.id]; }).length;
    var next = LEARN_AI.filter(function (ch) { return !state.done[ch.id]; })[0];
    document.getElementById('meter-done').textContent = count;
    document.getElementById('meter-total').textContent = ' / ' + total;
    document.getElementById('meter-ring').setAttribute('stroke-dasharray', (count * 100 / total) + ' 100');
    var bar = document.getElementById('course-progress');
    bar.max = total; bar.value = count;
    var link = document.getElementById('next-link');
    if (next) {
      var n = LEARN_AI.indexOf(next) + 1;
      document.getElementById('next-copy').textContent = 'Chapter ' + n + ': ' + next.title + ' (' + next.time + ' min). ' + next.summary;
      link.href = '#ch-' + next.id;
      link.hidden = false;
    } else {
      document.getElementById('next-copy').textContent = 'Saare ' + total + ' chapters complete! Ab apna Smart AI System roz chalao aur har mahine ek naya feature try karo.';
      link.hidden = true;
    }
  }

  function openChapter(id, scroll) {
    var el = document.getElementById(id);
    if (!el && activePart !== -1) { activePart = -1; renderFilters(); render(); el = document.getElementById(id); }
    if (!el || el.tagName !== 'DETAILS') return;
    el.open = true;
    if (scroll) el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    var summary = el.querySelector('summary');
    if (summary) summary.focus({ preventScroll: true });
  }

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(showToast.t);
    showToast.t = setTimeout(function () { toast.classList.remove('show'); }, 1800);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      ok ? resolve() : reject();
    });
  }

  filters.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-part]');
    if (!b) return;
    activePart = Number(b.getAttribute('data-part'));
    renderFilters(); render();
  });

  list.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-copy]');
    if (!b) return;
    var pre = document.getElementById(b.getAttribute('data-copy'));
    copyText(pre.textContent).then(function () {
      b.textContent = 'Copied ✓'; showToast('Prompt copy ho gaya. Ab AI mein paste karo.');
      setTimeout(function () { b.textContent = 'Copy prompt'; }, 1600);
    }, function () { showToast('Copy nahi hua. Prompt select karke copy karo.'); });
  });

  list.addEventListener('change', function (e) {
    var id = e.target.getAttribute('data-done');
    if (!id) return;
    if (e.target.checked) state.done[id] = 1; else delete state.done[id];
    save();
    var ch = document.getElementById('ch-' + id);
    ch.classList.toggle('is-done', e.target.checked);
    ch.querySelector('.ch-status').textContent = e.target.checked ? 'Done ✓' : '';
    updateProgress();
    if (e.target.checked) showToast('Shabaash! Chapter complete.');
  });

  document.getElementById('next-link').addEventListener('click', function (e) {
    var href = this.getAttribute('href');
    if (href.indexOf('#ch-') !== 0) return;
    e.preventDefault();
    history.replaceState(null, '', href);
    openChapter(href.slice(1), true);
  });

  window.addEventListener('hashchange', function () { if (location.hash.indexOf('#ch-') === 0) openChapter(location.hash.slice(1), true); });

  renderFilters();
  var panel = document.getElementById('study-sync');
  import('/study-sync.js').then(function (sync) {
    save = sync.connectStudySync({ area: 'learn-ai', key: KEY, panel: panel, region: document.querySelector('main'),
      snapshot: function () { return state; },
      apply: function (data) {
        state.done = data?.done ?? {};
        render();
        updateProgress();
        if (location.hash.indexOf('#ch-') === 0) openChapter(location.hash.slice(1), false);
      },
    });
  }).catch(function () {
    panel.querySelector('[role="status"]').textContent = 'Progress sync load nahi hua. Page reload karke dobara try karo.';
  });
})();
