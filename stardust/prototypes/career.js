// Career pages — shared behaviour of the secondary in-page nav (lifted from the source main.js / scripts.js):
// - .is-stuck (live "_active": Apply turns red) while the top header region is out of view (IntersectionObserver);
// - .scrollup (translateY under the header) while the header is shown fixed on scroll-up (header.sticky without .out);
// - scroll-spy (sections marked data-subnav-spy): the last section whose top passed the bar marks its link active and names the mobile toggle;
// - link click: smooth scroll to the section minus the bar height (-2 px), then the header is tucked away after 1 s;
// - mobile toggle opens / closes the link list.
(() => {
  const nav = document.getElementById('subnav');
  if (!nav) return;
  const hero = document.getElementById('support-hero');
  const header = document.querySelector('.site-header');
  const links = [...nav.querySelectorAll('.subnav__links a')];
  const list = nav.querySelector('.subnav__links');
  const toggle = nav.querySelector('.subnav__toggle');
  const toggleTxt = nav.querySelector('.subnav__toggle-txt');
  const defaultTxt = toggleTxt ? toggleTxt.textContent : '';
  const comps = [...document.querySelectorAll('[data-subnav-spy]')];

  if (hero && 'IntersectionObserver' in window) {
    new IntersectionObserver((entries) => nav.classList.toggle('is-stuck', !entries[0].isIntersecting)).observe(hero);
  }
  if (header) {
    const sync = () => nav.classList.toggle('scrollup', header.classList.contains('sticky') && !header.classList.contains('out'));
    new MutationObserver(sync).observe(header, { attributes: true, attributeFilter: ['class'] });
  }

  // live handleScroll, throttled 150 ms with a trailing call: every tracked section whose top has passed the bar
  // clears the links and the toggle label, then marks its own link (a section without an id leaves none marked);
  // when no section has passed (back at the top) the last state is kept, as on live.
  const spy = () => {
    comps.forEach((s) => {
      const stickyH = header && header.classList.contains('sticky') ? header.offsetHeight : 0;
      if (s.offsetTop < window.scrollY + nav.offsetHeight + stickyH + 10) {
        links.forEach((a) => a.classList.remove('active'));
        if (toggleTxt && toggleTxt.textContent !== defaultTxt) toggleTxt.textContent = defaultTxt;
        links.forEach((a) => {
          if (s.id && a.hash === `#${s.id}`) { a.classList.add('active'); if (toggleTxt) toggleTxt.textContent = a.textContent; }
        });
      }
    });
  };
  let last = 0;
  let timer = null;
  window.addEventListener('scroll', () => {
    const now = Date.now();
    if (last && now < last + 150) { clearTimeout(timer); timer = setTimeout(() => { last = now; spy(); }, 150); } else { last = now; spy(); }
  }, { passive: true });

  const setOpen = (open) => {
    if (!toggle) return;
    toggle.classList.toggle('active', open);
    toggle.setAttribute('aria-expanded', String(open));
    list.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  if (toggle) toggle.addEventListener('click', () => setOpen(!toggle.classList.contains('active')));

  links.forEach((a) => a.addEventListener('click', (e) => {
    const target = document.getElementById(a.hash.slice(1));
    if (!target) return;
    e.preventDefault();
    setOpen(false);
    window.scrollTo({ top: target.offsetTop - (nav.offsetHeight - 2), behavior: 'smooth' });
    setTimeout(() => { if (header && header.classList.contains('sticky')) header.classList.add('out'); nav.classList.remove('scrollup'); }, 1000);
  }));
})();
