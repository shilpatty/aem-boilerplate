/**
 * joinus-cta-band — centred closing call to action ("Ready to join our team?")
 * shared by every page (source joinus__comp). Schema:
 * stardust/eds-schema/airline-airport-operations.json (section "joinus").
 * Decode tier: template-slotted.
 *
 * Authoring (classified by content, any row/cell layout):
 *   - heading (<h2>; bold marks the emphasised part)
 *   - text paragraph(s)
 *   - CTA: a paragraph holding a link (bold = primary button); a band of only the CTA
 *     (working-with-us "See all our brands") sets the button 32px below the band top
 */

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

function collectNodes(block) {
  const out = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    const kids = [...cell.children];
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
  if (block.querySelector('.joinus-cta-band-inner')) return; // EW9 re-entrant
  const nodes = collectNodes(block);
  const heading = nodes.find((n) => n.matches('h1, h2, h3, h4, h5, h6'));
  const ctas = nodes.filter((n) => n.matches('p') && n.querySelector('a'));
  const body = nodes.filter((n) => n !== heading && !ctas.includes(n));

  const inner = document.createElement('div');
  inner.className = 'joinus-cta-band-inner';
  if (heading) inner.append(wrapNode(heading, 'joinus-cta-band-title'));
  if (body.length) {
    const b = document.createElement('div');
    b.className = 'joinus-cta-band-text';
    b.append(...body);
    inner.append(b);
  }
  if (ctas.length) {
    const a = document.createElement('div');
    a.className = 'joinus-cta-band-actions';
    a.append(...ctas);
    inner.append(a);
  }
  block.replaceChildren(inner);
}
