/**
 * image-band — full-width image strip of fixed height between sections (source
 * home "diversity group" band). Schema: stardust/eds-schema/index.json (image-band).
 * Decode tier: template-slotted.
 *
 * Authoring: image(s) — the first is the desktop image, an optional second one the
 * mobile (below 992px) art direction. Section style `flush, full-bleed`.
 */

const isMedia = (n) => n.matches('picture, img')
  || (n.matches('p') && !!n.querySelector('picture, img') && !n.textContent.trim());

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  if (node) w.append(node);
  return w;
}

export default function decorate(block) {
  if (block.querySelector('.image-band-figure')) return; // EW9 re-entrant
  const nodes = [...block.querySelectorAll(':scope > div > div')].flatMap((c) => [...c.children]);
  const media = nodes.filter(isMedia);
  const rest = nodes.filter((n) => !media.includes(n));
  const fig = wrapNode(null, 'image-band-figure');
  if (media[0]) fig.append(wrapNode(media[0], media[1] ? 'media-desktop' : 'media-all'));
  if (media[1]) fig.append(wrapNode(media[1], 'media-mobile'));
  media.slice(2).forEach((m) => fig.append(m));
  const out = [fig];
  if (rest.length) {
    // leftovers pass: anything else authored stays visible as a caption
    const cap = wrapNode(null, 'image-band-caption');
    cap.append(...rest);
    out.push(cap);
  }
  block.replaceChildren(...out);
}
