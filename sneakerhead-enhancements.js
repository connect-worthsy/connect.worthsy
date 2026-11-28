/* WORTHSY Sneakerhead page interactions and motion */
(function(){
  'use strict';
  if(window.__wsySneakerEnhancements)return;
  window.__wsySneakerEnhancements=true;

  const $=id=>document.getElementById(id);
  const body=document.body;
  const grid=$('productGrid');
  const hero=$('brandShowcase');
  const modal=$('sneakerModal');
  const reduceMotion=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)');
  body.classList.add('sneakerhead-ready');

  // Reveal refreshed cards as they enter the viewport, without changing catalogue data.
  let revealObserver=null;
  if('IntersectionObserver' in window && !(reduceMotion&&reduceMotion.matches)){
    revealObserver=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },{threshold:.08,rootMargin:'0px 0px 50px 0px'});
  }
  function revealWithin(root){
    if(!root)return;
    root.querySelectorAll('.card,.brand-btn').forEach((el,index)=>{
      el.classList.add('sh-reveal');
      el.style.transitionDelay=reduceMotion&&reduceMotion.matches?'0ms':Math.min(index%12,11)*28+'ms';
      if(revealObserver)revealObserver.observe(el);
      else el.classList.add('is-visible');
    });
  }
  revealWithin(document);
  if(grid&&'MutationObserver' in window){
    const gridObserver=new MutationObserver(()=>revealWithin(grid));
    gridObserver.observe(grid,{childList:true});
  }

  // Let the hero carousel rest when it is not being viewed or the visitor is interacting.
  function pauseHero(){
    if(window.worthsyBrandTimer){
      clearInterval(window.worthsyBrandTimer);
      window.worthsyBrandTimer=null;
    }
  }
  function resumeHero(){
    const brandFilter=$('brandFilter');
    if(document.hidden || (reduceMotion&&reduceMotion.matches) ||
       (brandFilter&&brandFilter.value) || !hero ||
       hero.matches(':hover') || hero.contains(document.activeElement))return;
    if(typeof window.initBrandShowcase==='function' && !window.worthsyBrandTimer)window.initBrandShowcase();
  }
  if(hero){
    hero.addEventListener('mouseenter',pauseHero);
    hero.addEventListener('mouseleave',resumeHero);
    hero.addEventListener('focusin',pauseHero);
    hero.addEventListener('focusout',resumeHero);
    document.addEventListener('visibilitychange',()=>document.hidden?pauseHero():resumeHero());
    if(reduceMotion)reduceMotion.addEventListener('change',()=>reduceMotion.matches?pauseHero():resumeHero());
    if(reduceMotion&&reduceMotion.matches)pauseHero();
  }

  // Keep product imagery tidy as images arrive from different retailer CDNs.
  if(grid){
    const markLoaded=img=>{
      if(img&&img.complete&&img.naturalWidth>0)img.classList.add('is-loaded');
    };
    grid.addEventListener('load',event=>{
      if(event.target&&event.target.tagName==='IMG')event.target.classList.add('is-loaded');
    },true);
    grid.querySelectorAll('img').forEach(markLoaded);
    const imageObserver=new MutationObserver(()=>{
      grid.querySelectorAll('img:not([data-sh-image-watched])').forEach(img=>{
        img.dataset.shImageWatched='1';
        markLoaded(img);
      });
    });
    imageObserver.observe(grid,{childList:true,subtree:true});
  }

  // Clear search/filter state in one predictable action.
  const clear=$('clearSneakerFilters');
  if(clear){
    clear.addEventListener('click',()=>{
      const search=$('search'),brand=$('brandFilter'),type=$('typeFilter'),sort=$('sort');
      if(search)search.value='';
      if(brand)brand.value='';
      if(type)type.value='';
      if(sort)sort.value='trending';
      const brandButtons=$('brandStrip');
      if(brandButtons)brandButtons.querySelectorAll('.brand-btn').forEach(button=>button.classList.toggle('active',!button.dataset.brand));
      if(typeof window.applyBrandTheme==='function')window.applyBrandTheme('');
      if(typeof window.render==='function')window.render();
      if(search)search.focus();
      resumeHero();
    });
  }

  // Return keyboard focus to the card that opened the comparison dialog.
  let lastProductTrigger=null;
  if(grid){
    grid.addEventListener('click',event=>{
      const card=event.target.closest('[data-product-index]');
      if(card)lastProductTrigger=card;
    },true);
    grid.addEventListener('keydown',event=>{
      const card=event.target.closest('[data-product-index]');
      if(card&&(event.key==='Enter'||event.key===' '))lastProductTrigger=card;
    },true);
  }
  function restoreProductFocus(){
    window.setTimeout(()=>{
      if(modal&&modal.hidden&&lastProductTrigger&&lastProductTrigger.isConnected){
        lastProductTrigger.focus({preventScroll:true});
      }
    },0);
  }
  // If a product is opened from a deep link while the mobile drawer is open,
  // close that drawer through its own control before showing the comparison dialog.
  if(modal&&'MutationObserver' in window){
    const drawerObserver=new MutationObserver(()=>{
      if(!modal.hidden&&window.matchMedia('(max-width:800px)').matches&&body.classList.contains('wm-open')){
        const menuButton=$('wm-menu');
        if(menuButton)menuButton.click();
        else body.classList.remove('wm-open');
      }
    });
    drawerObserver.observe(modal,{attributes:true,attributeFilter:['hidden']});
  }

  if(modal){
    modal.addEventListener('click',event=>{
      if(event.target===modal||event.target.closest('#modalClose'))restoreProductFocus();
    });
    modal.addEventListener('keydown',event=>{
      if(event.key!=='Tab')return;
      const focusable=Array.from(modal.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])'))
        .filter(el=>!el.hidden&&el.getClientRects().length);
      if(!focusable.length)return;
      const first=focusable[0],last=focusable[focusable.length-1];
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
    });
    document.addEventListener('keydown',event=>{
      if(event.key==='Escape'&&!modal.hidden)restoreProductFocus();
    });
  }
})();