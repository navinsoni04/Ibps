/* Learn AI course content. Shared by /learn-ai/ and the planner's skill section. */
var LEARN_AI_PARTS = [
  { n: 'Part A', t: 'Foundation', d: 'AI samjho aur sahi tarah se poochna seekho.' },
  { n: 'Part B', t: 'Top AI assistants', d: 'Chat, research aur study ke sabse top rated AI tools.' },
  { n: 'Part C', t: 'Create with AI', d: 'Image, video, voice, slides aur writing tools.' },
  { n: 'Part D', t: 'Build & automate', d: 'Coding AI aur bina code ke automation.' },
  { n: 'Part E', t: 'Work smartly', d: 'IBPS prep, career aur safe AI habits.' }
];

var LEARN_AI = [
  {
    id: 'ai-basics', part: 0, title: 'AI kya hai aur kaise kaam karta hai', tools: 'LLM · Chatbot · Multimodal AI', time: 25,
    summary: 'AI ki basic samajh: ye sochta kaise hai, kahan galti karta hai, aur aap isse kya-kya karwa sakte ho.',
    why: 'Jo log AI ko "Google search jaisa" samajhte hain, wo uska 10% hi use karte hain. AI ek bahut tez assistant hai jo likh sakta hai, samjha sakta hai, plan bana sakta hai, image dekh sakta hai aur aapka kaam check kar sakta hai. Lekin ye kabhi-kabhi confidently galat bhi bolta hai. Dono baatein samajh li, toh aap smart user ban gaye.',
    steps: [
      ['LLM ko samjho', 'ChatGPT, Gemini, Claude jaise tools "Large Language Model" (LLM) par chalte hain. Inhone internet, kitabon aur code se patterns seekhe hain aur agla sabse sahi shabd predict karke jawab banate hain. Ye "yaad" nahi karte, pattern se jawab bunte hain.'],
      ['Multimodal ka matlab', 'Aaj ke top AI sirf text nahi, photo, PDF, screenshot, voice aur video bhi samajhte hain. Matlab aap question paper ki photo daal kar bhi doubt pooch sakte ho.'],
      ['Context window', 'Ek chat mein AI jitna text ek saath yaad rakh sakta hai, use context window kehte hain. Lambi chat mein purani baatein bhool sakta hai. Naya topic = nayi chat, ye rule yaad rakho.'],
      ['Hallucination', 'Jab AI fake fact, galat date ya nakli source confidently bata de, use hallucination kehte hain. Exam facts, current affairs, numbers aur laws hamesha official source se verify karo.'],
      ['Free vs paid', 'Lagbhag har top AI ka free plan hai jo seekhne ke liye kaafi hai. Paid plan mein zyada limits, better models aur advanced features milte hain. Pehle free plan ko poora nichodo, phir zaroorat ho toh upgrade socho.']
    ],
    features: [
      ['AI kya achha karta hai', 'Explain karna, summary, draft likhna, ideas, translation, plan banana, code, feedback dena, practice questions banana.'],
      ['AI kya kamzor karta hai', 'Latest news (bina search ke), exact facts aur numbers, lambi calculation bina tool ke, aapki personal situation ka sach.'],
      ['Chat vs Search', 'Search engine links deta hai. AI assistant jawab banata hai. Research AI (jaise Perplexity) dono karta hai: jawab + sources.'],
      ['Model vs app', 'ChatGPT ek app hai, uske andar alag-alag models chalte hain. Har app mein "fast" aur "thinking/reasoning" type options hote hain. Mushkil sawal ke liye thinking wala mode chuno.']
    ],
    prompts: [
      ['AI ko apna tutor banao', 'Tum mere personal tutor ho. Mujhe [topic] ek 10 saal ke bachche ki tarah samjhao, phir ek real-life example do, aur aakhir mein mujhse 3 sawal poochho taaki pata chale mujhe samajh aaya ya nahi. Ek baar mein ek hi sawal poochna.'],
      ['AI ki limits test karo', 'Mujhe IBPS PO 2025 Prelims ki official cut-off batao. Saath mein ye bhi batao ki tum is jawab par kitne confident ho aur mujhe ise kahan verify karna chahiye.']
    ],
    tips: ['Ek chat = ek kaam. Topic badla toh nayi chat kholo.', 'AI ka jawab pehla draft hai, final nahi.', 'Mushkil logic ya maths ke liye "thinking" / "reasoning" mode use karo.'],
    avoid: ['AI ke bataye facts ko bina verify kiye notes mein mat likho.', 'Password, Aadhaar, bank details ya OTP kabhi kisi AI mein mat daalo.'],
    task: 'Kisi bhi ek AI mein ek aisa sawal poochho jiska jawab aapko pata ho (jaise RBI ka repo rate ya koi GA fact). Uska jawab official source se match karo aur note karo ki AI sahi tha ya galat.',
    links: []
  },
  {
    id: 'prompting', part: 0, title: 'Prompt engineering: AI se kaam karwane ki kala', tools: 'Har AI tool par lagu', time: 35,
    summary: 'Ek simple formula jisse har AI se 5 guna better jawab milta hai.',
    why: 'Same AI, same sawal, lekin ek insaan ko bekaar jawab milta hai aur doosre ko kamaal ka. Farq prompt ka hai. Prompt matlab AI ko diya gaya instruction. Achha prompt = clear role + poora context + exact task + output ka format.',
    steps: [
      ['R-C-T-F formula', 'Role (tum kaun ho), Context (meri situation kya hai), Task (exactly kya karna hai), Format (jawab kis shape mein chahiye: table, bullets, 100 words, Hinglish). Har prompt mein ye chaar cheezein daalo.'],
      ['Constraints jodo', 'Limit batao: "150 words se kam", "sirf Class 10 level ki English", "koi jargon nahi", "IBPS PO level ke sawal". Constraints se jawab focused aata hai.'],
      ['Example do (few-shot)', 'Jaisa output chahiye uska 1-2 example de do. AI pattern copy karke waise hi aur bana dega. Jaise 2 sample MCQ dekar "aise hi 10 aur banao".'],
      ['Step-by-step sochne do', 'Mushkil sawal mein likho: "Pehle step-by-step socho, phir final answer do." Reasoning wale questions aur maths mein accuracy badhti hai.'],
      ['Iterate karo', 'Pehla jawab perfect nahi hoga. Follow-up karo: "isse chhota karo", "tone friendly karo", "point 3 ko example se samjhao", "table mein badlo". Chat ek conversation hai, ek shot nahi.']
    ],
    features: [
      ['Reverse prompting', 'AI se kaho: "Is kaam ke liye mujhe sabse achha prompt likh kar do, aur pehle mujhse 5 sawal poochho jo tumhe jaanne zaroori hain." AI khud aapka prompt improve karega.'],
      ['Persona trick', '"Tum ek strict IBPS interview panel member ho" ya "Tum ek senior Canva designer ho" jaisa role dene se jawab ka level aur tone badal jaata hai.'],
      ['Output control', 'Markdown table, JSON, checklist, flashcards (Q/A), mind map outline, timeline: jo format chahiye wo maango.'],
      ['Self-check', 'Jawab ke baad likho: "Apne jawab ko khud check karo. Koi galti ya missing point ho toh batao." AI apni galti pakad leta hai.'],
      ['Prompt library', 'Jo prompt kaam kare use Notes app ya Google Doc mein save karo. 1 mahine mein aapki apni prompt library ban jaayegi.']
    ],
    prompts: [
      ['Master template', 'Role: Tum ek [expert type] ho.\nContext: Main [apni situation] hoon. Mera goal [goal] hai.\nTask: [exact kaam].\nFormat: [table / bullets / steps], [word limit], [language: Hinglish].\nConstraints: [kya nahi karna].\nJawab dene se pehle agar kuch unclear hai toh mujhse sawal poochho.'],
      ['Prompt improver', 'Main tumse ye kaam karwana chahta hoon: [kaam]. Is kaam ke liye ek perfect, detailed prompt likho. Pehle mujhse zaroori sawal poochho, phir final prompt do jo main copy karke use kar sakun.'],
      ['Critique mode', 'Neeche mera answer hai. Ek strict examiner ki tarah ise 10 mein se score do, 3 kamiyaan batao aur ek improved version likho.\n\n[apna answer paste karo]']
    ],
    tips: ['Vague prompt = vague jawab. "Essay likho" ki jagah "IBPS PO descriptive ke liye UPI par 250 words ka essay, intro-body-conclusion ke saath" likho.', 'Jawab pasand na aaye toh "Regenerate" ya "isko alag angle se likho" try karo.', 'Lamba document ho toh pehle use paste/upload karo, phir sawal poochho.'],
    avoid: ['Ek hi prompt mein 10 alag kaam mat thoonso; kaam todkar do.', 'AI ko "sab kuch" mat likho; specific raho.'],
    task: 'Ek hi kaam (jaise "Inflation par notes") ke liye pehle simple prompt likho, phir R-C-T-F formula wala prompt. Dono jawab compare karo aur farq note karo.',
    links: []
  },
  {
    id: 'chatgpt', part: 1, title: 'ChatGPT ka poora use', tools: 'ChatGPT by OpenAI', time: 45,
    summary: 'Duniya ka sabse popular AI assistant: chat, voice, image, files, research aur custom GPTs.',
    why: 'ChatGPT ek "Swiss army knife" hai. Doubt solve karna, notes, essay feedback, image banana, PDF samajhna, interview practice, sab ek jagah. Iske features jaan liye toh aapka sabse bada daily tool yahi banega.',
    steps: [
      ['Account banao', 'chatgpt.com par jao ya mobile app download karo. Google, Apple ya email se sign up karo. Free plan se shuru karo.'],
      ['Personalize karo', 'Settings mein "Personalization / Custom instructions" kholo. Likho: "Main IBPS PO aspirant hoon, Hinglish mein simple jawab do, examples Indian banking se do." Ab har jawab aapke hisaab se aayega.'],
      ['Memory samjho', 'ChatGPT important baatein yaad rakh sakta hai (Memory). Settings se dekh, edit ya delete kar sakte ho. Kuch private na yaad rakhwana ho toh "Temporary chat" use karo.'],
      ['Data control', 'Settings > Data controls mein dekho ki aapki chats model training ke liye use ho sakti hain ya nahi. Apni pasand ke hisaab se on/off karo.']
    ],
    features: [
      ['Model / thinking mode', 'Simple kaam ke liye fast jawab. Maths, reasoning puzzle ya lamba analysis ke liye "thinking" option chuno; ye sochkar zyada accurate jawab deta hai.'],
      ['File & image upload', '+ button se PDF, Word, Excel, photo daalo. Question paper ki photo, mock result ka screenshot ya notes ka PDF upload karke sawal poochho.'],
      ['Voice mode', 'Mic/voice icon dabakar bolkar baat karo. English speaking aur interview practice ke liye best: "Mere saath bank interview ka mock karo, ek-ek sawal poochho."'],
      ['Search', 'Latest jaankari ke liye web search on karo. Jawab ke saath sources aate hain, unhe kholkar verify karo.'],
      ['Deep research', 'Kisi topic par lambi, sources wali report chahiye (jaise "India mein digital banking ka growth") toh deep research use karo. Isme thoda time lagta hai lekin report detailed aati hai.'],
      ['Canvas', 'Lamba essay, letter ya code alag editing window mein khulta hai. Kisi bhi line ko select karke "isse formal banao" bol sakte ho.'],
      ['Image generation', 'Chat mein hi likho "ek poster banao..." Canva track ke liye thumbnail ideas, illustrations aur mockups bana sakte ho. Image upload karke usme edit bhi karwa sakte ho.'],
      ['Projects', 'Ek subject ki saari chats aur files ek folder (Project) mein rakho, jaise "IBPS English" ya "Canva clients". Project ko apne instructions bhi de sakte ho.'],
      ['Custom GPTs', 'Explore GPTs mein doosron ke banaye special assistants milte hain. Paid plan par aap apna GPT bana sakte ho, jaise "Mera Descriptive Checker" jo hamesha same rubric se essay check kare.'],
      ['Study mode', 'Seekhne ke liye study/learn mode jaisa option ho toh use karo: ye seedha jawab dene ki jagah sawal poochkar aapko khud solve karwata hai.']
    ],
    prompts: [
      ['Photo se doubt', '[Question ki photo upload karo]\nIs sawal ko step-by-step solve karo. Har step ke saath likho ki kaunsa concept laga. Phir isi type ka ek short trick batao aur practice ke liye 3 similar sawal do (answers last mein).'],
      ['Mock analysis', '[Mock scorecard ka screenshot upload karo]\nMain IBPS PO aspirant hoon. Is scorecard ka analysis karo: section-wise accuracy, time management problem, aur agle 7 din ka focused improvement plan ek table mein do.'],
      ['Interview practice (voice)', 'Tum IBPS PO interview panel ke senior member ho. Mera mock interview lo. Ek baar mein ek sawal poochho: introduction, banking awareness, situational aur hobby based. Har jawab ke baad mujhe 1 line feedback do.']
    ],
    tips: ['Custom instructions ek baar set karo, roz ka time bachega.', 'Lambi chat slow aur confusing ho jaaye toh "Is chat ka summary do" likho aur summary nayi chat mein paste karke continue karo.', 'Kisi jawab ko "Share" ya "Copy" karke apne notes mein rakho.'],
    avoid: ['Current affairs ke liye bina Search ke bharosa mat karo.', 'Image ya document mein kisi aur ki personal details upload mat karo.'],
    task: 'Custom instructions set karo. Phir aaj ke Quant ka ek mushkil sawal photo se solve karwao aur usi type ke 3 practice sawal banwao.',
    links: [['ChatGPT', 'https://chatgpt.com/']]
  },
  {
    id: 'gemini', part: 1, title: 'Google Gemini ka poora use', tools: 'Gemini · Gemini Live · Gems', time: 40,
    summary: 'Google ka AI jo Gmail, Drive, YouTube aur Maps se juda hai.',
    why: 'Agar aap Google account use karte ho (Gmail, YouTube, Drive) toh Gemini aapke liye natural choice hai. Ye YouTube video samjha sakta hai, Drive ki files padh sakta hai, aur Android phone par ek button se camera dekhkar madad kar sakta hai.',
    steps: [
      ['Shuru karo', 'gemini.google.com kholo ya Android par Gemini app lo. Apne Google account se login karo.'],
      ['Apps connect karo', 'Settings mein Apps/Extensions dekho aur Gmail, Drive, YouTube, Maps jaisi services on karo jo aapko chahiye. Phir "@" ya naam lekar unse kaam karwao.'],
      ['Activity setting', 'Gemini Apps Activity mein dekho ki chats save ho rahi hain ya nahi, aur kitne time tak. Apne hisaab se badlo.']
    ],
    features: [
      ['YouTube summary', 'Kisi bhi lecture ka link paste karke likho: "Is video ke main points, formulas aur examples notes mein do." 1 ghante ka lecture 5 minute mein revise.'],
      ['Gems', 'Gem matlab apna custom assistant. Jaise "English Editorial Coach" Gem banao jo har baar editorial ka main idea, tone aur 5 vocab nikaale.'],
      ['Deep Research', 'Topic do, Gemini plan banakar bahut saari websites padhkar report banata hai. Report ko Google Docs mein export kar sakte ho.'],
      ['Gemini Live', 'Bolkar baat karo, ya camera/screen share karke dikhao. English speaking practice aur "ye diagram samjhao" ke liye badhiya.'],
      ['Image create & edit', 'Text se image banao ya apni photo upload karke edit karwao (background badalna, object hatana, style change). Social media posts ke liye kaam ka.'],
      ['Canvas', 'Essay, notes ya chhota web page/code ek editing window mein banao aur line-by-line sudharo.'],
      ['Guided learning', 'Seekhne wale mode mein Gemini seedha answer dene ki jagah step-by-step sawal poochkar concept samjhata hai.'],
      ['Gmail & Docs mein', 'Gmail mein lamba email thread summarize karo, Drive mein PDF dhoondo aur uska summary lo.']
    ],
    prompts: [
      ['Lecture to notes', '[YouTube link]\nIs video ko IBPS PO revision notes mein badlo: 1) 5 key concepts, 2) saare formulas/short tricks, 3) 5 MCQ practice ke liye (answers last mein). Hinglish mein.'],
      ['Gem instructions', 'Tum mera Editorial Coach ho. Main tumhe ek editorial paste karunga. Har baar: (1) 2 line mein main idea, (2) author ka tone, (3) 5 difficult words with meaning + apna sentence, (4) is topic par 1 possible essay question. Simple Hinglish use karo.'],
      ['Drive se kaam', '@Google Drive meri "Mock Analysis" file dhoondo aur batao ki pichhle mocks mein kaunsa section sabse weak raha.']
    ],
    tips: ['Android par power button / "Hey Google" se Gemini turant khulta hai; screen par jo dikh raha hai uske baare mein pooch sakte ho.', 'Deep Research report ko Docs mein export karke apne notes folder mein rakho.'],
    avoid: ['Personal Gmail access sirf zaroorat par on karo.', 'YouTube summary ke formulas ek baar video ya book se match kar lo.'],
    task: 'Ek "Editorial Coach" Gem banao aur aaj ka editorial usme paste karke output apni notebook mein utaro.',
    links: [['Gemini', 'https://gemini.google.com/']]
  },
  {
    id: 'claude', part: 1, title: 'Claude ka poora use', tools: 'Claude by Anthropic', time: 35,
    summary: 'Lamba document padhne, natural writing aur careful analysis ke liye top rated AI.',
    why: 'Claude lambe PDF, poori book chapters aur detailed reports ko achhe se samajhne aur human jaisi likhawat ke liye jaana jaata hai. Essay, letter, cover letter aur analysis ke kaam mein bahut useful.',
    steps: [
      ['Shuru karo', 'claude.ai par jao ya app download karo. Email ya Google se sign up karo.'],
      ['Profile set karo', 'Settings mein apne baare mein aur jawab ka preferred style likho (jaise "Simple Hinglish, examples ke saath").'],
      ['Styles', 'Jawab ka tone chuno ya apna style banao: concise, explanatory ya formal. Descriptive writing practice ke liye formal style kaam aata hai.']
    ],
    features: [
      ['Lambe documents', 'Bade PDF (RBI report, Economic Survey ka chapter, Budget highlights) upload karo aur chapter-wise summary, key numbers aur expected questions nikalo.'],
      ['Projects', 'Ek Project mein syllabus, notes aur PYQ files daal do. Us project ki har chat un files ko dhyan mein rakhti hai, jaise ek personal study room.'],
      ['Artifacts', 'Claude notes, flashcards, quiz, table, chhota interactive tool ya web page ek alag panel mein banata hai jise aap dekh, copy ya share kar sakte ho.'],
      ['Web search & research', 'Search on karke latest jaankari sources ke saath lo; research mode mein gehra analysis karwao.'],
      ['Writing partner', 'Essay ya letter paste karo aur "examiner ki tarah feedback do" bolo. Structure, grammar aur argument teeno par detailed comment milta hai.'],
      ['Data analysis', 'Excel/CSV (jaise mock scores ki sheet) upload karke chart aur trend analysis karwao.']
    ],
    prompts: [
      ['Report to exam notes', '[PDF upload karo]\nYe document IBPS PO GA/Economy ke liye padho. Do: (1) 10 most important facts/numbers table mein, (2) 5 possible MCQ, (3) 1 descriptive essay ka outline. Sirf document ki jaankari use karo, kuch add mat karo.'],
      ['Descriptive checker', 'Tum IBPS PO Mains descriptive examiner ho. Neeche mera essay hai (word limit 250). 25 mein se marks do: content, structure, grammar, vocabulary. Har galti line number ke saath batao, phir model essay likho.\n\n[essay paste karo]'],
      ['Flashcards artifact', 'Banking terms (CRR, SLR, Repo, Reverse Repo, MSF, Bank Rate, LAF) ke flip-card style flashcards ka ek interactive artifact banao. Front par term, back par simple meaning + example.']
    ],
    tips: ['"Sirf document ki jaankari use karo" likhne se AI apni taraf se fake facts nahi jodta.', 'Project mein apni weak topics ki list daal do, har chat usi hisaab se help karegi.'],
    avoid: ['Copyrighted paid course PDF ko publicly share hone wale artifacts mein mat daalo.', 'Document ke numbers bhi ek baar original page se match karo.'],
    task: 'Kisi ek official PDF (jaise RBI ka press release) ko upload karke 10 facts aur 5 MCQ banwao.',
    links: [['Claude', 'https://claude.ai/']]
  },
  {
    id: 'copilot', part: 1, title: 'Microsoft Copilot ka poora use', tools: 'Copilot · Edge · Microsoft 365', time: 25,
    summary: 'Windows, Edge browser aur Office (Word, Excel, PowerPoint) mein juda AI.',
    why: 'Bank job mein Excel, Word aur PowerPoint roz chalte hain. Copilot inhi ke andar kaam karta hai. Abhi se seekh liya toh job aur computer aptitude dono mein fayda.',
    steps: [
      ['Free mein shuru', 'copilot.microsoft.com kholo, Copilot app lo ya Windows/Edge mein Copilot button dabao. Microsoft account se login karo.'],
      ['Edge sidebar', 'Edge browser mein kisi bhi webpage ya PDF ko kholkar Copilot se "is page ka summary do" bolo.'],
      ['Office ke saath', 'Microsoft 365 (Word, Excel, PowerPoint) ke paid ya eligible plans mein Copilot seedha document ke andar milta hai.']
    ],
    features: [
      ['Page / PDF summary', 'Lamba article ya PDF Edge mein kholo aur sidebar se summary, key points ya quiz maango.'],
      ['Think deeper', 'Mushkil sawal ke liye sochne wala mode chuno; step-by-step reasoning milti hai.'],
      ['Copilot Voice & Vision', 'Bolkar baat karo, ya screen dikhakar poochho "ye Excel error kya hai?"'],
      ['Excel mein', 'Formula samjhana, data se chart banana, trend nikalna: "Is sheet mein har mock ka average aur best section batao."'],
      ['Word & PowerPoint mein', 'Notes se presentation banana, letter draft karna, lamba document chhota karna.'],
      ['Image create', 'Text se images banao, jaise blog cover ya poster ideas.']
    ],
    prompts: [
      ['Excel formula', 'Mere Excel mein column A mein date, B mein Quant score, C mein Reasoning, D mein English hai. Mujhe har row ka total aur pichhle 5 mocks ka moving average nikalne ka formula do aur step-by-step samjhao.'],
      ['Computer aptitude', 'IBPS PO Mains Computer Aptitude ke liye MS Excel ke 20 important shortcuts aur functions ek table mein do, har ek ka 1 line use case.']
    ],
    tips: ['Computer Aptitude section ke liye Copilot se roz 5 MS Office MCQ banwao.', 'Edge mein PDF kholkar padhte waqt sidebar mein doubt poochte jao.'],
    avoid: ['Office documents mein office/bank ka confidential data personal account wale AI mein mat daalo.'],
    task: 'Apne mock scores ki ek chhoti Excel sheet banao aur Copilot (ya kisi bhi AI) se uska chart aur trend analysis karwao.',
    links: [['Copilot', 'https://copilot.microsoft.com/']]
  },
  {
    id: 'perplexity', part: 1, title: 'Perplexity: sources ke saath research', tools: 'Perplexity AI', time: 30,
    summary: 'AI answer engine jo har jawab ke saath sources deta hai. Current affairs ke liye perfect.',
    why: 'Normal chatbot kabhi-kabhi purani ya galat jaankari deta hai. Perplexity web search karke jawab banata hai aur har line ke saath source number deta hai, taaki aap turant verify kar sako. Current affairs aur facts ke liye ye sabse bharosemand starting point hai.',
    steps: [
      ['Shuru karo', 'perplexity.ai kholo ya app lo. Bina login ke bhi try kar sakte ho, login se history save hoti hai.'],
      ['Sources check karo', 'Har jawab mein [1], [2] jaise numbers hote hain. Un par click karke original source dekho. Govt site (rbi.org.in, pib.gov.in) ko priority do.']
    ],
    features: [
      ['Pro / research search', 'Mushkil sawal ke liye deeper search mode: AI kai searches karke detailed jawab banata hai.'],
      ['Source filter', 'Search ko web, academic ya social sources tak limit kar sakte ho, sawal ke hisaab se.'],
      ['Spaces', 'Ek topic ki saari searches ek Space mein rakho, jaise "Current Affairs Nov 2026". Apni files aur instructions bhi jod sakte ho.'],
      ['Follow-up', 'Jawab ke neeche related questions aate hain; ek click mein topic ki gehraai mein jao.'],
      ['Discover', 'Trending news ka AI summary feed. Roz ke 10 minute GA ke liye kaam ka.']
    ],
    prompts: [
      ['Weekly current affairs', 'Pichhle 7 din ki India ki banking, economy aur RBI se judi top 15 news do. Har news ke liye: 1 line summary, exam ke liye important fact (number/name/date), aur source. Sirf official ya trusted news sites use karo.'],
      ['Fact verify', 'Ye statement sahi hai ya galat, official sources ke saath batao: "[statement]". Agar sources mein mismatch ho toh wo bhi batao.']
    ],
    tips: ['GA notes banate waqt har fact ke saamne source ka naam likho.', 'Sources mein sirf blogs dikhein toh sawal mein "official source" ya "pib.gov.in" jodo.'],
    avoid: ['Source khole bina sirf AI summary yaad mat karo.', 'Purani dates wale sources ko latest mat samjho; date check karo.'],
    task: 'Perplexity se is hafte ki 10 banking news nikalo, phir har ek ko uske source se verify karke Current Affairs Desk mein note karo.',
    links: [['Perplexity', 'https://www.perplexity.ai/']]
  },
  {
    id: 'notebooklm', part: 1, title: 'NotebookLM: apne notes ka personal AI tutor', tools: 'Google NotebookLM', time: 40,
    summary: 'Sirf aapke diye documents se jawab deta hai. Notes, audio podcast, quiz aur flashcards banata hai.',
    why: 'Students ke liye ye sabse powerful free AI tool hai. Aap apne PDF, notes, YouTube lectures aur websites daalo, aur NotebookLM sirf unhi se jawab deta hai, har jawab ke saath citation. Matlab hallucination ka risk bahut kam.',
    steps: [
      ['Notebook banao', 'notebooklm.google.com par Google account se login karo aur "New notebook" banao, jaise "IBPS Banking Awareness".'],
      ['Sources daalo', 'PDF, Google Docs/Slides, website link, YouTube link, copied text ya audio file add karo. Ek notebook mein kai sources daal sakte ho.'],
      ['Sawal poochho', 'Chat mein poochho; har jawab mein chhote number hote hain jo batate hain ki jaankari kis source ke kis hisse se aayi.']
    ],
    features: [
      ['Audio Overview', 'Aapke sources se do AI hosts ka podcast-style discussion banata hai. Travel ya walk karte waqt revision. Hindi samet kai bhashaon mein bana sakte ho.'],
      ['Video Overview', 'Sources se slides wala explainer video banata hai.'],
      ['Mind Map', 'Poore topic ka visual mind map, jisme kisi bhi node par click karke detail mil jaati hai.'],
      ['Study guide & briefing', 'Ek click mein study guide, FAQ, timeline ya briefing doc.'],
      ['Flashcards & quiz', 'Sources se flashcards aur quiz banwao, difficulty aur topic chun kar.'],
      ['Notes save', 'Achhe jawab ko "Save to note" karo; notes ko bhi source bana sakte ho.']
    ],
    prompts: [
      ['Exam focused summary', 'In sources se IBPS PO ke liye sabse important 20 facts nikalo jo MCQ mein aa sakte hain. Har fact ke saath citation do.'],
      ['Weak topic drill', 'Sources ke basis par mujhse ek-ek karke 10 MCQ poochho. Main jawab dunga, tum turant batana sahi ya galat aur kyun, source ke saath.'],
      ['Audio Overview custom', '(Audio Overview ke "Customize" box mein) Focus sirf exam ke important facts aur numbers par rakho, beginner ke liye simple bhasha mein, aur last mein 5 quick recap points bolo.']
    ],
    tips: ['Har subject ka alag notebook banao: Banking, Economy, Computer, English.', 'Monthly current affairs PDF daalkar Audio Overview banao aur 25x recall plan ke saath suno.'],
    avoid: ['Galat ya purane PDF daaloge toh jawab bhi waise hi aayenge; source quality check karo.'],
    task: 'Ek "Banking Awareness" notebook banao, 2-3 trusted sources daalo, aur ek Audio Overview + 10 flashcards banao.',
    links: [['NotebookLM', 'https://notebooklm.google.com/']]
  },
  {
    id: 'image-ai', part: 2, title: 'Image AI: design aur visuals', tools: 'Canva Magic Studio · ChatGPT Images · Gemini · Midjourney · Adobe Firefly · Ideogram', time: 45,
    summary: 'Text se image, photo editing aur design. Aapke Canva track ke saath seedha judta hai.',
    why: 'Social media aur design ke kaam mein AI images, background removal aur magic edit se ghanton ka kaam minutes mein hota hai. Lekin achha designer wahi hai jo AI ko direction de sake aur final output ko sudhar sake.',
    steps: [
      ['Image prompt formula', 'Subject + action + setting + style + lighting + camera/angle + colors + aspect ratio. Jaise: "Ek Indian student desk par padh raha hai, subah ki dhoop, flat illustration style, pastel colors, 4:5 ratio."'],
      ['Tool chuno', 'Canva (design + AI ek jagah), ChatGPT/Gemini (chat mein image banana aur edit), Midjourney (artistic high quality, paid), Adobe Firefly (commercial use ke liye safer), Ideogram (image mein text/typography achha).'],
      ['Iterate', 'Pehli image se perfect nahi hoga. Ek-ek cheez badlo: "background simple karo", "text bada karo", "colors brand palette #45375e jaise karo."']
    ],
    features: [
      ['Canva Magic Media', 'Text se image ya graphic seedha design mein.'],
      ['Canva Magic Edit / Eraser', 'Photo mein koi object badlo ya hatao, bas brush se mark karke likho.'],
      ['Canva Magic Expand & BG Remover', 'Photo ko bada karo (extra background AI bharta hai) ya background ek click mein hatao.'],
      ['Canva Magic Write & Design', 'Caption/copy likhwao ya prompt se poora template draft banwao, phir khud sudharo.'],
      ['ChatGPT / Gemini image edit', 'Apni photo upload karke bolo "isko poster style mein badlo" ya "background office ka karo". Character consistency ke liye same image reference do.'],
      ['Midjourney', 'Web app par prompt likho; style references aur variations se artistic, high-detail images. Paid subscription chahiye.'],
      ['Adobe Firefly', 'Generative fill, text effects aur commercially safer images; Photoshop/Express ke saath.'],
      ['Ideogram', 'Poster, logo concepts aur jahan image ke andar saaf text chahiye.']
    ],
    prompts: [
      ['Study post visual', 'Ek square (1:1) Instagram post ka illustration banao: ek Indian aspirant raat ko desk lamp ki roshni mein padh raha hai, calm aur focused mood, flat vector style, soft purple aur cream colors, upar headline ke liye khaali jagah chhodo. Koi text image mein mat daalo.'],
      ['Brand board ideas', 'Ek neighborhood bakery ke liye 3 alag brand moodboard ideas do: har ek mein 3 hex colors, 2 font suggestions, photo style aur ek image prompt jo main Canva Magic Media mein use kar sakun.'],
      ['Thumbnail A/B', 'YouTube thumbnail ke liye 2 versions ka prompt do (16:9): topic "IBPS PO 8 Month Strategy". Version A: face + bold text space. Version B: sirf bold typography + icon. Dono ka reason bhi batao.']
    ],
    tips: ['Text hamesha Canva mein khud likho; AI image mein text aksar galat spelling deta hai.', 'Apni brand palette ke hex codes prompt mein daalo.', 'Ek image ke 4 variations banao aur best chuno.'],
    avoid: ['Kisi real insaan ki fake photo, celebrity ya logo copy mat banao.', 'Client work mein AI image use kiya toh client ko batao aur tool ki usage terms check karo.'],
    task: 'Is mahine ke Canva sprint ke ek project ka visual AI se banao, phir Canva mein headline, brand colors aur layout khud lagakar final post banao.',
    links: [['Canva', 'https://www.canva.com/'], ['Adobe Firefly', 'https://firefly.adobe.com/'], ['Ideogram', 'https://ideogram.ai/'], ['Midjourney', 'https://www.midjourney.com/']]
  },
  {
    id: 'video-voice-ai', part: 2, title: 'Video, voice aur music AI', tools: 'CapCut · Runway · Google Veo · Sora · ElevenLabs · Descript · Suno', time: 40,
    summary: 'Reels, short videos, voiceover, captions aur background music AI se.',
    why: 'Short video aaj social media ka sabse bada format hai. AI tools auto-caption, script, voiceover, text-to-video aur editing ko bahut aasaan bana dete hain. Social Media Management track ke liye ye zaroori skill hai.',
    steps: [
      ['Script pehle', 'ChatGPT/Gemini/Claude se 15-30 second ka script lo: hook (3 sec) + 3 points + CTA. Shot list bhi banwao.'],
      ['Footage ya AI video', 'Apna phone footage best hai. Jahan B-roll chahiye wahan text-to-video tools (Veo, Sora, Runway) se chhote clips bana sakte ho.'],
      ['Edit + captions', 'CapCut mein auto captions, background remove, templates aur beat sync. Descript mein video ko text ki tarah edit karo: transcript se shabd kaato, video kat jaata hai.'],
      ['Voice + music', 'ElevenLabs se natural voiceover (apni hi awaaz clone karni ho toh sirf apni, consent ke saath). Suno jaise tools se background music; usage rights check karo.']
    ],
    features: [
      ['CapCut', 'Auto captions, AI script to video, background removal, noise reduce, templates. Reels ke liye fastest.'],
      ['Runway', 'Text/image to video, object remove, slow motion, green screen. Creative edits ke liye.'],
      ['Google Veo / Flow', 'Text se cinematic short clips, sound ke saath. Gemini ya Google ke tools se access.'],
      ['OpenAI Sora', 'Text ya image se short video clips aur remix.'],
      ['ElevenLabs', 'Text to speech, kai bhashayein (Hindi samet), dubbing aur sound effects.'],
      ['Descript', 'Podcast/video editing transcript se, filler words ("umm") auto remove.'],
      ['HeyGen / Synthesia', 'AI avatar explainer videos; training ya course content ke liye.']
    ],
    prompts: [
      ['Reel script', '15 second ki Instagram Reel ka script likho, topic: "Roz 30 minute mein Canva seekhne ka tarika". Format: table with columns: second, visual/shot, on-screen text, voiceover. Pehle 2 second mein strong hook ho. Last mein save karne ka CTA.'],
      ['Text-to-video prompt', 'Cinematic 8-second shot: subah ki roshni mein ek library ka desk, khuli kitaab ke panne hawa se palat rahe hain, slow dolly-in camera, warm tones, shallow depth of field, koi text nahi.'],
      ['Caption + hashtags', 'Is reel script ke liye 3 caption options do (curious, motivating, practical tone), har ek 2 line ka, aur 8 relevant niche hashtags. Koi fake claim nahi.']
    ],
    tips: ['Sound off par bhi samajh aaye isliye captions hamesha lagao.', 'AI video clips ko apne real footage ke saath mix karo; poora AI video aksar nakli lagta hai.'],
    avoid: ['Kisi ki awaaz ya chehre ka bina permission deepfake mat banao; ye galat aur kai jagah gair-kaanooni hai.', 'Copyrighted music bina license mat lagao.', 'AI-generated realistic content ho toh platform ke rules ke hisaab se label karo.'],
    task: 'Is hafte ke Social Media sprint ke liye AI se reel script + shot list banao aur CapCut mein auto captions ke saath 15 second ka video edit karo.',
    links: [['CapCut', 'https://www.capcut.com/'], ['Runway', 'https://runwayml.com/'], ['ElevenLabs', 'https://elevenlabs.io/']]
  },
  {
    id: 'productivity-ai', part: 2, title: 'Slides, notes aur writing AI', tools: 'Gamma · Napkin AI · Notion AI · Grammarly · QuillBot · DeepL', time: 30,
    summary: 'Presentation, diagrams, notes aur English writing ko tez aur behtar banao.',
    why: 'Presentation banane, notes organize karne aur English sudharne mein bahut time jaata hai. Ye tools kaam ko minutes mein karte hain, aur English tools aapki descriptive writing bhi improve karte hain.',
    steps: [
      ['Gamma se slides', 'gamma.app par topic ya outline do; ye poori presentation, document ya webpage design ke saath banata hai. Phir theme aur content edit karo.'],
      ['Napkin se diagrams', 'Apna text paste karo; Napkin usse flowchart, comparison, timeline jaise visuals banata hai. Notes aur posts ke liye.'],
      ['Notion AI', 'Notion pages mein summary, action items, table aur Q&A. Study tracker ya client workspace ke liye.'],
      ['Grammarly / QuillBot', 'Grammar, clarity aur tone check. QuillBot paraphrase aur summarizer deta hai.']
    ],
    features: [
      ['Gamma', 'Prompt se slides, one-click redesign, export to PPT/PDF. Client pitch aur portfolio case study ke liye.'],
      ['Napkin AI', 'Text se diagrams; style aur colors badal sakte ho, export PNG/SVG.'],
      ['Notion AI', 'Notes se summary, database auto-fill, meeting notes.'],
      ['Grammarly', 'Grammar, punctuation, tone detector, rewrite suggestions; browser extension har website par.'],
      ['QuillBot', 'Paraphraser (alag modes), grammar checker, summarizer.'],
      ['DeepL / Google Translate', 'Hindi-English translation natural tarike se; English editorial ka mushkil paragraph samajhne ke liye.'],
      ['Docs "Help me write"', 'Google Docs/Gmail mein built-in AI se draft aur rewrite.']
    ],
    prompts: [
      ['Gamma deck', '8 slides ki presentation: "UPI ne India ki banking kaise badli". Slides: intro, history, growth numbers (placeholder, main khud bharunga), benefits, challenges, security tips, future, conclusion. Simple language, har slide par max 4 bullets.'],
      ['English improver', 'Neeche mera paragraph hai. Grammar galtiyan theek karo, phir har galti ki list do (galat → sahi → rule). Mera style aur meaning same rakho.\n\n[paragraph]']
    ],
    tips: ['Grammarly suggestions ko andha accept mat karo; har suggestion ka reason padho, tabhi English sudhregi.', 'Gamma se bani slides mein numbers khud verify karke daalo.'],
    avoid: ['Paraphrase tool se kisi aur ka content copy karke apna mat batao.', 'Exam ke descriptive mein AI nahi hoga; practice khud likhkar karo, AI sirf checker hai.'],
    task: 'Ek descriptive essay khud likho, Grammarly/AI se galtiyan nikalo, aur unki list Error notebook mein daalo.',
    links: [['Gamma', 'https://gamma.app/'], ['Napkin AI', 'https://www.napkin.ai/'], ['Grammarly', 'https://www.grammarly.com/'], ['QuillBot', 'https://quillbot.com/'], ['DeepL', 'https://www.deepl.com/']]
  },
  {
    id: 'coding-ai', part: 3, title: 'Coding AI: bina expert bane app aur website', tools: 'GitHub Copilot · Cursor · Claude Code · Google AI Studio · Replit', time: 40,
    summary: 'AI ke saath code likhna, website banana aur chhote tools banana.',
    why: 'Aaj "vibe coding" se non-coders bhi chhoti websites, portfolio aur tools bana rahe hain. Aapka ye planner bhi AI ki madad se bana hai. Thodi coding samajh + AI = bahut badi skill, khaaskar freelancing aur portfolio ke liye.',
    steps: [
      ['Chat se shuru', 'ChatGPT/Claude/Gemini mein bolo: "Ek simple HTML page banao jo mera portfolio dikhaye." Code copy karke browser mein kholo.'],
      ['Browser builders', 'Google AI Studio, Replit jaise tools mein prompt se app banao aur turant preview dekho.'],
      ['Code editors', 'GitHub Copilot (VS Code mein suggestions + chat), Cursor (AI-first editor), Claude Code (terminal/IDE mein AI agent jo poore project par kaam karta hai).'],
      ['Deploy', 'Bani hui website ko Netlify jaise platform par free mein live karo aur link portfolio mein lagao.']
    ],
    features: [
      ['Explain code', 'Kisi bhi code ko paste karke "line-by-line Hinglish mein samjhao" bolo.'],
      ['Debug', 'Error message paste karo; AI reason aur fix batata hai.'],
      ['Agent mode', 'Cursor/Copilot/Claude Code mein AI kai files padhkar khud changes kar sakta hai; aap review karke accept karo.'],
      ['Excel & Sheets formulas', 'Coding ka sabse easy start: AI se formula aur Google Apps Script banwao.'],
      ['Prototype', 'Quiz app, timer, flashcard tool jaise chhote projects 1 din mein.']
    ],
    prompts: [
      ['Portfolio page', 'Ek single-file HTML + CSS portfolio page banao (mobile friendly): naam, 1 line intro, 3 project cards (title, image placeholder, short description), contact section. Soft purple theme. Code ke baad batao ki ise kaise kholun aur edit karun.'],
      ['Code tutor', 'Mujhe JavaScript ka bilkul basic samjhao jaise main beginner hoon. Roz 20 minute ka 7 din ka plan do; har din ek chhota project jo browser mein chale.']
    ],
    tips: ['AI ka code chalane se pehle samjho ki wo kya karta hai.', 'Chhote steps mein maango: pehle layout, phir style, phir features.'],
    avoid: ['API keys ya passwords kabhi code ke saath chat mein paste mat karo.', 'Unknown code ko apne computer par admin rights se mat chalao.'],
    task: 'AI se apna ek simple portfolio page banwao jisme Canva sprint ke 3 projects dikhein.',
    links: [['GitHub Copilot', 'https://github.com/features/copilot'], ['Cursor', 'https://cursor.com/'], ['Google AI Studio', 'https://aistudio.google.com/']]
  },
  {
    id: 'automation-ai', part: 3, title: 'AI agents aur automation', tools: 'Zapier · Make · n8n · ChatGPT agent · Scheduled tasks', time: 30,
    summary: 'Repeat hone wale kaam AI aur automation ko do, aap sirf check karo.',
    why: 'Roz ek hi kaam baar-baar karna (news collect karna, post schedule karna, form responses ko sheet mein daalna) time barbaad karta hai. Automation tools aur AI agents ye kaam aapke liye kar sakte hain. Social media management aur freelancing mein ye skill clients ko bahut pasand aati hai.',
    steps: [
      ['Kaam pehchaano', 'Ek hafta note karo kaunsa kaam roz repeat hota hai. Wahi automation ka candidate hai.'],
      ['Trigger → Action', 'Har automation mein ek trigger (jaise "naya form response aaya") aur ek ya zyada actions (jaise "Google Sheet mein row jodo, AI se reply draft karo, email bhejo") hote hain.'],
      ['Tool chuno', 'Zapier (sabse aasaan), Make (visual flows, zyada control), n8n (open-source, advanced).'],
      ['AI agents', 'Kuch AI assistants mein agent mode hota hai jo website par khud clicks, research aur forms jaisa kaam karta hai. Har zaroori step par aapse permission leta hai.']
    ],
    features: [
      ['Scheduled tasks', 'Kuch assistants mein "roz subah 7 baje mujhe 5 banking news bhejo" jaise reminders/tasks set kar sakte ho.'],
      ['Form → Sheet → AI', 'Client enquiry form aaye toh AI se category aur reply draft, sheet mein save.'],
      ['Content pipeline', 'Calendar sheet mein naya idea → AI caption draft → approval ke liye email.'],
      ['RSS digest', 'News sites ke RSS se roz ka digest, AI se summary.']
    ],
    prompts: [
      ['Automation planner', 'Main ek social media manager hoon. Mere repeat hone wale kaam: [list]. Har kaam ke liye batao: kya automate ho sakta hai, kaunsa tool (Zapier/Make/n8n) best hai, trigger aur actions kya honge, aur kahan insaan ka approval zaroori hai. Table mein do.'],
      ['Daily digest', 'Roz subah ke liye ek prompt likho jo mujhe RBI, SEBI aur banking sector ki pichhle 24 ghante ki 5 news de, har ek 1 line mein, source ke saath.']
    ],
    tips: ['Pehle manual process ko likh lo, phir automate karo.', 'Har automation mein "human approval" step rakho jahan public post ya client ko message jaata ho.'],
    avoid: ['Bina review AI ko client ke naam par post ya reply mat karne do.', 'Bank, payment ya personal accounts ka access AI agent ko mat do.'],
    task: 'Ek chhota automation design karo (kaagaz par bhi chalega): trigger, 3 actions aur 1 approval step.',
    links: [['Zapier', 'https://zapier.com/'], ['Make', 'https://www.make.com/'], ['n8n', 'https://n8n.io/']]
  },
  {
    id: 'ai-ibps', part: 4, title: 'AI se IBPS PO ki smart taiyari', tools: 'ChatGPT · Gemini · NotebookLM · Perplexity · Claude', time: 40,
    summary: 'Har section ke liye ready workflows: Quant, Reasoning, English, GA, Descriptive aur Interview.',
    why: 'AI aapka 24x7 tutor, doubt solver aur examiner ban sakta hai. Lekin exam aapko dena hai, AI ko nahi. Rule simple hai: pehle khud try karo, phir AI se check/samjho. AI shortcut nahi, multiplier hai.',
    steps: [
      ['Quant', 'Sawal khud solve karo. Atke toh photo daalkar "sirf pehla hint do" bolo, poora solution nahi. Phir short trick aur 5 similar sawal maango.'],
      ['Reasoning', 'Puzzle ka diagram khud banao. Galat hua toh AI se step-wise elimination samjho. AI se naye puzzles banwao, lekin unka answer ek baar khud check karo (AI puzzles mein galti kar sakta hai).'],
      ['English', 'Editorial ka summary pehle khud likho, phir AI se compare karo. Vocab ke mnemonics aur apne sentence check karwao. Cloze test aur para jumbles practice ke liye generate karwao.'],
      ['GA / Banking', 'Perplexity se weekly news + sources. NotebookLM mein monthly PDFs daalkar quiz aur audio. Har fact official site se verify.'],
      ['Descriptive', 'Timer lagakar haath se/typing se essay likho, phir AI examiner se rubric ke saath marks aur feedback lo.'],
      ['Interview', 'Voice mode mein mock interview. Apna DAF/bio-data jaisi details (sirf non-sensitive) dekar personalized sawal.']
    ],
    features: [
      ['Error notebook analysis', 'Apni galtiyon ki list paste karo; AI pattern batayega ki galti concept ki hai, silly hai ya time ki.'],
      ['Spaced repetition', 'Topic ke flashcards banwao aur 1-3-7-21 din par recall. Planner ka 25x recall system iske saath chalao.'],
      ['Weekly review', 'Har Sunday mock scores aur weak topics AI ko do; agle hafte ka focus plan lo.'],
      ['Language switch', 'Koi concept English mein samajh na aaye toh "Hindi mein samjhao" bolo.']
    ],
    prompts: [
      ['Hint only tutor', 'Main ye sawal solve kar raha hoon: [sawal]. Mujhe poora solution MAT do. Sirf ek chhota hint do. Main dobara try karunga. Agar main phir atka toh agla hint dena.'],
      ['Puzzle generator', 'IBPS PO Mains level ka ek floor-based puzzle banao: 8 log, 8 floors, 2 variables (naam + city), 8 clues. Pehle sirf puzzle aur 5 MCQ do. Answer key aur step-wise solution tab dena jab main "answer" likhun. Solution banane se pehle khud verify karo ki puzzle ka unique solution hai.'],
      ['Weekly coach', 'Ye mera is hafte ka data hai: [mock scores, section-wise accuracy, weak topics]. Ek strict lekin supportive coach ki tarah batao: 3 sabse badi problems, unka reason, aur agle 7 din ka day-wise plan (roz max 1.5 ghanta extra).']
    ],
    tips: ['AI se banaye MCQ ka answer key ek baar khud check karo.', 'Roz max 30-45 min AI use; baaki time khud practice.', 'Har AI session ke end mein ek line likho: "Aaj maine kya seekha."'],
    avoid: ['Poora solution turant dekhne ki aadat se exam mein speed aur logic kamzor hota hai.', 'AI ke bataye cut-off, vacancy ya exam date ko official notification ke bina sach mat maano.'],
    task: 'Aaj ke 3 galat sawalon par "Hint only tutor" prompt use karo aur dekho kitne aap hint se khud solve kar paaye.',
    links: [['IBPS official', 'https://www.ibps.in/'], ['RBI', 'https://www.rbi.org.in/'], ['PIB', 'https://pib.gov.in/']]
  },
  {
    id: 'ai-career', part: 4, title: 'AI + Canva + Social Media: earning skill', tools: 'Canva AI · ChatGPT · Gemini · CapCut · Gamma · Meta Business Suite', time: 40,
    summary: 'Aapke dono skill tracks ko AI ke saath jodkar ek professional content workflow.',
    why: 'Clients ko AI tools nahi, results chahiye: achhe posts, time par calendar, saaf reports. Jo designer/social media manager AI ko smartly use karta hai wo 3 guna tez kaam karta hai aur behtar quality deta hai. Ye chapter aapke Canva + Social Media practice ko AI se supercharge karta hai.',
    steps: [
      ['1. Research', 'Perplexity/ChatGPT se client ki industry, audience ke sawal aur competitors ke content types samjho.'],
      ['2. Strategy', 'AI se 3-4 content pillars, monthly theme aur posting frequency ka draft lo, phir khud filter karo.'],
      ['3. Calendar', '30 din ka calendar sheet mein: date, pillar, format, hook, caption draft, status.'],
      ['4. Create', 'AI se image/B-roll ideas, Canva mein brand kit ke saath final design. Captions AI draft + apni editing.'],
      ['5. Schedule & engage', 'Meta Business Suite ya Canva Content Planner se schedule. Comments ke reply templates AI se, lekin har reply personalize karke.'],
      ['6. Report', 'Insights ka data AI ko do; trends, best post aur agla test nikalo. Gamma se client report.']
    ],
    features: [
      ['Brand voice doc', 'AI se client ke liye "brand voice guide" banao: tone, do/don\'t, sample lines. Har caption isi se check karo.'],
      ['Repurpose', 'Ek carousel ko reel script, story aur LinkedIn post mein badlo.'],
      ['Hook bank', 'Har niche ke 50 hooks ka bank; A/B test ke liye.'],
      ['Reply templates', 'FAQ, complaint aur praise ke reply drafts; facts aur promises insaan check kare.'],
      ['Proposal', 'Gamma/Canva se pitch deck, AI se scope aur pricing structure ka draft (final number khud tay karo).']
    ],
    prompts: [
      ['Content calendar', 'Tum ek senior social media strategist ho. Client: [business type, city, audience]. Goal: [enquiries / followers / footfall]. 30 din ka Instagram calendar table mein do: date, pillar, format (reel/carousel/static/story), hook, caption idea, CTA. Har hafte 1 reel test idea ho. Koi fake offer ya claim nahi.'],
      ['Caption polish', 'Ye mera caption draft hai: [caption]. Brand voice: [friendly, local, helpful]. 3 improved versions do: short (1 line), medium (3 line), story-style. Har version mein ek clear CTA ho.'],
      ['Insights report', 'Ye mere 10 posts ka data hai: [reach, likes, saves, shares, comments]. Har post ka save rate (saves/reach x 100) nikalo, top 3 aur bottom 3 batao, possible reason (guess label karke), aur agle hafte ke liye 2 testable ideas do.']
    ],
    tips: ['AI draft ko hamesha apni local language, client ki boli aur real details se human banao.', 'Portfolio mein likho ki kahan AI use kiya aur aapka role kya tha; ye honesty clients ko pasand hai.'],
    avoid: ['Client ka data ya customer details public AI tools mein bina permission mat daalo.', 'AI se fake reviews, fake testimonials ya nakli followers kabhi mat banao.'],
    task: 'Apne current Canva/Social sprint ke project ke liye AI se 7 din ka calendar draft banwao aur use khud edit karke final karo.',
    links: [['Canva', 'https://www.canva.com/'], ['Meta Business Suite', 'https://business.facebook.com/']]
  },
  {
    id: 'ai-safety', part: 4, title: 'AI safety, privacy aur fact-checking', tools: 'Har AI tool par lagu', time: 25,
    summary: 'AI ko safe, honest aur responsible tarike se use karne ke rules.',
    why: 'AI jitna powerful hai, utna hi risk bhi: fake news, deepfakes, privacy leak, aur dimaag ka aalsi ho jaana. Bank officer banne wale insaan ke liye data privacy aur fraud awareness bahut zaroori hai; ye interview mein bhi poocha jaata hai.',
    steps: [
      ['Privacy rule', 'Aadhaar, PAN, bank account, OTP, passwords, medical ya kisi aur ki private jaankari kabhi AI chat mein mat daalo.'],
      ['3-source rule', 'Important fact (exam, health, paisa, law) ko kam se kam 1 official aur 2 trusted sources se verify karo.'],
      ['Deepfake pehchaano', 'Ajeeb aankhein/haath, lip-sync mismatch, unnatural awaaz, sensational message aur "turant paisa bhejo" wali urgency. Shak ho toh official channel par call karke confirm karo.'],
      ['Brain first', 'Pehle khud socho, phir AI. Har din kuch kaam bina AI ke karo taaki aapki thinking aur speed bani rahe.']
    ],
    features: [
      ['Settings check', 'Har tool mein chat history, memory aur training data settings dekho aur apne hisaab se set karo.'],
      ['Temporary / incognito chat', 'Sensitive (lekin non-private) sawal ke liye temporary chat use karo.'],
      ['Citations maango', '"Sources ke saath batao" likho aur sources khud kholkar padho.'],
      ['Bias check', 'AI se poochho: "Is topic par doosra point of view kya hai?" Ek-tarfa jawab se bacho.'],
      ['AI disclosure', 'Kaam mein AI ka bada role ho toh client, teacher ya employer ko honestly batao.']
    ],
    prompts: [
      ['Fact check mode', 'Is jawab mein jo bhi facts, numbers aur dates hain unhe list karo. Har ek ke saath batao: tum kitne confident ho (high/medium/low) aur use kahan verify kiya ja sakta hai.'],
      ['Scam check', 'Mujhe ye message mila hai: [message, personal details hata kar]. Kya ye scam ho sakta hai? Red flags batao aur mujhe kya karna chahiye (India ke official reporting channels ke saath).']
    ],
    tips: ['Cyber fraud ki shikayat ke liye India mein 1930 helpline aur cybercrime.gov.in yaad rakho.', 'AI se seekho, AI par depend mat ho.'],
    avoid: ['Kisi ki photo/awaaz se fake content banana ya share karna.', 'Exam ya assignment mein AI ka kaam apna batakar submit karna jahan allowed na ho.'],
    task: 'Apne har AI tool ki privacy/data settings kholo aur check karo ki history, memory aur training ke options kaise set hain.',
    links: [['Cyber Crime Portal', 'https://cybercrime.gov.in/']]
  },
  {
    id: 'ai-system', part: 4, title: 'Final chapter: apna Smart AI System banao', tools: 'Aapka personal AI toolkit', time: 30,
    summary: 'Saare tools ko ek daily aur weekly system mein jodna, taaki AI roz aapka time bachaye.',
    why: 'Bahut saare tools seekhna kaafi nahi; asli fayda tab hai jab ek simple system ho: kaunsa kaam, kaunsa AI, kitna time. Is chapter ke end tak aapka apna AI toolkit, prompt library aur routine ready hoga.',
    steps: [
      ['Toolkit chuno (max 4)', 'Ek main assistant (ChatGPT ya Gemini ya Claude), ek research tool (Perplexity), ek study tool (NotebookLM), ek create tool (Canva AI). Bas. Zyada tools = zyada confusion.'],
      ['Prompt library', 'Is course ke best prompts ek Google Doc/Notes mein copy karo, category-wise: Study, GA, English, Design, Social, Career.'],
      ['Daily routine (30-45 min)', 'Subah: Perplexity se 10 min news. Padhai ke beech: doubts ke liye hint-only tutor. Shaam: NotebookLM quiz 10 min + skill sprint mein AI draft 15 min.'],
      ['Weekly review (Sunday)', 'Mock data + error notebook AI ko do, agle hafte ka plan lo. Ek naya AI feature try karo aur note karo.'],
      ['Monthly upgrade', 'Har mahine dekho kaunsa tool naya feature laaya. AI bahut tez badalta hai; seekhte rehna hi asli skill hai.']
    ],
    features: [
      ['Kaam → Tool map', 'Doubt: ChatGPT/Gemini. Facts/news: Perplexity. Apne notes se padhai: NotebookLM. Lamba PDF/likhawat: Claude. Office/Excel: Copilot. Design: Canva AI. Video: CapCut.'],
      ['Portfolio proof', 'Har mahine ek "AI-assisted project" portfolio mein: kya problem, kaunsa AI, aapne kya decide kiya, result.'],
      ['Skill certificate', 'Google, Microsoft, Canva jaise companies free AI courses aur certificates dete hain; resume ke liye useful.']
    ],
    prompts: [
      ['Personal system', 'Main IBPS PO aspirant hoon aur saath mein Canva + Social Media seekh raha hoon. Roz mere paas AI ke liye 45 minute hain. Mere tools: [list]. Mere liye ek daily aur weekly AI routine table mein banao, har slot mein exact kaam, tool aur ready prompt ke saath.'],
      ['Monthly reflection', 'Is mahine maine AI se ye kaam kiye: [list]. Batao kahan maine time bachaya, kahan zyada depend hua, aur agle mahine ke liye 3 smart improvements.']
    ],
    tips: ['System simple rakho, tabhi roz chalega.', 'Har hafte 1 naya prompt ya feature, bas.'],
    avoid: ['Roz naye tools ke peeche bhaagna; depth breadth se zyada zaroori hai.'],
    task: 'Apna 4-tool toolkit chuno, 10 best prompts ki library banao aur kal se daily AI routine follow karo.',
    links: []
  }
];
