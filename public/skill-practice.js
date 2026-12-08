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

// Har skill: [id, naam, category, kyun zaroori, kamai ke raaste, free tools, modules]
// Har module: [title, aaj seekho, mini project, pass check]. Ek module = 6 din ka sprint.
const SKILL_LIBRARY = [
  ['canva-smm', 'Canva Master + Social Media Management', 'Design & Marketing',
    'Har business ko online dikhna hai. Design + page handle karna ek saath aata ho to local shops se lekar brands tak kaam milta hai.',
    'Local business pages manage karna, post/reel design packages, freelancing (Fiverr, Upwork), social media executive job.',
    'Canva free, Instagram/Facebook, Google Sheets', null],
  ['ai-tools', 'AI Tools & Prompt Engineering', 'Future Tech',
    'Aane wale saalon mein har job mein AI use hoga. Jo AI se kaam 5 guna tez karna jaanta hai, use pehle chuna jaata hai.',
    'AI-assisted content/writing services, chatbot setup for small business, AI automation freelancing, productivity consultant.',
    'ChatGPT / Claude / Gemini (free), Perplexity, Canva AI', [
      ['Prompt basics', 'Role, task, context, format aur example wala prompt structure seekho.', 'Ek hi kaam (study notes) ke 3 prompts likho: kamzor, theek, best. Output compare karo.', 'Best prompt ka output bina edit ke use ho sake.'],
      ['Research & fact-check', 'AI se research karo aur har claim ko original source se verify karna seekho.', 'Ek current affairs topic par AI summary + 3 verified source links ki sheet banao.', 'Har fact ke saath source ho; galat claim pakda aur hataya gaya ho.'],
      ['Writing assistant', 'Draft, rewrite, tone change aur shorten karne wale prompts seekho.', 'Ek letter/essay ka AI draft banao, phir khud edit karke final version taiyaar karo.', 'Final mein apni awaaz ho; AI ki repeated lines na hon.'],
      ['Data & Excel with AI', 'AI se formulas, tables aur data cleaning karwana seekho.', 'Mock marks data ka AI se formula banwao aur sheet mein test karo.', 'Formula sahi result de; tumhe pata ho woh kaise kaam karta hai.'],
      ['Image & design AI', 'Image generation prompts: subject, style, lighting, aspect ratio.', 'Ek fictional cafe ke liye 4 AI images aur ek poster banao.', 'Images brand ke saath match karein; koi ajeeb hands/text na ho.'],
      ['Custom assistants', 'Custom instructions / GPTs / Gems jaise reusable assistants banana seekho.', 'Apne liye ek "IBPS doubt solver" assistant ki instructions likho aur 5 sawal se test karo.', 'Assistant har baar same format mein, sahi level par jawab de.'],
      ['Automation basics', 'Zapier/Make ya Google Apps Script ka trigger → action concept seekho.', 'Ek mock flow design karo: form bhara → sheet mein row → email reply.', 'Flow ka har step likha ho aur ek test run successful ho.'],
      ['AI service portfolio', 'AI services ki pricing, scope aur client ki privacy ke rules seekho.', '3 before/after samples ke saath ek one-page "AI services" offer banao.', 'Offer mein clear deliverable, time aur limitation likhi ho.'],
    ]],
  ['excel-data', 'Excel & Data Analysis', 'Office & Data',
    'Bank, office, business — har jagah data hai. Excel aur dashboards ka gyaan job mein seedha kaam aata hai, bank PO ke baad bhi.',
    'MIS executive, data entry se data analyst tak growth, freelance dashboards/reports, small business ke accounts sheets.',
    'Google Sheets / Excel, Power BI free, Looker Studio', [
      ['Sheet basics', 'Cells, formatting, sort, filter, freeze panes aur shortcuts.', 'Apne mock tests ka clean table banao: date, section, score, accuracy.', 'Table bina merged cells ke ho; filter se kuch bhi dhundh sako.'],
      ['Core formulas', 'SUM, AVERAGE, IF, COUNTIF, ROUND, percentage formulas.', 'Mock table mein auto accuracy %, pass/fail aur average column jodo.', 'Naya row daalne par sab formulas khud chalein.'],
      ['Lookup functions', 'VLOOKUP, XLOOKUP, INDEX-MATCH.', 'Do sheets (students + marks) ko lookup se jodo.', 'Galat ID par error ki jagah "Not found" dikhe.'],
      ['Pivot tables', 'Pivot se summary: month-wise, section-wise totals.', 'Mock data ka month-wise average pivot banao.', 'Pivot data badalne par refresh se update ho.'],
      ['Charts', 'Line, bar, pie chart kab use karein; title aur labels.', 'Score trend line chart + section-wise bar chart banao.', 'Chart dekhkar 5 second mein trend samajh aaye.'],
      ['Data cleaning', 'TRIM, duplicates hatana, text-to-columns, data validation.', 'Ek ganda sample list (naam, phone) saaf karo.', 'Koi duplicate ya extra space na bache; validation se galat entry ruk jaye.'],
      ['Dashboard', 'Power BI ya Looker Studio mein data connect karke dashboard.', 'Ek one-page dashboard: KPIs, trend, filter.', 'Filter badalne par saare visuals saath badlein.'],
      ['Client report project', 'Insights likhna: kya hua, kyun, agla step.', 'Fictional shop sales data par dashboard + 5-line insight report.', 'Har insight number se backed ho; sample data label ho.'],
    ]],
  ['english-comm', 'Spoken English & Communication', 'Soft Skills',
    'Interview, job, business, freelancing — achhi English aur confident baat-cheet har darwaza kholti hai. IBPS interview mein bhi kaam aayegi.',
    'Better job offers, interview clearing, English tutoring, voice-over, customer support/sales roles, presentation work.',
    'Phone recorder, YouTube, ELSA/Duolingo free, newspaper', [
      ['Daily speaking habit', 'Self-introduction aur daily routine bolna; filler words pehchano.', '1 minute self-intro record karo aur sun kar 3 galtiyan likho.', 'Bina rukawat 60 second bolo; "umm" 5 se kam.'],
      ['Grammar for speaking', 'Tenses aur common speaking mistakes.', 'Kal ke din ke baare mein past tense mein 2 minute bolo.', 'Tense galtiyan pehle se aadhi hon.'],
      ['Vocabulary in use', 'Roz 5 words ko apne sentences mein use karna.', '25 naye words se ek short story bolo aur record karo.', 'Har word sahi context mein use ho.'],
      ['Pronunciation', 'Stress, silent letters aur commonly mispronounced words.', '20 tough words ki list record karo, original audio se compare karo.', '15/20 words sahi bolo.'],
      ['Listening', 'News/podcast sunkar summary bolna.', '5 minute ki English news sunkar 1 minute summary record karo.', 'Main 3 points sahi pakde hon.'],
      ['Interview answers', 'STAR method: Situation, Task, Action, Result.', 'Top 10 interview sawalon ke answers record karo.', 'Har answer 90 second ke andar, ek example ke saath.'],
      ['Email & writing', 'Professional email, request, complaint aur follow-up.', '4 professional emails likho: leave, complaint, request, thank-you.', 'Har email 120 words se kam, clear subject line.'],
      ['Presentation', 'Opening hook, 3 points aur closing; body language.', 'Ek topic par 3 minute presentation record karo (video).', 'Eye contact, clear structure aur time limit follow ho.'],
    ]],
  ['video-editing', 'Video Editing (Reels & YouTube)', 'Creative',
    'Short video sabse tez badhne wala content hai. Creators aur businesses ko editors ki hamesha zaroorat rehti hai.',
    'Freelance reel/YouTube editing, creator ke saath monthly contract, apna channel, wedding/event highlight videos.',
    'CapCut, DaVinci Resolve free, phone camera', [
      ['Editing basics', 'Timeline, cut, trim, split, aspect ratio (9:16, 16:9).', '30 second ka clip 5 shots se cut karke banao.', 'Koi jump ya black frame na ho.'],
      ['Storytelling cuts', 'Hook, J-cut/L-cut, pacing.', '15 second reel jiska hook pehle 2 second mein ho.', 'Bina sound ke bhi story samajh aaye.'],
      ['Text & captions', 'Auto captions, safe zones, font readability.', 'Ek talking video par clean captions lagao.', 'Captions phone par readable aur sync hon.'],
      ['Audio', 'Music level, noise cleanup, voice-over.', 'Voice-over + background music wala 30 sec explainer.', 'Voice music se dabe nahi; noise kam ho.'],
      ['Color & transitions', 'Basic color correction aur simple transitions.', 'Same video ka before/after color version banao.', 'Skin tone natural; transitions zyada na hon.'],
      ['Motion & effects', 'Keyframes, zoom, B-roll overlay.', 'Product ka 20 sec promo with keyframe zoom.', 'Motion smooth ho; message distract na ho.'],
      ['YouTube long form', 'Intro, chapters, thumbnail basics.', '3-5 minute tutorial edit karo + thumbnail banao.', 'Viewer ko pehle 15 sec mein pata chale video kis baare mein hai.'],
      ['Showreel', 'Portfolio, pricing aur client revisions.', 'Apne best kaam ki 45 sec showreel banao.', 'Showreel mein sirf best clips; contact info end mein.'],
    ]],
  ['content-writing', 'Content Writing & Copywriting', 'Writing',
    'Har website, ad aur post ke peeche shabd hote hain. Achha likhne wala AI ke zamane mein bhi demand mein hai, kyunki woh sochta hai.',
    'Blog writing, website copy, ad copy, scripts, newsletter writing, Hindi/English freelance writing.',
    'Google Docs, Grammarly free, Hemingway app', [
      ['Clear writing', 'Chhote sentences, active voice, ek paragraph ek idea.', 'Ek mushkil paragraph ko simple 5 lines mein rewrite karo.', 'Class 8 ka student bhi samajh le.'],
      ['Headlines & hooks', 'Curiosity, benefit aur number wale headlines.', 'Ek blog topic ke 10 headlines likho, top 2 chuno.', 'Best headline mein clear benefit ho.'],
      ['Blog structure', 'Intro, H2 sections, examples, conclusion.', '600 words ka blog "Banking exam ki tayyari kaise karein".', 'Har section ka ek purpose; koi fluff nahi.'],
      ['SEO writing', 'Keyword, search intent, meta description.', 'Ek keyword par SEO blog outline + meta description.', 'Keyword natural lage; intent match ho.'],
      ['Copywriting', 'AIDA / PAS formula, CTA.', 'Ek coaching class ke liye ad copy ke 3 versions.', 'Har version mein ek hi clear CTA.'],
      ['Scripts', 'Reel/YouTube script: hook, value, CTA.', '60 sec reel script aur 3 min YouTube script.', 'Bolkar padhne par natural lage.'],
      ['Editing & research', 'Fact-check, plagiarism check, self-edit checklist.', 'Apna purana blog edit karke 20% chhota karo.', 'Message same rahe, words kam hon.'],
      ['Writing portfolio', 'Samples, niche choose karna, pitch email.', '3 best samples ka portfolio doc + 1 pitch email.', 'Har sample alag type ka; pitch 100 words ke andar.'],
    ]],
  ['digital-marketing', 'Digital Marketing & SEO', 'Design & Marketing',
    'Har business online customer chahta hai. Ads, SEO aur Google pe dikhana aana ek high-demand earning skill hai.',
    'Local business ke Google profile/ads, SEO freelancing, digital marketing executive job, affiliate marketing.',
    'Google Business Profile, Google Analytics, Search Console, Meta Ads Manager', [
      ['Marketing funnel', 'Awareness → interest → action → loyalty.', 'Ek local coaching ka funnel map banao.', 'Har stage par ek specific action ho.'],
      ['Google Business Profile', 'Listing, photos, reviews, posts.', 'Fictional dukaan ka complete profile plan banao.', 'Category, timing, 5 photo ideas aur review reply ready.'],
      ['SEO basics', 'Keywords, on-page SEO, titles, links.', 'Ek page ke liye 10 keywords research karo aur title/meta likho.', 'Keywords search intent se match karein.'],
      ['Content marketing', 'Blog, video aur social ka content plan.', 'Ek mahine ka content calendar banao.', 'Har piece kisi customer sawal ka jawab de.'],
      ['Email & WhatsApp marketing', 'List building, broadcast, open rate.', '3-message welcome sequence likho.', 'Spam jaisa na lage; ek clear offer.'],
      ['Paid ads basics', 'Meta/Google ads: objective, audience, budget.', 'Mock ad campaign plan (bina paise kharch kiye).', 'Objective, audience aur metric clear ho.'],
      ['Analytics', 'CTR, CPC, conversion rate nikalna.', 'Mock data se 3 campaigns compare karo.', 'Sahi calculation aur ek reasoned decision.'],
      ['Client audit project', 'Marketing audit report kaise banta hai.', 'Kisi real local business ka public audit (5 improvement points).', 'Har point actionable ho; private data use na ho.'],
    ]],
  ['web-dev', 'Web Development (HTML, CSS, JavaScript)', 'Coding',
    'Har business ko website chahiye. Coding seekhne se job, freelancing aur apna startup — teeno raaste khulte hain.',
    'Freelance websites, frontend developer job, website maintenance, landing pages for local shops.',
    'VS Code, browser, freeCodeCamp, MDN docs, Netlify free hosting', [
      ['HTML', 'Tags, headings, lists, links, images, forms.', 'Apni ek profile page ka HTML structure banao.', 'Page valid ho; har image ka alt text ho.'],
      ['CSS basics', 'Selectors, colors, fonts, box model.', 'Profile page ko style karo.', 'Text readable; spacing consistent.'],
      ['Layouts', 'Flexbox, grid, responsive media queries.', 'Ek 3-card pricing section banao jo mobile par stack ho.', 'Phone aur laptop dono par sahi dikhe.'],
      ['JavaScript basics', 'Variables, functions, if/else, loops.', 'Ek tip calculator / percentage calculator banao.', 'Galat input par crash na ho.'],
      ['DOM & events', 'Buttons, input, classList, events.', 'Ek to-do list app banao.', 'Add, done aur delete teeno kaam karein.'],
      ['Data & storage', 'Arrays/objects, localStorage, fetch API.', 'To-do app ko refresh ke baad bhi data yaad rakhwao.', 'Refresh karne par data na jaye.'],
      ['Git & deploy', 'Git basics, GitHub, Netlify par deploy.', 'Apne project ko live link par deploy karo.', 'Live link kisi bhi phone par khule.'],
      ['Client website', 'Requirement, design, build, handoff.', 'Fictional bakery ki 3-page website banao aur deploy karo.', 'Contact form, mobile view aur fast loading ho.'],
    ]],
  ['python', 'Python Programming', 'Coding',
    'Python AI, data, automation sabki bhasha hai. Seekhna aasaan hai aur future ki zyadatar tech jobs mein kaam aata hai.',
    'Automation scripts, data analysis jobs, Python tutoring, freelance scraping/automation, AI/ML ki taraf growth.',
    'Python, Google Colab free, VS Code', [
      ['Basics', 'Variables, data types, input/print, operators.', 'Marks se percentage aur grade nikalne wala program.', 'Har input par sahi grade.'],
      ['Conditions & loops', 'if/elif, for, while.', 'Multiplication table aur number guessing game.', 'Game galat input par bhi chale.'],
      ['Lists & dictionaries', 'List, dict, loops on them.', 'Ek mini phonebook program (add/search).', 'Search case-insensitive ho.'],
      ['Functions & files', 'def, return, file read/write.', 'Expense tracker jo file mein save kare.', 'Program band karke kholne par data rahe.'],
      ['Libraries', 'pip, pandas basics, CSV padhna.', 'Mock scores CSV ka average aur top score nikalo.', 'Pandas se 3 sahi summaries.'],
      ['Charts', 'matplotlib se graphs.', 'Score trend ka line chart banao.', 'Title, labels aur sahi data.'],
      ['Automation', 'Files rename, emails/reports auto banana.', 'Folder ki files ko date-wise rename karne ka script.', 'Script dobara chalane par galti na kare.'],
      ['Capstone', 'Project plan, README, GitHub.', 'Apna ek useful tool banao (jaise study tracker) aur GitHub par daalo.', 'README mein kaise chalayein clear ho.'],
    ]],
  ['finance', 'Personal Finance & Investing', 'Money',
    'Kamaana ek skill hai, bachaana aur badhana doosri. Paisa sambhalna aaye to har income tumhare liye zyada kaam karti hai. Banking exam mein bhi help.',
    'Smart saving/investing, financial literacy content creation, mutual fund distributor (NISM exam), banking career mein seedha fayda.',
    'Google Sheets, RBI/SEBI investor education sites, Zerodha Varsity', [
      ['Budgeting', '50-30-20 rule, needs vs wants.', 'Apna (ya mock) monthly budget sheet banao.', 'Har kharcha kisi category mein ho.'],
      ['Emergency fund & banking', 'Savings, FD, RD, interest calculation.', 'FD vs RD ka 1 saal ka comparison nikalo.', 'Interest calculation sahi ho.'],
      ['Debt & credit', 'Credit score, EMI, credit card trap.', 'Ek loan ki EMI aur total interest nikalo.', 'Formula se sahi EMI.'],
      ['Insurance', 'Term insurance, health insurance basics.', 'Ek family ke liye insurance checklist banao.', 'Need aur cover amount ka logic likha ho.'],
      ['Mutual funds & SIP', 'NAV, SIP, compounding, risk.', '10 saal ki SIP ka compounding table banao.', 'Assumption rate clearly label ho.'],
      ['Stock market basics', 'Shares, index, demat, long-term vs trading.', 'Ek company ka annual report se 5 basic numbers nikalo.', 'Sirf seekhne ke liye; koi tip ya guarantee nahi.'],
      ['Tax basics', 'Income tax slabs, 80C, old vs new regime.', 'Ek mock salary ka tax compare karo.', 'Sahi slab use ho.'],
      ['Financial plan', 'Goals, timeline, asset allocation.', 'Apna 5 saal ka goal-based plan banao.', 'Har goal ka amount, saal aur raasta likha ho.'],
    ]],
  ['freelancing', 'Freelancing & Client Handling', 'Earning',
    'Skill tab paisa banti hai jab use bechna aaye. Freelancing se ghar baithe duniya bhar ke clients ke saath kaam kar sakte ho.',
    'Fiverr/Upwork gigs, LinkedIn clients, local business contracts, retainers (monthly kaam).',
    'LinkedIn, Fiverr, Upwork, Google Docs, UPI/PayPal', [
      ['Skill + niche', 'Kaunsi skill, kis type ke client ke liye.', 'Apni skill ka niche statement likho: main ___ ke liye ___ karta/karti hoon.', 'Ek line mein clear ho.'],
      ['Portfolio', 'Samples, case study format.', '3 sample projects ka portfolio page.', 'Har sample mein problem → solution.'],
      ['Profiles', 'LinkedIn, Fiverr/Upwork profile writing.', 'Ek complete profile draft + gig description.', 'Profile padhkar pata chale tum kya karte ho.'],
      ['Pricing', 'Hourly vs project pricing, packages.', '3 packages (basic/standard/premium) banao.', 'Har package mein clear deliverables aur revisions.'],
      ['Finding clients', 'Cold outreach, proposals, follow-up.', '5 personalised mock proposals likho.', 'Har proposal client ki problem se shuru ho.'],
      ['Communication', 'Kickoff, updates, feedback handling.', 'Client onboarding checklist + weekly update template.', 'Deadline aur scope likhit mein ho.'],
      ['Contracts & payment', 'Scope, advance, invoice, scam se bachna.', 'Ek simple agreement + invoice template.', 'Advance aur revision limit likhi ho.'],
      ['First gig plan', 'Reviews, repeat clients, growth.', '30 din ka "pehla client" action plan.', 'Roz ka ek measurable kaam ho.'],
    ]],
  ['ui-ux', 'UI/UX Design (Figma)', 'Creative',
    'Har app aur website ko design chahiye. UI/UX designers ki demand tech companies aur startups mein lagataar badh rahi hai.',
    'UI designer job, freelance app/website designs, design templates bechna, UX audit services.',
    'Figma free, Dribbble/Behance (inspiration)', [
      ['Design principles', 'Hierarchy, contrast, alignment, spacing.', 'Ek kharab screen ko principles se redesign karo.', 'Before/after mein clear improvement.'],
      ['Figma basics', 'Frames, shapes, text, auto layout.', 'Ek login screen banao.', 'Auto layout se button text badalne par size adjust ho.'],
      ['Components', 'Components, variants, styles.', 'Button aur input ka mini design system.', '3 states: normal, hover, disabled.'],
      ['UX research', 'User interview, problems, personas.', '3 logon se baat karke ek persona banao.', 'Persona mein real problem ho, guess nahi.'],
      ['Wireframes & flows', 'User flow, low-fi wireframes.', 'Study app ka signup → first task flow.', 'Har screen ka ek main action.'],
      ['High-fidelity UI', 'Colors, typography, icons.', 'Wireframe ko final UI mein convert karo.', 'Consistent styles; readable text.'],
      ['Prototype & testing', 'Clickable prototype, usability test.', 'Prototype banao aur 2 logon se test karao.', 'Test se mili 3 problems fix ho.'],
      ['Case study', 'Portfolio case study likhna.', 'Ek complete UX case study page.', 'Problem → research → design → result.'],
    ]],
  ['accounting', 'Accounting, Tally & GST', 'Office & Data',
    'Har dukaan aur company ko hisaab-kitaab chahiye. Tally aur GST jaanne wale ki chhote shehron mein bhi pakki demand hai.',
    'Accountant job, GST return filing freelance, local shops ka bookkeeping, part-time accounts work.',
    'TallyPrime (educational mode), Excel, GST portal (demo)', [
      ['Accounting basics', 'Debit-credit, golden rules, journal entries.', '20 transactions ki journal entries likho.', '18/20 sahi entries.'],
      ['Ledger & trial balance', 'Posting, balancing, trial balance.', 'Journal se ledger aur trial balance banao.', 'Trial balance tally ho.'],
      ['Final accounts', 'Trading, P&L, balance sheet.', 'Mock business ke final accounts.', 'Balance sheet match ho.'],
      ['Tally basics', 'Company create, ledgers, vouchers.', 'Tally mein ek mock company ke 15 vouchers.', 'Reports mein sahi balance.'],
      ['Inventory', 'Stock items, purchase/sales with stock.', 'Ek dukaan ka stock register Tally mein.', 'Closing stock sahi ho.'],
      ['GST basics', 'CGST, SGST, IGST, invoice rules.', '5 GST invoices banao (intra + inter state).', 'Tax type aur amount sahi.'],
      ['GST returns', 'GSTR-1, GSTR-3B concept.', 'Mock data se return summary sheet.', 'Output - input tax sahi nikla ho.'],
      ['Bookkeeping project', 'Monthly closing, reports for client.', 'Ek mahine ka complete mock bookkeeping set.', 'Client ko 1 page summary samajh aaye.'],
    ]],
  ['computer-typing', 'Fast Typing & MS Office', 'Office & Data',
    'Bank, govt aur private — har office job mein typing aur Word/PowerPoint roz kaam aate hain. Kai exams mein typing test bhi hota hai.',
    'Data entry, typing jobs, document formatting/PPT freelance, office assistant roles.',
    'Monkeytype / TypingClub free, MS Office / Google Docs, Slides', [
      ['Touch typing', 'Home row, sahi finger placement.', 'Roz 15 min home-row practice; speed note karo.', 'Bina keyboard dekhe home row type ho.'],
      ['Speed building', 'Accuracy pehle, speed baad mein.', '5 test lo aur WPM + accuracy track karo.', '30+ WPM, 95% accuracy.'],
      ['Hindi typing', 'Inscript / Remington basics.', 'Ek Hindi paragraph type karo.', 'Matra galtiyan kam hon.'],
      ['Word / Docs', 'Styles, headings, tables, page setup.', 'Ek formatted resume + letter banao.', 'Styles se table of contents ban jaye.'],
      ['Excel quick', 'Data entry, basic formulas, print setup.', 'Ek attendance sheet print-ready banao.', 'Ek page par fit ho.'],
      ['PowerPoint / Slides', 'Slide design, master slides, animations kam.', '8-slide presentation banao.', 'Har slide par ek idea, readable text.'],
      ['Email & shortcuts', 'Gmail tricks, keyboard shortcuts, file management.', 'Apne 20 kaam ke shortcuts ki list aur practice.', '10 shortcuts bina soche use ho.'],
      ['Speed test', 'Exam-style typing test.', '10 minute ka mock typing test.', '35+ WPM ya apna pichla record toda.'],
    ]],
  ['translation', 'Hindi-English Translation', 'Writing',
    'Dono bhashayein jaanne wale bahut kam hain jo sahi translate kar sakein. Govt, publishing, YouTube aur businesses ko translators chahiye.',
    'Freelance translation, subtitles, content localisation, govt translator exams, YouTube video dubbing scripts.',
    'Google Docs, dictionary apps, Subtitle Edit free', [
      ['Basics', 'Word-to-word vs meaning-based translation.', '10 sentences ka dono tarah translation compare karo.', 'Meaning-based version natural lage.'],
      ['Grammar mapping', 'Tenses, voice aur sentence order ka farq.', 'Ek news paragraph English → Hindi.', 'Grammar sahi; meaning na badle.'],
      ['Idioms & tone', 'Muhavare, formal vs informal.', '20 idioms ka sahi translation.', 'Literal galti na ho.'],
      ['Technical terms', 'Banking/legal glossary banana.', '50 banking terms ka glossary.', 'Har term official usage se match.'],
      ['Subtitles', 'Timing, line length, readability.', '2 minute video ke subtitles banao.', 'Subtitles sync aur 2 line se zyada nahi.'],
      ['Editing & QA', 'Self-review, back translation.', 'Apna translation wapas English mein karke check karo.', 'Meaning 90%+ same rahe.'],
      ['Localisation', 'Culture ke hisaab se badalna.', 'Ek ad ko Hindi audience ke liye localise karo.', 'Local lage, bas translated nahi.'],
      ['Portfolio', 'Samples, rates per word.', '3 sample translations ka portfolio.', 'Alag-alag domain ke samples.'],
    ]],
  ['teaching', 'Teaching & Online Tutoring', 'Earning',
    'Jo seekha hai use sikhana sabse purani aur pakki earning skill hai. Online tutoring se ghar baithe students mil sakte hain.',
    'Home/online tuition, YouTube teaching channel, doubt-solving sessions, course banana, coaching faculty.',
    'Google Meet, phone camera, Canva, Google Forms', [
      ['Subject choose', 'Apni strong subject aur level pehchano.', 'Ek topic ka 10 minute lesson plan.', 'Lesson ka ek clear learning goal.'],
      ['Explaining simply', 'Example, analogy, step-by-step.', 'Ek tough concept ko 3 minute mein samjhao, record karo.', 'Sun kar ek beginner samajh jaye.'],
      ['Board & slides', 'Whiteboard, slides, screen share.', 'Ek topic ki 5 teaching slides.', 'Slides mein kam text, zyada example.'],
      ['Practice questions', 'Easy → hard questions set banana.', '10 questions ka worksheet + answer key.', 'Difficulty dheere badhe.'],
      ['Online class', 'Google Meet class chalana, engagement.', 'Kisi dost/sibling ko 20 minute online padhao.', 'Unse feedback lo aur 2 fix likho.'],
      ['Doubt solving', 'Sawal sunna, root problem pakadna.', '5 common doubts ke short video answers.', 'Har answer 2 minute ke andar.'],
      ['Teaching content', 'Short videos/notes for promotion.', '3 teaching reels ya PDF notes.', 'Har piece ek specific problem solve kare.'],
      ['Tuition launch', 'Fees, batch, parents communication.', 'Batch plan, fees structure aur demo class poster.', 'Timing, fees aur topic clear.'],
    ]],
];

const SKILL_GENERIC_DRILLS = [
  ['Seekho', 'Aaj ka concept ek free tutorial ya doc se seekho aur 5 line ke notes khud ke shabdon mein likho.', 'Concept notes + ek sawal jo samajh nahi aaya.'],
  ['Practice', 'Concept ka chhota exercise 2-3 baar karo. Pehli baar tutorial dekh sakte ho, baad mein bina dekhe.', 'Practice file / recording save karo.'],
  ['Banao', 'Module ka mini project shuru karo. Sabse zaroori hissa pehle banao.', 'Mini project ka V1.'],
  ['Check aur fix', 'Pass check se V1 jaancho. Sabse badi galti dhundh kar theek karo.', 'Corrected V2 + 2 changes ki list.'],
  ['Khatarnak timed drill', 'Timer lagao aur bina tutorial ke project ka key part dobara banao. Phir V2 se compare karo.', 'Timed version + kya improve hua.'],
  ['Save aur score', 'Best version portfolio folder mein clear naam se save karo. Pass check lagao aur agle module ke liye ek fix likho.', 'Final file + score /4: clarity, quality, speed, consistency.'],
];

const SKILL_KEY = 'ibpsskill';
const skillById = id => SKILL_LIBRARY.find(skill => skill[0] === id);
const skillLength = skill => skill[6] ? skill[6].length * 6 : SKILL_STAGES.length * 30;

function skillState() {
  let state = null;
  try { state = JSON.parse(localStorage.getItem(SKILL_KEY)); } catch {}
  if (!state || !skillById(state.a)) state = { a: 'canva-smm', s: 1, c: [] };
  if (!Array.isArray(state.c)) state.c = [];
  if (!Number.isInteger(state.s) || state.s < 1) state.s = 1;
  return state;
}

function saveSkillState(state) {
  try { localStorage.setItem(SKILL_KEY, JSON.stringify(state)); } catch {}
}

function skillToday() {
  return typeof cur === 'function' ? cur() : 1;
}

function skillRerender(text) {
  if (typeof show === 'function') show();
  if (text && typeof msg === 'function') msg(text);
}

function pickSkill(id) {
  const skill = skillById(id);
  if (!skill) return;
  const state = skillState();
  if (state.a === id) return skillRerender('Yeh skill pehle se chal rahi hai.');
  state.a = id;
  state.s = skillToday();
  saveSkillState(state);
  skillRerender(`${skill[1]} shuru! Din 1 aaj se.`);
}

function completeSkill() {
  const state = skillState();
  const skill = skillById(state.a);
  if (!state.c.includes(state.a)) state.c.push(state.a);
  saveSkillState(state);
  skillRerender(`Shabaash! ${skill[1]} complete. Ab agli skill chuno.`);
}

document.addEventListener('click', event => {
  const pick = event.target.closest('[data-skill-pick]');
  if (pick) return pickSkill(pick.dataset.skillPick);
  if (event.target.closest('[data-skill-complete]')) completeSkill();
});
document.addEventListener('change', event => {
  if (event.target.matches('[data-skill-select]')) pickSkill(event.target.value);
});

function skillMinutes(day, heavyDay) {
  return day >= 238 ? 15 : heavyDay ? 20 : 30;
}

function skillDay(day, heavyDay, skillDayNo = day) {
  const stageIndex = Math.floor((skillDayNo - 1) / 30);
  const sprint = Math.floor(((skillDayNo - 1) % 30) / 6);
  const step = (skillDayNo - 1) % 6;
  const stage = SKILL_STAGES[stageIndex];
  const minutes = skillMinutes(day, heavyDay);
  const canvaMinutes = Math.ceil(minutes * 0.6);
  return { stage, stageIndex, sprint, step, brief: stage.briefs[sprint], drill: SKILL_DRILLS[step], minutes, canvaMinutes, socialMinutes: minutes - canvaMinutes };
}

function skillSelect(state) {
  const groups = {};
  SKILL_LIBRARY.forEach(skill => { (groups[skill[2]] = groups[skill[2]] || []).push(skill); });
  const options = Object.entries(groups).map(([group, skills]) => `<optgroup label="${group}">${skills.map(skill =>
    `<option value="${skill[0]}"${skill[0] === state.a ? ' selected' : ''}>${state.c.includes(skill[0]) ? '✓ ' : ''}${skill[1]}</option>`).join('')}</optgroup>`).join('');
  return `<label class="skill-switch"><span>Skill badlo</span><select data-skill-select>${options}</select></label>`;
}

function skillDoneCard(skill, state) {
  const done = state.c.includes(skill[0]);
  return `<div class="skill-finish"><p><strong>${skill[1]} ka poora course khatam!</strong> ${done ? 'Yeh skill complete mark ho chuki hai.' : 'Complete mark karo aur agli skill chuno.'} Skills ki koi limit nahi — jitni chaho utni seekho, bas ek waqt par ek.</p>
    ${done ? '' : '<button type="button" class="btn" data-skill-complete>Skill complete mark karo ✓</button>'}</div>`;
}

function skillDayCard(day, tasks) {
  const heavyDay = tasks.some(task => task.id === 'w' || task.id === 'mm' || (task.id === 'm' && task.m >= 120));
  const state = skillState();
  const skill = skillById(state.a);
  const skillDayNo = Math.max(1, day - state.s + 1);
  const length = skillLength(skill);
  const head = `<div class="skill-card-top"><h2 id="skill-day-title">Master a skill</h2><span class="skill-time">${skillMinutes(day, heavyDay)} min extra</span></div>
    <p class="skill-kicker">${skill[1]} · Din ${Math.min(skillDayNo, length)}/${length}</p>${skillSelect(state)}`;
  if (skillDayNo > length) return `<section class="card skill-card" aria-labelledby="skill-day-title">${head}${skillDoneCard(skill, state)}</section>`;

  if (!skill[6]) {
    const practice = skillDay(day, heavyDay, skillDayNo);
    const [project, canva, social, check] = practice.brief;
    const [stepName, canvaDrill, socialDrill, deliverable] = practice.drill;
    return `<section class="card skill-card" aria-labelledby="skill-day-title">${head}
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

  const moduleIndex = Math.floor((skillDayNo - 1) / 6);
  const step = (skillDayNo - 1) % 6;
  const [title, learn, project, check] = skill[6][moduleIndex];
  const [stepName, drill, output] = SKILL_GENERIC_DRILLS[step];
  const minutes = skillMinutes(day, heavyDay);
  return `<section class="card skill-card" aria-labelledby="skill-day-title">${head}
    <p class="skill-project">${project}</p>
    <details class="skill-details">
      <summary>Drill ${step + 1}/6 · ${stepName}</summary>
      <p class="skill-kicker">Module ${moduleIndex + 1}/${skill[6].length} · ${title}</p>
      <div class="skill-tracks skill-tracks-single">
        <div class="skill-track"><h3>${skill[1]} <span>${minutes} min</span></h3><p><strong>Concept:</strong> ${learn}</p><p><strong>Aaj:</strong> ${drill}</p></div>
      </div>
      <dl class="skill-check"><dt>Aaj ka output</dt><dd>${output}</dd><dt>Module ka pass check</dt><dd>${check}</dd><dt>Free tools</dt><dd>${skill[5]}</dd></dl>
      <p class="skill-note">${minutes < 30 ? 'Short session: concept + ek chhota practice kaafi hai. ' : ''}Timer lagao aur kaam save karo. Skills practice IBPS progress ko lock nahi karti.</p>
    </details>
  </section>`;
}

function skillModules(skill) {
  if (!skill[6]) return SKILL_STAGES.map((stage, index) => `<li>Din ${index * 30 + 1}–${(index + 1) * 30}: ${stage.title}</li>`).join('');
  return skill[6].map(([title], index) => `<li>Din ${index * 6 + 1}–${(index + 1) * 6}: ${title}</li>`).join('');
}

function skillRoadmapCard() {
  const state = skillState();
  const active = skillById(state.a);
  const list = SKILL_LIBRARY.map(skill => {
    const isActive = skill[0] === state.a;
    const isDone = state.c.includes(skill[0]);
    const badge = isActive ? '<span class="skill-badge is-active">Abhi chal rahi</span>' : isDone ? '<span class="skill-badge is-done">✓ Complete</span>' : '';
    return `<details class="skill-details"${isActive ? ' open' : ''}>
      <summary><span>${skill[1]} <small class="skill-cat">${skill[2]} · ${skillLength(skill)} din</small></span>${badge}</summary>
      <dl class="skill-check">
        <dt>Future ke liye kyun</dt><dd>${skill[3]}</dd>
        <dt>Kamai ke raaste</dt><dd>${skill[4]}</dd>
        <dt>Free tools</dt><dd>${skill[5]}</dd>
      </dl>
      <ol>${skillModules(skill)}</ol>
      ${isActive ? '' : `<button type="button" class="btn btn-secondary skill-start" data-skill-pick="${skill[0]}">${isDone ? 'Dobara shuru karo' : 'Yeh skill shuru karo'} →</button>`}
    </details>`;
  }).join('');
  return `<section class="card skill-card" aria-labelledby="skill-plan-title">
    <div class="skill-card-top"><h2 id="skill-plan-title">Master a skill</h2><span class="skill-time">${SKILL_LIBRARY.length} skills · ${state.c.length} complete</span></div>
    <p class="skill-project">Abhi: ${active[1]}</p>
    <p>Future aur kamai ke liye sabse zaroori skills ki library. <strong>Ek waqt par ek hi skill</strong> — taaki dhyan na bate. Ek khatam karo, complete mark karo, phir agli chuno. <strong>Kitni skills seekhni hain, uski koi limit nahi.</strong></p>
    <p class="skill-note">Har module 6 din ka: seekho, practice, banao, check, timed drill aur save. Roz 30 min extra; bade mock ya mega revision ke din 20 min. Skill badalne par nayi skill aaj se Din 1 se shuru hoti hai.</p>
    ${list}
  </section>`;
}
