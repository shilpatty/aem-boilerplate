/**
 * video-feature — full-bleed image band with a quote, a name line and a play
 * button opening the video (source video_comp__dlts, thumbless variant).
 * Schema: stardust/eds-schema/airline-airport-operations.json (section "ao-video").
 * Decode tier: template-slotted. Use with Section Metadata `style | flush, full-bleed`.
 *
 * Authoring (classified by content, any row/cell layout):
 *   - image(s): the first is the desktop background; an optional second one is
 *     the mobile (below 768px) art direction
 *   - quote: the first text paragraph (or heading)
 *   - name / caption: any further text paragraph
 *   - video: a paragraph holding the video link (YouTube, Vimeo or .mp4)
 *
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
  if (block.querySelector('.video-feature-inner')) return; // EW9 re-entrant
  const nodes = collectNodes(block);
  const media = nodes.filter(isMedia);
  const videoP = nodes.find((n) => !media.includes(n) && n.querySelector('a[href]')
    && VIDEO.test(n.querySelector('a[href]').href));
  const ctas = nodes.filter((n) => n !== videoP && !media.includes(n)
    && n.matches('p') && n.querySelector('a'));
  const texts = nodes.filter((n) => n !== videoP && !media.includes(n) && !ctas.includes(n));
  const quote = texts[0];
  const rest = texts.slice(1);

  const bg = document.createElement('div');
  bg.className = 'video-feature-media';
  if (media[0]) bg.append(wrapNode(media[0], media[1] ? 'media-desktop' : 'media-all'));
  if (media[1]) bg.append(wrapNode(media[1], 'media-mobile'));
  media.slice(2).forEach((m) => bg.append(m));

  const inner = document.createElement('div');
  inner.className = 'video-feature-inner';
  const thumb = document.createElement('div');
  thumb.className = 'video-feature-thumb';
  const content = document.createElement('div');
  content.className = 'video-feature-content';
  if (quote) content.append(wrapNode(quote, 'video-feature-quote'));
  if (rest.length) {
    const name = document.createElement('div');
    name.className = 'video-feature-name';
    name.append(...rest);
    content.append(name);
  }
  if (ctas.length) {
    const act = document.createElement('div');
    act.className = 'video-feature-actions';
    act.append(...ctas);
    content.append(act);
  }
  if (videoP) {
    const link = videoP.querySelector('a[href]');
    link.target = '_blank';
    link.rel = 'noopener';
    link.setAttribute('aria-label', `Play video${quote ? `: ${quote.textContent.trim()}` : ''}`);
    link.removeAttribute('title');
    content.append(wrapNode(videoP, 'video-feature-play'));
  }
  inner.append(thumb, content);
  block.replaceChildren(bg, inner);
}
