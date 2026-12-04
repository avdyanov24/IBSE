/* render.js — DOM rendering for the school directory. */

/* Makes text safe to put inside HTML. Also defined in map.js, details.js and
   auth.js on purpose — each page only loads some of our JS files. */
function esc(str) {
  const d = document.createElement('div');
  d.textContent = String(str == null ? '' : str);
  return d.innerHTML;
}

function _progBadges(programmes) {
  return programmes.map(function(p) {
    return '<span class="progBadge">' + esc(p) + '</span>';
  }).join('');
}

function renderCard(school, index) {
  const num      = String(index + 1).padStart(3, '0');
  const favClass = school.favorite ? ' isFav' : '';
  const favIcon  = school.favorite ? '&#9733;' : '&#9734;';
  const offset   = (index % 3 === 1) ? ' cardOffset' : '';
  const imgSrc   = school.imageUrl || 'images/school-00.jpg';

  const userBtns = school.userAdded
    ? '<button class="cardHoverBtn cardHoverBtnEdit" data-action="edit" data-id="' + esc(school.id) + '">Edit</button>' +
      '<button class="cardHoverBtn cardHoverBtnDelete" data-action="delete" data-id="' + esc(school.id) + '">Delete</button>'
    : '';

  return [
    '<article class="card' + offset + '" role="listitem" data-id="' + esc(school.id) + '">',
      '<div class="cardMediaLink">',
        '<div class="cardMedia">',
          '<img class="cardImg" src="' + esc(imgSrc) + '" alt="' + esc(school.name) + '" loading="lazy" onerror="this.src=\'images/school-00.jpg\'">',
          '<div class="cardMediaHover"></div>',
          '<button class="cardFav' + favClass + '" data-action="fav" data-id="' + esc(school.id) + '" aria-label="' + (school.favorite ? 'Remove favorite' : 'Mark favorite') + '" aria-pressed="' + school.favorite + '">' + favIcon + '</button>',
          '<div class="cardHoverBar">',
            '<span class="cardHoverIndex">&#8470;&nbsp;' + num + '</span>',
            '<div class="cardHoverBtns">' + userBtns + '</div>',
          '</div>',
        '</div>',
      '</div>',
      '<div class="cardBody">',
        '<div class="cardText">',
          '<h3 class="cardName">' + esc(school.name) + '</h3>',
          '<p class="cardMeta">' + esc(school.country) + ' / ' + esc(school.city) + ' &middot; ' + esc(school.type === 'public' ? t('card.public') : t('card.private')) + ' &middot; ' + t('card.auth') + ' ' + esc(school.yearAuthorized) + '</p>',
          // User-added entries haven't been checked against the official IB registry, so we say so
          (school.userAdded ? '<span class="cardUnverified">' + t('card.unverifiedEntry') + '</span>' : ''),
        '</div>',
        '<div class="cardProgs">' + _progBadges(school.programmes || []) + '</div>',
      '</div>',
    '</article>'
  ].join('');
}

// Geographic regions for the 3 carousel rows
var REGIONS = [
  {
    id:        'east',
    list:      ['Bulgaria', 'Austria', 'Germany', 'Czechia', 'Greece']
  },
  {
    id:        'north',
    list:      ['Denmark', 'Sweden', 'Finland']
  },
  {
    id:        'west',
    list:      ['Switzerland', 'Netherlands', 'Portugal', 'Italy', 'United Kingdom']
  }
];

// Current card-index offset for each carousel row
var carouselOffsets = { east: 0, north: 0, west: 0 };

// Three cards are always visible side by side, on every screen size
function getVisibleCount() {
  return 3;
}

// Build a phone-style card for the carousel
function renderCarouselCard(school) {
  var favClass = school.favorite ? ' isFav' : '';
  var favIcon  = school.favorite ? '&#9733;' : '&#9734;';
  var imgSrc   = school.imageUrl || 'images/school-00.jpg';

  var badges = (school.programmes || []).map(function(p) {
    return '<span class="cCardBadge">' + esc(p) + '</span>';
  }).join('');

  var userBtns = school.userAdded
    ? '<div class="cCardActions">' +
        '<button class="cCardActionBtn cCardActionBtn--edit" data-action="edit" data-id="' + esc(school.id) + '">Edit</button>' +
        '<button class="cCardActionBtn cCardActionBtn--delete" data-action="delete" data-id="' + esc(school.id) + '">Delete</button>' +
      '</div>'
    : '';

  return [
    '<article class="cCard" role="listitem" data-id="' + esc(school.id) + '">',
      '<div class="cCardImg">',
        '<img src="' + esc(imgSrc) + '" alt="' + esc(school.name) + '" loading="lazy" onerror="this.src=\'images/school-00.jpg\'">',
        '<button class="cCardFav' + favClass + '" data-action="fav" data-id="' + esc(school.id) + '"',
          ' aria-label="' + (school.favorite ? 'Remove from favourites' : 'Mark as favourite') + '"',
          ' aria-pressed="' + school.favorite + '">' + favIcon + '</button>',
        userBtns,
      '</div>',
      '<div class="cCardBody">',
        '<div class="cCardBadges">' + badges + '</div>',
        '<h3 class="cCardName">' + esc(school.name) + '</h3>',
        '<p class="cCardMeta">' + esc(school.country) + ' &middot; ' + esc(school.city) + '</p>',
        '<p class="cCardSub">' + esc(school.type === 'public' ? t('card.public') : t('card.private')) + ' &middot; ' + t('card.auth') + ' ' + esc(school.yearAuthorized) + '</p>',
        (school.userAdded ? '<span class="cCardUnverified">' + t('card.unverified') + '</span>' : ''),
      '</div>',
    '</article>'
  ].join('');
}

// Tag the cards that are currently on screen with .cCard--vis —
// the hover effect uses this so only visible neighbours shrink
function updateVisibleCards(regionId, offset) {
  var track = document.getElementById('track-' + regionId);
  if (!track) return;

  var cards   = track.querySelectorAll('.cCard');
  var visible = getVisibleCount();

  cards.forEach(function(card, i) {
    var inView = (i >= offset && i < offset + visible);
    card.classList.toggle('cCard--vis', inView);
  });
}

// Update the counter label and enable/disable the arrows for one row
function updateCarouselNav(regionId, offset, total) {
  var visible   = getVisibleCount();
  var maxOffset = Math.max(0, total - visible);

  var counter = document.getElementById('counter-' + regionId);
  if (counter) {
    var from = offset + 1;
    var to   = Math.min(offset + visible, total);
    counter.textContent = from + (visible > 1 ? '–' + to : '') + ' / ' + total;
  }

  var prevBtn = document.getElementById('prev-' + regionId);
  var nextBtn = document.getElementById('next-' + regionId);
  if (prevBtn) prevBtn.disabled = (offset <= 0);
  if (nextBtn) nextBtn.disabled = (offset >= maxOffset);
}

// One slide step = the width of a single card plus the gap after it.
// The gap is read from CSS so phones can use a tighter one.
function carouselStep(track) {
  var visible = getVisibleCount();
  var gap = parseFloat(getComputedStyle(track).columnGap) || 20;
  return (track.clientWidth - gap * (visible - 1)) / visible + gap;
}

// Move a carousel row by some number of cards (negative goes back)
function scrollCarousel(regionId, direction) {
  var track = document.getElementById('track-' + regionId);
  if (!track) return;

  var cards     = track.querySelectorAll('.cCard');
  var visible   = getVisibleCount();
  var total     = cards.length;
  var maxOffset = Math.max(0, total - visible);
  var current   = carouselOffsets[regionId] || 0;
  var newOffset = Math.max(0, Math.min(maxOffset, current + direction));

  if (newOffset === current) return;
  carouselOffsets[regionId] = newOffset;

  track.style.transform = 'translateX(-' + (newOffset * carouselStep(track)) + 'px)';

  updateCarouselNav(regionId, newOffset, total);
  updateVisibleCards(regionId, newOffset);
}

// Lets you drag a carousel row with your finger on a touch screen
function initCarouselDrag(regionId) {
  var track = document.getElementById('track-' + regionId);
  if (!track) return;

  var startX    = 0;
  var deltaX    = 0;
  var baseShift = 0;
  var dragging  = false;

  track.addEventListener('touchstart', function(e) {
    dragging  = true;
    startX    = e.touches[0].clientX;
    deltaX    = 0;
    baseShift = (carouselOffsets[regionId] || 0) * carouselStep(track);
    // Turn the slide animation off so the track follows the finger directly
    track.style.transition = 'none';
  }, { passive: true });

  track.addEventListener('touchmove', function(e) {
    if (!dragging) return;
    deltaX = e.touches[0].clientX - startX;
    track.style.transform = 'translateX(' + (-baseShift + deltaX) + 'px)';
  }, { passive: true });

  track.addEventListener('touchend', function() {
    if (!dragging) return;
    dragging = false;
    track.style.transition = '';

    // Snap to whichever card position is closest to where the finger
    // let go — a long drag can skip several cards at once
    var moved = Math.round(-deltaX / carouselStep(track));

    // Put the track back first, then let scrollCarousel slide it over
    track.style.transform = 'translateX(-' + baseShift + 'px)';
    if (moved !== 0) scrollCarousel(regionId, moved);
  });
}

// Wire up finger-drag on all three carousel rows
function initCarouselSwipes() {
  REGIONS.forEach(function(region) {
    initCarouselDrag(region.id);
  });
}

// Split schools into the 3 regional rows and render each carousel
function renderCarousels(schools) {
  var anyVisible = false;

  REGIONS.forEach(function(region) {
    var regionSchools = schools.filter(function(s) {
      return region.list.indexOf(s.country) !== -1;
    });

    var section = document.getElementById('carousel-' + region.id);
    var track   = document.getElementById('track-' + region.id);
    if (!section || !track) return;

    if (regionSchools.length === 0) {
      section.hidden = true;
      return;
    }

    section.hidden = false;
    anyVisible     = true;

    // Reset position when the school list changes
    carouselOffsets[region.id] = 0;
    track.style.transform = '';

    track.innerHTML = regionSchools.map(renderCarouselCard).join('');

    updateCarouselNav(region.id, 0, regionSchools.length);
    updateVisibleCards(region.id, 0);
  });

  var empty = document.getElementById('empty-state');
  if (empty) empty.hidden = anyVisible;
}

// The desktop grid — same FLIP animation as the original design
function renderDesktopGrid(schools) {
  const grid  = document.getElementById('schools-grid');
  const empty = document.getElementById('empty-state');
  if (!grid) return;

  if (schools.length === 0) {
    if (empty) empty.hidden = false;
    grid.innerHTML = '';
    return;
  }

  if (empty) empty.hidden = true;

  // FLIP: capture old positions
  const oldRects = new Map();
  grid.querySelectorAll('[data-id]').forEach(function(el) {
    oldRects.set(el.dataset.id, el.getBoundingClientRect());
  });

  grid.innerHTML = schools.map(renderCard).join('');

  // Animate
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced) {
    grid.querySelectorAll('[data-id]').forEach(function(el) {
      const id      = el.dataset.id;
      const newRect = el.getBoundingClientRect();
      const old     = oldRects.get(id);
      if (old) {
        const dx = old.left - newRect.left;
        const dy = old.top  - newRect.top;
        if (dx !== 0 || dy !== 0) {
          el.animate(
            [{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'translate(0,0)' }],
            { duration: 520, easing: 'cubic-bezier(.22,1,.36,1)' }
          );
        }
      } else {
        el.animate(
          [{ opacity: '0', transform: 'translateY(16px)' }, { opacity: '1', transform: 'translateY(0)' }],
          { duration: 520, easing: 'cubic-bezier(.22,1,.36,1)' }
        );
      }
    });
  }
}

// renderGrid is the public API called by main.js — it fills both the
// desktop grid and the phone carousels; CSS decides which one shows.
// The grid runs last so its empty-state check has the final say.
function renderGrid(schools) {
  renderCarousels(schools);
  renderDesktopGrid(schools);
}

function updateDirCount(total) {
  const el = document.getElementById('dir-count');
  if (el) el.textContent = total;
}

function showToast(text, isError) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = text;
  el.className = 'toast show' + (isError ? ' toastError' : '');
  clearTimeout(el._t);
  el._t = setTimeout(function() { el.className = 'toast'; }, 4000);
}

function populateCountrySelect(schools) {
  const sel = document.getElementById('country-select');
  if (!sel) return;
  const countries = getCountries(schools);
  sel.innerHTML = countries.map(function(c) {
    return '<option value="' + esc(c) + '">' + (c === 'all' ? t('misc.allCountries') : esc(c)) + '</option>';
  }).join('');
}
