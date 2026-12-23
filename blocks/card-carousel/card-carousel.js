/**
 * card-carousel — section head + a horizontally sliding row of cards with
 * arrows and a segmented progress bar (source carousel__comp_HxkZF "training
 * process" and, as variant `portrait`, grow_careers__carousel_sh "Grow your career").
 * Schema: stardust/eds-schema/cabin-crew.json (sections 7 "cc-train" and 9 "cc-grow").
 * Decode tier: reconstructive (one row per card).
 *
 * Authoring rows (classified by content):
 *   - head (no image): <h2> + intro paragraphs
 *   - card (image | text): image(s) — the first is the desktop image, an optional
 *     second one the mobile (below 992px) art direction; text: an optional
 *     eyebrow paragraph before the <h3>, the <h3>, an optional meta paragraph
 *     starting with italic text ("*Duration:* 3 days"), then body paragraphs; a
 *     paragraph that is only a link is the card's call to action
 *
 * @variants block class: portrait, events, spotlight, compact (default: white cards);
 *   events = source carousel__comp_rmh recruitment-event cards (home), CTA bar pinned to the
 *   card bottom; spotlight = exp-carousel-comp "Things to do" (living-in-dubai): image cards
 *   with the caption over the image, the card's link-only paragraph stretched over the card,
 *   one position per card, the current card highlighted, the head link ("See all") moved
 *   below the controls under 992px; compact = carousel__comp_rmh "Emirates Platinum
 *   Programme" (living-in-dubai): image cropped to 185px, plain title + text;
 *   duo = two-card-carousel "Our initiatives" (working-with-us): two cards side by side
 *   (image left of the text) from 992px, a swipe row with progress below; brands =
 *   awards_hm_comp "Discover Emirates Group Brands" (working-with-us): the FIRST row is the
 *   head even with an image (banner image + <h2> laid over it from 768px), logo cards
 *   whose <h3> link becomes an overlay anchor over the card (EW6: unwrapped into the title)
 *
 * Behaviour (live slick, rebuilt native): one card per arrow click or swipe,
 * track translate .5 s, progress segment per reachable position, arrows
 * disabled at the ends; positions are recomputed on resize.
 */

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  if (node) w.append(node);
  return w;
}

const text = (el) => (el ? el.textContent.trim() : '');
const HEADING = 'h1, h2, h3, h4, h5, h6';
const isMedia = (n) => n.matches('picture, img')
  || (n.matches('p') && !!n.querySelector('picture, img') && !text(n));

function cellNodes(cell) {
  let kids = [...cell.children];
  // #104 — wrapTextNodes folds a media-led cell into ONE <p>: expand it back
  // (media-led only: an :icon: <img> inside a title paragraph is not media)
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

const isMeta = (n) => {
  const em = n.matches('p') ? n.querySelector('em, i') : null;
  return !!em && text(n).startsWith(text(em)) && text(em).length > 0;
};

// a paragraph that is only a link (the card's call to action, moved as its <p> — EW3)
const isAction = (n) => {
  const a = n.matches('p') ? n.querySelector('a[href]') : null;
  return !!a && text(a) === text(n) && text(n).length > 0;
};

function buildCard(nodes) {
  const media = nodes.filter(isMedia);
  const rest = nodes.filter((n) => !media.includes(n));
  const heading = rest.find((n) => n.matches(HEADING));
  const hIdx = heading ? rest.indexOf(heading) : -1;
  const li = document.createElement('li');
  li.className = 'card-carousel-item';
  const fig = document.createElement('figure');
  const pic = wrapNode(null, 'card-carousel-media');
  if (media[0]) pic.append(wrapNode(media[0], media.length > 1 ? 'media-desktop' : 'media-all'));
  if (media[1]) pic.append(wrapNode(media[1], 'media-mobile'));
  media.slice(2).forEach((m) => pic.append(m));
  const cap = document.createElement('figcaption');
  const eyebrow = rest.filter((n, i) => hIdx >= 0 && i < hIdx);
  if (eyebrow.length) {
    cap.append(wrapNode(null, 'card-carousel-eyebrow'));
    cap.lastChild.append(...eyebrow);
  }
  if (heading) cap.append(wrapNode(heading, 'card-carousel-title'));
  const after = rest.filter((n) => n !== heading && !eyebrow.includes(n));
  const meta = after.filter(isMeta);
  if (meta.length) {
    cap.append(wrapNode(null, 'card-carousel-meta'));
    cap.lastChild.append(...meta);
  }
  const actions = after.filter((n) => !meta.includes(n) && isAction(n));
  const body = after.filter((n) => !meta.includes(n) && !actions.includes(n));
  if (body.length) {
    cap.append(wrapNode(null, 'card-carousel-text'));
    cap.lastChild.append(...body);
  }
  if (actions.length) {
    cap.append(wrapNode(null, 'card-carousel-actions'));
    cap.lastChild.append(...actions);
  }
  fig.append(pic, cap);
  li.append(fig);
  return li;
}

function arrow(dir, label) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = `arrow arrow-${dir}`;
  b.setAttribute('aria-label', label);
  const i = document.createElement('i');
  i.className = `icon icon-chevron-${dir}`;
  i.setAttribute('aria-hidden', 'true');
  b.append(i);
  return b;
}

function setup(viewport, track, controls, perCard) {
  const items = [...track.children];
  const prev = controls.querySelector('.arrow-left');
  const next = controls.querySelector('.arrow-right');
  const progress = controls.querySelector('.carousel-progress');
  let index = 0;
  let positions = 1;
  const still = controls.closest('.card-carousel.duo');
  const measure = () => {
    // duo: two cards side by side, no carousel where its controls are hidden (>= 992px)
    if (still && getComputedStyle(controls).display === 'none') return 1;
    if (perCard) return Math.max(1, items.length);
    if (items.length < 2) return 1;
    const step = items[1].offsetLeft - items[0].offsetLeft;
    if (step <= 0) return 1;
    const visible = Math.max(1, Math.floor((viewport.clientWidth + 1) / step));
    return Math.max(1, items.length - visible + 1);
  };
  const go = (i) => {
    index = Math.max(0, Math.min(i, positions - 1));
    const x = items[index] ? items[index].offsetLeft - items[0].offsetLeft : 0;
    track.style.transform = `translate3d(${-x}px, 0, 0)`;
    [...progress.children].forEach((d, n) => d.classList.toggle('active', n === index));
    if (perCard) items.forEach((el, n) => el.classList.toggle('is-current', n === index));
    prev.disabled = index === 0;
    next.disabled = index >= positions - 1;
  };
  const layout = () => {
    const n = measure();
    if (n !== positions || progress.children.length !== n) {
      positions = n;
      progress.replaceChildren(...Array.from({ length: n }, () => document.createElement('li')));
    }
    go(index);
  };
  prev.addEventListener('click', () => go(index - 1));
  next.addEventListener('click', () => go(index + 1));
  let x0 = null;
  track.addEventListener('pointerdown', (e) => {
    x0 = e.clientX;
  });
  track.addEventListener('pointerup', (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
  });
  track.addEventListener('pointercancel', () => {
    x0 = null;
  });
  let tx = null;
  track.addEventListener('touchstart', (e) => {
    tx = e.touches[0].clientX;
  }, { passive: true });
  track.addEventListener('touchend', (e) => {
    if (tx === null || x0 !== null) return;
    const dx = e.changedTouches[0].clientX - tx;
    tx = null;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
  });
  window.addEventListener('resize', layout);
  if ('ResizeObserver' in window) new ResizeObserver(layout).observe(viewport);
  layout();
}

export default function decorate(block) {
  if (block.querySelector('.card-carousel-track')) return; // EW9 re-entrant
  const head = [];
  const cards = [];
  const brands = block.classList.contains('brands');
  [...block.children].forEach((row, r) => {
    const nodes = [...row.children].flatMap(cellNodes);
    // brands: the first row is the head even with its banner image
    const headRow = brands && r === 0 && nodes.some((n) => n.matches(HEADING));
    if (!headRow && nodes.some(isMedia)) cards.push(buildCard(nodes));
    else head.push(...nodes);
  });

  const out = [];
  if (head.length) {
    const h = wrapNode(null, 'card-carousel-head');
    const banner = head.filter(isMedia);
    if (banner.length) {
      h.append(wrapNode(null, 'card-carousel-banner'));
      h.lastChild.append(...banner);
    }
    const heading = head.find((n) => n.matches(HEADING));
    if (heading) h.append(wrapNode(heading, 'card-carousel-heading'));
    const intro = head.filter((n) => n !== heading && !banner.includes(n));
    if (intro.length) {
      h.append(wrapNode(null, 'card-carousel-intro'));
      h.lastChild.append(...intro);
    }
    out.push(h);
  }
  const viewport = wrapNode(null, 'card-carousel-viewport');
  const track = document.createElement('ul');
  track.className = 'card-carousel-track';
  track.append(...cards);
  viewport.append(track);
  const controls = wrapNode(null, 'carousel-controls card-carousel-controls');
  const progress = document.createElement('ul');
  progress.className = 'carousel-progress';
  progress.setAttribute('aria-hidden', 'true');
  controls.append(arrow('left', 'Previous'), arrow('right', 'Next'), progress);
  out.push(viewport, controls);
  block.replaceChildren(...out);
  const spotlight = block.classList.contains('spotlight');
  if (spotlight || brands || block.classList.contains('duo')) {
    block.querySelectorAll('a[href]').forEach((a) => {
      a.removeAttribute('title');
      if (a.host && a.host !== window.location.host) {
        a.target = '_blank';
        a.rel = 'noopener';
      }
    });
  }
  if (brands) {
    // card-as-link (EW6): the title's link gives its URL to an overlay anchor over the card
    // (live: an empty anchor labelled by the brand name) and is unwrapped into the title
    track.querySelectorAll('.card-carousel-item').forEach((li) => {
      const link = li.querySelector('.card-carousel-title a[href]');
      if (!link) return;
      const overlay = document.createElement('a');
      overlay.className = 'card-carousel-link';
      overlay.href = link.href;
      if (link.target) overlay.target = link.target;
      if (link.rel) overlay.rel = link.rel;
      overlay.setAttribute('aria-label', link.textContent.trim());
      li.querySelector('figure').prepend(overlay);
      link.replaceWith(...link.childNodes);
    });
  }
  if (spotlight) {
    block.querySelectorAll('.card-carousel-intro a[href]').forEach((a) => {
      const i = document.createElement('i');
      i.className = 'icon icon-chevron-right';
      i.setAttribute('aria-hidden', 'true');
      a.append(i);
    });
    // card-as-link (EW6): the card's link-only paragraph gives its URL to an overlay anchor
    // (live: an empty anchor over the card, labelled by the text) and is unwrapped into the text
    track.querySelectorAll('.card-carousel-item').forEach((li) => {
      const wrap = li.querySelector('.card-carousel-actions');
      const link = wrap ? wrap.querySelector('a[href]') : null;
      if (!link) return;
      const overlay = document.createElement('a');
      overlay.className = 'card-carousel-link';
      overlay.href = link.href;
      if (link.target) overlay.target = link.target;
      if (link.rel) overlay.rel = link.rel;
      overlay.setAttribute('aria-label', link.textContent.trim());
      li.prepend(overlay);
      link.replaceWith(...link.childNodes);
      wrap.className = 'card-carousel-text';
    });
  }
  setup(viewport, track, controls, spotlight);
}
