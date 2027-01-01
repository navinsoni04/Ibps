// Highlights ka gift box. Pehla quote page ke saath aata hai; user ke jode hue quotes
// `S.quotes` mein planner progress ke saath save hote hain.
const GiftQuote = (() => {
  const max = 50;
  const builtIn = {
    text: 'Consistency aur discipline ka inspiration lena hai to Ashish sir aur Nimisha mam se lo',
    marks: ['Ashish sir', 'Nimisha mam'],
  };
  const root = document.getElementById('highlights');
  const part = (name) => root.querySelector(`[data-gift-${name}]`);
  const box = part('box');
  const note = part('note');
  const quote = part('quote');
  const text = part('text');
  const count = part('count');
  const next = part('next');
  const remove = part('delete');
  const add = part('add');
  const form = part('form');
  const input = form.elements.quote;
  const status = part('status');
  let own = [];
  let save;
  let index = 0;
  let open = false;
  let opened = false;

  const quotes = () => [builtIn, ...own.map((item) => ({ text: item, marks: [] }))];

  // Har shabd apna span hai, taaki ek ke baad ek aaye.
  function drawText({ text: full, marks }) {
    const pieces = marks.length ? full.split(new RegExp(`(${marks.join('|')})`)) : [full];
    const step = Math.min(85, 2200 / full.split(/\s+/).length);
    let at = 0;
    text.replaceChildren(...pieces.map((piece) => {
      const holder = document.createElement(marks.includes(piece) ? 'mark' : 'span');
      for (const word of piece.split(/(\s+)/)) {
        if (!word.trim()) {
          holder.append(word);
          continue;
        }
        const span = document.createElement('span');
        span.className = 'gift-word';
        span.textContent = word;
        span.style.setProperty('--at', `${Math.round(at++ * step)}ms`);
        holder.append(span);
      }
      holder.style.setProperty('--at', `${Math.round(at * step)}ms`);
      return holder;
    }));
  }

  // `replay` na ho to khula hua quote wahi rehne par animation dobara nahi chalti.
  function render(replay = false) {
    const all = quotes();
    index = Math.min(index, all.length - 1);
    root.classList.toggle('is-open', open);
    box.setAttribute('aria-expanded', String(open));
    note.textContent = open ? 'Box par dobara tap karo to band ho jayega.' : 'Gift box par tap karo, andar ek quote hai.';
    quote.hidden = !open;
    if (!open) return;
    if (replay || text.textContent !== all[index].text) drawText(all[index]);
    count.textContent = `${index + 1} / ${all.length}`;
    count.hidden = next.hidden = all.length < 2;
    remove.hidden = index === 0;
  }

  function show(at) {
    index = at;
    open = opened = true;
    render(true);
  }

  function toggleForm(visible) {
    form.hidden = !visible;
    add.setAttribute('aria-expanded', String(visible));
    (visible ? input : add).focus();
  }

  box.addEventListener('click', () => {
    status.textContent = '';
    if (open) {
      open = false;
      render();
    } else {
      // Dobara kholne par agla quote nikle.
      show(opened ? (index + 1) % quotes().length : 0);
    }
  });

  next.addEventListener('click', () => {
    status.textContent = '';
    show((index + 1) % quotes().length);
  });

  add.addEventListener('click', () => {
    status.textContent = '';
    toggleForm(form.hidden);
  });

  part('cancel').addEventListener('click', () => {
    form.reset();
    status.textContent = '';
    toggleForm(false);
  });

  input.addEventListener('input', () => { status.textContent = ''; });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!save) return;
    const value = input.value.trim().replace(/\s+/g, ' ');
    if (!value) {
      status.textContent = 'Pehle quote likho.';
      input.focus();
      return;
    }
    if (own.length >= max) {
      status.textContent = `${max} quotes ho gaye. Naya jodne ke liye koi purana hatao.`;
      return;
    }
    own = [...own, value];
    save(own);
    form.reset();
    toggleForm(false);
    show(own.length);
    status.textContent = 'Quote gift box mein jud gaya.';
  });

  remove.addEventListener('click', () => {
    if (!save || index === 0 || !confirm('Ye quote hata dein?')) return;
    own = own.filter((_, at) => at !== index - 1);
    save(own);
    show(index - 1);
    status.textContent = 'Quote hata diya.';
    (remove.hidden ? box : remove).focus();
  });

  return {
    // Progress load hone ke baad hi jodne do, warna save kho sakta hai.
    mount(saved, saveQuotes) {
      own = Array.isArray(saved) ? saved.filter((item) => typeof item === 'string' && item.trim()) : [];
      save = saveQuotes;
      add.disabled = false;
      status.textContent = '';
      render();
    },
  };
})();
