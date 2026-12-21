/* Recall photo ke neeche success aur inspirational kahaniyan.
 * Pure browser code: koi server call nahi. Har din local date se nayi kahani
 * aati hai, button se agli padh sakte ho. */
(function () {
  // [naam, pehchaan, kahani, seekh]
  var STORIES = {
    success: [
      ['Arundhati Bhattacharya', 'SBI PO se Chairperson',
        '1977 mein SBI mein Probationary Officer ban kar shuruaat ki. 36 saal mein ek ek pad upar chadhte hue bank ki Managing Director aur CFO bani, phir 2013 mein SBI ki pehli mahila Chairperson bani.',
        'Jis PO ki kursi ke liye tum padh rahe ho, unka safar bhi wahin se shuru hua tha.'],
      ['Pratiksha Tondwalkar', 'SBI mein safai kaam se AGM',
        '20 saal ki umar mein pati ko kho diya, god mein chhota beta tha. SBI mein safai ka part-time kaam kiya aur saath mein night college se padhai poori ki. 2004 mein Trainee Officer bani, aur 2022 mein usi bank mein Assistant General Manager.',
        'Shuruaat kahan se hui, ye manzil tay nahi karti. Roz ki padhai karti hai.'],
      ['Govind Jaiswal', 'UPSC 2006, AIR 48',
        'Varanasi mein pita rickshaw chalate the. Bete ki Delhi ki taiyari ke liye unhone apne rickshaw tak bech diye. Govind ne 22 saal ki umar mein, pehle hi attempt mein UPSC nikaal diya.',
        'Ghar walon ka bharosa bojh nahi, taakat hai. Aaj ka target unke naam karo.'],
      ['K. Jayaganesh', '6 baar fail, 7vi baar AIR 156',
        'Tamil Nadu ke ek gaon se the. Taiyari ke dauran kharcha chalane ke liye hotel mein waiter ka kaam kiya. UPSC mein chhe baar fail hue, ek baar toh interview tak pahunch kar. Saatvi baar mein AIR 156 aayi.',
        'Har fail attempt ne ek kami dikhayi. Apne mock ki galtiyan bhi aise hi padho.'],
      ['Ansar Shaikh', 'UPSC 2015, AIR 361',
        'Jalna, Maharashtra ke ek gaon se. Pita auto rickshaw chalate the, aur chhote bhai ne school chhod kar garage mein kaam kiya taaki Ansar padh sakein. 21 saal ki umar mein, pehle attempt mein UPSC clear kiya.',
        'Paisa kam ho sakta hai, roz ke ghante nahi. Ghante tumhare haath mein hain.'],
      ['Ira Singhal', 'UPSC 2014, AIR 1',
        'Reedh ki bimari (scoliosis) ke saath UPSC clear kiya, par disability ki wajah se posting nahi mili. Unhone tribunal mein case lada aur jeeta. Saath mein exam dobara diya, aur 2014 mein poore desh mein pehla rank laayi.',
        'Jab koi "na" kahe, toh jawab behas se nahi, agle result se do.']
    ],
    inspire: [
      ['Dashrath Manjhi', 'Mountain Man, Bihar',
        'Gaya ke Gehlaur gaon mein pahad ki wajah se aspatal door padta tha, aur patni ko waqt par ilaaj nahi mil paaya. Unhone hathauda aur chheni uthayi, aur 1960 se 1982 tak, 22 saal akele pahad kaat kar raasta bana diya.',
        'Syllabus bhi pahad hai. Roz thoda kaato, ek din raasta ban jayega.'],
      ['Dr. A.P.J. Abdul Kalam', 'Akhbaar baantne se Rashtrapati tak',
        'Rameswaram mein bachpan mein akhbaar baante. Air Force pilot banna chahte the: 8 seat thi aur unka number 9va aaya. Dil toota, par ruke nahi. Desh ke Missile Man bane, aur 2002 mein Rashtrapati.',
        'Ek exam ka result aakhri faisla nahi hota. Agla darwaza khatkhatao.'],
      ['Arunima Sinha', 'Ek pair kho kar Everest tak',
        'Volleyball player thi. 2011 mein lootere se ladte hue unhe chalti train se phenk diya gaya aur ek pair kaatna pada. Do saal baad, 21 May 2013 ko, artificial leg ke saath Mount Everest ki choti par khadi thi.',
        'Haalat bure hon tab bhi target chhota mat karo. Bas agla kadam rakho.'],
      ['Mary Kom', '6 baar World Champion',
        '2007 mein judwa bachchon ki maa bani. Do saal ring se door rahi. 2008 mein lauti aur phir World Champion bani. 2012 mein Olympic bronze jeeta, aur 2018 mein 35 saal ki umar mein chhatha world title.',
        'Gap aa gaya toh kya hua? Aaj wapas baitho, comeback yahin se shuru hota hai.'],
      ['Savitribai Phule', '1848, Pune mein ladkiyon ka school',
        'Jab ladkiyon ki padhai ka virodh hota tha, tab unhone Jyotirao Phule ke saath Pune mein ladkiyon ka school shuru kiya. Kaha jaata hai ki raaste mein log un par keechad phenkte the, isliye woh ek extra saree saath rakhti thi, aur padhana band nahi kiya.',
        'Taane raaste mein milenge. Extra himmat saath rakho aur class mat chhodo.'],
      ['Neeraj Chopra', 'Surgery ke baad Olympic gold',
        'May 2019 mein throwing elbow ki surgery hui aur poora season nikal gaya. January 2020 mein wapas aaye aur Olympic ke liye qualify kiya. August 2021 mein Tokyo mein 87.58 metre phenk kar athletics mein Bharat ka pehla Olympic gold jeeta.',
        'Ruk jaana haarna nahi hai. Theek hokar dobara shuru karna asli khel hai.']
    ]
  };

  var now = new Date();
  var day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5);

  RecallSlides.panel.querySelectorAll('[data-story]').forEach(function (card) {
    var list = STORIES[card.dataset.story];
    var index = day % list.length;
    var part = function (name) { return card.querySelector('[data-story-' + name + ']'); };

    function render() {
      ['name', 'tag', 'text', 'lesson'].forEach(function (name, i) {
        part(name).textContent = list[index][i];
      });
      part('count').textContent = (index + 1) + ' / ' + list.length;
    }

    part('next').addEventListener('click', function () {
      index = (index + 1) % list.length;
      render();
    });
    render();
  });
})();
