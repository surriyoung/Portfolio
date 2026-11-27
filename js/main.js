'use strict';
/* =========================================================
   DATA — Figma '디자인 참여한 홈페이지' / '제작한 상세페이지'
   ========================================================= */
const WEB = [
  {no:'01', title:'PLUCK 플럭', sub:'과일 쇼핑몰 · 공동구매', cat:'이커머스', cb:'#F8EEF1', cf:'#5B1E3A', img:'img/web-pluck', w:1440, h:3505,
   desc:'제철 과일 판매와 인플루언서 공동구매를 함께 운영하는 쇼핑몰 메인 페이지입니다.',
   meta:[['구분','쇼핑몰 메인'],['참여','메인 디자인'],['시기','2026']],
   points:['일반 상품 카드와 공동구매 카드를 배경색으로 나눠 정보 위계 구분','시즌 이벤트 배너와 브랜드 스토리 섹션으로 감성 소구','고객센터·FAQ 퀵메뉴를 카드형으로 정리'], sw:['#5B1E3A','#FFB347','#F8EEF1']},
  {no:'02', title:'동남아 마사지 예약', sub:'해외 마사지샵 예약 플랫폼', cat:'예약 플랫폼', cb:'#E3F2EF', cf:'#1F6B5E', img:'img/web-massage', w:1440, h:3509,
   desc:'동남아 여행 전 마사지샵을 한국에서 미리 예약하는 플랫폼의 메인 페이지입니다.',
   meta:[['구분','플랫폼 메인'],['참여','메인 디자인'],['시기','2026']],
   points:['검색창 중심 히어로로 “지역 → 매장” 탐색 흐름 설계','국가·도시 필터와 매장 카드 리스트를 한 화면에 배치','후기·FAQ 섹션으로 예약 전 신뢰 요소 보강'], sw:['#1F6B5E','#FFFFFF','#222222']},
  {no:'03', title:'한국교통장애인협회', sub:'공공 협회 홈페이지 리뉴얼', cat:'기관 · 협회', cb:'#E8EEFB', cf:'#0F2557', img:'img/web-ktda', w:1440, h:7371,
   desc:'공지·교육·영상·웹진 등 콘텐츠가 많은 협회 사이트를 한 페이지에서 탐색할 수 있게 정리했습니다.',
   meta:[['구분','기관 메인'],['참여','메인 디자인'],['시기','2026']],
   points:['많은 콘텐츠를 탭과 카드 단위로 묶어 스캔하기 쉽게 구성','네이비 톤으로 공공기관다운 신뢰감 표현','주요 수치를 통계 섹션에서 크게 강조'], sw:['#0F2557','#2B5BD7','#F3F6FB']},
  {no:'04', title:'DBTRON 디비트론', sub:'RF·마이크로파 솔루션 기업', cat:'기업', cb:'#E4F1FF', cf:'#0B1A33', img:'img/web-dbtron', w:1440, h:6419,
   desc:'방산·항공우주 RF 부품 기업의 메인 페이지로, 기술 기업다운 무드를 목표로 했습니다.',
   meta:[['구분','기업 메인'],['참여','메인 디자인'],['시기','2026']],
   points:['다크 네이비 기반의 테크니컬 무드','이미지–텍스트 교차 지그재그 레이아웃으로 강점 3가지 전달','5대 사업 영역을 가로 패널로 한눈에 비교'], sw:['#0B1A33','#2F6BFF','#FFFFFF']}
];

const DETAIL = [
  {no:'01', title:'매일구워 바삭담은 김', cat:'가공식품', cb:'#F1ECE6', cf:'#5A4636', img:'img/dp-gim', w:860, h:9000,
   points:['“주문 당일 구워 발송”을 첫 화면 핵심 메시지로','재래김·곱창김 옵션을 나란히 비교','실제 상품 사진 섹션으로 신뢰감 보강'], sw:['#2B2523','#E9DFD3','#C24B3A']},
  {no:'02', title:'원양산 반건조 오징어', cat:'수산물', cb:'#E6ECF5', cf:'#1E2A44', img:'img/dp-squid', w:860, h:10545,
   points:['원양산·두께·간지작업 3가지 POINT로 구성','사이즈 가이드를 한 줄 비교표로 정리','조리팁·보관해동 등 구매 후 정보까지 안내'], sw:['#1E2A44','#F4EDE4','#D9472B']},
  {no:'03', title:'쫀득하고 달콤한 감말랭이', cat:'건과일', cb:'#FFF0E3', cf:'#B4520F', img:'img/dp-gammal', w:860, h:6701,
   points:['감 색을 살린 웜톤 톤앤매너','맛·식감을 사진–텍스트 교차 레이아웃으로 표현','“이럴 때 좋아요” 상황 제안으로 구매 이유 제시'], sw:['#FBF1E6','#E8742A','#3B2A20']},
  {no:'04', title:'맑은샘 국산 콩나물', cat:'신선식품', cb:'#E8F3E4', cf:'#2F6B3B', img:'img/dp-kong', w:860, h:11508,
   points:['그린 톤으로 신선함과 자연 이미지 강조','인증·원료·생산 과정을 6개 POINT 근거로 나열','브랜드 스토리로 마무리해 신뢰 형성'], sw:['#EAF2E3','#3E8A4B','#1F3B2A']},
  {no:'05', title:'맑은결 국산 손두부', cat:'가공식품', cb:'#FBE9E8', cf:'#A3241F', img:'img/dp-tofu', w:860, h:10624,
   points:['국산 대두·장인 노하우를 POINT로 강조','어울리는 요리 컷으로 활용도 제안','상품정보·영양정보를 표로 깔끔하게 정리'], sw:['#F3EFE6','#C9302C','#1F3554']},
  {no:'06', title:'아삭하고 달콤한 제철 부사', cat:'과일', cb:'#FDE8E9', cf:'#B81E26', img:'img/dp-apple', w:860, h:10991,
   points:['레드 포인트 컬러로 사과의 신선함 강조','“혹시 이런 사과를 드시고 계신가요?” 공감형 도입','수확부터 배송까지 과정을 단계별로 시각화'], sw:['#FFFFFF','#D7262E','#2A2A2A']},
  {no:'07', title:'아삭아삭 햇단감', cat:'과일', cb:'#FFF0E3', cf:'#C2560F', img:'img/dp-dangam', w:860, h:11111,
   points:['5kg·10kg 옵션을 카드로 비교','실제 보내드리는 상품 사진으로 기대치 맞추기','식감별(아삭/말랑) 즐기는 법 제안'], sw:['#FFF6EC','#E86A1C','#3A2A1E']}
];
const DETAIL_META = [['제작 방식','Claude + AI 이미지 생성'],['사용 툴','Figma, Photoshop'],['사이즈','860px (모바일 기준)']];

/* =========================================================
   Helpers
   ========================================================= */
const $ = (s,c=document)=>c.querySelector(s);
const $$ = (s,c=document)=>[...c.querySelectorAll(s)];
const ICON = {
  arrowUR:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  arrowR:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  expand:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>'
};
const clamp01 = v=>Math.min(Math.max(v,0),1);

/* =========================================================
   Render
   ========================================================= */
function renderWeb(){
  $('#tplTrack').innerHTML = WEB.map((p,i)=>`
    <button class="tc" data-idx="${i}" aria-label="${p.title} 전체 디자인 보기">
      <div class="tc-thumb"><img src="${p.img}-th.webp" alt="${p.title} 메인 페이지 상단" width="960" height="600" loading="lazy" draggable="false"><span class="ibtn">${ICON.arrowUR}</span></div>
      <div class="tc-info"><div><h3>${p.title}</h3><p>${p.sub}</p></div><span class="cat" style="--cb:${p.cb};--cf:${p.cf}">${p.cat}</span></div>
    </button>`).join('');
}
function renderDetailGrid(){
  $('#dpGrid').innerHTML = DETAIL.map((p,i)=>`
    <button class="dp-card rv" style="--i:${i%4}" data-idx="${i}" aria-label="${p.title} 상세페이지 전체 보기">
      <div class="dp-thumb"><img src="${p.img}-th.webp" alt="${p.title} 상세페이지 상단" width="600" height="800" loading="lazy"><span class="dp-no">${p.no}</span><div class="dp-ov"><span>${ICON.expand}전체 보기</span></div></div>
      <div class="dp-info">
        <div><span class="cat" style="--cb:${p.cb};--cf:${p.cf}">${p.cat}</span><h3>${p.title}</h3><p class="dp-meta"><span>Claude</span><span>AI 이미지</span><span>Figma</span></p></div>
        <span class="dp-arrow">${ICON.arrowUR}</span>
      </div>
    </button>`).join('') + `
    <a href="#contact" class="dp-more rv" style="--i:3"><div><b>더 배우고,<br>더 만들어 보겠습니다</b><p>상세페이지는 아직 배우는 중입니다. 피드백은 언제든 환영합니다.</p></div><span class="ibtn">${ICON.arrowR}</span></a>`;
  $('#fctaThumbs').innerHTML = DETAIL.slice(0,3).map(p=>`<i><img src="${p.img}-th.webp" alt="" loading="lazy"></i>`).join('');
}
function renderTicker(){
  const items=[['Ps','Photoshop','#E4F1FF','#001E36','#31A8FF'],['Fg','Figma','#F4EEFF','#1E1E1E','#CCABFF'],['Ai','Illustrator','#FFEFD5','#330000','#FF9A00'],['H5','HTML5','#FDE8EE','#E44D26','#fff'],['C3','CSS3','#E1F4FD','#0046FF','#fff'],['JS','JavaScript','#FFF6CC','#FFD600','#191F28'],['Fl','Flutter','#E1F4FD','#02569B','#8CD2F5'],['Rw','반응형 웹','#E4F1FF','#fff','#0046FF'],['AI','AI 이미지 생성','#F4EEFF','#0F1115','#CCABFF'],['W','WebP 최적화','#E6F6EF','#48CC4F','#fff'],['Aa','타이포그래피','#F4F5F7','#191F28','#fff']];
  const one=items.map(([g,l,bg,ib,ic])=>`<div class="tk"><div class="tk-ico" style="--c:${bg}"><b style="background:${ib};color:${ic}">${g}</b></div><span>${l}</span></div>`).join('');
  $('#ticker').innerHTML=one+one;
}

/* =========================================================
   Interactions
   ========================================================= */
function initHeader(){
  const hd=$('#header'), menu=$('#hdMenu'), gnb=$('#gnb');
  const on=()=>hd.classList.toggle('is-scrolled',scrollY>20);
  addEventListener('scroll',on,{passive:true}); on();
  menu.addEventListener('click',()=>{const o=gnb.classList.toggle('is-open');menu.setAttribute('aria-expanded',o)});
  $$('a',gnb).forEach(a=>a.addEventListener('click',()=>{gnb.classList.remove('is-open');menu.setAttribute('aria-expanded',false)}));
}
function initNavigation(){
  const secs=$$('[data-sec]'), links=[...$$('#gnb a'),...$$('#dotNav a')], dot=$('#dotNav');
  const spy=()=>{
    const mid=innerHeight*.4; let cur='';
    secs.forEach(s=>{const r=s.getBoundingClientRect(); if(r.top<=mid&&r.bottom>mid) cur=s.id;});
    links.forEach(l=>l.classList.toggle('is-active',l.hash==='#'+cur||(cur==='process'&&l.hash==='#detail'&&!!l.closest('#gnb'))));
    dot.classList.toggle('is-show',scrollY>$('#hero').offsetHeight-innerHeight*.5);
  };
  addEventListener('scroll',spy,{passive:true}); spy();
}
function initHero(){
  const hero=$('#hero'), media=$('#heroMedia'), tit=$('#heroTit'), v=$('#heroVideo');
  const run=()=>{
    const total=hero.offsetHeight-innerHeight, p=clamp01(-hero.getBoundingClientRect().top/total), e=Math.min(p/.85,1);
    const startTop=tit.offsetTop+tit.offsetHeight+56, cx=innerWidth<=640?5:25;
    media.style.setProperty('--ct',(startTop*(1-e))+'px');
    media.style.setProperty('--cx',(cx*(1-e))+'%');
    media.style.setProperty('--cr',(40*(1-e))+'px');
    media.style.setProperty('--mc',clamp01((e-.75)/.25));
    media.parentNode.style.setProperty('--sc',clamp01(1-e*3));
    tit.style.opacity=1-e*2.5; tit.style.transform=`translateY(${-40*e}px)`;
    // 스크롤을 시작해야 재생, 맨 위로 돌아오거나 히어로를 벗어나면 일시정지
    const r=hero.getBoundingClientRect(), inView=r.bottom>0;
    if(p>0.01&&inView){ if(v.paused) v.play().catch(()=>{}); }
    else if(!v.paused) v.pause();
  };
  addEventListener('scroll',run,{passive:true}); addEventListener('resize',run); run();
  // rotating keyword
  const rot=$('#rot'), ul=$('ul',rot), lis=$$('li',rot); let i=0;
  const setW=()=>{rot.style.width=lis[i].offsetWidth+'px'; ul.style.transform=`translateY(${-i*1.25}em)`};
  setW(); document.fonts&&document.fonts.ready.then(setW);
  setInterval(()=>{i=(i+1)%lis.length;setW()},2000);
  // video: 파일이 있으면 재생, 없으면 자리표시 배경 유지
  const mute=$('#heroMute');
  v.addEventListener('loadeddata',()=>v.classList.add('is-ready'));
  if(v.readyState>=2) v.classList.add('is-ready');
  mute.addEventListener('click',()=>{v.muted=!v.muted; const on=!v.muted; mute.classList.toggle('is-on',on); mute.setAttribute('aria-pressed',on); mute.setAttribute('aria-label',on?'영상 소리 끄기':'영상 소리 켜기'); if(on) v.play().catch(()=>{});});
}
function initScrollFill(){
  const lines=$$('#fillTit .fill');
  const run=()=>{lines.forEach((l,i)=>{const r=l.getBoundingClientRect(); const start=innerHeight*.8-i*40; const p=clamp01((start-r.top)/(innerHeight*.5)); l.style.backgroundPosition=`${100-p*100}% 0`;});};
  addEventListener('scroll',run,{passive:true}); run();
}
function initReveal(){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -15% 0px'});
  $$('.rv').forEach(el=>io.observe(el));
}
function initMiniFlow(){
  const items=$$('#miniFlow div'); let i=0;
  setInterval(()=>{items[i].classList.remove('is-on'); i=(i+1)%items.length; items[i].classList.add('is-on')},1800);
}
function initTplSwiper(){
  const tr=$('#tplTrack'), bar=$('#tplBar'), drag=$('#tplDrag'), prev=$('#tplPrev'), next=$('#tplNext');
  const step=()=>{const c=tr.querySelector('.tc'); return c?c.offsetWidth+24:600;};
  const sync=()=>{
    const max=tr.scrollWidth-tr.clientWidth, r=max>0?tr.scrollLeft/max:0, w=Math.max(tr.clientWidth/tr.scrollWidth,.15);
    drag.style.width=(w*100)+'%'; drag.style.left=(r*(1-w)*100)+'%';
    prev.disabled=tr.scrollLeft<=2; next.disabled=tr.scrollLeft>=max-2;
  };
  tr.addEventListener('scroll',sync,{passive:true}); addEventListener('resize',sync); sync();
  prev.addEventListener('click',()=>tr.scrollBy({left:-step(),behavior:'smooth'}));
  next.addEventListener('click',()=>tr.scrollBy({left:step(),behavior:'smooth'}));
  tr.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();next.click()} if(e.key==='ArrowLeft'){e.preventDefault();prev.click()}});
  // mouse drag (touch uses native scroll)
  let down=false,sx=0,sl=0,moved=false;
  tr.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return; down=true;moved=false;sx=e.clientX;sl=tr.scrollLeft;});
  addEventListener('pointermove',e=>{if(!down)return; const dx=e.clientX-sx; if(Math.abs(dx)>5){moved=true;tr.classList.add('is-drag');} tr.scrollLeft=sl-dx;});
  addEventListener('pointerup',()=>{if(!down)return; down=false; tr.classList.remove('is-drag'); if(moved){const s=step(); tr.scrollTo({left:Math.round(tr.scrollLeft/s)*s,behavior:'smooth'});}});
  tr.addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false;}},true);
  // progress bar drag / click
  let bd=false;
  const toBar=x=>{const r=bar.getBoundingClientRect(); const max=tr.scrollWidth-tr.clientWidth; tr.scrollLeft=clamp01((x-r.left)/r.width)*max;};
  bar.addEventListener('pointerdown',e=>{bd=true;toBar(e.clientX);});
  addEventListener('pointermove',e=>{if(bd)toBar(e.clientX)});
  addEventListener('pointerup',()=>bd=false);
}
function initFloatingCta(){
  const el=$('#fcta'), ft=$('#contact'), zones=[$('#web'),$('#detail')];
  const run=()=>{
    const ftIn=ft.getBoundingClientRect().top<innerHeight;
    const inDetail=zones.some(z=>{const r=z.getBoundingClientRect(); return r.top<innerHeight*.85&&r.bottom>innerHeight*.15;});
    el.classList.toggle('is-show',scrollY>innerHeight*2.2&&!ftIn&&!inDetail&&!document.documentElement.classList.contains('is-locked'));
  };
  addEventListener('scroll',run,{passive:true}); run();
}
function initCopyEmail(){
  const toast=$('#toast'); let tm;
  $$('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{
    const v=b.dataset.copy;
    try{await navigator.clipboard.writeText(v)}catch(e){const ta=document.createElement('textarea');ta.value=v;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(_){}ta.remove()}
    toast.classList.add('is-show'); clearTimeout(tm); tm=setTimeout(()=>toast.classList.remove('is-show'),2200);
  }));
}
function initViewerModal(){
  const modal=$('#modal'), scroller=$('#modalScroll'), mv=$('#mv'); let list=DETAIL, kind='detail', cur=0, lastFocus=null;
  const fill=i=>{
    cur=(i+list.length)%list.length; const p=list[cur];
    $('#miCount').innerHTML=`<b>${p.no}</b> / 0${list.length}`;
    const cat=$('#miCat'); cat.textContent=p.cat; cat.style.setProperty('--cb',p.cb); cat.style.setProperty('--cf',p.cf);
    $('#miTitle').textContent=p.title;
    const desc=$('#miDesc'); desc.textContent=p.desc||''; desc.hidden=!p.desc;
    const meta=[...(p.meta||DETAIL_META),['컬러','']];
    $('#miMeta').innerHTML=meta.map(([k,v])=>`<dt>${k}</dt><dd>${k==='컬러'?`<div class="mi-swatch">${p.sw.map(c=>`<i style="background:${c}" title="${c}"></i>`).join('')}</div>`:v}</dd>`).join('');
    $('#miPoints').innerHTML=p.points.map(t=>`<li>${t}</li>`).join('');
    // 원본 통이미지는 모달을 여는 시점에 src를 할당해 로드 (초기 LCP 최적화)
    mv.classList.add('is-loading');
    mv.innerHTML=`<img alt="${p.title} 전체 디자인" width="${p.w}" height="${p.h}"><div class="mv-end"><span>${p.no}. ${p.title} — END</span><button data-next>다음 작업물 보기 ${ICON.arrowR}</button></div>`;
    const img=$('img',mv); img.onload=()=>{img.classList.add('is-loaded');mv.classList.remove('is-loading')}; img.src=p.img+'.webp';
    scroller.scrollTop=0;
  };
  const open=(k,i)=>{
    kind=k; list=k==='web'?WEB:DETAIL; modal.classList.toggle('is-web',k==='web');
    lastFocus=document.activeElement; fill(i);
    const sw=innerWidth-document.documentElement.clientWidth;
    document.documentElement.classList.add('is-locked'); document.body.style.paddingRight=sw+'px';
    modal.classList.add('is-open'); modal.setAttribute('aria-hidden','false');
    requestAnimationFrame(()=>requestAnimationFrame(()=>modal.classList.add('is-in')));
    $('.mi-close',modal).focus({preventScroll:true});
    $('#fcta').classList.remove('is-show');
  };
  const close=()=>{
    modal.classList.remove('is-in'); modal.setAttribute('aria-hidden','true');
    setTimeout(()=>{modal.classList.remove('is-open'); document.documentElement.classList.remove('is-locked'); document.body.style.paddingRight=''; lastFocus&&lastFocus.focus({preventScroll:true});},350);
  };
  $('#dpGrid').addEventListener('click',e=>{const c=e.target.closest('.dp-card'); if(c) open('detail',+c.dataset.idx);});
  $('#tplTrack').addEventListener('click',e=>{const c=e.target.closest('.tc'); if(c) open('web',+c.dataset.idx);});
  modal.addEventListener('click',e=>{ if(e.target.closest('[data-close]')) close(); if(e.target.closest('[data-next]')) fill(cur+1); if(e.target===scroller||e.target.classList.contains('modal-wrap')) close(); });
  $('#miPrev').addEventListener('click',()=>fill(cur-1));
  $('#miNext').addEventListener('click',()=>fill(cur+1));
  document.addEventListener('keydown',e=>{
    if(!modal.classList.contains('is-open')) return;
    if(e.key==='Escape') close(); else if(e.key==='ArrowLeft') fill(cur-1); else if(e.key==='ArrowRight') fill(cur+1);
  });
}

/* init */
renderWeb(); renderDetailGrid(); renderTicker();
initHeader(); initNavigation(); initHero(); initScrollFill(); initReveal(); initMiniFlow(); initTplSwiper(); initFloatingCta(); initCopyEmail(); initViewerModal();
