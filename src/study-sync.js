import { AUTH_EVENTS, getUser, onAuthChange } from '@netlify/identity';

export function readCache(key, storage = 'localStorage') {
  try { return JSON.parse(window[storage].getItem(key)); } catch { return null; }
}

export function writeCache(key, value, storage = 'localStorage') {
  try {
    if (value === null) window[storage].removeItem(key);
    else window[storage].setItem(key, JSON.stringify(value));
    return true;
  } catch { return false; }
}

function same(left, right) {
  if (left === right) return true;
  if (!left || !right || typeof left !== 'object' || typeof right !== 'object' || Array.isArray(left) !== Array.isArray(right)) return false;
  const keys = Object.keys(left);
  return keys.length === Object.keys(right).length && keys.every((key) => Object.hasOwn(right, key) && same(left[key], right[key]));
}

export function connectStudySync({ area, key, panel, region, snapshot, apply, guestSnapshot = snapshot,
  importState = (data) => data, importRecall }) {
  const endpoint = `/api/study-progress?area=${area}`;
  const status = panel.querySelector('[role="status"]');
  const account = panel.querySelector('a');
  const signInUrl = account.href;
  const browserState = readCache(key);
  const buttons = {};
  let ownerId = null;
  let draftKey;
  let mode = 'checking';
  let confirmed = { state: null, revision: 0 };
  let pending = null;
  let conflict = null;
  let saving = false;
  let hydrating = false;
  let recallImported = false;

  for (const [name, label, action] of [
    ['retry', 'Dobara try karo', () => mode === 'account' ? flush() : open()],
    ['import', 'Is browser ka progress copy karo', copyBrowser],
    ['mine', 'Is device ka progress rakho', keepMine],
    ['cloud', 'Account ka progress kholo', useCloud],
    ...(importRecall ? [['recall', 'Purane recall ticks jodo', copyRecall]] : []),
  ]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.hidden = true;
    button.addEventListener('click', action);
    panel.append(button);
    buttons[name] = button;
  }

  function message(text, actions = []) {
    status.textContent = text;
    for (const [name, button] of Object.entries(buttons)) button.hidden = !actions.includes(name);
  }

  function ready(text = 'Progress account mein privately save hai.') {
    const actions = [];
    if (!confirmed.revision && browserState) actions.push('import');
    if (importRecall && !recallImported) actions.push('recall');
    message(text, actions);
  }

  function showConflict() {
    message('Doosre device par progress badla hai. Kaunsa version rakhna hai chuno.', ['mine', 'cloud']);
  }

  function remember() {
    return writeCache(draftKey, pending ? { state: pending, revision: confirmed.revision } : null, 'sessionStorage');
  }

  async function open() {
    mode = 'checking';
    region.inert = true;
    message('Account progress check ho raha hai…');
    try {
      hydrating = true;
      const user = await getUser().finally(() => { hydrating = false; });
      const response = await fetch(endpoint, { cache: 'no-store', signal: AbortSignal.timeout(12000) });
      if (response.status === 401 && !user) {
        mode = 'guest';
        apply(readCache(key), null);
        message('Abhi progress isi browser mein hai. Har device par paane ke liye sign in karo.');
        region.inert = false;
        return;
      }
      if (!response.ok) throw new Error();
      const data = await response.json();
      if (typeof data.ownerId !== 'string' || !Number.isInteger(data.revision) || (user && user.id !== data.ownerId)) throw new Error();
      ownerId = data.ownerId;
      draftKey = `study-sync:${area}:${ownerId}`;
      confirmed = { state: data.state, revision: data.revision };
      const draft = readCache(draftKey, 'sessionStorage');
      pending = draft?.state && !same(draft.state, data.state) ? draft.state : null;
      if (pending && draft.revision !== confirmed.revision) conflict = confirmed;
      mode = 'account';
      account.href = '/motivation/';
      account.textContent = 'Account / Sign out';
      apply(pending ?? confirmed.state, ownerId);
      region.inert = false;
      if (conflict) showConflict();
      else if (pending) void flush();
      else {
        remember();
        ready(confirmed.revision ? undefined : 'Sign-in ho gaya. Naya progress account mein save hoga.');
      }
    } catch {
      mode = 'unavailable';
      region.inert = true;
      message('Account progress load nahi hua. Connection check karke dobara try karo.', ['retry']);
    }
  }

  async function flush() {
    if (mode !== 'account' || saving || conflict || !pending) return;
    saving = true;
    const sent = pending;
    message('Progress save ho raha hai…');
    try {
      const body = JSON.stringify({ state: sent, revision: confirmed.revision });
      const response = await fetch(endpoint, {
        method: 'PUT', body, keepalive: new Blob([body]).size < 48 * 1024,
        headers: { 'Content-Type': 'application/json', 'X-Study-Owner': ownerId },
        signal: AbortSignal.timeout(12000),
      });
      if (response.status === 401) {
        message('Session badal gaya. Dobara sign in karo; unsaved changes isi tab mein hain.');
        account.href = signInUrl;
        account.textContent = 'Sign in';
        return;
      }
      if (!response.ok && response.status !== 409) throw new Error();
      const latest = await response.json();
      if (response.status === 409 && !same(latest.state, sent) && !same(latest.state, pending)) {
        conflict = latest;
        showConflict();
        return;
      }
      confirmed = latest;
      if (same(pending, sent) || same(pending, confirmed.state)) pending = null;
      remember();
      if (!pending) ready();
    } catch {
      const buffered = remember();
      message(buffered ? 'Account mein save nahi hua. Changes isi tab mein hain.' : 'Account mein save nahi hua. Is page ko khula rakho.', ['retry']);
      return;
    } finally {
      saving = false;
    }
    if (pending) void flush();
  }

  function save() {
    if (mode === 'guest') {
      if (!writeCache(key, guestSnapshot())) message('Is browser mein save nahi hua. Progress bachane ke liye sign in karo.');
      return;
    }
    if (mode !== 'account') return;
    const next = structuredClone(snapshot());
    if (!saving && !conflict && same(next, confirmed.state)) {
      pending = null;
      remember();
      ready();
      return;
    }
    pending = next;
    remember();
    if (!conflict) void flush();
  }

  function copyBrowser() {
    if (mode !== 'account' || confirmed.revision || pending) return;
    apply(importState(readCache(key) ?? browserState), ownerId);
    save();
  }

  function keepMine() {
    if (!conflict) return;
    confirmed = conflict;
    conflict = null;
    remember();
    void flush();
  }

  function useCloud() {
    if (!conflict) return;
    confirmed = conflict;
    conflict = null;
    pending = null;
    remember();
    apply(confirmed.state, ownerId);
    ready();
  }

  async function copyRecall() {
    buttons.recall.disabled = true;
    try {
      await importRecall(ownerId);
      recallImported = true;
      if (!pending) ready('Is browser ke purane recall ticks account mein jod diye gaye.');
    } catch {
      if (!pending) ready('Recall ticks nahi jude. Dobara try karo.');
    } finally {
      buttons.recall.disabled = false;
    }
  }

  onAuthChange((event, user) => {
    if (event === AUTH_EVENTS.LOGOUT || (event === AUTH_EVENTS.LOGIN && !hydrating && (!ownerId || user?.id !== ownerId))) {
      region.inert = true;
      location.reload();
    }
  });
  window.addEventListener('online', () => mode === 'unavailable' ? open() : flush());
  window.addEventListener('pageshow', (event) => { if (event.persisted) location.reload(); });
  void open();
  return save;
}
