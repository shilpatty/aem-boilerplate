/**
 * role-explorer — "Explore opportunities": role chips (desktop slider) / role
 * cards (mobile scroller) opening a role panel (desktop: in place of the chips;
 * mobile: bottom sheet) with the role's description and its open jobs.
 * Source: discover-roles / container-role-exploration. Schema:
 * stardust/eds-schema/airline-airport-operations.json (section "ao-roles").
 * Decode tier: reconstructive (one row per role).
 *
 * Authoring rows:
 *   1. head: section heading (<h2>) + intro paragraph | background image(s)
 *      (first = desktop, optional second = mobile below 992px)
 *   2..N. one row per role: role name | card image | panel image | description
 *      (classified by content: the first text is the name, the first image the
 *      card image, the second the panel image, the remaining text the description)
 *   last. a paragraph holding the "See all vacancies" link (shown in the panel)
 *
 * Open jobs: fetched from the source-host job API (`data-jobs-api` on the block
 * section, default the source host) — CORS-blocked off-origin, the panel then
 * shows its "See all vacancies" link only (stardust/dynamic-features.md #3/#4).
 *
 * @ew-exempt derived — the card labels, the panel pill and the mobile panel name
 *   repeat the role name (presentational copies, stripped of editor indices)
 */

const SRC = 'https://www.emiratesgroupcareers.com';

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

function stripInstrumentation(el) {
  el.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  el.removeAttribute('data-prose-index');
  el.removeAttribute('data-image-index');
  return el;
}

function icon(name) {
  const span = document.createElement('span');
  const i = document.createElement('i');
  i.className = `icon icon-${name}`;
  i.setAttribute('aria-hidden', 'true');
  span.append(i);
  return span;
}

const HEADING = 'h1, h2, h3, h4, h5, h6';
const pictureOf = (n) => (n.matches('picture, img') ? n : n.querySelector('picture, img'));
const isMedia = (n) => !!pictureOf(n) && !n.textContent.trim();

// the authored elements of a row, in order (cells flattened, media-led <p> expanded)
function rowNodes(row) {
  const out = [];
  [...row.children].forEach((cell) => {
    let kids = [...cell.children];
    if (kids.length === 1 && kids[0].tagName === 'P' && kids[0].children.length
      && kids[0].querySelector('picture, img') && kids[0].textContent.trim()) {
      kids = [...kids[0].children];
    }
    if (kids.length) out.push(...kids);
    else if (cell.textContent.trim()) {
      // HARNESS-ONLY fallback (EW5): wrap the existing text nodes, never copy text
      const p = document.createElement('p');
      p.append(...cell.childNodes);
      out.push(p);
    }
  });
  return out;
}

function progress(count, total) {
  const ul = document.createElement('ul');
  ul.className = 'carousel-progress';
  for (let k = 0; k < count; k += 1) {
    const li = document.createElement('li');
    const b = document.createElement('button');
    b.type = 'button';
    b.tabIndex = -1;
    b.setAttribute('aria-label', `${k + 1} of ${total}`);
    li.append(b);
    if (k === 0) li.className = 'active';
    ul.append(li);
  }
  return ul;
}

function arrow(dir, label) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = `arrow arrow-${dir}`;
  b.setAttribute('aria-label', label);
  const i = document.createElement('i');
  i.className = `icon icon-chevron-${dir}`;
  i.setAttribute('aria-hidden', 'true');
  b.append(i);
  return b;
}

export default function decorate(block) {
  if (block.querySelector('.role-explorer-listing')) return; // EW9 re-entrant
  const rows = [...block.children].map(rowNodes);

  let headNodes = [];
  let ctaNodes = [];
  const roles = [];
  const extra = [];
  rows.forEach((nodes) => {
    const hasHeading = nodes.some((n) => n.matches('h1, h2'));
    const media = nodes.filter(isMedia);
    const texts = nodes.filter((n) => !media.includes(n));
    if (hasHeading) {
      headNodes = headNodes.concat(nodes);
    } else if (!media.length && texts.length && texts.every((n) => n.querySelector('a'))) {
      ctaNodes = ctaNodes.concat(nodes);
    } else if (media.length || texts.length > 1) {
      const name = texts.find((n) => n.matches(`p, ${HEADING}`) && !n.querySelector('a'));
      roles.push({
        name,
        card: media[0] || null,
        panel: media[1] || null,
        desc: texts.filter((n) => n !== name),
        extraMedia: media.slice(2),
      });
    } else {
      extra.push(...nodes);
    }
  });

  // ---- head ----
  const headMedia = headNodes.filter(isMedia);
  const heading = headNodes.find((n) => n.matches(HEADING));
  const intro = headNodes.filter((n) => !headMedia.includes(n) && n !== heading);
  const bg = document.createElement('div');
  bg.className = 'role-explorer-bg';
  if (headMedia[0]) bg.append(wrapNode(headMedia[0], headMedia[1] ? 'media-desktop' : 'media-all'));
  if (headMedia[1]) bg.append(wrapNode(headMedia[1], 'media-mobile'));
  headMedia.slice(2).forEach((m) => bg.append(m));

  const head = document.createElement('div');
  head.className = 'role-explorer-head';
  if (heading) head.append(wrapNode(heading, 'role-explorer-title'));
  if (intro.length || extra.length) {
    const sub = document.createElement('div');
    sub.className = 'role-explorer-intro';
    sub.append(...intro, ...extra);
    head.append(sub);
  }

  // ---- chips (desktop) + cards (mobile) ----
  const listing = document.createElement('div');
  listing.className = 'role-explorer-listing';
  const chips = document.createElement('div');
  chips.className = 'role-explorer-chips';
  const track = document.createElement('div');
  track.className = 'role-explorer-chips-track';
  chips.append(track);
  const cards = document.createElement('div');
  cards.className = 'role-explorer-cards';
  const cardTrack = document.createElement('div');
  cardTrack.className = 'role-explorer-cards-track';
  cards.append(cardTrack);

  // ---- panel ----
  const explore = document.createElement('div');
  explore.className = 'role-explorer-explore';
  const panel = document.createElement('div');
  panel.className = 'role-explorer-panel';
  panel.hidden = true;
  const pill = document.createElement('button');
  pill.type = 'button';
  pill.className = 'role-explorer-pill';
  pill.setAttribute('aria-label', 'Close');
  const pillTxt = document.createElement('span');
  pillTxt.className = 'role-explorer-pill-txt';
  pill.append(pillTxt, icon('close'));
  const prow = document.createElement('div');
  prow.className = 'role-explorer-row';
  const pmedia = document.createElement('div');
  pmedia.className = 'role-explorer-media';
  const pbody = document.createElement('div');
  pbody.className = 'role-explorer-body';
  pbody.setAttribute('role', 'dialog');
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'role-explorer-close';
  close.setAttribute('aria-label', 'Close');
  close.textContent = '\u00d7';
  const ptitle = document.createElement('div');
  ptitle.className = 'role-explorer-panel-title';
  if (heading) ptitle.append(stripInstrumentation(heading.cloneNode(true)));
  const pname = document.createElement('p');
  pname.className = 'role-explorer-name';
  pname.setAttribute('aria-hidden', 'true');
  const summary = document.createElement('div');
  summary.className = 'role-explorer-summary';
  const noJobs = document.createElement('p');
  noJobs.className = 'role-explorer-nojobs';
  noJobs.hidden = true;
  noJobs.textContent = 'No Jobs currently available';
  const jobs = document.createElement('div');
  jobs.className = 'role-explorer-jobs';
  const all = document.createElement('div');
  all.className = 'role-explorer-all';
  all.append(...ctaNodes);
  pbody.append(close, ptitle, pname, summary, noJobs, jobs, all);
  prow.append(pmedia, pbody);
  panel.append(pill, prow);
  explore.append(panel);

  const names = [];
  roles.forEach((r, i) => {
    const chip = document.createElement('div');
    chip.className = `role-explorer-chip${i % 2 === 0 ? ' is-odd' : ''}`;
    chip.dataset.chapter = i;
    chip.setAttribute('role', 'button');
    chip.tabIndex = 0;
    const label = document.createElement('div');
    label.className = 'role-explorer-chip-label';
    if (r.name) label.append(r.name);
    chip.append(label, icon('plus'));
    track.append(chip);
    names.push(r.name ? r.name.textContent.trim() : '');

    const card = document.createElement('div');
    card.className = 'role-explorer-card';
    card.dataset.chapter = i;
    card.setAttribute('role', 'button');
    card.tabIndex = 0;
    if (r.card) card.append(wrapNode(r.card, 'role-explorer-card-media'));
    if (r.name) {
      const cap = document.createElement('span');
      cap.className = 'role-explorer-card-label';
      cap.append(...stripInstrumentation(r.name.cloneNode(true)).childNodes);
      card.append(cap);
    }
    cardTrack.append(card);

    const pm = document.createElement('div');
    pm.className = 'role-explorer-panel-media';
    pm.dataset.chapter = i;
    pm.hidden = true;
    if (r.panel) pm.append(r.panel);
    else if (r.card) pm.append(stripInstrumentation(pictureOf(r.card).cloneNode(true)));
    r.extraMedia.forEach((m) => pm.append(m));
    pmedia.append(pm);

    const d = document.createElement('div');
    d.className = 'role-explorer-desc';
    d.dataset.chapter = i;
    d.hidden = true;
    d.append(...r.desc);
    summary.append(d);
  });

  const n = roles.length;
  const chipCtrl = document.createElement('div');
  chipCtrl.className = 'carousel-controls role-explorer-chips-controls';
  const prev = arrow('left', 'Previous');
  const next = arrow('right', 'Next');
  const chipDots = progress(Math.max(1, n - 1), Math.max(1, n - 4));
  chipCtrl.append(prev, next, chipDots);
  const cardCtrl = document.createElement('div');
  cardCtrl.className = 'carousel-controls role-explorer-cards-controls';
  const cardList = progress(Math.max(1, n - 1), Math.max(1, n - 3));
  cardCtrl.append(cardList);
  listing.append(chips, chipCtrl, cards, cardCtrl);

  block.replaceChildren(bg, head, listing, explore);

  // ---- desktop chips slider: one chip per step, 0.5 s ----
  const chipEls = [...track.children];
  const dots = [...chipDots.children];
  const max = dots.length - 1;
  let index = 0;
  const go = (k) => {
    index = Math.max(0, Math.min(k, max));
    const x = chipEls[index] ? chipEls[index].offsetLeft - chipEls[0].offsetLeft : 0;
    track.style.transform = `translate3d(${-x}px, 0, 0)`;
    dots.forEach((dot, m) => dot.classList.toggle('active', m === index));
    prev.disabled = index === 0;
    next.disabled = index >= max;
  };
  prev.disabled = true;
  next.disabled = max <= 0;
  prev.addEventListener('click', () => go(index - 1));
  next.addEventListener('click', () => go(index + 1));

  // ---- mobile cards: native scroll, the progress follows it ----
  let cardDots = [...cardList.children];
  const buildDots = (wide) => {
    const fresh = progress(Math.max(1, wide ? n - 3 : n - 1), Math.max(1, wide ? n - 5 : n - 3));
    cardList.replaceChildren(...fresh.children);
    cardDots = [...cardList.children];
  };
  const wideMq = window.matchMedia('(min-width: 992px)');
  if (wideMq.matches) buildDots(true);
  wideMq.addEventListener('change', (e) => buildDots(e.matches));
  cardTrack.addEventListener('scroll', () => {
    const els = cardTrack.children;
    if (els.length < 2) return;
    const pitch = els[1].offsetLeft - els[0].offsetLeft;
    const end = cardTrack.scrollWidth - cardTrack.clientWidth;
    const i = cardTrack.scrollLeft >= end - 2 ? cardDots.length - 1
      : Math.min(cardDots.length - 1, Math.round(cardTrack.scrollLeft / pitch));
    cardDots.forEach((dot, m) => dot.classList.toggle('active', m === i));
  }, { passive: true });

  // ---- role panel ----
  const section = block.closest('.section') || block;
  const api = section.dataset.jobsApi || SRC;
  const category = section.dataset.jobCategory || '';
  let opener = null;
  const show = (i) => {
    [...pmedia.children, ...summary.children].forEach((el) => {
      el.hidden = el.dataset.chapter !== String(i);
    });
  };
  const doClose = () => {
    section.classList.remove('is-open');
    document.body.classList.remove('role-explorer-scroll-lock');
    track.querySelectorAll('.is-hidden-pill').forEach((c) => c.classList.remove('is-hidden-pill'));
    panel.hidden = true;
    jobs.replaceChildren();
    if (opener) opener.focus();
  };
  const loadJobs = (chapter) => {
    const q = `chapter=${encodeURIComponent(chapter)}&JobCategoryName=${encodeURIComponent(category)}`;
    fetch(`${api}/api/v1/alljobs?${q}`).then((r) => r.json()).then((res) => {
      if (res.status !== 'success' || !Array.isArray(res.data)
        || pillTxt.textContent !== chapter) return;
      noJobs.hidden = res.data.length > 0;
      res.data.forEach((job) => {
        const a = document.createElement('a');
        a.className = 'role-explorer-job';
        a.href = `${SRC}/search-and-apply/${encodeURIComponent(job.reqid)}`;
        const t = document.createElement('strong');
        t.textContent = job.title;
        const loc = document.createElement('span');
        loc.textContent = [job.city || job.state, job.country].filter(Boolean).join(', ');
        a.append(t, loc);
        jobs.append(a);
      });
    }).catch(() => {});
  };
  const open = (i, from) => {
    opener = from;
    pillTxt.textContent = names[i];
    pname.textContent = names[i];
    show(i);
    jobs.replaceChildren();
    noJobs.hidden = true;
    panel.hidden = false;
    section.classList.add('is-open');
    const mobile = window.matchMedia('(width < 992px)').matches;
    document.body.classList.toggle('role-explorer-scroll-lock', mobile);
    if (!mobile && from.classList.contains('role-explorer-chip')) from.classList.add('is-hidden-pill');
    loadJobs(names[i]);
    (mobile ? close : pill).focus();
  };
  block.querySelectorAll('.role-explorer-chip, .role-explorer-card').forEach((el) => {
    el.addEventListener('click', () => open(Number(el.dataset.chapter), el));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open(Number(el.dataset.chapter), el);
      }
    });
  });
  [pill, close].forEach((b) => b.addEventListener('click', doClose));
  panel.addEventListener('click', (e) => {
    if (e.target === panel) doClose();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) doClose();
  });
}
