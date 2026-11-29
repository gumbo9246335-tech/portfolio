(()=>{
  const translations={
    ru:{'page-title':'Портфолио — сайты с характером','meta-description':'Портфолио веб-дизайна и разработки: сайты для барбершопа и автосервиса.','brand-aria':'Портфолио — наверх','brand-title':'ПОРТФОЛИО','brand-subtitle':'ВЕБ-ДИЗАЙН · РАЗРАБОТКА','nav-label':'Основная навигация','nav-work':'Примеры','nav-choice':'Выбор стиля','nav-contact':'Контакт','language-label':'Язык','header-cta':'Написать','showreel-disclaimer':'ВИЗУАЛЬНЫЕ РЕФЕРЕНСЫ · НЕ ПРОЕКТЫ ПОРТФОЛИО','intro-eyebrow':'НЕБОЛЬШОЕ ПОРТФОЛИО · 2026','intro-title':'Хочешь<br><em>сайт?</em>','intro-copy':'Посмотри, каким разным он может быть.<br>Пара идей — и немного движения.','intro-link':'Смотреть примеры','side-note':'ЛИСТАЙ В СВОЁМ ТЕМПЕ','reel-eyebrow':'НЕСКОЛЬКО ПРИМЕРОВ','reel-title':'Вот два сайта.<br><em>Два разных стиля.</em>','reel-copy':'Барбершоп и автосервис. Оба сайта видны сразу: нажми на превью, чтобы открыть его целиком.','barber-top':'ПРИМЕР 01 · САЙТ БАРБЕРШОПА','barber-preview-title':'Превью сайта барбершопа ЧЕРТА','open-hint':'НАЖМИ, ЧТОБЫ ОТКРЫТЬ САЙТ ЦЕЛИКОМ ↗︎','barber-summary':'Барбершоп · выразительный и тёплый','open-site':'Открыть сайт ↗︎','auto-top':'ПРИМЕР 02 · САЙТ АВТОСЕРВИСА','auto-preview-title':'Превью сайта автосервиса РЕСТАРТ','auto-summary':'Автосервис · сдержанный и ясный','reel-cue':'БАРБЕРШОП · АВТОСЕРВИС','reel-counter':'ДВА ПОЛНЫХ ПРЕВЬЮ','choice-eyebrow':'МОЖНО ПО-РАЗНОМУ','choice-title':'Какое настроение<br>вам <em>ближе?</em>','choice-copy':'Выбери пример — и он чуть ярче проявится на экране. Это только отправная точка: будущий сайт может быть совсем другим.','choice-label':'Выбрать направление сайта','choice-cherta':'С характером','choice-cherta-small':'Стиль · индивидуальность · детали','choice-restart':'Спокойно и ясно','choice-restart-small':'Порядок · доверие · удобство','choice-all':'Пока присматриваюсь','choice-all-small':'Покажи оба примера','feedback-cherta':'Показал проект с выразительным характером и своим настроением.','feedback-restart':'Выделил спокойный и понятный сервисный сайт.','feedback-all':'Оба примера остаются рядом — можно сравнить без спешки.','choice-return':'Вернуться к примерам','choice-bottom':'СВОЙ СТИЛЬ НАЙДЁТСЯ В РАЗГОВОРЕ','contact-eyebrow':'ЗА КАДРОМ','contact-title':'Дальше будет<br><em>ваша история.</em>','contact-copy':'Обсудим вашу идею и подберём подходящий формат сайта.','footer-note':'Собрано с вниманием к деталям · 2026','back-top':'НАВЕРХ ↑','menu-open':'Открыть меню','menu-close':'Закрыть меню'},
    ro:{'page-title':'Portofoliu — site-uri cu personalitate','meta-description':'Portofoliu de design și dezvoltare web: site-uri pentru o frizerie și un service auto.','brand-aria':'Portofoliu — sus','brand-title':'PORTOFOLIU','brand-subtitle':'WEB DESIGN · DEZVOLTARE','nav-label':'Navigare principală','nav-work':'Proiecte','nav-choice':'Alege stilul','nav-contact':'Contact','language-label':'Limba','header-cta':'Scrie-mi','showreel-disclaimer':'REFERINȚE VIZUALE · NU SUNT PROIECTE DIN PORTOFOLIU','intro-eyebrow':'PORTOFOLIU MIC · 2026','intro-title':'Vrei un<br><em>site?</em>','intro-copy':'Vezi cât de diferit poate arăta.<br>Câteva idei și puțină mișcare.','intro-link':'Vezi proiectele','side-note':'DERULEAZĂ ÎN RITMUL TĂU','reel-eyebrow':'CÂTEVA EXEMPLE','reel-title':'Iată două site-uri.<br><em>Două stiluri diferite.</em>','reel-copy':'O frizerie și un service auto. Apasă pe previzualizare pentru a deschide fiecare site.','barber-top':'EXEMPLUL 01 · SITE DE FRIZERIE','barber-preview-title':'Previzualizare site frizerie ЧЕРТА','open-hint':'APASĂ PENTRU A DESCHIDE SITE-UL ↗︎','barber-summary':'Frizerie · expresivă și primitoare','open-site':'Deschide site-ul ↗︎','auto-top':'EXEMPLUL 02 · SITE DE SERVICE AUTO','auto-preview-title':'Previzualizare site service auto РЕСТАРТ','auto-summary':'Service auto · clar și echilibrat','reel-cue':'FRIZERIE · SERVICE AUTO','reel-counter':'DOUĂ PREVIZUALIZĂRI COMPLETE','choice-eyebrow':'STILURI DIFERITE','choice-title':'Ce atmosferă<br>ți se <em>potrivește?</em>','choice-copy':'Alege un exemplu și îl vom evidenția. Este doar un punct de pornire — site-ul tău poate arăta cu totul altfel.','choice-label':'Alege direcția site-ului','choice-cherta':'Cu personalitate','choice-cherta-small':'Stil · individualitate · detalii','choice-restart':'Simplu și clar','choice-restart-small':'Ordine · încredere · ușurință','choice-all':'Încă mă uit','choice-all-small':'Arată-mi ambele exemple','feedback-cherta':'Am evidențiat proiectul expresiv, cu personalitate.','feedback-restart':'Am evidențiat site-ul de service auto, simplu și clar.','feedback-all':'Ambele exemple sunt aici — compară-le în ritmul tău.','choice-return':'Înapoi la exemple','choice-bottom':'STILUL POTRIVIT ÎL GĂSIM ÎMPREUNĂ','contact-eyebrow':'DINCOLO DE ECRAN','contact-title':'Urmează<br><em>povestea ta.</em>','contact-copy':'Povestește-mi ideea ta și alegem formatul potrivit pentru site.','footer-note':'Creat cu atenție la detalii · 2026','back-top':'SUS ↑','menu-open':'Deschide meniul','menu-close':'Închide meniul'},
    en:{'page-title':'Portfolio — websites with character','meta-description':'Web design and development portfolio: websites for a barbershop and an auto service.','brand-aria':'Portfolio — back to top','brand-title':'PORTFOLIO','brand-subtitle':'WEB DESIGN · DEVELOPMENT','nav-label':'Main navigation','nav-work':'Projects','nav-choice':'Choose a style','nav-contact':'Contact','language-label':'Language','header-cta':'Get in touch','showreel-disclaimer':'VISUAL REFERENCES · NOT PORTFOLIO PROJECTS','intro-eyebrow':'A SMALL PORTFOLIO · 2026','intro-title':'Need a<br><em>website?</em>','intro-copy':'See how different it can look.<br>A few ideas and a little motion.','intro-link':'View projects','side-note':'SCROLL AT YOUR OWN PACE','reel-eyebrow':'A FEW EXAMPLES','reel-title':'Here are two sites.<br><em>Two different styles.</em>','reel-copy':'A barbershop and an auto service. Tap a preview to open the full website.','barber-top':'EXAMPLE 01 · BARBERSHOP WEBSITE','barber-preview-title':'Preview of the ЧЕРТА barbershop website','open-hint':'TAP TO OPEN THE FULL WEBSITE ↗︎','barber-summary':'Barbershop · expressive and welcoming','open-site':'Open website ↗︎','auto-top':'EXAMPLE 02 · AUTO SERVICE WEBSITE','auto-preview-title':'Preview of the РЕСТАРТ auto service website','auto-summary':'Auto service · calm and clear','reel-cue':'BARBERSHOP · AUTO SERVICE','reel-counter':'TWO FULL PREVIEWS','choice-eyebrow':'THERE ARE MANY WAYS','choice-title':'Which mood<br>feels more <em>like you?</em>','choice-copy':'Choose an example to bring it into focus. It is only a starting point — your future website can look completely different.','choice-label':'Choose a website direction','choice-cherta':'Full of character','choice-cherta-small':'Style · individuality · details','choice-restart':'Calm and clear','choice-restart-small':'Order · trust · ease','choice-all':'Just looking around','choice-all-small':'Show me both examples','feedback-cherta':'Showing the expressive project with its own character.','feedback-restart':'Highlighting the calm, easy-to-follow service website.','feedback-all':'Both examples are here — take your time comparing them.','choice-return':'Back to the examples','choice-bottom':'WE’LL FIND YOUR STYLE TOGETHER','contact-eyebrow':'BEHIND THE SCENES','contact-title':'Next comes<br><em>your story.</em>','contact-copy':'Let’s talk about your idea and find the right website format.','footer-note':'Made with attention to detail · 2026','back-top':'BACK TO TOP ↑','menu-open':'Open menu','menu-close':'Close menu'}
  };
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
    const dictionary=translations[document.documentElement.lang]||translations.ru;
    toggle.setAttribute('aria-label',expanded?dictionary['menu-open']:dictionary['menu-close']);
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
  const messageKeys={cherta:'feedback-cherta',restart:'feedback-restart',all:'feedback-all'};
  document.querySelectorAll('[data-choice]').forEach(button=>button.addEventListener('click',()=>{
    const selected=button.dataset.choice;
    document.querySelectorAll('[data-choice]').forEach(option=>option.setAttribute('aria-pressed',String(option===button)));
    examples.forEach(example=>example.classList.toggle('is-selected',selected!=='all'&&example.dataset.project===selected));
    choices?.classList.add('has-choice');
    if(feedback)feedback.textContent=translations[document.documentElement.lang]?.[messageKeys[selected]]||translations.ru['feedback-all'];
  }));

  const languageSelect=document.querySelector('.language-switcher select');
  function setLanguage(language){
    const selected=translations[language]?language:'ru';
    const dictionary=translations[selected];
    document.documentElement.lang=selected;
    document.querySelectorAll('[data-i18n]').forEach(element=>{const value=dictionary[element.dataset.i18n];if(value)element.innerHTML=value});
    document.querySelectorAll('[data-i18n-aria]').forEach(element=>{const value=dictionary[element.dataset.i18nAria];if(value)element.setAttribute('aria-label',value)});
    document.querySelectorAll('[data-i18n-title]').forEach(element=>{const value=dictionary[element.dataset.i18nTitle];if(value)element.title=value});
    document.querySelectorAll('[data-i18n-content]').forEach(element=>{const value=dictionary[element.dataset.i18nContent];if(value)element.content=value});
    document.title=dictionary['page-title'];
    if(languageSelect)languageSelect.value=selected;
    toggle?.setAttribute('aria-label',toggle.getAttribute('aria-expanded')==='true'?dictionary['menu-close']:dictionary['menu-open']);
    const selectedChoice=document.querySelector('[data-choice][aria-pressed="true"]');
    if(feedback&&selectedChoice)feedback.textContent=dictionary[messageKeys[selectedChoice.dataset.choice]]||dictionary['feedback-all'];
    try{localStorage.setItem('portfolio-language',selected)}catch{}
  }
  languageSelect?.addEventListener('change',()=>setLanguage(languageSelect.value));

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
  let savedLanguage='ru';
  try{savedLanguage=localStorage.getItem('portfolio-language')||'ru'}catch{}
  setLanguage(savedLanguage);
})();
