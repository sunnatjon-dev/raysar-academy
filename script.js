// =========================================================
// Raysar Academy — saytni "jonlantiradigan" kod
// =========================================================
document.documentElement.classList.add("js");

const $ = (id) => document.getElementById(id);
const harakatKam = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Telegram manzili ma'lum bo'lsa — shu yerga yozing (masalan "raysar_academy"), shunda Telegram tugmasi paydo bo'ladi
const TELEGRAM = "ashuroff";
const TELEFON = "+998998800921";


// ---------- 1. Sovg'a: konvert → maktub → konfetti ----------
const sovga = $("sovga");
const konvert = $("konvert");
const maktub = $("maktub");

// Maktub ochiq turganda orqadagi sahifa "uxlab" turadi: aylanmaydi va Tab bilan unga o'tib bo'lmaydi
const orqaQism = document.querySelectorAll(".tepa, main, .past");
function orqaniUxlat(uxlasin) {
  document.body.style.overflow = uxlasin ? "hidden" : "";
  orqaQism.forEach((el) => (el.inert = uxlasin));
}

function sovganiYop() {
  sovga.classList.add("yopiq");
  orqaniUxlat(false);
  konfetti();
}
function sovganiOch() {
  konvert.hidden = false;
  maktub.hidden = true;
  sovga.classList.remove("yopiq");
  orqaniUxlat(true);
  $("konvert-och").focus();
}

$("konvert-och").addEventListener("click", () => {
  konvert.hidden = true;
  maktub.hidden = false;
  konfetti(60);
  $("saytga-kir").focus();
});
$("saytga-kir").addEventListener("click", sovganiYop);
$("sovga-yop").addEventListener("click", sovganiYop);
$("maktubni-qayta").addEventListener("click", sovganiOch);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !sovga.classList.contains("yopiq")) sovganiYop();
});
orqaniUxlat(true);              // sayt ochilganda maktub ko'rinib turadi
$("konvert-och").focus();


// ---------- 2. Konfetti ----------
const kanvas = $("konfetti");
const ctx = kanvas.getContext("2d");
let zarralar = [];
let konfettiYuryapti = false;
const RANGLAR = ["#2563eb", "#fbbf24", "#fb7185", "#10b981", "#a78bfa", "#ffffff"];

function konfetti(soni = 160) {
  if (harakatKam) return;
  const dpr = window.devicePixelRatio || 1;
  kanvas.width = innerWidth * dpr;
  kanvas.height = innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  for (let i = 0; i < soni; i++) {
    zarralar.push({
      x: innerWidth / 2 + (Math.random() - 0.5) * innerWidth * 0.4,
      y: innerHeight * 0.55,
      vx: (Math.random() - 0.5) * 14,
      vy: -Math.random() * 16 - 6,
      o: Math.random() * 8 + 5,
      burchak: Math.random() * Math.PI,
      aylanish: (Math.random() - 0.5) * 0.3,
      rang: RANGLAR[(Math.random() * RANGLAR.length) | 0],
      umr: 0,
    });
  }
  if (!konfettiYuryapti) { konfettiYuryapti = true; requestAnimationFrame(konfettiKadr); }
}

function konfettiKadr() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  zarralar.forEach((z) => {
    z.vy += 0.35; z.vx *= 0.99;
    z.x += z.vx; z.y += z.vy;
    z.burchak += z.aylanish; z.umr++;
    ctx.save();
    ctx.translate(z.x, z.y);
    ctx.rotate(z.burchak);
    ctx.fillStyle = z.rang;
    ctx.fillRect(-z.o / 2, -z.o / 4, z.o, z.o / 2);
    ctx.restore();
  });
  zarralar = zarralar.filter((z) => z.y < innerHeight + 40 && z.umr < 400);
  if (zarralar.length) requestAnimationFrame(konfettiKadr);
  else { konfettiYuryapti = false; ctx.clearRect(0, 0, innerWidth, innerHeight); }
}


// ---------- 3. Menyu (telefonda) va tepa chiziq ----------
const menyu = $("menyu");
const menyuTugma = $("menyu-tugma");
menyuTugma.addEventListener("click", () => {
  const ochiq = menyu.classList.toggle("ochiq");
  menyuTugma.setAttribute("aria-expanded", ochiq);
});
menyu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
  menyu.classList.remove("ochiq");
  menyuTugma.setAttribute("aria-expanded", "false");
}));
const tepa = $("tepa");
addEventListener("scroll", () => tepa.classList.toggle("surilgan", scrollY > 10), { passive: true });


// ---------- 4. Ekranga chiqqanda paydo bo'lish + raqamlarni sanash ----------
function sana(el) {
  const oxiri = Number(el.dataset.son);
  if (harakatKam) { el.textContent = oxiri; return; }
  const boshi = performance.now();
  const davom = 1400;
  const qadam = (hozir) => {
    const t = Math.min(1, (hozir - boshi) / davom);
    el.textContent = Math.round(oxiri * (1 - Math.pow(1 - t, 3)));
    if (t < 1) requestAnimationFrame(qadam);
  };
  requestAnimationFrame(qadam);
}

const kuzatuvchi = new IntersectionObserver((yozuvlar) => {
  yozuvlar.forEach((y) => {
    if (!y.isIntersecting) return;
    y.target.classList.add("korindi");
    const son = y.target.querySelector("[data-son]");
    if (son) sana(son);
    kuzatuvchi.unobserve(y.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll(".paydo").forEach((el, i) => {
  el.style.transitionDelay = (i % 5) * 70 + "ms";
  kuzatuvchi.observe(el);
});


// ---------- 5. Guruh kartalari: bosilganda aylanadi ----------
document.querySelectorAll(".guruh").forEach((g) => {
  g.addEventListener("click", () => g.setAttribute("aria-pressed", g.getAttribute("aria-pressed") !== "true"));
});


// ---------- 6. Kun so'zi ----------
const SOZLAR = [
  ["Dream", "orzu", "Never stop dreaming."],
  ["Grateful", "minnatdor", "We are grateful to our teachers."],
  ["Progress", "o‘sish, rivojlanish", "Every day is a little progress."],
  ["Teacher", "ustoz, o‘qituvchi", "A good teacher changes lives."],
  ["Future", "kelajak", "English opens doors to the future."],
  ["Together", "birga, birgalikda", "Together we can do more."],
  ["Believe", "ishonmoq", "Believe in yourself!"],
  ["Knowledge", "bilim", "Knowledge is power."],
  ["Courage", "jasorat", "Speaking English takes courage."],
  ["Succeed", "muvaffaqiyatga erishmoq", "If you practise, you will succeed."],
  ["Friendly", "do‘stona, samimiy", "Our classes are friendly."],
  ["Practice", "mashq", "Practice makes perfect."],
];
let sozJoy = Math.floor(Date.now() / 86400000) % SOZLAR.length;   // har kuni boshqa so'z

function sozniYoz() {
  const [en, uz, misol] = SOZLAR[sozJoy];
  $("soz-en").textContent = en;
  $("soz-uz").textContent = "— " + uz;
  $("soz-misol").textContent = "“" + misol + "”";
}
$("soz-yangi").addEventListener("click", () => { sozJoy = (sozJoy + 1) % SOZLAR.length; sozniYoz(); });
sozniYoz();


// ---------- 7. Cheksiz o'yin: "Ingliz tili zinapoyasi" ----------
// Qoidalar:
//   • Har bir to'g'ri javob — +1 ball, keyingi savol qiyinroq va vaqt qisqaroq.
//   • Har 4 ta to'g'ri javobda daraja oshadi: A1 → A2 → B1 → B2 → C1 → C2.
//   • Bitta xato yoki vaqt tugasa — o'yin BOSHIDAN boshlanadi.
//   • Eng yaxshi natija (rekord) brauzer xotirasida saqlanadi.
const DARAJALAR = ["A1 · Starter", "A2 · Elementary", "B1 · Intermediate", "B2 · Upper-Intermediate", "C1 · Advanced", "C2 · Master"];
const DARAJA_HAR = 4;            // nechta to'g'ri javobda daraja oshadi
const VAQT_BOSHI = 20;           // birinchi savolga beriladigan vaqt (soniya)
const VAQT_QADAM = 0.5;          // har to'g'ri javobda vaqt shuncha qisqaradi
const VAQT_ENG_KAM = 6;          // vaqt bundan kam bo'lmaydi

// Grammatika va iboralar: [savol, TO'G'RI javob, noto'g'ri, noto'g'ri, noto'g'ri] — javoblar o'yinda aralashtiriladi
const GRAMMATIKA = [
  [ // A1
    ["I ___ a student.", "am", "is", "are", "be"],
    ["She ___ my sister.", "is", "am", "are", "be"],
    ["They ___ from Uzbekistan.", "are", "is", "am", "be"],
    ["How ___ you?", "are", "is", "am", "do"],
    ["This is ___ apple.", "an", "a", "two", "these"],
    ["I have two ___.", "cats", "cat", "cates", "a cat"],
    ["Which word is a colour?", "red", "run", "read", "ride"],
    ["1 + 2 = ?", "three", "two", "four", "five"],
    ["“Good morning” qachon aytiladi?", "Ertalab", "Kechqurun", "Tunda", "Tushdan keyin"],
    ["“Mening ismim Ali” inglizchasi:", "My name is Ali.", "I name is Ali.", "My name Ali is.", "Me name is Ali."],
    ["“Child” so‘zining ko‘pligi:", "children", "childs", "childes", "childrens"],
    ["___ is your name?", "What", "Who", "Where", "How"],
    ["I ___ breakfast every morning.", "have", "has", "having", "am"],
    ["Which day comes after Monday?", "Tuesday", "Sunday", "Thursday", "Friday"],
  ],
  [ // A2
    ["She ___ to school every day.", "goes", "go", "going", "gone"],
    ["Look! He ___ football now.", "is playing", "plays", "play", "played"],
    ["There ___ many books on the table.", "are", "is", "be", "am"],
    ["I was born ___ 2010.", "in", "on", "at", "to"],
    ["The lesson starts ___ 9 o’clock.", "at", "in", "on", "by"],
    ["My birthday is ___ Monday.", "on", "in", "at", "to"],
    ["___ you like pizza?", "Do", "Does", "Are", "Is"],
    ["He doesn’t ___ coffee.", "drink", "drinks", "drinking", "drank"],
    ["Can you ___ English?", "speak", "speaks", "speaking", "to speak"],
    ["This bag isn’t yours. It’s ___.", "mine", "my", "me", "I"],
    ["Which question is correct?", "How old are you?", "How old you are?", "How many old are you?", "What old are you?"],
    ["“Mouse” so‘zining ko‘pligi:", "mice", "mouses", "meese", "mices"],
    ["I ___ to the cinema yesterday.", "went", "go", "goes", "going"],
    ["She can’t come because she ___ ill.", "is", "are", "be", "am"],
  ],
  [ // B1
    ["I ___ to London last year.", "went", "have gone", "go", "goes"],
    ["She has lived here ___ 2020.", "since", "for", "from", "during"],
    ["We have known each other ___ five years.", "for", "since", "during", "from"],
    ["This book is ___ than that one.", "more interesting", "interestinger", "most interesting", "more interestinger"],
    ["He is the ___ student in the class.", "tallest", "taller", "most tall", "more tall"],
    ["If it rains tomorrow, we ___ at home.", "will stay", "would stay", "stayed", "stays"],
    ["I’m looking forward ___ you.", "to seeing", "to see", "seeing", "for seeing"],
    ["“Buy” fe’lining o‘tgan zamon shakli:", "bought", "buyed", "brought", "boughted"],
    ["“Think” fe’lining o‘tgan zamon shakli:", "thought", "thinked", "thank", "taught"],
    ["While I ___ TV, the phone rang.", "was watching", "watched", "am watching", "have watched"],
    ["You ___ smoke here. It’s forbidden.", "mustn’t", "don’t have to", "needn’t", "can"],
    ["I’m not used to ___ up early.", "getting", "get", "got", "gets"],
    ["Have you ever ___ sushi?", "eaten", "ate", "eat", "eating"],
    ["I’ve ___ finished my homework.", "just", "yet", "ever", "since"],
  ],
  [ // B2
    ["If I ___ rich, I would travel the world.", "were", "am", "will be", "been"],
    ["The letter ___ yesterday.", "was sent", "sent", "has sent", "was send"],
    ["English ___ all over the world.", "is spoken", "speaks", "is speaking", "spoken"],
    ["If I had studied, I ___ the exam.", "would have passed", "would pass", "will pass", "passed"],
    ["She said that she ___ tired.", "was", "is being", "will", "be"],
    ["I wish I ___ speak French.", "could", "can", "will", "would can"],
    ["It’s dark. Please turn ___ the light.", "on", "off", "up", "in"],
    ["I gave ___ smoking last year.", "up", "in", "out", "off"],
    ["My grandmother looked ___ me when I was ill.", "after", "for", "up", "into"],
    ["He made me ___ the dishes.", "wash", "to wash", "washing", "washed"],
    ["The film was so ___ that I fell asleep.", "boring", "bored", "bore", "boringly"],
    ["Neither Ali ___ Vali came to the party.", "nor", "or", "and", "but"],
    ["By the time we arrived, the film ___.", "had already started", "already starts", "has already start", "was start"],
    ["I’d like you ___ me.", "to help", "help", "helping", "helped"],
  ],
  [ // C1
    ["Hardly ___ arrived when it started to rain.", "had we", "we had", "did we", "we have"],
    ["It’s high time we ___.", "left", "leave", "will leave", "are leaving"],
    ["I’d rather you ___ tell anyone.", "didn’t", "don’t", "won’t", "not"],
    ["Not only ___ late, but he also forgot his books.", "was he", "he was", "did he", "he did"],
    ["If he ___ harder at school, he would be a doctor now.", "had studied", "studied", "has studied", "would study"],
    ["The more you practise, ___ you become.", "the better", "better", "the best", "more better"],
    ["He denied ___ the window.", "breaking", "to break", "break", "broke"],
    ["She is said ___ very rich.", "to be", "being", "be", "that she is"],
    ["Despite ___ tired, she finished the project.", "being", "be", "she was", "to be"],
    ["I regret ___ you that your application was rejected.", "to inform", "informing", "inform", "informed"],
    ["“Break the ice” iborasining ma’nosi:", "tanishuvdagi noqulaylikni yo‘qotmoq", "muzni sindirmoq", "janjal boshlamoq", "sovuq qotmoq"],
    ["“A piece of cake” iborasining ma’nosi:", "juda oson ish", "bir bo‘lak tort", "juda qimmat narsa", "shirinlik"],
    ["“Hit the books” iborasining ma’nosi:", "astoydil o‘qimoq", "kitoblarni urmoq", "kitob sotmoq", "kitob yozmoq"],
    ["“Under the weather” iborasining ma’nosi:", "betob, o‘zini yomon his qilmoq", "yomg‘ir ostida qolmoq", "ob-havoni kuzatmoq", "juda xursand bo‘lmoq"],
  ],
  [ // C2
    ["Little ___ that the surprise was for her.", "did she know", "she knew", "she did know", "knew she"],
    ["Were I you, I ___ accept the offer.", "would", "will", "had", "have"],
    ["No sooner had he left ___ the phone rang.", "than", "then", "when", "that"],
    ["Only after the meeting ___ the truth.", "did I learn", "I learned", "I did learn", "learned I"],
    ["Seldom ___ such a beautiful sunset.", "have I seen", "I have seen", "I saw", "did I saw"],
    ["So difficult ___ that nobody passed.", "was the exam", "the exam was", "did the exam", "the exam did"],
    ["Which sentence is correct?", "Had I known, I would have helped.", "If I would have known, I helped.", "Had I knew, I would help.", "If I knew, I would have help."],
    ["“Ubiquitous” so‘zining sinonimi:", "omnipresent", "rare", "ancient", "fragile"],
    ["“Ephemeral” so‘zining sinonimi:", "short-lived", "eternal", "heavy", "colourful"],
    ["“Benevolent” so‘zining antonimi:", "malevolent", "generous", "kind", "friendly"],
    ["“Bite the bullet” iborasining ma’nosi:", "noxush ishni jasorat bilan qilmoq", "o‘qni tishlamoq", "jim turmoq", "tez yugurmoq"],
    ["“Once in a blue moon” iborasining ma’nosi:", "juda kamdan-kam", "har oyda", "har kecha", "hech qachon"],
    ["“Cost an arm and a leg” iborasining ma’nosi:", "juda qimmatga tushmoq", "jarohat olmoq", "arzonga tushmoq", "ko‘p ishlamoq"],
    ["“Let the cat out of the bag” iborasining ma’nosi:", "sirni oshkor qilib qo‘ymoq", "mushukni qo‘yib yubormoq", "xaridni yashirmoq", "uyni tozalamoq"],
  ],
];

// So'zlar: [inglizcha, o'zbekcha] — har biridan ikki xil savol yasaladi (ma'nosi / inglizchasi)
const LUGAT = [
  [["apple", "olma"], ["book", "kitob"], ["dog", "it"], ["cat", "mushuk"], ["water", "suv"], ["house", "uy"], ["mother", "ona"], ["sun", "quyosh"],
   ["school", "maktab"], ["red", "qizil"], ["big", "katta"], ["small", "kichik"], ["friend", "do‘st"], ["bread", "non"], ["milk", "sut"], ["car", "mashina"]],
  [["weather", "ob-havo"], ["kitchen", "oshxona"], ["hungry", "och (qorni och)"], ["tired", "charchagan"], ["beautiful", "chiroyli"], ["expensive", "qimmat"],
   ["cheap", "arzon"], ["always", "doim"], ["never", "hech qachon"], ["yesterday", "kecha"], ["tomorrow", "ertaga"], ["library", "kutubxona"],
   ["answer", "javob"], ["question", "savol"], ["holiday", "bayram, ta’til"], ["neighbour", "qo‘shni"]],
  [["achieve", "erishmoq"], ["improve", "yaxshilamoq"], ["borrow", "qarzga olmoq"], ["lend", "qarzga bermoq"], ["decide", "qaror qilmoq"],
   ["opportunity", "imkoniyat"], ["experience", "tajriba"], ["environment", "atrof-muhit"], ["knowledge", "bilim"], ["advice", "maslahat"],
   ["honest", "rostgo‘y"], ["success", "muvaffaqiyat"], ["competition", "musobaqa"], ["prepare", "tayyorlamoq"], ["remember", "eslamoq"]],
  [["reliable", "ishonchli"], ["consequence", "oqibat"], ["enormous", "ulkan"], ["reluctant", "istamaydigan, ikkilangan"], ["persuade", "ko‘ndirmoq"],
   ["obvious", "ravshan, aniq"], ["require", "talab qilmoq"], ["significant", "muhim, sezilarli"], ["approach", "yondashuv"], ["appreciate", "qadrlamoq"],
   ["sufficient", "yetarli"], ["achievement", "yutuq"], ["generous", "saxiy"], ["anxious", "xavotirli"], ["thorough", "puxta, sinchkov"]],
  [["ambiguous", "ikki ma’noli, noaniq"], ["resilient", "chidamli, bardoshli"], ["inevitable", "muqarrar"], ["scrutinize", "sinchiklab tekshirmoq"],
   ["eloquent", "so‘zga chechan"], ["diligent", "tirishqoq"], ["compelling", "ishonarli"], ["mitigate", "yumshatmoq, kamaytirmoq"], ["profound", "chuqur"],
   ["feasible", "amalga oshirsa bo‘ladigan"], ["hinder", "to‘sqinlik qilmoq"], ["vivid", "yorqin, jonli"], ["abundant", "mo‘l-ko‘l"], ["meticulous", "o‘ta sinchkov"]],
  [["ubiquitous", "hamma joyda uchraydigan"], ["ephemeral", "o‘tkinchi, qisqa muddatli"], ["pragmatic", "amaliy, hayotiy"], ["candid", "ochiq, samimiy"],
   ["ostentatious", "ko‘z-ko‘z qiladigan"], ["tenacious", "qat’iyatli"], ["frugal", "tejamkor"], ["gregarious", "kirishimli"], ["serendipity", "kutilmagan omad"],
   ["obsolete", "eskirgan"], ["ambivalent", "ikkilanuvchi"], ["quintessential", "eng tipik, namunaviy"], ["capricious", "injiq"], ["lucid", "ravshan, tushunarli"]],
];

const aralashtir = (royxat) => {
  const a = [...royxat];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

// Shu darajadagi barcha savollar "kaliti": g = grammatika, m = so'z ma'nosi, i = inglizchasi
function kalitlar(d) {
  return [
    ...GRAMMATIKA[d].map((_, i) => `g${d}-${i}`),
    ...LUGAT[d].map((_, i) => `m${d}-${i}`),
    ...LUGAT[d].map((_, i) => `i${d}-${i}`),
  ];
}

// Kalitdan savol yasaymiz: { s: savol, togri: javob, javoblar: [aralashgan 4 ta] }
function savolYasa(kalit) {
  const [tur, d, i] = [kalit[0], ...kalit.slice(1).split("-").map(Number)];
  if (tur === "g") {
    const [s, togri, ...xato] = GRAMMATIKA[d][i];
    return { s, togri, javoblar: aralashtir([togri, ...xato]) };
  }
  const [en, uz] = LUGAT[d][i];
  const boshqalar = aralashtir(LUGAT[d].filter((_, k) => k !== i)).slice(0, 3);
  if (tur === "m") return { s: `“${en}” so‘zining ma’nosi:`, togri: uz, javoblar: aralashtir([uz, ...boshqalar.map((x) => x[1])]) };
  return { s: `“${uz}” inglizchasi qaysi?`, togri: en, javoblar: aralashtir([en, ...boshqalar.map((x) => x[0])]) };
}

const oyin = { taymer: 0, ball: 0, daraja: 0, ishlatilgan: new Set(), savol: null, tugash: 0, kadr: 0, javobKutyapti: false, sanoq: 0 };
const QAYTA_SONIYA = 5;   // xato/vaqt tugagach o'yin necha soniyadan keyin o'zi boshidan boshlanadi
let rekord = 0;
try { rekord = Number(localStorage.getItem("raysar-rekord")) || 0; } catch (e) {}

const darajaHisobla = (ball) => Math.min(DARAJALAR.length - 1, Math.floor(ball / DARAJA_HAR));
const vaqtHisobla = (ball) => Math.max(VAQT_ENG_KAM, VAQT_BOSHI - ball * VAQT_QADAM);

function tepaniYoz() {
  $("test-daraja").textContent = DARAJALAR[oyin.daraja];
  $("test-ball").textContent = `✅ ${oyin.ball}`;
  $("test-rekord").textContent = `🏆 ${rekord}`;
  [...$("zinapoya").children].forEach((li, i) => {
    li.classList.toggle("otildi", i < oyin.daraja);
    li.classList.toggle("hozir", i === oyin.daraja);
  });
}

function ekran(nomi) {   // "start" | "oyin" | "natija"
  $("test-start").hidden = nomi !== "start";
  $("test-oyin").hidden = nomi !== "oyin";
  $("test-natija").hidden = nomi !== "natija";
}

function sanoqniToxtat() {
  clearInterval(oyin.sanoq);
  oyin.sanoq = 0;
  $("natija-sanoq").textContent = "";
}

// O'yin ekrani ko'rinib turibdimi (foydalanuvchi boshqa joyga o'tib ketgan bo'lsa, o'zi qayta boshlamaymiz)
function oyinKorinyaptimi() {
  if (document.hidden) return false;
  const r = $("test-natija").getBoundingClientRect();
  return r.bottom > 0 && r.top < innerHeight;
}

function qaytaSanoq() {
  let qoldi = QAYTA_SONIYA;
  const yoz = () => { $("natija-sanoq").textContent = `⏳ ${qoldi} soniyadan keyin o‘yin boshidan boshlanadi…`; };
  yoz();
  clearInterval(oyin.sanoq);
  oyin.sanoq = setInterval(() => {
    qoldi--;
    if (qoldi > 0) { yoz(); return; }
    sanoqniToxtat();
    if (oyinKorinyaptimi()) oyinniBoshla();
  }, 1000);
}

function oyinniBoshla() {
  sanoqniToxtat();
  oyin.ball = 0;
  oyin.daraja = 0;
  oyin.ishlatilgan.clear();
  $("test-xabar").textContent = "";
  tepaniYoz();
  ekran("oyin");
  keyingiSavol();
}

function keyingiSavol() {
  // Shu darajadagi hali chiqmagan savollardan birini tanlaymiz; hammasi chiqib bo'lsa — qaytadan aralashtiramiz
  let bosh = kalitlar(oyin.daraja).filter((k) => !oyin.ishlatilgan.has(k));
  if (!bosh.length) {
    kalitlar(oyin.daraja).forEach((k) => oyin.ishlatilgan.delete(k));
    bosh = kalitlar(oyin.daraja);
  }
  const kalit = bosh[Math.floor(Math.random() * bosh.length)];
  oyin.ishlatilgan.add(kalit);
  oyin.savol = savolYasa(kalit);

  $("test-raqam").textContent = `Savol ${oyin.ball + 1}`;
  $("test-savol").textContent = oyin.savol.s;
  const joy = $("test-javoblar");
  joy.innerHTML = "";
  oyin.savol.javoblar.forEach((matn) => {
    const tugma = document.createElement("button");
    tugma.type = "button";
    tugma.className = "javob";
    tugma.textContent = matn;
    tugma.addEventListener("click", () => javobBer(matn, tugma));
    joy.appendChild(tugma);
  });
  oyin.javobKutyapti = true;
  vaqtniBoshla(vaqtHisobla(oyin.ball));
}

// --- Vaqt chizig'i ---
function vaqtniBoshla(soniya) {
  cancelAnimationFrame(oyin.kadr);
  clearTimeout(oyin.taymer);
  oyin.taymer = setTimeout(vaqtTugadi, soniya * 1000);   // asosiy soat; pastdagi animatsiya — faqat chiziqni chizish uchun
  const chiziq = $("test-vaqt");
  const boshi = performance.now();
  oyin.tugash = boshi + soniya * 1000;
  const yur = (hozir) => {
    if (!oyin.javobKutyapti) return;
    const qoldi = Math.max(0, oyin.tugash - hozir);
    const ulush = qoldi / (soniya * 1000);
    chiziq.style.width = ulush * 100 + "%";
    chiziq.classList.toggle("shoshil", ulush < 0.3);
    if (qoldi <= 0) { vaqtTugadi(); return; }
    oyin.kadr = requestAnimationFrame(yur);
  };
  oyin.kadr = requestAnimationFrame(yur);
}

function tugmalarniBelgila(tanlangan) {
  [...$("test-javoblar").children].forEach((t) => {
    t.disabled = true;
    if (t.textContent === oyin.savol.togri) t.classList.add("togri");
    else if (t === tanlangan) t.classList.add("notogri");
  });
}

function javobBer(matn, tugma) {
  if (!oyin.javobKutyapti) return;
  oyin.javobKutyapti = false;
  cancelAnimationFrame(oyin.kadr);
  clearTimeout(oyin.taymer);
  tugmalarniBelgila(tugma);

  if (matn !== oyin.savol.togri) { setTimeout(() => oyinTugadi("xato"), 1100); return; }

  oyin.ball++;
  const yangiDaraja = darajaHisobla(oyin.ball);
  if (yangiDaraja > oyin.daraja) {
    oyin.daraja = yangiDaraja;
    $("test-xabar").textContent = `🔥 Daraja oshdi: ${DARAJALAR[yangiDaraja]}!`;
    konfetti(50);
  } else {
    $("test-xabar").textContent = oyin.daraja === DARAJALAR.length - 1
      ? `⚡ Zo‘r! Endi vaqt yanada qisqaradi…`
      : `✔ To‘g‘ri! Keyingi daraja: yana ${DARAJA_HAR - (oyin.ball % DARAJA_HAR)} ta`;
  }
  tepaniYoz();
  setTimeout(keyingiSavol, 700);
}

function vaqtTugadi() {
  if (!oyin.javobKutyapti) return;
  oyin.javobKutyapti = false;
  cancelAnimationFrame(oyin.kadr);
  clearTimeout(oyin.taymer);
  $("test-vaqt").style.width = "0%";
  tugmalarniBelgila(null);
  setTimeout(() => oyinTugadi("vaqt"), 1100);
}

function oyinTugadi(sabab) {
  const yangiRekord = oyin.ball > rekord;
  if (yangiRekord) {
    rekord = oyin.ball;
    try { localStorage.setItem("raysar-rekord", rekord); } catch (e) {}
  }
  const yetgan = DARAJALAR[oyin.daraja];
  $("natija-emoji").textContent = yangiRekord && oyin.ball > 0 ? "🏆" : sabab === "vaqt" ? "⏰" : "😢";
  $("natija-matn").textContent = yangiRekord && oyin.ball > 0
    ? `Yangi rekord: ${oyin.ball} ta!`
    : `${sabab === "vaqt" ? "Vaqt tugadi!" : "Noto‘g‘ri!"} Natija: ${oyin.ball} ta`;
  $("natija-izoh").textContent = `Siz ${yetgan} darajasigacha yetdingiz. Rekord: ${rekord} ta. O‘yin boshidan boshlanadi — yana urinib ko‘ring!`;
  $("natija-togri").textContent = `To‘g‘ri javob: ${oyin.savol.togri}`;
  $("test-xabar").textContent = "";
  tepaniYoz();
  ekran("natija");
  if (yangiRekord && oyin.ball > 0) konfetti(140);
  qaytaSanoq();
}

$("test-boshla").addEventListener("click", oyinniBoshla);
$("test-qayta").addEventListener("click", oyinniBoshla);
$("test-yozil").addEventListener("click", sanoqniToxtat);
tepaniYoz();


// ---------- 8. Darsga yozilish shakli ----------
const forma = $("yozilish");
if (TELEGRAM) {
  // Telegram manzili — ustozning SHAXSIY akkaunti: aloqa ro'yxatida havola + formada "Telegram orqali yuborish" tugmasi.
  // (Umumiy guruh manzilini bu yerga qo'ymang — o'quvchining ismi va telefoni hammaga ko'rinib qoladi.)
  const nom = $("telegram-nom");
  nom.innerHTML = `<a href="https://t.me/${TELEGRAM}" target="_blank" rel="noopener">@${TELEGRAM}</a>`;
  const tg = document.createElement("button");
  tg.type = "submit";
  tg.className = "tugma tugma--sariq";
  tg.dataset.usul = "telegram";
  tg.textContent = "✈️ Telegram orqali yuborish";
  forma.querySelector(".yozilish__tugmalar").prepend(tg);
}
// Kompyuterda (sichqoncha bilan, sensorli ekransiz) SMS ilovasi yo'q — sms: havolasi hech narsa qilmaydi
const smsBormi = window.matchMedia("(pointer: coarse)").matches;

forma.addEventListener("submit", (e) => {
  e.preventDefault();
  const ism = $("f-ism").value.trim();
  const tel = $("f-tel").value.trim();
  const guruh = $("f-guruh").value;
  const xato = $("f-xato");
  xato.classList.remove("yozilish__xato--malumot");
  if (!ism) { xato.textContent = "Iltimos, ismingizni yozing."; $("f-ism").focus(); return; }
  if (tel.replace(/\D/g, "").length < 9) { xato.textContent = "Iltimos, telefon raqamingizni to‘liq yozing."; $("f-tel").focus(); return; }
  xato.textContent = "";

  const xabar = `Assalomu alaykum! Raysar Academy'da o'qimoqchiman.\nIsm: ${ism}\nTelefon: ${tel}\nGuruh: ${guruh}`;
  const usul = e.submitter?.dataset.usul || "sms";
  if (usul === "telegram" && TELEGRAM) {
    const manzil = `https://t.me/${TELEGRAM}?text=${encodeURIComponent(xabar)}`;
    const oyna = window.open(manzil, "_blank");
    if (oyna) oyna.opener = null;
    else window.location.href = manzil;   // yangi oyna bloklangan bo'lsa — shu oynada ochamiz
    return;
  }
  if (!smsBormi) {
    xato.classList.add("yozilish__xato--malumot");
    xato.textContent = TELEGRAM
      ? "Kompyuterdan SMS yuborib bo‘lmaydi. “Telegram orqali yuborish” tugmasini bosing yoki +998 99 880 09 21 raqamiga qo‘ng‘iroq qiling."
      : "Kompyuterdan SMS yuborib bo‘lmaydi. Iltimos, +998 99 880 09 21 raqamiga qo‘ng‘iroq qiling yoki saytni telefoningizda oching.";
    return;
  }
  window.location.href = `sms:${TELEFON}?body=${encodeURIComponent(xabar)}`;
});

$("yil").textContent = new Date().getFullYear();
