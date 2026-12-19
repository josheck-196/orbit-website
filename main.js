// The start page: fills in the lists and drives what moves while scrolling.

// The ten MUSTs, each with the planet that stands for it.
const musts = [
  { id: 1, name: 'Konto', planet: 'Merkur', map: 'mercury', what: 'Registrieren, Anmelden, Passwort vergessen mit Code per Mail, Weiter mit Google.', where: 'Start der App', extras: ['Passwort ändern', 'Konto löschen'], why: 'Merkur, die innerste Bahn: hier fängt alles an.' },
  { id: 2, name: 'Sperre', planet: 'Mond', map: 'moon', what: 'Finanzen nur nach Fingerabdruck, Gesicht oder PIN. Sobald man die App verlässt, ist wieder zu.', where: 'Beim Öffnen von Finanzen', extras: ['Finanzen wieder sperren'], why: 'Der Mond wacht über Saturn: die Sperre bewacht das Geld.' },
  { id: 3, name: 'Tanken', planet: 'Mars', map: 'mars', what: 'Spritpreise in der Nähe auf einer Karte, die günstigste Tankstelle mit Route, Stadtsuche ohne Standort.', where: 'Tab Tanken', extras: ['Spritsorte'], why: 'Wie in der App: der rote Planet für die Straße.' },
  { id: 4, name: 'Finanzen', planet: 'Saturn', map: 'saturn', ring: true, what: 'Einnahmen, Ausgaben und monatliche Zahlungen, mit Prognose zum Monatsende und Jahresübersicht.', where: 'Tab Finanzen', extras: ['Beleg scannen', 'Finanzen wieder sperren'], why: 'Wie in der App: Saturn mit seinem Ring.' },
  { id: 5, name: 'Kalender', planet: 'Erde', map: 'earth', what: 'Tag, Woche und Monat. Termine anlegen, ändern und löschen.', where: 'Tab Kalender', extras: ['Stundenplan per Link', 'Kalender verwalten', 'Erinnerungen'], why: 'Wie in der App: die Erde steht für die Zeit.' },
  { id: 6, name: 'Essen', planet: 'Jupiter', map: 'jupiter', what: 'Einkaufsliste, Vorrat mit Ablaufdatum und Rezepte, deren Zutaten auf die Liste kommen.', where: 'Tab Essen', extras: ['Rezept mit Vorrat', 'Ablaufdatum schnell', 'Beleg scannen'], why: 'Wie in der App: der größte Planet für den vollsten Bereich.' },
  { id: 7, name: 'Heute', planet: 'Sonne', map: 'sun', what: 'Der Tag auf einen Blick: nächster Termin, was übrig ist, was abläuft, der günstigste Sprit.', where: 'Erster Tab', extras: ['Widget „Heute“'], why: 'Die Sonne: um Heute kreist alles andere.' },
  { id: 8, name: 'Nova', planet: 'Venus', map: 'venus', what: 'Die KI-Assistentin beantwortet Fragen zu den eigenen Daten und trägt etwas ein, wenn man es bestätigt.', where: 'Stern über der Navigation', extras: ['Beleg scannen', 'Nova im Orbit', 'Spracheingabe', 'Nova an der Tankstelle'], why: 'Venus, der Morgenstern: der hellste Punkt am Himmel.' },
  { id: 9, name: 'Cloud', planet: 'Neptun', map: 'neptune', what: 'Alle Daten liegen in Supabase. Die Datenbank gibt jedem nur seine eigenen Zeilen heraus (Row Level Security).', where: 'Im Hintergrund', extras: ['Konto löschen'], why: 'Neptun, die äußerste Bahn: umschließt alles wie die Cloud.' },
  { id: 10, name: 'Einstellungen', planet: 'Uranus', map: 'uranus', what: 'Dunkel, Hell oder wie das Handy, Profil und Abmelden.', where: 'Profilbild oben rechts', extras: ['Spritsorte', 'Erinnerungen', 'Widget', 'Englisch', 'Name ändern'], why: 'Uranus liegt gekippt: hier stellt man Orbit anders ein.' },
];

// The NICE-TO-HAVEs, as in the README: name, what it does, where.
const extras = [
  ['Beleg scannen', 'Kassenbon fotografieren: Nova liest jede Zeile, bucht die Ausgabe und füllt den Vorrat.', 'Finanzen · Essen'],
  ['Widget „Heute“', 'Nächster Termin, was abläuft und der günstigste Sprit direkt auf dem Startbildschirm.', 'Startbildschirm'],
  ['Erinnerungen', 'Am Tag vor dem Ablaufdatum und 30 Minuten vor Terminen.', 'Einstellungen'],
  ['Rezept mit Vorrat', 'Was schon da ist, kommt nicht auf die Einkaufsliste.', 'Essen → Rezepte'],
  ['Stundenplan per Link', 'Der Vorlesungsplan über seinen iCal-Link, nur lesbar.', 'Kalender'],
  ['Ablaufdatum schnell', 'Datum wie auf der Packung tippen, die Punkte kommen von selbst.', 'Essen → Vorrat'],
  ['Finanzen wieder sperren', 'Ein Tipp versteckt das Geld sofort wieder.', 'Finanzen · Heute'],
  ['Spritsorte', 'E5, E10 oder Diesel für Heute und Tanken.', 'Einstellungen'],
  ['Passwort ändern & Konto löschen', 'Mit Code per Mail bzw. Sicherheitsabfrage, alle Daten gehen mit.', 'Einstellungen → Konto'],
  ['Kalender verwalten', 'Hinzugefügte Kalender wieder entfernen, auch direkt aus einer Vorlesung.', 'Kalender'],
  ['Nova im Orbit', 'Nova über dem offenen Tab, mit passenden Vorschlägen und Antworten als Karten.', 'Nova-Stern'],
  ['Spracheingabe für Nova', 'Mit Nova sprechen statt tippen, auf Deutsch oder Englisch.', 'Nova'],
  ['Nova an der Tankstelle', 'Lohnt sich der Umweg, E5 oder E10, reicht das Geld: die App rechnet, Nova erklärt.', 'Tanken → Nova'],
  ['Nova entsperrt die Finanzen', 'Fragt man nach Geld, entsperrt man direkt unter Novas Antwort.', 'Nova'],
  ['Englisch', 'Die ganze App auf Englisch, mit passendem Datums- und Zahlenformat.', 'Einstellungen → Sprache'],
  ['Name ändern', 'Der Name für die Begrüßung auf Heute.', 'Einstellungen → Konto'],
  ['Weltall-Look', 'Echte Planeten, Sternenhimmel, Glas-Karten und ein eigenes App-Icon.', 'überall'],
  ['Diese Webseite', 'Orbit auf einen Blick, mit Datenschutzerklärung.', 'hier'],
];

// The general MUSTs from the project description, and how Orbit meets them.
const general = [
  ['Mobile-First & UI/UX', 'Fürs Handy im Hochformat, Navigation unten wie bei Material Design, dunkel oder hell, große Tippflächen und starke Kontraste.', 'überall'],
  ['Daten in der Cloud', 'Finanzen, Termine, Einkaufsliste und Vorrat liegen in Supabase (Frankfurt) und sind nach dem Anmelden auf jedem Handy da.', 'Supabase'],
  ['Konto & Zugriffsschutz', 'Registrieren, Anmelden, Google. Row Level Security in der Datenbank: jeder liest und schreibt nur seine eigenen Zeilen, egal was die App schickt.', 'SQL 001–008'],
  ['Native Gerätefunktion', 'Fingerabdruck oder Gesicht schützt die Finanzen, der Standort findet Tankstellen, die Kamera liest Kassenbons. Wird ein Recht verweigert, sagt die App, was fehlt.', 'Finanzen · Tanken · Beleg'],
  ['Fehler & Ladezustände', 'Kein Internet, Server nicht erreichbar, Standort verweigert, falsche Eingaben: eine verständliche Meldung statt eines Absturzes.', 'überall'],
  ['Automatisierte Tests', 'Unit-, Repository-, ViewModel- und Widget-Tests, auch ganze Abläufe mit Fehlerfall. Supabase und alle APIs sind gespielt.', 'flutter test'],
  ['Architektur', 'MVVM nach Bereichen: Screen, ViewModel, Repository. Gemeinsame Bausteine statt Kopien, einheitlich formatiert.', 'lib/features'],
];

const pad = (n) => String(n).padStart(2, '0');
const still = matchMedia('(prefers-reduced-motion: reduce)');

/** Rows of a list: number, name, one sentence, where. */
function fillList(id, rows) {
  document.getElementById(id).innerHTML = rows.map(([name, text, where], k) => `
    <div class="item"><span class="n">${pad(k + 1)}</span><h3>${name}</h3><p>${text}</p><span class="where">${where}</span></div>`).join('');
}
fillList('extraList', extras);
fillList('generalList', general);

// ---------- The ten chapters ----------

const section = document.getElementById('pflicht');
const rail = document.getElementById('rail');
const stage = document.getElementById('stage');
const story = document.getElementById('story');
const holders = musts.map((m, i) => {
  rail.insertAdjacentHTML('beforeend',
    `<li><button type="button" data-i="${i}"><span class="n">M${m.id}</span>${m.name}</button></li>`);
  const holder = document.createElement('div');
  holder.className = 'big';
  // Saturn's ring needs room, so its ball is smaller.
  if (m.ring) holder.style.setProperty('--k', 0.55);
  stage.appendChild(holder);
  return holder;
});
stage.insertAdjacentHTML('beforeend', '<div class="bignum" id="bignum" aria-hidden="true"></div>');

// Where chapter [i] is in its middle, measured from the section's top.
// -1 and 10 are one chapter before and after, to swipe in and out.
const middleOf = (i) => (section.offsetHeight - innerHeight) * (i + 0.5) / musts.length;

// Resting points in the middle of each chapter: on the phone one swipe
// stops at the next planet (style.css). One more above and one below, so
// a swipe can also leave the chapters again.
const snaps = [...musts, 'before', 'after'].map(() => {
  const snap = document.createElement('div');
  snap.className = 'snap';
  section.appendChild(snap);
  return snap;
});
const placeSnaps = () => {
  musts.forEach((m, i) => { snaps[i].style.top = middleOf(i) + 'px'; });
  snaps[musts.length].style.top = middleOf(-1) + 'px';
  snaps[musts.length + 1].style.top = middleOf(musts.length) + 'px';
};
addEventListener('resize', placeSnaps);
placeSnaps();

// The rail jumps to the middle of a chapter.
rail.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  scrollTo({ top: section.offsetTop + middleOf(Number(button.dataset.i)) });
});

// The planets of the chapters load only once the chapters come near, so
// the start page needs just the Earth.
const drawers = [];
new IntersectionObserver((entries, observer) => {
  if (!entries[0].isIntersecting) return;
  observer.disconnect();
  musts.forEach((m, i) => {
    const canvas = document.createElement('canvas');
    canvas.className = 'planet';
    canvas.style.setProperty('--reach', reachOf(m.map));
    holders[i].appendChild(canvas);
    drawers[i] = makePlanet(canvas, m.map);
  });
}, { rootMargin: '100% 0px' }).observe(section);

let current = -1;

/** Shows chapter [i]: its planet rolls in, the text is written anew. */
function show(i) {
  if (i === current) return;
  current = i;
  const m = musts[i];
  holders.forEach((holder, j) => {
    holder.classList.toggle('on', j === i);
    holder.classList.toggle('gone', j < i);
  });
  rail.querySelectorAll('button').forEach((b, j) => b.classList.toggle('on', j === i));
  document.getElementById('bignum').textContent = pad(m.id);
  const letters = [...m.name].map((c, k) => `<span class="ch" style="--i:${k}">${c}</span>`).join('');
  story.innerHTML = `
    <div class="count"><b>M${m.id}</b> / 10 · ${m.planet.toUpperCase()}</div>
    <h2 aria-label="${m.name}"><span aria-hidden="true">${letters}</span></h2>
    <p class="what">${m.what}</p>
    <div class="meta">
      <span class="label k">Wo</span><span class="v">${m.where}</span>
      <span class="label k">Extras</span><span class="chips">${m.extras.map((x) => `<span class="chip">${x}</span>`).join('')}</span>
    </div>
    <p class="why">${m.why}</p>`;
  fitHeading(story.querySelector('h2'));
}

// Shrinks the heading step by step while the name is wider than its column.
function fitHeading(h2) {
  h2.style.fontSize = '';
  let size = parseFloat(getComputedStyle(h2).fontSize);
  while (h2.scrollWidth > h2.clientWidth + 1 && size > 24) {
    size -= 2;
    h2.style.fontSize = size + 'px';
  }
}

// ---------- The sentence whose words light up ----------

const statement = document.getElementById('statement');
statement.innerHTML = statement.textContent.trim().split(/\s+/).map((word) =>
  `<span class="${/Orbit|Heute/.test(word) ? 'hl' : ''}">${word}</span>`).join(' ');
const words = [...statement.querySelectorAll('span')];

// ---------- One scroll handler drives everything ----------

// A link on the page jumps freely, without stopping at a planet.
let jumpingUntil = 0;
document.addEventListener('click', (event) => {
  if (!event.target.closest('a[href^="#"]')) return;
  jumpingUntil = performance.now() + 1500;
  document.documentElement.classList.remove('in-chapters');
});

const hero = document.getElementById('hero');

function onScroll() {
  hero.style.setProperty('--hp', Math.min(1, scrollY / innerHeight).toFixed(3));

  const box = statement.getBoundingClientRect();
  const lit = Math.min(1, Math.max(0, (innerHeight * 0.8 - box.top) / (box.height + innerHeight * 0.2)));
  words.forEach((word, k) => word.classList.toggle('on', still.matches || k < lit * words.length));

  const through = (scrollY - section.offsetTop) / (section.offsetHeight - innerHeight);
  const progress = Math.min(0.999, Math.max(0, through));
  section.style.setProperty('--cp', progress.toFixed(3));
  // Strict resting points only while in the chapters, so the rest of the
  // page scrolls freely, and not during a jump by link.
  const inside = scrollY > section.offsetTop + middleOf(-1) - 2
    && scrollY < section.offsetTop + middleOf(musts.length) + 2
    && performance.now() > jumpingUntil;
  document.documentElement.classList.toggle('in-chapters', inside);
  show(Math.floor(progress * musts.length));
}
addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true });
addEventListener('resize', onScroll);
onScroll();

// ---------- Turning planets ----------

// The hero's Earth is lit from the upper right, so its left side is night.
const heroCanvas = document.getElementById('heroEarth');
heroCanvas.style.setProperty('--reach', reachOf('earth'));
const heroEarth = makePlanet(heroCanvas, 'earth', { light: [0.75, 0.55, 0.25] });

// Every frame, only the planets that can be seen turn.
function frame(ms) {
  const seconds = still.matches ? 0 : ms / 1000;
  if (scrollY < innerHeight) heroEarth(seconds);
  const inChapters = scrollY > section.offsetTop - innerHeight
    && scrollY < section.offsetTop + section.offsetHeight;
  if (inChapters && drawers[current]) drawers[current](seconds);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// ---------- Numbers count up once they come into view ----------

const counter = new IntersectionObserver((entries, observer) => entries.forEach((entry) => {
  if (!entry.isIntersecting) return;
  observer.unobserve(entry.target);
  if (still.matches) return;
  const target = Number(entry.target.dataset.count);
  const start = performance.now();
  const tick = (now) => {
    const k = Math.min(1, (now - start) / 1400);
    entry.target.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}), { threshold: 0.6 });
document.querySelectorAll('[data-count]').forEach((el) => counter.observe(el));

// ---------- The phone's menu ----------

const bar = document.getElementById('bar');
const menuButton = document.getElementById('menuButton');

function setMenu(open) {
  bar.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', open);
  menuButton.textContent = open ? 'Schließen' : 'Menü';
}
menuButton.addEventListener('click', () => setMenu(!bar.classList.contains('open')));
// A tap on a link goes there and closes the menu; so does Escape.
document.getElementById('menu').addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});

// The fitted size depends on the column width.
addEventListener('resize', () => {
  const h2 = story.querySelector('h2');
  if (h2) fitHeading(h2);
});
