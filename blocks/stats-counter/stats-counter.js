/**
 * stats-counter — lead line + a row of key figures whose leading digits roll up
 * like an odometer when the row enters the viewport (source ek-num "The Emirates
 * Group in numbers"). Schema: stardust/eds-schema/index.json (section "numbers").
 * Decode tier: reconstructive (one row per figure).
 *
 * Authoring rows (classified by content):
 *   - lead (no figure): paragraph(s); italic marks the muted part
 *   - figure: a paragraph holding only the number ("120,000+"), then the label
 *     paragraph ("TOTAL EMPLOYEES"), then the description paragraph(s)
 *
 * Behaviour (live, observed): each figure's first two digits roll (5 s ease-in-out)
 * the first time the figure scrolls into view.
 *
 * @ew-exempt odometer digits — aria-hidden presentational copy of the authored
 *   number, which stays in the DOM (visually hidden) as the accessible value
 */

const FIGURE = /^[\d.,+%\s]*\d[\d.,+%\s]*$/;
const STRIP = [',', '.', '-', '+', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
const text = (el) => (el ? el.textContent.trim() : '');

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  if (node) w.append(node);
  return w;
}

function cellNodes(cell) {
  const kids = [...cell.children];
  if (kids.length || !text(cell)) return kids;
  // HARNESS-ONLY fallback (EW5): wrap the existing text nodes, never copy text
  const p = document.createElement('p');
  p.append(...cell.childNodes);
  return [p];
}

function odometer(value) {
  const out = document.createElement('span');
  out.className = 'stats-counter-odometer';
  out.setAttribute('aria-hidden', 'true');
  let rolled = 0;
  [...value].forEach((ch) => {
    const span = document.createElement('span');
    if (/\d/.test(ch) && rolled < 2) {
      rolled += 1;
      span.className = 'stats-counter-digit';
      span.style.setProperty('--d', STRIP.indexOf(ch));
    } else {
      span.textContent = ch;
    }
    out.append(span);
  });
  return out;
}

function buildItem(nodes) {
  const [num, ...rest] = nodes;
  const item = wrapNode(null, 'stats-counter-item');
  const count = wrapNode(null, 'stats-counter-count');
  count.append(wrapNode(num, 'stats-counter-value'), odometer(text(num)));
  const divider = wrapNode(null, 'stats-counter-divider');
  item.append(count, divider);
  const label = rest.find((n) => n.matches('p, h3, h4, h5, h6'));
  if (label) item.append(wrapNode(label, 'stats-counter-label'));
  const desc = rest.filter((n) => n !== label);
  if (desc.length) {
    const d = wrapNode(null, 'stats-counter-text');
    d.append(...desc);
    item.append(d);
  }
  return item;
}

export default function decorate(block) {
  if (block.querySelector('.stats-counter-grid')) return; // EW9 re-entrant
  const lead = [];
  const items = [];
  [...block.children].forEach((row) => {
    const nodes = [...row.children].flatMap(cellNodes);
    if (nodes.length && FIGURE.test(text(nodes[0]))) items.push(buildItem(nodes));
    else lead.push(...nodes);
  });
  const out = [];
  if (lead.length) {
    const l = wrapNode(null, 'stats-counter-lead');
    l.append(...lead);
    out.push(l);
  }
  const grid = wrapNode(null, 'stats-counter-grid');
  grid.append(...items);
  out.push(grid);
  block.replaceChildren(...out);

  const counts = [...block.querySelectorAll('.stats-counter-count')];
  if (!('IntersectionObserver' in window)) {
    counts.forEach((c) => c.classList.add('is-counted'));
    return;
  }
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('is-counted');
      io.unobserve(e.target);
    }
  }));
  counts.forEach((c) => io.observe(c));
}
