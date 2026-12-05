/* Daily "ghar mat jao" request card.
 * Pure browser code: koi server call, function, database ya AI image nahi,
 * isliye Netlify credits ka extra kharch nahi hota. Message aur rang
 * har din local date se apne aap badalte hain. */
(function () {
  var root = document.getElementById('daily-request');
  if (!root) return;

  var REQUESTS = [
    ['Ghar mat jao, please.', 'Kursi pe baithe raho. PO ki kursi isi kursi se milti hai.'],
    ['Bas aaj ka target, phir ghar.', 'Ghar kal bhi wahi rahega. Aaj ka din dobara nahi aayega.'],
    ['Haath jodkar request hai.', 'Ek aur session. Sirf 45 minute. Phir chai pakki.'],
    ['Abhi uthna mana hai.', 'Thakaan 10 minute ki hai, selection zindagi bhar ka.'],
    ['Bistar intezaar kar lega.', 'Mock test nahi karega. Pehle aaj ka mock, phir aaram.'],
    ['Ruk jao, dost.', 'Jo aaj padha nahi, woh exam hall mein yaad nahi aayega.'],
    ['Ghar ki yaad aa rahi hai?', 'Maa-Papa ko selection ki khabar dena, usse badi khushi koi nahi.'],
    ['Thoda aur, please.', 'Quant ke 20 sawaal aur. Speed roz thodi badhti hai.'],
    ['Aaj bhaagna nahi hai.', 'Mann kare toh 60 second aankh band karo, phir wapas kitaab kholo.'],
    ['Kitaab band mat karo.', 'Aaj ke topics ka recall kiye bina din adhoora hai.'],
    ['Nikalne se pehle ek vaada.', 'Aaj ke saare tick boxes pure karke hi uthna hai.'],
    ['Phone baad mein, padhai abhi.', 'Reels khatam nahi hoti, par exam ki date paas aati hai.'],
    ['Seat mat chhodo.', 'Jo log aaj ruk gaye, wahi kal officer bane.'],
    ['Haath jode khada hai yeh planner.', 'Bas aaj ka English block aur Reasoning set kar lo.'],
    ['Abhi toh shuru hua hai.', 'Pehla ghanta warm-up tha. Asli padhai ab hogi.'],
    ['Thak gaye? Paani piyo, baitho.', 'Uthkar ghar jaana easy hai, rukna hi asli jeet hai.'],
    ['Aaj ka din mat haaro.', '240 din ka safar, ek ek din jeet kar hi poora hota hai.'],
    ['Please, ek mock aur.', 'Galtiyan aaj milengi toh exam mein nahi hongi.'],
    ['Ghar jaakar padhenge? Sach mein?', 'Yahin pe poora kar lo, ghar pe aaram karna.'],
    ['Jaane se pehle revision.', '15 minute ka raat wala recall abhi kar lo.'],
    ['Aaj ki mehnat, kal ka result.', 'Selection list mein apna naam dekhna hai na?'],
    ['Thoda sa aur sabar.', 'Har ghanta jo tum aaj rukte ho, cut-off se ek kadam aage le jaata hai.'],
    ['Bahaane ghar pe chhod aao.', 'Yahan sirf syllabus, PYQs aur tum.'],
    ['Ruko, GA ka ek page aur.', 'Banking awareness roz thodi, toh exam mein poori.'],
    ['Seedha mat bhaago.', 'Pehle Log tab mein aaj ki entry, phir ghar ka raasta.'],
    ['Aaj ka target adhoora na rahe.', 'Kal ka bojh mat banao, aaj hi khatam karo.'],
    ['Haath jodkar, dil se.', 'Tum yeh kar sakte ho. Bas thodi der aur baithe raho.'],
    ['Officer wali discipline.', 'Duty time poora hone se pehle koi duty nahi chhodta.'],
    ['Ek kadam, ek sawaal.', 'Bada target chhote sawaalon se banta hai. Agla sawaal kholo.'],
    ['Kal ke liye shukriya kahoge.', 'Aaj ka ruka hua ek ghanta, kal ka confident tum.']
  ];

  var THEMES = ['saffron', 'sky', 'rose', 'lime', 'violet'];

  var now = new Date();
  var dayKey = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());
  var dayNumber = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5);
  var request = REQUESTS[dayNumber % REQUESTS.length];
  var hour = now.getHours();
  var timeNote = hour < 12 ? 'Subah ki request' : hour < 17 ? 'Dopahar ki request' : hour < 21 ? 'Shaam ki request: ghar ki yaad aa rahi hai?' : 'Raat ki request: bas recall karke hi uthna';

  root.dataset.theme = THEMES[dayNumber % THEMES.length];
  root.querySelector('[data-request-title]').textContent = request[0];
  root.querySelector('[data-request-line]').textContent = request[1];
  root.querySelector('[data-request-time]').textContent = timeNote;
  root.querySelector('[data-request-date]').textContent = now.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' });

  var STORE = 'ibps-daily-request-v1';
  var button = root.querySelector('[data-request-promise]');
  var status = root.querySelector('[data-request-status]');
  var state = read();

  render();
  button.addEventListener('click', function () {
    if (state.days.indexOf(dayKey) !== -1) return;
    state.days.push(dayKey);
    state.days = state.days.slice(-400);
    write();
    render();
  });

  function render() {
    var promised = state.days.indexOf(dayKey) !== -1;
    var streak = countStreak();
    button.disabled = promised;
    button.textContent = promised ? 'Vaada ho gaya 🙏' : '🙏 Theek hai, aaj target poora karke hi uthna hai';
    root.classList.toggle('is-promised', promised);
    status.textContent = promised
      ? 'Shukriya! ' + (streak > 1 ? streak + ' din se lagataar vaada nibha rahe ho.' : 'Aaj ka vaada note ho gaya.')
      : (streak > 0 ? 'Kal tak ' + streak + ' din ka streak. Aaj mat todna.' : 'Roz ek naya message aur naya rang.');
  }

  function countStreak() {
    var count = 0;
    var d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (state.days.indexOf(dayKey) === -1) d.setDate(d.getDate() - 1);
    while (state.days.indexOf(d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())) !== -1) {
      count++;
      d.setDate(d.getDate() - 1);
    }
    return count;
  }

  function read() {
    try {
      var saved = JSON.parse(localStorage.getItem(STORE));
      if (saved && Array.isArray(saved.days)) return saved;
    } catch (e) {}
    return { days: [] };
  }

  function write() {
    try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) {}
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }
})();
