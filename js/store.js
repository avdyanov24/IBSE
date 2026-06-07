/* store.js — localStorage read/write layer.
   Seeded schools live in data.js; user schools and favorites live here. */

const STORE_KEY = 'ib_schools_user';
const FAV_KEY   = 'ib_schools_favorites';

function _readUserSchools() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY)) || []; }
  catch { return []; }
}

function _writeUserSchools(schools) {
  localStorage.setItem(STORE_KEY, JSON.stringify(schools));
}

function _readFavorites() {
  try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; }
  catch { return []; }
}

function _writeFavorites(favs) {
  localStorage.setItem(FAV_KEY, JSON.stringify(favs));
}

/* Returns the merged list (seeded + user) with favorite flags applied. */
function getAllSchools() {
  const favs = _readFavorites();
  const user = _readUserSchools();

  const seeded = SEEDED_SCHOOLS.map(s => ({ ...s, favorite: favs.includes(s.id) }));
  const userMapped = user.map(s => ({ ...s, favorite: favs.includes(s.id) }));

  return [...seeded, ...userMapped];
}

function getSchoolById(id) {
  return getAllSchools().find(s => s.id === id) || null;
}

/* Returns the newly created school object (with generated id). */
function addSchool(data) {
  const user = _readUserSchools();
  const id = 'user-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
  const school = {
    id,
    name: data.name,
    city: data.city,
    country: data.country,
    programmes: data.programmes,
    type: data.type,
    language: data.language,
    yearAuthorized: data.yearAuthorized,
    description: data.description || '',
    favorite: false,
    userAdded: true,
    featured: false,
  };
  user.push(school);
  _writeUserSchools(user);
  return school;
}

/* Updates a user-added school in place. Returns true on success. */
function updateSchool(id, data) {
  const user = _readUserSchools();
  const idx = user.findIndex(s => s.id === id);
  if (idx === -1) return false;
  user[idx] = {
    ...user[idx],
    name: data.name,
    city: data.city,
    country: data.country,
    programmes: data.programmes,
    type: data.type,
    language: data.language,
    yearAuthorized: data.yearAuthorized,
    description: data.description || '',
  };
  _writeUserSchools(user);
  return true;
}

/* Removes a user-added school. Returns true on success. */
function deleteSchool(id) {
  const user = _readUserSchools();
  const next = user.filter(s => s.id !== id);
  if (next.length === user.length) return false;
  _writeUserSchools(next);
  return true;
}

/* Toggles favorite for any school (seeded or user). Returns new state. */
function toggleFavorite(id) {
  const favs = _readFavorites();
  const i = favs.indexOf(id);
  if (i === -1) favs.push(id);
  else favs.splice(i, 1);
  _writeFavorites(favs);
  return favs.includes(id);
}
