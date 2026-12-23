// cabin-crew — page behaviour (rebuild-native of the live widgets; no vendor libraries):
// - "View recruitment events": smooth scroll to the events list (live internal-section data-href);
// - recruitment-day modal (live js_trigger_modal_rmh): open / close on backdrop, close button, Escape; body scroll lock;
// - events location filter (live select2 + js_cabin_crew_countries_dropdown): All / region / country on the cards'
//   data-region / data-country, empty groups hidden, "No results found";
// - dress-code tabs (mobile, live js_tabs_nav): slider rect translate .4 s, panel opacity .5 s;
// - training + grow carousels (live slick): one slide per arrow / swipe, .5 s, segmented progress, disabled arrows;
// - pay-and-benefits and FAQ accordions (live *_gCLJ): one open at a time, max-height .2 s; FAQ tabs switch panes.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const subnav = document.getElementById('subnav');

  const scrollToEl = (el) => {
    const off = subnav ? subnav.offsetHeight - 2 : 0;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - off, behavior: 'smooth' });
  };
  const headBtn = $('.cc-head .career-head__btn');
  if (headBtn) headBtn.addEventListener('click', (e) => { const t = document.getElementById('upcoming_events_comp'); if (t) { e.preventDefault(); scrollToEl(t); } });

  // modal
  const modal = document.getElementById('more_about_upcom_rec');
  const more = $('.cc-events__more');
  if (modal && more) {
    const close = () => { modal.hidden = true; document.body.style.overflow = ''; more.focus(); };
    more.addEventListener('click', (e) => { e.preventDefault(); modal.hidden = false; document.body.style.overflow = 'hidden'; $('.cc-modal__close', modal).focus(); });
    $('.cc-modal__close', modal).addEventListener('click', close);
    $('.cc-modal__backdrop', modal).addEventListener('click', close);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) close(); });
  }

  // events filter
  const sel = document.getElementById('events-select');
  if (sel) {
    const value = $('.cc-select__value');
    const groups = $$('.cc-events__group');
    const none = $('.cc-events__none');
    sel.addEventListener('change', () => {
      const opt = sel.options[sel.selectedIndex];
      const v = opt.value;
      const group = opt.parentElement && opt.parentElement.tagName === 'OPTGROUP' ? opt.parentElement : null;
      const isRegion = group && group.firstElementChild === opt && group.label !== 'All Countries';
      value.textContent = opt.textContent; value.title = opt.textContent;
      let shown = 0;
      groups.forEach((g) => {
        let n = 0;
        $$('.cc-event', g).forEach((c) => {
          const ok = v === 'All countries' || (isRegion ? c.dataset.region === v : c.dataset.country === v);
          c.hidden = !ok; if (ok) n += 1;
        });
        g.hidden = n === 0; shown += n;
      });
      none.hidden = shown > 0;
    });
  }

  // dress-code tabs
  const dtabs = $('.cc-dress__tabs');
  if (dtabs) {
    $$('.cc-dress__tab', dtabs).forEach((t, i) => t.addEventListener('click', (e) => {
      e.preventDefault();
      dtabs.classList.toggle('is-male', i === 1);
      $$('.cc-dress__tab', dtabs).forEach((x, j) => { x.classList.toggle('is-active', j === i); x.setAttribute('aria-selected', String(j === i)); });
      $$('.cc-dress__panel').forEach((p) => p.classList.toggle('is-active', `#${p.id}` === t.getAttribute('href')));
    }));
  }

  // carousels
  const carousel = (root, trackSel) => {
    if (!root) return;
    const track = $(trackSel, root);
    const items = [...track.children];
    const prev = $('.arrow-left', root);
    const next = $('.arrow-right', root);
    const dots = $$('.carousel-progress li', root);
    let index = 0;
    const max = () => Math.max(0, dots.length - 1);
    const go = (i) => {
      index = Math.max(0, Math.min(i, max()));
      track.style.transform = `translate3d(${-(items[index].offsetLeft - items[0].offsetLeft)}px, 0, 0)`;
      dots.forEach((d, n) => d.classList.toggle('active', n === index));
      prev.disabled = index === 0; next.disabled = index === max();
    };
    prev.addEventListener('click', () => go(index - 1));
    next.addEventListener('click', () => go(index + 1));
    let x0 = null;
    track.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
    track.addEventListener('pointerup', (e) => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1)); });
    window.addEventListener('resize', () => go(index));
  };
  carousel($('.cc-train'), '.cc-train__track');
  carousel($('.cc-grow'), '.cc-grow__track');

  // accordions (one open at a time per list)
  const accordion = (heads, panelOf) => heads.forEach((h) => h.addEventListener('click', () => {
    const open = h.getAttribute('aria-expanded') !== 'true';
    heads.forEach((x) => { x.setAttribute('aria-expanded', 'false'); panelOf(x).style.maxHeight = null; });
    if (open) { h.setAttribute('aria-expanded', 'true'); const p = panelOf(h); p.style.maxHeight = `${p.scrollHeight}px`; }
  }));
  accordion($$('.cc-pay__head'), (h) => h.nextElementSibling);
  $$('.cc-faq__pane').forEach((pane) => accordion($$('.cc-faq__q', pane), (h) => h.nextElementSibling));

  // FAQ tabs
  const ftabs = $$('.cc-faq__tab');
  ftabs.forEach((t) => t.addEventListener('click', () => {
    ftabs.forEach((x) => { const on = x === t; x.classList.toggle('is-active', on); x.setAttribute('aria-selected', String(on)); document.getElementById(x.getAttribute('aria-controls')).hidden = !on; });
  }));
})();
