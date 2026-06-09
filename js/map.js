/* map.js — interactive Leaflet map of IB schools across Europe.
   Depends on: Leaflet (window.L), data.js + store.js → getAllSchools().
   Exposes initSchoolsMap(elementId). Called by main.js after init. */

(function () {
  'use strict';

  /* Country centroids — fallback for user-added schools with no lat/lng. */
  var CENTROIDS = {
    Austria:          [47.59, 14.14],
    Belgium:          [50.64,  4.66],
    Bulgaria:         [42.73, 25.49],
    Croatia:          [45.10, 15.52],
    Czechia:          [49.80, 15.47],
    Denmark:          [56.00,  9.50],
    Finland:          [62.50, 25.50],
    France:           [46.60,  2.21],
    Germany:          [51.20, 10.40],
    Greece:           [39.07, 22.00],
    Hungary:          [47.16, 19.50],
    Ireland:          [53.18, -8.14],
    Italy:            [42.80, 12.83],
    Netherlands:      [52.13,  5.29],
    Norway:           [61.50,  8.50],
    Poland:           [52.07, 19.48],
    Portugal:         [39.56, -8.09],
    Romania:          [45.94, 24.97],
    Spain:            [40.20, -3.70],
    Sweden:           [62.20, 15.63],
    Switzerland:      [46.80,  8.23],
    "United Kingdom": [54.00, -2.50]
  };

  function esc(v) {
    var d = document.createElement('div');
    d.textContent = String(v == null ? '' : v);
    return d.innerHTML;
  }

  function coordsFor(school) {
    if (typeof school.lat === 'number' && typeof school.lng === 'number') {
      return [school.lat, school.lng];
    }
    var c = CENTROIDS[school.country];
    return c ? [c[0], c[1]] : null;
  }

  /* opts:
       detailBase  'pages/' (index.html) | '' (pages/details.html)
       imgBase     ''       (index.html) | '../' (pages/details.html)
       showLink    true (default) — set false when already on the portfolio page */
  function popupHtml(school, opts) {
    opts = opts || {};
    var detailBase = opts.detailBase !== undefined ? opts.detailBase : 'pages/';
    var imgBase    = opts.imgBase    !== undefined ? opts.imgBase    : '';
    var showLink   = opts.showLink   !== false; /* default true */

    var rawImg = school.imageUrl || 'images/school-00.jpg';
    var imgSrc = (/^(https?:\/\/|data:)/i.test(rawImg)) ? rawImg : imgBase + rawImg;

    var detailUrl = detailBase + 'details.html?id=' + encodeURIComponent(school.id);

    var progs = (school.programmes || [])
      .map(function (p) { return '<span class="mapPop__badge">' + esc(p) + '</span>'; })
      .join('');

    var imgTag = showLink
      ? '<a href="' + detailUrl + '" class="mapPop__imgLink" tabindex="-1" aria-hidden="true">' +
          '<img class="mapPop__img" src="' + esc(imgSrc) + '" alt="' + esc(school.name) + '" ' +
               'onerror="this.src=\'' + imgBase + 'images/school-00.jpg\'">' +
        '</a>'
      : '<div class="mapPop__imgLink">' +
          '<img class="mapPop__img" src="' + esc(imgSrc) + '" alt="' + esc(school.name) + '" ' +
               'onerror="this.src=\'' + imgBase + 'images/school-00.jpg\'">' +
        '</div>';

    return '<div class="mapPop">' +
      imgTag +
      '<div class="mapPop__body">' +
        '<div class="mapPop__name">' + esc(school.name) + '</div>' +
        '<div class="mapPop__where">' + esc(school.city) + ', ' + esc(school.country) + '</div>' +
        (progs ? '<div class="mapPop__progs">' + progs + '</div>' : '') +
        '<div class="mapPop__meta">' + esc(school.type === 'public' ? 'Public' : 'Private') +
          ' &middot; IB since ' + esc(school.yearAuthorized) + '</div>' +
        (showLink ? '<a href="' + detailUrl + '" class="mapPop__link">View portfolio &rarr;</a>' : '') +
      '</div>' +
    '</div>';
  }

  function markerIcon(featured) {
    /* Featured pin is only a touch larger — same accent colour, no halo ring */
    var size = featured ? 15 : 13;
    return L.divIcon({
      className: 'schoolPin',
      html: '<span class="schoolPin__dot' + (featured ? ' schoolPin__dot--featured' : '') + '"></span>',
      iconSize:    [size, size],
      iconAnchor:  [size / 2, size / 2],
      popupAnchor: [0, -(size / 2) - 2]
    });
  }

  function initSchoolsMap(elementId) {
    var host = document.getElementById(elementId);
    if (!host) return;

    if (typeof L === 'undefined' || typeof getAllSchools !== 'function') {
      host.innerHTML = '<p style="padding:28px;text-align:center;opacity:.5">Map unavailable.</p>';
      return;
    }

    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var map = L.map(host, {
      zoomControl:         true,
      scrollWheelZoom:     false,
      fadeAnimation:       !reduce,
      zoomAnimation:       !reduce,
      markerZoomAnimation: !reduce
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      subdomains: 'abcd',
      maxZoom: 18,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> ' +
        'contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
    }).addTo(map);

    var popOpts = { detailBase: 'pages/', imgBase: '' };
    var points = [];
    getAllSchools().forEach(function (school) {
      var ll = coordsFor(school);
      if (!ll) return;
      L.marker(ll, {
        icon: markerIcon(school.featured),
        title: school.name,
        riseOnHover: true
      }).addTo(map).bindPopup(popupHtml(school, popOpts), { maxWidth: 300 });
      points.push(ll);
    });

    if (points.length) {
      map.fitBounds(points, { padding: [40, 40], maxZoom: 6 });
    } else {
      map.setView([52, 13], 4);
    }

    /* Enable scroll-zoom on click, disable on mouse-out */
    map.on('click',    function () { map.scrollWheelZoom.enable(); });
    map.on('mouseout', function () { map.scrollWheelZoom.disable(); });

    var countEl = document.getElementById('map-count');
    if (countEl) {
      countEl.textContent = points.length + ' school' + (points.length !== 1 ? 's' : '') + ' mapped';
    }

    setTimeout(function () { map.invalidateSize(); }, 200);
  }

  function initSingleSchoolMap(elementId, school) {
    var host = document.getElementById(elementId);
    if (!host) return;

    if (typeof L === 'undefined') {
      host.innerHTML = '<p style="padding:28px;text-align:center;opacity:.5">Map unavailable.</p>';
      return;
    }

    var ll = coordsFor(school);
    if (!ll) {
      host.innerHTML = '<p style="padding:28px;text-align:center;opacity:.5">Location not available.</p>';
      return;
    }

    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var map = L.map(host, {
      center: ll,
      zoom: 14,
      zoomControl: true,
      scrollWheelZoom: false,
      fadeAnimation:       !reduce,
      zoomAnimation:       !reduce,
      markerZoomAnimation: !reduce
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      subdomains: 'abcd',
      maxZoom: 18,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> ' +
        'contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
    }).addTo(map);

    /* detailBase '' = same /pages/ dir; showLink false = already on portfolio */
    var popOpts = { detailBase: '', imgBase: '../', showLink: false };
    L.marker(ll, {
      icon: markerIcon(school.featured),
      title: school.name,
      riseOnHover: true
    }).addTo(map).bindPopup(popupHtml(school, popOpts), { maxWidth: 300 }).openPopup();

    map.on('click',    function () { map.scrollWheelZoom.enable(); });
    map.on('mouseout', function () { map.scrollWheelZoom.disable(); });

    setTimeout(function () { map.invalidateSize(); }, 200);
  }

  window.initSchoolsMap = initSchoolsMap;
  window.initSingleSchoolMap = initSingleSchoolMap;
}());
