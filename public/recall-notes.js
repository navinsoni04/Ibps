/* Quick Recall ke editable points.
 * Badlav sirf isi browser mein (localStorage) save hote hain, server ya account par kuch nahi jaata.
 * Ek topic jahan-jahan dikhta hai, har jagah wahi edited points aate hain. */
const RecallNotes = (() => {
  const STORE = 'ibps-recall-notes-v1';
  const MAX_CHARS = 4000;
  const defaults = new Map(); // topic -> plan ke original points
  const drafts = new Map(); // place + topic -> abhi likha ja raha text (page redraw par bhi bacha rahe)
  let edits = read();

  const draftId = (place, topic) => `${place}|${topic}`;
  const isEdited = (topic) => Object.hasOwn(edits, topic);
  const points = (topic) => isEdited(topic) ? edits[topic] : defaults.get(topic);

  function read() {
    const clean = {};
    try {
      const data = JSON.parse(localStorage.getItem(STORE));
      for (const [topic, list] of Object.entries(data ?? {})) {
        if (Array.isArray(list) && list.length && list.every((point) => typeof point === 'string')) clean[topic] = list;
      }
    } catch { /* kharab data ya storage band: default points dikhao */ }
    return clean;
  }

  // Dusre tab ke badlav na mitein, isliye likhne se pehle taaza copy padho.
  function store(topic, list) {
    const next = read();
    if (list) next[topic] = list;
    else delete next[topic];
    try { localStorage.setItem(STORE, JSON.stringify(next)); } catch { return false; }
    edits = next;
    return true;
  }

  function body(place, topic) {
    const draft = drafts.get(draftId(place, topic));
    if (draft !== undefined) {
      return `<div class="rn-editor"><label>Har line mein ek point likho
<textarea rows="${Math.min(14, Math.max(6, draft.split('\n').length + 3))}" maxlength="${MAX_CHARS}" data-rn-text>
${esc(draft)}</textarea></label>
<div class="rn-actions"><button type="button" class="rn-btn is-solid" data-rn="save">Save karo</button><button type="button" class="rn-btn" data-rn="cancel">Cancel</button></div>
<p class="rn-hint">Sirf isi browser mein save hoga.</p></div>`;
    }
    return `${rcList(points(topic))}<div class="rn-actions"><button type="button" class="rn-btn" data-rn="edit" aria-label="Edit karo: ${esc(topic)}"><span aria-hidden="true">✏️</span> Edit karo</button>${
      isEdited(topic) ? `<button type="button" class="rn-btn" data-rn="reset" aria-label="Default points wapas lao: ${esc(topic)}">Default wapas lao</button><span class="rn-hint">Aapke points</span>` : ''}</div>`;
  }

  function html(place, topic, original) {
    defaults.set(topic, original);
    return `<div class="rn" data-rn-place="${esc(place)}" data-rn-topic="${esc(topic)}">${body(place, topic)}</div>`;
  }

  function draw(note) {
    note.innerHTML = body(note.dataset.rnPlace, note.dataset.rnTopic);
  }

  // Khule hue editors ko mat chhedo, baaki sab jagah naye points dikhao.
  function refresh(topic) {
    document.querySelectorAll('[data-rn-topic]').forEach((note) => {
      if (topic !== undefined && note.dataset.rnTopic !== topic) return;
      if (!drafts.has(draftId(note.dataset.rnPlace, note.dataset.rnTopic))) draw(note);
    });
  }

  document.addEventListener('input', (event) => {
    if (!event.target.matches('[data-rn-text]')) return;
    const { rnPlace, rnTopic } = event.target.closest('.rn').dataset;
    drafts.set(draftId(rnPlace, rnTopic), event.target.value);
  });

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-rn]');
    if (!button) return;
    const note = button.closest('.rn');
    const { rnPlace, rnTopic: topic } = note.dataset;
    const id = draftId(rnPlace, topic);
    const action = button.dataset.rn;

    if (action === 'edit') {
      drafts.set(id, points(topic).join('\n'));
      draw(note);
      note.querySelector('textarea').focus();
      return;
    }
    if (action === 'save') {
      const list = drafts.get(id).split('\n').map((point) => point.trim()).filter(Boolean);
      if (!list.length) {
        msg('Kam se kam 1 point likho');
        note.querySelector('textarea').focus();
        return;
      }
      const unchanged = list.join('\n') === defaults.get(topic).join('\n');
      if (!store(topic, unchanged ? null : list)) {
        msg('Is browser mein save nahi ho paaya');
        return;
      }
      msg('Quick Recall save ho gaya');
    }
    if (action === 'reset') {
      if (!confirm('Apne likhe points hata kar default points wapas laane hain?')) return;
      if (!store(topic, null)) {
        msg('Is browser mein save nahi ho paaya');
        return;
      }
      msg('Default points wapas aa gaye');
    }
    drafts.delete(id);
    refresh(topic);
    note.querySelector('[data-rn="edit"]').focus();
  });

  window.addEventListener('storage', (event) => {
    if (event.key !== STORE && event.key !== null) return;
    edits = read();
    refresh();
  });

  return { html, editing: (place, topic) => drafts.has(draftId(place, topic)) };
})();
