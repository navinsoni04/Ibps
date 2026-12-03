import { connectStudySync } from '/study-sync.js';

export function practiceHistory(area) {
  const list = document.getElementById('practice-history-list');
  const empty = document.getElementById('practice-history-empty');
  const more = document.getElementById('practice-history-more');
  const formatDate = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
  let entries = [];
  let visible = 15;

  function render() {
    empty.hidden = entries.length > 0;
    more.hidden = entries.length <= visible;
    list.replaceChildren(...entries.slice(0, visible).map((entry, index) => {
      const row = document.createElement('li');
      const details = document.createElement('details');
      const heading = document.createElement('summary');
      heading.textContent = `${entry.label} · ${formatDate.format(entry.time)}`;
      const description = document.createElement('p');
      description.textContent = entry.details;
      const remove = document.createElement('button');
      remove.className = 'button secondary';
      remove.type = 'button';
      remove.textContent = 'History se hatao';
      remove.addEventListener('click', () => {
        entries.splice(index, 1);
        save();
        render();
        list.closest('section').querySelector('h2').focus();
      });
      details.append(heading, description, remove);
      row.append(details);
      return row;
    }));
  }

  more.addEventListener('click', () => { visible += 15; render(); });
  const save = connectStudySync({
    area, key: `study-history:${area}`, panel: document.getElementById('study-sync'), region: document.querySelector('main'),
    snapshot: () => ({ entries }),
    apply(data) { entries = data?.entries ?? []; render(); },
  });

  return (label, details) => {
    entries.unshift({ time: Date.now(), label, details });
    save();
    render();
  };
}
