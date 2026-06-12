/* about.js — everything specific to the story page: nav behaviour,
   the IB news slider, the mobile "View more" buttons, and scroll reveal. */

/* ---- nav scroll state (scroll-linked fade) ---- */
(function() {
  const nav = document.getElementById('nav');
  if (!nav) return;
  const hasHero   = document.querySelector('.hero, .pageHeroImg');
  const FULL_AT   = 300;
  const MAX_ALPHA = 0.82;
  function update() {
    const y     = window.scrollY;
    const alpha = hasHero ? Math.min(y / FULL_AT, 1) * MAX_ALPHA : MAX_ALPHA;
    nav.style.background = 'rgba(22,22,22,' + alpha.toFixed(3) + ')';
    nav.classList.toggle('nav--scrolled', y > 80 || !hasHero);
  }
  update();
  window.addEventListener('scroll', update, { passive: true });
}());

/* ---- nav burger (isolated so a missing element can't kill the rest) ---- */
(function() {
  const burger = document.getElementById('nav-burger');
  const drawer = document.getElementById('nav-drawer');
  if (!burger || !drawer) return;
  burger.addEventListener('click', function() {
    const open = drawer.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });
  drawer.querySelectorAll('a').forEach(function(a) {
    a.addEventListener('click', function() {
      drawer.classList.remove('open');
      burger.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
}());

/* ---- news slider (infinite loop) ---------------- */
(function() {
  const track   = document.getElementById('news-track');
  const prevBtn = document.getElementById('news-prev');
  const nextBtn = document.getElementById('news-next');
  if (!track || !prevBtn) return;

  const real  = Array.prototype.slice.call(track.querySelectorAll('.newsSlide'));
  const total = real.length;

  /* clone_last | real_0…real_N-1 | clone_first — enables seamless infinite loop */
  track.insertBefore(real[total - 1].cloneNode(true), track.firstChild);
  track.appendChild(real[0].cloneNode(true));

  let current = 1;
  let locked  = false;
  let timer;
  const DURATION = 380;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function sw() { return track.parentElement.offsetWidth; }

  function moveTo(idx, animate) {
    track.style.transition = (animate && !reduce)
      ? 'transform ' + DURATION + 'ms cubic-bezier(0.4,0,0.2,1)'
      : 'none';
    track.style.transform = 'translateX(-' + (idx * sw()) + 'px)';
  }

  function goTo(idx) {
    if (locked) return;
    locked = true;
    current = idx;
    moveTo(current, true);
    setTimeout(function() {
      if (current === 0)         { current = total;     moveTo(current, false); }
      if (current === total + 1) { current = 1;         moveTo(current, false); }
      locked = false;
    }, DURATION + 30);
  }

  function startAuto() {
    clearInterval(timer);
    if (!reduce) timer = setInterval(function() { goTo(current + 1); }, 4500);
  }

  moveTo(current, false);

  prevBtn.addEventListener('click', function() { goTo(current - 1); startAuto(); });
  nextBtn.addEventListener('click', function() { goTo(current + 1); startAuto(); });
  window.addEventListener('resize', function() { moveTo(current, false); });

  let startX = 0;
  track.addEventListener('touchstart', function(e) { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', function(e) {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) { goTo(dx < 0 ? current + 1 : current - 1); startAuto(); }
  });

  startAuto();
}());

/* ---- "View more" button on clamped slide bodies (mobile) ---- */
(function() {
  if (window.innerWidth > 767) return;
  document.querySelectorAll('.newsSlideBody').forEach(function(body) {
    const btn = document.createElement('button');
    btn.className = 'newsSlideMoreBtn';
    btn.textContent = t('about.viewMore');
    body.insertAdjacentElement('afterend', btn);
    btn.addEventListener('click', function() {
      body.classList.add('expanded');
      btn.style.display = 'none';
    });
  });
}());

/* ---- scroll reveal ---- */
(function() {
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(function(entries) {
      entries.forEach(function(e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(function(el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function(el) { el.classList.add('in'); });
  }
}());
