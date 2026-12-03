/* 작업물 뷰어 모달 — 홈 · 포트폴리오 공통 */
/* item: { title, cat, cb, cf, badges, desc, meta: [[k, v]], sw, blocks: [[제목, [내용]]], pages: [{ name, src, w, h }], url } */

/* 작업 범위 뱃지 */
function roleBadges(p) {
  const chip = (t, cb, cf) => `<span class="cat" style="--cb:${cb};--cf:${cf}">${t}</span>`;
  return [
    p.pub && chip('Publishing', '#F4F5F7', '#191F28'),
    p.design && chip(p.pub ? 'Design' : 'Design only', '#FDE8EE', '#B4234F'),
    p.webapp && chip('WebApp', '#E4F1FF', '#0046FF'),
    p.app && chip('App', '#F4EEFF', '#6B3FD4')
  ].filter(Boolean).join('');
}

/* 진행 중 프로젝트 잠금 */
const Lock = {
  hash: t => { let x = 0x811c9dc5; for (const c of t) { x ^= c.charCodeAt(0); x = Math.imul(x, 0x01000193) >>> 0; } return x.toString(16).padStart(8, '0'); },
  isOpen: () => { try { return sessionStorage.getItem('pf-unlock') === LOCK_KEY; } catch (e) { return Lock._open; } },
  open: v => { if (Lock.hash(v) !== LOCK_KEY) return false; Lock._open = true; try { sessionStorage.setItem('pf-unlock', LOCK_KEY); } catch (e) {} document.dispatchEvent(new Event('pf-unlock')); return true; },
  _open: false
};

/* data.js 프로젝트 → 뷰어 아이템 */
function toViewItem(p) {
  const yearLabel = YEARS.find(y => y.key === p.year).label;
  return {
    id: p.id, locked: !!p.ing, title: p.title, cat: p.cat, cb: p.cb, cf: p.cf, desc: p.desc, url: p.url, sw: p.sw,
    badges: roleBadges(p) + (p.ing ? '<span class="cat" style="--cb:#0F1115;--cf:#fff">진행 중</span>' : ''),
    meta: [['구분', p.type], ['플랫폼', p.platform], ['구성', p.scope], ['시기', yearLabel], ['기여도', p.role], ['비고', p.note]].filter(([, v]) => v),
    blocks: [
      ['디자인 포인트', p.designPoints],
      ['퍼블리싱', !p.pub ? [] : p.year === '2023-2024' ? LEGACY_PUB : (BUILDER_PUB[p.platform] || PUB_BASE)],
      ['웹앱', p.webappPoints], ['앱', p.app ? (p.appPoints || APP_BASE) : []]
    ].filter(([, v]) => v && v.length),
    pages: p.pages || []
  };
}

const Viewer = (() => {
  const modal = $('#modal'), scroller = $('#modalScroll'), mv = $('#mv'), mp = $('#mp');
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const pad = n => String(n).padStart(2, '0');
  let list = [], cur = 0, page = 0, lastFocus = null, onChange = null, onClose = null;

  /* 화면 이미지 — 서브페이지는 우측 버튼으로 전환 */
  const showPage = n => {
    const p = list[cur], pg = p.pages[n];
    page = n;
    if (p.pages.length > 1) {
      [['prev', p.pages[n - 1]], ['next', p.pages[n + 1]]].forEach(([k, t]) => {
        const b = $(`.mp-btn.${k}`, mp);
        b.disabled = !t;
        b.setAttribute('aria-label', t ? `${t.name} 보기` : '');
        $('.mp-tip', b).textContent = t ? t.name : '';
      });
      $('.mp-count', mp).innerHTML = `<b>${n + 1}</b>/${p.pages.length}`;
    }
    mv.classList.add('is-loading');
    mv.innerHTML = `<img alt="${esc(p.title)} ${esc(pg.name)} 디자인" width="${pg.w}" height="${pg.h}"><div class="mv-end"><span>${esc(p.title)} — ${esc(pg.name)}</span>${p.pages[n + 1] ? `<button data-page="${n + 1}">${esc(p.pages[n + 1].name)} 보기 ${ICON.arrowR}</button>` : `<button data-next>다음 작업물 보기 ${ICON.arrowR}</button>`}</div>`;
    const img = $('img', mv);
    img.onload = () => { img.classList.add('is-loaded'); mv.classList.remove('is-loading'); };
    img.src = pg.src;
    scroller.scrollTop = 0;
  };

  /* 잠금 화면 */
  const showLock = p => {
    mp.hidden = true; mp.innerHTML = '';
    mv.classList.remove('is-loading');
    mv.innerHTML = `<form class="mv-lock" data-lock-form>
      <span class="mv-lock-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></span>
      <b>진행 중인 프로젝트예요</b>
      <p>아직 오픈 전인 프로젝트라 외부 유출을 막기 위해<br>비밀번호를 입력한 분께만 공개하고 있어요.</p>
      <label class="blind" for="lockInput">비밀번호</label>
      <div class="mv-lock-row"><input id="lockInput" type="password" inputmode="numeric" maxlength="4" pattern="[0-9]*" autocomplete="off" placeholder="숫자 4자리" required><button type="submit" class="btn main m no-ico">확인</button></div>
      <small class="mv-lock-hint">비밀번호는 이력서에 적힌 연락처 뒷자리 4자리입니다.</small>
      <small class="mv-lock-err" role="alert" hidden>비밀번호가 맞지 않아요. 다시 입력해 주세요.</small>
    </form>`;
    scroller.scrollTop = 0;
    setTimeout(() => { const ip = $('#lockInput'); ip && ip.focus({ preventScroll: true }); }, 400);
  };

  const fill = i => {
    cur = (i + list.length) % list.length;
    const p = list[cur];
    const locked = p.locked && !Lock.isOpen();
    $('#miCount').innerHTML = `<b>${pad(cur + 1)}</b> / ${pad(list.length)}`;
    const cat = $('#miCat');
    cat.hidden = !p.cat;
    if (p.cat) { cat.textContent = p.cat; cat.style.setProperty('--cb', p.cb); cat.style.setProperty('--cf', p.cf); }
    const role = $('#miRole'); role.innerHTML = p.badges || ''; role.hidden = !p.badges;
    $('#miTitle').textContent = p.title;
    const desc = $('#miDesc'); desc.textContent = locked ? '' : (p.desc || ''); desc.hidden = locked || !p.desc;
    const meta = [...p.meta];
    if (p.sw && p.sw.length) meta.push(['컬러', `<div class="mi-swatch">${p.sw.map(c => `<i style="background:${c}" title="${c}"></i>`).join('')}</div>`]);
    $('#miMeta').innerHTML = meta.map(([k, v]) => `<dt>${k}</dt><dd>${k === '컬러' ? v : esc(v)}</dd>`).join('');
    $('#miPoint').innerHTML = locked ? '' : p.blocks.map(([h, v]) => `<div class="mi-point"><h4>${h}</h4><ul>${v.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>`).join('');
    const link = $('#miLink'); link.hidden = locked || !p.url; if (p.url) link.href = p.url;
    if (locked) { showLock(p); onChange && onChange(p); return; }

    /* 페이지 버튼 (2개 이상일 때만) */
    mp.hidden = p.pages.length < 2;
    mp.innerHTML = p.pages.length > 1 ? `<div class="mp-list">
      <button type="button" class="mp-btn prev" data-dir="-1"><span class="mp-tip"></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6"/></svg></button>
      <span class="mp-count"></span>
      <button type="button" class="mp-btn next" data-dir="1"><span class="mp-tip"></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg></button>
    </div>` : '';

    if (p.pages.length) showPage(0);
    else {
      mv.classList.remove('is-loading');
      mv.innerHTML = `<div class="mv-empty"><b>${esc(p.title)}</b><p>화면 이미지 준비 중입니다.</p></div><div class="mv-end"><span>${esc(p.title)} — END</span><button data-next>다음 작업물 보기 ${ICON.arrowR}</button></div>`;
      scroller.scrollTop = 0;
    }
    onChange && onChange(p);
  };

  const open = (items, i, opt = {}) => {
    list = items; onChange = opt.onChange; onClose = opt.onClose;
    modal.classList.toggle('is-web', opt.kind !== 'detail');
    lastFocus = document.activeElement; fill(i);
    const sw = innerWidth - document.documentElement.clientWidth;
    document.documentElement.classList.add('is-locked'); document.body.style.paddingRight = sw + 'px';
    modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => requestAnimationFrame(() => modal.classList.add('is-in')));
    $('.mi-close', modal).focus({ preventScroll: true });
    const fcta = $('#fcta'); fcta && fcta.classList.remove('is-show');
  };

  const close = () => {
    modal.classList.remove('is-in'); modal.setAttribute('aria-hidden', 'true');
    setTimeout(() => { modal.classList.remove('is-open'); document.documentElement.classList.remove('is-locked'); document.body.style.paddingRight = ''; lastFocus && lastFocus.focus({ preventScroll: true }); }, 350);
    onClose && onClose();
  };

  modal.addEventListener('click', e => {
    const pg = e.target.closest('[data-page]');
    if (pg) { showPage(+pg.dataset.page); return; }
    const dir = e.target.closest('[data-dir]');
    if (dir) { showPage(page + +dir.dataset.dir); return; }
    if (e.target.closest('[data-close]')) close();
    if (e.target.closest('[data-next]')) fill(cur + 1);
    if (e.target === scroller || e.target.classList.contains('modal-wrap')) close();
  });
  mv.addEventListener('submit', e => {
    if (!e.target.matches('[data-lock-form]')) return;
    e.preventDefault();
    const ip = $('#lockInput', mv);
    if (Lock.open(ip.value.trim())) fill(cur);
    else { $('.mv-lock-err', mv).hidden = false; ip.value = ''; ip.focus(); }
  });
  $('#miPrev').addEventListener('click', () => fill(cur - 1));
  $('#miNext').addEventListener('click', () => fill(cur + 1));
  document.addEventListener('keydown', e => {
    if (!modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    else if (e.target.closest('input')) return;
    else if (e.key === 'ArrowLeft') fill(cur - 1); else if (e.key === 'ArrowRight') fill(cur + 1);
  });

  return { open, close };
})();
