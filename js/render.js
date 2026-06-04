/* render.js — DOM rendering for the new design. */

function _esc(str) {
  var d = document.createElement('div');
  d.textContent = String(str == null ? '' : str);
  return d.innerHTML;
}

function _progBadges(programmes) {
  return programmes.map(function(p) {
    return '<span class="prog-badge">' + _esc(p) + '</span>';
  }).join('');
}

function renderCard(school, index) {
  var num      = String(index + 1).padStart(3, '0');
  var favClass = school.favorite ? ' is-fav' : '';
  var favIcon  = school.favorite ? '&#9733;' : '&#9734;';
  var offset   = (index % 3 === 1) ? ' card--offset' : '';
  var imgSrc   = school.imageUrl || 'images/school-00.jpg';

  var userBtns = school.userAdded
    ? '<button class="card__hover-btn card__hover-btn--edit" data-action="edit" data-id="' + _esc(school.id) + '">Edit</button>' +
      '<button class="card__hover-btn card__hover-btn--delete" data-action="delete" data-id="' + _esc(school.id) + '">Delete</button>'
    : '';

  return [
    '<article class="card' + offset + '" role="listitem" data-id="' + _esc(school.id) + '">',
      '<a href="pages/details.html?id=' + _esc(school.id) + '" class="card__media-link" aria-label="View ' + _esc(school.name) + '">',
        '<div class="card__media">',
          '<img class="card__img" src="' + _esc(imgSrc) + '" alt="' + _esc(school.name) + '" loading="lazy" onerror="this.src=\'images/school-00.jpg\'">',
          '<div class="card__media-hover"></div>',
          '<button class="card__fav' + favClass + '" data-action="fav" data-id="' + _esc(school.id) + '" aria-label="' + (school.favorite ? 'Remove favorite' : 'Mark favorite') + '" aria-pressed="' + school.favorite + '">' + favIcon + '</button>',
          '<div class="card__hover-bar">',
            '<span class="card__hover-index">&#8470;&nbsp;' + num + ' &middot; View &rarr;</span>',
            '<div class="card__hover-btns">' + userBtns + '</div>',
          '</div>',
        '</div>',
      '</a>',
      '<div class="card__body">',
        '<div class="card__text">',
          '<a href="pages/details.html?id=' + _esc(school.id) + '">',
            '<h3 class="card__name">' + _esc(school.name) + '</h3>',
          '</a>',
          '<p class="card__meta">' + _esc(school.country) + ' / ' + _esc(school.city) + ' &middot; ' + _esc(school.type === 'public' ? 'Public' : 'Private') + ' &middot; Auth. ' + _esc(school.yearAuthorized) + '</p>',
        '</div>',
        '<div class="card__progs">' + _progBadges(school.programmes) + '</div>',
      '</div>',
    '</article>'
  ].join('');
}

function renderGrid(schools) {
  var grid  = document.getElementById('schools-grid');
  var empty = document.getElementById('empty-state');
  if (!grid) return;

  if (schools.length === 0) {
    if (empty) empty.hidden = false;

    // FLIP: capture old positions before clearing
    var oldRects = new Map();
    grid.querySelectorAll('[data-id]').forEach(function(el) {
      oldRects.set(el.dataset.id, el.getBoundingClientRect());
    });
    grid.innerHTML = '';
    return;
  }

  if (empty) empty.hidden = true;

  // FLIP: capture old positions
  var oldRects = new Map();
  grid.querySelectorAll('[data-id]').forEach(function(el) {
    oldRects.set(el.dataset.id, el.getBoundingClientRect());
  });

  grid.innerHTML = schools.map(renderCard).join('');

  // Animate
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced) {
    grid.querySelectorAll('[data-id]').forEach(function(el) {
      var id      = el.dataset.id;
      var newRect = el.getBoundingClientRect();
      var old     = oldRects.get(id);
      if (old) {
        var dx = old.left - newRect.left;
        var dy = old.top  - newRect.top;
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

function updateDirCount(total) {
  var el = document.getElementById('dir-count');
  if (el) el.textContent = total;
}

function showToast(text, isError) {
  var el = document.getElementById('toast');
  if (!el) return;
  el.textContent = text;
  el.className = 'toast show' + (isError ? ' toast--error' : '');
  clearTimeout(el._t);
  el._t = setTimeout(function() { el.className = 'toast'; }, 4000);
}

function populateCountrySelect(schools) {
  var sel = document.getElementById('country-select');
  if (!sel) return;
  var countries = getCountries(schools);
  sel.innerHTML = countries.map(function(c) {
    return '<option value="' + _esc(c) + '">' + (c === 'all' ? 'All countries' : _esc(c)) + '</option>';
  }).join('');
}
