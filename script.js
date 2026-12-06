document.addEventListener('DOMContentLoaded',()=>{
 const nav=document.querySelector('.mainnav');
 const mobile=document.querySelector('.mobile-toggle');
 mobile?.addEventListener('click',()=>{const open=nav.classList.toggle('mobile-open');mobile.setAttribute('aria-expanded',String(open));mobile.textContent=open?'✕　메뉴 닫기':'☰　전체 메뉴';});
 document.querySelectorAll('.navtrigger').forEach(btn=>btn.addEventListener('click',()=>{const group=btn.closest('.navgroup');const open=group.classList.toggle('open');btn.setAttribute('aria-expanded',String(open));}));
 document.querySelectorAll('[data-heart]').forEach(btn=>{const key='gusan-heart-'+btn.dataset.heart;const count=Number(btn.dataset.count||0);const active=localStorage.getItem(key)==='1';let value=count+(active?1:0);const render=()=>{btn.innerHTML=(active?'♥':'♡')+' <span>'+value.toLocaleString('ko-KR')+'</span>';btn.classList.toggle('active',active);btn.setAttribute('aria-pressed',String(active));};let on=active;render();btn.addEventListener('click',()=>{if(on){on=false;value=Math.max(count,value-1);localStorage.removeItem(key);}else{on=true;value+=1;localStorage.setItem(key,'1');}btn.innerHTML=(on?'♥':'♡')+' <span>'+value.toLocaleString('ko-KR')+'</span>';btn.classList.toggle('active',on);btn.setAttribute('aria-pressed',String(on));});});
});
document.addEventListener('DOMContentLoaded',()=>{
 const open=document.getElementById('archiveOpen'), reveal=document.getElementById('archiveReveal');
 open?.addEventListener('click',()=>{const visible=reveal.classList.toggle('visible');open.setAttribute('aria-expanded',String(visible));open.textContent=visible?'기록 접기　↑':'기록 열람 요청　→';if(visible)reveal.scrollIntoView({behavior:'smooth',block:'start'});});
});
