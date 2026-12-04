/* main.js — event wiring, state, modal management. */

const state = {
  query:        '',
  country:      'all',
  programmes:   [],
  type:         'all',
  sortBy:       'name-asc',
  favoritesOnly: false,
};

let editingId = null;

/* ---- refresh -------------------------------------------- */
function refresh() {
  const all = getAllSchools();
  const filtered = applyFilters(all, state.query, {
    country:       state.country,
    programmes:    state.programmes,
    type:          state.type,
    favoritesOnly: state.favoritesOnly,
  }, state.sortBy);

  renderGrid(filtered);
  updateDirCount(all.length);
  populateCountrySelect(all);

  // keep current country selection
  const cs = document.getElementById('country-select');
  if (cs) cs.value = state.country;

  const hasFilters = state.query || state.country !== 'all' ||
    state.programmes.length > 0 || state.type !== 'all' || state.favoritesOnly;

  const resetBtn = document.querySelector('.controlsReset');
  if (resetBtn) resetBtn.style.display = hasFilters ? '' : 'none';
}

/* ---- reset ---------------------------------------------- */
function resetFilters() {
  state.query        = '';
  state.country      = 'all';
  state.programmes   = [];
  state.type         = 'all';
  state.favoritesOnly = false;

  const si = document.getElementById('search-input');
  if (si) si.value = '';

  document.querySelectorAll('.pill[data-prog]').forEach(function(b) {
    b.classList.remove('active');
    b.setAttribute('aria-pressed', 'false');
  });
  document.querySelectorAll('.pill[data-type]').forEach(function(b) {
    b.classList.toggle('active', b.dataset.type === 'all');
    b.setAttribute('aria-pressed', String(b.dataset.type === 'all'));
  });
  const favPill = document.getElementById('fav-pill');
  if (favPill) { favPill.classList.remove('active'); favPill.setAttribute('aria-pressed', 'false'); }

  refresh();
}

/* ---- nav ------------------------------------------------- */
function initNav() {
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
}

/* ---- hero parallax -------------------------------------- */
function initParallax() {
  const wrap = document.querySelector('.heroImgWrap');
  if (!wrap) return;
  let raf = 0;
  window.addEventListener('scroll', function() {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(function() {
      const y = window.scrollY;
      if (y < window.innerHeight * 1.2) {
        wrap.style.transform = 'translate3d(0,' + (y * 0.22) + 'px,0)';
      }
    });
  }, { passive: true });
}

/* ---- controls ------------------------------------------- */
function initControls() {
  const si = document.getElementById('search-input');
  if (si) si.addEventListener('input', function(e) { state.query = e.target.value; refresh(); });

  const cs = document.getElementById('country-select');
  if (cs) cs.addEventListener('change', function(e) { state.country = e.target.value; refresh(); });

  const ss = document.getElementById('sort-select');
  if (ss) ss.addEventListener('change', function(e) { state.sortBy = e.target.value; refresh(); });

  // Programme pills (multi-select toggle)
  document.querySelectorAll('.pill[data-prog]').forEach(function(btn) {
    btn.addEventListener('click', function() {
      const p = btn.dataset.prog;
      const idx = state.programmes.indexOf(p);
      if (idx === -1) state.programmes.push(p);
      else state.programmes.splice(idx, 1);
      btn.classList.toggle('active', state.programmes.indexOf(p) !== -1);
      btn.setAttribute('aria-pressed', String(state.programmes.indexOf(p) !== -1));
      refresh();
    });
  });

  // Type pills (single select)
  document.querySelectorAll('.pill[data-type]').forEach(function(btn) {
    btn.addEventListener('click', function() {
      state.type = btn.dataset.type;
      document.querySelectorAll('.pill[data-type]').forEach(function(b) {
        b.classList.toggle('active', b.dataset.type === state.type);
        b.setAttribute('aria-pressed', String(b.dataset.type === state.type));
      });
      refresh();
    });
  });

  // Favorites pill
  const favPill = document.getElementById('fav-pill');
  if (favPill) {
    favPill.addEventListener('click', function() {
      state.favoritesOnly = !state.favoritesOnly;
      favPill.classList.toggle('active', state.favoritesOnly);
      favPill.setAttribute('aria-pressed', String(state.favoritesOnly));
      refresh();
    });
  }

  const resetBtn = document.querySelector('.controlsReset');
  if (resetBtn) resetBtn.addEventListener('click', resetFilters);

  const emptyReset = document.getElementById('empty-reset');
  if (emptyReset) emptyReset.addEventListener('click', resetFilters);
}

/* ---- carousel interactions ------------------------------ */
function initGrid() {
  const carousels = document.getElementById('school-carousels');
  if (!carousels) return;

  carousels.addEventListener('click', function(e) {
    // Arrow navigation
    const arrow = e.target.closest('[data-action="prev"],[data-action="next"]');
    if (arrow && !arrow.disabled) {
      const regionId  = arrow.dataset.region;
      const direction = arrow.dataset.action === 'prev' ? -1 : 1;
      scrollCarousel(regionId, direction);
      return;
    }

    // Favourite toggle
    const fav = e.target.closest('[data-action="fav"]');
    if (fav) {
      e.preventDefault();
      const id    = fav.dataset.id;
      const isFav = toggleFavorite(id);
      fav.classList.toggle('isFav', isFav);
      fav.setAttribute('aria-pressed', String(isFav));
      fav.setAttribute('aria-label', isFav ? 'Remove favourite' : 'Mark as favourite');
      fav.textContent = isFav ? '★' : '☆';
      showToast(isFav ? t('toast.favAdded') : t('toast.favRemoved'));
      return;
    }

    // Edit
    const editBtn = e.target.closest('[data-action="edit"]');
    if (editBtn) {
      e.preventDefault();
      openFormModal(editBtn.dataset.id);
      return;
    }

    // Delete
    const delBtn = e.target.closest('[data-action="delete"]');
    if (delBtn) {
      e.preventDefault();
      openConfirmModal(delBtn.dataset.id);
      return;
    }

    // Click anywhere else on the card → details page
    const card = e.target.closest('.cCard');
    if (card && card.dataset.id) {
      location.href = 'pages/details.html?id=' + encodeURIComponent(card.dataset.id);
    }
  });

  // The desktop grid has the same actions, just on the classic .card markup
  const grid = document.getElementById('schools-grid');
  if (!grid) return;

  grid.addEventListener('click', function(e) {
    const fav = e.target.closest('[data-action="fav"]');
    if (fav) {
      e.preventDefault();
      const id   = fav.dataset.id;
      const isFav = toggleFavorite(id);
      fav.classList.toggle('isFav', isFav);
      fav.setAttribute('aria-pressed', String(isFav));
      fav.setAttribute('aria-label', isFav ? 'Remove favorite' : 'Mark favorite');
      fav.innerHTML = isFav ? '&#9733;' : '&#9734;';
      showToast(isFav ? t('toast.favAdded') : t('toast.favRemoved'));
      return;
    }

    const editBtn = e.target.closest('[data-action="edit"]');
    if (editBtn) {
      e.preventDefault();
      openFormModal(editBtn.dataset.id);
      return;
    }

    const delBtn = e.target.closest('[data-action="delete"]');
    if (delBtn) {
      e.preventDefault();
      openConfirmModal(delBtn.dataset.id);
      return;
    }

    /* Navigate to details page when clicking anywhere else on the card */
    const card = e.target.closest('.card');
    if (card && card.dataset.id) {
      location.href = 'pages/details.html?id=' + encodeURIComponent(card.dataset.id);
    }
  });
}

/* ---- form modal ----------------------------------------- */
function openFormModal(id) {
  editingId = id || null;
  const overlay   = document.getElementById('form-modal');
  const eyebrow   = document.getElementById('modal-eyebrow');
  const title     = document.getElementById('modal-title');
  const submitBtn = document.getElementById('modal-submit');
  if (!overlay) return;

  clearFormErrors();

  if (editingId) {
    const school = getSchoolById(editingId);
    if (!school) return;
    if (eyebrow)   eyebrow.textContent   = t('modal.editEntry');
    if (title)     title.textContent     = t('modal.editTitle');
    if (submitBtn) submitBtn.textContent = t('modal.saveBtn');
    populateForm(school);
  } else {
    if (eyebrow)   eyebrow.textContent   = t('modal.newEntry');
    if (title)     title.textContent     = t('modal.addTitle');
    if (submitBtn) submitBtn.textContent = t('modal.addBtn');
    clearForm();
  }

  overlay.hidden = false;
  document.body.style.overflow = 'hidden';
  const first = overlay.querySelector('input, button');
  if (first) first.focus();
}

function closeFormModal() {
  const overlay = document.getElementById('form-modal');
  if (overlay) overlay.hidden = true;
  document.body.style.overflow = '';
  editingId = null;
}

function populateForm(school) {
  setValue('f-name',     school.name);
  setValue('f-city',     school.city);
  setValue('f-country',  school.country);
  setValue('f-year',     school.yearAuthorized);
  setValue('f-language', school.language || '');
  setValue('f-imageurl', school.imageUrl && school.imageUrl.startsWith('http') ? school.imageUrl : '');
  setValue('f-description', school.description || '');

  document.querySelectorAll('.toggleBtn[data-prog]').forEach(function(b) {
    b.classList.toggle('active', school.programmes.indexOf(b.dataset.prog) !== -1);
  });
  document.querySelectorAll('.toggleBtn[data-type]').forEach(function(b) {
    b.classList.toggle('active', b.dataset.type === school.type);
  });
}

function clearForm() {
  ['f-name','f-city','f-country','f-year','f-language','f-imageurl','f-description'].forEach(function(id) {
    setValue(id, id === 'f-year' ? new Date().getFullYear() : '');
  });
  document.querySelectorAll('.toggleBtn[data-prog]').forEach(function(b) { b.classList.remove('active'); });
  document.querySelectorAll('.toggleBtn[data-type]').forEach(function(b) {
    b.classList.toggle('active', b.dataset.type === 'private');
  });
}

function setValue(id, val) {
  const el = document.getElementById(id);
  if (el) el.value = val;
}

function clearFormErrors() {
  document.querySelectorAll('.fieldError').forEach(function(el) { el.textContent = ''; });
  document.querySelectorAll('.fieldInput.invalid').forEach(function(el) { el.classList.remove('invalid'); });
}

function validateForm() {
  clearFormErrors();
  let ok = true;
  const TODAY = new Date().getFullYear();

  const name = getVal('f-name').trim();
  const city = getVal('f-city').trim();
  const country = getVal('f-country').trim();
  const yearRaw = getVal('f-year').trim();
  const language = getVal('f-language').trim();
  const imageUrl = getVal('f-imageurl').trim();
  const description = getVal('f-description').trim();

  const programmes = [];
  document.querySelectorAll('.toggleBtn[data-prog].active').forEach(function(b) {
    programmes.push(b.dataset.prog);
  });
  const typeBtn = document.querySelector('.toggleBtn[data-type].active');
  const type = typeBtn ? typeBtn.dataset.type : '';

  if (!name || name.length < 2) { setErr('err-name', 'Name is required (min 2 chars).'); markInvalid('f-name'); ok = false; }
  if (!city) { setErr('err-city', 'City is required.'); markInvalid('f-city'); ok = false; }
  if (!country) { setErr('err-country', 'Country is required.'); markInvalid('f-country'); ok = false; }
  if (!language) { setErr('err-language', 'Language is required.'); markInvalid('f-language'); ok = false; }

  const yearNum = parseInt(yearRaw, 10);
  if (!yearRaw || isNaN(yearNum) || yearNum < 1968 || yearNum > TODAY) {
    setErr('err-year', 'Enter a year between 1968 and ' + TODAY + '.');
    markInvalid('f-year'); ok = false;
  }

  if (programmes.length === 0) { setErr('err-programmes', 'Select at least one programme.'); ok = false; }
  if (!type) { setErr('err-type', 'Select a school type.'); ok = false; }

  if (imageUrl && !/^https?:\/\//i.test(imageUrl)) {
    setErr('err-imageurl', 'Must be a URL (https://…) or empty.');
    markInvalid('f-imageurl'); ok = false;
  }

  if (!ok) return null;
  // An empty image field means "keep whatever image the school already had" —
  // undefined tells updateSchool not to touch it (uploaded photos live on add.html, not here)
  return { name: name, city: city, country: country, language: language,
           yearAuthorized: yearNum, programmes: programmes, type: type,
           imageUrl: imageUrl || undefined, description: description };
}

function getVal(id) {
  const el = document.getElementById(id);
  return el ? el.value : '';
}
function setErr(id, msg) { const el = document.getElementById(id); if (el) el.textContent = msg; }
function markInvalid(id) { const el = document.getElementById(id); if (el) el.classList.add('invalid'); }

function initFormModal() {
  const overlay = document.getElementById('form-modal');
  if (!overlay) return;

  // Close on backdrop click
  overlay.querySelector('.modalBackdrop').addEventListener('click', closeFormModal);

  // Close buttons (top-right X and Cancel)
  overlay.querySelectorAll('.modalClose').forEach(function(btn) {
    btn.addEventListener('click', closeFormModal);
  });

  // Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      if (!document.getElementById('form-modal').hidden) closeFormModal();
      if (!document.getElementById('confirm-modal').hidden) closeConfirmModal();
    }
  });

  // Programme toggle buttons
  overlay.querySelectorAll('.toggleBtn[data-prog]').forEach(function(btn) {
    btn.addEventListener('click', function() { btn.classList.toggle('active'); });
  });

  // Type toggle buttons (single select)
  overlay.querySelectorAll('.toggleBtn[data-type]').forEach(function(btn) {
    btn.addEventListener('click', function() {
      overlay.querySelectorAll('.toggleBtn[data-type]').forEach(function(b) { b.classList.remove('active'); });
      btn.classList.add('active');
    });
  });

  // Submit
  overlay.querySelector('#modal-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const data = validateForm();
    if (!data) return;

    if (editingId) {
      updateSchool(editingId, data);
      showToast(t('toast.updated'));
    } else {
      addSchool(data);
      showToast(t('toast.added'));
    }

    closeFormModal();
    refresh();
    refreshMapPins();
  });

}

/* The map draws its pins once on load, so after any data change we redraw them */
function refreshMapPins() {
  if (typeof refreshSchoolsMap === 'function') refreshSchoolsMap();
}

/* ---- confirm delete modal ------------------------------- */
let deletingId = null;

function openConfirmModal(id) {
  const school = getSchoolById(id);
  if (!school) return;
  deletingId = id;

  const overlay = document.getElementById('confirm-modal');
  const titleEl = document.getElementById('confirm-school-name');
  if (!overlay) return;
  if (titleEl) titleEl.textContent = t('confirm.remove').replace('{name}', school.name);
  overlay.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeConfirmModal() {
  const overlay = document.getElementById('confirm-modal');
  if (overlay) overlay.hidden = true;
  document.body.style.overflow = '';
  deletingId = null;
}

function initConfirmModal() {
  const overlay = document.getElementById('confirm-modal');
  if (!overlay) return;

  overlay.querySelector('.modalBackdrop').addEventListener('click', closeConfirmModal);
  document.getElementById('confirm-cancel').addEventListener('click', closeConfirmModal);
  document.getElementById('confirm-delete-btn').addEventListener('click', function() {
    if (!deletingId) return;
    const school = getSchoolById(deletingId);
    const name = school ? school.name : 'School';
    deleteSchool(deletingId);
    closeConfirmModal();
    refresh();
    refreshMapPins();
    showToast(t('toast.deleted').replace('{name}', name));
  });
}

/* ---- scroll reveal -------------------------------------- */
function initReveal() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(function(el) { el.classList.add('in'); });
    return;
  }
  const io = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function(el) { io.observe(el); });
}

/* ---- url params ----------------------------------------- */
function checkUrlParams() {
  const p = new URLSearchParams(location.search);
  if (p.has('added'))   { showToast(t('toast.added')); history.replaceState(null, '', location.pathname); }
  if (p.has('updated')) { showToast(t('toast.updated')); history.replaceState(null, '', location.pathname); }
  if (p.has('deleted')) { showToast(t('toast.deletedGeneric')); history.replaceState(null, '', location.pathname); }
}

/* ---- init ----------------------------------------------- */
function init() {
  refresh();
  initNav();
  initParallax();
  initControls();
  initGrid();
  initFormModal();
  initConfirmModal();
  initReveal();
  initCarouselSwipes();
  checkUrlParams();

  // hide reset button initially
  const resetBtn = document.querySelector('.controlsReset');
  if (resetBtn) resetBtn.style.display = 'none';

  // Interactive map — requires Leaflet + map.js loaded before main.js
  if (typeof initSchoolsMap === 'function') {
    initSchoolsMap('schools-map');
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

/* ---- nav scroll state (scroll-linked fade) ------------------- */
(function() {
  const nav = document.getElementById('nav');
  if (!nav) return;
  const hasHero = document.querySelector('.hero, .pageHeroImg');
  const FULL_AT   = 300;   /* scrollY (px) at which bg reaches full opacity */
  const MAX_ALPHA = 0.82;

  function update() {
    const y     = window.scrollY;
    const alpha = hasHero ? Math.min(y / FULL_AT, 1) * MAX_ALPHA : MAX_ALPHA;
    nav.style.background = 'rgba(22,22,22,' + alpha.toFixed(3) + ')';
    /* compact padding kicks in at 80 px — driven by CSS transition */
    nav.classList.toggle('nav--scrolled', y > 80 || !hasHero);
  }
  update();
  window.addEventListener('scroll', update, { passive: true });
}());
