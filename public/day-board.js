// Sabse upar ka "Aaj ka hisaab" board. `S.board` planner progress ke saath save hota hai;
// jab tak user ne kuch badla nahi, HTML mein likha default text dikhta hai.
const DayBoard = (() => {
  const root = document.getElementById('day-board');
  const box = root.querySelector('textarea');
  const hint = root.querySelector('[data-board-hint]');
  const sizeButtons = root.querySelectorAll('[data-board-size]');
  const sizeKey = 'ibps-day-board-size';
  const scales = [0.7, 0.85, 1, 1.25, 1.5];
  const growsItself = CSS.supports('field-sizing', 'content');
  let write = () => {};
  let save = () => {};
  let timer = 0;

  function fit() {
    if (growsItself) return;
    box.style.height = 'auto';
    box.style.height = `${box.scrollHeight}px`;
  }

  function show(text) {
    const next = typeof text === 'string' ? text : box.defaultValue;
    if (box.value !== next) box.value = next;
    fit();
  }

  function flush() {
    if (!timer) return;
    clearTimeout(timer);
    timer = 0;
    save();
  }

  // Font size har device ka apna hota hai, isliye sirf isi browser mein rehta hai.
  let size = scales.indexOf(1);
  function setSize(next) {
    size = next;
    root.style.setProperty('--board-scale', scales[size]);
    for (const button of sizeButtons) {
      button.disabled = !(size + Number(button.dataset.boardSize) in scales);
    }
    fit();
  }
  for (const button of sizeButtons) {
    button.addEventListener('click', () => {
      setSize(size + Number(button.dataset.boardSize));
      try { localStorage.setItem(sizeKey, scales[size]); } catch {}
    });
  }

  box.addEventListener('input', () => {
    fit();
    write(box.value);
    clearTimeout(timer);
    timer = setTimeout(flush, 600);
  });
  box.addEventListener('blur', flush);
  window.addEventListener('pagehide', flush);
  document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });
  window.addEventListener('resize', fit);
  document.fonts?.ready.then(fit);

  // Progress load hone se pehle isi browser ka pichhla text dikhao.
  let savedText;
  let savedSize = -1;
  try {
    savedSize = scales.indexOf(Number(localStorage.getItem(sizeKey)));
    savedText = JSON.parse(localStorage.getItem('ibpsplan'))?.board;
  } catch {}
  setSize(savedSize < 0 ? size : savedSize);
  show(savedText);

  return {
    // Progress load hone ke baad hi likhne do, warna save kho sakta hai.
    mount(text, setText, saveProgress) {
      clearTimeout(timer);
      timer = 0;
      write = setText;
      save = saveProgress;
      show(text);
      box.readOnly = false;
      hint.textContent = 'Box par tap karke badlo. Apne aap save hota hai.';
    },
  };
})();
