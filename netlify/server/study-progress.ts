export function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

export function isDate(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith('0000')) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

const text = (value: unknown) => typeof value === 'string';
const number = (value: unknown) => typeof value === 'number' && Number.isFinite(value);
const bool = (value: unknown) => typeof value === 'boolean';
const tick = (value: unknown) => value === 1;
const arrayOf = (value: unknown, valid: (item: unknown) => boolean) => Array.isArray(value) && value.every(valid);
const mapOf = (value: unknown, key: (key: string) => boolean, valid: (item: unknown) => boolean) =>
  isRecord(value) && Object.entries(value).every(([name, item]) => key(name) && valid(item));
const onlyKeys = (value: Record<string, unknown>, fields: string[]) => Object.keys(value).every((key) => fields.includes(key));

const dayNumber = (value: unknown) => typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= 240;
const planDay = (key: string) => /^[1-9]\d{0,2}$/.test(key) && Number(key) <= 240;
const priority = (value: unknown) => value === undefined || value === 1 || value === 3;
const taskKey = (key: string) => /^(?:[1-9]\d?|1\d{2}|2[0-3]\d|240)(?:[mcqregiw]|mm|rv|am|pm|wfm|wr|wa[qreg]|ws[qreg][a-d])$/.test(key);
const maxPlannerTasks = 240 * 12 + Math.ceil(240 / 7) * 22;

function isTaskLayout(days: unknown, order: unknown) {
  if (days !== undefined && !mapOf(days, taskKey, (day) => dayNumber(day) && day !== 0)) return false;
  if (order === undefined) return true;
  if (!isRecord(order)) return false;
  const moves = isRecord(days) ? days : {};
  return Object.entries(order).every(([day, keys]) => planDay(day) && Array.isArray(keys)
    && keys.length <= maxPlannerTasks && new Set(keys).size === keys.length
    && keys.every((key) => typeof key === 'string' && taskKey(key)
      && (moves[key] ?? parseInt(key, 10)) === Number(day)));
}

function isOwnTask(item: unknown) {
  return isRecord(item) && onlyKeys(item, ['id', 't', 'm', 'd', 'x', 'p'])
    && priority(item.p)
    && typeof item.id === 'string' && /^[a-z0-9]{1,24}$/.test(item.id)
    && typeof item.t === 'string' && item.t.trim().length > 0 && item.t.length <= 200
    && typeof item.m === 'number' && Number.isInteger(item.m) && item.m >= 0 && item.m <= 720
    && dayNumber(item.d)
    && mapOf(item.x, (key) => /^[1-9]\d{0,2}$/.test(key) && Number(key) <= 240, tick);
}

function isMockLink(item: unknown) {
  return isRecord(item) && onlyKeys(item, ['t', 'u'])
    && typeof item.t === 'string' && item.t.trim().length > 0 && item.t.length <= 60
    && typeof item.u === 'string' && item.u.length <= 2000 && /^https?:\/\//.test(item.u) && URL.canParse(item.u);
}

const isQuote = (item: unknown) => typeof item === 'string' && item.trim().length > 0 && item.length <= 300;

export function isProgress(area: string, value: unknown): value is Record<string, unknown> {
  if (!isRecord(value)) return false;
  if (area === 'vocab' || area === 'current-affairs') {
    return onlyKeys(value, ['entries']) && arrayOf(value.entries, (entry) => isRecord(entry)
      && typeof entry.time === 'number' && Number.isSafeInteger(entry.time) && entry.time > 0 && entry.time <= 8640000000000000
      && typeof entry.label === 'string' && entry.label.length <= 220
      && typeof entry.details === 'string' && entry.details.length <= 1024);
  }
  if (area === 'videos') {
    return onlyKeys(value, ['items']) && Array.isArray(value.items) && value.items.length <= 300
      && value.items.every((item) => isRecord(item) && onlyKeys(item, ['id', 'v', 'title', 'apply', 'seen', 'done', 'time'])
        && typeof item.id === 'string' && /^[a-z0-9]{1,24}$/.test(item.id)
        && typeof item.v === 'string' && /^[A-Za-z0-9_-]{11}$/.test(item.v)
        && typeof item.title === 'string' && item.title.length <= 200
        && typeof item.apply === 'string' && item.apply.length <= 1000
        && bool(item.seen) && bool(item.done)
        && typeof item.time === 'number' && Number.isSafeInteger(item.time) && item.time > 0);
  }
  if (area === 'learn-ai') {
    return onlyKeys(value, ['done']) && mapOf(value.done, (key) => /^[a-z0-9][a-z0-9-]{0,79}$/.test(key), tick);
  }
  if (area === 'planner') {
    return onlyKeys(value, ['start', 'hours', 'why', 'weak', 'done', 'dbt', 'errs', 'mocks', 'own', 'links', 'board', 'quotes', 'taskDays', 'taskOrder', 'taskPriority'])
      && isTaskLayout(value.taskDays, value.taskOrder)
      && (value.taskPriority === undefined || mapOf(value.taskPriority, taskKey, priority))
      && (value.links === undefined || (Array.isArray(value.links) && value.links.length <= 10 && value.links.every(isMockLink)))
      && (value.board === undefined || (typeof value.board === 'string' && value.board.length <= 2000))
      && (value.quotes === undefined || (Array.isArray(value.quotes) && value.quotes.length <= 50 && value.quotes.every(isQuote)))
      && (value.own === undefined || (Array.isArray(value.own) && value.own.length <= 200 && value.own.every(isOwnTask)))
      && (value.start === '' || isDate(value.start)) && [6, 7, 8, 9, 10].some((hours) => hours === value.hours)
      && (value.why === undefined || text(value.why)) && arrayOf(value.weak, (item) => typeof item === 'string' && /^[qregc]$/.test(item))
      && mapOf(value.done, (key) => /^\d{1,3}[a-z]{1,4}$/.test(key), tick)
      && arrayOf(value.dbt, text)
      && arrayOf(value.errs, (item) => isRecord(item) && text(item.t) && isDate(item.d) && [0, 1, 2, 3].some((step) => item.s === step))
      && arrayOf(value.mocks, (item) => isRecord(item) && isDate(item.d) && ['Prelims', 'Mains', 'Sectional'].some((kind) => item.k === kind)
        && number(item.s) && number(item.x) && number(item.a)
        && ['c', 'z', 't', 'g'].every((key) => item[key] === undefined || number(item[key])));
  }
  if (area === 'focus') {
    return onlyKeys(value, ['minutes', 'strict', 'rules', 'parked', 'days']) && [25, 45, 60, 90].some((minutes) => minutes === value.minutes)
      && bool(value.strict) && Array.isArray(value.rules) && value.rules.length === 3
      && value.rules.every((rule) => Array.isArray(rule) && rule.length === 2 && rule.every(text))
      && arrayOf(value.parked, (item) => isRecord(item) && text(item.text) && number(item.t))
      && mapOf(value.days, isDate, (day) => isRecord(day) && number(day.focus) && number(day.sessions) && number(day.quits)
        && mapOf(day.routine, (key) => /^(wake|nophone|paper|move|screen|plan)$/.test(key), bool)
        && arrayOf(day.distractions, (item) => isRecord(item) && typeof item.r === 'string'
          && /^(phone|social|mind|tired|people|other)$/.test(item.r) && number(item.s) && number(item.t)));
  }
  return false;
}
