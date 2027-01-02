const REPS_PER_SKILL = 25;
const DAILY_REPS = 5;
const SKILL_COUNT = 100;
const order = [1, 11, ...Array.from({ length: SKILL_COUNT }, (_, index) => index + 1)
  .filter((skill) => skill !== 1 && skill !== 11)];

type Practice = { date: string; pair: number; total: number[]; today: number[] };

export function practiceDay(now = new Date()) {
  const indiaOffset = (5 * 60 + 30) * 60_000;
  return new Date(now.getTime() + indiaOffset).toISOString().slice(0, 10);
}

export function advancePractice(saved: Record<string, unknown> | null | undefined, date: string): Practice {
  if (!saved) return { date, pair: 0, total: [0, 0], today: [0, 0] };
  // Only this route writes the stored counters.
  const state = saved as Practice;
  if (state.date >= date) return state;
  if (state.total.every((count) => count === REPS_PER_SKILL)) {
    return { date, pair: state.pair + 1, total: [0, 0], today: [0, 0] };
  }
  return { ...state, date, today: [0, 0] };
}

export function recordRep(state: Practice, skill: number): Practice | null {
  const slot = order.slice(2 * state.pair, 2 * state.pair + 2).indexOf(skill);
  if (slot === -1 || state.total[slot] >= REPS_PER_SKILL || state.today[slot] >= DAILY_REPS) return null;

  const total = [...state.total];
  const today = [...state.today];
  total[slot] += 1;
  today[slot] += 1;
  return { ...state, total, today };
}

export function practiceView(state: Practice, revision: number) {
  const first = 2 * state.pair;
  const counts = Array<number>(SKILL_COUNT).fill(0);
  order.slice(0, first).forEach((id) => { counts[id - 1] = REPS_PER_SKILL; });
  const active = order.slice(first, first + 2).map((id, slot) => {
    const total = counts[id - 1] = state.total[slot];
    const today = state.today[slot];
    const goal = Math.min(DAILY_REPS, REPS_PER_SKILL - (total - today));
    return { id, total, today, goal };
  });
  return { date: state.date, revision, active, counts, repsPerSkill: REPS_PER_SKILL };
}
