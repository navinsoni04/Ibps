import { connectStudySync, readCache, writeCache } from '/study-sync.js';

const KEY = 'dutydesk';
const $ = (id) => document.getElementById(id);

const reasons = [
  { id: 'phone', label: 'Phone / notification', fix: 'Agli duty se pehle phone doosre kamre mein rakho, ya isi page ko phone pe chala ke seedha desk pe rakho. Notifications ke liye Focus mode on karo.' },
  { id: 'social', label: 'Instagram / YouTube', fix: 'Social apps pe 15 min ka app timer lagao aur unse logout kar do. Har baar login karna padega, toh khud ko rokne ka time milega.' },
  { id: 'mind', label: 'Mann bhatak gaya', fix: 'Chhoti duty se shuru karo (25 min) aur task ekdum specific likho, jaise "15 PYQ", na ki "Reasoning padhni hai".' },
  { id: 'tired', label: 'Thakaan / neend', fix: 'Sabse mushkil subject subah ki pehli duty mein rakho. 7 ghante ki neend lo, aur break mein screen nahi, thoda chalo.' },
  { id: 'people', label: 'Koi aaya / ghar ka kaam', fix: 'Ghar walon ko apni duty timings bata do. Darwaze pe "On duty, 45 min" ki ek parchi bhi laga sakte ho.' },
  { id: 'other', label: 'Kuch aur', fix: 'Jo bhi khayal aaye, Parking lot mein likho aur break mein dekho. Duty ke beech mein kuch aur nahi.' },
];
const reasonById = Object.fromEntries(reasons.map((r) => [r.id, r]));

const routineItems = [
  { id: 'wake', label: 'Subah 6 baje tak uth gaye' },
  { id: 'nophone', label: 'Uthne ke baad pehla 1 ghanta bina phone' },
  { id: 'paper', label: 'Editorial / newspaper 30 min' },
  { id: 'duties', label: '3 duty sessions complete', auto: true },
  { id: 'move', label: '20 min exercise ya walk' },
  { id: 'screen', label: 'Raat 10 baje ke baad no screen' },
  { id: 'plan', label: 'Kal ke 3 tasks likh liye' },
];
const disciplinedAt = 5;

const defaultRules = [
  ['Phone uthane ka mann kare', '5 gehri saans lo, phir sirf agla 1 question solve karo'],
  ['Topic boring lage', 'Topic mat badlo, 10 min ke liye easy questions karo'],
  ['Koi kaam yaad aaye', 'Parking lot mein likho aur break mein karo'],
];

const breathSteps = ['Saans andar', 'Roko', 'Saans bahar', 'Roko'];

function dayKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}
const todayKey = () => dayKey(new Date());

function defaults() {
  return { days: {}, parked: [], rules: defaultRules.map((r) => r.slice()), minutes: 45, strict: true, active: null };
}

const S = defaults();
let saveProgress = () => {};
let sessionScope;

function snapshot(data = S) {
  const { days, parked, rules, minutes, strict } = { ...defaults(), ...data };
  return { days, parked, rules, minutes, strict };
}

function save() {
  if (sessionScope) writeCache(`duty-active:${sessionScope}`, S.active, 'sessionStorage');
  saveProgress();
}

function day(key = todayKey()) {
  S.days[key] ??= { focus: 0, sessions: 0, quits: 0, distractions: [], routine: {} };
  return S.days[key];
}

function routineDone(entry) {
  if (!entry) return 0;
  return routineItems.filter((item) => (item.auto ? entry.sessions >= 3 : entry.routine?.[item.id])).length;
}

function streak() {
  const date = new Date();
  let count = 0;
  if (routineDone(S.days[dayKey(date)]) < disciplinedAt) date.setDate(date.getDate() - 1);
  while (routineDone(S.days[dayKey(date)]) >= disciplinedAt) {
    count += 1;
    date.setDate(date.getDate() - 1);
  }
  return count;
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

const minutesOf = (seconds) => Math.floor(seconds / 60);
function clock(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return h ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
function spoken(ms) {
  const total = Math.round(ms / 1000);
  if (total < 60) return `${total} second`;
  const m = Math.floor(total / 60);
  const s = total % 60;
  return s ? `${m} min ${s} sec` : `${m} min`;
}

/* ---------- Dashboard ---------- */

function renderStats() {
  const today = day();
  $('roster-date').textContent = new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
  $('stat-focus').textContent = minutesOf(today.focus);
  $('stat-sessions').textContent = today.sessions;
  $('stat-distractions').textContent = today.distractions.length;
  $('stat-streak').textContent = streak();
}

function renderRoutine() {
  const today = day();
  const list = $('routine');
  list.replaceChildren();
  for (const item of routineItems) {
    const li = element('li');
    const label = element('label');
    const box = element('input');
    box.type = 'checkbox';
    if (item.auto) {
      box.checked = today.sessions >= 3;
      box.disabled = true;
    } else {
      box.checked = Boolean(today.routine[item.id]);
      box.addEventListener('change', () => {
        day().routine[item.id] = box.checked;
        save();
        renderRoutine();
        renderStats();
      });
    }
    const text = element('span', '', item.label);
    if (item.auto) text.append(element('small', '', ` Apne aap (${Math.min(today.sessions, 3)}/3)`));
    label.append(box, text);
    li.append(label);
    list.append(li);
  }
  const done = routineDone(today);
  $('routine-score').textContent = `${done}/7`;
  $('routine-note').textContent = done >= disciplinedAt
    ? 'Aaj ka din disciplined gina gaya. Streak aage badh gayi.'
    : `Disciplined din ke liye ${disciplinedAt - done} aur tick chahiye (kam se kam ${disciplinedAt}/7).`;
}

function renderRules() {
  const wrap = $('rules');
  wrap.replaceChildren();
  S.rules.forEach((rule, index) => {
    const row = element('div', 'rule');
    const ifLabel = element('label');
    ifLabel.append(element('span', '', 'Agar'));
    const ifInput = element('input');
    ifInput.maxLength = 80;
    ifInput.value = rule[0];
    ifInput.setAttribute('aria-label', `Rule ${index + 1}: agar`);
    ifLabel.append(ifInput);
    const thenLabel = element('label');
    thenLabel.append(element('span', '', 'Toh'));
    const thenInput = element('input');
    thenInput.maxLength = 100;
    thenInput.value = rule[1];
    thenInput.setAttribute('aria-label', `Rule ${index + 1}: toh`);
    thenLabel.append(thenInput);
    const update = () => {
      S.rules[index] = [ifInput.value.trim() || defaultRules[index][0], thenInput.value.trim() || defaultRules[index][1]];
      save();
    };
    ifInput.addEventListener('change', update);
    thenInput.addEventListener('change', update);
    row.append(ifLabel, thenLabel);
    wrap.append(row);
  });
}

function ruleText(index) {
  const [when, then] = S.rules[index] ?? defaultRules[index];
  return `Agar ${when.charAt(0).toLowerCase()}${when.slice(1)} → ${then}`;
}

function renderParked() {
  const lists = [$('parked'), $('done-parked')];
  for (const list of lists) {
    list.replaceChildren();
    if (!S.parked.length) {
      list.append(element('li', 'empty', 'Abhi koi khayal park nahi hai.'));
      continue;
    }
    S.parked.forEach((item, index) => {
      const li = element('li');
      li.append(element('span', '', item.text));
      const remove = element('button', 'remove', 'Ho gaya');
      remove.type = 'button';
      remove.setAttribute('aria-label', `Ho gaya: ${item.text}`);
      remove.addEventListener('click', () => {
        S.parked.splice(index, 1);
        save();
        renderParked();
      });
      li.append(remove);
      list.append(li);
    });
  }
}

function parkThought(input) {
  const text = input.value.trim();
  if (!text) return false;
  S.parked.unshift({ text, t: Date.now() });
  S.parked = S.parked.slice(0, 30);
  save();
  input.value = '';
  renderParked();
  return true;
}

function renderReport() {
  const week = $('week');
  week.replaceChildren();
  const days = [];
  for (let offset = 6; offset >= 0; offset -= 1) {
    const date = new Date();
    date.setDate(date.getDate() - offset);
    const key = dayKey(date);
    days.push({ date, key, minutes: minutesOf(S.days[key]?.focus ?? 0), entry: S.days[key] });
  }
  const top = Math.max(60, ...days.map((d) => d.minutes));
  for (const d of days) {
    const isToday = d.key === todayKey();
    const name = isToday ? 'Aaj' : d.date.toLocaleDateString('en-IN', { weekday: 'short' });
    const sessions = d.entry?.sessions ?? 0;
    const distractions = d.entry?.distractions?.length ?? 0;
    const li = element('li', isToday ? 'today' : '');
    li.tabIndex = 0;
    li.setAttribute('aria-label', `${name}: ${d.minutes} min deep work, ${sessions} sessions, ${distractions} distractions`);
    const tip = element('span', 'tip');
    tip.append(element('b', '', `${d.minutes} min`), element('span', '', `${sessions} sessions · ${distractions} distractions`));
    const bar = element('span', 'bar');
    li.style.setProperty('--h', String(d.minutes / top));
    const value = element('span', 'value', isToday || d.minutes === Math.max(...days.map((x) => x.minutes)) && d.minutes ? `${d.minutes}` : '');
    li.append(tip, value, bar, element('span', 'day', name));
    week.append(li);
  }

  const counts = {};
  for (const d of days) for (const item of d.entry?.distractions ?? []) counts[item.r] = (counts[item.r] ?? 0) + 1;
  const ranked = Object.entries(counts).filter(([id]) => reasonById[id]).sort((a, b) => b[1] - a[1]);
  const list = $('reasons');
  list.replaceChildren();
  if (!ranked.length) {
    list.append(element('li', 'empty', 'Is hafte koi distraction record nahi hua. Duty shuru karo, report yahin banegi.'));
    $('fix').textContent = '';
    return;
  }
  const most = ranked[0][1];
  for (const [id, count] of ranked.slice(0, 4)) {
    const li = element('li');
    li.append(element('span', '', reasonById[id].label), element('b', '', `${count}×`));
    const meter = element('i');
    meter.style.setProperty('--w', count / most);
    li.append(meter);
    list.append(li);
  }
  $('fix').textContent = `Kal ka fix: ${reasonById[ranked[0][0]].fix}`;
}

function renderAll() {
  renderStats();
  renderRoutine();
  renderReport();
}

/* ---------- Setup ---------- */

const setupForm = $('setup-form');
const checks = [...$('checklist').querySelectorAll('input')];

function updateChecks() {
  $('check-count').textContent = `${checks.filter((c) => c.checked).length}/${checks.length}`;
}

function applySettings() {
  const radio = setupForm.querySelector(`input[name="minutes"][value="${S.minutes}"]`) ?? setupForm.querySelector('input[name="minutes"][value="45"]');
  radio.checked = true;
  $('strict').checked = S.strict !== false;
}

function initSetup() {
  $('strict').addEventListener('change', () => { S.strict = $('strict').checked; save(); });
  checks.forEach((c) => c.addEventListener('change', updateChecks));
  updateChecks();
  setupForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const message = $('setup-message');
    const task = $('task').value.trim();
    if (!task) {
      message.textContent = 'Pehle likho ki is duty mein exactly kya karoge. "Padhai" nahi, jaise "Puzzle ke 10 sets".';
      $('task').focus();
      return;
    }
    if ($('strict').checked && checks.some((c) => !c.checked)) {
      message.textContent = 'Officer mode on hai. Pehle checklist poori karo, phir duty shuru hogi.';
      checks.find((c) => !c.checked).focus();
      return;
    }
    message.textContent = '';
    const minutes = Number(new FormData(setupForm).get('minutes')) || 45;
    S.minutes = minutes;
    startDuty(task, minutes);
  });
}

/* ---------- Duty session ---------- */

const screen = $('duty-screen');
const views = ['running-view', 'reset-view', 'quit-view', 'done-view'];
let ticker = 0;
let wakeLock = null;
let audio = null;
let ruleIndex = 0;
let ruleTimer = 0;
let resetTimer = 0;
let quitTimer = 0;
let breakTimer = 0;
let pendingAway = 0;
let lastFocus = null;

function show(view) {
  for (const id of views) $(id).hidden = id !== view;
}

function focusMs(active = S.active, now = Date.now()) {
  if (!active) return 0;
  return Math.max(0, now - active.start - active.away - (active.awaySince ? now - active.awaySince : 0));
}

async function holdScreen() {
  try {
    if ('wakeLock' in navigator && !wakeLock && document.visibilityState === 'visible') {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => { wakeLock = null; });
    }
  } catch {}
}
function releaseScreen() {
  wakeLock?.release().catch(() => {});
  wakeLock = null;
}

function prepareAudio() {
  try {
    audio ??= new AudioContext();
    if (audio.state === 'suspended') audio.resume();
  } catch {}
}
function chime() {
  if (!audio) return;
  try {
    const t0 = audio.currentTime;
    [523, 659, 784].forEach((frequency, i) => {
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      const at = t0 + i * 0.32;
      osc.type = 'sine';
      osc.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(0.22, at + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.9);
      osc.connect(gain).connect(audio.destination);
      osc.start(at);
      osc.stop(at + 0.95);
    });
  } catch {}
  navigator.vibrate?.([200, 100, 200]);
}

function openScreen() {
  lastFocus = document.activeElement;
  screen.hidden = false;
  document.body.classList.add('on-duty');
}

function startDuty(task, minutes) {
  prepareAudio();
  S.active = { task, minutes, start: Date.now(), away: 0, awaySince: null, distractions: 0, dayKey: todayKey() };
  save();
  openScreen();
  runDuty();
  $('wander').focus();
}

function runDuty() {
  show('running-view');
  $('duty-task').textContent = S.active.task;
  holdScreen();
  rotateRule(true);
  clearInterval(ticker);
  ticker = setInterval(tick, 250);
  tick();
}

function rotateRule(reset) {
  clearInterval(ruleTimer);
  if (reset) ruleIndex = 0;
  const showRule = () => {
    $('rule-card').textContent = ruleText(ruleIndex % 3);
    ruleIndex += 1;
  };
  showRule();
  ruleTimer = setInterval(showRule, 20000);
}

function tick() {
  const active = S.active;
  if (!active) return;
  const total = active.minutes * 60000;
  const done = focusMs(active);
  const left = total - done;
  if (left <= 0) return finishDuty(true);
  const text = clock(left);
  $('time').textContent = text;
  $('dial-fill').setAttribute('stroke-dasharray', `${(done / total) * 100} 100`);
  $('duty-distractions').textContent = `${active.distractions} ${active.distractions === 1 ? 'distraction' : 'distractions'}`;
  $('duty-away').textContent = `${spoken(active.away)} bahar`;
  if (document.visibilityState === 'visible') document.title = `${text} · On duty`;
}

function logDistraction(reason, ms) {
  const entry = day(S.active?.dayKey ?? todayKey());
  entry.distractions.push({ r: reason, s: Math.round(ms / 1000), t: Date.now() });
  if (S.active) S.active.distractions += 1;
  save();
  renderStats();
  renderReport();
}

function finishDuty(completed) {
  const active = S.active;
  if (!active) return;
  clearInterval(ticker);
  clearInterval(ruleTimer);
  clearInterval(resetTimer);
  clearInterval(quitTimer);
  const done = Math.min(focusMs(active), active.minutes * 60000);
  const entry = day(active.dayKey);
  entry.focus += Math.round(done / 1000);
  if (completed) entry.sessions += 1;
  else entry.quits += 1;
  S.active = null;
  save();
  if ($('return-dialog').open) $('return-dialog').close();
  document.title = 'Duty Mode · Smart Study';

  $('done-kicker').textContent = completed ? 'Duty complete' : 'Duty khatam';
  $('done-title').textContent = completed
    ? `${active.minutes} minute ki duty poori. Salute.`
    : `${minutesOf(done / 1000)} minute ki padhai hui. Woh bhi gini gayi.`;
  const parts = [`Task: ${active.task}.`, active.distractions ? `${active.distractions} baar dhyan bhatka, lekin tum wapas aaye.` : 'Ek bhi distraction nahi. Isi ko discipline kehte hain.'];
  if (!completed) parts.push('Agli baar 25 minute ki duty se shuru karo. Chhoti duty poori karna, badi duty chhodne se better hai.');
  $('done-detail').textContent = parts.join(' ');
  $('break-time').textContent = '05:00';
  $('break-note').textContent = 'Ab 5 minute ka break. Phone nahi. Pani piyo, thoda chalo, aur parked khayal dekh lo.';
  $('break-start').hidden = false;
  renderParked();
  show('done-view');
  $('done-close').focus();
  if (completed) chime();
  renderAll();
}

function closeScreen() {
  clearInterval(breakTimer);
  releaseScreen();
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  screen.hidden = true;
  document.body.classList.remove('on-duty');
  (lastFocus && document.contains(lastFocus) ? lastFocus : $('task')).focus();
}

function startReset() {
  logDistraction('mind', 0);
  show('reset-view');
  let left = 60;
  let step = 0;
  const breath = $('breath');
  const render = () => {
    $('breath-count').textContent = left;
    const phase = Math.floor(step / 4) % 4;
    $('breath-step').textContent = breathSteps[phase];
    breath.dataset.phase = String(phase);
  };
  render();
  clearInterval(resetTimer);
  resetTimer = setInterval(() => {
    left -= 1;
    step += 1;
    if (left <= 0) return endReset();
    render();
  }, 1000);
  $('reset-done').focus();
}

function endReset() {
  clearInterval(resetTimer);
  if (!S.active) return;
  show('running-view');
  $('rule-card').textContent = 'Ab sirf agla ek question. Bas itna hi.';
  $('wander').focus();
}

function startQuit() {
  show('quit-view');
  let left = 10;
  const confirm = $('quit-confirm');
  confirm.disabled = true;
  const done = focusMs();
  $('quit-progress').textContent = `${minutesOf(done / 1000)} min ho chuke hain, ${Math.ceil((S.active.minutes * 60000 - done) / 60000)} min baaki hain.`;
  const render = () => { confirm.textContent = left ? `Haan, chhodna hai (${left})` : 'Haan, chhodna hai'; };
  render();
  clearInterval(quitTimer);
  quitTimer = setInterval(() => {
    left -= 1;
    render();
    if (left <= 0) {
      clearInterval(quitTimer);
      confirm.disabled = false;
    }
  }, 1000);
  $('quit-cancel').focus();
}

function startBreak() {
  prepareAudio();
  $('break-start').hidden = true;
  const ends = Date.now() + 5 * 60000;
  clearInterval(breakTimer);
  const render = () => {
    const left = ends - Date.now();
    if (left <= 0) {
      clearInterval(breakTimer);
      $('break-time').textContent = '00:00';
      $('break-note').textContent = 'Break khatam. Agli duty ka time ho gaya.';
      chime();
      return;
    }
    $('break-time').textContent = clock(left);
  };
  render();
  breakTimer = setInterval(render, 500);
}

/* ---------- Leaving the page ---------- */

function buildReasons() {
  const grid = $('reason-grid');
  for (const reason of reasons) {
    const button = element('button', 'reason', reason.label);
    button.type = 'button';
    button.addEventListener('click', () => {
      logDistraction(reason.id, pendingAway);
      $('return-dialog').close();
      if (S.active) {
        $('rule-card').textContent = reason.id === 'phone' || reason.id === 'social' ? ruleText(0) : reason.id === 'other' ? ruleText(2) : ruleText(1);
        tick();
      }
    });
    grid.append(button);
  }
  $('return-dialog').addEventListener('cancel', (event) => event.preventDefault());
}

function askWhyAway(ms) {
  pendingAway = ms;
  $('return-title').textContent = `Tum ${spoken(ms)} duty se bahar the.`;
  $('return-rule').textContent = `Yaad hai? ${ruleText(0)}`;
  const dialog = $('return-dialog');
  if (!dialog.open) dialog.showModal();
}

document.addEventListener('visibilitychange', () => {
  const active = S.active;
  if (!active) return;
  if (document.visibilityState === 'hidden') {
    if (!active.awaySince) active.awaySince = Date.now();
    save();
    document.title = '⚠ Wapas aao · Duty chal rahi hai';
    return;
  }
  if (active.awaySince) {
    const away = Date.now() - active.awaySince;
    active.away += away;
    active.awaySince = null;
    save();
    if (away >= 3000) askWhyAway(away);
  }
  holdScreen();
  tick();
});

window.addEventListener('pagehide', () => {
  if (S.active && !S.active.awaySince) {
    S.active.awaySince = Date.now();
    save();
  }
});

/* ---------- Wiring ---------- */

$('wander').addEventListener('click', startReset);
$('reset-done').addEventListener('click', endReset);
$('quit').addEventListener('click', startQuit);
$('quit-cancel').addEventListener('click', () => {
  clearInterval(quitTimer);
  show('running-view');
  $('rule-card').textContent = 'Achha faisla. Mushkil wala hissa hi exam mein marks dilata hai.';
  $('wander').focus();
});
$('quit-confirm').addEventListener('click', () => finishDuty(false));
$('break-start').addEventListener('click', startBreak);
$('done-close').addEventListener('click', closeScreen);
$('fullscreen').addEventListener('click', () => {
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  else screen.requestFullscreen?.().catch(() => {});
});
document.addEventListener('fullscreenchange', () => {
  $('fullscreen').textContent = document.fullscreenElement ? 'Full screen band' : 'Full screen';
});
$('park-form').addEventListener('submit', (event) => { event.preventDefault(); parkThought($('park-input')); });
$('duty-park').addEventListener('submit', (event) => {
  event.preventDefault();
  if (parkThought($('duty-park-input'))) $('rule-card').textContent = 'Park ho gaya. Break mein dekhenge. Ab wapas task pe.';
});

function resumeDuty() {
  if (!S.active) return;
  openScreen();
  const active = S.active;
  let away = 0;
  if (active.awaySince) {
    away = Date.now() - active.awaySince;
    active.away += away;
    active.awaySince = null;
    save();
  }
  runDuty();
  if (S.active && away >= 3000) askWhyAway(away);
}

initSetup();
buildReasons();
saveProgress = connectStudySync({
  area: 'focus', key: KEY, panel: $('study-sync'), region: document.querySelector('main'),
  snapshot, guestSnapshot: () => S, importState: snapshot,
  apply(data, ownerId) {
    const firstOpen = sessionScope === undefined;
    const active = firstOpen ? (ownerId ? readCache(`duty-active:${ownerId}`, 'sessionStorage') : data?.active) : S.active;
    sessionScope = ownerId;
    Object.assign(S, snapshot(data), { active: active ?? null });
    if (!Array.isArray(S.rules) || S.rules.length !== 3) S.rules = defaults().rules;
    if (!Array.isArray(S.parked)) S.parked = [];
    applySettings();
    renderRules();
    renderParked();
    renderAll();
    if (firstOpen) resumeDuty();
  },
});
