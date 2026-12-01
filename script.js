/* CUSTOMIZE: words typed on the home page */
const TYPED_WORDS = ['web applications', 'database-driven systems', 'Flask backends', 'solutions to real problems'];

document.documentElement.classList.add('js');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Footer year */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* Light / dark theme (Task 2) - saved in the browser so it is remembered */
const root = document.documentElement;
const themeBtn = document.createElement('button');
themeBtn.type = 'button';
themeBtn.className = 'theme-toggle';
document.querySelector('.nav').appendChild(themeBtn);

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  themeBtn.textContent = theme === 'dark' ? '☀' : '☾';
  themeBtn.setAttribute('aria-label', label);
  themeBtn.title = label;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#0a0a0a' : '#fafafa');
}
let savedTheme = null;
try { savedTheme = localStorage.getItem('theme'); } catch (e) {}
applyTheme(savedTheme === 'light' ? 'light' : 'dark');
themeBtn.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try { localStorage.setItem('theme', next); } catch (e) {}
});

/* Mobile menu */
const menuBtn = document.querySelector('.menu-btn');
const navList = document.getElementById('nav-links');
function closeMenu() {
  navList.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}
menuBtn.addEventListener('click', () => {
  const open = navList.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
navList.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

/* Active navigation highlighting (by page, and by section while scrolling) */
const links = [...navList.querySelectorAll('a')];
const page = location.pathname.split('/').pop() || 'index.html';
function markActive(id) {
  links.forEach(a => {
    const [file, hash = ''] = a.getAttribute('href').split('#');
    const on = file === page && hash === id;
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
}
markActive('');
const spy = [...document.querySelectorAll('main > section[id]')];
if (spy.length > 1 && 'IntersectionObserver' in window) {
  const spyObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) markActive(e.target === spy[0] ? '' : e.target.id); });
  }, { rootMargin: '-45% 0px -50% 0px' });
  spy.forEach(s => spyObs.observe(s));
}

/* Scroll reveal */
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revObs = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  reveals.forEach(el => revObs.observe(el));
} else {
  reveals.forEach(el => el.classList.add('in'));
}

/* Back-to-top button */
const toTop = document.querySelector('.to-top');
window.addEventListener('scroll', () => toTop.classList.toggle('show', window.scrollY > 500), { passive: true });
toTop.addEventListener('click', () => window.scrollTo({ top: 0 }));

/* Card spotlight (soft glow that follows the mouse) */
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--x', (e.clientX - r.left) + 'px');
    card.style.setProperty('--y', (e.clientY - r.top) + 'px');
  });
});

/* Typewriter effect (home page) */
const typedEl = document.getElementById('typed');
if (typedEl && !reduceMotion) {
  let w = 0, i = 0, deleting = false;
  (function tick() {
    const word = TYPED_WORDS[w];
    typedEl.textContent = word.slice(0, i);
    if (!deleting && i === word.length) { deleting = true; return setTimeout(tick, 1600); }
    if (deleting && i === 0) { deleting = false; w = (w + 1) % TYPED_WORDS.length; }
    i += deleting ? -1 : 1;
    setTimeout(tick, deleting ? 40 : 80);
  })();
}
