(function(){
  var d=document.documentElement;
  try{ if(sessionStorage.getItem('ojasDraftDismissed')==='1') d.classList.add('no-draft'); }catch(e){}
  var x=document.querySelector('.draft button');
  if(x){x.addEventListener('click',function(){d.classList.add('no-draft');try{sessionStorage.setItem('ojasDraftDismissed','1')}catch(e){}});}
  var t=document.querySelector('.nav-toggle'), n=document.getElementById('nav-links');
  if(t&&n){
    t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');});
    n.addEventListener('click',function(e){if(e.target.closest('a')){n.classList.remove('open');t.setAttribute('aria-expanded','false');}});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){n.classList.remove('open');t.setAttribute('aria-expanded','false');t.focus();}});
  }
  var bar=document.querySelector('.mwa'), hero=document.querySelector('.hero .actions, .page-hero .actions');
  if(bar&&hero&&'IntersectionObserver' in window){
    bar.classList.add('mwa-hidden');
    new IntersectionObserver(function(es){es.forEach(function(e){bar.classList.toggle('mwa-hidden',e.isIntersecting);});},{threshold:0}).observe(hero);
  }
  document.querySelectorAll('.sub-toggle').forEach(function(b){
    var li=b.closest('.has-sub');
    b.addEventListener('click',function(e){e.stopPropagation();var o=li.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});
  });
  document.addEventListener('click',function(e){document.querySelectorAll('.has-sub.open').forEach(function(li){if(!li.contains(e.target)){li.classList.remove('open');var b=li.querySelector('.sub-toggle');if(b)b.setAttribute('aria-expanded','false');}});});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){document.querySelectorAll('.has-sub.open').forEach(function(li){li.classList.remove('open');var b=li.querySelector('.sub-toggle');if(b){b.setAttribute('aria-expanded','false');b.focus();}});}});
})();
