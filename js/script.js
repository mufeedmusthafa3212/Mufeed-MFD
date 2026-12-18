// Tag every section's content for scroll reveal (runs first so the observer below picks it up)
(function(){
  function tag(sel,type,step){
    document.querySelectorAll(sel).forEach(function(el,i){
      el.classList.add('reveal');
      if(type) el.classList.add(type);
      el.style.setProperty('--d',(step?Math.min(i%4,3)*step:0)+'s');
    });
  }
  tag('.head','',0);
  tag('#about .col-md-5','from-left',0);
  tag('#about .col-md-7','from-right',0);
  tag('#skills .row > [class*="col-"]','',.12);
  tag('.chips','',0);
  tag('#education .col-lg-6:nth-child(1)','from-left',0);
  tag('#education .col-lg-6:nth-child(2)','from-right',0);
  tag('#projects .row > [class*="col-"]','zoom-in',.12);
  tag('#certificates .row > [class*="col-"]','zoom-in',.15);
  tag('.stats > [class*="col-"]','',.12);
  tag('#contact .col-lg-5','from-left',0);
  tag('#contact .col-lg-7','from-right',0);
  tag('.foot .container','',0);
})();

(function(){
  var yr=document.getElementById('yr'); if(yr) yr.textContent=new Date().getFullYear();

  // Reveal on scroll
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
    els.forEach(function(el){io.observe(el);});
  } else { els.forEach(function(el){el.classList.add('in');}); }

  // Certificate preview
  var modalEl=document.getElementById('certModal'), modal=new bootstrap.Modal(modalEl);
  document.querySelectorAll('.cert, .zoom').forEach(function(b){
    b.addEventListener('click',function(){
      var src=b.dataset.img||b.getAttribute('src');document.getElementById('certImg').src=src;
      document.getElementById('certImg').alt=b.dataset.title;
      document.getElementById('certTitle').textContent=b.dataset.title;
      modal.show();
    });
  });

  // Close mobile menu after clicking a link
  document.querySelectorAll('#menu .nav-link').forEach(function(l){
    l.addEventListener('click',function(){
      var m=document.getElementById('menu');
      if(m.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(m).hide();
    });
  });

  // Contact form opens the visitor's email app (no backend needed)
  document.getElementById('contactForm').addEventListener('submit',function(e){
    e.preventDefault();
    var n=document.getElementById('cname').value, m=document.getElementById('cmail').value, t=document.getElementById('cmsg').value;
    location.href='mailto:mufeedmusthafa3212@gmail.com?subject='+encodeURIComponent('Portfolio enquiry from '+n)+'&body='+encodeURIComponent(t+'\n\nFrom: '+n+' ('+m+')');
  });
})();

// Animated counters
(function(){
  var cs=document.querySelectorAll('.count');
  function run(el){var to=+el.dataset.to,suf=el.dataset.suffix||'',t0=null;
    function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/1200,1);el.textContent=Math.round(to*p)+(p===1?suf:'');if(p<1)requestAnimationFrame(step);}
    requestAnimationFrame(step);}
  if('IntersectionObserver' in window){
    var o=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){run(x.target);o.unobserve(x.target);}});},{threshold:.5});
    cs.forEach(function(c){o.observe(c);});
  } else cs.forEach(function(c){c.textContent=c.dataset.to+(c.dataset.suffix||'');});
})();

// Navbar background on scroll
(function(){var n=document.getElementById('mainNav');function f(){n.classList.toggle('scrolled',window.scrollY>40);}f();window.addEventListener('scroll',f,{passive:true});})();


// 3D skill cube: auto-spin + drag + scroll-linked rotation
(function(){
  var cube=document.getElementById('skillCube'); if(!cube) return;
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rx=-22,ry=25,drag=false,px=0,py=0,visible=false,lastY=window.scrollY;
  function draw(){cube.style.transform='rotateX('+rx+'deg) rotateY('+ry+'deg)';}
  function loop(){ if(visible){ if(!drag&&!reduce) ry+=0.4; draw(); } requestAnimationFrame(loop); }
  new IntersectionObserver(function(e){visible=e[0].isIntersecting;}).observe(cube);
  window.addEventListener('scroll',function(){ if(visible&&!reduce){ry+=(window.scrollY-lastY)*0.25;} lastY=window.scrollY; },{passive:true});
  cube.addEventListener('pointerdown',function(e){drag=true;px=e.clientX;py=e.clientY;cube.setPointerCapture(e.pointerId);});
  cube.addEventListener('pointermove',function(e){ if(!drag) return; ry+=(e.clientX-px)*0.6; rx=Math.max(-70,Math.min(70,rx-(e.clientY-py)*0.6)); px=e.clientX;py=e.clientY; });
  ['pointerup','pointercancel'].forEach(function(t){cube.addEventListener(t,function(){drag=false;});});
  draw(); requestAnimationFrame(loop);
})();

// 3D tilt on cards (mouse devices only)
(function(){
  if(!window.matchMedia('(hover: hover)').matches||window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.tile,.proj,.cert').forEach(function(el){
    el.addEventListener('mousemove',function(e){
      var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      el.style.transform='perspective(900px) rotateX('+(-y*10)+'deg) rotateY('+(x*12)+'deg) translateY(-6px)';
    });
    el.addEventListener('mouseleave',function(){el.style.transform='';});
  });
})();
