/**
 * header — site chrome (logo, menu + Careers panel, Login, hamburger, scroll state) from /nav.
 * Contract: design/components/header.json
 */
import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

// source breakpoint: the desktop menu starts at 992px
const isDesktop = window.matchMedia('(width >= 992px)');

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  node.append(...children);
  return node;
}

/** the authored children of a fragment section (default content), in order */
function sectionContent(section) {
  if (!section) return [];
  const wrapper = section.querySelector('.default-content-wrapper') || section;
  return [...wrapper.children];
}

/**
 * Normalizes the delivered list shape (#98): `<li><p><a></p>` → `<li><a>`; a submenu trigger
 * (`<li>Careers<ul>` or `<li><p>Careers</p><ul>`) moves into a focusable wrapper.
 * @param {HTMLUListElement} list the authored top-level list
 * @returns {Array<{trigger: Element, panel: Element}>} the submenu controls
 */
function decorateMenu(list) {
  const menus = [];
  [...list.children].forEach((li, i) => {
    const sub = li.querySelector(':scope > ul');
    if (!sub) {
      const p = li.querySelector(':scope > p');
      if (p && p.querySelector('a')) p.replaceWith(...p.childNodes);
      return;
    }
    const id = `nav-menu-${i}`;
    const trigger = el('a', {
      href: '#',
      class: 'menu-trigger',
      role: 'button',
      'aria-expanded': 'false',
      'aria-controls': id,
    });
    // move every node before the sub-list (the authored label) into the trigger
    while (li.firstChild && li.firstChild !== sub) {
      const node = li.firstChild;
      // formatting whitespace around the authored label would render as a gap
      if (node.nodeType === Node.TEXT_NODE && !node.textContent.trim()) node.remove();
      else if (node.tagName === 'P') {
        // the label's text nodes move into the trigger anchor (source: <a>Careers<i>)
        trigger.append(...node.childNodes);
        node.remove();
      } else trigger.append(node);
    }
    trigger.append(el('i', { class: 'icon icon-chevron-down', 'aria-hidden': 'true' }));
    sub.querySelectorAll(':scope > li > p').forEach((p) => {
      if (p.querySelector('a')) p.replaceWith(...p.childNodes);
    });
    const panel = el('div', { class: 'sub-menu', id });
    li.prepend(trigger);
    panel.append(sub);
    li.append(panel);
    li.classList.add('has-sub');
    menus.push({ trigger, panel });
  });
  return menus;
}

function setMenu({ trigger, panel }, open) {
  panel.classList.toggle('active', open);
  trigger.classList.toggle('active', open);
  trigger.setAttribute('aria-expanded', String(open));
}

/** Live header state machine (source scripts.js): flag on scroll, check every 150 ms in rAF. */
function watchScroll(header) {
  let scrolled = false;
  let lastY = 0;
  const check = () => {
    const y = window.scrollY;
    if (y < lastY && y > 300) {
      header.classList.remove('out');
      header.classList.add('sticky');
    } else if (y > 300) {
      header.classList.add('out');
    } else {
      header.classList.remove('sticky', 'out');
    }
    lastY = y;
    scrolled = false;
  };
  setInterval(() => {
    if (scrolled) requestAnimationFrame(check);
  }, 150);
  window.addEventListener('scroll', () => {
    scrolled = true;
  }, { passive: true });
}

/**
 * loads and decorates the header
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  if (block.querySelector('.site-header')) return;
  const navMeta = getMetadata('nav');
  const navPath = navMeta ? new URL(navMeta, window.location).pathname : '/nav';
  const fragment = await loadFragment(navPath);
  if (!fragment) return;
  const [brandSec, menuSec, toolsSec] = [...fragment.querySelectorAll(':scope > .section')]
    .filter((s) => s.querySelector('.default-content-wrapper'));

  const logo = el('div', { class: 'logo' });
  logo.append(...sectionContent(brandSec));
  const home = logo.querySelector('a');
  if (home) {
    const label = el('span', { class: 'visually-hidden' });
    [...home.childNodes]
      .filter((n) => n.nodeType === Node.TEXT_NODE)
      .forEach((n) => label.append(n));
    home.append(label);
    home.prepend(el('img', {
      class: 'logo-mark',
      src: `${window.hlx.codeBasePath}/icons/egc-logo.svg`,
      alt: '',
      width: '91',
      height: '46',
    }));
  }

  const burger = el(
    'button',
    {
      class: 'collapse-button',
      type: 'button',
      'aria-label': 'Menu',
      'aria-expanded': 'false',
      'aria-controls': 'nav-wrapper',
    },
    el('span'),
    el('span'),
    el('span'),
  );

  const menu = el('div', { class: 'nav-menu' });
  const menuNodes = sectionContent(menuSec);
  menu.append(...menuNodes);
  const list = menuNodes.find((n) => n.tagName === 'UL');
  const menus = list ? decorateMenu(list) : [];

  const tools = el('div', { class: 'nav-tools' });
  tools.append(...sectionContent(toolsSec));

  const wrapper = el('div', { class: 'nav-wrapper', id: 'nav-wrapper' }, menu, tools);
  const nav = el('nav', { class: 'global-nav' }, logo, burger, wrapper);
  const header = el('div', { class: 'site-header' }, el('div', { class: 'container' }, nav));

  block.textContent = '';
  block.append(header);

  // Careers panel: click / Enter / Space toggles; outside click and Escape close
  menus.forEach((m) => {
    const toggle = (e) => {
      e.preventDefault();
      const open = !m.panel.classList.contains('active');
      menus.forEach((o) => setMenu(o, false));
      setMenu(m, open);
    };
    m.trigger.addEventListener('click', toggle);
    m.trigger.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') toggle(e);
    });
  });
  document.addEventListener('click', (e) => {
    menus.forEach((m) => {
      if (!m.trigger.parentElement.contains(e.target)) setMenu(m, false);
    });
  });

  const setMobile = (open) => {
    wrapper.classList.toggle('active', open);
    burger.classList.toggle('active', open);
    burger.setAttribute('aria-expanded', String(open));
  };
  burger.addEventListener('click', () => setMobile(!wrapper.classList.contains('active')));
  window.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = menus.find((m) => m.panel.classList.contains('active'));
    if (open) {
      setMenu(open, false);
      open.trigger.focus();
    } else if (wrapper.classList.contains('active')) {
      setMobile(false);
      burger.focus();
    }
  });
  isDesktop.addEventListener('change', () => setMobile(false));

  watchScroll(header);
}
