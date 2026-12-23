// Canon chrome behaviour (rebuild-native per stardust/chrome/header-contract.json):
// header shows as fixed on scroll-up, returns to its absolute place at the top; Careers menu
// toggles on click/keyboard and closes on outside click; mobile hamburger toggles the nav.
(() => {
  const header = document.querySelector('.site-header');
  if (!header) return;
  // Same state machine and scheduling as the live header (lifted from the source scripts.js):
  // scroll only raises a flag; a 150 ms interval runs the check in a rAF. Above 300px: scrolling
  // up shows the header fixed (.sticky, .out dropped), scrolling down adds .out (keeps .sticky);
  // at 300px or less both classes are dropped and the header rests in place.
  let scrolled = false;
  let lastY = 0;
  const check = () => {
    const y = window.scrollY || window.pageYOffset;
    if (y < lastY && y > 300) { header.classList.remove('out'); header.classList.add('sticky'); }
    else if (y > 300) header.classList.add('out');
    else header.classList.remove('sticky', 'out');
    lastY = y;
    scrolled = false;
  };
  setInterval(() => { if (scrolled) requestAnimationFrame(check); }, 150);
  window.addEventListener('scroll', () => { scrolled = true; }, { passive: true });

  const trigger = header.querySelector('.js-careers');
  const menu = document.getElementById('careers-menu');
  const setMenu = (open) => {
    menu.classList.toggle('active', open);
    trigger.classList.toggle('active', open);
    trigger.setAttribute('aria-expanded', String(open));
  };
  trigger.addEventListener('click', (e) => { e.preventDefault(); setMenu(!menu.classList.contains('active')); });
  trigger.addEventListener('keydown', (e) => { if (e.key === ' ') { e.preventDefault(); setMenu(!menu.classList.contains('active')); } });
  document.addEventListener('click', (e) => { if (!trigger.parentElement.contains(e.target)) setMenu(false); });

  const burger = header.querySelector('.collapse-button');
  const wrapper = document.getElementById('nav-wrapper');
  burger.addEventListener('click', () => {
    const open = !wrapper.classList.contains('active');
    wrapper.classList.toggle('active', open);
    burger.classList.toggle('active', open);
    burger.setAttribute('aria-expanded', String(open));
  });
})();
