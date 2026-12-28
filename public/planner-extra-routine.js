function extraRoutineCard(day) {
  const prelims = day % 2 === 1;
  const level = prelims ? 'Prelims' : 'Mains';
  const quant = prelims ? 'Arithmetic' : 'Data Interpretation (DI)';
  const tasks = [
    ['xrpu', 'Puzzle practice', 120],
    ['xrmi', 'Miscellaneous reasoning', 30],
    ['xrsm', 'Speed Maths', 30],
    ['xrqt', quant, 120],
    ['xrpf', 'Perfection Class', 60],
    ['xred', 'Editorial', 60],
    ['xrvc', 'Vocabulary', 30],
    ['xrrl', '120 Rule', 30],
  ];
  const done = tasks.filter(([id]) => S.done[day + id]).length;
  const hours = tasks.reduce((total, [, , minutes]) => total + minutes, 0) / 60;
  const rows = tasks.map(([id, title, minutes]) => {
    const checked = Boolean(S.done[day + id]);
    const duration = minutes < 60 ? `${minutes} min` : `${minutes / 60} hr`;
    return `<div class="task-entry">
      <label class="task${checked ? ' done' : ''}">
        <input type="checkbox" id="task-${day}${id}"${checked ? ' checked' : ''} onchange="toggle(${day}, '${id}')">
        <span class="t"><b>${title}</b><small>${duration}</small></span>
      </label>
    </div>`;
  }).join('');

  return `<section class="card target-card extra-routine" id="extra-routine" tabindex="-1" aria-labelledby="extra-routine-title">
    <div class="target-head">
      <div>
        <h2 id="extra-routine-title">Extra daily routine</h2>
        <p class="sub target-date">${level} · ${quant} · ${hours} hrs</p>
      </div>
      <span class="pill">${done} / ${tasks.length} tasks</span>
    </div>
    <p class="extra-routine-reminder"><strong>Daily reminder</strong> · <span lang="hi-Latn">Medhak kuwa k</span></p>
    <progress class="bar" aria-label="Extra daily routine tasks complete" value="${done}" max="${tasks.length}"></progress>
    ${rows}
  </section>`;
}
