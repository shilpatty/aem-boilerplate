/**
 * secondary-nav — sticky in-page navigation bar of the career pages (source
 * secondary__nav_comp): page label, in-page links, Apply CTA.
 * Schema: stardust/eds-schema/airline-airport-operations.json (section "subnav").
 *
 * Authoring (one cell per row, any order — classified by content):
 *   - page label: a paragraph without a link
 *   - in-page links: a list of `#anchor` links; each anchor names a section
 *     whose Section Metadata carries `anchor | <name>` (or an element id)
 *   - CTA: a paragraph holding one link (Apply)
 *
 * Behaviour (lifted from the live main.js / scripts.js):
 *   - `.is-stuck` (Apply turns red) once the page header has scrolled away;
 *   - `.scrollup` (bar moves under the header) while the header shows fixed;
 *   - scroll-spy: the last tracked section whose top passed the bar marks its link;
 *   - link click: smooth scroll to the section, then the header is tucked away;
 *   - below 992px the title row toggles the link list.
 *
 * @ew-exempt derived — `.secondary-nav-current` repeats the active link's text on
 *   mobile (state indicator; the link itself stays the editable source)
 */

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

// collect the authored elements of every cell (DA may flatten rows into one cell)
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

function resolveTarget(hash) {
  const name = decodeURIComponent(hash.slice(1));
  if (!name) return null;
  const byAnchor = [...document.querySelectorAll('main .section[data-anchor]')]
    .find((s) => s.dataset.anchor.trim() === name);
  if (byAnchor) {
    if (!byAnchor.id) byAnchor.id = name;
    return byAnchor;
  }
  const el = document.getElementById(name);
  return el ? (el.closest('main > .section') || el) : null;
}

function icon(name) {
  const i = document.createElement('i');
  i.className = `icon icon-${name}`;
  i.setAttribute('aria-hidden', 'true');
  return i;
}

export default function decorate(block) {
  if (block.querySelector('.secondary-nav-bar')) return; // EW9 re-entrant
  const nodes = collectNodes(block);
  const list = nodes.find((n) => n.matches('ul, ol'));
  const cta = nodes.find((n) => n !== list && n.matches('p') && n.querySelector('a'));
  const label = nodes.find((n) => n !== list && n !== cta
    && n.matches('p, h1, h2, h3, h4, h5, h6') && !n.querySelector('a'));
  const leftovers = nodes.filter((n) => ![list, cta, label].includes(n));

  const bar = document.createElement('div');
  bar.className = 'secondary-nav-bar';

  const title = document.createElement('div');
  title.className = 'secondary-nav-title';
  const current = document.createElement('span');
  current.className = 'secondary-nav-current';
  current.setAttribute('aria-hidden', 'true');
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'secondary-nav-toggle';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Show page sections');
  toggle.append(icon('chevron-down'));
  if (label) title.append(wrapNode(label, 'secondary-nav-label'));
  title.append(current, toggle);

  const actions = document.createElement('div');
  actions.className = 'secondary-nav-actions';
  const linksWrap = document.createElement('div');
  linksWrap.className = 'secondary-nav-links';
  if (list) {
    linksWrap.id = `secondary-nav-links-${Math.random().toString(36).slice(2, 8)}`;
    toggle.setAttribute('aria-controls', linksWrap.id);
    linksWrap.append(list);
  }
  actions.append(linksWrap);
  if (cta) actions.append(wrapNode(cta, 'secondary-nav-apply'));
  if (leftovers.length) {
    const more = document.createElement('div');
    more.className = 'secondary-nav-more';
    more.append(...leftovers);
    actions.append(more);
  }

  bar.append(title, actions);
  block.replaceChildren(bar);

  const links = list ? [...list.querySelectorAll('a[href*="#"]')] : [];
  const section = block.closest('.section');
  const host = section || block;
  const mobile = window.matchMedia('(width < 992px)');

  const setOpen = (open) => {
    toggle.classList.toggle('active', open);
    toggle.setAttribute('aria-expanded', String(open));
    linksWrap.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  title.addEventListener('click', () => {
    if (mobile.matches) setOpen(!toggle.classList.contains('active'));
  });

  // header state (header block renders .site-header asynchronously)
  const headerHost = document.querySelector('body > header');
  const siteHeader = () => document.querySelector('header .site-header');
  if (headerHost) {
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        host.classList.toggle('is-stuck', !entries[0].isIntersecting);
      }).observe(headerHost);
    }
    const sync = () => {
      const h = siteHeader();
      host.classList.toggle('scrollup', !!h && h.classList.contains('sticky')
        && !h.classList.contains('out'));
    };
    new MutationObserver(sync).observe(headerHost, {
      attributes: true, attributeFilter: ['class'], subtree: true,
    });
  }

  // scroll-spy (live handleScroll, throttled 150 ms with a trailing call)
  const targets = links.map((a) => ({ a, target: resolveTarget(a.hash) }));
  const spy = () => {
    const resolved = targets.filter((t) => t.target);
    if (!resolved.length) return;
    const tracked = resolved.map((t) => t.target);
    const last = tracked[tracked.length - 1];
    // sections after the last target clear the marks, as the untracked join-us band does on live
    let after = last.nextElementSibling;
    while (after) {
      if (after.matches('.section')) tracked.push(after);
      after = after.nextElementSibling;
    }
    const h = siteHeader();
    const stickyH = h && h.classList.contains('sticky') ? h.offsetHeight : 0;
    tracked.forEach((s) => {
      const top = s.getBoundingClientRect().top + window.scrollY;
      if (top < window.scrollY + host.offsetHeight + stickyH + 10) {
        let txt = '';
        targets.forEach((t) => {
          const on = t.target === s;
          t.a.classList.toggle('active', on);
          if (on) txt = t.a.textContent;
        });
        current.textContent = txt;
        title.classList.toggle('has-current', !!txt);
      }
    });
  };
  let lastRun = 0;
  let timer = null;
  window.addEventListener('scroll', () => {
    const now = Date.now();
    if (lastRun && now < lastRun + 150) {
      clearTimeout(timer);
      timer = setTimeout(() => {
        lastRun = now;
        spy();
      }, 150);
    } else {
      lastRun = now;
      spy();
    }
  }, { passive: true });

  targets.forEach(({ a }) => a.addEventListener('click', (e) => {
    const target = resolveTarget(a.hash);
    if (!target) return;
    e.preventDefault();
    setOpen(false);
    const top = target.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top - (host.offsetHeight - 2), behavior: 'smooth' });
    setTimeout(() => {
      const h = siteHeader();
      if (h && h.classList.contains('sticky')) h.classList.add('out');
      host.classList.remove('scrollup');
    }, 1000);
  }));
}
