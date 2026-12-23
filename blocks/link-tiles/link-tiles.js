/**
 * link-tiles — heading + a grid of white link tiles with a chevron, three per
 * column; below 992px the columns become swipeable pages with a segmented
 * progress bar (source category_comp_sh "Explore available roles").
 * Schema: stardust/eds-schema/index.json (section "roles").
 * Decode tier: template-slotted (the authored list is the grid).
 *
 * Authoring (classified by content, any row/cell layout):
 *   - heading (<h2>) and optional intro paragraphs
 *   - one bulleted list of links — one tile per item, filled column by column
 *
 * Behaviour (source slick below 992px, rebuilt native): swipe moves one page;
 * the progress segment follows. Tiles open in a new tab like the source.
 */

const HEADING = 'h1, h2, h3, h4, h5, h6';
const ROWS = 3;

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  if (node) w.append(node);
  return w;
}

function setup(viewport, list, progress) {
  let index = 0;
  const pages = () => Math.max(1, Math.ceil(list.children.length / ROWS));
  const paged = () => window.getComputedStyle(progress.parentElement).display !== 'none';
  const go = (i) => {
    index = Math.max(0, Math.min(i, pages() - 1));
    const first = list.children[0];
    const target = list.children[index * ROWS];
    const x = paged() && first && target ? target.offsetLeft - first.offsetLeft : 0;
    list.style.transform = x ? `translate3d(${-x}px, 0, 0)` : '';
    [...progress.children].forEach((d, n) => d.classList.toggle('active', n === index));
  };
  progress.replaceChildren(...Array.from({ length: pages() }, () => document.createElement('li')));
  let x0 = null;
  viewport.addEventListener('touchstart', (e) => {
    x0 = e.touches[0].clientX;
  }, { passive: true });
  viewport.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
  });
  window.addEventListener('resize', () => go(index));
  go(0);
}

export default function decorate(block) {
  if (block.querySelector('.link-tiles-viewport')) return; // EW9 re-entrant
  const nodes = [...block.querySelectorAll(':scope > div > div')].flatMap((c) => [...c.children]);
  const list = nodes.find((n) => n.matches('ul, ol'));
  const heading = nodes.find((n) => n.matches(HEADING));
  const intro = nodes.filter((n) => n !== list && n !== heading);

  const out = [];
  if (heading) out.push(wrapNode(heading, 'link-tiles-heading'));
  if (intro.length) {
    const i = wrapNode(null, 'link-tiles-intro');
    i.append(...intro);
    out.push(i);
  }
  const viewport = wrapNode(null, 'link-tiles-viewport');
  const controls = wrapNode(null, 'link-tiles-controls');
  const progress = document.createElement('ul');
  progress.className = 'link-tiles-progress';
  progress.setAttribute('aria-hidden', 'true');
  controls.append(progress);
  if (list) {
    list.querySelectorAll(':scope > li > a[href]').forEach((a) => {
      a.target = '_blank';
      const i = document.createElement('i');
      i.className = 'icon icon-chevron-right';
      i.setAttribute('aria-hidden', 'true');
      a.append(i);
    });
    viewport.append(list);
  }
  out.push(viewport, controls);
  block.replaceChildren(...out);
  if (list) setup(viewport, list, progress);
}
