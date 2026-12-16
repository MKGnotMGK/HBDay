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

let summaryPal = { bg: "#1ed760", fg: "#000" };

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
  summaryPal = sp;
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
    <div class="end-actions r" style="--d:1s">
      <button class="pill-btn replay" id="replay-btn">↺ Replay</button>
      <button class="pill-btn share-story" id="share-btn">Share to story</button>
    </div>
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
    if (isPhone()) prepareStoryImage(); // get the image ready before the tap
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

/* ---------- Share to Instagram story (phones only) ---------- */
// A web page can't post to Instagram by itself. Instead we draw the summary
// card as a 1080x1920 story image and hand it to the phone's share sheet,
// where "Instagram → Stories" is one of the choices. Phones without a share
// sheet get the image to save, plus a button that opens Instagram.
function isPhone() {
  return window.matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) < 600;
}

let storyFilePromise = null;
function prepareStoryImage() {
  if (!storyFilePromise) storyFilePromise = drawStoryImage().catch((err) => { storyFilePromise = null; throw err; });
  return storyFilePromise;
}

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapLines(ctx, text, maxWidth) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let line = "";
  words.forEach((w) => {
    const test = line ? line + " " + w : w;
    if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = w; }
    else line = test;
  });
  if (line) lines.push(line);
  return lines;
}

async function drawStoryImage() {
  const c = CONFIG;
  const W = 1080, H = 1920;
  const F = '"Space Grotesk", system-ui, sans-serif';
  try { await Promise.all([document.fonts.load(`700 60px "Space Grotesk"`), document.fonts.load(`500 40px "Space Grotesk"`)]); } catch (e) {}
  const avatar = isImg(c.avatar) ? await loadImage(c.avatar) : null;

  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const ctx = cv.getContext("2d");

  // background + shapes, like the last slide
  ctx.fillStyle = "#121212"; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#1ed760";
  ctx.beginPath(); ctx.arc(W - 40, 170, 300, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#1ed760"; ctx.lineWidth = 60;
  ctx.beginPath(); ctx.arc(70, H - 130, 230, 0, Math.PI * 2); ctx.stroke();
  const confetti = ["#1ed760", "#ff4ecd", "#5b5bff", "#ffd23f", "#c3f53c", "#ff6b35", "#fff"];
  for (let i = 0; i < 70; i++) {
    ctx.save();
    ctx.translate(Math.random() * W, Math.random() * H);
    ctx.rotate(Math.random() * Math.PI);
    ctx.fillStyle = confetti[i % confetti.length];
    ctx.globalAlpha = 0.85;
    ctx.fillRect(-12, -5, 24, 10);
    ctx.restore();
  }

  // measure the card's content first so it can be centred
  const pad = 64, cardX = 80, cardW = W - 160;
  const colGap = 48, leftW = Math.round((cardW - pad * 2 - colGap) * 0.56), rightW = cardW - pad * 2 - colGap - leftW;
  ctx.font = `700 38px ${F}`;
  const memories = c.topMemories.slice(0, 5).map((m, i) => wrapLines(ctx, m.text, leftW - 50).map((l, j) => ({ l, n: j === 0 ? i + 1 : null })));
  const memLines = memories.flat();
  const lineH = 50;
  const headH = 170, labelH = 44, gapAfterHead = 56;
  const leftH = labelH + memLines.length * lineH + (memories.length - 1) * 12;
  const rightH = 3 * (labelH + 56) + 2 * 40;
  const bodyH = Math.max(leftH, rightH);
  const footH = 90;
  const cardH = pad + headH + gapAfterHead + bodyH + footH + pad;
  const cardY = Math.round((H - cardH) / 2) + 20;

  // card
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.45)"; ctx.shadowBlur = 80; ctx.shadowOffsetY = 30;
  ctx.fillStyle = summaryPal.bg;
  roundRect(ctx, cardX, cardY, cardW, cardH, 40); ctx.fill();
  ctx.restore();
  const fg = summaryPal.fg;
  ctx.fillStyle = fg; ctx.textBaseline = "top";

  // header: avatar + title
  let x = cardX + pad, y = cardY + pad;
  ctx.save();
  roundRect(ctx, x, y, headH, headH, 22); ctx.clip();
  if (avatar) {
    const s = Math.min(avatar.width, avatar.height);
    ctx.drawImage(avatar, (avatar.width - s) / 2, (avatar.height - s) / 2, s, s, x, y, headH, headH);
  } else {
    ctx.fillStyle = "rgba(0,0,0,.15)"; ctx.fillRect(x, y, headH, headH);
    ctx.fillStyle = fg; ctx.font = `90px ${F}`; ctx.textAlign = "center";
    ctx.fillText(c.avatar, x + headH / 2, y + 35); ctx.textAlign = "left";
  }
  ctx.restore();
  ctx.fillStyle = fg;
  ctx.font = `700 70px ${F}`;
  ctx.fillText(`${c.name}'s`, x + headH + 40, y + 12);
  ctx.fillText("Year Wrapped", x + headH + 40, y + 92);

  // left column: memories
  y += headH + gapAfterHead;
  const label = (t, lx, ly) => {
    ctx.globalAlpha = 0.7; ctx.font = `500 28px ${F}`;
    ctx.fillText(t.toUpperCase().split("").join(String.fromCharCode(8202)), lx, ly);
    ctx.globalAlpha = 1;
  };
  label("Top memories", x, y);
  let ly = y + labelH;
  ctx.font = `700 38px ${F}`;
  memories.forEach((lines) => {
    lines.forEach(({ l, n }) => {
      if (n) ctx.fillText(n + ".", x, ly);
      ctx.fillText(l, x + 50, ly);
      ly += lineH;
    });
    ly += 12;
  });

  // right column: song, genre, days
  const rx = x + leftW + colGap;
  let ry = y;
  [["Song of the year", c.topSong.title], ["Top genre", c.genre.name], ["Days alive", daysAlive.toLocaleString()]].forEach(([k, v]) => {
    label(k, rx, ry);
    ctx.font = `700 42px ${F}`;
    const vl = wrapLines(ctx, v, rightW);
    vl.forEach((l, i) => ctx.fillText(l, rx, ry + labelH + i * 50));
    ry += labelH + vl.length * 50 + 40;
  });

  // foot
  ctx.globalAlpha = 0.85; ctx.font = `700 36px ${F}`;
  ctx.fillText(`🎉 HAPPY BIRTHDAY${turningAge ? " · " + turningAge : ""}`, x, cardY + cardH - pad - 44);
  ctx.globalAlpha = 1;

  const blob = await new Promise((r) => cv.toBlob(r, "image/png"));
  const name = `${c.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-wrapped.png`;
  return { blob, url: URL.createObjectURL(blob), file: new File([blob], name, { type: "image/png" }) };
}

async function shareToStory() {
  const btn = $("#share-btn");
  const wasReady = !!storyFilePromise;
  btn.disabled = true; btn.textContent = "Getting it ready…";
  let story;
  try { story = await prepareStoryImage(); }
  catch (e) { btn.disabled = false; btn.textContent = "Share to story"; return; }
  btn.disabled = false; btn.textContent = "Share to story";

  if (navigator.canShare && navigator.canShare({ files: [story.file] })) {
    try {
      await navigator.share({ files: [story.file] });
      return;
    } catch (err) {
      if (err && err.name === "AbortError") return; // they closed the share sheet
      // Some browsers refuse if the image wasn't ready at the moment of the tap:
      // fall through and show the image with its own share button.
      if (!wasReady) return showStoryPreview(story, true);
    }
  }
  showStoryPreview(story, false);
}

function showStoryPreview(story, canRetryShare) {
  let ov = $("#story-preview");
  if (!ov) {
    ov = document.createElement("div");
    ov.id = "story-preview";
    ov.className = "story-preview";
    $("#app").appendChild(ov);
    ov.addEventListener("click", (e) => { if (e.target === ov || e.target.closest(".sp-close")) ov.remove(); });
  }
  ov.innerHTML = `
    <div class="sp-sheet">
      <img src="${story.url}" alt="Your Wrapped, as a story image" />
      <p class="sp-tip">${canRetryShare ? "Tap Share and pick <b>Instagram → Stories</b>." : "Press and hold the image to save it, then add it to your Instagram story."}</p>
      <div class="sp-actions">
        ${canRetryShare ? `<button class="pill-btn share-story sp-share">Share</button>` : `<a class="pill-btn share-story" href="${story.url}" download="${story.file.name}">Save image</a>`}
        <a class="pill-btn sp-insta" href="instagram://story-camera">Open Instagram</a>
      </div>
      <button class="sp-close" aria-label="Close">✕</button>
    </div>`;
  const again = ov.querySelector(".sp-share");
  if (again) again.addEventListener("click", () => navigator.share({ files: [story.file] }).then(() => ov.remove()).catch(() => {}));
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
    if (e.target.closest("#replay-btn")) show(0);
    if (e.target.closest("#share-btn")) shareToStory();
  });
  document.body.classList.toggle("is-phone", isPhone());

  document.addEventListener("keydown", (e) => {
    if ($("#story").classList.contains("hidden")) return;
    if (e.key === "ArrowRight") show(current + 1);
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === " ") { e.preventDefault(); paused ? resume() : pause(); }
  });
}

init();
