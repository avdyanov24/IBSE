/* store.js — single localStorage key for all schools (seeded + user-added). */

const STORE_KEY = 'ibse:schools:v2';

function _load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) {
      const seed = SEEDED_SCHOOLS.map(function(s) { return Object.assign({}, s); });
      localStorage.setItem(STORE_KEY, JSON.stringify(seed));
      return seed;
    }
    let parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return SEEDED_SCHOOLS.map(function(s) { return Object.assign({}, s); });

    /* If we improved the seeded data after someone already visited,
       copy the new fields (like lat/lng or a better image) into their saved copy */
    const seedMap = {};
    SEEDED_SCHOOLS.forEach(function(s) { seedMap[s.id] = s; });
    let dirty = false;
    parsed = parsed.map(function(school) {
      const seed = seedMap[school.id];
      if (!seed) return school;
      const upd = Object.assign({}, school);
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
  const schools = _load();
  const id = 'user-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
  const school = {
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
  const schools = _load();
  const idx = schools.findIndex(function(s) { return s.id === id; });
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
  const schools = _load();
  // Seeded schools are part of the directory itself — only user-added entries can be removed
  const school = schools.find(function(s) { return s.id === id; });
  if (!school || !school.userAdded) return false;
  const next = schools.filter(function(s) { return s.id !== id; });
  _save(next);
  return true;
}

function toggleFavorite(id) {
  const schools = _load();
  const idx = schools.findIndex(function(s) { return s.id === id; });
  if (idx === -1) return false;
  schools[idx].favorite = !schools[idx].favorite;
  _save(schools);
  return schools[idx].favorite;
}
