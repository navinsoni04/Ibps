// Roz ke 5 communication targets: har book se ek chhota kaam. Ticks `S.done` mein save hote hain,
// isliye id sirf 4 letters ka ho sakta hai (server isi format ko accept karta hai).
const COMMUNICATION_MINUTES = 5;
const COMMUNICATION_BOOKS = [
  {
    id: 'xchw', skill: 'Sunna aur empathy', book: 'How to Win Friends and Influence People', author: 'Dale Carnegie',
    drills: [
      'Kisi ek insaan ki baat 3 min bina toke suno, phir apne shabdon mein dohrao.',
      'Kisi ko ek sachchi tareef do. Sirf "achha hai" nahi, kya achha laga wo batao.',
      'Aaj jisse bhi baat ho, naam lekar baat shuru karo.',
      'Kisi se unki pasand ke baare mein ek sawal poocho, phir 2 follow-up sawal karo.',
      'Aaj poore din kisi ki burai ya shikayat mat karo. Raat ko likho: kahan mushkil laga?',
      'Apni ek galti yaad karo aur bina bahane ke saaf shabdon mein maan lo.',
      'Jahan sehmat nahi ho, wahan "shayad meri baat galat ho, saath mein dekhte hain" se shuru karo.',
      'Ek order ko sawal bana kar bolo: "Ye karo" ki jagah "Kya ye ho sakta hai?"',
      'Kisi ek behas ko samne wale ki nazar se 3 line mein likho.',
      '3 logon ko muskurakar greet karo aur unka haal poocho.',
    ],
  },
  {
    id: 'xcqe', skill: 'Confidence aur public speaking', book: 'The Quick and Easy Way to Effective Speaking', author: 'Dale Carnegie',
    drills: [
      'Apni zindagi ka ek sachcha kissa 2 min khade hokar bolo. Script mat padho.',
      'Ek kissa, us se nikli ek baat, aur sunne wale ka fayda: isi order mein 2 min bolo.',
      'Koi bhi ek shabd chuno aur bina taiyari ke us par 60 second bolo.',
      'Ek banking topic ko sirf 3 points mein todo aur order mein samjhao.',
      'Ek hi topic ke liye 2 opening lines banao: ek sawal se, ek kisse se. Dono bolkar dekho.',
      'Kal ka ek kissa naam, jagah aur time jaisi asli details ke saath sunao.',
      'Jis topic par dil se yakeen hai, us par 2 min poore josh se bolo.',
      'Ek 2 min ki speech ka aakhri vaakya likho: sunne wala ab kya kare? Use 3 baar bolo.',
      'Ek mushkil term, jaise repo rate, aise samjhao jaise pehli baar sunne wale ko bata rahe ho.',
      '2 min bolkar record karo. Suno aur sirf ek cheez sudhaar kar dobara bolo.',
    ],
  },
  {
    id: 'xcsh', skill: 'Leadership aur faisle', book: 'The 7 Habits of Highly Effective People', author: 'Stephen Covey',
    drills: [
      'Habit 1, Be Proactive: aaj ki ek pareshani likho. Jo apne control mein hai, uska ek kadam abhi lo.',
      'Habit 2, Begin with the End in Mind: likho ki aaj raat tak kaunsa ek kaam poora dikhna chahiye.',
      'Habit 3, Put First Things First: ek kaam chuno jo important hai par urgent nahi. Uska time fix karo.',
      'Habit 4, Think Win-Win: kisi ek matbhed ka aisa hal likho jisme dono ka fayda ho.',
      'Habit 5, Seek First to Understand: salah dene se pehle samne wale ki baat aur feeling dohrao.',
      'Habit 6, Synergize: kisi se alag rai poocho aur dono ideas jodkar ek behtar tareeka likho.',
      'Habit 7, Sharpen the Saw: body, mind, dil aur maqsad mein se ek ke liye 5 min nikalo.',
    ],
  },
  {
    id: 'xcmc', skill: 'Bolna, likhna, presentation', book: 'Mastering Communication', author: 'Nicky Stanton',
    drills: [
      'Editorial ka ek paragraph zor se padho. Har full stop par ruko aur har shabd saaf bolo.',
      'Bank manager ko 5 line ka formal letter likho: subject, wajah, request.',
      '3 min ki news suno, phir bina dekhe uske 3 main points likho.',
      'Sheeshe ke saamne 1 min bolo. Eye contact, haath aur posture par dhyan do.',
      'Ek lambe paragraph ka matlab 30 shabdon mein likho.',
      'Ek topic ke liye 3 slide headings banao aur har heading par 30 second bolo.',
      '"Apne baare mein batao" ka jawab 60 second mein bolo: kaun, kya kiya, aage kya.',
      'Ek formal email likho, phir har faltu shabd kaat do.',
      'Phone call se pehle maqsad aur 2 points likho. Call ke end mein tay hui baat dohrao.',
      'Group discussion ke ek topic par 1 point paksh mein aur 1 khilaaf mein bolo.',
    ],
  },
  {
    id: 'xctt', skill: 'Storytelling', book: 'Talk Like TED', author: 'Carmine Gallo',
    drills: [
      'Likho: kaunsi baat bolte waqt josh aata hai? Us par 1 min bolo.',
      'Apni ek mushkil ki kahani 3 hisson mein sunao: halat, struggle, seekh.',
      'Ek idea ko itni chhoti line mein likho ki sunne wale ko ek baar mein yaad rahe.',
      'Ek topic ke sirf 3 points chuno aur har point ko ek example do.',
      'Aaj seekhi koi nayi baat kisi ko aise batao ki wo bole: "Ye toh pata hi nahi tha!"',
      'Ek bore lagne wale number ko roz ki cheez se compare karke samjhao.',
      '1 min ka talk 3 baar bolo, jab tak wo dost se baat karne jaisa na lage.',
      'Apne topic mein ek halki, saaf-suthri mazedaar baat jodo aur bolkar dekho.',
      'Ek drishya aise sunao ki sunne wala use dekh, sun aur mehsoos kar sake.',
      'Kisi ki nakal kiye bina, apne andaaz mein 2 min ka talk record karo.',
    ],
  },
];

function communicationDone(day) {
  return COMMUNICATION_BOOKS.filter(({ id }) => S.done[day + id]).length;
}

// Din ke card mein upar dikhne wala reminder, jo seedha targets tak le jaata hai.
function communicationReminder(day) {
  const left = COMMUNICATION_BOOKS.length - communicationDone(day);
  return `<a class="pill" href="#communication-targets">${left ? `Communication: ${left} target baaki` : 'Communication targets poore ✓'}</a>`;
}

function communicationTargetsCard(day) {
  const total = COMMUNICATION_BOOKS.length;
  const done = communicationDone(day);
  const rows = COMMUNICATION_BOOKS.map(({ id, skill, book, author, drills }) => {
    const checked = Boolean(S.done[day + id]);
    return `<div class="task-entry">
      <label class="task${checked ? ' done' : ''}">
        <input type="checkbox" id="task-${day}${id}"${checked ? ' checked' : ''} onchange="toggle(${day}, '${id}')">
        <span class="t"><span class="pill">${skill}</span><b>${drills[(day - 1) % drills.length]}</b><small><cite lang="en">${book}</cite> · ${author} · ${COMMUNICATION_MINUTES} min</small></span>
      </label>
    </div>`;
  }).join('');

  return `<section class="card target-card communication-targets" id="communication-targets" tabindex="-1" aria-labelledby="communication-title">
    <div class="target-head">
      <div>
        <h2 id="communication-title">Communication targets</h2>
        <p class="sub target-date">5 books · roz ${total * COMMUNICATION_MINUTES} min</p>
      </div>
      <span class="pill">${done} / ${total} tasks</span>
    </div>
    <p class="extra-routine-reminder"><strong>Daily reminder</strong> · ${done === total ? 'Aaj ke paanchon targets poore. Kal naye kaam milenge.' : 'Har book se aaj ek kaam karo. Agla din kholne ke liye ye zaroori nahi.'}</p>
    <progress class="bar" aria-label="Communication targets complete" value="${done}" max="${total}"></progress>
    ${rows}
  </section>`;
}
