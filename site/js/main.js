// Mobile menu. Without JS the nav simply stays open below the header.
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('nav');
const mobile = window.matchMedia('(max-width: 1023.98px)');

function setOpen(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? toggle.dataset.close : toggle.dataset.open); // labels live on the button, one per language
  nav.dataset.open = String(open);
}

if (toggle && nav) {
  toggle.hidden = false;
  setOpen(false);
  toggle.addEventListener('click', () => setOpen(nav.dataset.open !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a') && mobile.matches) setOpen(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.dataset.open === 'true') { setOpen(false); toggle.focus(); }
  });
  mobile.addEventListener('change', () => setOpen(false));
}

// Thesis carousel: native scroll-snap does swipe and keyboard; this adds the arrows, the dots and the loop.
// The track holds clones at both ends; when one settles in the snap position we jump to its real twin.
const track = document.getElementById('thesis-track');
if (track) {
  const cards = [...track.children];
  const real = cards.filter((c) => !c.inert);
  const dots = [...document.querySelectorAll('.dots i')];
  const smooth = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

  // scrollLeft at which a card sits in its snap position (start on small screens, center on desktop)
  const snapLeft = (c) => getComputedStyle(c).scrollSnapAlign.includes('center')
    ? c.offsetLeft + c.offsetWidth / 2 - track.clientWidth / 2
    : c.offsetLeft - (parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0);
  const current = () => cards.reduce((a, b) =>
    Math.abs(snapLeft(b) - track.scrollLeft) < Math.abs(snapLeft(a) - track.scrollLeft) ? b : a);
  const show = (c, behavior = 'instant') => track.scrollTo({ left: snapLeft(c), behavior });

  let target = null; // card an arrow is moving to, so fast clicks add up

  function settle() {
    target = null;
    const c = current();
    const i = Number(c.dataset.i);
    if (c.inert) show(real[i]);
    dots.forEach((d, n) => d.toggleAttribute('data-on', n === i));
  }

  // settle first so a late scrollend from the previous move cannot snap us back mid-scroll
  function go(dir) {
    const from = target ?? (settle(), current());
    const i = Math.min(Math.max(cards.indexOf(from) + dir, 0), cards.length - 1);
    target = cards[i];
    show(target, smooth);
  }
  document.querySelector('.arrow.prev').addEventListener('click', () => go(-1));
  document.querySelector('.arrow.next').addEventListener('click', () => go(1));

  if ('onscrollend' in window) track.addEventListener('scrollend', settle);
  else { let t; track.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(settle, 150); }); }

  // desktop opens on the middle line so all three show; small screens open on the first
  show(real[matchMedia('(min-width: 1024px)').matches ? 1 : 0]);
}

// "Pitch us" on a Thesis card opens the pitch form with that card's sector already chosen
document.addEventListener('click', (e) => {
  const pill = e.target.closest('[data-sector]');
  if (pill) document.querySelector('.pitch-form select[name="sector"]').value = pill.dataset.sector;
});

// Pitch forms: post to the Worker (/api/pitch) and report the result in place; the messages live on the form (one per language)
for (const form of document.querySelectorAll('form[data-pitch]')) {
  const status = form.parentElement.querySelector('.status');
  const say = (key, state) => { status.textContent = form.dataset[key]; status.dataset.state = state; };
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const button = form.querySelector('[type="submit"]');
    button.disabled = true;
    say('sending', 'busy');
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      say('sent', 'ok');
    } catch {
      say('failed', 'error');
    } finally {
      button.disabled = false;
    }
  });
}

// The header turns navy once the page leaves the top (styles in .site-header[data-scrolled])
const header = document.querySelector('.site-header');
if (header) {
  const paint = () => header.toggleAttribute('data-scrolled', window.scrollY > 8);
  paint();
  window.addEventListener('scroll', paint, { passive: true });
}
