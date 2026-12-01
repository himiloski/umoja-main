/* Perspectives page behaviour.
   1. Site chrome: mobile menu and the seasonal nav button, copied from about.html.
      If TRYOUT_WINDOW changes on the other pages, change it here too. */

var burger=document.getElementById('burger'),menu=document.getElementById('menu');
burger.addEventListener('click',function(){var o=menu.classList.toggle('open');burger.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);});
menu.addEventListener('click',function(e){if(e.target.tagName==='A'&&!e.target.querySelector('.caret')){menu.classList.remove('open');burger.classList.remove('open');}});


/* Seasonal navigation CTA. "open" during the main tryout window. */
var TRYOUT_WINDOW = "closed";
(function(){
  var o=String(TRYOUT_WINDOW).toLowerCase()==="open";
  /* The full label runs into the brand and the Login button on a phone,
     so narrow screens get a shorter one. Same destination either way. */
  var full  = o ? "Register for Tryouts" : "Request an Evaluation";
  var short = o ? "Tryouts" : "Evaluation";
  var href  = o ? "https://app.playmetrics.com/signup?clubToken=TG9naW4tQ2x1Yi52MS0zMTM0LTE3OTQwODUyMjl8czYydVBoTW9OK1BNN2RBSFYzQnkwcFptQUJBREhXZkx3QllTbkZuWXNrTT0=&program_id=120909" : "https://app.playmetrics.com/signup?clubToken=TG9naW4tQ2x1Yi52MS0zMTM0LTE3OTQwODUyMjl8czYydVBoTW9OK1BNN2RBSFYzQnkwcFptQUJBREhXZkx3QllTbkZuWXNrTT0=&program_id=121071";
  function paint(){
    var narrow = window.innerWidth <= 640;
    ["nav-cta","nav-cta-m"].forEach(function(id){
      var e=document.getElementById(id);
      if(e){ e.textContent = narrow ? short : full; e.href = href;
             e.setAttribute("aria-label", full); }});
  }
  paint();
  var t; window.addEventListener("resize", function(){ clearTimeout(t); t=setTimeout(paint,120); });
})();

/* 2. Perspectives: the list of pieces and the reading-time-free byline. */
(function(){
  var MONTHS=["January","February","March","April","May","June","July","August","September","October","November","December"];
  function fmtDate(iso){
    var p=String(iso||"").split("-"); if(p.length<3) return iso||"";
    return MONTHS[parseInt(p[1],10)-1]+" "+parseInt(p[2],10)+", "+p[0];
  }
  function esc(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
  function list(){
    var a=(window.PERSPECTIVES||[]).filter(function(x){return x&&x.slug&&x.title&&!x.hidden;});
    return a.sort(function(x,y){return String(y.date).localeCompare(String(x.date));});
  }
  function item(a){
    return '<li class="px-item"><a href="/perspectives/'+esc(a.slug)+'/">'+
      '<time class="when" datetime="'+esc(a.date)+'">'+fmtDate(a.date)+'</time>'+
      '<div><h2>'+esc(a.title)+'</h2>'+(a.excerpt?'<p class="ex">'+esc(a.excerpt)+'</p>':'')+
      '<p class="by">'+esc(a.author)+(a.role?', '+esc(a.role):'')+'</p></div></a></li>';
  }

  /* Index page */
  var ul=document.getElementById("px-list");
  if(ul){
    var all=list();
    if(all.length){ ul.innerHTML=all.map(item).join(""); ul.hidden=false; }
    else{ var e=document.getElementById("px-empty"); if(e) e.hidden=false; }
  }

  /* Article page: other pieces underneath */
  var art=document.querySelector("[data-perspective]"), more=document.getElementById("pa-more");
  if(art&&more){
    var slug=art.getAttribute("data-perspective");
    var others=list().filter(function(a){return a.slug!==slug;}).slice(0,3);
    if(others.length){ document.getElementById("pa-more-list").innerHTML=others.map(item).join(""); more.hidden=false; }
  }
})();
