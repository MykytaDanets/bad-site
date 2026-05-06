/* =====================================================
   SURPRISE GIFTZ!! — Maximum Chaos Script
   Every comment explains which rule is broken
   ===================================================== */

/* ============================
   Cursor Trail — 30 coloured particles
   Rule broken: cursor trail, 30 dots follow mouse
   ============================ */

const TRAIL_COLORS = [
  '#ff0000','#ff6600','#ffff00','#00ff00','#00ffff',
  '#0000ff','#ff00ff','#ff0066','#00ff66','#6600ff',
];

const trailDots = [];
const mousePos = { x: 0, y: 0 };

for (let i = 0; i < 30; i++) {
  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  dot.style.background = TRAIL_COLORS[i % TRAIL_COLORS.length];
  dot.style.width = (4 + (i % 5)) + 'px';
  dot.style.height = (4 + (i % 5)) + 'px';
  document.body.appendChild(dot);
  trailDots.push({ el: dot, x: 0, y: 0 });
}

document.addEventListener('mousemove', e => {
  mousePos.x = e.clientX;
  mousePos.y = e.clientY;
});

(function animateTrail() {
  let x = mousePos.x, y = mousePos.y;
  trailDots.forEach((dot, i) => {
    dot.el.style.left = (dot.x - dot.el.offsetWidth / 2) + 'px';
    dot.el.style.top  = (dot.y - dot.el.offsetHeight / 2) + 'px';
    /* Each dot follows the one before it with a lag */
    const prev = i === 0 ? mousePos : trailDots[i - 1];
    dot.x += (prev.x - dot.x) * 0.4;
    dot.y += (prev.y - dot.y) * 0.4;
  });
  requestAnimationFrame(animateTrail);
})();

/* ============================
   Popup Sequence on Load
   Rule broken: multiple popups block content on load;
   close buttons have 8×8 px targets and no accessible name
   ============================ */

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.style.display = 'none';
}

/* 1. Cookie modal shows immediately */
/* (already visible in HTML — no hide needed) */

/* 2. Newsletter modal appears 2 seconds later, BLOCKING the cookie modal */
setTimeout(() => {
  const nl = document.getElementById('newsletter-modal');
  if (nl) nl.style.display = 'flex';
}, 2000);

/* 3. Toast with beep slides in from bottom-left */
setTimeout(() => {
  const toast = document.getElementById('offer-toast');
  if (toast) toast.classList.add('show');

  /* 3-beep sound effect */
  /* Rule broken: surprise sound on load */
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [0, 150, 300].forEach(delay => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'square';
      osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.3, ctx.currentTime + delay / 1000);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay / 1000 + 0.15);
      osc.start(ctx.currentTime + delay / 1000);
      osc.stop(ctx.currentTime + delay / 1000 + 0.15);
    });
  } catch (e) { /* AudioContext blocked — site still horrific */ }
}, 4000);

/* 4. Chat bubble bounces in from bottom-right */
setTimeout(() => {
  const bubble = document.getElementById('chat-bubble');
  if (bubble) bubble.classList.add('show');
}, 5000);

/* ============================
   Random Ding — every 30–90 seconds
   Rule broken: hidden audio plays at random intervals
   ============================ */

function scheduleDing() {
  const delay = 30000 + Math.random() * 60000; /* 30–90 seconds */
  setTimeout(() => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.value = 1047; /* C6 */
      gain.gain.setValueAtTime(0.4, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
      osc.start();
      osc.stop(ctx.currentTime + 0.8);
    } catch (e) { /* ok */ }
    scheduleDing(); /* schedule the next one */
  }, delay);
}

scheduleDing();

/* ============================
   Auto-Rotating Carousel — 1.5 seconds, no pause
   Rule broken: auto-carousel; no pause button;
   clicking dots re-randomises order
   ============================ */

let carouselIndex = 0;
const carouselInner = document.getElementById('carousel-inner');
const SLIDE_COUNT = 4;

setInterval(() => {
  if (!carouselInner) return;
  carouselIndex = (carouselIndex + 1) % SLIDE_COUNT;
  carouselInner.style.transform = `translateX(-${carouselIndex * 25}%)`;
}, 1500); /* Rule broken: 1.5-second advance, no pause button */

/* Rule broken: clicking nav dots re-randomises slide order */
function randomiseCarousel() {
  if (!carouselInner) return;
  carouselIndex = Math.floor(Math.random() * SLIDE_COUNT);
  carouselInner.style.transform = `translateX(-${carouselIndex * 25}%)`;
}

/* ============================
   Fake Stock Counter — resets to 3 on every page load
   Rule broken: fake urgency, always "only 3 left"
   ============================ */

document.querySelectorAll('.stock-num').forEach(el => {
  el.textContent = '3'; /* Always resets to 3 — regardless of actual inventory */
});

/* ============================
   Video controls hidden for first 5 seconds
   Rule broken: autoplay video, controls hidden on load
   ============================ */

const heroVideo = document.getElementById('hero-video');
const videoControls = document.getElementById('video-controls');

if (heroVideo) {
  heroVideo.muted = false; /* Rule broken: full volume */
  setTimeout(() => {
    if (videoControls) videoControls.style.display = 'block';
  }, 5000); /* Rule broken: controls hidden for 5 seconds */
}

/* ============================
   Keystroke validation (homepage version — product search)
   Full form validation is in checkout.html inline script
   ============================ */

/* Rule broken: validates on every keystroke if any search field exists */
document.querySelectorAll('input[data-live-validate]').forEach(input => {
  input.addEventListener('input', function () {
    const errorEl = document.getElementById(this.id + '-error');
    if (!errorEl) return;
    /* Immediately flags any input under 2 chars */
    if (this.value.length > 0 && this.value.length < 2) {
      errorEl.textContent = 'Must be at least 2 characters.';
      errorEl.classList.add('show');
    } else {
      errorEl.classList.remove('show');
    }
  });
});
