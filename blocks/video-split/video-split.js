/**
 * video-split — two-column row: heading + text on one side, an image with a
 * play button opening a video on the other (source full-faq ivc row, "Our people").
 * Schema: stardust/eds-schema/airline-airport-operations.json (section "ao-people").
 * Decode tier: template-slotted.
 *
 * Authoring (classified by content, any row/cell layout):
 *   - heading (<h2>) and text paragraphs
 *   - image(s): the first is the desktop image; an optional second one is the
 *     mobile (below 768px) art direction
 *   - video: a paragraph holding the video link (YouTube, Vimeo or .mp4)
 *   - CTA: any other paragraph holding a link
 *
 * @variants block class: media-left, contained, link-more (default media right, bleeding below
 *   768px); link-more = text-link CTA with a chevron, image kept at its 550px module size
 *   (home "Opportunities for UAE Nationals")
 * @ew-exempt video source link — the play button's link text (the URL) is config,
 *   visually replaced by the play glyph
 */

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

const VIDEO = /youtube\.com|youtu\.be|vimeo\.com|\.mp4(\?|$)/i;
const HEADING = 'h1, h2, h3, h4, h5, h6';
const isMedia = (n) => n.matches('picture, img')
  || (n.matches('p') && !!n.querySelector('picture, img') && !n.textContent.trim());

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

export default function decorate(block) {
  if (block.querySelector('.video-split-row')) return; // EW9 re-entrant
  const nodes = collectNodes(block);
  const media = nodes.filter(isMedia);
  const videoP = nodes.find((n) => !media.includes(n) && n.querySelector('a[href]')
    && VIDEO.test(n.querySelector('a[href]').href));
  const heading = nodes.find((n) => n.matches(HEADING));
  const ctas = nodes.filter((n) => n !== videoP && !media.includes(n)
    && n.matches('p') && n.querySelector('a'));
  const body = nodes.filter((n) => n !== videoP && n !== heading
    && !media.includes(n) && !ctas.includes(n));

  const row = document.createElement('div');
  row.className = 'video-split-row';
  const text = document.createElement('div');
  text.className = 'video-split-text';
  if (heading) text.append(wrapNode(heading, 'video-split-title'));
  if (body.length) {
    const b = document.createElement('div');
    b.className = 'video-split-body';
    b.append(...body);
    text.append(b);
  }
  if (ctas.length && block.classList.contains('link-more')) {
    ctas.forEach((p) => p.querySelectorAll('a').forEach((link) => {
      const i = document.createElement('i');
      i.className = 'icon icon-chevron-right';
      i.setAttribute('aria-hidden', 'true');
      link.append(i);
    }));
  }
  if (ctas.length) {
    const a = document.createElement('div');
    a.className = 'video-split-actions';
    a.append(...ctas);
    text.append(a);
  }

  const side = document.createElement('div');
  side.className = 'video-split-media';
  const fig = document.createElement('div');
  fig.className = 'video-split-figure';
  if (media[0]) fig.append(wrapNode(media[0], media[1] ? 'media-desktop' : 'media-all'));
  if (media[1]) fig.append(wrapNode(media[1], 'media-mobile'));
  media.slice(2).forEach((m) => fig.append(m));
  if (videoP) {
    const link = videoP.querySelector('a[href]');
    link.target = '_blank';
    link.rel = 'noopener';
    link.setAttribute('aria-label', `Play video${heading ? `: ${heading.textContent.trim()}` : ''}`);
    link.removeAttribute('title');
    fig.append(wrapNode(videoP, 'video-split-play'));
  }
  side.append(fig);
  row.append(text, side);
  block.replaceChildren(row);
}
