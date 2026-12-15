// Intro screen: fills a 16-cell bar like one LCD row, then fades. Any key, click or tap skips it.
const root = document.documentElement;
const boot = document.getElementById('boot');
let booted = false;
if (!matchMedia('(hover: hover)').matches) boot.querySelector('.boot-skip').textContent = 'TAP TO SKIP';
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
const cells = Array.from({ length: 32 }, () => lcd.appendChild(document.createElement('span')));
function show(line1, line2) {
  const chars = line1.padEnd(16).slice(0, 16) + line2.padEnd(16).slice(0, 16);
  cells.forEach((cell, i) => { cell.textContent = chars[i]; cell.classList.remove('lcd-cursor'); });
  cells[16 + Math.min(line2.length, 15)].classList.add('lcd-cursor');
}
const home = [lcd.dataset.line1, lcd.dataset.line2];
show(...home);

// Click or tap cycles through screens VaultLink really showed, kept to the 8 columns its LCD could light.
const screens = [home, ['PIN:', 'OPEN'], ['PIN:', 'LOCKED'], ['PIN:', 'LOCKOUT']];
let screen = 0;
let typed = '';
document.getElementById('lcd-module').addEventListener('click', () => {
  typed = '';
  screen = (screen + 1) % screens.length;
  show(...screens[screen]);
});

// Typing writes to line 2 while the LCD is on screen. Escape puts the greeting back.
let lcdOnScreen = true;
new IntersectionObserver(([entry]) => { lcdOnScreen = entry.isIntersecting; }).observe(lcd);
addEventListener('keydown', (e) => {
  // boot.isConnected: the key that skips the intro should not also type
  if (boot.isConnected || !lcdOnScreen || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'Backspace') typed = typed.slice(0, -1);
  else if (e.key === 'Escape') typed = '';
  else if (/^[!-~]$/.test(e.key) || (e.key === ' ' && typed)) typed += e.key.toUpperCase();
  else return;  // Tab, arrows and a leading space keep their normal jobs
  e.preventDefault();
  screen = 0;
  show(home[0], typed ? typed.slice(-15) : home[1]);
});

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
