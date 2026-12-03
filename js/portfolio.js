/* 포트폴리오 리스트 */
(function () {
  const yearTab = document.getElementById('yearTab');
  const roleChip = document.getElementById('roleChip');
  const pfCount = document.getElementById('pfCount');
  const pfList = document.getElementById('pfList');

  const params = new URLSearchParams(location.search);
  const byYear = key => PROJECTS.filter(p => p.year === key);
  const filterOf = key => FILTERS.find(f => f.key === key);
  const current = () => byYear(state.year).filter(filterOf(state.role).test);
  const state = {
    year: YEARS.some(y => y.key === params.get('year')) ? params.get('year') : YEARS[0].key,
    role: FILTERS.some(f => f.key === params.get('role')) ? params.get('role') : 'all',
    id: null
  };
  /* ?id= 로 들어오면 해당 연도로 맞추고 모달 열기 */
  const deep = PROJECTS.find(p => p.id === params.get('id'));
  if (deep) { state.year = deep.year; if (!filterOf(state.role).test(deep)) state.role = 'all'; }

  /* 시기 탭 */
  function renderYear() {
    yearTab.innerHTML = YEARS.map(y => `
      <button type="button" class="tab${y.key === state.year ? ' is-active' : ''}" role="tab" aria-selected="${y.key === state.year}" data-year="${y.key}">
        ${y.label}<span class="num">${byYear(y.key).length}</span>
      </button>`).join('');
  }

  /* 역할 칩 — 해당 시기에 있는 칩만, 스와이퍼로 끌어서 이동 (PC 마우스 포함) */
  const roleWrap = document.getElementById('roleChipWrap');
  let chipSwiper = null;
  function renderRole() {
    const items = byYear(state.year);
    if (!items.some(filterOf(state.role).test)) state.role = 'all';
    roleWrap.innerHTML = FILTERS.filter(f => items.some(f.test)).map(f =>
      `<button type="button" class="chip swiper-slide${f.key === state.role ? ' is-active' : ''}" aria-pressed="${f.key === state.role}" data-role="${f.key}"><span>${f.html}</span></button>`
    ).join('');
    if (chipSwiper) chipSwiper.destroy(true, true);
    chipSwiper = new Swiper(roleChip, { slidesPerView: 'auto', spaceBetween: 8, freeMode: true, grabCursor: true, centerInsufficientSlides: true, watchOverflow: true });
  }

  /* 카드 이미지 — 썸네일 없으면 메인 화면 상단 */
  const visual = p => p.thumb || (p.pages && p.pages.length ? p.pages[0].src : '');

  function card(p, i) {
    const src = visual(p), locked = p.ing && !Lock.isOpen();
    return `
      <li class="portfolio-card${locked ? ' is-locked' : ''}" style="--i:${i}">
        <a href="?year=${p.year}&id=${p.id}" data-id="${p.id}">
          <div class="thumb">
            ${src ? `<img src="${src}" alt="" loading="lazy">` : `<span class="ph">${p.title}</span>`}
            ${locked ? '<span class="lock" aria-label="비밀번호 필요"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></span>' : ''}
            ${p.ing ? '<span class="ing">진행 중</span>' : ''}
            <span class="ibtn">${ICON.arrowUR}</span>
          </div>
          <div class="txt-wrap">
            <div class="cat-list">${roleBadges(p)}</div>
            <h3 class="card-tit">${p.title}</h3>
            <p class="card-meta">${[p.platform, p.scope].filter(Boolean).join(' · ') || '&nbsp;'}</p>
          </div>
        </a>
      </li>`;
  }

  function renderList() {
    const items = current();
    pfCount.innerHTML = `<b>${items.length}</b>개의 프로젝트`;
    if (!items.length) {
      pfList.innerHTML = '<li class="pf-empty">해당하는 작업이 없어요.</li>';
      return;
    }
    pfList.innerHTML = items.map(card).join('');
  }

  function syncUrl() {
    const q = new URLSearchParams({ year: state.year });
    if (state.role !== 'all') q.set('role', state.role);
    if (state.id) q.set('id', state.id);
    history.replaceState(null, '', `?${q}`);
  }

  function render() {
    renderYear();
    renderRole();
    renderList();
    syncUrl();
  }

  /* 모달 — 현재 필터 결과 안에서 이전 · 다음 이동 */
  function openView(id) {
    const items = current();
    const i = items.findIndex(p => p.id === id);
    if (i < 0) return;
    Viewer.open(items.map(toViewItem), i, {
      onChange: v => { state.id = v.id; syncUrl(); },
      onClose: () => { state.id = null; syncUrl(); }
    });
  }

  document.fonts && document.fonts.ready.then(() => chipSwiper && chipSwiper.update());

  pfList.addEventListener('click', e => {
    const a = e.target.closest('[data-id]');
    if (!a || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    openView(a.dataset.id);
  });

  yearTab.addEventListener('click', e => {
    const btn = e.target.closest('[data-year]');
    if (!btn || btn.dataset.year === state.year) return;
    state.year = btn.dataset.year;
    render();
  });

  roleChip.addEventListener('click', e => {
    const btn = e.target.closest('[data-role]');
    if (!btn || btn.dataset.role === state.role) return;
    state.role = btn.dataset.role;
    render();
  });

  render();
  document.addEventListener('pf-unlock', renderList);
  if (deep) openView(deep.id);
  initHeader();
  initCopyEmail();
})();
