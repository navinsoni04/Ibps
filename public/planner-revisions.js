const PlannerRevisions = (() => {
  const intervals = [2, 4, 7, 15, 30];
  const dateLabel = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short' });
  let topics = [];

  function completedTopics() {
    const byTopic = new Map();
    const byDay = new Map();
    for (const key of Object.keys(S.done)) {
      const match = /^([1-9]\d{0,2})([cqregi])$/.exec(key);
      if (!S.done[key] || !match) continue;
      const [, origin, subject] = match;
      const day = Number(origin);
      if (day > TOT) continue;
      if (!byDay.has(day)) byDay.set(day, defaultPlan(day));
      const task = byDay.get(day).find((item) => item.id === subject);
      if (!task) continue;
      const title = task.rc.h;
      const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      const id = `revision:${subject}:${slug}`;
      const studied = scheduledTaskDay(key);
      const existing = byTopic.get(id);
      if (!existing || studied < existing.studied) byTopic.set(id, { id, title, subject: task.s, studied });
    }
    return [...byTopic.values()];
  }

  function dueKeys() {
    const due = new Map();
    for (const topic of completedTopics()) {
      for (const interval of intervals) {
        const day = topic.studied + interval;
        if (!due.has(day)) due.set(day, []);
        due.get(day).push(`${topic.id}:${interval}`);
      }
    }
    return due;
  }

  function card() {
    topics = completedTopics();
    return `<section class="card revision-log" id="revision-log" aria-labelledby="revision-title">
      <div class="revision-head">
        <h2 id="revision-title">Revisions log</h2>
        <span class="pill revision-count" data-revision-count role="status" hidden></span>
      </div>
      <p class="sub">Reviews fall 2, 4, 7, 15, and 30 days after a topic’s first completed plan date.</p>
      ${topics.length
        ? `<p class="sub revision-status" data-revision-status role="status">Loading revision checks…</p>
          <button type="button" class="btn btn-secondary recall-retry" data-recall-retry hidden>Retry</button>
          <div data-revision-list></div>`
        : '<p class="revision-empty">Mark a topic complete in the daily tasks to start its revision schedule.</p>'}
    </section>`;
  }

  function draw(state) {
    const list = document.querySelector('[data-revision-list]');
    if (!list) return;
    const panel = list.closest('.revision-log');
    const today = dayNo();
    const focused = list.contains(document.activeElement) ? document.activeElement.dataset.recallItem : undefined;
    const groups = { due: [], upcoming: [], complete: [] };
    let dueCount = 0;

    for (const topic of topics) {
      const checkpoints = intervals.map((interval) => {
        const key = `${topic.id}:${interval}`;
        const day = topic.studied + interval;
        return { key, day, interval, done: state.checked.has(key) };
      });
      const outstanding = checkpoints.filter((check) => !check.done);
      const next = outstanding[0]?.day ?? Infinity;
      dueCount += outstanding.filter((check) => check.day <= today).length;
      const group = next <= today ? 'due' : next < Infinity ? 'upcoming' : 'complete';
      groups[group].push({ ...topic, checkpoints, next });
    }

    function groupHtml(group, label) {
      const rows = groups[group];
      if (!rows.length) return '';
      const existing = list.querySelector(`[data-revision-group="${group}"]`);
      const open = (existing?.open ?? group === 'due')
        || rows.some((topic) => topic.checkpoints.some((check) => check.key === focused));
      rows.sort((a, b) => a.next - b.next || a.title.localeCompare(b.title));
      return `<details class="revision-group" data-revision-group="${group}"${open ? ' open' : ''}>
        <summary>${label} <span class="revision-group-count">${rows.length}</span></summary>
        <ul class="revision-topics">${rows.map((topic) => `<li class="revision-topic">
          <div class="revision-topic-name"><small>${esc(topic.subject)}</small><b>${esc(topic.title)}</b></div>
          <div class="revision-checkpoints">${topic.checkpoints.map((check) => {
            const date = dt(check.day);
            const pending = state.pending.has(check.key);
            const checked = state.pending.get(check.key) ?? check.done;
            const status = checked ? 'complete' : check.day < today ? 'overdue' : check.day === today ? 'due' : 'upcoming';
            const disabled = state.status !== 'ready' || (check.day > today && !checked);
            return `<label class="revision-check" data-revision-status="${status}">
              <input type="checkbox" data-recall-item="${check.key}" aria-label="${esc(topic.title)}, day ${check.interval}, ${dateLabel.format(date)}, ${status}"${checked ? ' checked' : ''}${disabled ? ' disabled' : ''}${pending ? ' aria-disabled="true"' : ''}>
              <span><b>+${check.interval} days</b><time datetime="${iso(date)}">${dateLabel.format(date)}</time></span>
            </label>`;
          }).join('')}</div>
        </li>`).join('')}</ul>
      </details>`;
    }

    const ready = state.status === 'ready';
    const count = panel.querySelector('[data-revision-count]');
    count.hidden = !ready;
    count.textContent = `${dueCount} due`;
    panel.querySelector('p[data-revision-status]').textContent = state.status === 'loading' ? 'Loading revision checks…'
      : state.status === 'error' ? 'Revision checks couldn’t load.'
      : state.pending.size ? 'Saving revision check…'
      : state.errors.has('revision') ? 'Revision check couldn’t save. Try again.' : '';
    panel.querySelector('[data-recall-retry]').hidden = state.status !== 'error';
    list.innerHTML = groupHtml('due', 'Due and overdue')
      + groupHtml('upcoming', 'Upcoming topics') + groupHtml('complete', 'Completed topics');
    if (focused) list.querySelector(`[data-recall-item="${focused}"]`)?.focus({ preventScroll: true });
  }

  return { card, draw, dueKeys };
})();
