/* =========================================================
   Background music for the Harry Potter pages
   (hpspells.html and bridge.html)

   - It plays hp-music.mp3: "From Here" by Tanner Helland, from
     https://github.com/tannerhelland/free-music (Creative Commons
     Attribution licence, so the small credit link must stay on the page).
     To use another track, replace the file (or change MUSIC_FILE) and
     update CREDIT_TEXT / CREDIT_LINK below.
   - If the file is missing, it falls back to a built-in, original
     music-box tune generated in the browser.
   - Browsers don't allow sound until the visitor interacts with the page,
     so music starts on the first tap / click / key press.
   - The small button in the top-left corner turns it on and off; the
     choice is remembered, and the music carries on between the two pages.
   ========================================================= */
(function () {
  const MUSIC_FILE = "hp-music.mp3";
  const VOLUME = 0.35;
  const KEY_MUTED = "hpMusicMuted";
  const KEY_TIME = "hpMusicTime";

  let muted = sessionStorage.getItem(KEY_MUTED) === "1";
  let started = false;

  /* ---------- Toggle button ---------- */
  const btn = document.createElement("button");
  btn.className = "hp-music-btn";
  btn.type = "button";
  const css = document.createElement("style");
  css.textContent = `
    .hp-music-btn {
      position: fixed; z-index: 60;
      top: max(14px, env(safe-area-inset-top)); left: max(14px, env(safe-area-inset-left));
      display: inline-flex; align-items: center; gap: .45em;
      padding: .5em 1em; border-radius: 999px;
      font: 600 14px "Cinzel", Georgia, serif; letter-spacing: .04em;
      color: #fcd99a; background: rgba(20, 16, 12, .55);
      border: 1px solid rgba(242, 166, 90, .55);
      -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px);
      cursor: pointer; -webkit-tap-highlight-color: transparent;
      transition: opacity .2s ease, transform .15s ease;
    }
    .hp-music-btn:active { transform: scale(.95); }
    .hp-music-btn.is-off { opacity: .6; }
    .hp-music-btn .note { display: inline-block; }
    .hp-music-btn.is-playing .note { animation: hpNote 1.6s ease-in-out infinite; }
    @keyframes hpNote { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }
    @media (prefers-reduced-motion: reduce) { .hp-music-btn.is-playing .note { animation: none; } }
    .hp-music-credit {
      position: fixed; z-index: 55;
      left: max(14px, env(safe-area-inset-left)); bottom: max(10px, env(safe-area-inset-bottom));
      font: 11px Georgia, serif; color: rgba(252, 217, 154, .55); text-decoration: none;
    }
    .hp-music-credit:hover { color: #fcd99a; text-decoration: underline; }
    @media (max-width: 600px) { .hp-music-credit { left: 50%; transform: translateX(-50%); bottom: max(4px, env(safe-area-inset-bottom)); white-space: nowrap; } }
  `;
  document.head.appendChild(css);

  function renderBtn() {
    const playing = started && !muted;
    btn.classList.toggle("is-off", muted);
    btn.classList.toggle("is-playing", playing);
    btn.setAttribute("aria-label", muted ? "Turn music on" : "Turn music off");
    btn.innerHTML = `<span class="note">${muted ? "🔇" : "♪"}</span>${muted ? "Music off" : started ? "Music on" : "Tap for music"}`;
  }

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!started && !muted) { play(); return; } // first tap on "Tap for music"
    muted = !muted;
    sessionStorage.setItem(KEY_MUTED, muted ? "1" : "0");
    if (muted) pause(); else play();
    renderBtn();
  });

  /* ---------- Built-in tune (original composition) ---------- */
  // A slow 3/4 music-box waltz in E minor: arpeggiated chords with a
  // simple melody on top, a soft low pad and a little echo.
  function buildSynth(ctx, master) {

    // gentle echo for a dreamy feel
    const delay = ctx.createDelay(1);
    delay.delayTime.value = 0.42;
    const fb = ctx.createGain(); fb.gain.value = 0.32;
    const wet = ctx.createGain(); wet.gain.value = 0.35;
    delay.connect(fb); fb.connect(delay); delay.connect(wet); wet.connect(master);

    const hz = (n) => 440 * Math.pow(2, (n - 69) / 12); // MIDI note -> Hz

    function bell(note, t, vel = 0.25, len = 1.6) {
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(vel, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0008, t + len);
      g.connect(master); g.connect(delay);
      [[1, 1], [2, 0.32], [4.01, 0.08]].forEach(([mult, amp]) => {
        const o = ctx.createOscillator();
        const og = ctx.createGain();
        o.type = "sine";
        o.frequency.value = hz(note) * mult;
        og.gain.value = amp;
        o.connect(og); og.connect(g);
        o.start(t); o.stop(t + len + 0.05);
      });
    }

    function pad(note, t, len) {
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.1, t + len * 0.35);
      g.gain.linearRampToValueAtTime(0, t + len);
      g.connect(master);
      [0, 7].forEach((iv) => {
        const o = ctx.createOscillator();
        o.type = "triangle";
        o.frequency.value = hz(note + iv);
        o.connect(g);
        o.start(t); o.stop(t + len + 0.05);
      });
    }

    // chords as MIDI roots + chord tones; 8 bars, each one 3/4 bar
    const E3 = 52, C3 = 48, A2 = 45, B2 = 47, G2 = 43, D3 = 50;
    const bars = [
      { root: E3, tones: [64, 67, 71, 76] },      // Em
      { root: C3, tones: [64, 67, 72, 76] },      // C
      { root: A2, tones: [64, 69, 72, 76] },      // Am
      { root: B2, tones: [63, 66, 71, 75] },      // B
      { root: E3, tones: [64, 67, 71, 76] },      // Em
      { root: G2, tones: [62, 67, 71, 74] },      // G
      { root: C3, tones: [64, 67, 72, 76] },      // C
      { root: B2, tones: [63, 66, 69, 71] },      // B7
      { root: E3, tones: [64, 67, 71, 76] },      // Em
      { root: D3, tones: [62, 66, 69, 74] },      // D
      { root: C3, tones: [64, 67, 72, 76] },      // C
      { root: B2, tones: [63, 66, 71, 75] },      // B
    ];
    // melody: [bar, beat-in-eighths, note, length in eighths]
    const melody = [
      [0, 0, 83, 4], [0, 4, 79, 2],
      [1, 0, 84, 3], [1, 3, 83, 1], [1, 4, 79, 2],
      [2, 0, 81, 4], [2, 4, 76, 2],
      [3, 0, 78, 6],
      [4, 0, 79, 2], [4, 2, 83, 2], [4, 4, 88, 2],
      [5, 0, 86, 3], [5, 3, 83, 1], [5, 4, 79, 2],
      [6, 0, 84, 2], [6, 2, 83, 2], [6, 4, 81, 2],
      [7, 0, 83, 6],
      [8, 0, 88, 3], [8, 3, 86, 1], [8, 4, 83, 2],
      [9, 0, 81, 4], [9, 4, 78, 2],
      [10, 0, 79, 2], [10, 2, 81, 2], [10, 4, 76, 2],
      [11, 0, 75, 3], [11, 3, 78, 1], [11, 4, 71, 2],
    ];
    const pattern = [0, 1, 2, 3, 2, 1]; // up-and-down arpeggio in eighths
    const eighth = 60 / 72 / 2; // 72 bpm
    const barLen = eighth * 6;

    let nextBar = 0, nextTime = 0, timer = null;

    function scheduleBar(i, t) {
      const b = bars[i];
      pad(b.root - 12, t, barLen + 0.3);
      pattern.forEach((k, step) => bell(b.tones[k] - 12, t + step * eighth, step === 0 ? 0.26 : 0.17, 1.3));
      melody.filter((m) => m[0] === i).forEach(([, at, note, len]) =>
        bell(note - 12, t + at * eighth, 0.38, Math.max(1.4, len * eighth + 0.9)));
    }

    function tick() {
      while (nextTime < ctx.currentTime + 0.6) {
        scheduleBar(nextBar, nextTime);
        nextTime += barLen;
        nextBar = (nextBar + 1) % bars.length;
      }
    }

    return {
      start() {
        if (timer) return;
        nextTime = ctx.currentTime + 0.1;
        timer = setInterval(tick, 150);
        tick();
      },
      stop() { clearInterval(timer); timer = null; },
    };
  }

  /* ---------- One audio graph for both sources ---------- */
  // Everything goes through a single AudioContext and gain node, so volume
  // and fades work the same everywhere (iPhones ignore audio.volume), and
  // the context is unlocked inside the visitor's first tap.
  let hasFile = null; // unknown until the check below answers
  const fileCheck = fetch(MUSIC_FILE, { method: "HEAD", cache: "no-store" })
    .then((r) => (hasFile = r.ok && !/text\/html/.test(r.headers.get("content-type") || "")))
    .catch(() => (hasFile = false));

  let ctx = null, master = null, audio = null, synth = null, stopTimer = null;

  function ensureGraph() {
    if (ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    return true;
  }

  function fadeTo(v, secs) {
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(v, now + secs);
  }

  function useFile() {
    if (!audio) {
      audio = new Audio(MUSIC_FILE);
      audio.loop = true;
      audio.preload = "auto";
      audio.setAttribute("playsinline", "");
      const saved = parseFloat(sessionStorage.getItem(KEY_TIME) || "0");
      if (saved) audio.addEventListener("loadedmetadata", () => { if (saved < audio.duration) audio.currentTime = saved; }, { once: true });
      ctx.createMediaElementSource(audio).connect(master);
    }
    audio.play().catch(() => {});
  }

  function useSynth() {
    if (!synth) synth = buildSynth(ctx, master);
    synth.start();
  }

  function play() {
    if (muted || !ensureGraph()) return;
    clearTimeout(stopTimer);
    const resumed = ctx.resume ? ctx.resume() : Promise.resolve();
    const go = () => {
      if (muted || ctx.state !== "running") return; // browser still blocking sound
      hasFile ? useFile() : useSynth();
      fadeTo(VOLUME, 1.5);
      if (!started) { started = true; stopListening(); }
      renderBtn();
    };
    Promise.all([resumed, fileCheck]).then(go, go);
  }

  function pause() {
    if (!ctx) return;
    fadeTo(0, 0.4);
    clearTimeout(stopTimer);
    stopTimer = setTimeout(() => {
      if (audio) audio.pause();
      if (synth) synth.stop();
      ctx.suspend();
    }, 450);
  }

  // Only real taps, clicks and key presses count as permission to play sound
  // (a scroll does not), so keep listening until the browser allows it.
  const GESTURES = ["pointerup", "touchend", "click", "keydown"];
  const firstGesture = (e) => {
    if (e.target && e.target.closest && e.target.closest(".hp-music-btn")) return; // the button handles itself
    if (!started) play();
  };
  function stopListening() { GESTURES.forEach((ev) => window.removeEventListener(ev, firstGesture, true)); }
  GESTURES.forEach((ev) => window.addEventListener(ev, firstGesture, true));

  // carry the song's position over to the next page
  window.addEventListener("pagehide", () => {
    if (audio) sessionStorage.setItem(KEY_TIME, String(audio.currentTime || 0));
  });

  // Credit for the music file (required by its Creative Commons licence).
  // Change these if you swap hp-music.mp3 for another track.
  const CREDIT_TEXT = "Music: \u201cFrom Here\u201d by Tanner Helland (CC BY 4.0)";
  const CREDIT_LINK = "https://github.com/tannerhelland/free-music";
  const credit = document.createElement("a");
  credit.className = "hp-music-credit";
  credit.href = CREDIT_LINK;
  credit.target = "_blank";
  credit.rel = "noopener";
  credit.textContent = CREDIT_TEXT;

  function mount() {
    document.body.appendChild(btn);
    renderBtn();
    fileCheck.then(() => { if (hasFile) document.body.appendChild(credit); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
