(()=>{
 const nav=document.querySelector('.site-nav');
 const toggle=document.querySelector('.nav-toggle');
 if(toggle&&nav){
   const close=()=>{nav.classList.remove('is-open');toggle.classList.remove('is-open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Åbn menu');document.body.classList.remove('menu-open')};
   toggle.addEventListener('click',()=>{const opening=!nav.classList.contains('is-open');if(opening){nav.classList.add('is-open');toggle.classList.add('is-open');toggle.setAttribute('aria-expanded','true');toggle.setAttribute('aria-label','Luk menu');document.body.classList.add('menu-open')}else close()});
   nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',close));
   document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
 }
 const filters=[...document.querySelectorAll('.filter')];
 const cards=[...document.querySelectorAll('#tech-grid .tech-card')];
 filters.forEach(btn=>btn.addEventListener('click',()=>{
  const selected=btn.dataset.filter;
  filters.forEach(f=>{const active=f===btn;f.classList.toggle('is-active',active);f.setAttribute('aria-pressed',String(active))});
  cards.forEach(card=>{const show=selected==='alle'||card.dataset.tags.split(' ').includes(selected);card.hidden=!show});
 }));
 const prefersReduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!prefersReduced&&'IntersectionObserver'in window){
   const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.06,rootMargin:'0px 0px 70px 0px'});
   document.querySelectorAll('.tech-card,.learning-card,.year-grid article,.principles article').forEach(el=>{el.classList.add('reveal');observer.observe(el)});
 }
})();
