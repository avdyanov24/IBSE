/* render.js — DOM rendering helpers.
   All functions operate on existing DOM nodes; they never import or export. */

function _esc(str) {
  const d = document.createElement('div');
  d.textContent = String(str ?? '');
  return d.innerHTML;
}

function _progBadges(programmes) {
  return programmes.map(p => `<span class="badge badge--prog">${_esc(p)}</span>`).join('');
}

function renderCard(school, index) {
  const num = String(index + 1).padStart(2, '0');
  const favClass  = school.favorite ? ' is-fav' : '';
  const favIcon   = school.favorite ? '&#9829;' : '&#9825;';
  const favLabel  = school.favorite ? 'Remove from favorites' : 'Add to favorites';

  const userControls = school.userAdded ? `
    <div class="card__user-btns">
      <a href="pages/details.html?id=${school.id}" class="card__action-link">View</a>
      <a href="pages/add.html?id=${school.id}" class="card__action-link">Edit</a>
      <button class="card__action-btn card__delete" data-id="${_esc(school.id)}" aria-label="Delete ${_esc(school.name)}">Delete</button>
    </div>` : '';

  return `
    <article class="card${school.featured ? ' card--feature' : ''}" role="listitem" data-id="${_esc(school.id)}">
      <a href="pages/details.html?id=${school.id}" class="card__media-link" tabindex="-1" aria-hidden="true">
        <div class="card__media">
          <span class="card__index" aria-hidden="true">${num}</span>
          <span class="card__type-badge">${_esc(school.type)}</span>
          <div class="card__placeholder" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.8">
              <rect x="3" y="3" width="18" height="18" rx="2"/>
              <circle cx="8.5" cy="8.5" r="1.5"/>
              <path d="m21 15-5-5L5 21"/>
            </svg>
          </div>
        </div>
      </a>
      <div class="card__body">
        <div class="card__text">
          <a href="pages/details.html?id=${school.id}" class="card__name-link">
            <h3 class="card__name">${_esc(school.name)}</h3>
          </a>
          <div class="card__where">${_esc(school.city)}, ${_esc(school.country)}</div>
          <div class="card__progs">${_progBadges(school.programmes)}</div>
        </div>
        <div class="card__footer">
          <span class="card__year">IB since ${_esc(school.yearAuthorized)}</span>
          <div class="card__controls">
            <button class="card__fav${favClass}" data-id="${_esc(school.id)}"
                    aria-label="${favLabel}" aria-pressed="${school.favorite}">${favIcon}</button>
            ${userControls}
          </div>
        </div>
      </div>
      ${school.featured ? '<div class="card__featured-tag">Featured</div>' : ''}
    </article>`;
}

function renderGrid(schools) {
  const grid  = document.getElementById('schools-grid');
  const empty = document.getElementById('empty-state');
  if (!grid) return;

  if (schools.length === 0) {
    grid.innerHTML = '';
    if (empty) empty.hidden = false;
  } else {
    if (empty) empty.hidden = true;
    grid.innerHTML = schools.map((s, i) => renderCard(s, i)).join('');
    requestAnimationFrame(() => {
      grid.querySelectorAll('.card').forEach((el, i) => {
        setTimeout(() => el.classList.add('in'), i * 55);
      });
    });
  }
}

function updateCount(shown, total) {
  const s = document.getElementById('count-shown');
  const t = document.getElementById('count-total');
  if (s) s.textContent = String(shown).padStart(2, '0');
  if (t) t.textContent = String(total).padStart(2, '0');
}

function showMessage(text, type = 'success') {
  const el = document.getElementById('status-msg');
  if (!el) return;
  el.textContent = text;
  el.className = `status-msg status-msg--${type}`;
  el.hidden = false;
  clearTimeout(el._t);
  el._t = setTimeout(() => { el.hidden = true; }, 4000);
}

function populateCountrySelect(schools) {
  const sel = document.getElementById('country-select');
  if (!sel) return;
  sel.innerHTML = getCountries(schools)
    .map(c => `<option value="${_esc(c)}">${c === 'all' ? 'All countries' : _esc(c)}</option>`)
    .join('');
}
