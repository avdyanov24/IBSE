/* main.js — event wiring, state management, initialisation. */

const state = {
  query:        '',
  country:      'all',
  programme:    'all',
  type:         'all',
  sortBy:       'featured',
  favoritesOnly: false,
};

/* ---- refresh -------------------------------------------- */
function refresh() {
  const all      = getAllSchools();
  const filtered = applyFilters(all, state.query, {
    country:      state.country,
    programme:    state.programme,
    type:         state.type,
    favoritesOnly: state.favoritesOnly,
  }, state.sortBy);

  renderGrid(filtered);
  updateCount(filtered.length, all.length);

  const statEl = document.getElementById('stat-total');
  if (statEl) statEl.textContent = all.length;

  const hasFilters =
    state.query || state.country !== 'all' ||
    state.programme !== 'all' || state.type !== 'all' ||
    state.favoritesOnly;

  const resetBar = document.getElementById('reset-bar');
  if (resetBar) resetBar.hidden = !hasFilters;
}

/* ---- reset ---------------------------------------------- */
function resetFilters() {
  state.query        = '';
  state.country      = 'all';
  state.programme    = 'all';
  state.type         = 'all';
  state.favoritesOnly = false;

  const si = document.getElementById('search-input');
  if (si) si.value = '';

  const cs = document.getElementById('country-select');
  if (cs) cs.value = 'all';

  document.querySelectorAll('.seg__btn[data-filter="prog"]').forEach(b => {
    const on = b.dataset.value === 'all';
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', String(on));
  });
  document.querySelectorAll('.seg__btn[data-filter="type"]').forEach(b => {
    const on = b.dataset.value === 'all';
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', String(on));
  });

  const favBtn = document.getElementById('fav-toggle');
  if (favBtn) {
    favBtn.classList.remove('active');
    favBtn.setAttribute('aria-pressed', 'false');
  }

  refresh();
}

/* ---- clock ---------------------------------------------- */
function initClock() {
  const el = document.getElementById('hero-clock');
  if (!el) return;
  function tick() {
    const d = new Date();
    let h = d.getHours(), m = d.getMinutes();
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    el.textContent = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')} ${ampm}`;
  }
  tick();
  setInterval(tick, 1000);
}

/* ---- nav ------------------------------------------------- */
function initNav() {
  const nav      = document.getElementById('nav');
  const burger   = document.getElementById('nav-burger');
  const links    = document.getElementById('nav-links');
  const tagline  = document.querySelector('.hero-tagline');
  const scrollHint = document.querySelector('.hero-scroll');

  if (nav) {
    const onScroll = () => {
      const past = window.scrollY > window.innerHeight * 0.72;
      nav.classList.toggle('solid', past);
      if (tagline)    tagline.classList.toggle('hidden', past);
      if (scrollHint) scrollHint.classList.toggle('hidden', past);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (burger && links) {
    burger.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
    });
    links.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => {
        links.classList.remove('open');
        burger.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      })
    );
  }
}

/* ---- controls -------------------------------------------- */
function initControls() {
  const si = document.getElementById('search-input');
  if (si) si.addEventListener('input', e => { state.query = e.target.value; refresh(); });

  const cs = document.getElementById('country-select');
  if (cs) cs.addEventListener('change', e => { state.country = e.target.value; refresh(); });

  const ss = document.getElementById('sort-select');
  if (ss) ss.addEventListener('change', e => { state.sortBy = e.target.value; refresh(); });

  document.querySelectorAll('.seg__btn[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      const value  = btn.dataset.value;

      document.querySelectorAll(`.seg__btn[data-filter="${filter}"]`).forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      if (filter === 'prog') state.programme = value;
      if (filter === 'type') state.type      = value;
      refresh();
    });
  });

  const favBtn = document.getElementById('fav-toggle');
  if (favBtn) {
    favBtn.addEventListener('click', () => {
      state.favoritesOnly = !state.favoritesOnly;
      favBtn.classList.toggle('active', state.favoritesOnly);
      favBtn.setAttribute('aria-pressed', String(state.favoritesOnly));
      refresh();
    });
  }

  const resetBtn  = document.getElementById('reset-filters');
  if (resetBtn)  resetBtn.addEventListener('click', resetFilters);

  const emptyReset = document.getElementById('empty-reset');
  if (emptyReset) emptyReset.addEventListener('click', resetFilters);
}

/* ---- grid interactions ---------------------------------- */
function initGrid() {
  const grid = document.getElementById('schools-grid');
  if (!grid) return;

  grid.addEventListener('click', e => {
    /* Favorite toggle */
    const favBtn = e.target.closest('.card__fav');
    if (favBtn) {
      const id     = favBtn.dataset.id;
      const isFav  = toggleFavorite(id);
      favBtn.classList.toggle('is-fav', isFav);
      favBtn.setAttribute('aria-pressed', String(isFav));
      favBtn.setAttribute('aria-label', isFav ? 'Remove from favorites' : 'Add to favorites');
      favBtn.innerHTML = isFav ? '&#9829;' : '&#9825;';
      showMessage(isFav ? 'Added to favorites.' : 'Removed from favorites.');
      return;
    }

    /* Delete */
    const delBtn = e.target.closest('.card__delete');
    if (delBtn) {
      const id     = delBtn.dataset.id;
      const school = getSchoolById(id);
      if (!school) return;

      if (window.confirm(`Delete "${school.name}"? This cannot be undone.`)) {
        deleteSchool(id);
        refresh();
        showMessage(`"${school.name}" deleted.`, 'success');
      }
    }
  });
}

/* ---- scroll reveal -------------------------------------- */
function initReveal() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/* ---- hero parallax -------------------------------------- */
function initParallax() {
  const media = document.querySelector('.hero__bg');
  if (!media) return;
  let raf = 0;
  window.addEventListener('scroll', () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const y = window.scrollY;
      if (y < window.innerHeight * 1.2) {
        media.style.transform = `translate3d(0, ${y * 0.25}px, 0)`;
      }
    });
  }, { passive: true });
}

/* ---- deletion flash from details page redirect --------- */
function checkDeletedParam() {
  const p = new URLSearchParams(location.search);
  if (p.has('deleted')) {
    showMessage('School deleted successfully.');
    history.replaceState(null, '', location.pathname);
  }
  if (p.has('added')) {
    showMessage('School added to the directory!');
    history.replaceState(null, '', location.pathname);
  }
}

/* ---- init ----------------------------------------------- */
function init() {
  populateCountrySelect(getAllSchools());
  initClock();
  initNav();
  initControls();
  initGrid();
  initReveal();
  initParallax();
  checkDeletedParam();
  refresh();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
