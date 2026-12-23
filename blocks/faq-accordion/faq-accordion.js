/**
 * faq-accordion — section head + accordion items, optionally grouped under
 * tabs (source other_faq__HxkZF / *_gCLJ "Frequently asked questions"; variant
 * `benefits` = pay_benefits_comp "Pay and benefits": white rows with an icon,
 * panel with an image beside the text).
 * Schema: stardust/eds-schema/cabin-crew.json (sections 8 "cc-pay" and 11 "cc-faq").
 * Decode tier: reconstructive (one row per item, Block Collection accordion shape).
 *
 * Authoring rows (classified by content):
 *   - head (1 cell with a heading): <h2> + optional intro paragraphs
 *   - tab (1 cell, one short paragraph): opens a tab; the items below belong to it
 *   - item (2 cells): title paragraph (may start with an :icon:) | answer — any
 *     paragraphs, lists, headings; an image in the answer shows beside the text
 *     (≥ 992px); a paragraph followed by a paragraph starting in bold forms a
 *     label / value pair
 *
 * @variants block class: benefits (default: FAQ list)
 *
 * Behaviour (live accordion + tabs, rebuilt native): one item open at a time per
 * list (max-height .2 s, chevron flips); tabs switch lists (fade 1 s).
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

const startsBold = (n) => {
  const b = n.matches('p') ? n.querySelector('strong, b') : null;
  return !!b && text(b).length > 0 && text(n).startsWith(text(b));
};

// group "label" + "bold value" paragraph pairs; paragraphs after the first pair are notes
function buildContent(nodes) {
  const content = wrapNode(null, 'faq-accordion-content');
  let notes = null;
  let paired = false;
  for (let i = 0; i < nodes.length; i += 1) {
    const n = nodes[i];
    const next = nodes[i + 1];
    if (n.matches('p') && !startsBold(n) && next && startsBold(next)) {
      const pair = wrapNode(null, 'faq-accordion-pair');
      pair.append(wrapNode(n, 'faq-accordion-label'), wrapNode(next, 'faq-accordion-value'));
      content.append(pair);
      paired = true;
      notes = null;
      i += 1;
    } else if (paired && n.matches('p')) {
      if (!notes) {
        notes = wrapNode(null, 'faq-accordion-notes');
        content.append(notes);
      }
      notes.append(n);
    } else content.append(n);
  }
  if (paired) content.classList.add('has-pairs');
  return content;
}

let uid = 0;

function buildItem(titleNodes, answerNodes) {
  uid += 1;
  const id = `faq-accordion-panel-${uid}`;
  const item = wrapNode(null, 'faq-accordion-item');
  const head = wrapNode(null, 'faq-accordion-head');
  const title = wrapNode(null, 'faq-accordion-title');
  title.append(...titleNodes);
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'faq-accordion-toggle';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', id);
  toggle.setAttribute('aria-label', text(title) || 'Toggle');
  const i = document.createElement('i');
  i.className = 'icon icon-chevron-down';
  i.setAttribute('aria-hidden', 'true');
  toggle.append(i);
  head.append(title, toggle);
  const panel = wrapNode(null, 'faq-accordion-panel');
  panel.id = id;
  const inner = wrapNode(null, 'faq-accordion-inner');
  const media = answerNodes.filter(isMedia);
  if (media.length) {
    const fig = wrapNode(null, 'faq-accordion-media');
    fig.append(...media);
    inner.append(fig);
  }
  inner.append(buildContent(answerNodes.filter((n) => !media.includes(n))));
  panel.append(inner);
  item.append(head, panel);
  return item;
}

function wireAccordion(list) {
  const items = [...list.querySelectorAll(':scope > .faq-accordion-item')];
  const set = (item, open) => {
    const panel = item.querySelector('.faq-accordion-panel');
    item.classList.toggle('is-open', open);
    item.querySelector('.faq-accordion-toggle').setAttribute('aria-expanded', String(open));
    panel.style.maxHeight = open ? `${panel.scrollHeight}px` : '';
  };
  items.forEach((item) => {
    item.querySelector('.faq-accordion-head').addEventListener('click', () => {
      const open = !item.classList.contains('is-open');
      items.forEach((x) => set(x, false));
      if (open) set(item, true);
    });
  });
}

export default function decorate(block) {
  if (block.querySelector('.faq-accordion-list')) return; // EW9 re-entrant
  const head = [];
  const panes = [];
  let pane = null;
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    if (cells.length >= 2) {
      if (!pane) {
        pane = { tab: null, items: [] };
        panes.push(pane);
      }
      pane.items.push(buildItem(cellNodes(cells[0]), cells.slice(1).flatMap(cellNodes)));
      return;
    }
    const nodes = cells.flatMap(cellNodes);
    if (nodes.some((n) => n.matches(HEADING)) || !nodes.length) {
      head.push(...nodes);
    } else if (nodes.length === 1 && nodes[0].matches('p') && !nodes[0].querySelector('a')) {
      pane = { tab: nodes[0], items: [] };
      panes.push(pane);
    } else head.push(...nodes);
  });

  const out = [];
  if (head.length) {
    const h = wrapNode(null, 'faq-accordion-header');
    const heading = head.find((n) => n.matches(HEADING));
    if (heading) h.append(wrapNode(heading, 'faq-accordion-heading'));
    const intro = head.filter((n) => n !== heading);
    if (intro.length) {
      h.append(wrapNode(null, 'faq-accordion-intro'));
      h.lastChild.append(...intro);
    }
    out.push(h);
  }

  const lists = panes.map((p) => {
    const list = wrapNode(null, 'faq-accordion-list');
    list.append(...p.items);
    wireAccordion(list);
    return list;
  });

  const tabbed = panes.filter((p) => p.tab);
  if (tabbed.length) {
    const bar = wrapNode(null, 'faq-accordion-tabs');
    const tablist = wrapNode(null, 'faq-accordion-tablist');
    tablist.setAttribute('role', 'tablist');
    const tabs = panes.map((p, i) => {
      const tab = wrapNode(p.tab, `faq-accordion-tab${i === 0 ? ' is-active' : ''}`);
      tab.setAttribute('role', 'tab');
      tab.tabIndex = 0;
      tab.setAttribute('aria-selected', String(i === 0));
      lists[i].setAttribute('role', 'tabpanel');
      lists[i].hidden = i !== 0;
      return tab;
    });
    const select = (i) => tabs.forEach((t, j) => {
      t.classList.toggle('is-active', j === i);
      t.setAttribute('aria-selected', String(j === i));
      lists[j].hidden = j !== i;
    });
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(i));
      t.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          select(i);
        }
      });
    });
    tablist.append(...tabs);
    bar.append(tablist);
    const line = document.createElement('span');
    line.className = 'faq-accordion-line';
    line.setAttribute('aria-hidden', 'true');
    out.push(bar, line);
  }
  const body = wrapNode(null, 'faq-accordion-body');
  body.append(...lists);
  out.push(body);
  block.replaceChildren(...out);
}
