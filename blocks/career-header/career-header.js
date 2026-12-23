/**
 * career-header — image + eyebrow / headline / CTA head of a career page
 * (source cc-header). Schema: stardust/eds-schema/airline-airport-operations.json
 * (section "career-head"). Decode tier: template-slotted.
 *
 * Authoring (classified by content, any row/cell layout):
 *   - image(s): the first is the desktop image; an optional second one is the
 *     mobile (below 768px) art direction
 *   - eyebrow: a short paragraph before the headline
 *   - headline: the page's <h1>
 *   - body: any further paragraph after the headline
 *   - CTA: a paragraph holding a link (bold = primary button)
 */

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

const HEADING = 'h1, h2, h3, h4, h5, h6';
const isMedia = (n) => n.matches('picture, img')
  || (n.matches('p') && n.querySelector('picture, img') && !n.textContent.trim());

// collect the authored elements of every cell (DA may flatten rows into one cell)
function collectNodes(block) {
  const out = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    let kids = [...cell.children];
    // #104 — wrapTextNodes may fold a media-led cell into ONE <p>: expand it back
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
  if (block.querySelector('.career-header-body')) return; // EW9 re-entrant
  const nodes = collectNodes(block);
  const media = nodes.filter(isMedia);
  const heading = nodes.find((n) => n.matches(HEADING));
  const ctas = nodes.filter((n) => !media.includes(n) && n.matches('p') && n.querySelector('a'));
  const texts = nodes.filter((n) => !media.includes(n) && !ctas.includes(n) && n !== heading);
  const hIdx = heading ? nodes.indexOf(heading) : -1;
  const eyebrow = texts.filter((n) => hIdx < 0 || nodes.indexOf(n) < hIdx);
  const body = texts.filter((n) => !eyebrow.includes(n));

  const wrap = document.createElement('div');
  wrap.className = 'career-header-body';

  if (media.length) {
    const fig = document.createElement('div');
    fig.className = 'career-header-media';
    fig.append(wrapNode(media[0], media.length > 1 ? 'media-desktop' : 'media-all'));
    if (media[1]) fig.append(wrapNode(media[1], 'media-mobile'));
    media.slice(2).forEach((m) => fig.append(m));
    wrap.append(fig);
  }

  const content = document.createElement('div');
  content.className = 'career-header-content';
  if (eyebrow.length) {
    const e = document.createElement('div');
    e.className = 'career-header-eyebrow';
    e.append(...eyebrow);
    content.append(e);
  }
  if (heading) content.append(wrapNode(heading, 'career-header-title'));
  if (body.length) {
    const b = document.createElement('div');
    b.className = 'career-header-text';
    b.append(...body);
    content.append(b);
  }
  if (ctas.length) {
    const a = document.createElement('div');
    a.className = 'career-header-action';
    a.append(...ctas);
    content.append(a);
  }
  wrap.append(content);
  block.replaceChildren(wrap);
}
