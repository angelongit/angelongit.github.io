// Intro screen: fills a 16-cell bar like one LCD row, then fades. Any key, click or tap skips it.
const root = document.documentElement;
const boot = document.getElementById('boot');
let booted = false;
function finishBoot() {
  if (booted) return;
  booted = true;
  boot.classList.add('is-done');
  root.classList.remove('booting');
  setTimeout(() => boot.remove(), 450);
}
if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  finishBoot();
} else {
  const cells = boot.querySelectorAll('.boot-bar i');
  let i = 0;
  const timer = setInterval(() => {
    cells[i++].classList.add('on');
    if (i === cells.length) {
      clearInterval(timer);
      document.getElementById('boot-status').textContent = 'READY';
      setTimeout(finishBoot, 450);
    }
  }, 100);
  for (const type of ['keydown', 'pointerdown', 'wheel', 'touchstart']) {
    addEventListener(type, () => { clearInterval(timer); finishBoot(); }, { once: true, passive: true });
  }
}

// Hero LCD: 2 rows of 16 character cells, with a blinking cursor after line 2.
const lcd = document.getElementById('lcd');
for (const line of [lcd.dataset.line1, lcd.dataset.line2]) {
  const row = line.padEnd(16).slice(0, 16);
  for (const ch of row) lcd.append(Object.assign(document.createElement('span'), { textContent: ch }));
}
lcd.children[16 + lcd.dataset.line2.length]?.classList.add('lcd-cursor');

// Spotify: data-spotify takes a normal share link, so changing the song is one paste.
for (const frame of document.querySelectorAll('[data-spotify]')) {
  const url = new URL(frame.dataset.spotify);
  frame.src = `https://open.spotify.com/embed${url.pathname}?theme=0`;
}

// Four favorites: deal in on scroll, tap to flip on touch screens.
const faves = document.querySelector('.faves');
new IntersectionObserver(([entry], obs) => {
  if (entry.isIntersecting) { faves.classList.add('in'); obs.disconnect(); }
}, { threshold: 0.3 }).observe(faves);
// Mouse users flip on hover and keyboard users on focus (both in CSS), so clicks only matter on touch.
if (!matchMedia('(hover: hover)').matches) {
  for (const fave of faves.children) fave.addEventListener('click', () => fave.classList.toggle('flipped'));
}
