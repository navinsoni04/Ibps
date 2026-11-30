const SKILL_STAGES = [
  { title: 'Design & content basics', pressure: '2 fonts aur 3 colors max. Phone preview mein main message 3 second mein pakad mein aaye.', briefs: [
    ['Study-tip post', 'Blank canvas se ek square study-tip post banao. Headline, tip aur ek action ko size se alag dikhao.', 'Naye IBPS aspirant ke liye ek audience note, 2 hooks aur save karne ka reason likho.', 'Phone par 3 second mein headline samajh aaye; caption mein ek hi action ho.'],
    ['Chai stall menu', '3 items, prices aur stall ka naam ek aligned menu mein rakho. Maximum 2 fonts.', 'Local customers ke liye offer caption banao: kya, kahan aur kab. Koi extra claim mat jodo.', 'Teenon prices bina zoom padhe ja saken; offer ki location aur timing clear ho.'],
    ['Library event poster', 'Reading club ka poster banao. Title, date aur venue ko alag visual levels do.', 'Students ke liye invite aur reminder likho. Dono mein registration ka agla step saaf rakho.', 'Poster aur copy mein date, venue aur action bilkul match karein.'],
    ['Tutor quote card', 'Ek original study quote ka card banao. Do background shades par text contrast compare karo.', 'Usi quote ke liye supportive aur energetic captions likho. Har tone ka audience batao.', 'Chhota text phone par saaf dikhe; caption sirf quote repeat na kare.'],
    ['Beginner carousel', '3 slides banao: problem, example aur action. Har slide mein same margins aur title style rakho.', 'Slide-by-slide flow likho aur aakhri slide ke liye ek relevant save ya share prompt chuno.', 'Slides bina caption ke bhi sahi order mein samajh aayen.'],
  ] },
  { title: 'Brand identity & content pillars', pressure: 'Client ne headline lambi kar di. Font family, palette aur hierarchy badle bina nayi copy fit karo.', briefs: [
    ['Neighborhood bakery', '3-color palette, 2 fonts aur ek product photo treatment ka mini brand board banao.', 'Bakery ke 3 content pillars chuno aur har pillar ke liye ek post idea likho.', 'Har pillar ek alag customer need serve kare; palette mein readable text/background pair ho.'],
    ['Fitness coach templates', 'Tip, testimonial aur announcement ka reusable layout set banao. Demo testimonial ko sample label karo.', 'Har format ke liye brand voice ka ek do aur ek don’t likho.', 'Naya text daalne par layout na toote; caption mein unverified result claim na ho.'],
    ['Thrift shop story sequence', 'New arrivals ke liye 3 vertical frames banao: teaser, item detail aur enquiry.', 'Story ke liye ek poll aur do DM reply drafts likho: available aur sold out.', 'Item, price aur status clear hon; simple DM prompt ke bina guess na karna pade.'],
    ['Bookshop profile makeover', 'Matching profile icon aur 3 highlight covers banao. Icons ko chhote preview mein check karo.', 'Bookshop ki bio rewrite karo aur 3 pinned-post ideas ko goal ke hisaab se rank karo.', 'Profile dekhkar pata chale: shop kya deti hai, kiske liye hai aur agla step kya hai.'],
    ['Campus club content kit', 'Club ke liye event poster aur recap template banao; editable placeholders clearly naam do.', 'Club ke 3 recurring post types ko 7-day calendar mein rakho, har slot ka purpose likho.', 'Dono designs ek brand jaise dikhein; har calendar item ka objective aur format defined ho.'],
  ] },
  { title: 'Carousels, stories & short video', pressure: 'Key frame ko doosre format mein adapt karo. Main point bina sound aur bina crop ke samajh aaye.', briefs: [
    ['Budgeting carousel', 'Rupees ka ek kaam ka example 5 slides mein samjhao. Ek slide, ek idea.', 'Save-worthy hook, caption aur image description likho. Example ke numbers verify karo.', 'Slide 1 promise set kare; aakhri slide use poora kare; totals sahi hon.'],
    ['15-second stationery reel', 'Canva mein short vertical product demo banao: hook, 2 action shots aur end card.', 'Shot list, on-screen copy aur caption banao. Reel ka ek primary goal likho.', 'Sound off par bhi sequence samajh aaye; text edges ke paas clip na ho.'],
    ['Local class teaser', 'Workshop ke liye 3 vertical story frames banao. Pehle frame mein benefit, last mein date aur CTA.', 'Reminder sequence likho aur ek FAQ ko ek line mein answer karo.', 'Title aur date har relevant frame mein consistent hon; CTA jawab de ki register kaise karein.'],
    ['One idea, three formats', 'Ek existing tip ko square post, vertical story aur carousel cover mein manually adapt karo.', 'Har format ke liye alag hook aur action likho; wording copy-paste mat karo.', 'Teen exports mein text clip na ho; har format ka action uske context mein fit ho.'],
    ['Silent explainer', 'Ek process ka short video banao: 3 steps, readable captions aur clear transitions.', 'Script se caption aur plain-text summary nikalo. Hook mein process ka result saaf likho.', 'Video bina sound ke follow ho; viewer ko step order yaad rahe.'],
  ] },
  { title: 'Content calendar & publishing workflows', pressure: 'Maan lo publish slot kal se aaj ho gaya. Asset, caption aur approval note mein change sync karo.', briefs: [
    ['Community gym calendar', 'Ek hi visual system se trial invite, trainer tip aur member FAQ ka design set banao.', '7-day calendar banao: date, channel, pillar, format, owner aur draft/approved status.', 'Calendar ke har asset ka filename match kare; har slot ke saamne clear owner ho.'],
    ['Cafe weekend launch', 'Teaser, launch post aur last-call story ko same offer se design karo.', '3 caption drafts aur mock publishing sheet banao. Har draft mein sahi dates aur offer terms rakho.', 'Offer, date aur CTA teenon versions mein consistent hon.'],
    ['Repair shop FAQ queue', '3 repair FAQs ka reusable card template banao; longer answers ke liye layout test karo.', 'Questions ko urgency se sort karo. Har answer ke saath approval owner aur due date do.', 'Har reply simple ho; repair time ya price ka guess na ho.'],
    ['Approval handoff', 'Editable design aur final export ko version names do. Corrected v2 ko sample v1 se alag rakho.', 'Mock client feedback par response, deadline aur approval checklist likho.', 'Handoff mein exactly ek approved export ho; purane draft se confusion na ho.'],
    ['Seasonal batch production', 'Ek seasonal theme par 3 matching assets batch mein banao. Har asset ka message alag rakho.', 'One-week queue banao aur holiday closure ke liye ek backup post plan karo.', 'Assets repetitive na lagain; backup slot ke trigger aur owner likhe hon.'],
  ] },
  { title: 'Community management & reputation', pressure: 'Nayi detail abhi confirm nahi hai. Update aur reply se guess hatao, aur next update ka time do.', briefs: [
    ['Comment triage', 'Frequently asked question ke liye pinned explainer graphic banao.', '8 mock comments ko FAQ, praise, complaint aur spam mein sort karo; har group ka next step likho.', 'Genuine complaint delete karne ki jagah acknowledge aur escalate karo; personal data public mein mat maango.'],
    ['Delayed orders', 'Ek simple service update card banao: kya hua, kisko affect karta hai aur next update kab.', 'Public reply, private follow-up aur escalation note draft karo. Unconfirmed ETA ko promise mat karo.', 'Card aur replies facts par agree karein; order ya contact details public copy mein na hon.'],
    ['Product feedback', 'Mock feedback se ek clearly labeled summary slide banao. Sirf verified comments use karo.', '10 sample comments ko themes mein group karo aur team ke liye 2 action items likho.', 'Feedback aur apni interpretation alag dikhai de; quotes bina permission publish na karo.'],
    ['Community Q&A', 'Live Q&A ke invite aur recap slides design karo. Recap mein 3 useful answers rakho.', 'Moderator run sheet banao: welcome, FAQ priority, takraar handle karne ka rule aur follow-up.', 'Audience ko time aur topic samajh aaye; unanswered questions ka clear handoff ho.'],
    ['Incorrect post correction', 'Fictional wrong date wale post ka corrected version aur clear correction card banao.', 'Correction caption aur internal incident log draft karo: issue, impact, fix aur prevention.', 'Purani aur correct detail ka farq clear ho; galat info ko chupaya na jaye.'],
  ] },
  { title: 'Analytics, A/B tests & reporting', pressure: 'Sample aadha reh gaya. Ek chart aur recommendation update karo; result ko overstate mat karo.', briefs: [
    ['Save-rate scoreboard', 'Canva mein 3 mock posts ka simple chart banao: reach/saves 500/20, 800/24, 400/28.', 'Har post ka saves ÷ reach × 100 nikalo aur ek reasoned next action likho.', 'Chart par sample data label ho; 4%, 3% aur 7% sahi show hon.'],
    ['Cover A/B test', 'Same carousel ke liye do covers banao; sirf headline badlo.', 'Ek hypothesis, same observation window aur ek decision metric pehle se likho.', 'A aur B mein ek hi variable badle; kam sample par winner declare na karo.'],
    ['Reach vs clicks', 'Mock post A (reach 1200, clicks 18) aur B (reach 900, clicks 36) ka comparison visual banao.', 'Dono ka clicks ÷ reach nikalo. Awareness goal aur traffic goal ke liye apni choice justify karo.', 'Raw clicks aur rates mix na hon: A 1.5%, B 4%; metric goal se match kare.'],
    ['Weekly insights deck', '3-slide client update banao: result, possible reason aur next action.', 'Apne pichhle mock data se do metrics chuno aur ek limitation likho. Cause ko guess ki tarah label karo.', 'Har chart mein date range aur denominator ho; next action testable ho.'],
    ['Underperforming post rescue', 'Ek purane asset ki focused redesign banao: hook, hierarchy ya CTA mein se ek badlo.', 'Mock numbers se hypothesis banao aur two-week follow-up plan likho.', 'Before/after mein badli hui cheez clear ho; same KPI se comparison possible ho.'],
  ] },
  { title: 'Campaign strategy & client delivery', pressure: 'Client ne ek deliverable drop kiya. Best asset rakho aur revised calendar mein uski role justify karo.', briefs: [
    ['Bakery preorder campaign', 'Teaser, menu carousel aur order reminder mein same brand system use karo.', 'Objective, 3 post roles aur enquiry se preorder tak ka flow likho.', 'Har post buyer ko ek agla step de; offer ki terms aur deadline har jagah match karein.'],
    ['Nonprofit volunteer drive', 'Volunteer roles ka carousel aur signup story design karo; real faces ke bina demo banao.', 'Audience segment, signup CTA aur 2 follow-up replies draft karo.', 'Time commitment clear ho; imagery ya impact claims misleading na hon.'],
    ['Creator collaboration mock', 'Collab post ka cover aur partner story version banao. Dono brands ko balanced space do.', 'One-page brief likho: deliverables, approvals, posting window aur credit/disclosure ke placeholders.', 'Dono sides ka approval owner aur deadline clear ho; mock identity ya claim ko real na dikhaya jaye.'],
    ['Paid-creative simulation', 'Same offer ke 2 creatives banao aur sirf opening visual badlo. Ad run karna zaroori nahi.', 'Fictional budget split, target audience, hypothesis aur stop/review rule likho.', 'Test ka objective aur comparison metric define ho; guarantee ya fake urgency na ho.'],
    ['Pitch & scope change', 'Campaign mockup ka one-page proposal design karo: samples, timeline aur revision limits.', 'Mock client ke extra deliverable request ko scope, cost/time impact aur next approval ke saath answer karo.', 'Original aur updated scope alag dikhai de; delivery date ya pricing ko real quote ke taur par na dikhayein.'],
  ] },
  { title: 'Portfolio & final client simulation', pressure: 'Presentation cut kar di gayi: ek visual aur 60 seconds mein decision, result aur next test explain karo.', briefs: [
    ['Portfolio case study 1', 'Best branding sprint ka before/after, palette aur final assets ek case-study page mein rakho.', 'Problem, audience, choices aur seekh ko 5 lines mein likho. Mock results ko sample label karo.', 'Case study design choices ka reason bataye; real client work ka galat impression na de.'],
    ['Portfolio case study 2', 'Apna strongest carousel ya reel aur uske improved version ko ek case-study page mein rakho.', 'Metric, mock data aur next test ko explain karo. Ek kamzor decision ko bhi honestly note karo.', 'Before/after compare ho sake; mock metric ka denominator aur limitation likhi ho.'],
    ['Client onboarding kit', 'Reusable intake sheet, design brief aur review checklist ka branded set banao.', 'Kickoff questions, approval chain aur weekly report template draft karo.', 'Scope, audience, assets, deadlines aur owner ek hi handoff se mil jayein.'],
    ['Campaign capstone', 'Ek fictional local business ke liye connected teaser, carousel aur story mockup banao. Purane templates adapt kar sakte ho.', 'One-week calendar, captions, 3 community replies aur KPI plan banao.', 'Assets, captions aur calendar ek hi offer, audience aur goal follow karein.'],
    ['Final portfolio handoff', '2 strongest case studies aur capstone ka folder curate karo; previews aur source files alag rakho.', '2-minute pitch likho: problem → design decision → metric → next test. Mock work ko label karo.', 'Har preview khule; pitch 2 minute mein clear ho; ek next practice goal likha ho.'],
  ] },
];

const SKILL_DRILLS = [
  ['Brief aur sketch', 'Output ka ek rough layout banao; headline, visual aur CTA ki jagah mark karo.', 'Audience aur goal ek line mein likho, phir copy ya workflow ka outline banao.', 'Ek wireframe + ek written brief.'],
  ['Pehla draft', 'Kal ke layout ko Canva mein usable draft banao. Bada asset ho to sabse important part pehle banao.', 'Brief ka pehla actionable draft likho; viewer ke liye agla step saaf rakho.', 'V1 design + V1 management draft.'],
  ['Do versions, ek badlav', 'V1 duplicate karo aur sirf ek cheez badlo, jaise headline size, crop ya layout.', 'Do hooks, replies ya actions compare karo; ek choose karke reason likho.', 'A/B versions + ek line ka decision.'],
  ['Quality check aur fix', 'Mobile-size preview mein legibility, spacing aur clipping check karo. Sabse badi dikkat fix karo.', 'Facts, tone aur action check karo. Galat assumption ya unclear step rewrite karo.', 'Corrected V2 + 2 changes ki list.'],
  ['Khatarnak timed drill', 'Template, reference ya tutorial khole bina timer par key frame dobara banao.', 'Timer par brief ka strongest hook, reply ya management decision dobara likho. Phir V2 se compare karo.', 'Timed version + kya improve hua, uska ek note.'],
  ['Handoff aur score', 'Best version export karo aur file ka naam clear rakho. Working draft bhi sambhalo.', 'Final copy ya management sheet complete karo. Pass check lagao aur agle sprint ke liye ek fix likho.', 'Final files + score /4: clarity, brand fit, usable output, time limit (1 point each).'],
];

function skillDay(day, heavyDay) {
  const stageIndex = Math.floor((day - 1) / 30);
  const sprint = Math.floor(((day - 1) % 30) / 6);
  const step = (day - 1) % 6;
  const stage = SKILL_STAGES[stageIndex];
  const minutes = day >= 238 ? 15 : heavyDay ? 20 : 30;
  const canvaMinutes = Math.ceil(minutes * 0.6);
  return { stage, stageIndex, sprint, step, brief: stage.briefs[sprint], drill: SKILL_DRILLS[step], minutes, canvaMinutes, socialMinutes: minutes - canvaMinutes };
}

function skillDayCard(day, tasks) {
  const heavyDay = tasks.some(task => task.id === 'w' || task.id === 'mm' || (task.id === 'm' && task.m >= 120));
  const practice = skillDay(day, heavyDay);
  const [project, canva, social, check] = practice.brief;
  const [stepName, canvaDrill, socialDrill, deliverable] = practice.drill;
  return `<section class="card skill-card" aria-labelledby="skill-day-title">
    <div class="skill-card-top"><h2 id="skill-day-title">Master a skill</h2><span class="skill-time">${practice.minutes} min extra</span></div>
    <p class="skill-kicker">Canva Master + Social Media Management</p>
    <p class="skill-project">${project}</p>
    <details class="skill-details">
      <summary>Drill ${practice.step + 1}/6 · ${stepName}</summary>
      <p class="skill-kicker">Mahina ${practice.stageIndex + 1} · Sprint ${practice.sprint + 1} · ${practice.stage.title}</p>
      <div class="skill-tracks">
        <div class="skill-track"><h3>Canva Master <span>${practice.canvaMinutes} min</span></h3><p>${canva}</p><p><strong>Aaj:</strong> ${canvaDrill}</p></div>
        <div class="skill-track"><h3>Social Media Management <span>${practice.socialMinutes} min</span></h3><p>${social}</p><p><strong>Aaj:</strong> ${socialDrill}</p></div>
      </div>
      <dl class="skill-check"><dt>Aaj ka output</dt><dd>${deliverable}</dd>${practice.step === 4 ? `<dt>Pressure test</dt><dd>${practice.stage.pressure}</dd>` : ''}<dt>Sprint ka pass check</dt><dd>${check}</dd></dl>
      <p class="skill-note">${practice.minutes < 30 ? 'Short session: ek key frame aur ek chhota social draft kaafi hai. ' : ''}Timer lagao aur draft save karo. Real account par post karna zaroori nahi.</p>
    </details>
  </section>`;
}

function skillRoadmapCard() {
  const modules = SKILL_STAGES.map((stage, index) => `<details class="skill-details">
      <summary>Din ${index * 30 + 1}–${(index + 1) * 30} · ${stage.title}</summary>
      <ol>${stage.briefs.map(([project]) => `<li>${project}</li>`).join('')}</ol>
    </details>`).join('');
  return `<section class="card skill-card" aria-labelledby="skill-plan-title">
    <div class="skill-card-top"><h2 id="skill-plan-title">Master a skill</h2><span class="skill-time">240 din · 40 sprints</span></div>
    <p class="skill-project">Canva Master + Social Media Management</p>
    <p>Har 6 din mein ek project: brief, draft, comparison, quality check, timed rebuild aur final handoff. Aaj tab mein roz ka exact drill aur pass check milega.</p>
    <p class="skill-note">Roz 30 min extra; bade mock ya mega revision ke din 20 min, aakhri 3 din 15 min. Skills practice IBPS progress ko lock nahi karti.</p>
    ${modules}
  </section>`;
}
