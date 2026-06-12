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
    ? '<button class="cardHoverBtn cardHoverBtnEdit" data-action="edit" data-id="' + esc(school.id) + '">' + t('card.edit') + '</button>' +
      '<button class="cardHoverBtn cardHoverBtnDelete" data-action="delete" data-id="' + esc(school.id) + '">' + t('card.delete') + '</button>'
    : '';

  return [
    '<article class="card' + offset + '" role="listitem" data-id="' + esc(school.id) + '">',
      '<div class="cardMediaLink">',
        '<div class="cardMedia">',
          '<img class="cardImg" src="' + esc(imgSrc) + '" alt="' + esc(school.name) + '" loading="lazy" onerror="this.src=\'images/school-00.jpg\'">',
          '<div class="cardMediaHover"></div>',
          '<button class="cardFav' + favClass + '" data-action="fav" data-id="' + esc(school.id) + '" aria-label="' + (school.favorite ? t('card.favRemove') : t('card.favAdd')) + '" aria-pressed="' + school.favorite + '">' + favIcon + '</button>',
          '<div class="cardHoverBar">',
            '<span class="cardHoverIndex">&#8470;&nbsp;' + num + '</span>',
            '<div class="cardHoverBtns">' + userBtns + '</div>',
          '</div>',
        '</div>',
      '</div>',
      '<div class="cardBody">',
        '<div class="cardText">',
          '<h3 class="cardName">' + esc(school.name) + '</h3>',
          '<p class="cardMeta">' + esc(tCountry(school.country)) + ' / ' + esc(tCity(school.city)) + ' &middot; ' + (school.type === 'public' ? t('card.public') : t('card.private')) + ' &middot; ' + t('card.auth') + ' ' + esc(school.yearAuthorized) + '</p>',
          // User-added entries haven't been checked against the official IB registry, so we say so
          (school.userAdded ? '<span class="cardUnverified">' + t('card.unverified') + '</span>' : ''),
        '</div>',
        '<div class="cardProgs">' + _progBadges(school.programmes || []) + '</div>',
      '</div>',
    '</article>'
  ].join('');
}

function renderGrid(schools) {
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
  // The option value keeps the original country so filtering still works;
  // only the visible name is translated
  sel.innerHTML = countries.map(function(c) {
    return '<option value="' + esc(c) + '">' + (c === 'all' ? t('dir.allCountries') : esc(tCountry(c))) + '</option>';
  }).join('');
}
