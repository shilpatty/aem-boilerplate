// airline-airport-operations — page behaviour (rebuild-native of the live discover-roles / slick widgets):
// - desktop role chips: arrows move the track one chip at a time (6 positions, 0.5 s), segmented progress + disabled arrows;
// - mobile role cards: native horizontal scroll, the progress segment follows the scroll position;
// - a chip / card opens the role-exploration panel (desktop: in place of the chips; mobile: bottom sheet) with the
//   chapter description (static snapshot of the live /api/v1/alljobs JobChapterDescription, 2026-12-22) and the
//   chapter's open jobs when the job API answers (interim per stardust/dynamic-features.md #3/#4: the API stays on
//   the source host; without CORS the panel shows its "See all vacancies" link only).
(() => {
  const root = document.getElementById('our_vacancies_comp');
  if (!root) return;
  const SRC = 'https://www.emiratesgroupcareers.com';
  const CATEGORY = 'Airline -- Airport Operations';
  const names = [...root.querySelectorAll('.ao-chip')].map((c) => c.firstChild.textContent.trim());
  const images = ['442-x-664.jpg', '03-w564x846.jpg', '02-w442x664.jpg', '282x423px_6_desktop_support-services.jpg',
    '564x846_ek-catering_desktop-2.jpg', '282x432_22704_desktop-2.jpg', '282x423px_2_desktop_support-services.jpg'];
  const descriptions = ["In Group Security, our teams safeguard the Group through a wide network of specialised units. From aviation security compliance, regulations and risk assessment to crime prevention, they work hand-in-hand to protect people, assets, and operations. It’s not only about preventing and responding to threats, but also about building a culture of vigilance and resilience across the entire organisation.","From touchdown to take-off, ground handling roles manage airside movements, cargo and baggage handling, and aircraft turnaround ensuring safe operations, precise coordination, and on-time departures.","We’re on track to achieving our safety vision of a workplace where our people have the skills, knowledge and confidence to work safely, feel respected and are engaged. We are also committed to reducing the environmental impact of our operations by reducing our emissions, consuming responsibly, and protecting wildlife and habitats. We employ specialists in workplace health and safety, assurance, and corporate safety policy and practice.","Whether it’s flowers or Ferraris, every shipment we handle is precious. And it’s up to us to keep it moving. Cargo is a fast-paced, full-time business, so our operational roles all function in a 24-hour shift pattern. We offer those with the right skills great opportunities to work across our diverse business with the support of a close-knit team of colleagues and managers.","Our teams are led by talented and passionate chefs from around the world with diverse expertise so we can cater to a wide range of dietary and ethnic requirements, including Halal, Indian, Japanese and Chinese dishes. Operating from 14 countries, our catering operations include inflight catering, inflight retail and the operation of food and beverage facilities within and outside airports.","Our cabin crew are the face of our brand. To help inspire and support them to deliver the highest levels of service on board, we have a team of specialists who regularly train our crew in safety, emergency response, first aid, hospitality and grooming. We also have roles that support business planning, product development, menu design and the art of the guest experience.","Our flight operations team's primary responsibility is to ensure the safe, legal and efficient operation of Emirates aircraft, including the training and scheduling of the flight deck crew. The navigation and technical sections are in charge of providing all navigation, performance and other necessary operational data to flight crew to ensure safe air and ground operations."];

  // desktop chips slider
  const track = root.querySelector('.ao-chips__track');
  const chips = [...track.children];
  const ctrl = root.querySelector('.ao-chips-controls');
  const prev = ctrl.querySelector('.arrow-left');
  const next = ctrl.querySelector('.arrow-right');
  const dots = [...ctrl.querySelectorAll('.carousel-progress li')];
  const max = dots.length - 1;
  let index = 0;
  const go = (i) => {
    index = Math.max(0, Math.min(i, max));
    track.style.transform = `translate3d(${-(chips[index].offsetLeft - chips[0].offsetLeft)}px, 0, 0)`;
    dots.forEach((d, n) => d.classList.toggle('active', n === index));
    prev.disabled = index === 0;
    next.disabled = index >= max;
  };
  prev.addEventListener('click', () => go(index - 1));
  next.addEventListener('click', () => go(index + 1));

  // mobile cards: the live slider is responsive — 6 positions ("n of 4") below 992 px, 4 ("n of 2") from 992 px,
  // where the cards are not shown; the progress follows the native scroll
  const cardTrack = root.querySelector('.ao-cards__track');
  const cardList = root.querySelector('.ao-cards-controls .carousel-progress');
  let cardDots = [...cardList.children];
  const buildDots = (wide) => {
    const n = wide ? 4 : 6;
    cardList.replaceChildren(...Array.from({ length: n }, (_, k) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.tabIndex = -1;
      btn.setAttribute('aria-label', `${k + 1} of ${wide ? 2 : 4}`);
      li.append(btn);
      if (k === 0) li.className = 'active';
      return li;
    }));
    cardDots = [...cardList.children];
  };
  const wideMq = window.matchMedia('(min-width: 992px)');
  if (wideMq.matches) buildDots(true);
  wideMq.addEventListener('change', (e) => buildDots(e.matches));
  cardTrack.addEventListener('scroll', () => {
    const cards = cardTrack.children;
    const pitch = cards[1].offsetLeft - cards[0].offsetLeft;
    const end = cardTrack.scrollWidth - cardTrack.clientWidth;
    const i = cardTrack.scrollLeft >= end - 2 ? cardDots.length - 1 : Math.min(cardDots.length - 1, Math.round(cardTrack.scrollLeft / pitch));
    cardDots.forEach((d, n) => d.classList.toggle('active', n === i));
  }, { passive: true });

  // role-exploration panel
  const panel = document.getElementById('ao-explore-panel');
  const pillTxt = panel.querySelector('.ao-explore__pill-txt');
  const img = panel.querySelector('.ao-explore__media img');
  const nameEl = panel.querySelector('.ao-explore__name');
  const summary = panel.querySelector('.ao-explore__summary');
  const jobs = panel.querySelector('.ao-explore__jobs');
  const noJobs = panel.querySelector('.ao-explore__nojobs');
  let opener = null;
  const close = () => {
    root.classList.remove('is-open');
    document.body.classList.remove('ao-scroll-lock');
    root.querySelectorAll('.is-hidden-pill').forEach((c) => c.classList.remove('is-hidden-pill'));
    panel.hidden = true;
    jobs.textContent = '';
    if (opener) opener.focus();
  };
  const loadJobs = (chapter) => {
    const url = `${SRC}/api/v1/alljobs?chapter=${encodeURIComponent(chapter)}&JobCategoryName=${encodeURIComponent(CATEGORY)}`;
    fetch(url).then((r) => r.json()).then((res) => {
      if (res.status !== 'success' || !Array.isArray(res.data) || pillTxt.textContent !== chapter) return;
      noJobs.hidden = res.data.length > 0;
      res.data.forEach((job) => {
        const a = document.createElement('a');
        a.className = 'ao-explore__job';
        a.href = `${SRC}/search-and-apply/${encodeURIComponent(job.reqid)}`;
        const t = document.createElement('strong');
        t.textContent = job.title;
        const loc = document.createElement('span');
        loc.textContent = [job.city || job.state, job.country].filter(Boolean).join(', ');
        a.append(t, loc);
        jobs.append(a);
      });
    }).catch(() => {});
  };
  const open = (i, from) => {
    opener = from;
    pillTxt.textContent = names[i];
    nameEl.textContent = names[i];
    img.src = `assets/airline-airport-operations/${images[i]}`;
    const p = document.createElement('p');
    p.textContent = descriptions[i];
    summary.replaceChildren(p);
    jobs.textContent = '';
    noJobs.hidden = true;
    panel.hidden = false;
    root.classList.add('is-open');
    const mobile = window.matchMedia('(max-width: 991px)').matches;
    document.body.classList.toggle('ao-scroll-lock', mobile);
    // live: the clicked chip is hidden (hide-pill) while the list fades out; the pill's own 1.5 s flight never fired (motion-observe)
    if (!mobile && from.classList.contains('ao-chip')) from.classList.add('is-hidden-pill');
    loadJobs(names[i]);
    (mobile ? panel.querySelector('.ao-explore__close') : panel.querySelector('.ao-explore__pill')).focus();
  };
  root.querySelectorAll('[data-chapter]').forEach((el) => el.addEventListener('click', () => open(Number(el.dataset.chapter), el)));
  root.querySelectorAll('.ao-card').forEach((el) => el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(Number(el.dataset.chapter), el); }
  }));
  panel.querySelectorAll('.ao-explore__pill, .ao-explore__close').forEach((b) => b.addEventListener('click', close));
  panel.addEventListener('click', (e) => { if (e.target === panel) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) close(); });
})();
