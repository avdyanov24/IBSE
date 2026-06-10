/* filters.js — pure search / filter / sort functions. */

function searchSchools(schools, query) {
  if (!query || !query.trim()) return schools;
  const q = query.trim().toLowerCase();
  return schools.filter(function(s) {
    return s.name.toLowerCase().includes(q) ||
           s.city.toLowerCase().includes(q) ||
           s.country.toLowerCase().includes(q);
  });
}

function filterSchools(schools, filters) {
  const country      = (filters && filters.country)      || 'all';
  const programmes   = (filters && filters.programmes)   || [];
  const type         = (filters && filters.type)         || 'all';
  const favoritesOnly = (filters && filters.favoritesOnly) || false;

  return schools.filter(function(s) {
    if (country !== 'all' && s.country !== country) return false;
    if (programmes.length > 0) {
      if (!programmes.every(function(p) { return s.programmes.includes(p); })) return false;
    }
    if (type !== 'all' && s.type !== type) return false;
    if (favoritesOnly && !s.favorite) return false;
    return true;
  });
}

function sortSchools(schools, by) {
  const copy = schools.slice();
  const fns = {
    'name-asc':  function(a,b) { return a.name.localeCompare(b.name); },
    'name-desc': function(a,b) { return b.name.localeCompare(a.name); },
    'year-asc':  function(a,b) { return a.yearAuthorized - b.yearAuthorized; },
    'year-desc': function(a,b) { return b.yearAuthorized - a.yearAuthorized; },
    'favorites': function(a,b) { return Number(b.favorite) - Number(a.favorite) || a.name.localeCompare(b.name); },
    'country':   function(a,b) { return a.country.localeCompare(b.country) || a.city.localeCompare(b.city); },
  };
  return copy.sort(fns[by] || fns['name-asc']);
}

function applyFilters(schools, query, filters, sortBy) {
  return sortSchools(filterSchools(searchSchools(schools, query), filters), sortBy);
}

function getCountries(schools) {
  const unique = [];
  schools.forEach(function(s) {
    if (unique.indexOf(s.country) === -1) unique.push(s.country);
  });
  unique.sort();
  return ['all'].concat(unique);
}
