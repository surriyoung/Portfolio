'use strict';
/* =========================================================
   DATA — 홈 대표 작업 / 상세페이지 (전체 목록은 data.js)
   ========================================================= */
/* 홈 대표 작업 — data.js FEATURED 기준 */
const WEB = FEATURED.map(id=>PROJECTS.find(p=>p.id===id));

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
   Render
   ========================================================= */
function renderWeb(){
  $('#tplTrack').innerHTML = WEB.map((p,i)=>`
    <button class="tc${p.ing && !Lock.isOpen() ? ' is-locked' : ''}" data-idx="${i}" aria-label="${p.title} 전체 디자인 보기">
      <div class="tc-thumb"><img src="${p.thumb}" alt="${p.title} 메인 페이지 상단" width="960" height="600" loading="lazy" draggable="false">${p.ing && !Lock.isOpen() ? `<span class="tc-lock" aria-hidden="true">${ICON.lock}</span>` : ''}${p.ing ? '<span class="tc-ing">진행 중</span>' : ''}<span class="ibtn">${ICON.arrowUR}</span></div>
      <div class="tc-info"><div><h3>${p.title}</h3><p>${p.sub||''}</p></div><span class="cat" style="--cb:${p.cb};--cf:${p.cf}">${p.cat}</span></div>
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
    <a href="portfolio.html" class="dp-more rv" style="--i:3"><div><b>홈페이지 작업이<br>더 궁금하다면</b><p>퍼블리싱·디자인·웹앱 작업 ${PROJECTS.length}건을 연도별로 정리했습니다.</p></div><span class="ibtn">${ICON.arrowR}</span></a>`;
  $('#fctaThumbs').innerHTML = PROJECTS.filter(p=>p.thumb&&!p.ing).slice(0,3).map(p=>`<i><img src="${p.thumb}" alt="" loading="lazy"></i>`).join('');
}
function renderTicker(){
  const items=[['Ps','Photoshop','#E4F1FF','#001E36','#31A8FF'],['Fg','Figma','#F4EEFF','#1E1E1E','#CCABFF'],['Ai','Illustrator','#FFEFD5','#330000','#FF9A00'],['H5','HTML5','#FDE8EE','#E44D26','#fff'],['C3','CSS3','#E1F4FD','#0046FF','#fff'],['JS','JavaScript','#FFF6CC','#FFD600','#191F28'],['Gs','GSAP','#E6F6EF','#0F1115','#88CE02'],['Sw','Swiper','#E4F1FF','#0080FF','#fff'],['Fl','Flutter','#E1F4FD','#02569B','#8CD2F5'],['Rw','반응형 웹','#E4F1FF','#fff','#0046FF'],['G5','그누보드','#F4F5F7','#191F28','#fff'],['Wa','웹접근성','#FFF6CC','#0F1115','#FFD600']];
  const one=items.map(([g,l,bg,ib,ic])=>`<div class="tk"><div class="tk-ico" style="--c:${bg}"><b style="background:${ib};color:${ic}">${g}</b></div><span>${l}</span></div>`).join('');
  $('#ticker').innerHTML=one+one;
}

/* =========================================================
   Interactions
   ========================================================= */
function initNavigation(){
  const secs=$$('[data-sec]'), links=$$('#dotNav a'), dot=$('#dotNav');
  const spy=()=>{
    const mid=innerHeight*.4; let cur='';
    secs.forEach(s=>{const r=s.getBoundingClientRect(); if(r.top<=mid&&r.bottom>mid) cur=s.id;});
    links.forEach(l=>l.classList.toggle('is-active',l.hash==='#'+cur));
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
  /* 한 줄씩 순서대로 채움 — 윗줄이 다 채워지면 다음 줄 시작 */
  const tit=$('#fillTit'), lines=$$('.fill',tit), n=lines.length;
  const run=()=>{
    const r=tit.getBoundingClientRect();
    const p=clamp01((innerHeight*.8-r.top)/(innerHeight*.55));
    lines.forEach((l,i)=>{l.style.backgroundPosition=`${100-clamp01(p*n-i)*100}% 0`;});
  };
  addEventListener('scroll',run,{passive:true}); addEventListener('resize',run); run();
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
  /* 맨 위·맨 아래가 아니면 항상 노출 */
  const el=$('#fcta');
  const run=()=>{
    const atTop=scrollY<=10, atBottom=innerHeight+scrollY>=document.documentElement.scrollHeight-10;
    el.classList.toggle('is-show',!atTop&&!atBottom&&!document.documentElement.classList.contains('is-locked'));
  };
  addEventListener('scroll',run,{passive:true}); addEventListener('resize',run); run();
}
function initViewer(){
  const webItems = WEB.map(toViewItem);
  const detailItems = DETAIL.map(p=>({
    title:p.title, cat:p.cat, cb:p.cb, cf:p.cf, meta:DETAIL_META, sw:p.sw,
    blocks:[['디자인 포인트',p.points]], pages:[{name:'상세페이지',src:p.img+'.webp',w:p.w,h:p.h}]
  }));
  $('#tplTrack').addEventListener('click',e=>{const c=e.target.closest('.tc'); if(c) Viewer.open(webItems,+c.dataset.idx);});
  $('#dpGrid').addEventListener('click',e=>{const c=e.target.closest('.dp-card'); if(c) Viewer.open(detailItems,+c.dataset.idx,{kind:'detail'});});
}

/* init */
$('#pfTotal').textContent=PROJECTS.length; $('#fctaTotal').textContent=PROJECTS.length+'건';
renderWeb(); renderDetailGrid(); renderTicker();
document.addEventListener('pf-unlock',renderWeb);
initHeader(); initNavigation(); initHero(); initScrollFill(); initReveal(); initMiniFlow(); initTplSwiper(); initFloatingCta(); initCopyEmail(); initViewer();
