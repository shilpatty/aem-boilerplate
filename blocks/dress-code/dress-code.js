/**
 * dress-code — section heading + one wide image on desktop; below 992px a
 * segmented tab bar switches between per-tab images (source dress-code +
 * nav__tabs, "Recruitment event dress code").
 * Schema: stardust/eds-schema/cabin-crew.json (section 6, "cc-dress").
 * Decode tier: reconstructive (one row per tab).
 *
 * Authoring rows (classified by content):
 *   - heading (<h2>)
 *   - desktop image: a row holding only an image
 *   - tabs (2 cells): label (a `#…` link, as on the live page) | image — one row per
 *     tab, first tab active
 *
 * Behaviour (live js_tabs_nav, rebuilt native): click (or Enter on the tab link)
 * slides the white marker (.4 s) and cross-fades the panels (.5 s).
 */

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  if (node) w.append(node);
  return w;
}

const HEADING = 'h1, h2, h3, h4, h5, h6';
const isMedia = (n) => n.matches('picture, img')
  || (n.matches('p') && !!n.querySelector('picture, img') && !n.textContent.trim());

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
  if (!kids.length && cell.textContent.trim()) {
    // HARNESS-ONLY fallback (EW5): wrap the existing text nodes, never copy text
    const p = document.createElement('p');
    p.append(...cell.childNodes);
    kids = [p];
  }
  return kids;
}

export default function decorate(block) {
  if (block.querySelector('.dress-code-box')) return; // EW9 re-entrant
  let heading = null;
  const extra = [];
  let desktop = null;
  const tabs = [];
  [...block.children].forEach((row) => {
    const cells = [...row.children].map(cellNodes);
    const nodes = cells.flat();
    const media = nodes.filter(isMedia);
    const label = nodes.filter((n) => !isMedia(n) && !n.matches(HEADING));
    if (cells.length > 1 && media.length && label.length) {
      tabs.push({ label, media });
      return;
    }
    nodes.forEach((n) => {
      if (!heading && n.matches(HEADING)) heading = n;
      else if (!desktop && isMedia(n)) desktop = n;
      else extra.push(n);
    });
  });

  const out = [];
  if (heading) out.push(wrapNode(heading, 'dress-code-title'));
  if (extra.length) {
    out.push(wrapNode(null, 'dress-code-text'));
    out[out.length - 1].append(...extra);
  }
  const wrap = wrapNode(null, 'dress-code-wrap');
  const rule = document.createElement('span');
  rule.className = 'dress-code-rule';
  rule.setAttribute('aria-hidden', 'true');
  const box = wrapNode(null, 'dress-code-box');
  if (tabs.length) {
    const mobile = wrapNode(null, 'dress-code-mobile');
    const bar = wrapNode(null, 'dress-code-tabs');
    bar.setAttribute('role', 'tablist');
    bar.style.setProperty('--dress-code-count', tabs.length);
    const panels = [];
    const tabEls = tabs.map((t, i) => {
      const tab = wrapNode(null, `dress-code-tab${i === 0 ? ' is-active' : ''}`);
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-selected', String(i === 0));
      tab.append(...t.label);
      const panel = wrapNode(null, `dress-code-panel${i === 0 ? ' is-active' : ''}`);
      panel.setAttribute('role', 'tabpanel');
      panel.append(...t.media);
      panels.push(panel);
      return tab;
    });
    const slider = wrapNode(wrapNode(null, 'dress-code-rect'), 'dress-code-slider');
    slider.setAttribute('aria-hidden', 'true');
    bar.append(...tabEls, slider);
    const select = (i) => {
      bar.style.setProperty('--dress-code-index', i);
      tabEls.forEach((t, j) => {
        t.classList.toggle('is-active', j === i);
        t.setAttribute('aria-selected', String(j === i));
      });
      panels.forEach((p, j) => p.classList.toggle('is-active', j === i));
    };
    tabEls.forEach((t, i) => {
      t.addEventListener('click', (e) => {
        e.preventDefault();
        select(i);
      });
    });
    mobile.append(bar, ...panels);
    box.append(mobile);
  }
  if (desktop) box.append(wrapNode(desktop, tabs.length ? 'dress-code-desktop' : 'dress-code-all'));
  wrap.append(rule, box);
  out.push(wrap);
  block.replaceChildren(...out);
}
