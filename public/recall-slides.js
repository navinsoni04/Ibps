const RecallSlides = (() => {
  const endpoint = '/api/recall-slides';
  const maxBytes = 400 * 1024;
  const panel = document.getElementById('recall-slides-template').content.firstElementChild.cloneNode(true);
  const find = (name) => panel.querySelector(`[data-slide-${name}]`);
  const stage = panel.querySelector('.recall-slides-stage');
  const image = find('image');
  const open = find('open');
  const count = find('count');
  const add = find('add');
  const files = find('files');
  const remove = find('delete');
  const previous = find('prev');
  const next = find('next');
  const retry = find('retry');
  const status = find('status');
  let slides = null;
  let selected = 0;
  let busy = false;
  let shown = null;
  let lastUpload;

  function message(text, canRetry = false) {
    status.textContent = text;
    retry.hidden = !canRetry;
  }

  function render() {
    const id = slides?.[selected];
    stage.hidden = !id;
    remove.hidden = !id;
    add.disabled = busy || !slides;
    remove.disabled = busy;
    previous.disabled = busy || selected === 0;
    next.disabled = busy || selected >= (slides?.length ?? 0) - 1;
    if (id) {
      count.textContent = `${selected + 1} / ${slides.length}`;
      image.alt = `Recall photo ${selected + 1}`;
    }
    if (!panel.open || shown === id) return;
    shown = id;
    if (id) {
      const src = lastUpload?.id === id ? lastUpload.url : `${endpoint}/${id}`;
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
      const current = slides?.[selected];
      slides = await (await request()).json();
      selected = Math.max(0, slides.indexOf(current));
      shown = null;
      message(slides.length ? '' : 'Abhi koi photo nahi hai.');
    } catch {
      message('Slides load nahi hui.', true);
    } finally {
      busy = false;
      render();
    }
  }

  async function compress(file) {
    const bitmap = await createImageBitmap(file);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d', { alpha: false });
    try {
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
        photo = await compress(file);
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
      selected = slides.indexOf(lastUpload.id);
    }
    busy = false;
    render();
    const result = [];
    if (saved) result.push(`${saved} photo save ho gayi.`);
    if (invalid) result.push(`${invalid} photo taiyar nahi hui. JPG, PNG ya WebP photo chuno.`);
    if (failed) result.push(`${failed} photo upload nahi hui. Connection check karke dobara chuno.`);
    message(result.join(' '));
  }

  async function deleteSlide() {
    const id = slides?.[selected];
    if (busy || !id || !confirm('Ye photo slide hata dein?')) return;
    busy = true;
    render();
    message('Photo hat rahi hai…');
    try {
      await request('/' + id, { method: 'DELETE' });
      slides.splice(selected, 1);
      selected = Math.max(0, Math.min(selected, slides.length - 1));
      if (lastUpload?.id === id) {
        URL.revokeObjectURL(lastUpload.url);
        lastUpload = undefined;
      }
      message(slides.length ? 'Photo hata di.' : 'Photo hata di. Abhi koi photo nahi hai.');
    } catch {
      message('Photo nahi hati. Dobara try karo.');
    } finally {
      busy = false;
      render();
      if (!slides.length) add.focus();
    }
  }

  function move(step) {
    selected += step;
    message('');
    render();
  }

  // The panel starts open, so wait until it is near the screen before
  // asking the server for photos. A closed panel is never "near".
  const nearby = new IntersectionObserver((entries) => {
    if (!panel.open || !entries.at(-1).isIntersecting) return;
    nearby.disconnect();
    void load();
  }, { rootMargin: '400px 0px' });
  nearby.observe(panel.querySelector('.recall-slides-body'));

  panel.addEventListener('toggle', () => {
    if (panel.open && slides) render();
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

  return {
    panel,
    mount(anchor) { anchor.after(panel); },
  };
})();
