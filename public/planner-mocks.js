const PRELIMS_MOCK = { t: 'Full Prelims Mock (60 min)', m: 60 };
const MAINS_MOCK = { t: 'Full Mains Mock (3 hrs)', m: 180 };
const MOCK_SUBJECTS = ['q', 'r', 'e', 'g'];
const SUNDAY_RECALL = {
  id: 'wr', s: 'RECALL', t: 'Poore hafte ka active recall', m: 30,
  x: '30 min · Bina notes dekhe is hafte ke topics, formulas, rules aur current affairs yaad karke likho. Phir notes se check karo aur jo bhool gaye use mark karo.'
};

function mockFor(day, weekday) {
  const phase = ph(day);
  const week = Math.ceil(day / 7);
  const year = 2019 + week % 7;
  const sectionalSubject = (index) => index === 3 ? 'GA' : NM[MOCK_SUBJECTS[index]];

  if (phase === 0) {
    if (weekday !== 0) return null;
    if (week >= 5 && week % 2 === 1) return { ...PRELIMS_MOCK, t: PRELIMS_MOCK.t + ' - diagnostic' };
    const index = week % 4;
    return { t: `Sectional Test: ${sectionalSubject(index)} (20 min)`, m: 20, subject: MOCK_SUBJECTS[index] };
  }
  if (phase === 1) {
    if (weekday === 6) return week % 2 ? { t: `IBPS PO Prelims PYQ paper ${year} (memory-based, 60 min)`, m: 60 } : PRELIMS_MOCK;
    if (weekday === 3) return day >= 120 ? PRELIMS_MOCK : { t: 'Sectional: DI + Puzzles (45 min)', m: 45 };
    return weekday === 0 && week % 2 === 0 ? MAINS_MOCK : null;
  }
  if (phase === 2) {
    if (weekday === 1) return { t: `IBPS PO Prelims PYQ paper ${year} (memory-based, 60 min)`, m: 60 };
    if ([3, 5, 0].includes(weekday)) return PRELIMS_MOCK;
    return { t: `Sectional Speed Test: ${sectionalSubject(day % 4)}`, m: 30 };
  }
  if (phase === 3) {
    if (weekday === 2) return { t: `IBPS PO Mains PYQ paper ${year} (memory-based, 3 hrs)`, m: 180 };
    if ([4, 6].includes(weekday)) return MAINS_MOCK;
    if (weekday === 0) return PRELIMS_MOCK;
    return { t: 'Descriptive: 1 Letter + 1 Essay (30 min)', m: 30 };
  }
  if (day >= 238) return { t: 'Light revision only. Rest well.', m: 0 };
  return day % 2 ? MAINS_MOCK : PRELIMS_MOCK;
}

function scheduledMockTask(scheduled) {
  const { t, m } = scheduled;
  const rc = !m ? { h: 'Exam se pehle', p: GN.rest }
    : t.startsWith('Descriptive') ? { h: 'Letter + Essay', k: 'Descriptive: Letter and Essay', p: RN['Descriptive: Letter and Essay'] }
      : { h: 'Mock strategy', p: GN.m };
  return {
    id: 'm', s: 'MOCK', mock: true, t, m: m ? m + 60 : 0, rc,
    x: m ? 'Analysis ke liye +60 min: galat sawal, time-waste, weak topic note karo' : ''
  };
}

function sundayMockTasks(phase, scheduled) {
  const existingFull = scheduled?.m > 0 && !scheduled.subject;
  const full = existingFull ? scheduled : phase === 4 ? MAINS_MOCK : PRELIMS_MOCK;
  const tasks = [{
    id: existingFull ? 'm' : 'wfm', s: 'MOCK', mock: true, ...full,
    x: 'Exam timer lagao aur poora paper ek sitting mein do.', rc: { h: 'Mock strategy', p: GN.m }
  }];
  for (const subject of MOCK_SUBJECTS) {
    for (const [index, suffix] of [...'abcd'].entries()) {
      // Keep the original checkbox for a sectional already on this Sunday.
      const id = index === 0 && scheduled?.subject === subject ? 'm' : `ws${subject}${suffix}`;
      tasks.push({
        id, s: 'MOCK', mock: true, t: `${NM[subject]} · Sectional Mock ${index + 1}/4`,
        x: '20 min · Timer ke saath solve karo.', m: 20
      });
    }
  }
  for (const subject of MOCK_SUBJECTS) {
    tasks.push({
      id: `wa${subject}`, s: 'ANALYSIS', t: `${NM[subject]} · Mock analysis`, m: 60,
      x: '60 min · Sirf is subject ke mocks analyze karo. Galat aur chhode hue sawal dekho, time kahan gaya aur weak topics note karo.'
    });
  }
  return tasks;
}
