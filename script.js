"use strict";

/* ------------------------------------------------------------
   Every entry in the ledger. Newest first.
   kind: product | client | work | play
------------------------------------------------------------ */
const WORKS = [
  {
    title: "Usta Daftar",
    tag: "v2",
    year: 2026,
    kind: "product",
    desc: "A notebook for tradesmen and foremen: attendance, pay, advances and the rest of what used to live in a paper daftar. Rebuilt from scratch in TypeScript.",
    stack: ["TypeScript", "Vercel"],
    images: ["images/UstaDaftar-1.jpg", "images/UstaDaftar-2.jpg", "images/UstaDaftar-3.jpg", "images/UstaDaftar-4.jpg"],
    links: [
      { label: "Open the app", url: "https://usta-daftar-new.vercel.app" },
      { label: "v1", url: "https://usta-daftar.vercel.app" },
      { label: "Code", url: "https://github.com/Yuter777/UstaDaftarNew" },
    ],
  },
  {
    title: "Usta Daftar Analytics",
    year: 2026,
    kind: "product",
    desc: "The admin side of Usta Daftar — users, activity, sign-ins and the Telegram bot, in one panel.",
    stack: ["TypeScript", "Charts"],
    images: ["images/UstaAnalytics-1.jpg"],
    links: [
      { label: "Open", url: "https://usta-daftar-analytics.vercel.app" },
      { label: "Code", url: "https://github.com/Yuter777/usta-daftar-analytics" },
    ],
  },
  {
    title: "Bura",
    year: 2026,
    kind: "play",
    desc: "Bura, the classic card game, in the browser: play the computer offline or real people online, with missions, levels and full rules.",
    stack: ["TypeScript"],
    images: ["images/Bura-1.jpg", "images/Bura-2.jpg", "images/Bura-3.jpg", "images/Bura-4.jpg"],
    links: [
      { label: "Play", url: "https://bura-karta.vercel.app" },
      { label: "Code", url: "https://github.com/Yuter777/Bura" },
    ],
  },
  {
    title: "Dalniy.uz",
    year: 2026,
    kind: "client",
    desc: "Website for a car headlight workshop — headlight repair, sale and buy-back.",
    stack: ["TypeScript", "GSAP", "Lenis", "Three.js"],
    images: ["images/CarsLight.png"],
    links: [
      { label: "dalniy.uz", url: "https://dalniy.uz" },
      { label: "Code", url: "https://github.com/Yuter777/Dalniy_uz" },
    ],
  },
  {
    title: "MarketAI",
    year: 2026,
    kind: "product",
    desc: "A marketplace for shops that lives inside Telegram.",
    stack: ["Python", "Telegram Bot API"],
    links: [{ label: "Code", url: "https://github.com/Yuter777/MarketAI" }],
  },
  {
    title: "Davomat hisobi",
    year: 2026,
    kind: "client",
    desc: "For a furniture workshop (Alayskiy Mebel): takes the attendance and payroll Google Sheet and makes it readable for everyone.",
    stack: ["Vue 3", "Google Sheets"],
    links: [
      { label: "Open", url: "https://davomat-hisobi.vercel.app" },
      { label: "Code", url: "https://github.com/Yuter777/Davomat-hisob" },
    ],
  },
  {
    title: "SportMuscle",
    year: 2026,
    kind: "client",
    desc: "Online store for a sports nutrition shop.",
    stack: ["HTML", "CSS", "JavaScript"],
    images: ["images/SportMuscle-1.jpg", "images/SportMuscle-2.jpg", "images/SportMuscle-3.jpg", "images/SportMuscle-4.jpg", "images/SportMuscle-5.jpg"],
    links: [
      { label: "sportmuscle.uz", url: "https://www.sportmuscle.uz/" },
      { label: "Code", url: "https://github.com/Yuter777/SportMuscle" },
    ],
  },
  {
    title: "XarajatAI",
    year: 2026,
    kind: "product",
    desc: "Pul Daftar — an AI budget book: log spending and income, and let AI sort out where the money goes.",
    stack: ["Vue 3"],
    images: ["images/XarajatAI-1.jpg", "images/XarajatAI-2.jpg"],
    links: [
      { label: "Open", url: "https://xarajat-ai.vercel.app" },
      { label: "Code", url: "https://github.com/Yuter777/XarajatAI" },
    ],
  },
  {
    title: "SportFood",
    year: 2026,
    kind: "client",
    desc: "Storefront for sports food and nutrition.",
    stack: ["JavaScript"],
    images: ["images/SportFood-1.jpg", "images/SportFood-2.jpg", "images/SportFood-3.jpg", "images/SportFood-4.jpg"],
    links: [
      { label: "Open", url: "https://sport-food-jet.vercel.app" },
      { label: "Code", url: "https://github.com/Yuter777/SportFood" },
    ],
  },
  {
    title: "Daily Goal",
    year: 2026,
    kind: "play",
    desc: "A small tracker for the goals of the day.",
    stack: ["HTML", "CSS", "JavaScript"],
    links: [
      { label: "Code", url: "https://github.com/Yuter777/DailyGoal" },
    ],
  },
  {
    title: "Qazo Namoz",
    year: 2026,
    kind: "product",
    desc: "Helps Muslims count and make up missed prayers (qazo). Synced through Firebase so the count follows you between devices.",
    stack: ["Vue 3", "Pinia", "Tailwind", "Firebase", "Firestore", "Element Plus"],
    images: ["images/Qazonamozi.png"],
    links: [
      { label: "Open", url: "https://qazo-namoz.vercel.app/" },
      { label: "Code", url: "https://github.com/Yuter777/Qazo-Namoz" },
    ],
  },
  {
    title: "Alucabond Master",
    year: 2026,
    kind: "client",
    desc: "Site for a facade company working with aluminium composite panels — services and finished projects.",
    stack: ["Vue 3", "Tailwind", "GSAP", "Lenis", "Three.js"],
    images: ["images/Alucabond.png"],
    links: [
      { label: "Open", url: "https://alucabond-master.vercel.app/" },
      { label: "Code", url: "https://github.com/Yuter777/Alucabond-Master" },
    ],
  },
  {
    title: "Toyana",
    year: 2026,
    kind: "product",
    desc: "Keeps track of to'yana — the money and gifts exchanged at Uzbek weddings — so a family knows who gave what, and what to return.",
    stack: ["Vue 3", "Pinia", "Tailwind", "Chart.js"],
    images: ["images/Toyana.png"],
    links: [
      { label: "Open", url: "https://toyana.vercel.app/" },
      { label: "Code", url: "https://github.com/Yuter777/Toyana" },
    ],
  },
  {
    title: "By Cakelend",
    year: 2026,
    kind: "client",
    desc: "A bakery's site: the cakes, and a way to order one.",
    stack: ["Vue 3", "Tailwind", "GSAP", "Lenis", "Three.js"],
    images: ["images/By_cakelend.png"],
    links: [
      { label: "Open", url: "https://by-cakelend.vercel.app/" },
      { label: "Code", url: "https://github.com/Yuter777/by.cakelend" },
    ],
  },
  {
    title: "Which Flag?",
    year: 2026,
    kind: "play",
    desc: "Guess the country by its flag. Geography quiz, no framework.",
    stack: ["HTML", "CSS", "JavaScript"],
    images: ["images/Flag-game.png"],
    links: [
      { label: "Play", url: "https://which-flag-game.vercel.app/" },
      { label: "Code", url: "https://github.com/Yuter777/Which-flag-game" },
    ],
  },
  {
    title: "Mars IT CRM",
    year: 2025,
    kind: "work",
    desc: "The company's internal platform for managing students, staff and groups — dashboards, schedules, drag-and-drop planning, live updates over sockets, Excel export, three languages.",
    stack: ["Vue 3", "Element Plus", "Chart.js", "Socket.io", "Tailwind", "xlsx", "v-calendar", "i18n"],
    images: [
      "images/MarsCore.png",
      "images/MarsCore-2.png",
      "images/MarsCore-3.png",
      "images/MarsCore-4.png",
      "images/MarsCore-5.png",
      "images/MarsCore-6.png",
      "images/MarsCore-7.png",
      "images/MarsCore-8.png",
    ],
    links: [{ label: "Private — internal tool" }],
  },
  {
    title: "Mars IT LMS",
    year: 2025,
    kind: "work",
    desc: "The students' side: lessons, an online gradebook, homework submission and a calendar, used daily by students and teachers.",
    stack: ["Vue 3", "Element Plus", "FullCalendar", "Axios", "Sentry"],
    images: [
      "images/MarsLms.png",
      "images/MarsLms0.png",
      "images/MarsLms1.png",
      "images/MarsLms2.png",
      "images/MarsLms3.png",
      "images/MarsLms4.png",
      "images/MarsLms45.png",
    ],
    links: [{ label: "Private — internal tool" }],
  },
];

const KIND_LABEL = {
  product: "My product",
  client: "Client",
  work: "Mars IT",
  play: "Game / small",
};

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const pad = (n) => String(n).padStart(2, "0");
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/* ---------------- ledger ---------------- */
function renderLedger() {
  const ledger = $("#ledger");
  ledger.innerHTML = WORKS.map((w, i) => {
    const no = pad(i + 1);
    const shots = w.images?.length
      ? `<div class="entry__shots">${w.images
          .map(
            (src, k) =>
              `<button data-work="${i}" data-shot="${k}" aria-label="Open screenshot ${k + 1} of ${esc(w.title)}"><img src="${src}" alt="" loading="lazy"></button>`,
          )
          .join("")}</div>`
      : `<p class="entry__noshot">no screenshot yet —<br>open it live instead →</p>`;

    const links = w.links
      .map((l) =>
        l.url
          ? `<a href="${l.url}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`
          : `<span>${esc(l.label)}</span>`,
      )
      .join("");

    return `
      <article class="entry reveal" role="listitem" id="w-${no}" data-kind="${w.kind}">
        <button class="entry__row" aria-expanded="false" aria-controls="w-${no}-body" data-index="${i}">
          <span class="entry__no">${no}</span>
          <span class="entry__title">${esc(w.title)}${w.tag ? `<small>${esc(w.tag)}</small>` : ""}</span>
          <span class="entry__kind">${KIND_LABEL[w.kind]}</span>
          <span class="entry__year">${w.year}</span>
          <span class="entry__toggle" aria-hidden="true">+</span>
        </button>
        <div class="entry__body" id="w-${no}-body">
          <div class="entry__inner">
            <div class="entry__content">
              <p class="entry__desc">${esc(w.desc)}</p>
              <p class="entry__stack mono">${w.stack.map((s) => `<span>${esc(s)}</span>`).join("")}</p>
              <div class="entry__links">${links}</div>
              ${shots}
            </div>
          </div>
        </div>
      </article>`;
  }).join("");

  $("#workCount").textContent = WORKS.length;

  $$(".entry__row", ledger).forEach((row) => {
    row.addEventListener("click", () => toggleEntry(row.closest(".entry")));
  });

  $$(".entry__shots button", ledger).forEach((b) =>
    b.addEventListener("click", () => openViewer(+b.dataset.work, +b.dataset.shot)),
  );
}

function toggleEntry(entry, force) {
  const open = force ?? !entry.classList.contains("is-open");
  entry.classList.toggle("is-open", open);
  $(".entry__row", entry).setAttribute("aria-expanded", open);
}

/* open an entry when arriving from an in-page link like #w-04 */
function initDeepLinks() {
  $$('a[href^="#w-"]').forEach((a) =>
    a.addEventListener("click", () => {
      const entry = $(a.getAttribute("href"));
      if (entry) toggleEntry(entry, true);
    }),
  );
}

/* ---------------- filters ---------------- */
function initFilters() {
  const buttons = $$(".filter");
  buttons.forEach((b) => {
    const k = b.dataset.kind;
    $("sup", b).textContent = k === "all" ? WORKS.length : WORKS.filter((w) => w.kind === k).length;
    b.addEventListener("click", () => {
      buttons.forEach((x) => x.classList.toggle("is-on", x === b));
      $$(".entry").forEach((e) => {
        e.hidden = k !== "all" && e.dataset.kind !== k;
      });
    });
  });
}

/* ---------------- cursor preview ---------------- */
function initPeek() {
  const peek = $("#peek");
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
  const follow = () => {
    cx += (x - cx) * 0.18;
    cy += (y - cy) * 0.18;
    peek.style.left = cx + 40 + "px";
    peek.style.top = cy + "px";
    raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.5 ? requestAnimationFrame(follow) : 0;
  };

  $$(".entry__row").forEach((row) => {
    const w = WORKS[+row.dataset.index];
    if (!w.images?.length) return;
    row.addEventListener("mouseenter", (e) => {
      if (row.closest(".entry").classList.contains("is-open")) return;
      peek.style.backgroundImage = `url("${w.images[0]}")`;
      cx = x = e.clientX;
      cy = y = e.clientY;
      peek.classList.add("is-on");
      follow();
    });
    row.addEventListener("mousemove", (e) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf) raf = requestAnimationFrame(follow);
    });
    row.addEventListener("mouseleave", () => peek.classList.remove("is-on"));
    row.addEventListener("click", () => peek.classList.remove("is-on"));
  });
}

/* ---------------- screenshot viewer ---------------- */
let viewerState = { work: 0, shot: 0 };

function openViewer(work, shot) {
  viewerState = { work, shot };
  paintViewer();
  $("#viewer").showModal();
}

function paintViewer() {
  const imgs = WORKS[viewerState.work].images;
  $("#viewerImg").src = imgs[viewerState.shot];
  $("#viewerImg").alt = `${WORKS[viewerState.work].title}, screenshot ${viewerState.shot + 1}`;
  $("#viewerCount").textContent = `${WORKS[viewerState.work].title} — ${viewerState.shot + 1} / ${imgs.length}`;
  const multi = imgs.length > 1;
  $("#viewerPrev").hidden = !multi;
  $("#viewerNext").hidden = !multi;
}

function stepViewer(d) {
  const n = WORKS[viewerState.work].images.length;
  viewerState.shot = (viewerState.shot + d + n) % n;
  paintViewer();
}

function initViewer() {
  const v = $("#viewer");
  $("#viewerClose").addEventListener("click", () => v.close());
  $("#viewerPrev").addEventListener("click", () => stepViewer(-1));
  $("#viewerNext").addEventListener("click", () => stepViewer(1));
  v.addEventListener("click", (e) => {
    if (e.target === v) v.close();
  });
  document.addEventListener("keydown", (e) => {
    if (!v.open) return;
    if (e.key === "ArrowLeft") stepViewer(-1);
    if (e.key === "ArrowRight") stepViewer(1);
  });
}

/* ---------------- small things ---------------- */
function initClock() {
  const el = $("#clock");
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Tashkent",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const tick = () => (el.textContent = fmt.format(new Date()));
  tick();
  setInterval(tick, 1000);

  const y = new Date().getFullYear();
  $("#year").textContent = y;
  $("#year2").textContent = y;
}

function initReveal() {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      }),
    { rootMargin: "0px 0px -8% 0px" },
  );
  $$(".reveal, .section__head, .toolbox > div, .record li").forEach((el) => {
    el.classList.add("reveal");
    io.observe(el);
  });
}

function initNavHighlight() {
  const links = $$(".topbar__nav a");
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((l) => l.classList.toggle("is-here", l.getAttribute("href") === "#" + e.target.id));
      }),
    { rootMargin: "-45% 0px -50% 0px" },
  );
  $$("section[id]").forEach((s) => io.observe(s));
}

renderLedger();
initFilters();
initDeepLinks();
initPeek();
initViewer();
initClock();
initReveal();
initNavHighlight();
