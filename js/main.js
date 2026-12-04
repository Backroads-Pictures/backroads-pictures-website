/* =====================================================
   Backroads Pictures — site behavior
   ===================================================== */
document.addEventListener('DOMContentLoaded', function () {
  var root = document.documentElement;
  var reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';

  // Without GSAP (blocked/offline) or with reduced motion, just show everything.
  if (!hasGsap || reduceMotion) root.classList.add('static');

  // ── Footer / menu year ───────────────────────────
  var year = String(new Date().getFullYear());
  document.querySelectorAll('.js-year').forEach(function (el) { el.textContent = year; });

  // ── Vimeo helper (play / pause an embedded player) ─
  function vimeo(iframe, method) {
    if (!iframe || !iframe.contentWindow) return;
    try { iframe.contentWindow.postMessage(JSON.stringify({ method: method }), 'https://player.vimeo.com'); } catch (e) {}
  }

  // ── Scroll lock shared by the menu and lightbox ──
  var menuOpen = false, lbOpen = false;
  function syncScrollLock() { document.body.classList.toggle('no-scroll', menuOpen || lbOpen); }

  // ── Custom cursor (mouse/trackpad only) ──────────
  var cur = document.getElementById('cursor');
  var finePointer = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (cur && finePointer) {
    root.classList.add('has-cursor');
    var mx = 0, my = 0, cx = 0, cy = 0, running = false, seen = false;
    function tick() {
      cx += (mx - cx) * 0.1;
      cy += (my - cy) * 0.1;
      cur.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0) translate(-50%,-50%)';
      if (Math.abs(mx - cx) > 0.1 || Math.abs(my - cy) > 0.1) {
        requestAnimationFrame(tick);
      } else {
        running = false; // stop the loop while the mouse is still
      }
    }
    document.addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      if (!seen) { seen = true; cx = mx; cy = my; cur.classList.add('visible'); }
      if (!running) { running = true; requestAnimationFrame(tick); }
    }, { passive: true });
    document.addEventListener('mouseleave', function () { cur.classList.remove('visible'); seen = false; });

    document.querySelectorAll('.film-card').forEach(function (el) {
      el.addEventListener('mouseenter', function () { cur.classList.add('expand'); });
      el.addEventListener('mouseleave', function () { cur.classList.remove('expand'); });
    });
    document.querySelectorAll('.nav-dropdown a').forEach(function (el) {
      el.addEventListener('mouseenter', function () { cur.classList.add('expand'); cur.classList.remove('link'); });
      el.addEventListener('mouseleave', function () { cur.classList.remove('expand'); });
    });
    document.querySelectorAll('a:not(.nav-dropdown a):not(.nav-logo), button').forEach(function (el) {
      el.addEventListener('mouseenter', function () { cur.classList.add('link'); });
      el.addEventListener('mouseleave', function () { cur.classList.remove('link'); });
    });
  }

  // ── Intro (once per browser session) ─────────────
  var overlay = document.getElementById('introOverlay');
  var iLogo   = document.getElementById('introLogo');
  var navImg  = document.getElementById('navLogoImg');
  var playIntro = root.classList.contains('intro-running');

  function endIntro() {
    root.classList.remove('intro-running');   // nav logo appears in place
    iLogo.style.transition = 'none';
    iLogo.style.opacity = '0';
    overlay.style.opacity = '0';
    setTimeout(function () { root.classList.add('intro-done'); }, 450);
  }

  if (playIntro) {
    try { sessionStorage.setItem('brp_intro', '1'); } catch (e) {}
    // Phase 1: logo fades in, centered
    setTimeout(function () { iLogo.style.opacity = '1'; }, 200);
    // Phase 2: logo flies to exactly where the nav logo sits
    setTimeout(function () {
      var a = iLogo.getBoundingClientRect();
      var b = navImg.getBoundingClientRect();
      var s  = b.width / a.width;
      var dx = (b.left + b.width / 2) - (a.left + a.width / 2);
      var dy = (b.top + b.height / 2) - (a.top + a.height / 2);
      iLogo.style.transition = 'transform 0.9s cubic-bezier(0.76,0,0.24,1)';
      iLogo.style.transform = 'translate(-50%,-50%) translate(' + dx + 'px,' + dy + 'px) scale(' + s + ')';
    }, 1100);
    // Phase 3: hand off to the nav logo, fade the overlay
    setTimeout(endIntro, 2200);
  }

  // ── Menu ─────────────────────────────────────────────────
  var menuBtn  = document.getElementById('menuBtn');
  var dropdown = document.getElementById('navDropdown');
  var menuLbl  = menuBtn.querySelector('.menu-label');

  function setMenu(open) {
    menuOpen = open;
    root.classList.toggle('menu-open', open);
    dropdown.classList.toggle('open', open);
    menuBtn.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menuLbl.textContent = open ? 'Close' : 'Menu';
    syncScrollLock();
  }
  menuBtn.addEventListener('click', function () { setMenu(!menuOpen); });
  dropdown.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () { setMenu(false); });
  });

  // ── Logo = back to top ───────────────────────────
  document.getElementById('homeLogo').addEventListener('click', function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  // ── GSAP: card scroll reveal + tagline ───────────
  if (hasGsap && !reduceMotion) {
    gsap.registerPlugin(ScrollTrigger);
    document.querySelectorAll('.film-card:not([hidden])').forEach(function (card, i) {
      gsap.to(card, {
        opacity: 1, y: 0, duration: 0.85, ease: 'power3.out',
        delay: i * 0.1,
        scrollTrigger: { trigger: card, start: 'top 92%', toggleActions: 'play none none none' }
      });
    });

    setTimeout(function () {
      document.querySelectorAll('.hero-tagline .word').forEach(function (w, i) {
        var f = w.dataset.from, sx = 0, sy = 0, d = 45;
        if (f === 'left')   sx = -d;
        if (f === 'right')  sx =  d;
        if (f === 'top')    sy = -d;
        if (f === 'bottom') sy =  d;
        gsap.fromTo(w, { x: sx, y: sy, opacity: 0 },
          { x: 0, y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', delay: i * 0.07 });
      });
    }, playIntro ? 2300 : 300);
  }

  // ── Hero video: pause when off screen ────────────
  var heroIframe = document.querySelector('.hero-video-wrap iframe');
  var heroVisible = true;
  if (heroIframe && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      heroVisible = entries[0].isIntersecting;
      if (!lbOpen) vimeo(heroIframe, heroVisible ? 'play' : 'pause');
    }, { threshold: 0 }).observe(document.querySelector('.hero'));
  }

  // ── Vimeo hover previews (load on first hover, pause on leave) ─
  document.querySelectorAll('.film-card:not([hidden]) .film-video-vimeo').forEach(function (el) {
    var card = el.closest('.film-card');
    var id   = el.dataset.previewId;
    var hash = el.dataset.previewHash;
    var ifr  = null;
    if (!id) return;
    card.addEventListener('mouseenter', function () {
      if (!ifr) {
        ifr = document.createElement('iframe');
        ifr.src = 'https://player.vimeo.com/video/' + id +
          (hash ? '?h=' + hash + '&' : '?') +
          'background=1&autoplay=1&loop=1&muted=1&controls=0&dnt=1';
        ifr.allow = 'autoplay; fullscreen';
        ifr.title = 'Preview';
        ifr.setAttribute('aria-hidden', 'true');
        ifr.tabIndex = -1;
        el.appendChild(ifr);
      } else {
        vimeo(ifr, 'play');
      }
    });
    card.addEventListener('mouseleave', function () { if (ifr) vimeo(ifr, 'pause'); });
  });

  // ── Lightbox ─────────────────────────────────────────────────
  var lb       = document.getElementById('lightbox');
  var lbIframe = document.getElementById('lightboxIframe');
  var lbTitle  = document.getElementById('lightboxTitle');
  var lbClient = document.getElementById('lightboxClient');
  var lbClose  = document.getElementById('lightboxClose');
  var lastFocus = null;

  function openLB(id, hash, title, client) {
    lastFocus = document.activeElement;
    lbIframe.src = 'https://player.vimeo.com/video/' + id +
      (hash ? '?h=' + hash + '&' : '?') +
      'autoplay=1&color=dda15e&title=0&byline=0&portrait=0';
    lbTitle.textContent  = title;
    lbClient.textContent = client;
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    lbOpen = true;
    root.classList.add('lb-open');
    syncScrollLock();
    vimeo(heroIframe, 'pause');
    lbClose.focus({ preventScroll: true });
  }
  function closeLB() {
    if (!lbOpen) return;
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    lbIframe.src = 'about:blank';
    lbOpen = false;
    root.classList.remove('lb-open');
    syncScrollLock();
    if (heroVisible) vimeo(heroIframe, 'play');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  lbClose.addEventListener('click', closeLB);
  document.getElementById('lightboxBackdrop').addEventListener('click', closeLB);
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (lbOpen) closeLB();
    else if (menuOpen) setMenu(false);
  });

  document.querySelectorAll('.film-card[data-vimeo]:not([hidden])').forEach(function (card) {
    var name = card.querySelector('.name').textContent;
    var client = card.querySelector('.client').textContent;
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', 'Play ' + name + ' (' + client + ')');
    function open() { openLB(card.dataset.vimeo, card.dataset.vimeoHash, name, client); }
    card.addEventListener('click', open);
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  });
});
