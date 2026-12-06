/* ===== EDIT THESE ===== */
const CONFIG = {
  herName: "Mera Baccha",
  yourName: "Avu",
  startDate: "2025-05-23",              // the day you got together (YYYY-MM-DD)
  headline: "I love you more than words can say.",
  photos: [                              // put your images in /photos
    { src: "photos/us.jpeg", caption: "Our favourite day" },
    { src: "photos/smile.jpeg",  caption: "That smile" },
    { src: "photos/first.jpeg",  caption: "Our First day" },
    { src: "photos/care.jpeg",  caption: "Care for each other" },
    { src: "photos/share.jpeg",  caption: "Sharing moments" },
    { src: "photos/happy.jpeg",  caption: "Happiness together" },
  ],
  winPuzzle1: "That's us. Perfect fit. 💖",
  winPuzzle2: "You found every pair, just like you found me. 💘",
  letter: `My baby,

You make ordinary days feel like holidays.
Thank you for your laughter, your patience and for choosing me.

I promise to keep choosing you, every single day.

Forever yours,
`,
};
/* ====================== */

const $ = (id) => document.getElementById(id);

/* Hero: name, typewriter, day counter */
$("to").textContent = CONFIG.herName;
$("days").textContent = Math.max(0, Math.floor((Date.now() - new Date(CONFIG.startDate)) / 864e5));
let i = 0;
(function type() {
  $("typed").firstChild?.remove();
  $("typed").prepend(CONFIG.headline.slice(0, ++i));
  if (i < CONFIG.headline.length) setTimeout(type, 70);
})();

$("start").onclick = () => {
  $("main").hidden = false;
  $("main").scrollIntoView({ behavior: "smooth" });
  burst(18);
};

/* Floating hearts background */
const cv = $("bg"), cx = cv.getContext("2d");
let hearts = [];
function resize() { cv.width = innerWidth; cv.height = innerHeight; }
resize(); addEventListener("resize", resize);
for (let n = 0; n < 40; n++) hearts.push(newHeart(true));
function newHeart(any) {
  return { x: Math.random() * innerWidth, y: any ? Math.random() * innerHeight : innerHeight + 20,
    s: 10 + Math.random() * 26, v: 0.3 + Math.random() * 0.9, a: 0.1 + Math.random() * 0.35, p: Math.random() * 6 };
}
(function draw() {
  cx.clearRect(0, 0, cv.width, cv.height);
  hearts.forEach((h, k) => {
    h.y -= h.v; h.p += 0.02;
    cx.globalAlpha = h.a; cx.font = h.s + "px serif";
    cx.fillText("❤", h.x + Math.sin(h.p) * 20, h.y);
    if (h.y < -30) hearts[k] = newHeart(false);
  });
  requestAnimationFrame(draw);
})();

/* Falling hearts burst */
function burst(n = 40) {
  const set = ["💖", "💗", "💘", "🌹", "✨", "💕"];
  for (let k = 0; k < n; k++) {
    const e = document.createElement("span");
    e.className = "fall";
    e.textContent = set[k % set.length];
    e.style.left = Math.random() * 100 + "vw";
    e.style.fontSize = 18 + Math.random() * 26 + "px";
    e.style.animationDuration = 2.5 + Math.random() * 3 + "s";
    e.style.animationDelay = Math.random() * 1.2 + "s";
    document.body.appendChild(e);
    setTimeout(() => e.remove(), 7500);
  }
}

/* Puzzle 1: sliding photo puzzle (3x3) */
const slide = $("slide");
slide.style.setProperty("--img", `url(${CONFIG.photos[0].src})`);
let tiles, moves;
function newSlide() {
  tiles = [...Array(9).keys()]; moves = 0;
  let empty = 8, last = -1;
  for (let k = 0; k < 200; k++) {
    const nb = near(empty).filter((x) => x !== last);
    const pick = nb[Math.floor(Math.random() * nb.length)];
    [tiles[empty], tiles[pick]] = [tiles[pick], tiles[empty]];
    last = empty; empty = pick;
  }
  slide.classList.remove("done"); $("win1").textContent = ""; $("moves").textContent = 0;
  renderSlide();
}
function near(p) {
  const r = Math.floor(p / 3), c = p % 3, out = [];
  if (r > 0) out.push(p - 3); if (r < 2) out.push(p + 3);
  if (c > 0) out.push(p - 1); if (c < 2) out.push(p + 1);
  return out;
}
function renderSlide() {
  slide.innerHTML = "";
  tiles.forEach((v, pos) => {
    const t = document.createElement("button");
    t.className = "tile" + (v === 8 ? " empty" : "");
    t.setAttribute("aria-label", v === 8 ? "empty" : "piece " + (v + 1));
    t.style.backgroundPosition = `${(v % 3) * 50}% ${Math.floor(v / 3) * 50}%, center`;
    t.onclick = () => {
      const e = tiles.indexOf(8);
      if (!near(pos).includes(e)) return;
      [tiles[e], tiles[pos]] = [tiles[pos], tiles[e]];
      $("moves").textContent = ++moves;
      renderSlide();
      if (tiles.every((x, k) => x === k)) {
        slide.classList.add("done"); $("win1").textContent = CONFIG.winPuzzle1; burst(30);
      }
    };
    slide.appendChild(t);
  });
}
$("shuffle").onclick = newSlide;
newSlide();

/* Puzzle 2: memory match */
const icons = ["💖", "🌹", "💌", "🧸", "🍫", "💍", "🌙", "✨"];
let open = [], tries = 0, found = 0;
[...icons, ...icons].sort(() => Math.random() - 0.5).forEach((ic) => {
  const c = document.createElement("button");
  c.className = "card";
  c.innerHTML = `<span class="front">❤</span><span class="back">${ic}</span>`;
  c.onclick = () => {
    if (open.length > 1 || c.classList.contains("on")) return;
    c.classList.add("on"); open.push(c);
    if (open.length < 2) return;
    $("tries").textContent = ++tries;
    const [a, b] = open;
    if (a.textContent === b.textContent) {
      a.classList.add("found"); b.classList.add("found"); open = [];
      if (++found === icons.length) { $("win2").textContent = CONFIG.winPuzzle2; burst(30); }
    } else setTimeout(() => { a.classList.remove("on"); b.classList.remove("on"); open = []; }, 800);
  };
  $("memory").appendChild(c);
});

/* Gallery */
CONFIG.photos.forEach((p, k) => {
  const f = document.createElement("figure");
  f.style.setProperty("--r", (k % 2 ? 3 : -3) + "deg");
  f.innerHTML = `<img src="${p.src}" alt="${p.caption}" loading="lazy" onerror="this.alt='Add ${p.src}'"><figcaption>${p.caption}</figcaption>`;
  $("gallery").appendChild(f);
});

/* The big question: "No" runs away, "Yes" grows */
const no = $("no"), yes = $("yes");
let scale = 1;
function dodge() {
  scale += 0.18; yes.style.transform = `scale(${scale})`;
  no.style.position = "absolute";
  no.style.left = Math.random() * 70 + "%";
  no.style.top = Math.random() * 60 + "px";
}
no.onmouseenter = dodge;
no.onclick = dodge;
no.ontouchstart = (e) => { e.preventDefault(); dodge(); };
yes.onclick = () => {
  $("q").textContent = "I knew it. I love you! 💍";
  no.remove(); yes.remove();
  $("letter").textContent = CONFIG.letter + CONFIG.yourName;
  $("letter").hidden = false;
  burst(80);
};
