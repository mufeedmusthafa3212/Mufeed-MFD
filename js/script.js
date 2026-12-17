(function(){
  var yr=document.getElementById('yr'); if(yr) yr.textContent=new Date().getFullYear();

  // Reveal on scroll
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});},{threshold:.15});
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
