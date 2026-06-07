/* filters.js — pure search / filter / sort functions.
   Chain as: sort(filter(search(list))) so each step is independently testable. */

function searchSchools(schools, query) {
  if (!query || !query.trim()) return schools;
  const q = query.trim().toLowerCase();
  return schools.filter(s =>
    s.name.toLowerCase().includes(q) ||
    s.city.toLowerCase().includes(q) ||
    s.country.toLowerCase().includes(q)
  );
}

function filterSchools(schools, { country = 'all', programme = 'all', type = 'all', favoritesOnly = false } = {}) {
  return schools.filter(s => {
    if (country !== 'all' && s.country !== country) return false;
    if (programme !== 'all' && !s.programmes.includes(programme)) return false;
    if (type !== 'all' && s.type !== type) return false;
    if (favoritesOnly && !s.favorite) return false;
    return true;
  });
}

function sortSchools(schools, by) {
  const copy = [...schools];
  const fns = {
    featured: (a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || a.name.localeCompare(b.name),
    name:     (a, b) => a.name.localeCompare(b.name),
    city:     (a, b) => a.city.localeCompare(b.city) || a.name.localeCompare(b.name),
    country:  (a, b) => a.country.localeCompare(b.country) || a.city.localeCompare(b.city),
    newest:   (a, b) => b.yearAuthorized - a.yearAuthorized,
    oldest:   (a, b) => a.yearAuthorized - b.yearAuthorized,
  };
  return copy.sort(fns[by] || fns.featured);
}

/* Convenience wrapper used by main.js. */
function applyFilters(schools, query, filters, sortBy) {
  return sortSchools(filterSchools(searchSchools(schools, query), filters), sortBy);
}

/* Returns ['all', ...sorted unique countries]. */
function getCountries(schools) {
  const unique = [...new Set(schools.map(s => s.country))].sort();
  return ['all', ...unique];
}
