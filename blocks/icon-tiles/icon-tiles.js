/**
 * icon-tiles — centred section head above a grid of icon tiles (icon, title,
 * short text): three columns at >= 992px, a two-up swipe slider with a progress bar
 * below (source hm_tiles "Our key employee focus areas"; working-with-us).
 * Schema: stardust/eds-schema/working-with-us.json (section 3, `.wwu-focus`).
 * Decode tier: reconstructive (one row per tile).
 *
 * Authoring rows (classified by content):
 *   - head (no image): the <h2> (bold part = the emphasised words) and the intro
 *     paragraph(s)
 *   - tile: the icon image, the <h3> and the text paragraph(s); any cell layout
 */

const HEADING = 'h1, h2, h3, h4, h5, h6';
const text = (el) => (el ? el.textContent.trim() : '');
const isMedia = (n) => n.matches('picture, img')
  || (n.matches('p') && !!n.querySelector('picture, img') && !text(n));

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

function buildTile(nodes) {
  const media = nodes.filter(isMedia);
  const rest = nodes.filter((n) => !media.includes(n));
  const title = rest.find((n) => n.matches(HEADING));
  const body = rest.filter((n) => n !== title);
  const tile = wrapNode(null, 'icon-tiles-item');
  const icon = wrapNode(null, 'icon-tiles-icon');
  icon.append(...media);
  tile.append(icon);
  if (title) tile.append(wrapNode(title, 'icon-tiles-title'));
  if (body.length) {
    tile.append(wrapNode(null, 'icon-tiles-text'));
    tile.lastChild.append(...body);
  }
  return tile;
}

function setup(viewport, track, progress) {
  const items = [...track.children];
  let index = 0;
  let positions = 1;
  const go = (i) => {
    index = Math.max(0, Math.min(i, positions - 1));
    const x = items[index] ? items[index].offsetLeft - items[0].offsetLeft : 0;
    track.style.transform = index ? `translate3d(${-x}px, 0, 0)` : '';
    [...progress.children].forEach((d, n) => d.classList.toggle('active', n === index));
  };
  const layout = () => {
    const step = items.length > 1 ? items[1].offsetLeft - items[0].offsetLeft : 0;
    const still = step <= 0 || getComputedStyle(track).display === 'grid';
    const visible = still ? items.length : Math.max(1, Math.round(viewport.clientWidth / step));
    const n = Math.max(1, items.length - visible + 1);
    if (n !== positions || progress.children.length !== n) {
      positions = n;
      progress.replaceChildren(...Array.from({ length: n }, () => document.createElement('li')));
    }
    go(still ? 0 : index);
  };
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
  if ('ResizeObserver' in window) new ResizeObserver(layout).observe(viewport);
  window.addEventListener('resize', layout);
  layout();
}

export default function decorate(block) {
  if (block.querySelector('.icon-tiles-track')) return; // EW9 re-entrant
  const head = [];
  const tiles = [];
  [...block.children].forEach((row) => {
    const nodes = [...row.children].flatMap(cellNodes);
    if (nodes.some(isMedia)) tiles.push(buildTile(nodes));
    else head.push(...nodes);
  });

  const out = [];
  if (head.length) {
    const h = wrapNode(null, 'icon-tiles-head');
    const heading = head.find((n) => n.matches(HEADING));
    if (heading) h.append(wrapNode(heading, 'icon-tiles-heading'));
    const intro = head.filter((n) => n !== heading);
    if (intro.length) {
      h.append(wrapNode(null, 'icon-tiles-intro'));
      h.lastChild.append(...intro);
    }
    out.push(h);
  }
  const body = wrapNode(null, 'icon-tiles-body');
  const viewport = wrapNode(null, 'icon-tiles-viewport');
  const track = wrapNode(null, 'icon-tiles-track');
  track.append(...tiles);
  viewport.append(track);
  const controls = wrapNode(null, 'carousel-controls icon-tiles-controls');
  controls.setAttribute('aria-hidden', 'true');
  const progress = document.createElement('ul');
  progress.className = 'carousel-progress';
  controls.append(progress);
  body.append(viewport, controls);
  out.push(body);
  block.replaceChildren(...out);
  setup(viewport, track, progress);
}
