/**
 * quote-split — a section heading with a quotation and its attribution beside a
 * tall portrait image (source ivc row, "Message from our chairman"; working-with-us).
 * Schema: stardust/eds-schema/working-with-us.json (section 2, `.wwu-chair`).
 * Decode tier: template-slotted. At >= 992px the image sits left, the text right.
 *
 * Authoring (classified by content, any row/cell layout):
 *   - heading (<h2>)
 *   - quote: the first text paragraph after the heading
 *   - attribution: any further text paragraph(s)
 *   - image(s): the first is the desktop image, an optional second one the mobile
 *     (below 768px) art direction
 */

const HEADING = 'h1, h2, h3, h4, h5, h6';
const text = (el) => (el ? el.textContent.trim() : '');
const isMedia = (n) => n.matches('picture, img')
  || (n.matches('p') && !!n.querySelector('picture, img') && !text(n));

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  if (node) w.append(node);
  return w;
}

function collectNodes(block) {
  const out = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    const kids = [...cell.children];
    if (kids.length) out.push(...kids);
    else if (text(cell)) {
      // HARNESS-ONLY fallback (EW5): wrap the existing text nodes, never copy text
      const p = document.createElement('p');
      p.append(...cell.childNodes);
      out.push(p);
    }
  });
  return out;
}

export default function decorate(block) {
  if (block.querySelector('.quote-split-row')) return; // EW9 re-entrant
  const nodes = collectNodes(block);
  const media = nodes.filter(isMedia);
  const rest = nodes.filter((n) => !media.includes(n));
  const heading = rest.find((n) => n.matches(HEADING));
  const texts = rest.filter((n) => n !== heading);

  const textCol = wrapNode(null, 'quote-split-text');
  if (heading) textCol.append(wrapNode(heading, 'quote-split-heading'));
  if (texts[0]) textCol.append(wrapNode(texts[0], 'quote-split-quote'));
  if (texts.length > 1) {
    textCol.append(wrapNode(null, 'quote-split-cite'));
    textCol.lastChild.append(...texts.slice(1));
  }
  const mediaCol = wrapNode(null, 'quote-split-media');
  if (media[0]) mediaCol.append(wrapNode(media[0], media[1] ? 'media-desktop' : 'media-all'));
  if (media[1]) mediaCol.append(wrapNode(media[1], 'media-mobile'));
  media.slice(2).forEach((m) => mediaCol.append(m));

  const row = wrapNode(null, 'quote-split-row');
  row.append(textCol, mediaCol);
  block.replaceChildren(row);
}
