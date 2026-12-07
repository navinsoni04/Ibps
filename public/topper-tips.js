/* "Time Management Tips — TOPPERS ke" slide.
 * Pure browser code: points isi browser mein (localStorage) save hote hain,
 * koi server call nahi. Edit button se heading, points, emoji aur style badlo. */
(function () {
  var root = document.getElementById('topper-tips');
  if (!root) return;

  var STORE = 'ibps-topper-tips-v1';
  var MAX_POINTS = 15;
  var STYLES = ['chalk', 'gold', 'rose', 'sky'];
  var DEFAULTS = {
    title: 'Time Management Tips — TOPPERS ke',
    style: 'chalk',
    points: [
      ['🌙', 'Kal ka plan *aaj raat* hi bana lo. Subah sirf follow karna hai, sochna nahi.'],
      ['⏱️', '*45 min* full focus, phir *15 min* break aur agle block ki planning.'],
      ['🌅', 'Sabse tough subject subah, jab dimaag *fresh* ho.'],
      ['📵', 'Padhai ke time phone *dusre kamre* mein. Notifications band.'],
      ['🔁', 'Roz raat *15 min recall*: aaj jo padha, bina kitaab dekhe yaad karo.'],
      ['📝', 'Mock jitna time lo, utna hi time uske *analysis* ko do.'],
      ['😴', '*7 ghante neend* zaroori hai. Thaka dimaag sabse zyada time waste karta hai.']
    ]
  };

  var titleEl = root.querySelector('[data-tips-title]');
  var listEl = root.querySelector('[data-tips-list]');
  var countEl = root.querySelector('[data-tips-count]');
  var editBtn = root.querySelector('[data-tips-edit]');
  var editor = root.querySelector('[data-tips-editor]');
  var titleInput = root.querySelector('[data-tips-title-input]');
  var editList = root.querySelector('[data-tips-edit-list]');
  var addBtn = root.querySelector('[data-tips-add]');
  var statusEl = root.querySelector('[data-tips-status]');
  var styleBtns = root.querySelectorAll('[data-style-pick]');
  var state = read();
  var saveTimer;

  render();

  editBtn.addEventListener('click', function () { setEditing(editor.hidden); });
  root.querySelector('[data-tips-done]').addEventListener('click', function () {
    setEditing(false);
    say('Slide save ho gayi ✔');
  });
  root.querySelector('[data-tips-reset]').addEventListener('click', function () {
    if (!confirm('Apne likhe points hata kar default points wapas laane hain?')) return;
    state = clone(DEFAULTS);
    write();
    render();
    renderEditor();
    say('Default points wapas aa gaye.');
  });
  addBtn.addEventListener('click', function () {
    if (state.points.length >= MAX_POINTS) return;
    state.points.push(['⭐', '']);
    write();
    render();
    renderEditor();
    var inputs = editList.querySelectorAll('textarea');
    if (inputs.length) inputs[inputs.length - 1].focus();
  });
  titleInput.addEventListener('input', function () {
    state.title = titleInput.value;
    renderSlide();
    queueSave();
  });
  styleBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.style = btn.getAttribute('data-style-pick');
      write();
      render();
    });
  });

  editList.addEventListener('input', function (event) {
    var row = event.target.closest('[data-index]');
    if (!row) return;
    var i = Number(row.getAttribute('data-index'));
    if (event.target.matches('[data-emoji]')) state.points[i][0] = event.target.value;
    else state.points[i][1] = event.target.value;
    renderSlide();
    queueSave();
  });
  editList.addEventListener('click', function (event) {
    var btn = event.target.closest('button[data-act]');
    if (!btn) return;
    var i = Number(btn.closest('[data-index]').getAttribute('data-index'));
    var act = btn.getAttribute('data-act');
    var j = act === 'up' ? i - 1 : i + 1;
    if (act === 'del') state.points.splice(i, 1);
    else if (j >= 0 && j < state.points.length) state.points.splice(j, 0, state.points.splice(i, 1)[0]);
    else return;
    write();
    render();
    renderEditor();
    var target = editList.querySelector('[data-index="' + Math.min(act === 'del' ? i : j, state.points.length - 1) + '"] [data-act="' + act + '"]');
    if (target && !target.disabled) target.focus();
    else addBtn.focus();
  });

  function setEditing(on) {
    editor.hidden = !on;
    editBtn.setAttribute('aria-pressed', String(on));
    editBtn.textContent = on ? '👀 Preview' : '✏️ Edit karo';
    root.classList.toggle('is-editing', on);
    if (on) { renderEditor(); titleInput.focus(); }
    else { state.points = state.points.filter(function (p) { return p[1].trim(); }); write(); render(); }
  }

  function render() {
    root.setAttribute('data-style', state.style);
    styleBtns.forEach(function (btn) {
      btn.setAttribute('aria-checked', String(btn.getAttribute('data-style-pick') === state.style));
    });
    addBtn.disabled = state.points.length >= MAX_POINTS;
    renderSlide();
  }

  function renderSlide() {
    titleEl.textContent = state.title.trim() || DEFAULTS.title;
    var filled = state.points.filter(function (p) { return p[1].trim(); });
    countEl.textContent = filled.length + (filled.length === 1 ? ' point' : ' points');
    listEl.innerHTML = filled.length ? filled.map(function (p, i) {
      return '<li><span class="point-num" aria-hidden="true">' + pad(i + 1) + '</span>' +
        '<span class="point-emoji" aria-hidden="true">' + esc(p[0].trim() || '⭐') + '</span>' +
        '<span class="point-text">' + style(p[1]) + '</span></li>';
    }).join('') : '<li class="slide-empty">Abhi koi point nahi. "Edit karo" dabao aur apna pehla point likho.</li>';
  }

  function renderEditor() {
    titleInput.value = state.title;
    var last = state.points.length - 1;
    editList.innerHTML = state.points.map(function (p, i) {
      var n = i + 1;
      return '<li data-index="' + i + '">' +
        '<input type="text" class="edit-emoji" data-emoji maxlength="8" value="' + esc(p[0]) + '" aria-label="Point ' + n + ' ka emoji">' +
        '<textarea rows="2" maxlength="220" placeholder="Point ' + n + ' likho…" aria-label="Point ' + n + '">' + esc(p[1]) + '</textarea>' +
        '<span class="edit-row-actions">' +
        '<button type="button" data-act="up" aria-label="Point ' + n + ' upar karo"' + (i === 0 ? ' disabled' : '') + '>↑</button>' +
        '<button type="button" data-act="down" aria-label="Point ' + n + ' niche karo"' + (i === last ? ' disabled' : '') + '>↓</button>' +
        '<button type="button" data-act="del" class="is-del" aria-label="Point ' + n + ' hatao">✕</button>' +
        '</span></li>';
    }).join('');
  }

  function style(text) {
    return esc(text.trim()).replace(/\*([^*]+)\*/g, '<mark>$1</mark>');
  }

  function queueSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () { write(); say('Save ho gaya ✔'); }, 400);
  }

  function say(text) {
    statusEl.textContent = text;
    clearTimeout(say.t);
    say.t = setTimeout(function () { statusEl.textContent = ''; }, 2500);
  }

  function read() {
    try {
      var data = JSON.parse(localStorage.getItem(STORE));
      if (data && Array.isArray(data.points)) {
        return {
          title: typeof data.title === 'string' ? data.title.slice(0, 80) : DEFAULTS.title,
          style: STYLES.indexOf(data.style) !== -1 ? data.style : DEFAULTS.style,
          points: data.points.filter(function (p) {
            return Array.isArray(p) && typeof p[0] === 'string' && typeof p[1] === 'string';
          }).slice(0, MAX_POINTS).map(function (p) { return [p[0].slice(0, 8), p[1].slice(0, 220)]; })
        };
      }
    } catch (e) { /* purana ya kharab data: default use karo */ }
    return clone(DEFAULTS);
  }

  function write() {
    clearTimeout(saveTimer);
    try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { say('Is browser mein save nahi ho paaya.'); }
  }

  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }
  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
})();
