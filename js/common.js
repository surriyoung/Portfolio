'use strict';
/* 공통 — 헬퍼 · 헤더 · 등장 효과 · 이메일 복사 */
const $ = (s,c=document)=>c.querySelector(s);
const $$ = (s,c=document)=>[...c.querySelectorAll(s)];
const ICON = {
  arrowUR:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  arrowR:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
  expand:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>'
};
const clamp01 = v=>Math.min(Math.max(v,0),1);

function initHeader(){
  const hd=$('#header'), menu=$('#hdMenu'), gnb=$('#gnb');
  const on=()=>hd.classList.toggle('is-scrolled',scrollY>20);
  addEventListener('scroll',on,{passive:true}); on();
  menu.addEventListener('click',()=>{const o=gnb.classList.toggle('is-open');menu.setAttribute('aria-expanded',o)});
  $$('a',gnb).forEach(a=>a.addEventListener('click',()=>{gnb.classList.remove('is-open');menu.setAttribute('aria-expanded',false)}));
}
function initReveal(){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -15% 0px'});
  $$('.rv').forEach(el=>io.observe(el));
}
function initCopyEmail(){
  const toast=$('#toast'); let tm;
  $$('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{
    const v=b.dataset.copy;
    try{await navigator.clipboard.writeText(v)}catch(e){const ta=document.createElement('textarea');ta.value=v;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(_){}ta.remove()}
    toast.classList.add('is-show'); clearTimeout(tm); tm=setTimeout(()=>toast.classList.remove('is-show'),2200);
  }));
}
