/**
 * footer — link columns, social links, logo + copyright, from /footer.
 * Contract: design/components/footer.json
 */
import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

const SOCIAL = ['facebook', 'twitter', 'linkedin', 'instagram'];
const SITE_HOSTS = ['emiratesgroupcareers.com'];

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  node.append(...children);
  return node;
}

function sectionContent(section) {
  if (!section) return [];
  const wrapper = section.querySelector('.default-content-wrapper') || section;
  return [...wrapper.children];
}

/** moves the link's own text nodes into a visually-hidden span (icon-only links) */
function hideLabel(a) {
  const label = el('span', { class: 'visually-hidden' });
  [...a.childNodes].filter((n) => n.nodeType === Node.TEXT_NODE).forEach((n) => label.append(n));
  a.append(label);
}

/** inlines a code-owned /icons/<name>.svg (decorative) at the start of the link */
async function inlineIcon(a, name) {
  try {
    const resp = await fetch(`${window.hlx.codeBasePath}/icons/${name}.svg`);
    if (!resp.ok) return;
    const doc = new DOMParser().parseFromString(await resp.text(), 'image/svg+xml');
    const svg = document.importNode(doc.documentElement, true);
    svg.setAttribute('aria-hidden', 'true');
    a.prepend(svg);
  } catch {
    // decorative only
  }
}

function divider() {
  return el('div', { class: 'footer-divider', 'aria-hidden': 'true' }, el('hr'));
}

function socialName(a) {
  try {
    const host = new URL(a.href).hostname;
    return SOCIAL.find((n) => host.includes(n)) || (host.includes('x.com') ? 'twitter' : null);
  } catch {
    return null;
  }
}

function isSocialList(node) {
  if (node.tagName !== 'UL') return false;
  const links = [...node.querySelectorAll('a')];
  return links.length > 0 && links.every((a) => socialName(a));
}

/** delivered `<li><p><a></p>` → `<li><a>` (#98) */
function unwrapListLinks(list) {
  list.querySelectorAll('li > p').forEach((p) => {
    if (p.querySelector('a')) p.replaceWith(...p.childNodes);
  });
}

function decorateExternal(scope) {
  scope.querySelectorAll('a[href]').forEach((a) => {
    let url;
    try {
      url = new URL(a.href);
    } catch {
      return;
    }
    if (url.origin === window.location.origin || !/^https?:$/.test(url.protocol)) return;
    // the source site's own pages not (yet) migrated stay same-window, unmarked
    if (SITE_HOSTS.some((h) => url.hostname === h || url.hostname.endsWith(`.${h}`))) return;
    a.target = '_blank';
    a.rel = 'noopener';
    if (socialName(a)) return;
    a.title = 'opens in a new window';
    a.classList.add('ext');
    a.append(' ', el('i', { class: 'icon icon-external external-icon', 'aria-hidden': 'true' }));
  });
}

/**
 * Builds one link column; every list after the first is preceded by a mobile-only divider.
 * @param {Element[]} nodes authored nodes of the column's section
 * @param {boolean} leadingDivider whether the column opens with a mobile divider
 */
function buildColumn(nodes, leadingDivider) {
  const col = el('div', { class: 'footer-col' });
  const links = el('div', { class: 'footer-links' });
  const social = el('div', { class: 'social' });
  let lists = 0;
  if (leadingDivider) links.append(divider());
  nodes.forEach((node) => {
    if (isSocialList(node)) {
      node.querySelectorAll('a').forEach((a) => {
        hideLabel(a);
        inlineIcon(a, `social-${socialName(a)}`);
      });
      social.append(node);
      return;
    }
    if (node.tagName === 'UL') {
      unwrapListLinks(node);
      if (lists > 0) links.append(divider());
      lists += 1;
    }
    links.append(node);
  });
  col.append(links);
  if (social.children.length) col.append(social);
  return col;
}

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  if (block.querySelector('.site-footer')) return;
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);
  if (!fragment) return;
  const sections = [...fragment.querySelectorAll(':scope > .section')]
    .filter((s) => s.querySelector('.default-content-wrapper'));
  // the last section is the logo + copyright band; the ones before it are the link columns
  const bottom = sections.length > 1 ? sections.pop() : null;

  const cols = el('div', { class: 'footer-cols' });
  sections.forEach((section, i) => cols.append(buildColumn(sectionContent(section), i === 1)));

  const logoBand = el('div', { class: 'footer-logo' });
  const mark = el('div', { class: 'footer-mark' });
  const copy = el('div', { class: 'copyrights' });
  sectionContent(bottom).forEach((node) => {
    if (!mark.children.length && node.querySelector('a')) {
      // authored as the :egc-logo: icon inside the home link
      mark.append(node);
    } else {
      copy.append(node);
    }
  });
  logoBand.append(mark, copy);

  decorateExternal(cols);
  const footer = el('div', { class: 'site-footer' }, el('div', { class: 'container' }, cols, logoBand));
  block.textContent = '';
  block.append(footer);
}
