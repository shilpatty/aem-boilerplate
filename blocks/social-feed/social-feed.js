/**
 * social-feed — heading + a horizontal strip of social posts (profile line, image,
 * clamped caption, whole card links to the post) with arrows and a segmented
 * progress bar (source h_insta "Life at Emirates" Instagram strip, kept as a
 * static snapshot — stardust/dynamic-features.md #6).
 * Schema: stardust/eds-schema/index.json (section "insta").
 * Decode tier: reconstructive (one row per post).
 *
 * Authoring rows (classified by content):
 *   - head (no image): <h2> (bold marks the emphasised part) + intro paragraph(s)
 *   - profile (image, no link): avatar image | name paragraph, followers paragraph
 *   - post (image + link): image | caption paragraph(s), then a paragraph holding the
 *     post link (a /reel/ link adds the play glyph)
 *
 * Behaviour (live, observed): one post per arrow click (track translate .5 s), the
 * progress segment follows, arrows disabled at the ends; swipe below 992px.
 *
 * @ew-exempt post link — its text (the post URL) is config; the link is the card's
 *   invisible overlay. Profile line on posts 2…n — presentational copies of the
 *   authored profile row (instrumentation stripped).
 */

const HEADING = 'h1, h2, h3, h4, h5, h6';
const text = (el) => (el ? el.textContent.trim() : '');
const isMedia = (n) => n.matches('picture, img')
  || (n.matches('p') && !!n.querySelector('picture, img') && !text(n));
const isLink = (n) => n.matches('p') && !!n.querySelector('a[href]');

function wrapNode(node, className, tag = 'div') {
  const w = document.createElement(tag);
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
  el.removeAttribute('data-image-index');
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

function buildProfile(nodes) {
  const media = nodes.filter(isMedia);
  const rest = nodes.filter((n) => !media.includes(n));
  const prof = wrapNode(null, 'social-feed-profile');
  prof.append(wrapNode(null, 'social-feed-avatar'));
  prof.lastChild.append(...media);
  const who = wrapNode(null, 'social-feed-who');
  if (rest[0]) who.append(wrapNode(rest[0], 'social-feed-name'));
  if (rest.length > 1) {
    const f = wrapNode(null, 'social-feed-followers');
    f.append(...rest.slice(1));
    who.append(f);
  }
  prof.append(who);
  return prof;
}

function buildPost(nodes) {
  const media = nodes.filter(isMedia);
  const links = nodes.filter((n) => !media.includes(n) && isLink(n));
  const caption = nodes.filter((n) => !media.includes(n) && !links.includes(n));
  const li = wrapNode(null, 'social-feed-post', 'li');
  const fig = document.createElement('figure');
  const m = wrapNode(null, 'social-feed-media');
  m.append(...media);
  const href = links.length ? links[0].querySelector('a[href]').href : '';
  if (/\/reel\//.test(href)) {
    // decorative play glyph, as on the source (an empty, unfocusable button)
    const play = document.createElement('button');
    play.type = 'button';
    play.className = 'social-feed-play';
    play.tabIndex = -1;
    play.setAttribute('aria-hidden', 'true');
    m.append(play);
  }
  fig.append(m);
  if (caption.length) {
    const cap = wrapNode(null, 'social-feed-caption', 'figcaption');
    cap.append(...caption);
    fig.append(cap);
  }
  li.append(fig);
  if (links.length) {
    links.forEach((p) => p.querySelectorAll('a[href]').forEach((a) => {
      a.target = '_blank';
      a.rel = 'noopener';
      a.setAttribute('aria-label', 'Instagram post');
    }));
    const l = wrapNode(null, 'social-feed-link');
    l.append(...links);
    li.append(l);
  }
  return li;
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

function setup(viewport, track, controls) {
  const posts = [...track.children];
  const prev = controls.querySelector('.arrow-left');
  const next = controls.querySelector('.arrow-right');
  const dots = [...controls.querySelectorAll('.carousel-progress li')];
  let index = 0;
  const pitch = () => (posts.length > 1 ? posts[1].offsetLeft - posts[0].offsetLeft : 0);
  const go = (i) => {
    const step = pitch();
    const visible = step > 0 ? Math.max(1, Math.floor(viewport.clientWidth / step)) : 1;
    const max = Math.max(0, posts.length - visible);
    index = Math.max(0, Math.min(i, max));
    track.style.transform = index ? `translate3d(${-index * step}px, 0, 0)` : '';
    dots.forEach((d, n) => d.classList.toggle('active', n === index));
    prev.disabled = index === 0;
    next.disabled = index >= max;
  };
  prev.addEventListener('click', () => go(index - 1));
  next.addEventListener('click', () => go(index + 1));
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
  if (block.querySelector('.social-feed-track')) return; // EW9 re-entrant
  const head = [];
  const posts = [];
  let profile = null;
  [...block.children].forEach((row) => {
    const nodes = [...row.children].flatMap(cellNodes);
    if (!nodes.some(isMedia)) head.push(...nodes);
    else if (nodes.some(isLink)) posts.push(buildPost(nodes));
    else if (!profile) profile = buildProfile(nodes);
    else posts.push(buildPost(nodes));
  });
  if (profile) {
    posts.forEach((li, n) => {
      li.prepend(n === 0 ? profile : stripInstrumentation(profile.cloneNode(true)));
    });
  }
  const out = [];
  if (head.length) {
    const h = wrapNode(null, 'social-feed-head');
    const heading = head.find((n) => n.matches(HEADING));
    if (heading) h.append(wrapNode(heading, 'social-feed-heading'));
    const intro = head.filter((n) => n !== heading);
    if (intro.length) {
      h.append(wrapNode(null, 'social-feed-intro'));
      h.lastChild.append(...intro);
    }
    out.push(h);
  }
  const viewport = wrapNode(null, 'social-feed-viewport');
  const track = wrapNode(null, 'social-feed-track', 'ul');
  track.append(...posts);
  viewport.append(track);
  const controls = wrapNode(null, 'carousel-controls social-feed-controls');
  const progress = document.createElement('ul');
  progress.className = 'carousel-progress';
  progress.setAttribute('aria-hidden', 'true');
  progress.append(...posts.map(() => document.createElement('li')));
  controls.append(arrow('left', 'Previous'), arrow('right', 'Next'), progress);
  out.push(viewport, controls);
  block.replaceChildren(...out);
  setup(viewport, track, controls);
}
