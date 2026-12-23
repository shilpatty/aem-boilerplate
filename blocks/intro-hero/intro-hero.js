/**
 * intro-hero — centred page intro: title, spaced eyebrow line, short paragraph,
 * an optional search box and a wide banner image (source home_top_bjx "Discover a
 * world of opportunities"; reused by living-in-dubai). Schema:
 * stardust/eds-schema/index.json (section 1). Decode tier: template-slotted.
 *
 * Authoring (classified by content, any row/cell layout):
 *   - heading (<h1>)
 *   - eyebrow: the first text paragraph after the heading ("BUILD YOUR FUTURE WITH US")
 *   - text paragraph(s)
 *   - search: a paragraph holding ONE link whose URL ends in an empty query
 *     parameter (".../search-and-apply/?title=") — becomes a GET search form posting
 *     that parameter to the link URL; the link text is the box's placeholder
 *   - image(s): the first is the desktop image, an optional second one the mobile
 *     (below 768px) art direction
 *
 * @variants block class: collage — living-in-dubai home_top_bjx / h-gallery: no search;
 *   the row holding the video link (YouTube) gives the video band — its image is the
 *   poster, the link the play control, its other nodes the intro text — inside a
 *   five-column image collage (every media-only row, one column per cell, left first).
 *   At >= 992px the collage pins for one viewport of scroll while the side columns
 *   slide out, the band's clip-path opens to full bleed and the play control fades in
 *   (live GSAP ScrollTrigger: pin, scrub 1); the intro text fades out and the title
 *   stretches. Additive: index is unaffected.
 *
 * @ew-exempt search placeholder — derived copy of the authored link text (the
 *   authored paragraph stays in the DOM as the input's visually-hidden label)
 * @ew-exempt video source link (collage) — the play control's link text (the URL)
 *   is config, visually replaced by the play glyph
 */

const HEADING = 'h1, h2, h3, h4, h5, h6';
const isMedia = (n) => n.matches('picture, img')
  || (n.matches('p') && !!n.querySelector('picture, img') && !n.textContent.trim());

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  if (node) w.append(node);
  return w;
}

function collectNodes(block) {
  const out = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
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

function searchParam(p) {
  if (!p.matches('p')) return null;
  const links = p.querySelectorAll('a[href]');
  if (links.length !== 1) return null;
  try {
    const url = new URL(links[0].href, window.location.href);
    const empty = [...url.searchParams.entries()].find(([, v]) => v === '');
    return empty ? { url, name: empty[0], link: links[0] } : null;
  } catch (e) {
    return null;
  }
}

const SEARCH_SVG = '<svg width="20" height="20" viewBox="0 0 30 30" aria-hidden="true" focusable="false">'
  + '<path fill="#444" stroke="#444" stroke-width=".5" d="M13 3C7.49 3 3 7.49 3 13s4.49 10 10 10c2.4 0 '
  + '4.6-.85 6.32-2.26l5.97 5.97a1 1 0 1 0 1.42-1.42l-5.97-5.97A9.95 9.95 0 0 0 23 13c0-5.51-4.49-10-10-'
  + '10zm0 2c4.43 0 8 3.57 8 8s-3.57 8-8 8-8-3.57-8-8 3.57-8 8-8z"/></svg>';

let uid = 0;
function buildSearch(p, info) {
  uid += 1;
  const id = `intro-hero-search-${uid}`;
  const form = document.createElement('form');
  form.className = 'intro-hero-search';
  form.method = 'get';
  form.setAttribute('role', 'search');
  const action = new URL(info.url.href);
  action.searchParams.delete(info.name);
  form.action = action.href;
  const label = document.createElement('label');
  label.className = 'intro-hero-search-label';
  label.htmlFor = id;
  label.append(p);
  const box = wrapNode(null, 'intro-hero-search-box');
  const input = document.createElement('input');
  input.type = 'text';
  input.id = id;
  input.name = info.name;
  input.maxLength = 200;
  input.autocomplete = 'off';
  input.placeholder = info.link.textContent.trim();
  const button = document.createElement('button');
  button.type = 'submit';
  button.setAttribute('aria-label', 'Search');
  button.innerHTML = SEARCH_SVG;
  box.append(input, button);
  form.append(label, box);
  // the link's URL is now the form's action: unwrap the anchor (EW6), its <p> is the label
  info.link.replaceWith(...info.link.childNodes);
  return form;
}

/* ---------- variant: collage ---------- */
const VIDEO = /youtube\.com|youtu\.be|vimeo\.com|\.mp4(\?|$)/i;
const videoLink = (n) => {
  const a = n.matches('p') ? n.querySelector('a[href]') : null;
  return a && VIDEO.test(a.href) ? a : null;
};

function cellKids(cell) {
  let kids = [...cell.children];
  if (kids.length === 1 && kids[0].tagName === 'P' && kids[0].children.length
    && kids[0].querySelector('picture, img') && kids[0].textContent.trim()) {
    kids = [...kids[0].children];
  }
  if (!kids.length && cell.textContent.trim()) {
    // HARNESS-ONLY fallback (EW5): wrap the existing text nodes, never copy text
    const p = document.createElement('p');
    p.append(...cell.childNodes);
    kids = [p];
  }
  return kids;
}

function embedUrl(href) {
  try {
    const url = new URL(href);
    let id = '';
    if (/youtu\.be$/.test(url.hostname)) id = url.pathname.slice(1);
    else if (/youtube\.com$/.test(url.hostname)) {
      id = url.searchParams.get('v') || url.pathname.split('/').pop();
    }
    return id ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` : '';
  } catch (e) {
    return '';
  }
}

const clamp = (v) => Math.min(1, Math.max(0, v));
const p1 = (u) => 1 - (1 - u) * (1 - u); // power1.out
const expo = (u) => (u >= 1 ? 1 : 1 - 2 ** (-10 * u)); // scrub 1 s catch-up

function animateCollage(block) {
  const mq = window.matchMedia('(width >= 992px)');
  const pin = block.querySelector('.intro-hero-pin');
  const gal = block.querySelector('.intro-hero-gal');
  const overlay = block.querySelector('.intro-hero-overlay');
  const content = block.querySelector('.intro-hero-video-content');
  const lefts = block.querySelectorAll('.intro-hero-col-left');
  const rights = block.querySelectorAll('.intro-hero-col-right');
  const top = block.querySelector('.intro-hero-text');
  const title = block.querySelector('.intro-hero-title');
  if (!pin || !gal || !overlay || !content || !top) return;
  const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
  const clipStart = () => {
    if (window.matchMedia('(height <= 700px)').matches) return 12;
    return window.innerWidth <= 1200 ? 39 : 21;
  };
  const fresh = () => ({
    cur: 0, from: 0, to: 0, t0: 0,
  });
  const state = { a: fresh(), b: fresh() };
  let raf = 0;
  const render = () => {
    const t = state.a.cur * 0.75; // timeline 0.75 (opacity tweens: delay .25, duration .5)
    const ex = p1(clamp(t / 0.5));
    const fade = p1(clamp((t - 0.25) / 0.5));
    lefts.forEach((el) => {
      el.style.transform = `translate(${-342.7 * ex}%, 0)`;
      el.style.opacity = String(1 - fade);
    });
    rights.forEach((el) => {
      el.style.transform = `translate(${342.7 * ex}%, 0)`;
      el.style.opacity = String(1 - fade);
    });
    content.style.opacity = String(ex);
    content.style.transform = `translateY(${75 * (1 - ex)}px)`;
    const k = 1 - ex;
    overlay.style.clipPath = `inset(${100 * k}px ${34.27 * k}% ${clipStart() * k}% round 8px)`;
    const q = p1(state.b.cur);
    top.style.opacity = String(1 - q);
    if (title) title.style.transform = q ? `scaleX(${1 + 0.25 * q})` : '';
  };
  const reset = () => {
    [...lefts, ...rights, content, overlay, top, title, gal].forEach((el) => {
      if (el) el.removeAttribute('style');
    });
    gal.classList.remove('is-pinned', 'is-after');
  };
  const targets = () => {
    const vh = window.innerHeight;
    const start = docTop(pin);
    const y = window.scrollY;
    if (y >= start && y < start + vh) {
      gal.classList.add('is-pinned');
      gal.classList.remove('is-after');
      const r = pin.getBoundingClientRect();
      gal.style.left = `${r.left}px`;
      gal.style.width = `${r.width}px`;
    } else {
      gal.classList.remove('is-pinned');
      gal.classList.toggle('is-after', y >= start + vh);
      gal.style.left = '';
      gal.style.width = '';
    }
    const a = clamp((y - start) / vh);
    const s0 = docTop(top) - 0.1 * vh;
    const s1 = docTop(top) + top.offsetHeight;
    const b = clamp((y - s0) / (s1 - s0));
    return { a, b };
  };
  const tick = (now) => {
    let busy = false;
    Object.values(state).forEach((s) => {
      const u = clamp((now - s.t0) / 1000);
      s.cur = s.from + (s.to - s.from) * expo(u);
      if (u < 1) busy = true;
      else s.cur = s.to;
    });
    render();
    raf = busy ? requestAnimationFrame(tick) : 0;
  };
  const onScroll = () => {
    if (!mq.matches) return;
    const { a, b } = targets();
    const now = performance.now();
    [['a', a], ['b', b]].forEach(([key, v]) => {
      const s = state[key];
      if (v !== s.to) {
        s.from = s.cur;
        s.to = v;
        s.t0 = now;
      }
    });
    if (!raf) raf = requestAnimationFrame(tick);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => {
    if (!mq.matches) reset();
    else onScroll();
  });
  mq.addEventListener('change', () => {
    if (!mq.matches) reset();
    onScroll();
  });
  // the section is laid out after decoration: re-measure once the pin has a box
  if ('ResizeObserver' in window) new ResizeObserver(onScroll).observe(pin);
  onScroll();
}

function decorateCollage(block) {
  const textNodes = [];
  let poster = [];
  let videoP = null;
  const columns = [];
  [...block.children].forEach((row) => {
    const cells = [...row.children].map(cellKids);
    const flat = cells.flat();
    const vp = flat.find((n) => !isMedia(n) && videoLink(n));
    if (vp) {
      videoP = vp;
      poster = flat.filter(isMedia);
      textNodes.push(...flat.filter((n) => n !== vp && !isMedia(n)));
    } else if (flat.length && flat.every(isMedia)) {
      cells.filter((c) => c.length).forEach((c) => columns.push(c));
    } else {
      textNodes.push(...flat);
    }
  });
  const heading = textNodes.find((n) => n.matches(HEADING));
  const hIdx = heading ? textNodes.indexOf(heading) : -1;
  const eyebrow = textNodes.find((n, i) => n !== heading && n.matches('p') && i > hIdx);
  const body = textNodes.filter((n) => n !== heading && n !== eyebrow);

  const text = wrapNode(null, 'intro-hero-text');
  if (heading) text.append(wrapNode(heading, 'intro-hero-title'));
  if (eyebrow) text.append(wrapNode(eyebrow, 'intro-hero-eyebrow'));
  if (body.length) {
    const b = wrapNode(null, 'intro-hero-body');
    b.append(...body);
    text.append(b);
  }

  const gallery = document.createElement('aside');
  gallery.className = 'intro-hero-gallery';
  const pin = wrapNode(null, 'intro-hero-pin');
  const gal = wrapNode(null, 'intro-hero-gal');
  const overlay = wrapNode(null, 'intro-hero-overlay');
  const video = wrapNode(null, 'intro-hero-video');
  const media = wrapNode(null, 'intro-hero-video-media');
  media.append(...poster);
  const content = wrapNode(null, 'intro-hero-video-content');
  if (videoP) {
    const link = videoLink(videoP);
    link.setAttribute('aria-label', 'Play video');
    link.removeAttribute('title');
    const src = embedUrl(link.href);
    if (src) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        if (video.querySelector('iframe')) return;
        const f = document.createElement('iframe');
        f.src = src;
        f.allow = 'autoplay; encrypted-media; picture-in-picture';
        f.allowFullscreen = true;
        f.title = heading ? heading.textContent : 'Video';
        video.append(f);
      });
    } else {
      link.target = '_blank';
      link.rel = 'noopener';
    }
    content.append(wrapNode(videoP, 'intro-hero-play'));
  }
  video.append(media, content);
  overlay.append(video);
  gal.append(overlay);
  if (columns.length) {
    const inner = wrapNode(null, 'intro-hero-collage');
    const half = Math.ceil(columns.length / 2);
    columns.forEach((col, i) => {
      const side = i < half ? 'left' : 'right';
      const outer = i === 0 || i === columns.length - 1;
      const c = wrapNode(null, `intro-hero-col intro-hero-col-${side} intro-hero-col-${outer ? 'outer' : 'inner'}`);
      c.append(...col);
      if (i === half - 1) {
        inner.append(c, wrapNode(null, 'intro-hero-central'));
      } else inner.append(c);
    });
    gal.append(inner);
  }
  pin.append(gal);
  gallery.append(pin);
  block.replaceChildren(text, gallery);
  animateCollage(block);
}

export default function decorate(block) {
  if (block.querySelector('.intro-hero-text')) return; // EW9 re-entrant
  if (block.classList.contains('collage')) {
    decorateCollage(block);
    return;
  }
  const nodes = collectNodes(block);
  const media = nodes.filter(isMedia);
  const heading = nodes.find((n) => n.matches(HEADING));
  const searchP = nodes.find((n) => !media.includes(n) && searchParam(n));
  const rest = nodes.filter((n) => n !== heading && n !== searchP && !media.includes(n));
  const hIdx = heading ? nodes.indexOf(heading) : -1;
  const eyebrow = rest.find((n) => n.matches('p') && nodes.indexOf(n) > hIdx);
  const body = rest.filter((n) => n !== eyebrow);

  const text = wrapNode(null, 'intro-hero-text');
  if (heading) text.append(wrapNode(heading, 'intro-hero-title'));
  if (eyebrow) text.append(wrapNode(eyebrow, 'intro-hero-eyebrow'));
  if (body.length) {
    const b = wrapNode(null, 'intro-hero-body');
    b.append(...body);
    text.append(b);
  }
  const out = [text];
  const lower = wrapNode(null, 'intro-hero-lower');
  if (searchP) lower.append(buildSearch(searchP, searchParam(searchP)));
  if (media.length) {
    const fig = wrapNode(null, 'intro-hero-media');
    fig.append(wrapNode(media[0], media[1] ? 'media-desktop' : 'media-all'));
    if (media[1]) fig.append(wrapNode(media[1], 'media-mobile'));
    media.slice(2).forEach((m) => fig.append(m));
    lower.append(fig);
  }
  if (lower.children.length) out.push(lower);
  block.replaceChildren(...out);
}
