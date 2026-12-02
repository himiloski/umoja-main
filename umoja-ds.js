/* Umoja shared header behavior: surface on scroll, phone menu, current
   page highlight, and the seasonal tryout button. */
(function(){
  var hdr=document.getElementById('ux-hdr'),burger=document.getElementById('ux-burger'),menu=document.getElementById('ux-menu');
  if(!hdr) return;
  function onScroll(){hdr.classList.toggle('scrolled',window.scrollY>24);}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  function setMenu(o){menu.classList.toggle('open',o);burger.classList.toggle('open',o);hdr.classList.toggle('menu-open',o);burger.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';}
  burger.addEventListener('click',function(){setMenu(!menu.classList.contains('open'));});
  menu.addEventListener('click',function(e){if(e.target.tagName==='A'&&!e.target.querySelector('.ux-caret'))setMenu(false);});

  /* Mark the current page in the menu. */
  var here=location.pathname.replace(/\.html$/,'').replace(/\/index$/,'/').replace(/\/$/,'')||'/';
  menu.querySelectorAll('.ux-submenu a, .ux-menu > li > a').forEach(function(a){
    var p=a.getAttribute('href').replace(/\.html$/,'').replace(/\/index$/,'/').replace(/\/$/,'')||'/';
    if(p===here) a.setAttribute('aria-current','page');
  });

  /* Seasonal navigation button. Set to "open" during the main tryout window. */
  var TRYOUT_WINDOW="closed";
  var o=TRYOUT_WINDOW==="open";
  var full=o?"Register for tryouts":"Request an evaluation";
  var short=o?"Tryouts":"Evaluation";
  var href=o?"https://app.playmetrics.com/signup?clubToken=TG9naW4tQ2x1Yi52MS0zMTM0LTE3OTQwODUyMjl8czYydVBoTW9OK1BNN2RBSFYzQnkwcFptQUJBREhXZkx3QllTbkZuWXNrTT0=&program_id=120909"
             :"https://app.playmetrics.com/signup?clubToken=TG9naW4tQ2x1Yi52MS0zMTM0LTE3OTQwODUyMjl8czYydVBoTW9OK1BNN2RBSFYzQnkwcFptQUJBREhXZkx3QllTbkZuWXNrTT0=&program_id=121071";
  var cta=document.getElementById('ux-nav-cta');
  function paint(){ if(!cta) return; cta.textContent=window.innerWidth<=640?short:full; cta.href=href; cta.setAttribute('aria-label',full); }
  paint();
  var t; window.addEventListener('resize',function(){clearTimeout(t);t=setTimeout(paint,120);});
})();
