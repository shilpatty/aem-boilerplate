/**
 * criteria-split — heading + criteria lists beside a tall image (source
 * we-are-looking-for ivc row, "Who we are looking for"). Below 992px the heading
 * moves above the full-width image and the lists follow it.
 * Schema: stardust/eds-schema/cabin-crew.json (section 3, "cc-look").
 * Decode tier: template-slotted.
 *
 * Authoring (classified by content, any row/cell layout):
 *   - heading (<h2>)
 *   - body: paragraphs and lists, in authored order
 *   - image(s): the first is the desktop image; an optional second one is the
 *     mobile (below 992px) art direction
 */

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

const HEADING = 'h1, h2, h3, h4, h5, h6';
const isMedia = (n) => n.matches('picture, img')
  || (n.matches('p') && !!n.querySelector('picture, img') && !n.textContent.trim());

function collectNodes(block) {
  const out = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    let kids = [...cell.children];
    // #104 — expand a media-led cell folded into ONE <p> by wrapTextNodes
    const first = kids.length === 1 && kids[0].tagName === 'P' ? kids[0].firstElementChild : null;
    if (first && first.matches('picture, img') && kids[0].textContent.trim()) {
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
  if (block.querySelector('.criteria-split-row')) return; // EW9 re-entrant
  const nodes = collectNodes(block);
  const media = nodes.filter(isMedia);
  const heading = nodes.find((n) => n.matches(HEADING));
  const body = nodes.filter((n) => n !== heading && !media.includes(n));

  const row = document.createElement('div');
  row.className = 'criteria-split-row';
  if (heading) row.append(wrapNode(heading, 'criteria-split-title'));
  if (media.length) {
    const fig = document.createElement('div');
    fig.className = 'criteria-split-media';
    fig.append(wrapNode(media[0], media.length > 1 ? 'media-desktop' : 'media-all'));
    if (media[1]) fig.append(wrapNode(media[1], 'media-mobile'));
    media.slice(2).forEach((m) => fig.append(m));
    row.append(fig);
  }
  if (body.length) {
    const b = document.createElement('div');
    b.className = 'criteria-split-body';
    b.append(...body);
    row.append(b);
  }
  block.replaceChildren(row);
}
