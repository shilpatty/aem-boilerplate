/**
 * benefit-tabs — section heading and intro above a scrolling strip of tabs with a
 * sliding highlight pill, and one panel per tab (image beside a title and text)
 * (source tabs_list__vifd / tc__vifd "Employee benefits"; working-with-us).
 * Below 992px the tabs stack as a list and a tab opens its panel as a full-screen
 * sheet with a close button. Schema: stardust/eds-schema/working-with-us.json
 * (section 4, `.wwu-benefits`). Decode tier: reconstructive (one row per tab).
 *
 * Authoring rows (classified by content):
 *   - head (no image, no `#…` link): the <h2> and the intro paragraph(s)
 *   - tab: a paragraph holding only a `#…` link = the tab label (the link is the
 *     tab, as on the live page), the image, the <h3> and the text paragraph(s);
 *     any cell layout; the first tab is active. Without a label link the tab shows a
 *     stripped copy of the <h3>.
 *
 * Behaviour (live, rebuilt native): click switches the panel (fade .4 s) and slides
 * the pill under the active tab (.75 s); the strip's arrows scroll it and hide at
 * its ends.
 *
 * @ew-exempt tab label fallback — stripped copy of the panel title, only when no
 *   label link is authored
 * @ew-exempt sheet title (below 992px) — stripped copy of the section heading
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
  [el, ...el.querySelectorAll('*')].forEach((n) => {
    [...n.attributes].forEach((a) => {
      if (a.name.startsWith('data-') || a.name === 'id') n.removeAttribute(a.name);
    });
  });
  return el;
}

function arrow(dir) {
  const b = document.createElement('button');
  b.type = 'button';
  b.tabIndex = -1;
  b.className = `benefit-tabs-arrow arrow-${dir}`;
  const i = document.createElement('i');
  i.className = `icon icon-chevron-${dir}`;
  b.append(i);
  return b;
}

let uid = 0;

export default function decorate(block) {
  if (block.querySelector('.benefit-tabs-panel')) return; // EW9 re-entrant
  uid += 1;
  const head = [];
  const tabs = [];
  [...block.children].forEach((row) => {
    const nodes = [...row.children].flatMap(cellNodes);
    if (nodes.some(isMedia) || nodes.some(isLabel)) tabs.push(nodes);
    else head.push(...nodes);
  });

  const out = [];
  const heading = head.find((n) => n.matches(HEADING));
  if (heading) out.push(wrapNode(heading, 'benefit-tabs-heading'));
  const intro = head.filter((n) => n !== heading);
  if (intro.length) {
    out.push(wrapNode(null, 'benefit-tabs-intro'));
    out[out.length - 1].append(...intro);
  }

  const strip = wrapNode(null, 'benefit-tabs-strip');
  strip.setAttribute('role', 'tablist');
  const pill = document.createElement('span');
  pill.className = 'benefit-tabs-pill';
  pill.setAttribute('aria-hidden', 'true');
  const nav = wrapNode(null, 'benefit-tabs-nav');
  nav.setAttribute('aria-hidden', 'true');
  const left = arrow('left');
  const right = arrow('right');
  left.hidden = true;
  nav.append(left, right);

  const sheet = wrapNode(null, 'benefit-tabs-panels');
  if (heading) {
    const t = wrapNode(stripInstrumentation(heading.cloneNode(true)), 'benefit-tabs-sheet-title');
    t.setAttribute('aria-hidden', 'true');
    sheet.append(t);
  }

  const controls = [];
  const panels = [];
  tabs.forEach((nodes, i) => {
    const labelP = nodes.find(isLabel);
    const hash = labelP ? labelP.querySelector('a[href^="#"]').getAttribute('href').slice(1) : '';
    const id = /^[A-Za-z][\w-]*$/.test(hash) && !document.getElementById(hash)
      ? hash : `benefit-tabs-${uid}-${i + 1}`;
    const media = nodes.filter(isMedia);
    const rest = nodes.filter((n) => n !== labelP && !media.includes(n));
    const title = rest.find((n) => n.matches(HEADING));
    const body = rest.filter((n) => n !== title);

    let tabP = labelP;
    let tabEl;
    if (labelP) {
      tabEl = labelP.querySelector('a[href^="#"]');
      tabEl.removeAttribute('title');
    } else {
      tabP = document.createElement('p');
      tabEl = document.createElement('a');
      tabEl.href = `#${id}`;
      if (title) tabEl.append(...stripInstrumentation(title.cloneNode(true)).childNodes);
      tabP.append(tabEl);
    }
    tabP.classList.add('benefit-tabs-item');
    tabEl.classList.add('benefit-tabs-tab');
    tabEl.setAttribute('role', 'tab');
    tabEl.setAttribute('aria-controls', id);
    strip.append(tabP);
    controls.push(tabEl);

    const panel = wrapNode(null, 'benefit-tabs-panel');
    panel.id = id;
    panel.setAttribute('role', 'tabpanel');
    const fig = wrapNode(null, 'benefit-tabs-media');
    fig.append(...media);
    const col = wrapNode(null, 'benefit-tabs-text');
    if (title) col.append(wrapNode(title, 'benefit-tabs-title'));
    if (body.length) {
      col.append(wrapNode(null, 'benefit-tabs-body'));
      col.lastChild.append(...body);
    }
    panel.append(fig, col);
    sheet.append(panel);
    panels.push(panel);
  });
  strip.append(pill);
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'benefit-tabs-close';
  close.setAttribute('aria-label', 'Close');
  close.textContent = '\u00d7';
  sheet.append(close);
  out.push(strip, nav, sheet);
  block.replaceChildren(...out);
  if (!controls.length) return;

  const mq = window.matchMedia('(width >= 992px)');
  let current = 0;
  const placePill = () => {
    const a = controls[current];
    if (!mq.matches || !a.offsetWidth) return;
    pill.style.setProperty('--pill-x', `${a.offsetLeft + 1}px`);
    pill.style.setProperty('--pill-w', `${a.offsetWidth - 10}px`);
  };
  const syncArrows = () => {
    left.hidden = strip.scrollLeft <= 0;
    right.hidden = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 1;
  };
  const select = (n, focus) => {
    current = n;
    controls.forEach((t, k) => {
      const on = k === n;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      panels[k].hidden = !on;
    });
    placePill();
    if (focus) controls[n].focus();
  };
  controls.forEach((t, k) => {
    t.addEventListener('click', (e) => {
      e.preventDefault();
      select(k);
      if (!mq.matches) sheet.classList.add('open');
    });
    t.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') select((k + 1) % controls.length, true);
      if (e.key === 'ArrowLeft') select((k - 1 + controls.length) % controls.length, true);
    });
  });
  close.addEventListener('click', () => sheet.classList.remove('open'));
  right.addEventListener('click', () => strip.scrollBy({ left: 200, behavior: 'smooth' }));
  left.addEventListener('click', () => strip.scrollBy({ left: -200, behavior: 'smooth' }));
  strip.addEventListener('scroll', syncArrows, { passive: true });
  const relayout = () => {
    placePill();
    if (mq.matches) syncArrows();
  };
  if ('ResizeObserver' in window) new ResizeObserver(relayout).observe(strip);
  mq.addEventListener('change', relayout);
  const start = panels.findIndex((pn) => window.location.hash === `#${pn.id}`);
  select(Math.max(0, start));
}
