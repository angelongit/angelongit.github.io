const root = document.documentElement;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Hero LCD: 2 rows of 16 character cells and a blinking cursor.
const lcd = document.getElementById('lcd');
const cells = Array.from({ length: 32 }, () => lcd.appendChild(document.createElement('span')));
function show(line1, line2, cursor = 16 + Math.min(line2.length, 15)) {
  const chars = line1.padEnd(16).slice(0, 16) + line2.padEnd(16).slice(0, 16);
  cells.forEach((cell, i) => { cell.textContent = chars[i]; cell.classList.toggle('lcd-cursor', i === cursor); });
}
const home = [lcd.dataset.line1, lcd.dataset.line2];

// Power-on, every visit: the bus trace draws in (CSS), then the PWR LED and backlight come on
// and the greeting writes itself one character at a time, like the HD44780 does.
let typer;
if (reduceMotion) {
  root.classList.add('powered');
  show(...home);
} else {
  show('', '', 0);
  setTimeout(() => {
    root.classList.add('powered');
    let n = 0;
    typer = setInterval(() => {
      n++;
      const a = home[0].slice(0, n);
      const b = home[1].slice(0, Math.max(0, n - home[0].length));
      show(a, b, b.length ? undefined : Math.min(n, 15));
      if (n >= home[0].length + home[1].length) clearInterval(typer);
    }, 45);
  }, 650);
}

// Click or tap cycles through screens VaultLink really showed, kept to the 8 columns its LCD could light.
const screens = [home, ['PIN:', 'OPEN'], ['PIN:', 'LOCKED'], ['PIN:', 'LOCKOUT']];
let screen = 0;
let typed = '';
document.getElementById('lcd-module').addEventListener('click', () => {
  clearInterval(typer);
  typed = '';
  screen = (screen + 1) % screens.length;
  show(...screens[screen]);
});

// Typing writes to line 2 while the LCD is on screen. Escape puts the greeting back.
let lcdOnScreen = true;
new IntersectionObserver(([entry]) => { lcdOnScreen = entry.isIntersecting; }).observe(lcd);
addEventListener('keydown', (e) => {
  if (!lcdOnScreen || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'Backspace') typed = typed.slice(0, -1);
  else if (e.key === 'Escape') typed = '';
  else if (/^[!-~]$/.test(e.key) || (e.key === ' ' && typed)) typed += e.key.toUpperCase();
  else return;  // Tab, arrows and a leading space keep their normal jobs
  e.preventDefault();
  clearInterval(typer);
  screen = 0;
  show(home[0], typed ? typed.slice(-15) : home[1]);
});

// Current flows down the bus trace to the section crossing the middle of the screen, and its via lights.
const bus = document.querySelector('.bus');
const sections = [...bus.querySelectorAll(':scope > section[id]')];
const spy = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    const heading = entry.target.querySelector('h2');
    sections.forEach((s) => s.classList.toggle('lit', s === entry.target));
    const y = heading ? heading.getBoundingClientRect().top - bus.getBoundingClientRect().top + heading.offsetHeight / 2 : 0;
    bus.style.setProperty('--p', (y / bus.offsetHeight).toFixed(4));
  }
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach((s) => spy.observe(s));

// Spotify: data-spotify takes a normal share link, so changing the song is one paste.
for (const frame of document.querySelectorAll('[data-spotify]')) {
  const url = new URL(frame.dataset.spotify);
  frame.addEventListener('load', () => frame.parentElement.classList.add('loaded'), { once: true });
  frame.src = `https://open.spotify.com/embed${url.pathname}?theme=0`;
}

// Four favorites: mouse users flip on hover and keyboard users on focus (both in CSS), so taps only matter on touch.
if (!matchMedia('(hover: hover)').matches) {
  for (const fave of document.querySelectorAll('.fave')) fave.addEventListener('click', () => fave.classList.toggle('flipped'));
}
