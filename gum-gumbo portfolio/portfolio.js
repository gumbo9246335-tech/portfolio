(()=>{
  const header=document.querySelector('.portfolio-header');
  const nav=document.querySelector('.portfolio-nav');
  const toggle=document.querySelector('.nav-toggle');
  const progress=document.querySelector('.story-progress i');
  const intro=document.querySelector('.film-intro');
  const contact=document.querySelector('.film-contact');
  let frame=0;
  let lastScrollY=window.scrollY;
  let scrollDirection='down';

  toggle?.addEventListener('click',()=>{
    const expanded=toggle.getAttribute('aria-expanded')==='true';
    toggle.setAttribute('aria-expanded',String(!expanded));
    toggle.setAttribute('aria-label',expanded?'Открыть меню':'Закрыть меню');
    nav?.classList.toggle('is-open',!expanded);
  });
  nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    toggle?.setAttribute('aria-expanded','false');
    toggle?.setAttribute('aria-label','Открыть меню');
    nav.classList.remove('is-open');
  }));

  const examples=document.querySelectorAll('.film-card[data-project]');
  const feedback=document.querySelector('.choice-feedback');
  const choices=document.querySelector('.choice-options');
  const messages={
    cherta:'Показал проект с выразительным характером и своим настроением.',
    restart:'Выделил спокойный и понятный сервисный сайт.',
    all:'Оба примера остаются рядом — можно сравнить без спешки.'
  };
  document.querySelectorAll('[data-choice]').forEach(button=>button.addEventListener('click',()=>{
    const selected=button.dataset.choice;
    document.querySelectorAll('[data-choice]').forEach(option=>option.setAttribute('aria-pressed',String(option===button)));
    examples.forEach(example=>example.classList.toggle('is-selected',selected!=='all'&&example.dataset.project===selected));
    choices?.classList.add('has-choice');
    if(feedback)feedback.textContent=messages[selected]||messages.all;
  }));

  const reveals=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(!entry.isIntersecting)return;
      if(scrollDirection==='up')entry.target.classList.add('no-reveal-motion');
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }),{threshold:.12,rootMargin:'0px 0px -28px 0px'});
    reveals.forEach(element=>observer.observe(element));
  }else reveals.forEach(element=>element.classList.add('is-visible'));

  function syncScroll(){
    frame=0;
    const currentScrollY=window.scrollY;
    if(currentScrollY!==lastScrollY)scrollDirection=currentScrollY>lastScrollY?'down':'up';
    lastScrollY=currentScrollY;
    const max=document.documentElement.scrollHeight-window.innerHeight;
    if(progress)progress.style.transform=`scaleX(${max>0?window.scrollY/max:0})`;
    const dark=!!intro&&!!contact&&window.scrollY+76>=intro.offsetTop+intro.offsetHeight&&window.scrollY+76<contact.offsetTop;
    header?.classList.toggle('is-dark',dark);
  }
  window.addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(syncScroll)},{passive:true});
  window.addEventListener('resize',syncScroll,{passive:true});
  syncScroll();
})();
