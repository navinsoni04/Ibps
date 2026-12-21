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
  <li>Recall kiya?</li>
  <li>Kal isme kya karna hai?</li>
  <li>Phone kyun liya?</li>
  <li>Sirf padhoge na?</li>
  <li>Haan toh ${ending} kasam khao?</li>
</ul>`;
}
