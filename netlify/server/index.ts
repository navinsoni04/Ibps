import { isUtf8 } from 'node:buffer';
import { randomUUID } from 'node:crypto';
import { getStore } from '@netlify/blobs';
import { getDatabase } from '@netlify/database';
import { getUser, verifyRequestOrigin } from '@netlify/identity';
import type { Config, Context } from '@netlify/server';
import { and, desc, eq, sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/netlify-db';
import { accountRecallChecks, motivationItems, plannerRecallChecks, studyAreas, studyProgress, successStories } from '../../db/schema.ts';
import { isDate, isProgress, isRecord } from './study-progress.ts';
import { advancePractice, practiceDay, practiceView, recordRep } from './body-language.ts';

const route = '/api/motivation';
const recallRoute = '/api/planner-recall';
const progressRoute = '/api/study-progress';
const storiesRoute = '/api/success-stories';
const pyqPlansRoute = '/api/pyq-plans';
const bodyLanguageRoute = '/api/body-language';
// Each photo slideshow keeps its own cookie and its own blob store.
const slideshows = [
  { route: '/api/recall-slides', cookie: 'ibps_recall_slides', store: 'planner-recall-images' },
  { route: '/api/photo-slides', cookie: 'ibps_photo_slides', store: 'planner-photo-slides' },
  { route: '/api/top-slides', cookie: 'ibps_top_slides', store: 'planner-top-slides' },
];
type Slideshow = (typeof slideshows)[number];
// Netlify reads this config without running the module, so use literal paths.
export const config: Config = {
  path: ['/api/motivation', '/api/motivation/*', '/api/planner-recall', '/api/study-progress',
    '/api/recall-slides', '/api/recall-slides/*', '/api/photo-slides', '/api/photo-slides/*',
    '/api/top-slides', '/api/top-slides/*',
    '/api/success-stories', '/api/success-stories/*', '/api/pyq-plans', '/api/pyq-plans/*', '/api/body-language'],
};
const itemPath = /^\/api\/motivation\/([a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12})(\/media)?$/;
const slideFile = /^\/(\d{13}-[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}\.(webp|jpg))$/;
const storyPath = /^\/([a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12})(\/image)?$/;
const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
const maxSlideBytes = 400 * 1024;
const maxPyqPlanBytes = 5 * 1024 * 1024;

const maxFileBytes = 20 * 1024 * 1024;
const maxLibraryBytes = 100 * 1024 * 1024;
const maxItems = 60;
const privateHeaders = { 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' };
const files = () => getStore({ name: 'motivation-media', consistency: 'strong' });
const connect = () => drizzle({ client: getDatabase() });
let database: ReturnType<typeof connect> | undefined;
const db = () => database ??= connect();
const publicColumns = {
  id: motivationItems.id, category: motivationItems.category, kind: motivationItems.kind,
  title: motivationItems.title, content: motivationItems.content, createdAt: motivationItems.createdAt,
};
const storyColumns = { id: successStories.id, name: successStories.name, description: successStories.description };

class RequestError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers: privateHeaders });
}

async function plannerRecall(request: Request, context: Context, url: URL) {
  const method = request.method;
  if (!['GET', 'PUT', 'DELETE', 'POST'].includes(method)) return json({ error: 'Method not allowed.' }, 405);
  const fetchSite = request.headers.get('sec-fetch-site');
  if (fetchSite && fetchSite !== 'same-origin') return json({ error: 'Request must come from this site.' }, 403);
  const expectedOwner = request.headers.get('X-Study-Owner');
  if (expectedOwner && method !== 'GET') verifyRequestOrigin(request);
  const ownerId = expectedOwner ? await owner(context) : null;
  if (expectedOwner && expectedOwner !== (ownerId ?? 'guest')) return json({ error: 'Your session changed.' }, 409);

  const cookieName = 'ibps_recall_browser';
  const browserId = context.cookies.get(cookieName);
  const validBrowser = browserId && /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(browserId);
  if (method === 'POST') {
    if (!ownerId) return json({ error: 'Sign in to import your recall checks.' }, 401);
    if (validBrowser) {
      await db().execute(sql`
        WITH moved AS (
          DELETE FROM planner_recall_checks WHERE browser_id = ${browserId}::uuid
          RETURNING plan_start, day, item
        )
        INSERT INTO account_recall_checks (owner_id, plan_start, day, item)
          SELECT ${ownerId}, plan_start, day, item FROM moved ON CONFLICT DO NOTHING
      `);
    }
    return new Response(null, { status: 204, headers: privateHeaders });
  }

  const planStart = url.searchParams.get('start') ?? '';
  const dayParam = url.searchParams.get('day') ?? '';
  const day = Number(dayParam);
  const item = url.searchParams.get('item') ?? '';
  // Day zero holds plan-wide revision checkpoints, apart from daily recall checks.
  const revisions = dayParam === '0';
  // The month tracker reads every day of a plan at once.
  const everyDay = method === 'GET' && dayParam === 'all';
  const validItem = revisions
    ? /^revision:[cqregi]:[a-z0-9-]{1,120}:(2|4|7|15|30)$/.test(item)
    : /^(yesterday|today):(?:[1-9]\d?|1\d{2}|2[0-3]\d|240)?(c|q|r|e|g|i|english|affairs)$/.test(item)
      && (day !== 1 || !item.startsWith('yesterday:'));
  if (!isDate(planStart) ||
      (!revisions && !everyDay && (!/^\d{1,3}$/.test(dayParam) || day < 1 || day > 240)) ||
      (method !== 'GET' && !validItem)) {
    return json({ error: 'Invalid recall checklist.' }, 400);
  }

  if (ownerId) {
    const scope = and(eq(accountRecallChecks.ownerId, ownerId), eq(accountRecallChecks.planStart, planStart),
      everyDay ? undefined : eq(accountRecallChecks.day, day));
    if (method === 'GET') {
      const rows = await db().select({ day: accountRecallChecks.day, item: accountRecallChecks.item }).from(accountRecallChecks).where(scope);
      return json(rows.map((row) => everyDay ? `${row.day}:${row.item}` : row.item));
    }
    if (method === 'PUT') {
      await db().insert(accountRecallChecks).values({ ownerId, planStart, day, item }).onConflictDoNothing();
    } else {
      await db().delete(accountRecallChecks).where(and(scope, eq(accountRecallChecks.item, item)));
    }
    return new Response(null, { status: 204, headers: privateHeaders });
  }

  if (!validBrowser) {
    if (method !== 'GET') return json({ error: 'Recall checklist needs a browser cookie.' }, 409);
    context.cookies.set({ name: cookieName, value: randomUUID(), path: recallRoute,
      sameSite: 'Strict', httpOnly: true, secure: url.protocol === 'https:', maxAge: 60 * 60 * 24 * 365 });
    return json([]);
  }

  const scope = and(eq(plannerRecallChecks.browserId, browserId), eq(plannerRecallChecks.planStart, planStart),
    everyDay ? undefined : eq(plannerRecallChecks.day, day));
  if (method === 'GET') {
    const rows = await db().select({ day: plannerRecallChecks.day, item: plannerRecallChecks.item }).from(plannerRecallChecks).where(scope);
    return json(rows.map((row) => everyDay ? `${row.day}:${row.item}` : row.item));
  }
  if (method === 'PUT') {
    await db().insert(plannerRecallChecks).values({ browserId, planStart, day, item }).onConflictDoNothing();
  } else {
    await db().delete(plannerRecallChecks).where(and(scope, eq(plannerRecallChecks.item, item)));
  }
  return new Response(null, { status: 204, headers: privateHeaders });
}

async function saveStudyProgress(request: Request, context: Context, url: URL) {
  if (!['GET', 'PUT'].includes(request.method)) return json({ error: 'Method not allowed.' }, 405);
  if (request.method === 'PUT') verifyRequestOrigin(request);
  const area = studyAreas.find((area) => area === url.searchParams.get('area'));
  if (!area) return json({ error: 'Unknown study area.' }, 400);
  const ownerId = await owner(context);
  if (!ownerId) return json({ error: 'Sign in to sync your study progress.' }, 401);
  const scope = and(eq(studyProgress.ownerId, ownerId), eq(studyProgress.area, area));
  const columns = { state: studyProgress.state, revision: studyProgress.revision };
  if (request.method === 'GET') {
    const [saved] = await db().select(columns).from(studyProgress).where(scope);
    return json({ ownerId, ...(saved ?? { state: null, revision: 0 }) });
  }
  if (request.headers.get('X-Study-Owner') !== ownerId) return json({ error: 'Your session changed.' }, 401);
  const buffer = await readBody(request, 2 * 1024 * 1024);
  let body: unknown;
  try { body = JSON.parse(buffer.toString('utf8')); } catch { return json({ error: 'Invalid progress data.' }, 400); }
  if (!isRecord(body) || typeof body.revision !== 'number' || !Number.isInteger(body.revision) ||
      body.revision < 0 || body.revision >= 2147483647 || !isProgress(area, body.state)) {
    return json({ error: 'Invalid progress data.' }, 400);
  }
  const { revision, state } = body;
  const values = { state, revision: revision + 1 };
  const [written] = revision === 0
    ? await db().insert(studyProgress).values({ ...values, ownerId, area }).onConflictDoNothing().returning(columns)
    : await db().update(studyProgress).set(values).where(and(scope, eq(studyProgress.revision, revision))).returning(columns);
  if (written) return json(written);
  const [latest] = await db().select(columns).from(studyProgress).where(scope);
  return json(latest ?? { state: null, revision: 0 }, 409);
}

async function bodyLanguage(request: Request, context: Context, url: URL) {
  if (!['GET', 'POST'].includes(request.method)) return json({ error: 'Method not allowed.' }, 405);
  const fetchSite = request.headers.get('Sec-Fetch-Site');
  if ((fetchSite && !['same-origin', 'none'].includes(fetchSite)) ||
      (request.method === 'POST' && fetchSite !== 'same-origin' && request.headers.get('Origin') !== url.origin)) {
    return json({ error: 'Request must come from this site.' }, 403);
  }

  const area = 'body-language';
  const cookieName = 'ibps_body_language';
  const browserId = context.cookies.get(cookieName);
  const userId = context.user?.id;
  const date = practiceDay();
  if (!userId && !(browserId && uuid.test(browserId))) {
    if (request.method === 'POST') return json({ error: 'Reopen the practice page to save your progress.' }, 403);
    context.cookies.set({ name: cookieName, value: randomUUID(), path: bodyLanguageRoute,
      sameSite: 'Strict', httpOnly: true, secure: url.protocol === 'https:', maxAge: 60 * 60 * 24 * 365 });
    return json(practiceView(advancePractice(null, date), 0));
  }

  const ownerId = userId ? `netlify-team:${userId}` : `practice-browser:${browserId}`;
  const scope = and(eq(studyProgress.ownerId, ownerId), eq(studyProgress.area, area));
  const columns = { state: studyProgress.state, revision: studyProgress.revision };
  const read = async (day: string) => {
    const [saved] = await db().select(columns).from(studyProgress).where(scope);
    return { state: advancePractice(saved?.state, day), revision: saved?.revision ?? 0 };
  };
  if (request.method === 'GET') {
    const { state, revision } = await read(date);
    return json(practiceView(state, revision));
  }

  const buffer = await readBody(request, 512);
  let body: unknown;
  try { body = JSON.parse(buffer.toString('utf8')); } catch { return json({ error: 'Invalid practice rep.' }, 400); }
  if (!isRecord(body) || typeof body.skill !== 'number' || !Number.isInteger(body.skill) ||
      !isDate(body.date) || typeof body.revision !== 'number' || !Number.isInteger(body.revision)) {
    return json({ error: 'Invalid practice rep.' }, 400);
  }
  const { state, revision } = await read(date);
  const next = body.date === state.date && body.revision === revision ? recordRep(state, body.skill) : null;
  if (!next) return json(practiceView(state, revision), 409);

  const values = { state: next, revision: revision + 1 };
  const [written] = revision === 0
    ? await db().insert(studyProgress).values({ ...values, ownerId, area }).onConflictDoNothing().returning(columns)
    : await db().update(studyProgress).set(values).where(and(scope, eq(studyProgress.revision, revision))).returning(columns);
  if (written) return json(practiceView(next, written.revision));
  const latest = await read(practiceDay());
  return json(practiceView(latest.state, latest.revision), 409);
}

async function owner(context: Context) {
  const token = context.cookies.get('nf_jwt');
  if (!token) return null;
  const user = await getUser();
  if (user?.id) return user.id;
  const siteUrl = process.env.URL || context.site.url;
  if (!siteUrl) throw new RequestError(503, 'Sign-in check is unavailable. Please try again.');
  const identityUrl = new URL('/.netlify/identity/user', siteUrl);
  identityUrl.protocol = 'https:';
  const verified = await fetch(identityUrl, {
    headers: { Authorization: `Bearer ${token}` },
    redirect: 'error',
    signal: AbortSignal.timeout(5000),
  });
  if (verified.status === 401 || verified.status === 403) return null;
  if (!verified.ok) throw new RequestError(503, 'Sign-in check is unavailable. Please try again.');
  const profile = await verified.json();
  return typeof profile.id === 'string' && profile.id ? profile.id : null;
}

async function readBody(request: Request, limit: number) {
  if (Number(request.headers.get('Content-Length')) > limit) {
    throw new RequestError(413, 'This upload is too large.');
  }
  if (!request.body) return Buffer.alloc(0);
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) return Buffer.concat(chunks, size);
      size += value.length;
      if (size > limit) {
        void reader.cancel().catch(() => {});
        throw new RequestError(413, 'This upload is too large.');
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
}

function getTitle(value: unknown) {
  const title = typeof value === 'string' ? value.trim() : '';
  if (!title || title.length > 100) throw new RequestError(400, 'Add a title of up to 100 characters.');
  return title;
}

type FileCategory = 'song' | 'video' | 'photo';
const fileCategories: FileCategory[] = ['song', 'video', 'photo'];
const formatErrors: Record<FileCategory, string> = {
  song: 'Choose an MP3, M4A or WAV song.',
  video: 'Choose an MP4 or WebM video.',
  photo: 'Choose a JPG, PNG, WebP or GIF photo.',
};

function getMediaType(category: FileCategory, bytes: Buffer) {
  if (bytes.length < 12) return null;
  if (category === 'photo') {
    if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'image/jpeg';
    if (bytes.readUInt32BE(0) === 0x89504e47 && bytes.readUInt32BE(4) === 0x0d0a1a0a) return 'image/png';
    if (bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP') return 'image/webp';
    if (bytes.toString('ascii', 0, 6) === 'GIF87a' || bytes.toString('ascii', 0, 6) === 'GIF89a') return 'image/gif';
    return null;
  }
  const isMp4 = bytes.toString('ascii', 4, 8) === 'ftyp';
  if (category === 'video') {
    if (isMp4) return 'video/mp4';
    if (bytes.readUInt32BE(0) === 0x1a45dfa3) return 'video/webm';
  } else {
    if (isMp4) return 'audio/mp4';
    if (bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WAVE') return 'audio/wav';
    if (bytes.toString('ascii', 0, 3) === 'ID3' || (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0)) return 'audio/mpeg';
  }
  return null;
}

async function photoSlides(request: Request, context: Context, url: URL, show: Slideshow) {
  const { method } = request;
  const fetchSite = request.headers.get('Sec-Fetch-Site');
  if (fetchSite && !['same-origin', 'none'].includes(fetchSite)) {
    return json({ error: 'Request must come from this site.' }, 403);
  }
  const list = url.pathname === show.route;
  const match = slideFile.exec(url.pathname.slice(show.route.length));
  if (!list && !match) return json({ error: 'Slide not found.' }, 404);
  if (list ? method !== 'GET' : !['GET', 'PUT', 'DELETE'].includes(method)) {
    return json({ error: 'Method not allowed.' }, 405);
  }
  if (method !== 'GET' && fetchSite !== 'same-origin' && request.headers.get('Origin') !== url.origin) {
    return json({ error: 'Request must come from this site.' }, 403);
  }

  const browserId = context.cookies.get(show.cookie);
  if (!browserId || !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(browserId)) {
    if (!list) return json({ error: 'Open your photo slides first.' }, 409);
    context.cookies.set({ name: show.cookie, value: randomUUID(), path: show.route,
      sameSite: 'Strict', httpOnly: true, secure: url.protocol === 'https:', maxAge: 60 * 60 * 24 * 365 });
    return json([]);
  }

  const store = getStore({ name: show.store, consistency: 'strong' });
  const prefix = `${browserId}/`;
  if (!match) {
    const { blobs } = await store.list({ prefix });
    return json(blobs.map(({ key }) => key.slice(prefix.length)).sort().reverse());
  }

  const [, id, extension] = match;
  const key = prefix + id;
  const type = extension === 'webp' ? 'image/webp' : 'image/jpeg';
  if (method === 'GET') {
    const image = await store.get(key, { type: 'stream' });
    if (!image) return json({ error: 'Slide not found.' }, 404);
    return new Response(image, { headers: {
      ...privateHeaders, 'Content-Type': type, 'Cache-Control': 'private, max-age=86400, immutable', 'Vary': 'Cookie',
    } });
  }
  if (method === 'PUT') {
    const image = await readBody(request, maxSlideBytes);
    if (getMediaType('photo', image) !== type) return json({ error: 'Choose a valid photo.' }, 415);
    await store.set(key, new Uint8Array(image), { onlyIfNew: true });
  } else {
    await store.delete(key);
  }
  return new Response(null, { status: 204, headers: privateHeaders });
}

// Browser storage throws inside a sandbox, which would stop pages that use it. Keep values in memory instead.
const storageFallback = Buffer.from(`<script>(function(){
function Memory(){}
var p=Memory.prototype,has=function(o,k){return Object.prototype.hasOwnProperty.call(o,k)};
p.getItem=function(k){return has(this,k)?String(this[k]):null};
p.setItem=function(k,v){this[k]=String(v)};
p.removeItem=function(k){delete this[k]};
p.clear=function(){Object.keys(this).forEach(this.removeItem,this)};
p.key=function(i){var k=Object.keys(this)[i];return k===undefined?null:k};
Object.defineProperty(p,'length',{get:function(){return Object.keys(this).length}});
['localStorage','sessionStorage'].forEach(function(n){try{window[n]}catch(e){Object.defineProperty(window,n,{value:new Memory()})}});
document.currentScript.remove();
})()</script>`);

function withStorageFallback(html: Buffer) {
  const start = html.toString('latin1', 0, 4096);
  if (/^(?:\xff\xfe|\xfe\xff)/.test(start)) return html; // UTF-16
  // A script before the doctype would switch the page to quirks mode.
  const at = /^(?:\xef\xbb\xbf)?\s*(?:<!--[\s\S]*?-->\s*)*(?:<!doctype[^>]*>)?/i.exec(start)?.[0].length ?? 0;
  return Buffer.concat([html.subarray(0, at), storageFallback, html.subarray(at)]);
}

async function pyqPlans(request: Request, context: Context, url: URL) {
  const { method } = request;
  const fetchSite = request.headers.get('Sec-Fetch-Site');
  if ((fetchSite && !['same-origin', 'none'].includes(fetchSite)) ||
      (method !== 'GET' && fetchSite !== 'same-origin' && request.headers.get('Origin') !== url.origin)) {
    return json({ error: 'Request must come from this site.' }, 403);
  }

  const listing = url.pathname === pyqPlansRoute;
  const match = /^\/(\d{13}-[a-f0-9-]{36})\/([^/]+)$/.exec(url.pathname.slice(pyqPlansRoute.length));
  if (!listing && (!match || !uuid.test(match[1].slice(14)))) return json({ error: 'File not found.' }, 404);
  if (listing ? method !== 'GET' : !['GET', 'PUT', 'DELETE'].includes(method)) {
    return json({ error: 'Method not allowed.' }, 405);
  }

  const cookie = 'ibps_pyq_plans';
  const browserId = context.cookies.get(cookie);
  if (!browserId || !uuid.test(browserId)) {
    if (!listing) return json({ error: 'Reload the page to access your uploads.' }, 409);
    context.cookies.set({ name: cookie, value: randomUUID(), path: pyqPlansRoute,
      sameSite: 'Strict', httpOnly: true, secure: url.protocol === 'https:', maxAge: 60 * 60 * 24 * 365 });
    return json([]);
  }

  const store = getStore({ name: 'planner-pyq-html', consistency: 'strong' });
  const prefix = `${browserId}/`;
  if (!match) {
    const { blobs } = await store.list({ prefix });
    return json(blobs.map(({ key }) => key.slice(prefix.length)).sort().reverse().map((key) => {
      const [id, encodedName] = key.split('/');
      return { id, name: Buffer.from(encodedName, 'base64url').toString('utf8') };
    }));
  }

  const [, id, encodedName] = match;
  let name: string;
  try { name = decodeURIComponent(encodedName); } catch { return json({ error: 'Invalid file name.' }, 400); }
  if (name.length > 120 || /[\\/\u0000-\u001f\u007f]/u.test(name) || !/\.html?$/i.test(name)) {
    return json({ error: 'Choose an .html or .htm file with a name up to 120 characters.' }, 400);
  }

  const key = `${prefix}${id}/${Buffer.from(name, 'utf8').toString('base64url')}`;
  if (method === 'PUT') {
    const bytes = await readBody(request, maxPyqPlanBytes);
    if (!bytes.length) return json({ error: 'This HTML file is empty.' }, 400);
    await store.set(key, new Uint8Array(bytes), { onlyIfNew: true });
    return new Response(null, { status: 204, headers: privateHeaders });
  }
  if (method === 'DELETE') {
    await store.delete(key);
    return new Response(null, { status: 204, headers: privateHeaders });
  }

  const saved = await store.get(key, { type: 'arrayBuffer' });
  if (!saved) return json({ error: 'File not found.' }, 404);
  const html = Buffer.from(saved);
  // Uploaded pages may run scripts, but the sandbox keeps them out of this site's cookies, storage and APIs.
  return new Response(new Uint8Array(withStorageFallback(html)), { headers: {
    ...privateHeaders, 'Content-Type': isUtf8(html) ? 'text/html; charset=utf-8' : 'text/html', 'Referrer-Policy': 'no-referrer',
    'Content-Security-Policy': 'sandbox allow-scripts allow-forms allow-modals allow-downloads allow-popups allow-popups-to-escape-sandbox',
  } });
}

async function successStoryRequest(request: Request, context: Context, url: URL) {
  const { method } = request;
  const list = url.pathname === storiesRoute;
  const match = storyPath.exec(url.pathname.slice(storiesRoute.length));
  if (!list && !match) return json({ error: 'Kahani nahi mili.' }, 404);
  const id = match?.[1];
  const imageRequest = Boolean(match?.[2]);
  const allowed = list || imageRequest ? ['GET'] : ['PUT', 'DELETE'];
  if (!allowed.includes(method)) return json({ error: 'Method not allowed.' }, 405);
  const fetchSite = request.headers.get('Sec-Fetch-Site');
  const origin = request.headers.get('Origin');
  if ((fetchSite && !['same-origin', 'none'].includes(fetchSite)) ||
      (method !== 'GET' && fetchSite !== 'same-origin' && origin !== url.origin)) {
    return json({ error: 'Request must come from this site.' }, 403);
  }

  const cookie = 'ibps_success_stories';
  const browserId = context.cookies.get(cookie);
  if (!browserId || !uuid.test(browserId)) {
    if (!list) return json({ error: 'Kahaniyan save karne ke liye page dobara kholo.' }, 409);
    context.cookies.set({ name: cookie, value: randomUUID(), path: storiesRoute,
      sameSite: 'Strict', httpOnly: true, secure: url.protocol === 'https:', maxAge: 60 * 60 * 24 * 365 });
    return json([]);
  }

  const browserScope = eq(successStories.browserId, browserId);
  if (!id) {
    const stories = await db().select(storyColumns).from(successStories).where(browserScope)
      .orderBy(desc(successStories.createdAt), desc(successStories.id));
    return json(stories);
  }

  const storyScope = and(browserScope, eq(successStories.id, id));
  const store = getStore({ name: 'planner-success-story-images', consistency: 'strong' });
  const key = `${browserId}/${id}`;
  if (imageRequest) {
    const [story] = await db().select({ imageType: successStories.imageType }).from(successStories).where(storyScope);
    const image = story && await store.get(key, { type: 'stream' });
    if (!image) return json({ error: 'Photo nahi mili.' }, 404);
    return new Response(image, { headers: { ...privateHeaders, 'Content-Type': story.imageType } });
  }
  if (method === 'DELETE') {
    await db().delete(successStories).where(storyScope);
    // A retry can still clean up the image if the database delete already succeeded.
    await store.delete(key);
    return new Response(null, { status: 204, headers: privateHeaders });
  }

  const contentType = request.headers.get('Content-Type') ?? '';
  if (!contentType.startsWith('multipart/form-data;')) return json({ error: 'Photo aur kahani jodo.' }, 415);
  const bytes = await readBody(request, maxSlideBytes + 24 * 1024);
  let form: FormData;
  try {
    form = await new Response(new Uint8Array(bytes), { headers: { 'Content-Type': contentType } }).formData();
  } catch {
    return json({ error: 'Photo aur kahani dobara jodo.' }, 400);
  }
  const rawName = form.get('name');
  const rawDescription = form.get('description');
  const name = typeof rawName === 'string' ? rawName.trim() : '';
  const description = typeof rawDescription === 'string' ? rawDescription.replace(/\r\n?/g, '\n').trim() : '';
  if (!name || name.length > 100 || !description || description.length > 2000 ||
      name.includes('\0') || description.includes('\0')) {
    return json({ error: 'Naam (100 tak) aur description (2000 tak) likho.' }, 400);
  }
  const photo = form.get('photo');
  if (!(photo instanceof File)) return json({ error: 'Ek photo chuno.' }, 400);
  if (photo.size > maxSlideBytes) return json({ error: 'Chhoti photo chuno.' }, 413);
  const imageType = getMediaType('photo', Buffer.from(await photo.arrayBuffer()));
  if (imageType !== 'image/webp' && imageType !== 'image/jpeg') {
    return json({ error: 'Valid photo chuno.' }, 415);
  }

  const saved = await db().transaction(async (transaction) => {
    await transaction.execute(sql`select pg_advisory_xact_lock(hashtext(${`success-stories:${browserId}`}))`);
    const [existing] = await transaction.select(storyColumns).from(successStories).where(storyScope);
    if (existing) return existing;
    const count = await transaction.$count(successStories, browserScope);
    if (count >= maxItems) throw new RequestError(409, '60 kahaniyan save hain. Pehle ek kahani hatao.');
    const [story] = await transaction.insert(successStories).values({ id, browserId, name, description, imageType })
      .returning(storyColumns);
    await store.set(key, photo);
    return story;
  });
  return json(saved);
}

async function createItem(request: Request, ownerId: string) {
  const id = randomUUID();
  let item: typeof motivationItems.$inferInsert;
  let upload: Buffer | undefined;
  const fileCategory = request.headers.get('X-Motivation-Upload') as FileCategory | null;
  if (fileCategory && fileCategories.includes(fileCategory)) {
    let title: string;
    try {
      title = getTitle(decodeURIComponent(request.headers.get('X-Motivation-Title') ?? ''));
    } catch {
      throw new RequestError(400, 'Add a title of up to 100 characters.');
    }
    upload = await readBody(request, maxFileBytes);
    const mediaType = getMediaType(fileCategory, upload);
    if (!mediaType) throw new RequestError(415, formatErrors[fileCategory]);
    item = { id, ownerId, title, category: fileCategory, kind: 'file', mediaType, byteSize: upload.length };
  } else {
    const bytes = await readBody(request, 8192);
    let input;
    try {
      input = JSON.parse(bytes.toString('utf8'));
    } catch {
      throw new RequestError(400, 'Enter valid item details.');
    }
    const title = getTitle(input?.title);
    const category = input?.category;
    const content = typeof input?.content === 'string' ? input.content.trim() : '';
    if (category === 'affirmation' && content.length > 0 && content.length <= 1000) {
      item = { id, ownerId, title, category, kind: 'text', content };
    } else if (fileCategories.includes(category) && content.length <= 2000) {
      let url: URL | undefined;
      try { url = new URL(content); } catch {}
      if (url?.protocol !== 'https:' || url.username || url.password) throw new RequestError(400, 'Enter a valid HTTPS link.');
      item = { id, ownerId, title, category, kind: 'link', content: url.href };
    } else {
      throw new RequestError(400, 'Add affirmation text or choose a song, video or photo.');
    }
  }

  const [saved] = await db().transaction(async (transaction) => {
    await transaction.execute(sql`select pg_advisory_xact_lock(hashtext(${ownerId}))`);
    const [usage] = await transaction.select({
      count: sql<number>`count(*)`.mapWith(Number),
      bytes: sql<number>`coalesce(sum(${motivationItems.byteSize}), 0)`.mapWith(Number),
    }).from(motivationItems).where(eq(motivationItems.ownerId, ownerId));
    if (usage.count >= maxItems || usage.bytes + (item.byteSize ?? 0) > maxLibraryBytes) {
      throw new RequestError(409, 'Shelf full. Remove an item before adding more (60 items or 100 MB).');
    }
    const result = await transaction.insert(motivationItems).values(item).returning(publicColumns);
    if (upload) await files().set(id, new Blob([new Uint8Array(upload)]));
    return result;
  });
  return json(upload ? { ...saved, mediaType: item.mediaType } : saved, 201);
}

function parseRange(value: string, size: number) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(value);
  if (!match || (!match[1] && !match[2])) return null;
  const first = match[1] ? Number(match[1]) : Math.max(size - Number(match[2]), 0);
  const last = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  return first <= last && first < size ? { first, last } : null;
}

function sliceStream(source: ReadableStream<Uint8Array>, first: number, last: number) {
  const reader = source.getReader();
  let position = 0;
  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      while (true) {
        const { done, value } = await reader.read();
        if (done) return controller.close();
        const start = Math.max(first - position, 0);
        const end = Math.min(last - position + 1, value.length);
        position += value.length;
        if (end > start) controller.enqueue(value.subarray(start, end));
        if (position > last) {
          controller.close();
          void reader.cancel().catch(() => {});
          return;
        }
        if (end > start) return;
      }
    },
    cancel(reason) { return reader.cancel(reason); },
  });
}

async function serveMedia(request: Request, item: typeof motivationItems.$inferSelect) {
  if (item.kind !== 'file' || !item.byteSize || !item.mediaType) return json({ error: 'File not found.' }, 404);
  const size = item.byteSize;
  const headers = new Headers({ ...privateHeaders, 'Accept-Ranges': 'bytes', 'Content-Type': item.mediaType });
  const rangeHeader = request.headers.get('Range');
  const range = rangeHeader ? parseRange(rangeHeader, size) : null;
  if (rangeHeader && !range) {
    headers.set('Content-Range', `bytes */${size}`);
    return new Response(null, { status: 416, headers });
  }
  if (range) headers.set('Content-Range', `bytes ${range.first}-${range.last}/${size}`);
  headers.set('Content-Length', String(range ? range.last - range.first + 1 : size));
  const status = range ? 206 : 200;
  if (request.method === 'HEAD') return new Response(null, { status, headers });
  const stream = await files().get(item.id, { type: 'stream' });
  if (!stream) return json({ error: 'File not found.' }, 404);
  return new Response(range ? sliceStream(stream, range.first, range.last) : stream, { status, headers });
}

export default async function handler(request: Request, context: Context) {
  const url = new URL(request.url);
  if (url.pathname === pyqPlansRoute || url.pathname.startsWith(`${pyqPlansRoute}/`)) {
    try {
      return await pyqPlans(request, context, url);
    } catch (error) {
      if (error instanceof RequestError) return json({ error: error.message }, error.status);
      console.error('PYQ planner files request failed.');
      return json({ error: 'Planner files are unavailable. Please try again.' }, 503);
    }
  }
  if (url.pathname === storiesRoute || url.pathname.startsWith(`${storiesRoute}/`)) {
    try {
      return await successStoryRequest(request, context, url);
    } catch (error) {
      if (error instanceof RequestError) return json({ error: error.message }, error.status);
      console.error('Success stories request failed.');
      return json({ error: 'Kahaniyan abhi nahi khuli. Dobara try karo.' }, 503);
    }
  }
  const show = slideshows.find(({ route }) => url.pathname === route || url.pathname.startsWith(`${route}/`));
  if (show) {
    try {
      return await photoSlides(request, context, url, show);
    } catch (error) {
      if (error instanceof RequestError) return json({ error: error.message }, error.status);
      console.error('Photo slides request failed.');
      return json({ error: 'Photo slides are unavailable. Please try again.' }, 503);
    }
  }
  if (url.pathname === recallRoute || url.pathname === progressRoute || url.pathname === bodyLanguageRoute) {
    try {
      if (url.pathname === bodyLanguageRoute) return await bodyLanguage(request, context, url);
      return await (url.pathname === recallRoute ? plannerRecall(request, context, url) : saveStudyProgress(request, context, url));
    } catch (error) {
      if (error instanceof RequestError) return json({ error: error.message }, error.status);
      if (error instanceof Error && 'status' in error && error.status === 403) return json({ error: 'Request must come from this site.' }, 403);
      console.error('Study progress request failed.');
      return json({ error: 'Study progress is unavailable. Please try again.' }, 503);
    }
  }
  try {
    const path = url.pathname;
    const match = itemPath.exec(path);
    if (path !== route && !match) return json({ error: 'Not found.' }, 404);
    if (request.method === 'POST' || request.method === 'DELETE') verifyRequestOrigin(request);
    const ownerId = await owner(context);
    if (!ownerId) return json({ error: 'Sign in to open your private shelf.' }, 401);
    if (path === route && request.method === 'GET') {
      const items = await db().select(publicColumns).from(motivationItems)
        .where(eq(motivationItems.ownerId, ownerId)).orderBy(desc(motivationItems.createdAt)).limit(maxItems);
      return json(items);
    }
    if (path === route && request.method === 'POST') return await createItem(request, ownerId);
    if (match && (match[2] ? ['GET', 'HEAD'].includes(request.method) : request.method === 'DELETE')) {
      const ownItem = and(eq(motivationItems.id, match[1]), eq(motivationItems.ownerId, ownerId));
      const [item] = await db().select().from(motivationItems).where(ownItem);
      if (!item) return json({ error: 'Not found.' }, 404);
      if (match[2]) return await serveMedia(request, item);
      if (item.kind === 'file') await files().delete(item.id);
      await db().delete(motivationItems).where(ownItem);
      return new Response(null, { status: 204, headers: privateHeaders });
    }
    return json({ error: 'Method not allowed.' }, 405);
  } catch (error) {
    if (error instanceof RequestError) return json({ error: error.message }, error.status);
    if (error instanceof Error && 'status' in error && error.status === 403) return json({ error: 'Request must come from this site.' }, 403);
    console.error('Motivation shelf request failed.');
    return json({ error: 'The shelf is unavailable right now. Please try again.' }, 500);
  }
}
