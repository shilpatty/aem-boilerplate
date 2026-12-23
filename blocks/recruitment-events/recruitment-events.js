/**
 * recruitment-events — upcoming recruitment events listing (source
 * bLorh__recruitment_section + upcoming_rec-container): intro with a "Recruitment
 * Day process" dialog, banner, location filter, and event groups (Open day /
 * Invite only) each with a message, an Apply CTA and its event cards.
 * Schema: stardust/eds-schema/cabin-crew.json (section 4, "cc-events" + "cc-modal").
 * Decode tier: reconstructive (one row per event). Use with Section Metadata
 * `style | flush, full-bleed`.
 *
 * Authoring rows (classified by content and cell count, any order):
 *   - intro (1 cell): <h2>, text paragraphs, a paragraph with a `#…` link that
 *     opens the dialog
 *   - dialog (1 cell, the next row holding a heading): heading + body
 *   - banner (1 cell): image(s) — desktop first, optional mobile (below 768px)
 *   - filter (1 cell): label paragraph, a nested list of regions > countries
 *     (first item without a sub-list = "all"), the empty-state paragraph
 *   - group (3 cells): label | message | CTA — opens a group; "open" in the label
 *     paints it green, otherwise blue
 *   - event (4 cells): location ("City, Country") | date | time | details
 *
 * Behaviour (rebuild-native of the live select2 filter + modal): the filter shows
 * the events of the chosen region or country, hides empty groups and shows the
 * empty state; the dialog opens from the intro link and closes on backdrop,
 * close button and Escape; in-page links to this section scroll under the bar.
 *
 * @ew-exempt derived — each card's type tag repeats its group label and the
 *   below-992px Apply under each list repeats the group CTA (stripped clones); the
 *   select's options and shown value are derived from the location list, which
 *   stays in the DOM as their source and is not displayed
 */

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
  el.removeAttribute('data-prose-index');
  return el;
}

const PIN_PATH = 'M6 12.7891C7.44444 11.6224 8.53472 10.5009 9.27083 9.42448C10.0069 8.34809 10.375 7.'
  + '34462 10.375 6.41406C10.375 5.59462 10.2257 4.90017 9.92708 4.33073C9.62847 3.76128 '
  + '9.26042 3.29601 8.82292 2.9349C8.38542 2.57378 7.90972 2.31337 7.39583 2.15365C6.881'
  + '94 1.99392 6.41667 1.91406 6 1.91406C5.58333 1.91406 5.11806 1.99392 4.60417 2.15365'
  + 'C4.09028 2.31337 3.61458 2.57378 3.17708 2.9349C2.73958 3.29601 2.37153 3.76128 2.07'
  + '292 4.33073C1.77431 4.90017 1.625 5.59462 1.625 6.41406C1.625 7.34462 1.99306 8.3480'
  + '9 2.72917 9.42448C3.46528 10.5009 4.55556 11.6224 6 12.7891ZM6 14.3724C4.09722 12.94'
  + '18 2.68403 11.5738 1.76042 10.2682C0.836805 8.96267 0.375 7.67795 0.375 6.41406C0.37'
  + '5 5.46962 0.545139 4.63976 0.885417 3.92448C1.22569 3.2092 1.66667 2.60851 2.20833 2'
  + '.1224C2.75 1.63628 3.35417 1.2717 4.02083 1.02865C4.6875 0.78559 5.34722 0.664062 6 '
  + '0.664062C6.65278 0.664062 7.3125 0.78559 7.97917 1.02865C8.64583 1.2717 9.25 1.63628'
  + ' 9.79167 2.1224C10.3333 2.60851 10.7743 3.2092 11.1146 3.92448C11.4549 4.63976 11.62'
  + '5 5.46962 11.625 6.41406C11.625 7.67795 11.1632 8.96267 10.2396 10.2682C9.31597 11.5'
  + '738 7.90278 12.9418 6 14.3724ZM6 7.7474C6.40278 7.7474 6.74653 7.60503 7.03125 7.320'
  + '31C7.31597 7.03559 7.45833 6.69184 7.45833 6.28906C7.45833 5.88628 7.31597 5.54253 7'
  + '.03125 5.25781C6.74653 4.97309 6.40278 4.83073 6 4.83073C5.59722 4.83073 5.25347 4.9'
  + '7309 4.96875 5.25781C4.68403 5.54253 4.54167 5.88628 4.54167 6.28906C4.54167 6.69184'
  + ' 4.68403 7.03559 4.96875 7.32031C5.25347 7.60503 5.59722 7.7474 6 7.7474Z';

// decorative location pin (live inline <svg> inside the map link)
function pinIcon() {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('width', '12');
  svg.setAttribute('height', '15');
  svg.setAttribute('viewBox', '0 0 12 15');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('class', 'recruitment-events-pin-icon');
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', PIN_PATH);
  path.setAttribute('fill', '#BBBBBB');
  svg.append(path);
  return svg;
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

function icon(name, extra = '') {
  const i = document.createElement('i');
  i.className = `icon icon-${name}${extra ? ` ${extra}` : ''}`;
  i.setAttribute('aria-hidden', 'true');
  return i;
}

// own text of a list item (without its sub-list)
const ownText = (li) => [...li.childNodes]
  .filter((n) => n.nodeType === 3 || (n.nodeType === 1 && !n.matches('ul, ol')))
  .map((n) => n.textContent).join('').trim();

function buildCard(cells, tagSource) {
  const [loc, date, time, details] = cells.map(cellNodes);
  const card = document.createElement('div');
  card.className = 'recruitment-events-card';
  const country = text(loc[0]).split(',').pop().trim();
  card.dataset.country = country;
  const slide = document.createElement('div');
  slide.className = 'recruitment-events-slide';
  const head = document.createElement('div');
  head.className = 'recruitment-events-card-head';
  head.append(wrapNode(null, 'recruitment-events-country'));
  head.lastChild.append(...loc);
  const when = document.createElement('div');
  when.className = 'recruitment-events-date';
  when.append(wrapNode(null, 'recruitment-events-day'));
  when.lastChild.append(...date);
  if (time.length) {
    when.append(wrapNode(null, 'recruitment-events-time'));
    when.lastChild.append(...time);
  }
  head.append(when);
  if (tagSource) head.append(wrapNode(stripInstrumentation(tagSource.cloneNode(true)), 'recruitment-events-tag'));
  slide.append(head);
  const det = wrapNode(null, 'recruitment-events-details');
  det.append(...details);
  const only = details.length === 1 ? details[0] : null;
  const a = only && only.querySelector('a[href]');
  if (a && text(a) === text(only) && /maps|goo\.gl/i.test(a.href)) {
    det.classList.add('is-pin');
    if (!a.querySelector('svg')) a.prepend(pinIcon());
  }
  det.querySelectorAll('a[href]').forEach((link) => {
    link.target = '_blank';
    link.rel = 'noopener';
  });
  slide.append(det);
  card.append(slide);
  return card;
}

function buildFilter(nodes, block) {
  const list = nodes.find((n) => n.matches('ul, ol'));
  const idx = nodes.indexOf(list);
  const label = nodes.slice(0, idx).find((n) => n.matches('p'));
  const none = nodes.slice(idx + 1).find((n) => n.matches('p'));
  const filter = document.createElement('div');
  filter.className = 'recruitment-events-filter';
  const box = document.createElement('div');
  box.className = 'recruitment-events-select';
  const select = document.createElement('select');
  select.className = 'recruitment-events-native';
  const regions = {};
  [...list.children].forEach((li) => {
    const name = ownText(li);
    const sub = li.querySelector('ul, ol');
    const group = document.createElement('optgroup');
    group.label = name;
    const opt = (value, kind) => {
      const o = document.createElement('option');
      o.value = value;
      o.textContent = value;
      o.dataset.kind = kind;
      group.append(o);
    };
    opt(name, sub ? 'region' : 'all');
    if (sub) {
      [...sub.children].forEach((c) => {
        regions[ownText(c)] = name;
        opt(ownText(c), 'country');
      });
    }
    select.append(group);
  });
  if (label) {
    label.id = label.id || `recruitment-events-label-${[...document.querySelectorAll('.recruitment-events')].indexOf(block)}`;
    select.setAttribute('aria-labelledby', label.id);
    box.append(wrapNode(label, 'recruitment-events-label'));
  }
  box.append(icon('location', 'recruitment-events-pin'));
  const value = document.createElement('span');
  value.className = 'recruitment-events-value';
  value.setAttribute('aria-hidden', 'true');
  value.textContent = select.options.length ? select.options[0].textContent : '';
  value.title = value.textContent;
  box.append(value, icon('chevron-down', 'recruitment-events-arrow'), select);
  filter.append(box, wrapNode(list, 'recruitment-events-locations'));
  return {
    filter, select, value, regions, none,
  };
}

function buildModal(nodes) {
  const modal = document.createElement('div');
  modal.className = 'recruitment-events-modal';
  modal.setAttribute('role', 'dialog');
  modal.hidden = true;
  const backdrop = wrapNode(null, 'recruitment-events-backdrop');
  const box = wrapNode(null, 'recruitment-events-box');
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'recruitment-events-close';
  close.setAttribute('aria-label', 'Close');
  close.append(icon('delete-light'));
  box.append(close);
  const heading = nodes.find((n) => n.matches(HEADING));
  if (heading) {
    heading.id = heading.id || 'recruitment-events-dialog-title';
    modal.setAttribute('aria-labelledby', heading.id);
    box.append(wrapNode(heading, 'recruitment-events-dialog-title'));
  }
  const steps = wrapNode(null, 'recruitment-events-steps');
  steps.append(...nodes.filter((n) => n !== heading));
  box.append(steps);
  modal.append(backdrop, box);
  return { modal, close, backdrop };
}

function inner(...kids) {
  const w = document.createElement('div');
  w.className = 'recruitment-events-inner';
  w.append(...kids);
  return w;
}

function subnavOffset() {
  const bar = document.querySelector('main .secondary-nav-container');
  return bar ? bar.offsetHeight - 2 : 0;
}

export default function decorate(block) {
  if (block.querySelector('.recruitment-events-body')) return; // EW9 re-entrant
  const intro = [];
  const banner = [];
  let modalNodes = null;
  let filterNodes = null;
  const groups = [];
  let current = null;
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    if (cells.length >= 4) {
      if (!current) {
        current = {
          label: null, msg: [], cta: [], cards: [],
        };
        groups.push(current);
      }
      current.cards.push(cells);
      return;
    }
    if (cells.length === 3) {
      const [label, msg, cta] = cells.map(cellNodes);
      current = {
        label: label[0] || null, labels: label, msg, cta, cards: [],
      };
      groups.push(current);
      return;
    }
    const nodes = cells.flatMap(cellNodes);
    if (nodes.some((n) => n.matches('ul, ol') && n.querySelector('li ul, li ol'))) filterNodes = nodes;
    else if (nodes.length && nodes.every(isMedia)) banner.push(...nodes);
    else if (nodes.some((n) => n.matches(HEADING)) && intro.some((n) => n.matches(HEADING))
      && !modalNodes) modalNodes = nodes;
    else intro.push(...nodes);
  });

  // intro
  const heading = intro.find((n) => n.matches(HEADING));
  const more = intro.find((n) => n !== heading && n.matches('p')
    && n.querySelector('a[href^="#"]') && text(n) === text(n.querySelector('a')));
  const introCol = wrapNode(null, 'recruitment-events-intro-col');
  if (heading) introCol.append(wrapNode(heading, 'recruitment-events-title'));
  const body = intro.filter((n) => n !== heading && n !== more);
  if (body.length) {
    introCol.append(wrapNode(null, 'recruitment-events-text'));
    introCol.lastChild.append(...body);
  }
  if (more) {
    more.querySelector('a').append(icon('chevron-right'));
    introCol.append(wrapNode(more, 'recruitment-events-more'));
  }
  const out = [wrapNode(inner(introCol), 'recruitment-events-intro')];

  if (banner.length) {
    const fig = wrapNode(null, 'recruitment-events-banner');
    fig.append(wrapNode(banner[0], banner.length > 1 ? 'media-desktop' : 'media-all'));
    if (banner[1]) fig.append(wrapNode(banner[1], 'media-mobile'));
    out.push(fig);
  }

  const bodyInner = inner();
  const filter = filterNodes ? buildFilter(filterNodes, block) : null;
  if (filter) bodyInner.append(filter.filter);
  const groupEls = groups.map((g) => {
    const el = document.createElement('div');
    el.className = `recruitment-events-group ${/open/i.test(text(g.label)) ? 'is-green' : 'is-blue'}`;
    const head = wrapNode(null, 'recruitment-events-head');
    if (g.labels) {
      head.append(wrapNode(null, 'recruitment-events-label-type'));
      head.lastChild.append(...g.labels);
    }
    if (g.msg.length) {
      head.append(wrapNode(null, 'recruitment-events-msg'));
      head.lastChild.append(...g.msg);
    }
    el.append(head);
    if (g.cta.length) {
      el.append(wrapNode(null, 'recruitment-events-cta'));
      el.lastChild.append(...g.cta);
    }
    const list = wrapNode(null, 'recruitment-events-list');
    g.cards.forEach((cells) => {
      const card = buildCard(cells, g.label);
      if (filter) card.dataset.region = filter.regions[card.dataset.country] || '';
      list.append(card);
    });
    el.append(list);
    if (g.cta.length) {
      // below 992px the live page repeats the CTA under the list (presentational copy, EW4)
      const md = wrapNode(null, 'recruitment-events-cta-md');
      g.cta.forEach((n) => md.append(stripInstrumentation(n.cloneNode(true))));
      el.append(md);
    }
    bodyInner.append(el);
    return el;
  });
  let none = null;
  if (filter && filter.none) {
    none = wrapNode(filter.none, 'recruitment-events-none');
    none.hidden = true;
    bodyInner.append(none);
  }
  out.push(wrapNode(bodyInner, 'recruitment-events-body'));

  if (filter) {
    const { select, value } = filter;
    select.addEventListener('change', () => {
      const opt = select.options[select.selectedIndex];
      value.textContent = opt.textContent;
      value.title = opt.textContent;
      const { kind } = opt.dataset;
      let shown = 0;
      groupEls.forEach((el) => {
        let n = 0;
        el.querySelectorAll('.recruitment-events-card').forEach((c) => {
          const ok = kind === 'all'
            || (kind === 'region' ? c.dataset.region === opt.value : c.dataset.country === opt.value);
          c.hidden = !ok;
          if (ok) n += 1;
        });
        el.hidden = n === 0;
        shown += n;
      });
      if (none) none.hidden = shown > 0;
    });
  }

  if (modalNodes) {
    const { modal, close, backdrop } = buildModal(modalNodes);
    out.push(modal);
    const trigger = more ? more.querySelector('a') : null;
    const hide = () => {
      modal.hidden = true;
      modal.removeAttribute('aria-modal');
      document.body.style.overflow = '';
      if (trigger) trigger.focus();
    };
    if (trigger) {
      trigger.setAttribute('aria-haspopup', 'dialog');
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        modal.hidden = false;
        modal.setAttribute('aria-modal', 'true');
        document.body.style.overflow = 'hidden';
        close.focus();
      });
    }
    close.addEventListener('click', hide);
    backdrop.addEventListener('click', hide);
    modal.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') hide();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden && block.isConnected) hide();
    });
  }

  block.replaceChildren(...out);

  // in-page links to this section (e.g. the header CTA) scroll under the sticky bar
  const section = block.closest('.section');
  const anchor = section && (section.dataset.anchor || section.id);
  if (anchor) {
    document.querySelectorAll(`main a[href="#${anchor}"]`).forEach((a) => {
      if (a.closest('.secondary-nav')) return;
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const top = section.getBoundingClientRect().top + window.scrollY - subnavOffset();
        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  }
}
