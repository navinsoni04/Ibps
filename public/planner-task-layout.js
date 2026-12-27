function scheduledTaskDay(key) {
  return S.taskDays[key] ?? parseInt(key, 10);
}

function plan(day) {
  const tasks = defaultPlan(day).map((task) => ({ ...task, key: day + task.id, origin: day }))
    .filter((task) => scheduledTaskDay(task.key) === day);

  for (const [key, destination] of Object.entries(S.taskDays)) {
    const origin = parseInt(key, 10);
    if (destination !== day || origin === day) continue;
    const original = defaultPlan(origin).find((task) => origin + task.id === key);
    if (original) tasks.push({ ...original, key, origin });
  }

  const order = S.taskOrder[day];
  if (!order) return tasks;
  const positions = new Map(order.map((key, index) => [key, index]));
  return tasks.sort((a, b) => (positions.get(a.key) ?? order.length) - (positions.get(b.key) ?? order.length));
}

function taskEntry(task, day) {
  const checked = Boolean(S.done[task.key]);
  const origin = task.origin === day ? '' : ` <span class="task-origin">Din ${task.origin} se</span>`;
  return `<div class="task-entry">${taskPrep()}
    <div class="task-row">
      <label class="task${checked ? ' done' : ''}">
        <input type="checkbox" id="task-${task.key}" ${checked ? 'checked' : ''} onchange="toggle(${task.origin},'${task.id}')">
        <span class="t"><span class="pill${task.id === 'm' ? ' mock' : ''}">${task.s}</span>${TaskPriority.badge(S.taskPriority[task.key])}${origin}<b>${task.t}</b><small>${task.x}</small></span>
      </label>
      <button type="button" class="task-move" data-move-task="${task.key}" aria-haspopup="dialog" aria-label="Move ${esc(task.t)}${task.origin === day ? '' : ` (Din ${task.origin} se)`}">Move</button>
    </div>${taskMind()}${taskReminders(task.id)}
  </div>`;
}

const PlannerTaskMove = (() => {
  const root = document.getElementById('v');
  let lastMove;

  function notice(day) {
    if (lastMove?.state !== S || lastMove.from !== day) return '';
    const { to, key } = lastMove;
    return `<div class="task-move-notice"><p role="status">Task Din ${to} par move ho gaya.</p>
      <button type="button" class="task-move" data-view-moved="${to}" data-task-key="${key}">Din ${to} kholo</button></div>`;
  }

  function open(trigger) {
    const from = VD;
    const original = plan(from);
    const task = original.find((item) => item.key === trigger.dataset.moveTask);
    if (!task) return;

    const dialog = document.createElement('dialog');
    dialog.className = 'card task-move-dialog';
    dialog.setAttribute('aria-labelledby', 'task-move-title');
    dialog.innerHTML = `<h2 id="task-move-title">Move task</h2>
      <p class="task-move-name"></p>
      <form>
        <label for="task-move-day">Kis din?</label>
        <select id="task-move-day" name="day" autofocus></select>
        <label for="task-move-position">List mein kahan?</label>
        <select id="task-move-position" name="position"></select>
        <div class="task-move-actions">
          <button type="button" class="btn btn-secondary">Cancel</button>
          <button type="submit" class="btn">Save move</button>
        </div>
      </form>`;
    dialog.querySelector('.task-move-name').textContent = task.t;
    const form = dialog.querySelector('form');
    const dayField = form.elements.day;
    const positionField = form.elements.position;
    for (let day = 1; day <= TOT; day++) {
      dayField.add(new Option(`Din ${day} · ${fmt(dt(day))}${day === from ? ' (is din)' : ''}`, day));
    }
    dayField.value = from;

    function positions() {
      const day = Number(dayField.value);
      const others = plan(day).filter((item) => item.key !== task.key);
      positionField.replaceChildren(new Option('Sabse upar', 0));
      others.forEach((item, index) => {
        const movedFrom = item.origin === day ? '' : ` (Din ${item.origin} se)`;
        positionField.add(new Option(`${item.s} · ${item.t}${movedFrom} ke baad`, index + 1));
      });
      positionField.value = day === from ? original.indexOf(task) : others.length;
    }

    positions();
    dayField.addEventListener('change', positions);
    dialog.querySelector('button[type="button"]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => dialog.remove());
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const to = Number(dayField.value);
      const position = Number(positionField.value);
      dialog.close();
      if (to === from && position === original.indexOf(task)) return;

      const targetOrder = plan(to).filter((item) => item.key !== task.key).map((item) => item.key);
      targetOrder.splice(position, 0, task.key);
      if (to === task.origin) delete S.taskDays[task.key];
      else S.taskDays[task.key] = to;
      if (to !== from && S.taskOrder[from]) {
        S.taskOrder[from] = S.taskOrder[from].filter((key) => key !== task.key);
        if (!S.taskOrder[from].length) delete S.taskOrder[from];
      }
      S.taskOrder[to] = targetOrder;
      lastMove = to === from ? null : { state: S, from, to, key: task.key };
      save();
      show();
      if (to === from) {
        root.querySelector(`[data-move-task="${task.key}"]`).focus();
        msg('Task ki position badal gayi.');
      } else root.querySelector('[data-view-moved]').focus();
    });

    root.append(dialog);
    dialog.showModal();
  }

  root.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-move-task], [data-view-moved]');
    if (!trigger) return;
    if (trigger.hasAttribute('data-move-task')) return open(trigger);
    VD = Number(trigger.dataset.viewMoved);
    lastMove = null;
    show();
    root.querySelector(`[data-move-task="${trigger.dataset.taskKey}"]`)?.focus();
  });

  return { notice };
})();
