// index — observed motion only (stardust/replica/motion/index-live.json):
// odometer counters roll (5s ease-in-out) when they enter the viewport; the countries marquee
// starts (.active) when it enters the viewport; the Instagram strip moves one post per arrow
// click (0.5s), updating the progress segments and the arrows' disabled state.
(() => {
  const io = (els, fn) => {
    const ob = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { fn(e.target); ob.unobserve(e.target); }
    }));
    els.forEach((el) => ob.observe(el));
  };
  io(document.querySelectorAll('.num-grid .count'), (el) => el.classList.add('is-counted'));
  io(document.querySelectorAll('.marquee'), (el) => el.querySelectorAll('.marquee-inner').forEach((t) => t.classList.add('active')));

  const slider = document.querySelector('.insta-slider');
  if (!slider) return;
  const track = slider.querySelector('.insta-track');
  const posts = [...track.children];
  const ctrl = document.querySelector('.insta-controls');
  const prev = ctrl.querySelector('.arrow-left');
  const next = ctrl.querySelector('.arrow-right');
  const dots = [...ctrl.querySelectorAll('.carousel-progress li')];
  let index = 0;
  const pitch = () => posts[1].getBoundingClientRect().left - posts[0].getBoundingClientRect().left;
  const visible = () => Math.max(1, Math.floor(slider.clientWidth / pitch()));
  const go = (i) => {
    const max = posts.length - visible();
    index = Math.max(0, Math.min(i, max));
    track.style.transform = `translate3d(${-index * pitch()}px, 0, 0)`;
    dots.forEach((d, n) => d.classList.toggle('active', n === index));
    prev.disabled = index === 0;
    next.disabled = index >= max;
  };
  prev.addEventListener('click', () => go(index - 1));
  next.addEventListener('click', () => go(index + 1));
})();
