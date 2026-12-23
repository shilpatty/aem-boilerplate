/**
 * gallery-carousel — section head (heading, subline, prev/next arrows) beside a
 * one-slide-per-step carousel of square images with a title, a text and a link
 * (source gallery_carousel_comp "Initiatives and achievements"; living-in-dubai,
 * reused by working-with-us). Schema: stardust/eds-schema/living-in-dubai.json
 * (section 4, `.ld-gc`). Decode tier: reconstructive (one row per slide).
 *
 * Authoring rows (classified by content):
 *   - head (no image): the <h2> (bold part = regular weight, the rest light) and
 *     the subline paragraph(s)
 *   - slide: image | <h3>, text paragraph(s), and a paragraph that is only a link
 *     (the slide's "Find out more"); any cell layout; text paragraph(s) before the
 *     <h3> are the slide's spaced uppercase kicker (working-with-us "We speak your
 *     language")
 *
 * @variants block class: even (default: 5/12 head column between 992 and 1199px);
 *   even = working-with-us "Our culture and diversity": head and slides split 50/50
 *   from 992px
 *
 * Behaviour (live swiper, rebuilt native): arrows step one slide (.3 s), disabled
 * at the ends; swipe on touch; below 992px the arrows are hidden (swipe only).
 */

const HEADING = 'h1, h2, h3, h4, h5, h6';
const text = (el) => (el ? el.textContent.trim() : '');
const isMedia = (n) => n.matches('picture, img')
  || (n.matches('p') && !!n.querySelector('picture, img') && !text(n));
const isAction = (n) => {
  const a = n.matches('p') ? n.querySelector('a[href]') : null;
  return !!a && text(a) === text(n) && text(n).length > 0;
};

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  if (node) w.append(node);
  return w;
}

function cellNodes(cell) {
  let kids = [...cell.children];
  const first = kids.length === 1 && kids[0].tagName === 'P' ? kids[0].firstElementChild : null;
  if (first && first.matches('picture, img') && kids[0].textContent.trim()) {
    kids = [...kids[0].childNodes].map((n) => {
      if (n.nodeType === 1) return n;
      if (!n.textContent.trim()) return null;
      // HARNESS-ONLY fallback (EW5): move the text node into a <p>, never copy it
      const p = document.createElement('p');
      p.append(n);
      return p;
    }).filter(Boolean);
  }
  if (!kids.length && text(cell)) {
    // HARNESS-ONLY fallback (EW5): wrap the existing text nodes, never copy text
    const p = document.createElement('p');
    p.append(...cell.childNodes);
    kids = [p];
  }
  return kids;
}

function arrow(dir, label) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = `gallery-carousel-nav arrow-${dir}`;
  b.setAttribute('aria-label', label);
  const i = document.createElement('i');
  i.className = `icon icon-chevron-${dir}`;
  i.setAttribute('aria-hidden', 'true');
  b.append(i);
  return b;
}

function buildSlide(nodes, n, total) {
  const media = nodes.filter(isMedia);
  const rest = nodes.filter((x) => !media.includes(x));
  const title = rest.find((x) => x.matches(HEADING));
  const hIdx = title ? rest.indexOf(title) : -1;
  const pre = rest.filter((x, i) => i < hIdx && !isAction(x));
  const actions = rest.filter((x) => x !== title && isAction(x));
  const body = rest.filter((x) => x !== title && !actions.includes(x) && !pre.includes(x));
  const item = wrapNode(null, 'gallery-carousel-item');
  item.setAttribute('role', 'group');
  item.setAttribute('aria-label', `${n} / ${total}`);
  const main = document.createElement('div');
  const fig = wrapNode(null, 'gallery-carousel-media');
  fig.append(...media);
  const cap = wrapNode(null, 'gallery-carousel-cap');
  if (pre.length) {
    cap.append(wrapNode(null, 'gallery-carousel-pre'));
    cap.lastChild.append(...pre);
  }
  if (title) cap.append(wrapNode(title, 'gallery-carousel-title'));
  if (body.length) {
    cap.append(wrapNode(null, 'gallery-carousel-desc'));
    cap.lastChild.append(...body);
  }
  main.append(fig, cap);
  item.append(main);
  if (actions.length) {
    const act = wrapNode(null, 'gallery-carousel-action');
    act.append(...actions);
    actions.forEach((p) => {
      const a = p.querySelector('a[href]');
      a.removeAttribute('title');
      if (a.host && a.host !== window.location.host) {
        a.target = '_blank';
        a.rel = 'noopener';
      }
    });
    item.append(act);
  }
  return item;
}

function setup(track, prev, next) {
  const items = [...track.children];
  let index = 0;
  const go = (i) => {
    index = Math.max(0, Math.min(i, items.length - 1));
    const x = items[index] ? items[index].offsetLeft - items[0].offsetLeft : 0;
    track.style.transform = index ? `translate3d(${-x}px, 0, 0)` : '';
    prev.disabled = index === 0;
    next.disabled = index >= items.length - 1;
  };
  prev.addEventListener('click', () => go(index - 1));
  next.addEventListener('click', () => go(index + 1));
  let x0 = null;
  track.addEventListener('touchstart', (e) => {
    x0 = e.touches[0].clientX;
  }, { passive: true });
  track.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
  });
  window.addEventListener('resize', () => go(index));
  go(0);
}

export default function decorate(block) {
  if (block.querySelector('.gallery-carousel-track')) return; // EW9 re-entrant
  const head = [];
  const slides = [];
  [...block.children].forEach((row) => {
    const nodes = [...row.children].flatMap(cellNodes);
    if (nodes.some(isMedia)) slides.push(nodes);
    else head.push(...nodes);
  });

  const left = wrapNode(null, 'gallery-carousel-left');
  const heading = head.find((n) => n.matches(HEADING));
  if (heading) left.append(wrapNode(heading, 'gallery-carousel-heading'));
  const sub = head.filter((n) => n !== heading);
  if (sub.length) {
    left.append(wrapNode(null, 'gallery-carousel-sub'));
    left.lastChild.append(...sub);
  }
  const controls = wrapNode(null, 'gallery-carousel-controls');
  const prev = arrow('left', 'Previous slide');
  const next = arrow('right', 'Next slide');
  controls.append(prev, next);
  left.append(controls);

  const right = wrapNode(null, 'gallery-carousel-right');
  const viewport = wrapNode(null, 'gallery-carousel-viewport');
  const track = wrapNode(null, 'gallery-carousel-track');
  slides.forEach((nodes, i) => track.append(buildSlide(nodes, i + 1, slides.length)));
  viewport.append(track);
  right.append(viewport);

  const rowEl = wrapNode(null, 'gallery-carousel-row');
  rowEl.append(left, right);
  block.replaceChildren(rowEl);
  setup(track, prev, next);
}
