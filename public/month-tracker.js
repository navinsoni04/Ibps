const MonthTracker = (() => {
  const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const monthLabel = new Intl.DateTimeFormat('en-IN', { month: 'long', year: 'numeric' });

  function percent({ done, total }) {
    if (!total || !done) return 0;
    // Only a fully finished day or month may read 100%.
    return done === total ? 100 : Math.min(99, Math.max(1, Math.round(done * 100 / total)));
  }

  function planDay(date) {
    return (Date.parse(`${date}T00:00:00Z`) - Date.parse(`${S.start}T00:00:00Z`)) / 864e5 + 1;
  }

  function ownTasks(day) {
    return (S.own ?? []).filter((task) => {
      if (task.d === day || task.x[day]) return true;
      // Own task ids begin with their creation time, so a new "Roz" task leaves earlier days alone.
      return task.d === 0 && day >= planDay(iso(new Date(parseInt(task.id.slice(0, 8), 36))));
    });
  }

  function score(day, revisions, checks) {
    const tasks = plan(day);
    const own = ownTasks(day);
    const recall = PlannerRecall.itemKeys(day);
    const due = revisions.get(day) ?? [];
    const recalled = checks(day);
    const revised = checks(0);
    return {
      done: tasks.filter((task) => S.done[task.key]).length + own.filter((task) => task.x[day]).length
        + recall.filter(recalled).length + due.filter(revised).length,
      total: tasks.length + own.length + recall.length + due.length,
    };
  }

  function monthKey(day) {
    return iso(dt(day)).slice(0, 7);
  }

  function line(value) {
    return `<span class="month-line" aria-hidden="true"><i style="width:${value}%"></i></span>`;
  }

  function monthHtml(month, revisions, checks) {
    const [year, number] = month.split('-').map(Number);
    const first = new Date(year, number - 1, 1);
    const length = new Date(year, number, 0).getDate();
    const offset = (first.getDay() + 6) % 7;
    const weeks = Math.ceil((offset + length) / 7);
    const today = dayNo();
    const firstDay = planDay(`${month}-01`);
    const sum = { done: 0, total: 0 };
    let todayScore;

    function cell(row, week) {
      const date = week * 7 + row - offset + 1;
      if (date < 1 || date > length) return '<td></td>';
      const day = firstDay + date - 1;
      const inPlan = day >= 1 && day <= TOT;
      let value = '';
      if (inPlan && checks) {
        const result = score(day, revisions, checks);
        if (day <= today || result.done) {
          sum.done += result.done;
          sum.total += result.total;
          value = percent(result);
          if (day === today) todayScore = result;
        }
      }
      return `<td><div class="month-day${inPlan ? '' : ' month-off'}"${day === today ? ' aria-current="date"' : ''}>
        <span class="month-date">${date}</span>${value === '' ? '' : `<b>${value}%</b>`}${inPlan ? line(value || 0) : ''}</div></td>`;
    }

    const rows = weekdays.map((name, row) => `<tr><th scope="row">${name}</th>${
      Array.from({ length: weeks }, (_, week) => cell(row, week)).join('')}</tr>`).join('');
    const total = percent(sum);
    const title = monthLabel.format(first);
    const foot = !todayScore ? ''
      : todayScore.done === todayScore.total ? '<p class="month-today"><span aria-hidden="true">✓</span> Aaj ka sab complete</p>'
      : `<p class="month-today"><span aria-hidden="true">✕</span> Aaj ${percent(todayScore)}% hua · ${todayScore.total - todayScore.done} baaki</p>`;
    return `<article class="month">
      <div class="month-head"><h3>${title}</h3>${sum.total ? `<b>${total}%</b>` : ''}</div>
      ${line(total)}
      <table><caption>${title}: har din kitna % complete hua</caption>
        <thead><tr><td></td>${Array.from({ length: weeks }, (_, week) => `<th scope="col"><abbr title="Week ${week + 1}">W${week + 1}</abbr></th>`).join('')}</tr></thead>
        <tbody>${rows}</tbody></table>${foot}
    </article>`;
  }

  function monthsHtml(months, checks) {
    const revisions = PlannerRevisions.dueKeys();
    return months.map((month) => monthHtml(month, revisions, checks)).join('');
  }

  // Without a day the card holds every month of the plan.
  function card(day) {
    const months = day ? [monthKey(day)]
      : [...new Set(Array.from({ length: TOT }, (_, index) => monthKey(index + 1)))];
    return `<section class="card month-tracker" id="month-tracker" aria-labelledby="month-tracker-title">
      <div class="month-tracker-head"><h2 id="month-tracker-title">${day ? 'Is mahine ka tracker' : 'Har mahine ka tracker'}</h2>
        ${day ? '<button type="button" class="task-move" onclick="tab=2;show()">Saare mahine</button>' : ''}</div>
      <p class="sub">Jitna % kaam, utni blue line. Isme din ke saare tasks, kal ka recall, aaj ka recall aur us din ke due revisions gine jaate hain. Mahine ka % ab tak ke dinon ka hai.</p>
      <p class="sub month-status" data-month-status role="status"></p>
      <button type="button" class="btn btn-secondary recall-retry" data-recall-retry hidden>Dobara load karo</button>
      <div class="months" data-months="${months.join(' ')}">${monthsHtml(months, null)}</div>
    </section>`;
  }

  function draw(status, checks) {
    const list = document.querySelector('[data-months]');
    if (!list) return;
    const panel = list.closest('.month-tracker');
    panel.querySelector('[data-month-status]').textContent = status === 'loading' ? 'Tracker load ho raha hai…'
      : status === 'error' ? 'Revision ticks load nahi hue, isliye % abhi nahi dikh raha.' : '';
    panel.querySelector('[data-recall-retry]').hidden = status !== 'error';
    list.innerHTML = monthsHtml(list.dataset.months.split(' '), status === 'ready' ? checks : null);
  }

  return { card, draw };
})();
