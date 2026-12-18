(function(){
  var hdr = document.querySelector('.site-header');
  if (hdr) {
    var onScroll = function(){ hdr.classList.toggle('is-scrolled', window.scrollY > 12); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* Desktop 2-column Treatments Mega Dropdown */
  var megaItem = document.querySelector('.has-mega');
  var megaBtn = megaItem ? megaItem.querySelector('.nav-trigger') : null;
  function setMega(open) {
    if (!megaItem || !megaBtn) return;
    megaItem.classList.toggle('open', open);
    megaBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (megaItem && megaBtn) {
    megaBtn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      setMega(!megaItem.classList.contains('open'));
    });
    document.addEventListener('click', function(e) {
      if (megaItem.classList.contains('open') && !megaItem.contains(e.target)) setMega(false);
    });
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && megaItem.classList.contains('open')) {
        setMega(false);
        megaBtn.focus();
      }
    });
  }

  /* Mobile Slide-over Drawer */
  var toggle = document.querySelector('.nav-toggle');
  var drawer = document.getElementById('mobile-drawer');
  var backdrop = document.getElementById('drawer-backdrop');
  var closeBtn = drawer ? drawer.querySelector('.drawer-close') : null;
  function setDrawer(open) {
    if (!drawer || !toggle) return;
    drawer.classList.toggle('open', open);
    if (backdrop) backdrop.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (toggle && drawer) {
    toggle.addEventListener('click', function() { setDrawer(!drawer.classList.contains('open')); });
    if (closeBtn) closeBtn.addEventListener('click', function() { setDrawer(false); toggle.focus(); });
    if (backdrop) backdrop.addEventListener('click', function() { setDrawer(false); });
    drawer.addEventListener('click', function(e) {
      if (e.target.closest('a')) setDrawer(false);
    });
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && drawer.classList.contains('open')) {
        setDrawer(false);
        toggle.focus();
      }
    });
  }

  /* Mobile Drawer Accordion */
  document.querySelectorAll('.drawer-acc-btn').forEach(function(btn) {
    var parent = btn.closest('.drawer-acc');
    btn.addEventListener('click', function() {
      var open = parent.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  /* Mobile Sticky Bottom Bar — hide over hero actions & footer */
  var bar = document.querySelector('.mwa');
  var heroAct = document.querySelector('.hero .actions, .page-hero .actions');
  var footer = document.querySelector('.site-footer');
  if (bar && 'IntersectionObserver' in window) {
    var heroVis = false, footVis = false;
    var syncBar = function() { bar.classList.toggle('mwa-hidden', heroVis || footVis); };
    if (heroAct) {
      new IntersectionObserver(function(es) {
        es.forEach(function(e) { heroVis = e.isIntersecting; });
        syncBar();
      }, { threshold: 0 }).observe(heroAct);
    }
    if (footer) {
      new IntersectionObserver(function(es) {
        es.forEach(function(e) { footVis = e.isIntersecting; });
        syncBar();
      }, { threshold: 0.05 }).observe(footer);
    }
  }
})();
