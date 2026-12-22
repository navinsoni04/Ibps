// Mock Test Master ke links. `S.links` planner progress ke saath save hota hai;
// jab tak user ne kuch badla nahi, default link dikhta hai.
const MockLinks = (() => {
  const max = 10;
  const defaults = [{ t: 'Mock ke number badhao', u: 'https://full-score.netlify.app/' }];
  const list = document.getElementById('mm-links');
  const edit = document.getElementById('mm-edit');
  const form = document.getElementById('mm-form');
  const rows = form.querySelector('[data-link-rows]');
  const add = form.querySelector('[data-link-add]');
  const error = form.querySelector('[role="alert"]');
  let read = () => undefined;
  let write = () => {};

  // "example.com" bhi chalega; http/https ke alawa kuch nahi.
  function cleanUrl(value) {
    const text = value.trim();
    try {
      const url = new URL(/^https?:\/\//i.test(text) ? text : `https://${text}`);
      return url.hostname.includes('.') && !url.username && !url.password && url.href.length <= 2000 ? url.href : null;
    } catch { return null; }
  }

  const current = () => {
    const saved = read();
    return Array.isArray(saved) ? saved.filter((link) => typeof link?.u === 'string' && cleanUrl(link.u)) : defaults;
  };

  function render() {
    list.replaceChildren(...current().map((link) => {
      const anchor = document.createElement('a');
      anchor.className = 'mm-cta';
      anchor.href = cleanUrl(link.u);
      anchor.target = '_blank';
      anchor.rel = 'noopener';
      anchor.setAttribute('aria-label', `${link.t} (naye tab mein khulega)`);
      const arrow = document.createElement('span');
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '↗';
      anchor.append(link.t, ' ', arrow);
      return anchor;
    }));
  }

  function field(label, value, options) {
    const wrap = document.createElement('label');
    const input = document.createElement('input');
    Object.assign(input, { type: 'text', value, ...options });
    wrap.append(label, input);
    return wrap;
  }

  function addRow(link = { t: '', u: '' }) {
    const row = document.createElement('li');
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = 'Hatao';
    remove.setAttribute('aria-label', `Link hatao${link.t ? `: ${link.t}` : ''}`);
    remove.addEventListener('click', () => {
      row.remove();
      add.disabled = false;
      add.focus();
    });
    row.append(
      field('Button ka naam', link.t, { maxLength: 60, placeholder: 'Jaise: Sunday mock' }),
      field('Link', link.u, { maxLength: 2000, inputMode: 'url', autocapitalize: 'none', spellcheck: false, placeholder: 'https://…' }),
      remove,
    );
    rows.append(row);
    add.disabled = rows.children.length >= max;
    return row;
  }

  function toggle(open) {
    form.hidden = !open;
    edit.hidden = open;
    error.textContent = '';
  }

  edit.addEventListener('click', () => {
    rows.replaceChildren();
    current().forEach(addRow);
    if (!rows.children.length) addRow();
    toggle(true);
    rows.querySelector('input').focus();
  });
  add.addEventListener('click', () => addRow().querySelector('input').focus());
  form.querySelector('[data-link-cancel]').addEventListener('click', () => {
    toggle(false);
    edit.focus();
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const links = [];
    let bad = null;
    for (const row of rows.children) {
      const [name, url] = row.querySelectorAll('input');
      name.removeAttribute('aria-invalid');
      url.removeAttribute('aria-invalid');
      const t = name.value.trim();
      if (!t && !url.value.trim()) continue;
      const u = cleanUrl(url.value);
      if (!t) bad ??= [name, 'Button ka naam likho.'];
      else if (!u) bad ??= [url, 'Sahi link likho, jaise https://example.com'];
      links.push({ t, u });
    }
    if (bad) {
      error.textContent = bad[1];
      bad[0].setAttribute('aria-invalid', 'true');
      bad[0].focus();
      return;
    }
    write(links);
    render();
    toggle(false);
    edit.focus();
  });

  return {
    // Progress load hone ke baad hi edit karne do, warna save kho sakta hai.
    mount(getLinks, setLinks) {
      read = getLinks;
      write = setLinks;
      render();
      toggle(false);
    },
  };
})();
