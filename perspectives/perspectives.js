/* Perspectives page behaviour. Site chrome (menu, nav button) lives in /umoja-ds.js. */

/* 2. Perspectives: cards, empty state, reading time, copy link. */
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
  function href(a){return "/perspectives/"+a.slug+"/";}
  function meta(a){
    return '<div class="p-meta"><span class="by">'+esc(a.author)+(a.role?', '+esc(a.role):'')+'</span>'+
      (a.date?'<span class="sep">&bull;</span><time datetime="'+esc(a.date)+'">'+fmtDate(a.date)+'</time>':'')+'</div>';
  }
  function card(a){
    return '<a class="p-card" href="'+href(a)+'">'+
      '<div class="in">'+(a.topic?'<span class="lbl">'+esc(a.topic)+'</span>':'')+
      '<h3>'+esc(a.title)+'</h3><p class="ex">'+esc(a.excerpt)+'</p>'+meta(a)+'</div></a>';
  }
  function feature(a){
    return '<a class="p-feature" href="'+href(a)+'"><div class="tx">'+
      '<span class="lbl">Latest'+(a.topic?' &middot; '+esc(a.topic):'')+'</span>'+
      '<h3>'+esc(a.title)+'</h3><p class="ex">'+esc(a.excerpt)+'</p>'+meta(a)+
      '<span class="link-gold" style="margin-top:26px">Read <span class="a">&rarr;</span></span></div></a>';
  }

  /* Index page */
  var idx=document.getElementById("p-index");
  if(idx){
    var all=list(), empty=document.getElementById("p-empty");
    if(!all.length){ if(empty) empty.hidden=false; idx.hidden=true; }
    else{
      if(empty) empty.hidden=true;
      document.getElementById("p-featured").innerHTML=feature(all[0]);
      var rest=all.slice(1);
      document.getElementById("p-cards").innerHTML=rest.map(card).join("");
    }
  }

  /* Article page */
  var art=document.querySelector("[data-perspective]");
  if(art){
    var slug=art.getAttribute("data-perspective");
    var body=document.querySelector(".p-body"), rt=document.querySelector("[data-readtime]");
    if(body&&rt){
      var words=(body.textContent||"").trim().split(/\s+/).length;
      rt.textContent=Math.max(1,Math.round(words/230))+" min read";
    }
    var more=document.getElementById("p-more");
    if(more){
      var others=list().filter(function(a){return a.slug!==slug;}).slice(0,3);
      if(others.length){ document.getElementById("p-more-cards").innerHTML=others.map(card).join(""); more.hidden=false; }
    }
    var copy=document.getElementById("p-copy");
    if(copy&&navigator.clipboard){
      copy.addEventListener("click",function(){
        navigator.clipboard.writeText(location.href.split("#")[0]).then(function(){
          copy.textContent="Link copied"; setTimeout(function(){copy.textContent="Copy link";},2200);
        });
      });
    } else if(copy){ copy.hidden=true; }
  }
})();
