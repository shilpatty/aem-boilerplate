/**
 * marquee-strip — heading + an endlessly scrolling strip of linked image cards
 * with a title and a count pill (source countries_marquee_hm "Work with us around
 * the world"). Schema: stardust/eds-schema/index.json (section "countries").
 * Decode tier: reconstructive (one row per card).
 *
 * Authoring rows (classified by content):
 *   - head (no image): <h2> (bold marks the emphasised part) + optional paragraphs
 *   - card: image | title paragraph holding the card's link, then the count paragraph
 *
 * Behaviour (live, observed): the strip starts scrolling (60 s per loop, linear,
 * endless) when it enters the viewport; hover pauses it; the image zooms on hover.
 * The whole card is the link: the title's own anchor stretches over the card (::after).
 *
 * @ew-exempt second strip — aria-hidden presentational copy of the cards that makes
 *   the loop seamless (instrumentation stripped, links out of the tab order)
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

function stripInstrumentation(el) {
  el.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  return el;
}

function cellNodes(cell) {
  const kids = [...cell.children];
  if (kids.length || !text(cell)) return kids;
  // HARNESS-ONLY fallback (EW5): wrap the existing text nodes, never copy text
  const p = document.createElement('p');
  p.append(...cell.childNodes);
  return [p];
}

function buildCard(nodes) {
  const media = nodes.filter(isMedia);
  const rest = nodes.filter((n) => !media.includes(n));
  const titleP = rest.find((n) => n.querySelector('a[href]')) || rest[0];
  const count = rest.filter((n) => n !== titleP);
  const item = wrapNode(null, 'marquee-strip-item');
  const fig = document.createElement('figure');
  const thumb = wrapNode(null, 'marquee-strip-thumb');
  thumb.append(...media);
  const cap = document.createElement('figcaption');
  if (titleP) cap.append(wrapNode(titleP, 'marquee-strip-title'));
  if (count.length) {
    const c = wrapNode(null, 'marquee-strip-count');
    c.append(...count);
    cap.append(c);
  }
  fig.append(thumb, cap);
  item.append(fig);
  return item;
}

export default function decorate(block) {
  if (block.querySelector('.marquee-strip-track')) return; // EW9 re-entrant
  const head = [];
  const cards = [];
  [...block.children].forEach((row) => {
    const nodes = [...row.children].flatMap(cellNodes);
    if (nodes.some(isMedia)) cards.push(buildCard(nodes));
    else head.push(...nodes);
  });
  const out = [];
  if (head.length) {
    const h = wrapNode(null, 'marquee-strip-head');
    const heading = head.find((n) => n.matches(HEADING));
    if (heading) h.append(wrapNode(heading, 'marquee-strip-heading'));
    const intro = head.filter((n) => n !== heading);
    if (intro.length) {
      h.append(wrapNode(null, 'marquee-strip-intro'));
      h.lastChild.append(...intro);
    }
    out.push(h);
  }
  const track = wrapNode(null, 'marquee-strip-track');
  const inner = wrapNode(null, 'marquee-strip-inner');
  inner.append(...cards);
  const copy = stripInstrumentation(inner.cloneNode(true));
  copy.setAttribute('aria-hidden', 'true');
  copy.querySelectorAll('a').forEach((a) => a.setAttribute('tabindex', '-1'));
  track.append(inner, copy);
  out.push(track);
  block.replaceChildren(...out);

  const start = () => [inner, copy].forEach((t) => t.classList.add('active'));
  if (!('IntersectionObserver' in window)) {
    start();
    return;
  }
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      start();
      io.disconnect();
    }
  });
  io.observe(track);
}
