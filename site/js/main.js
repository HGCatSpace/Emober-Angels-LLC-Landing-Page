// Mobile menu. Without JS the nav simply stays open below the header.
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('nav');
const mobile = window.matchMedia('(max-width: 1023.98px)');

function setOpen(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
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
