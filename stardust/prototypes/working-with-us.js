// Working with us — page behaviours (canon.js handles the chrome).
// Benefits tabs: desktop switches the panel and slides the white pill under the active tab (arrows scroll the
// strip); below 992px a tab opens the panel as a full-screen sheet with a close button (live tc_container).
// Gallery + brand carousels: arrow buttons step one slide; progress segments follow the index.
(() => {
  const mq = window.matchMedia('(min-width: 992px)');

  const tabs = document.querySelector('.wwu-tabs');
  if (tabs) {
    const links = [...tabs.querySelectorAll('.wwu-tab')];
    const pill = tabs.querySelector('.wwu-tabs__pill');
    const panels = document.querySelector('.wwu-panels');
    const right = document.querySelector('.wwu-tabs__arrow--right');
    const left = document.querySelector('.wwu-tabs__arrow--left');
    const placePill = (a) => {
      pill.style.setProperty('--pill-x', `${a.offsetLeft + 1}px`);
      pill.style.setProperty('--pill-w', `${a.offsetWidth - 10}px`);
    };
    const select = (a) => {
      links.forEach((l) => {
        const on = l === a;
        l.classList.toggle('active', on);
        l.setAttribute('aria-selected', String(on));
        document.getElementById(l.hash.slice(1)).hidden = !on;
      });
      if (mq.matches) placePill(a);
    };
    links.forEach((a) => a.addEventListener('click', (e) => {
      e.preventDefault();
      select(a);
      if (!mq.matches) panels.classList.add('open');
    }));
    panels.querySelector('.wwu-panels__close').addEventListener('click', () => panels.classList.remove('open'));
    const syncArrows = () => {
      left.hidden = tabs.scrollLeft <= 0;
      right.hidden = tabs.scrollLeft + tabs.clientWidth >= tabs.scrollWidth - 1;
    };
    right.addEventListener('click', () => tabs.scrollBy({ left: 200, behavior: 'smooth' }));
    left.addEventListener('click', () => tabs.scrollBy({ left: -200, behavior: 'smooth' }));
    tabs.addEventListener('scroll', syncArrows, { passive: true });
  }

  // generic one-step carousel: track translate by slide pitch
  const carousel = (track, prev, next, dots, visible) => {
    if (!track) return;
    const slides = [...track.children];
    let i = 0;
    const pitch = () => slides[1].getBoundingClientRect().left - slides[0].getBoundingClientRect().left;
    const max = () => Math.max(0, slides.length - visible());
    const go = (n) => {
      i = Math.min(Math.max(n, 0), max());
      track.style.transform = i ? `translateX(${-i * pitch()}px)` : '';
      if (prev) prev.disabled = i === 0;
      if (next) next.disabled = i === max();
      if (dots) [...dots.children].forEach((d, k) => d.classList.toggle('active', k === i));
    };
    if (prev) prev.addEventListener('click', () => go(i - 1));
    if (next) next.addEventListener('click', () => go(i + 1));
  };
  carousel(document.querySelector('.wwu-gallery__track'), document.querySelector('.wwu-gallery__arrow--prev'),
    document.querySelector('.wwu-gallery__arrow--next'), null, () => 1);
  const bc = document.querySelector('.wwu-brands-controls');
  carousel(document.querySelector('.wwu-brands__track'), bc.querySelector('.arrow-left'), bc.querySelector('.arrow-right'),
    bc.querySelector('.carousel-progress'), () => (mq.matches ? 4 : 1));
})();
