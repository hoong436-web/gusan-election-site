
document.addEventListener('DOMContentLoaded',()=>{
 const group=document.querySelector('.navgroup'), trigger=document.querySelector('.navtrigger');
 if(trigger&&group){trigger.addEventListener('click',()=>{const open=group.classList.toggle('open');trigger.setAttribute('aria-expanded',String(open));});document.addEventListener('click',e=>{if(!group.contains(e.target)){group.classList.remove('open');trigger.setAttribute('aria-expanded','false')}})}
 const menu=document.querySelector('.mainnav'), mobile=document.querySelector('.mobile-toggle');
 if(mobile&&menu) mobile.addEventListener('click',()=>menu.classList.toggle('mobile-open'));
 document.querySelectorAll('[data-heart]').forEach(btn=>{
   const key='gusan-heart-'+btn.dataset.heart;
   let count=Number(localStorage.getItem(key)||0);
   let liked=localStorage.getItem(key+'-liked')==='1';
   const paint=()=>{btn.classList.toggle('active',liked);btn.innerHTML=(liked?'♥':'♡')+' <span>'+count+'</span>';};
   paint();
   btn.addEventListener('click',()=>{liked=!liked;count=Math.max(0,count+(liked?1:-1));localStorage.setItem(key,String(count));localStorage.setItem(key+'-liked',liked?'1':'0');paint();});
 });
});
