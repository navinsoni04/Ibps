// Priority ke hisaab se tasks lagana. Medium default hai, isliye sirf High (1) aur Low (3) save hote hain.
const TaskPriority = (() => {
  const root = document.getElementById('v');
  const MEDIUM = 2;
  const LEVELS = [[1, 'High'], [MEDIUM, 'Medium'], [3, 'Low']];

  function badge(level) {
    if (level !== 1 && level !== 3) return '';
    return ` <span class="task-priority" data-priority="${level}">${level === 1 ? 'High' : 'Low'} priority</span>`;
  }

  function button(list, count) {
    if (count < 2) return '';
    return `<button type="button" class="task-move task-arrange" data-arrange="${list}" aria-haspopup="dialog"><span aria-hidden="true">↕</span> Priority se lagao</button>`;
  }

  function store(target, key, level) {
    if (level === MEDIUM) delete target[key];
    else target[key] = level;
  }

  const lists = {
    day: {
      title: 'Aaj ke tasks priority se lagao',
      note: '',
      read: (day) => plan(day).map((task) => ({
        id: task.key, tag: task.s, name: task.t, level: S.taskPriority[task.key] ?? MEDIUM,
        from: task.origin === day ? '' : `Din ${task.origin} se`,
      })),
      write(day, rows) {
        for (const row of rows) store(S.taskPriority, row.id, row.level);
        S.taskOrder[day] = rows.map((row) => row.id);
      },
    },
    own: {
      title: 'Apne tasks priority se lagao',
      note: 'Roz wale tasks ki priority aur order har din badlega.',
      read: (day) => ownFor(day).map((task) => ({
        id: task.id, tag: task.d === 0 ? 'ROZ' : 'MERA', name: task.t, level: task.p ?? MEDIUM, from: '',
      })),
      write(day, rows) {
        // Doosre dino ke tasks apni jagah rehte hain; sirf is din ke slots badalte hain.
        const visible = new Map(ownFor(day).map((task) => [task.id, task]));
        const next = rows.map((row) => visible.get(row.id));
        rows.forEach((row, index) => store(next[index], 'p', row.level));
        S.own = S.own.map((task) => visible.has(task.id) ? next.shift() : task);
      },
    },
  };

  function rowElement(row) {
    const item = document.createElement('li');
    item.className = 'arrange-row';
    item.dataset.id = row.id;
    item.dataset.priority = row.level;
    const name = esc(row.name + (row.from && ` (${row.from})`));
    item.innerHTML = `<span class="arrange-handle" aria-hidden="true">⠿</span>
      <span class="arrange-name"><span class="pill">${esc(row.tag)}</span> ${row.from ? `<span class="task-origin">${row.from}</span> ` : ''}${esc(row.name)}</span>
      <span class="arrange-controls">
        <select aria-label="Priority: ${name}">${LEVELS.map(([level, label]) =>
          `<option value="${level}"${level === row.level ? ' selected' : ''}>${label}</option>`).join('')}</select>
        <button type="button" class="task-move" data-step="-1" aria-label="Upar karo: ${name}">↑</button>
        <button type="button" class="task-move" data-step="1" aria-label="Neeche karo: ${name}">↓</button>
      </span>`;
    return item;
  }

  function open(name) {
    const list = lists[name];
    const day = VD;
    const before = list.read(day);
    const dialog = document.createElement('dialog');
    dialog.className = 'card task-move-dialog arrange-dialog';
    dialog.setAttribute('aria-labelledby', 'arrange-title');
    dialog.innerHTML = `<h2 id="arrange-title">${list.title}</h2>
      <p class="sub">High, Medium ya Low chuno — High wale apne aap upar aa jaayenge. Phir ⠿ pakad ke ya ↑ ↓ se order badlo. ${list.note}</p>
      <ol class="arrange-list"></ol>
      <p class="arrange-status" role="status"></p>
      <div class="task-move-actions">
        <button type="button" class="btn btn-secondary" data-cancel>Cancel</button>
        <button type="button" class="btn" data-save>Save order</button>
      </div>`;
    const ol = dialog.querySelector('ol');
    const status = dialog.querySelector('[role="status"]');
    const actions = dialog.querySelector('.task-move-actions');
    ol.append(...before.map(rowElement));

    const levelOf = (item) => Number(item.dataset.priority);

    function refreshArrows() {
      const items = [...ol.children];
      items.forEach((item, index) => {
        item.querySelector('[data-step="-1"]').disabled = index === 0;
        item.querySelector('[data-step="1"]').disabled = index === items.length - 1;
      });
    }

    function settled(item) {
      refreshArrows();
      const position = [...ol.children].indexOf(item) + 1;
      status.textContent = `${item.querySelector('.arrange-name').textContent.trim()}: ab number ${position}`;
    }

    ol.addEventListener('change', (event) => {
      const item = event.target.closest('li');
      item.dataset.priority = event.target.value;
      ol.append(...[...ol.children].sort((a, b) => levelOf(a) - levelOf(b)));
      settled(item);
      event.target.focus({ preventScroll: true });
      item.scrollIntoView({ block: 'nearest' });
    });

    ol.addEventListener('click', (event) => {
      const arrow = event.target.closest('[data-step]');
      if (!arrow) return;
      const item = arrow.closest('li');
      if (arrow.dataset.step === '-1') item.previousElementSibling?.before(item);
      else item.nextElementSibling?.after(item);
      settled(item);
      (arrow.disabled ? item.querySelector('[data-step]:not(:disabled)') : arrow).focus({ preventScroll: true });
      item.scrollIntoView({ block: 'nearest' });
    });

    ol.addEventListener('pointerdown', (event) => {
      const handle = event.target.closest('.arrange-handle');
      if (!handle || event.button !== 0) return;
      event.preventDefault();
      const item = handle.closest('li');
      const drag = new AbortController();
      let y = event.clientY;
      let frame;

      function place() {
        // Lambi list mein kinaare tak le jaane par dialog khud scroll hota hai.
        if (y < dialog.getBoundingClientRect().top + 56) dialog.scrollTop -= 12;
        else if (y > actions.getBoundingClientRect().top - 40) dialog.scrollTop += 12;
        const next = [...ol.children].find((other) => {
          if (other === item) return false;
          const { top, height } = other.getBoundingClientRect();
          return y < top + height / 2;
        });
        if (next !== (item.nextElementSibling ?? undefined)) ol.insertBefore(item, next ?? null);
        frame = requestAnimationFrame(place);
      }

      function stop() {
        drag.abort();
        cancelAnimationFrame(frame);
        item.classList.remove('is-dragging');
        settled(item);
      }

      item.classList.add('is-dragging');
      const options = { signal: drag.signal };
      window.addEventListener('pointermove', (move) => {
        if (move.pointerId === event.pointerId) y = move.clientY;
      }, options);
      for (const type of ['pointerup', 'pointercancel']) {
        window.addEventListener(type, (end) => { if (end.pointerId === event.pointerId) stop(); }, options);
      }
      dialog.addEventListener('close', stop, options);
      frame = requestAnimationFrame(place);
    });

    dialog.querySelector('[data-cancel]').addEventListener('click', () => dialog.close());
    dialog.querySelector('[data-save]').addEventListener('click', () => {
      const rows = [...ol.children].map((item) => ({ id: item.dataset.id, level: levelOf(item) }));
      dialog.close();
      if (rows.every((row, index) => row.id === before[index].id && row.level === before[index].level)) return;
      list.write(day, rows);
      save();
      show();
      root.querySelector(`[data-arrange="${name}"]`)?.focus({ preventScroll: true });
      msg('Tasks ka naya order save ho gaya.');
    });
    dialog.addEventListener('close', () => dialog.remove());

    refreshArrows();
    root.append(dialog);
    dialog.showModal();
  }

  root.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-arrange]');
    if (trigger) open(trigger.dataset.arrange);
  });

  return { badge, button };
})();
