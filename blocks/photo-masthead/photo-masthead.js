/**
 * photo-masthead — centred page title, intro line and call to action above a
 * three-column photo grid (source masthead_em "Working with us"). Schema:
 * stardust/eds-schema/working-with-us.json (section 1, `.wwu-mast`).
 * Decode tier: template-slotted.
 *
 * Authoring (classified by content):
 *   - text row: the <h1>, text paragraph(s), and a paragraph that is only a link
 *     (the call to action; bold = primary button)
 *   - photo row (only images): one column per cell, left first; a cell holding two
 *     images stacks them. Below 992px only the first column shows.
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
  const kids = [...cell.children];
  if (!kids.length && text(cell)) {
    // HARNESS-ONLY fallback (EW5): wrap the existing text nodes, never copy text
    const p = document.createElement('p');
    p.append(...cell.childNodes);
    return [p];
  }
  // a cell of several images may arrive folded into one paragraph: expand it
  if (kids.length === 1 && kids[0].matches('p') && !text(kids[0])
    && kids[0].querySelectorAll('picture, img').length > 1) {
    return [...kids[0].querySelectorAll(':scope > picture, :scope > img')];
  }
  return kids;
}

export default function decorate(block) {
  if (block.querySelector('.photo-masthead-head')) return; // EW9 re-entrant
  const head = [];
  const cols = [];
  [...block.children].forEach((row) => {
    const cells = [...row.children].map(cellNodes);
    const all = cells.flat();
    if (all.length && all.every(isMedia)) cells.forEach((c) => c.length && cols.push(c));
    else head.push(...all);
  });

  const headEl = wrapNode(null, 'photo-masthead-head');
  const title = head.find((n) => n.matches(HEADING));
  const actions = head.filter((n) => n !== title && isAction(n));
  const body = head.filter((n) => n !== title && !actions.includes(n));
  if (title) headEl.append(wrapNode(title, 'photo-masthead-title'));
  if (body.length) {
    headEl.append(wrapNode(null, 'photo-masthead-text'));
    headEl.lastChild.append(...body);
  }
  if (actions.length) {
    headEl.append(wrapNode(null, 'photo-masthead-actions'));
    headEl.lastChild.append(...actions);
    actions.forEach((p) => p.querySelector('a[href]').removeAttribute('title'));
  }

  const grid = wrapNode(null, 'photo-masthead-grid');
  cols.forEach((media, i) => {
    const col = wrapNode(null, 'photo-masthead-col');
    if (!i) col.classList.add('lead');
    if (media.length > 1) col.classList.add('stack');
    media.forEach((m) => col.append(wrapNode(m, 'photo-masthead-tile')));
    grid.append(col);
  });
  block.replaceChildren(headEl, grid);
}
