/* =========================================================
   ✏️  EDIT THIS PART — everything about your friend lives here
   ========================================================= */
const CONFIG = {
  name: "Lama",                    // your friend's name
  birthday: "2004-12-15",          // their birth date (YYYY-MM-DD), used to count days alive
  from: "You know who",                     // you!
  avatar: "lama.jpeg",                    // emoji, or an image path like "photo.jpg"

  // Optional background music (a file next to index.html, e.g. "song.mp3"). Leave "" for none.
  music: "amara.mp3",
  music: "wasa3.mp3",

  // Their song of the year
  topSong: {
    title: "Amara",
    artist: "Lege-cy (or Lana del rey idk)",
    cover: "legecy.webp",                   // emoji, or an image path like "cover.jpg"
    plays: 505,                    // how many times you heard them play it 😅
  },

  // Top 5 memories of the year (shown like "top artists")
  topMemories: [
    { emoji: "👀", text: "We've met for the first (and only) time" },
    { emoji: "⚽", text: "When you started supporting Man City" },
    { emoji: "☕", text: "Rating Cilantro flavors and your snapchat yaps" },
    { emoji: "🎓", text: "Being closer to graduation" },
    { emoji: "💕", text: "Having you in my life <33" },
  ],

  // Big-number stat slides. Add or remove as many as you like.
  stats: [
    { before: "This year we sent each other", number: 18342, after: "messages", note: "About 70% were memes. No regrets." },
    { before: "You made me laugh for roughly", number: 9120, after: "minutes", note: "That puts you in the top 0.001% of funny people. Probably." },
    { before: "You were being racist", number: 702300, after: "times", note: "I see you nigga" },
  ],

  // Their "genre" this year
  genre: {
    name: "Chaotic Good",
    description: "Mixing big-hearted energy with questionable 3 a.m. decisions.",
  },

  // Their "aura" — two vibes + two colors
  aura: {
    vibes: ["Golden Retriever", "Sexy Fucker"],
    colors: ["#ff7ad9", "#ffd23f"],
  },

  // Your personal birthday message (line breaks are kept)
  message: `Happy birthday my love!
I already wished you but since you have exams and I can't get you a present,
so here's a virtual one
I hope that it made you feel happy!`,

  secondsPerSlide: 6,
};

/* =========================================================
   The rest makes it work — no need to touch it
   ========================================================= */

const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const isImg = (s) => /\.(png|jpe?g|gif|webp|avif|svg)$/i.test(s) || s.startsWith("http") || s.startsWith("data:");
const mediaBox = (cls, val) =>
  isImg(val) ? `<div class="${cls}" style="background-image:url('${esc(val)}')"></div>` : `<div class="${cls}">${esc(val)}</div>`;

const daysAlive = (() => {
  const b = new Date(CONFIG.birthday + "T00:00:00");
  return isNaN(b) ? 0 : Math.floor((Date.now() - b) / 86400000);
})();
const turningAge = (() => {
  const b = new Date(CONFIG.birthday + "T00:00:00");
  if (isNaN(b)) return null;
  const now = new Date();
  let age = now.getFullYear() - b.getFullYear();
  const hadBirthday = now.getMonth() > b.getMonth() || (now.getMonth() === b.getMonth() && now.getDate() >= b.getDate());
  return hadBirthday ? age : age + 1; // the age they're turning (or just turned)
})();

const palettes = [
  { bg: "#1ed760", fg: "#000", shape: "#ff4ecd" },
  { bg: "#5b5bff", fg: "#fff", shape: "#c3f53c" },
  { bg: "#6fd0fc", fg: "#000", shape: "#ffd23f" },
  { bg: "#c3f53c", fg: "#000", shape: "#5b5bff" },
  { bg: "#ff6b35", fg: "#000", shape: "#2a1a5e" },
  { bg: "#2a1a5e", fg: "#fff", shape: "#ff6b35" },
  { bg: "#ffd23f", fg: "#000", shape: "#e5383b" },
];
let pi = 0;
const nextPalette = () => palettes[pi++ % palettes.length];

function slide(inner, { center = false, shapes = true, pal = nextPalette() } = {}) {
  const deco = shapes
    ? `<div class="shape circle drift" style="width:220px;height:220px;background:${pal.shape};top:-60px;right:-70px"></div>
       <div class="shape ring drift" style="width:180px;height:180px;color:${pal.shape};bottom:-50px;left:-60px;opacity:.8"></div>`
    : "";
  return `<article class="slide ${center ? "center" : ""}" style="--slide-bg:${pal.bg};--slide-fg:${pal.fg}">${deco}${inner}</article>`;
}

function buildSlides() {
  const c = CONFIG;
  const s = [];

  // 1. Intro
  s.push(slide(`
    <p class="kicker r">Hey ${esc(c.name)} 👋</p>
    <h2 class="big r" style="--d:.4s">It's been quite a year.</h2>
    <p class="small r" style="--d:1s">Let's take a look back at what made it yours.</p>
  `));

  // 2. Days alive
  if (daysAlive > 0) {
    s.push(slide(`
      <p class="kicker r">You've been on this planet for</p>
      <div class="huge r pop" style="--d:.3s" data-count="${daysAlive}">0</div>
      <p class="kicker r" style="--d:.6s">days.</p>
      ${turningAge ? `<p class="small r" style="--d:1.4s">And now you're turning <b>${turningAge}</b>. Every single one of those days counted. 🌍</p>` : ""}
    `));
  }

  // 3. Top song
  const t = c.topSong;
  const sp = nextPalette();
  s.push(slide(`
    <p class="kicker r">Your song of the year was</p>
    <div class="r pop" style="--d:.4s">${mediaBox("album", t.cover)}</div>
    <h2 class="big r" style="--d:.8s">${esc(t.title)}</h2>
    <p class="small r" style="--d:1s">${esc(t.artist)}</p>
    <p class="small r" style="--d:1.6s">You played it <b>${Number(t.plays).toLocaleString()}</b> times. We all heard. 🎧</p>
    <div class="eq r" style="--d:1.8s"><span></span><span></span><span></span><span></span></div>
  `, { pal: sp }));

  // 4. Top memories
  s.push(slide(`
    <p class="kicker r">Your top memories this year</p>
    <ol class="toplist">
      ${c.topMemories.slice(0, 5).map((m, i) => `
        <li class="r" style="--d:${0.4 + i * 0.35}s">
          <span class="num">${i + 1}</span>
          <span class="emoji">${esc(m.emoji)}</span>
          <span>${esc(m.text)}</span>
        </li>`).join("")}
    </ol>
  `, { shapes: false }));

  // 5. Stats
  c.stats.forEach((st) => {
    s.push(slide(`
      <p class="kicker r">${esc(st.before)}</p>
      <div class="huge r pop" style="--d:.3s" data-count="${st.number}">0</div>
      <p class="kicker r" style="--d:.5s">${esc(st.after)}</p>
      ${st.note ? `<p class="small r" style="--d:1.5s">${esc(st.note)}</p>` : ""}
    `));
  });

  // 6. Genre
  s.push(slide(`
    <p class="kicker r">Your top genre this year</p>
    <h2 class="huge r spin" style="--d:.5s;font-size:clamp(3rem,17vw,5.5rem)">${esc(c.genre.name)}</h2>
    <p class="small r" style="--d:1.2s">${esc(c.genre.description)}</p>
  `));

  // 7. Aura
  const [c1, c2] = c.aura.colors;
  s.push(slide(`
    <p class="kicker r">Your aura this year</p>
    <div class="aura r pop" style="--d:.3s;background:conic-gradient(from 0deg, ${c1}, ${c2}, ${c1})"></div>
    <h2 class="big r" style="--d:.9s">${c.aura.vibes.map(esc).join(" &amp; ")}</h2>
    <p class="small r" style="--d:1.3s">Warm, loyal, a little dramatic, and impossible not to love.</p>
  `, { center: true, shapes: false, pal: { bg: "#111", fg: "#fff" } }));

  // 8. Message
  s.push(slide(`
    <p class="kicker r">One more thing…</p>
    <p class="letter r" style="--d:.5s">${esc(c.message)}</p>
    <p class="sig r" style="--d:1.2s">— ${esc(c.from)} 💛</p>
  `, { pal: { bg: "#ff4ecd", fg: "#000", shape: "#ffd23f" } }));

  // 9. Summary card
  s.push(slide(`
    <div class="summary r pop" style="--d:.2s;--card-bg:${sp.bg};--card-fg:${sp.fg}">
      <div class="s-head">
        ${mediaBox("avatar", c.avatar)}
        <h2>${esc(c.name)}'s<br/>Year Wrapped</h2>
      </div>
      <div class="grid">
        <div><div class="label">Top memories</div>
          <ol>${c.topMemories.slice(0, 5).map((m) => `<li>${esc(m.text)}</li>`).join("")}</ol></div>
        <div>
          <div class="label">Song of the year</div><div class="val">${esc(t.title)}</div>
          <div class="label" style="margin-top:.8rem">Top genre</div><div class="val">${esc(c.genre.name)}</div>
          <div class="label" style="margin-top:.8rem">Days alive</div><div class="val">${daysAlive.toLocaleString()}</div>
        </div>
      </div>
      <p class="foot">🎉 HAPPY BIRTHDAY${turningAge ? ` · ${turningAge}` : ""}</p>
    </div>
    <button class="pill-btn replay r" style="--d:1s" id="replay-btn">↺ Replay</button>
  `, { pal: { bg: "#121212", fg: "#fff", shape: "#1ed760" }, center: true }));

  $("#slides").innerHTML = s.join("");
}

/* ---------- Player ---------- */
let current = 0;
let slides = [];
let bars = [];
let startTime = 0;
let elapsedBefore = 0;
let paused = false;
let raf = null;
const DURATION = CONFIG.secondsPerSlide * 1000;

function setupProgress() {
  $("#progress").innerHTML = slides.map(() => `<div class="bar"><div class="fill"></div></div>`).join("");
  bars = [...document.querySelectorAll(".progress .bar")];
}

function countUp(el) {
  const target = Number(el.dataset.count);
  const dur = 1800;
  const t0 = performance.now();
  const step = (now) => {
    const p = Math.min(1, (now - t0) / dur);
    const eased = 1 - Math.pow(1 - p, 4);
    el.textContent = Math.round(target * eased).toLocaleString();
    if (p < 1 && el.closest(".slide").classList.contains("active")) requestAnimationFrame(step);
    else if (p >= 1) el.textContent = target.toLocaleString();
  };
  requestAnimationFrame(step);
}

function show(i) {
  current = Math.max(0, Math.min(slides.length - 1, i));
  slides.forEach((s, idx) => {
    s.classList.toggle("active", idx === current);
    // restart CSS animations for re-entered slides
    if (idx === current) {
      s.querySelectorAll(".r").forEach((el) => { el.style.animation = "none"; el.offsetHeight; el.style.animation = ""; });
    }
  });
  bars.forEach((b, idx) => {
    b.classList.toggle("done", idx < current);
    b.querySelector(".fill").style.width = idx < current ? "100%" : "0%";
  });
  slides[current].querySelectorAll("[data-count]").forEach((el) => { el.textContent = "0"; setTimeout(() => countUp(el), 300); });

  elapsedBefore = 0;
  startTime = performance.now();
  $("#story").classList.toggle("last", current === slides.length - 1);

  if (current === slides.length - 1) {
    bars[current].querySelector(".fill").style.width = "100%";
    setTimeout(fireConfetti, 400);
  }
}

function tick(now) {
  if (!paused && current < slides.length - 1) {
    const elapsed = elapsedBefore + (now - startTime);
    const pct = Math.min(100, (elapsed / DURATION) * 100);
    bars[current].querySelector(".fill").style.width = pct + "%";
    if (elapsed >= DURATION) show(current + 1);
  }
  raf = requestAnimationFrame(tick);
}

function pause() {
  if (paused) return;
  paused = true;
  elapsedBefore += performance.now() - startTime;
}
function resume() {
  if (!paused) return;
  paused = false;
  startTime = performance.now();
}

/* Tap / hold handling: a short tap navigates, a long press pauses */
function bindZone(el, dir) {
  let downAt = 0;
  el.addEventListener("pointerdown", () => { downAt = Date.now(); pause(); });
  el.addEventListener("pointerup", () => {
    const held = Date.now() - downAt > 250;
    resume();
    if (!held) show(current + dir);
  });
  el.addEventListener("pointerleave", resume);
  el.addEventListener("contextmenu", (e) => e.preventDefault());
}

/* ---------- Confetti ---------- */
function fireConfetti() {
  const cv = $("#confetti");
  const ctx = cv.getContext("2d");
  const rect = cv.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  cv.width = rect.width * dpr; cv.height = rect.height * dpr;
  ctx.scale(dpr, dpr);
  const colors = ["#1ed760", "#ff4ecd", "#5b5bff", "#ffd23f", "#c3f53c", "#ff6b35", "#fff"];
  const parts = Array.from({ length: 180 }, () => ({
    x: rect.width / 2 + (Math.random() - 0.5) * 60,
    y: rect.height * 0.35,
    vx: (Math.random() - 0.5) * 14,
    vy: -Math.random() * 14 - 4,
    size: Math.random() * 8 + 4,
    rot: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 0.3,
    color: colors[(Math.random() * colors.length) | 0],
    life: 0,
  }));
  const t0 = performance.now();
  (function frame(now) {
    ctx.clearRect(0, 0, rect.width, rect.height);
    parts.forEach((p) => {
      p.vy += 0.35; p.vx *= 0.99;
      p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      ctx.restore();
    });
    if (now - t0 < 4000) requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, rect.width, rect.height);
  })(t0);
}

/* ---------- Boot ---------- */
function init() {
  $("#start-name").textContent = CONFIG.name;
  buildSlides();
  slides = [...document.querySelectorAll(".slide")];
  setupProgress();

  const music = $("#music");
  const muteBtn = $("#mute-btn");
  if (CONFIG.music) {
    music.src = CONFIG.music;
    muteBtn.classList.remove("hidden");
    muteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      music.muted = !music.muted;
      muteBtn.textContent = music.muted ? "🔇" : "🔊";
    });
  }

  $("#start-btn").addEventListener("click", () => {
    $("#start").classList.add("hidden");
    $("#story").classList.remove("hidden");
    if (CONFIG.music) music.play().catch(() => {});
    show(0);
    if (!raf) raf = requestAnimationFrame(tick);
  });

  bindZone($("#tap-left"), -1);
  bindZone($("#tap-right"), +1);

  document.addEventListener("click", (e) => {
    if (e.target.id === "replay-btn") show(0);
  });

  document.addEventListener("keydown", (e) => {
    if ($("#story").classList.contains("hidden")) return;
    if (e.key === "ArrowRight") show(current + 1);
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === " ") { e.preventDefault(); paused ? resume() : pause(); }
  });
}

init();
