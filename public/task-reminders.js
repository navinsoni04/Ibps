const TASK_REMINDER_ENDINGS = {
  c: 'bank ki',
  q: '🏦 ki',
  rv: '🏦 ki',
  pm: 'bank ki',
  personal: 'meri'
};

function taskReminders(taskId) {
  const ending = TASK_REMINDER_ENDINGS[taskId] ?? '🏦';
  const phoneReminder = taskId === 'personal' ? 'Phone kahan hai?' : 'Phone <span lang="hi">छुपाया?</span>';
  const reasoningClass = taskId === 'r' ? ' task-reminders-reasoning' : '';
  return `<ul class="task-reminders${reasoningClass}" lang="hi-Latn" aria-label="Padhai ke sawaal">
  <li>${phoneReminder}</li>
  <li>Timer lagaya?</li>
  <li>Naps bhana h PLZ mt. So jiddi PLZ 🫵😤</li>
  <li>Recall kiya?</li>
  <li class="task-reminder-photo"><a href="#bottom-slides">📷 Is task ki image lo aur jodo</a></li>
  <li>Kal isme kya karna hai?</li>
  <li>Phone kyun liya?</li>
  <li>Sirf padhoge na?</li>
  <li>Haan toh ${ending} kasam khao?</li>
</ul>`;
}

// Har task se pehle dikhne wali line: 5 minute ki planning + deep breathing
function taskPrep() {
  return '<p class="task-prep" lang="en"><span class="task-prep-time">5min</span> <span>plan what to do next and prepare content <span class="task-prep-breathe">+ deep breathing</span></span></p>';
}

// Har task ke bagal mein dikhne wali pink line
function taskMind() {
  return '<p class="task-mind" lang="hi-Latn">Mind ke har thoughts ko <strong>positive</strong> me badlo</p>';
}
