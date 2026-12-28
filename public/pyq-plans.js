(() => {
  const endpoint = '/api/pyq-plans';
  const maxBytes = 5 * 1024 * 1024;
  const input = document.getElementById('pyq-plan-files');
  const upload = document.getElementById('pyq-plan-upload');
  const status = document.getElementById('pyq-plan-status');
  const retry = document.getElementById('pyq-plan-retry');
  const list = document.getElementById('pyq-plan-list');
  const preview = document.getElementById('pyq-plan-preview');
  const close = document.getElementById('pyq-plan-close');
  const frame = preview.querySelector('iframe');
  let busy = false;
  let ready = false;
  let previewButton;

  function setBusy(value) {
    busy = value;
    upload.disabled = busy || !ready;
    list.querySelectorAll('[data-remove]').forEach((button) => { button.disabled = busy; });
  }

  async function request(url, options) {
    const response = await fetch(url, options);
    if (!response.ok) {
      const detail = await response.json().catch(() => null);
      throw new Error(detail?.error || 'The request failed. Please try again.');
    }
    return response;
  }

  function fileUrl(id, name) {
    return `${endpoint}/${id}/${encodeURIComponent(name)}`;
  }

  function closePreview() {
    preview.hidden = true;
    frame.removeAttribute('src');
    previewButton = undefined;
  }

  function fileRow({ id, name }) {
    const url = fileUrl(id, name);
    const row = document.createElement('li');
    const title = document.createElement('span');
    title.className = 'pyq-file-name';
    title.textContent = name;
    const actions = document.createElement('div');
    actions.className = 'pyq-file-actions';

    const open = document.createElement('button');
    open.type = 'button';
    open.className = 'pyq-action';
    open.textContent = 'Preview';
    open.setAttribute('aria-label', `Preview ${name}`);
    open.setAttribute('aria-controls', preview.id);
    open.addEventListener('click', () => {
      previewButton = open;
      frame.title = `Preview of ${name}`;
      frame.src = `${url}?preview=1`;
      preview.hidden = false;
      close.focus();
    });

    const download = document.createElement('a');
    download.className = 'pyq-action';
    download.href = url;
    download.download = name;
    download.textContent = 'Download';
    download.setAttribute('aria-label', `Download ${name}`);

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'pyq-action';
    remove.dataset.remove = '';
    remove.textContent = 'Remove';
    remove.setAttribute('aria-label', `Remove ${name}`);
    remove.addEventListener('click', async () => {
      if (busy) return;
      setBusy(true);
      status.textContent = `Removing ${name}…`;
      try {
        await request(url, { method: 'DELETE' });
        if (previewButton === open) closePreview();
        row.remove();
        list.hidden = !list.children.length;
        status.textContent = list.hidden ? 'File removed. No HTML files saved.' : 'File removed.';
      } catch {
        status.textContent = 'Could not remove this file. Please try again.';
      } finally {
        setBusy(false);
        (row.isConnected ? remove : upload).focus({ preventScroll: true });
      }
    });

    actions.append(open, download, remove);
    row.append(title, actions);
    return row;
  }

  async function loadFiles(message = '') {
    setBusy(true);
    retry.hidden = true;
    status.textContent = 'Loading saved files…';
    try {
      const response = await request(endpoint);
      const files = await response.json();
      closePreview();
      list.replaceChildren(...files.map(fileRow));
      list.hidden = !files.length;
      ready = true;
      status.textContent = message || (files.length ? '' : 'No HTML files saved yet.');
    } catch {
      status.textContent = `${message ? `${message} ` : ''}Could not load saved files.`;
      retry.hidden = false;
    } finally {
      setBusy(false);
    }
  }

  upload.addEventListener('click', () => input.click());
  retry.addEventListener('click', () => loadFiles());
  close.addEventListener('click', () => {
    const open = previewButton;
    closePreview();
    open?.focus();
  });

  input.addEventListener('change', async () => {
    const files = Array.from(input.files);
    input.value = '';
    if (!files.length || busy) return;

    setBusy(true);
    let uploaded = 0;
    const errors = [];
    for (const [index, file] of files.entries()) {
      status.textContent = `Uploading file ${index + 1} of ${files.length}…`;
      try {
        if (!/\.html?$/i.test(file.name) || file.name.length > 120) {
          throw new Error('Choose .html or .htm files with names up to 120 characters.');
        }
        if (!file.size || file.size > maxBytes) throw new Error('Choose non-empty files up to 5 MB each.');
        const id = `${Date.now()}-${crypto.randomUUID()}`;
        await request(fileUrl(id, file.name), { method: 'PUT', body: file });
        uploaded += 1;
      } catch (error) {
        errors.push(error.message);
      }
    }

    const result = [uploaded ? `${uploaded} ${uploaded === 1 ? 'file' : 'files'} uploaded.` : ''];
    if (errors.length) result.push(`${errors.length} ${errors.length === 1 ? 'file' : 'files'} could not be uploaded.`, ...new Set(errors));
    if (uploaded) {
      await loadFiles(result.join(' ').trim());
    } else {
      status.textContent = result.join(' ').trim();
      setBusy(false);
    }
  });

  loadFiles();
})();
