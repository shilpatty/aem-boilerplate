// Living in Dubai page behaviour (rebuilt natively from the observed live behaviour):
// 1. hero collage: at >= 992px the gallery pins for one viewport of scroll while the side columns slide
//    out, the centre image's clip-path opens to full bleed and the play control fades in (live GSAP
//    ScrollTrigger: start "top 0%", pin, scrub 1 = 1 s expo.out catch-up; tweens power1.out).
//    The intro text fades out and the title stretches (start "top 10%", end "bottom top").
// 2. video band: play control swaps in the YouTube player.
// 3. tabs, experience / gallery / platinum carousels.
(() => {
  const mq = window.matchMedia('(min-width: 992px)');
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const p1 = (u) => 1 - (1 - u) * (1 - u); // power1.out
  const expo = (u) => (u >= 1 ? 1 : 1 - 2 ** (-10 * u));

  /* ---- hero collage ---- */
  const pin = document.querySelector('.ld-pin');
  const gal = document.querySelector('.ld-gal');
  const overlay = document.querySelector('.ld-gal-overlay');
  const content = document.querySelector('.ld-video-content');
  const lefts = document.querySelectorAll('.ld-gal-l');
  const rights = document.querySelectorAll('.ld-gal-r');
  const top = document.querySelector('.ld-top-text');
  const title = document.querySelector('.ld-top-title');
  const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
  const clipStart = () => {
    if (window.matchMedia('(max-height: 700px)').matches) return 12;
    return window.innerWidth <= 1200 ? 39 : 21;
  };
  const state = { a: { cur: 0, from: 0, to: 0, t0: 0 }, b: { cur: 0, from: 0, to: 0, t0: 0 } };
  let raf = 0;

  const render = () => {
    const t = state.a.cur * 0.75; // timeline length 0.75 (opacity tweens: delay .25, duration .5)
    const ex = p1(clamp(t / 0.5));
    const fade = p1(clamp((t - 0.25) / 0.5));
    lefts.forEach((el) => { el.style.transform = `translate(${-342.7 * ex}%, 0)`; el.style.opacity = String(1 - fade); });
    rights.forEach((el) => { el.style.transform = `translate(${342.7 * ex}%, 0)`; el.style.opacity = String(1 - fade); });
    content.style.opacity = String(ex);
    content.style.transform = `translateY(${75 * (1 - ex)}px)`;
    const k = 1 - ex;
    overlay.style.clipPath = `inset(${100 * k}px ${34.27 * k}% ${clipStart() * k}% round 8px)`;
    const q = p1(state.b.cur);
    top.style.opacity = String(1 - q);
    title.style.transform = q ? `scaleX(${1 + 0.25 * q})` : '';
  };
  const reset = () => {
    [...lefts, ...rights, content, overlay, top, title].forEach((el) => { el.removeAttribute('style'); });
    gal.classList.remove('is-pinned', 'is-after');
    gal.removeAttribute('style');
  };
  const targets = () => {
    const vh = window.innerHeight;
    const start = docTop(pin);
    const y = window.scrollY;
    // pin
    if (y >= start && y < start + vh) {
      gal.classList.add('is-pinned'); gal.classList.remove('is-after');
      const r = pin.getBoundingClientRect();
      gal.style.left = `${r.left}px`; gal.style.width = `${r.width}px`;
    } else {
      gal.classList.remove('is-pinned'); gal.classList.toggle('is-after', y >= start + vh);
      gal.style.left = ''; gal.style.width = '';
    }
    const a = clamp((y - start) / vh);
    const tt = docTop(top);
    const s0 = tt - 0.1 * vh;
    const s1 = tt + top.offsetHeight;
    const b = clamp((y - s0) / (s1 - s0));
    return { a, b };
  };
  const tick = (now) => {
    let busy = false;
    Object.values(state).forEach((s) => {
      const u = clamp((now - s.t0) / 1000);
      s.cur = s.from + (s.to - s.from) * expo(u);
      if (u < 1) busy = true; else s.cur = s.to;
    });
    render();
    raf = busy ? requestAnimationFrame(tick) : 0;
  };
  const onScroll = () => {
    if (!mq.matches || !pin) return;
    const { a, b } = targets();
    const now = performance.now();
    [['a', a], ['b', b]].forEach(([key, v]) => {
      const s = state[key];
      if (v !== s.to) { s.from = s.cur; s.to = v; s.t0 = now; }
    });
    if (!raf) raf = requestAnimationFrame(tick);
  };
  if (pin && gal) {
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => { if (!mq.matches) reset(); else onScroll(); });
    mq.addEventListener('change', () => { if (!mq.matches) reset(); onScroll(); });
    onScroll();
  }

  /* ---- video band: play swaps in the player ---- */
  document.querySelectorAll('.btn-play[data-video]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = document.createElement('iframe');
      f.src = `https://www.youtube.com/embed/${btn.dataset.video}?autoplay=1&rel=0`;
      f.allow = 'autoplay; encrypted-media; picture-in-picture';
      f.allowFullscreen = true;
      f.title = 'Living in Dubai video';
      btn.closest('.ld-video').appendChild(f);
    });
  });

  /* ---- tabs ---- */
  const tabs = [...document.querySelectorAll('.ld-tab')];
  tabs.forEach((tab) => tab.addEventListener('click', () => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', String(on));
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
  }));

  /* ---- carousels: arrows step one item; progress segment follows (slick / swiper parity) ---- */
  const slider = ({ track, items, prev, next, dots, visible, onMove }) => {
    if (!track) return;
    const list = [...track.querySelectorAll(items)];
    let i = 0;
    const max = () => Math.max(0, list.length - visible());
    const go = (n) => {
      i = Math.max(0, Math.min(max(), n));
      const x = list[i].offsetLeft - list[0].offsetLeft;
      track.style.transform = i ? `translateX(${-x}px)` : '';
      if (prev) prev.disabled = i === 0;
      if (next) next.disabled = i >= max();
      if (dots) [...dots.children].forEach((d, k) => d.classList.toggle('active', k === i));
      if (onMove) onMove(list, i);
    };
    prev?.addEventListener('click', () => go(i - 1));
    next?.addEventListener('click', () => go(i + 1));
    let sx = null;
    track.addEventListener('pointerdown', (e) => { sx = e.clientX; });
    track.addEventListener('pointerup', (e) => { if (sx !== null && Math.abs(e.clientX - sx) > 40) go(i + (e.clientX < sx ? 1 : -1)); sx = null; });
  };
  const exp = document.querySelector('.ld-exp');
  slider({ track: exp?.querySelector('.ld-exp-track'), items: '.ld-exp-item', prev: exp?.querySelector('.arrow-left'), next: exp?.querySelector('.arrow-right'),
    dots: exp?.querySelector('.carousel-progress'), visible: () => 1,
    onMove: (list, i) => list.forEach((el, k) => el.classList.toggle('is-current', k === i)) });
  const gc = document.querySelector('.ld-gc');
  slider({ track: gc?.querySelector('.ld-gc-track'), items: '.ld-gc-item', prev: gc?.querySelector('.arrow-left'), next: gc?.querySelector('.arrow-right'), visible: () => 1 });
  const plat = document.querySelector('.ld-plat');
  slider({ track: plat?.querySelector('.ld-plat-track'), items: '.ld-plat-card', prev: plat?.querySelector('.arrow-left'), next: plat?.querySelector('.arrow-right'),
    dots: plat?.querySelector('.carousel-progress'), visible: () => (window.innerWidth >= 768 ? 3 : 1) });
})();
