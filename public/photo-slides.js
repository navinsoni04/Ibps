async function compressSlidePhoto(file) {
  const maxBytes = 400 * 1024;
  const bitmap = await createImageBitmap(file);
  try {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d', { alpha: false });
    for (const [edge, quality] of [[1800, .83], [1500, .75], [1200, .68]]) {
      const scale = Math.min(1, edge / Math.max(bitmap.width, bitmap.height));
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      let photo = await new Promise((resolve) => canvas.toBlob(resolve, 'image/webp', quality));
      if (photo?.type !== 'image/webp') {
        photo = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality));
      }
      if (photo && photo.size <= maxBytes) return photo;
    }
    throw new Error();
  } finally {
    bitmap.close();
  }
}

// Photo slides saved for this browser through `endpoint`, newest first.
// `starter` is an optional photo that ships with the site. It comes last, unless
// `starterFirst` is set: then it leads and shows without waiting for the server.
function createPhotoSlides({ panel, endpoint, label, starter, starterFirst = false }) {
  const find = (name) => panel.querySelector(`[data-slide-${name}]`);
  const stage = find('stage');
  const image = find('image');
  const open = find('open');
  const count = find('count');
  const add = find('add');
  const files = find('files');
  const remove = find('delete');
  const previous = find('prev');
  const next = find('next');
  const nav = find('nav');
  const retry = find('retry');
  const status = find('status');
  const starterKey = starter && `hidden-slide:${starter.src}`;
  let starterShown = Boolean(starter);
  try {
    if (starter && localStorage.getItem(starterKey)) starterShown = false;
  } catch {}
  let slides = null;
  let settled = false;
  let selected = 0;
  let busy = false;
  let shown = null;
  let lastUpload;

  // A <details> panel can be closed; any other element is always open.
  const isOpen = () => panel.open !== false;
  const all = () => {
    const own = slides ?? [];
    if (!starterShown) return own;
    return starterFirst ? [starter, ...own] : [...own, starter];
  };

  function message(text, canRetry = false) {
    status.textContent = text;
    retry.hidden = !canRetry;
  }

  function render() {
    const total = settled || starterFirst ? all() : [];
    const id = total[selected];
    stage.hidden = !id;
    remove.hidden = !id;
    if (nav) nav.hidden = total.length < 2;
    add.disabled = busy || !slides;
    remove.disabled = busy;
    previous.disabled = busy || selected === 0;
    next.disabled = busy || selected >= total.length - 1;
    if (id) {
      count.textContent = `${selected + 1} / ${total.length}`;
      image.alt = id === starter ? starter.alt : `${label} ${selected + 1}`;
    }
    if (!isOpen() || shown === id) return;
    shown = id;
    if (id) {
      const src = id === starter ? starter.src
        : lastUpload?.id === id ? lastUpload.url : `${endpoint}/${id}`;
      open.href = src;
      image.src = src;
    } else {
      open.removeAttribute('href');
      image.removeAttribute('src');
    }
  }

  async function request(path = '', options = {}) {
    const response = await fetch(endpoint + path, {
      ...options, signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) throw new Error();
    return response;
  }

  async function load() {
    if (busy) return;
    busy = true;
    message('Slides khul rahi hain…');
    render();
    try {
      const current = settled ? all()[selected] : undefined;
      slides = await (await request()).json();
      selected = Math.max(0, all().indexOf(current));
      message(all().length ? '' : 'Abhi koi photo nahi hai.');
    } catch {
      message('Slides load nahi hui.', true);
    } finally {
      busy = false;
      settled = true;
      shown = null;
      render();
    }
  }

  async function upload() {
    const chosen = [...files.files];
    files.value = '';
    if (busy || !slides || !chosen.length) return;
    busy = true;
    let saved = 0;
    let invalid = 0;
    let failed = 0;
    render();
    for (const [index, file] of chosen.entries()) {
      message(`Photo ${index + 1} / ${chosen.length} save ho rahi hai…`);
      let photo;
      try {
        photo = await compressSlidePhoto(file);
      } catch {
        invalid++;
        continue;
      }
      const extension = photo.type === 'image/webp' ? 'webp' : 'jpg';
      const id = `${Date.now()}-${crypto.randomUUID()}.${extension}`;
      try {
        await request('/' + id, { method: 'PUT', body: photo });
      } catch {
        failed++;
        continue;
      }
      slides.push(id);
      if (lastUpload) URL.revokeObjectURL(lastUpload.url);
      lastUpload = { id, url: URL.createObjectURL(photo) };
      saved++;
    }
    if (saved) {
      slides.sort().reverse();
      selected = all().indexOf(lastUpload.id);
    }
    busy = false;
    render();
    const result = [];
    if (saved) result.push(`${saved} photo save ho gayi.`);
    if (invalid) result.push(`${invalid} photo taiyar nahi hui. JPG, PNG ya WebP photo chuno.`);
    if (failed) result.push(`${failed} photo upload nahi hui. Connection check karke dobara chuno.`);
    message(result.join(' '));
  }

  function afterDelete() {
    const left = all().length;
    selected = Math.max(0, Math.min(selected, left - 1));
    message(left ? 'Photo hata di.' : 'Photo hata di. Abhi koi photo nahi hai.');
  }

  async function deleteSlide() {
    const id = all()[selected];
    if (busy || !id || !confirm('Ye photo slide hata dein?')) return;
    if (id === starter) {
      try { localStorage.setItem(starterKey, '1'); } catch {}
      starterShown = false;
      afterDelete();
      render();
      if (!all().length) add.focus();
      return;
    }
    busy = true;
    render();
    message('Photo hat rahi hai…');
    try {
      await request('/' + id, { method: 'DELETE' });
      slides.splice(slides.indexOf(id), 1);
      if (lastUpload?.id === id) {
        URL.revokeObjectURL(lastUpload.url);
        lastUpload = undefined;
      }
      afterDelete();
    } catch {
      message('Photo nahi hati. Dobara try karo.');
    } finally {
      busy = false;
      render();
      if (!all().length) add.focus();
    }
  }

  function move(step) {
    selected += step;
    message('');
    render();
  }

  // The panel can start open, so wait until it is near the screen before
  // asking the server for photos. A closed panel is never "near".
  const nearby = new IntersectionObserver((entries) => {
    if (!isOpen() || !entries.at(-1).isIntersecting) return;
    nearby.disconnect();
    void load();
  }, { rootMargin: '400px 0px' });
  nearby.observe(find('body'));

  panel.addEventListener('toggle', () => {
    if (panel.open && settled) render();
  });
  add.addEventListener('click', () => files.click());
  files.addEventListener('change', upload);
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  remove.addEventListener('click', deleteSlide);
  retry.addEventListener('click', load);
  image.addEventListener('error', () => {
    if (image.hasAttribute('src')) message('Photo nahi khuli.', true);
  });
}

// Swipe on phones, arrow keys on keyboards. A disabled button ignores click().
function addSlideGestures(panel) {
  const stage = panel.querySelector('[data-slide-stage]');
  const previous = panel.querySelector('[data-slide-prev]');
  const next = panel.querySelector('[data-slide-next]');
  let start = null;
  stage.addEventListener('touchstart', (event) => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  stage.addEventListener('touchend', (event) => {
    if (!start) return;
    const x = event.changedTouches[0].clientX - start.clientX;
    const y = event.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.5) (x < 0 ? next : previous).click();
  }, { passive: true });
  stage.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') previous.click();
    if (event.key === 'ArrowRight') next.click();
  });
}
