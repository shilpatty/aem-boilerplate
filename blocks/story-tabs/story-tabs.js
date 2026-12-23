/**
 * story-tabs — centred section heading, a row of tabs and one panel per tab
 * (image beside a title and text) — source tabbed-stories-comp "What to expect in
 * Dubai" (living-in-dubai). Schema: stardust/eds-schema/living-in-dubai.json
 * (section 2, `.ld-tabs-sec`). Decode tier: reconstructive (one row per tab).
 *
 * Authoring rows (classified by content):
 *   - head (no image): the <h2>; bold part = regular weight, the rest light
 *   - tab: a paragraph holding only a `#…` link = the tab label (as on the live
 *     page, where the tab buttons carry their own copy), the image, the <h3> and the
 *     text paragraphs — any cell layout; first tab active. Without a label link the
 *     tab shows a stripped copy of the <h3>.
 *
 * Behaviour (live tabs, rebuilt native): click (or Enter / arrow keys on the tab)
 * switches the panel (color/border .3 s, panel fade 1 s).
 *
 * @ew-exempt tab label fallback — stripped copy of the panel title, only when no
 *   label link is authored
 */

const HEADING = 'h1, h2, h3, h4, h5, h6';
const text = (el) => (el ? el.textContent.trim() : '');
const isMedia = (n) => n.matches('picture, img')
  || (n.matches('p') && !!n.querySelector('picture, img') && !text(n));
const isLabel = (n) => {
  const a = n.matches('p') ? n.querySelector('a[href^="#"]') : null;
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

function stripInstrumentation(el) {
  el.querySelectorAll('*').forEach((n) => {
    [...n.attributes].forEach((a) => {
      if (a.name.startsWith('data-') || a.name === 'id') n.removeAttribute(a.name);
    });
  });
  return el;
}

let uid = 0;

export default function decorate(block) {
  if (block.querySelector('.story-tabs-panel')) return; // EW9 re-entrant
  uid += 1;
  const head = [];
  const tabs = [];
  [...block.children].forEach((row) => {
    const nodes = [...row.children].flatMap(cellNodes);
    if (nodes.some(isMedia) || nodes.some(isLabel)) tabs.push(nodes);
    else head.push(...nodes);
  });

  const out = [];
  if (head.length) {
    const h = wrapNode(null, 'story-tabs-head');
    h.append(...head);
    out.push(h);
  }
  const bar = wrapNode(null, 'story-tabs-bar');
  const list = wrapNode(null, 'story-tabs-list');
  list.setAttribute('role', 'tablist');
  bar.append(list);
  const line = document.createElement('span');
  line.className = 'story-tabs-line';
  out.push(bar, line);

  const controls = [];
  const panels = [];
  tabs.forEach((nodes, i) => {
    const labelP = nodes.find(isLabel);
    const hash = labelP ? labelP.querySelector('a[href^="#"]').getAttribute('href').slice(1) : '';
    const id = /^[A-Za-z][\w-]*$/.test(hash) && !document.getElementById(hash)
      ? hash : `story-tabs-${uid}-${i + 1}`;
    const media = nodes.filter(isMedia);
    const rest = nodes.filter((n) => n !== labelP && !media.includes(n));
    const title = rest.find((n) => n.matches(HEADING));
    const body = rest.filter((n) => n !== title);

    let tabEl;
    let tabP;
    if (labelP) {
      tabP = labelP;
      tabEl = labelP.querySelector('a[href^="#"]');
      tabEl.removeAttribute('title');
    } else {
      tabP = document.createElement('p');
      tabEl = document.createElement('a');
      tabEl.href = `#${id}`;
      if (title) tabEl.append(...stripInstrumentation(title.cloneNode(true)).childNodes);
      tabP.append(tabEl);
    }
    tabP.classList.add('story-tabs-tab-item');
    tabEl.classList.add('story-tabs-tab');
    tabEl.setAttribute('role', 'tab');
    tabEl.setAttribute('aria-controls', id);
    if (i) list.append(document.createTextNode(' '));
    list.append(tabP);
    controls.push(tabEl);

    const panel = wrapNode(null, 'story-tabs-panel');
    panel.id = id;
    panel.setAttribute('role', 'tabpanel');
    const rowEl = wrapNode(null, 'story-tabs-row');
    const fig = wrapNode(null, 'story-tabs-media');
    fig.append(...media);
    const col = wrapNode(null, 'story-tabs-col');
    if (title) col.append(wrapNode(title, 'story-tabs-title'));
    if (body.length) {
      col.append(wrapNode(null, 'story-tabs-text'));
      col.lastChild.append(...body);
    }
    rowEl.append(fig, col);
    panel.append(rowEl);
    panels.push(panel);
  });
  out.push(...panels);
  block.replaceChildren(...out);

  const select = (n, focus) => {
    controls.forEach((t, k) => {
      const on = k === n;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      panels[k].hidden = !on;
    });
    if (focus) controls[n].focus();
  };
  controls.forEach((t, k) => {
    t.addEventListener('click', (e) => {
      e.preventDefault();
      select(k);
    });
    t.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') select((k + 1) % controls.length, true);
      if (e.key === 'ArrowLeft') select((k - 1 + controls.length) % controls.length, true);
    });
  });
  if (!controls.length) return;
  const start = panels.findIndex((pn) => window.location.hash === `#${pn.id}`);
  select(Math.max(0, start));
}
