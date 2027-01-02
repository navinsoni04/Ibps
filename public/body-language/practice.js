import { categories, skills } from './skills.js';

const endpoint = '/api/body-language';
const drills = document.querySelector('#drills');
const status = document.querySelector('#daily-status');
const retry = document.querySelector('#retry');
const library = document.querySelector('#categories');
const dateLabel = document.querySelector('#practice-date');
const number = new Intl.NumberFormat('en-IN');
const dateFormat = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata',
});
let practice;
let busy = false;
let refreshTimer;

library.innerHTML = categories.map(({ title, skills: entries }, index) => `
  <details class="category">
    <summary><span>${title}</span><span class="category-count" data-group="${index}">10 skills</span></summary>
    <ol>${entries.map(({ id, name, drill }) => `
      <li class="library-skill">
        <span>${id}</span><b>${name}</b><small data-skill-count="${id}">—</small>
        <p>${drill}</p>
      </li>`).join('')}</ol>
  </details>`).join('');

function showStatus(message, error = false) {
  status.textContent = message;
  status.toggleAttribute('data-error', error);
  retry.hidden = !error;
}

function drillCard({ id, total, today, goal }, target) {
  const { name, drill, category } = skills[id - 1];
  const label = total === target ? `${target} reps poori` : today >= goal ? 'Aaj ka target poora' : '+1 rep';
  const dailyCount = goal ? `Aaj ${today} / ${goal}` : 'Skill poori';
  return `
    <article class="drill" aria-labelledby="drill-${id}">
      <p class="drill-category">${category}</p>
      <h3 id="drill-${id}">${name}</h3>
      <p class="drill-prompt">${drill}</p>
      <div>
        <div class="counts"><b>${dailyCount}</b><span>Kul ${total} / ${target} reps</span></div>
        <progress value="${total}" max="${target}" aria-label="${name} ki kul reps"></progress>
      </div>
      <button type="button" class="rep" data-skill="${id}" aria-describedby="drill-${id}" ${today >= goal ? 'disabled' : ''}>${label}</button>
    </article>`;
}

function render(message) {
  const { active, counts, date, repsPerSkill } = practice;
  const completed = counts.filter((count) => count === repsPerSkill).length;
  const reps = counts.reduce((sum, count) => sum + count, 0);
  document.querySelector('#skills-done').textContent = completed;
  document.querySelector('#overall-progress').value = completed;
  document.querySelector('#total-reps').textContent = `${number.format(reps)} / ${number.format(skills.length * repsPerSkill)} reps`;
  dateLabel.dateTime = date;
  dateLabel.textContent = dateFormat.format(new Date(`${date}T00:00:00+05:30`));

  for (const count of library.querySelectorAll('[data-skill-count]')) {
    count.textContent = `${counts[Number(count.dataset.skillCount) - 1]} / ${repsPerSkill}`;
  }
  for (const group of library.querySelectorAll('[data-group]')) {
    const { skills: entries } = categories[group.dataset.group];
    const done = entries.filter(({ id }) => counts[id - 1] === repsPerSkill).length;
    group.textContent = `${done} / ${entries.length} poori`;
  }

  drills.innerHTML = active.map((skill) => drillCard(skill, repsPerSkill)).join('');
  if (completed === skills.length) {
    showStatus('Saari 100 skills ki 25 reps poori ho gayi!');
  } else if (active.every(({ today, goal }) => today >= goal)) {
    const next = active.every(({ total }) => total === repsPerSkill) ? 'Kal agli do skills.' : 'Kal yahin se continue karo.';
    showStatus(`Aaj ki practice poori! ${next}`);
  } else {
    showStatus(message);
  }
  clearTimeout(refreshTimer);
  const midnight = Date.parse(`${date}T18:30:00Z`);
  refreshTimer = setTimeout(() => void syncPractice(), Math.max(60_000, midnight - Date.now() + 1000));
}

async function syncPractice(skill, restoreFocus = false) {
  if (busy) return;
  busy = true;
  drills.setAttribute('aria-busy', 'true');
  retry.disabled = true;
  drills.querySelectorAll('button').forEach((button) => { button.disabled = true; });

  try {
    const options = { cache: 'no-store', signal: AbortSignal.timeout(12000) };
    if (skill !== undefined) {
      Object.assign(options, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ skill, date: practice.date, revision: practice.revision }),
      });
    }
    const response = await fetch(endpoint, options);
    if (!response.ok && response.status !== 409) throw new Error();
    practice = await response.json();
    let message = '';
    if (response.status === 409) message = 'Latest progress khul gaya. Count check karke practice continue karo.';
    else if (skill !== undefined) message = `${skills[skill - 1].name} ki ek rep save ho gayi.`;
    render(message);
    if (restoreFocus) {
      const next = drills.querySelector(`[data-skill="${skill}"]:enabled`) ?? drills.querySelector('button:enabled');
      (next ?? status).focus();
    }
  } catch {
    showStatus(skill === undefined
      ? 'Practice load nahi hui. Dobara try karo.'
      : 'Rep save hui ya nahi, confirm nahi ho paya. Dobara try karke saved count dekho.', true);
  } finally {
    busy = false;
    retry.disabled = false;
    drills.setAttribute('aria-busy', 'false');
    if (restoreFocus && !retry.hidden) retry.focus();
  }
}

drills.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-skill]');
  if (button) void syncPractice(Number(button.dataset.skill), document.activeElement === button);
});
retry.addEventListener('click', () => void syncPractice(undefined, true));
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && practice && Date.now() >= Date.parse(`${practice.date}T18:30:00Z`)) void syncPractice();
});
void syncPractice();
