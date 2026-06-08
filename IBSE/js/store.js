/* store.js — single localStorage key for all schools (seeded + user-added). */

const STORE_KEY = 'ibse:schools:v2';

function _load() {
  try {
    var raw = localStorage.getItem(STORE_KEY);
    if (!raw) {
      var seed = SEEDED_SCHOOLS.map(function(s) { return Object.assign({}, s); });
      localStorage.setItem(STORE_KEY, JSON.stringify(seed));
      return seed;
    }
    var parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return SEEDED_SCHOOLS.map(function(s) { return Object.assign({}, s); });

    /* Backfill fields added to SEEDED_SCHOOLS after first cache (e.g. lat/lng, imageUrl) */
    var seedMap = {};
    SEEDED_SCHOOLS.forEach(function(s) { seedMap[s.id] = s; });
    var dirty = false;
    parsed = parsed.map(function(school) {
      var seed = seedMap[school.id];
      if (!seed) return school;
      var upd = Object.assign({}, school);
      if (seed.lat  != null && upd.lat  !== seed.lat)  { upd.lat  = seed.lat;  dirty = true; }
      if (seed.lng  != null && upd.lng  !== seed.lng)  { upd.lng  = seed.lng;  dirty = true; }
      if (seed.imageUrl && (!upd.imageUrl || upd.imageUrl.endsWith('.jpeg'))) {
        upd.imageUrl = seed.imageUrl; dirty = true;
      }
      /* Always sync authoritative data fields for non-user-added schools */
      if (!upd.userAdded) {
        if (seed.yearAuthorized && upd.yearAuthorized !== seed.yearAuthorized) {
          upd.yearAuthorized = seed.yearAuthorized; dirty = true;
        }
        if (seed.programmes && JSON.stringify(upd.programmes) !== JSON.stringify(seed.programmes)) {
          upd.programmes = seed.programmes.slice(); dirty = true;
        }
        if (seed.type && upd.type !== seed.type) {
          upd.type = seed.type; dirty = true;
        }
      }
      return upd;
    });
    if (dirty) localStorage.setItem(STORE_KEY, JSON.stringify(parsed));
    return parsed;
  } catch (e) {
    return SEEDED_SCHOOLS.map(function(s) { return Object.assign({}, s); });
  }
}

function _save(schools) {
  localStorage.setItem(STORE_KEY, JSON.stringify(schools));
}

function getAllSchools() {
  return _load();
}

function getSchoolById(id) {
  return _load().find(function(s) { return s.id === id; }) || null;
}

function addSchool(data) {
  var schools = _load();
  var id = 'user-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
  var school = {
    id: id,
    name: data.name,
    city: data.city,
    country: data.country,
    programmes: data.programmes,
    type: data.type,
    language: data.language || '',
    yearAuthorized: data.yearAuthorized,
    description: data.description || '',
    imageUrl: data.imageUrl || '',
    favorite: false,
    userAdded: true
  };
  schools.push(school);
  _save(schools);
  return school;
}

function updateSchool(id, data) {
  var schools = _load();
  var idx = schools.findIndex(function(s) { return s.id === id; });
  if (idx === -1) return false;
  schools[idx] = Object.assign({}, schools[idx], {
    name: data.name,
    city: data.city,
    country: data.country,
    programmes: data.programmes,
    type: data.type,
    language: data.language || '',
    yearAuthorized: data.yearAuthorized,
    description: data.description || '',
    imageUrl: data.imageUrl !== undefined ? data.imageUrl : schools[idx].imageUrl,
  });
  _save(schools);
  return true;
}

function deleteSchool(id) {
  var schools = _load();
  var next = schools.filter(function(s) { return s.id !== id; });
  if (next.length === schools.length) return false;
  _save(next);
  return true;
}

function toggleFavorite(id) {
  var schools = _load();
  var idx = schools.findIndex(function(s) { return s.id === id; });
  if (idx === -1) return false;
  schools[idx].favorite = !schools[idx].favorite;
  _save(schools);
  return schools[idx].favorite;
}
