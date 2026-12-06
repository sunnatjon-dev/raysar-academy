// =========================================================
// Raysar Academy — saytni "jonlantiradigan" kod
// =========================================================
document.documentElement.classList.add("js");

const $ = (id) => document.getElementById(id);
const harakatKam = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Telegram manzili ma'lum bo'lsa — shu yerga yozing (masalan "raysar_academy"), shunda Telegram tugmasi paydo bo'ladi
const TELEGRAM = "raysar_academy_chat";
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


// ---------- 7. Bir daqiqalik test ----------
const SAVOLLAR = [
  { s: "“Apple” so‘zining ma’nosi nima?", j: ["olma", "nok", "uzum", "anor"], t: 0 },
  { s: "I ___ a student.", j: ["is", "am", "are", "be"], t: 1 },
  { s: "“Kitob” inglizcha qanday bo‘ladi?", j: ["pen", "desk", "book", "bag"], t: 2 },
  { s: "She ___ to school every day.", j: ["go", "going", "gone", "goes"], t: 3 },
  { s: "“Good morning” qachon aytiladi?", j: ["Ertalab", "Kechqurun", "Tunda", "Tushdan keyin"], t: 0 },
  { s: "“Child” so‘zining ko‘pligi qanday?", j: ["childs", "children", "childes", "childrens"], t: 1 },
];
let savolJoy = 0;
let ball = 0;

function savolniKorsat() {
  const savol = SAVOLLAR[savolJoy];
  $("test-raqam").textContent = `Savol ${savolJoy + 1} / ${SAVOLLAR.length}`;
  $("test-ball").textContent = `⭐ ${ball}`;
  $("test-chiziq").style.width = (savolJoy / SAVOLLAR.length) * 100 + "%";
  $("test-savol").textContent = savol.s;
  const joy = $("test-javoblar");
  joy.innerHTML = "";
  savol.j.forEach((matn, i) => {
    const tugma = document.createElement("button");
    tugma.type = "button";
    tugma.className = "javob";
    tugma.textContent = matn;
    tugma.addEventListener("click", () => javobBer(i, tugma));
    joy.appendChild(tugma);
  });
}

function javobBer(tanlov, tugma) {
  const savol = SAVOLLAR[savolJoy];
  const tugmalar = [...$("test-javoblar").children];
  tugmalar.forEach((t) => (t.disabled = true));
  tugmalar[savol.t].classList.add("togri");
  if (tanlov === savol.t) ball++;
  else tugma.classList.add("notogri");
  $("test-ball").textContent = `⭐ ${ball}`;
  setTimeout(() => {
    savolJoy++;
    if (savolJoy < SAVOLLAR.length) savolniKorsat();
    else natijaniKorsat();
  }, 900);
}

function natijaniKorsat() {
  $("test-chiziq").style.width = "100%";
  $("test-savol").hidden = true;
  $("test-javoblar").hidden = true;
  $("test-natija").hidden = false;
  const jami = SAVOLLAR.length;
  const [emoji, matn, izoh] =
    ball === jami ? ["🏆", `Ajoyib! ${ball} / ${jami}`, "Siz haqiqiy “Master”siz! Bilimingizni Raysar Academy’da yanada oshiring."]
    : ball >= jami / 2 ? ["🎉", `Yaxshi! ${ball} / ${jami}`, "Zo‘r natija! Biroz mashq qilsangiz — a’lo bo‘ladi."]
    : ["💪", `${ball} / ${jami}`, "Hechqisi yo‘q — hamma shunday boshlaydi. Keling, birga o‘rganamiz!"];
  $("natija-emoji").textContent = emoji;
  $("natija-matn").textContent = matn;
  $("natija-izoh").textContent = izoh;
  if (ball === jami) konfetti(120);
}

$("test-qayta").addEventListener("click", () => {
  savolJoy = 0; ball = 0;
  $("test-savol").hidden = false;
  $("test-javoblar").hidden = false;
  $("test-natija").hidden = true;
  savolniKorsat();
});
savolniKorsat();


// ---------- 8. Darsga yozilish shakli ----------
const forma = $("yozilish");
if (TELEGRAM) {
  // Telegram manzili berilgan bo'lsa — nomini havolaga aylantiramiz va tugma qo'shamiz
  const nom = $("telegram-nom");
  nom.innerHTML = `<a href="https://t.me/${TELEGRAM}" target="_blank" rel="noopener">@${TELEGRAM}</a>`;
  const tg = document.createElement("button");
  tg.type = "submit";
  tg.className = "tugma tugma--sariq";
  tg.dataset.usul = "telegram";
  tg.textContent = "✈️ Telegram orqali yuborish";
  forma.querySelector(".yozilish__tugmalar").prepend(tg);
}

forma.addEventListener("submit", (e) => {
  e.preventDefault();
  const ism = $("f-ism").value.trim();
  const tel = $("f-tel").value.trim();
  const guruh = $("f-guruh").value;
  const xato = $("f-xato");
  if (!ism) { xato.textContent = "Iltimos, ismingizni yozing."; $("f-ism").focus(); return; }
  if (tel.replace(/\D/g, "").length < 9) { xato.textContent = "Iltimos, telefon raqamingizni to‘liq yozing."; $("f-tel").focus(); return; }
  xato.textContent = "";

  const xabar = `Assalomu alaykum! Raysar Academy'da o'qimoqchiman.\nIsm: ${ism}\nTelefon: ${tel}\nGuruh: ${guruh}`;
  const usul = e.submitter?.dataset.usul || "sms";
  if (usul === "telegram" && TELEGRAM) {
    window.open(`https://t.me/${TELEGRAM}?text=${encodeURIComponent(xabar)}`, "_blank", "noopener");
  } else {
    window.location.href = `sms:${TELEFON}?body=${encodeURIComponent(xabar)}`;
  }
});

$("yil").textContent = new Date().getFullYear();
