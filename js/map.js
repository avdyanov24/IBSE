/* map.js — interactive Leaflet map of the IB schools across Europe.
   Used on the about page. Depends on:
     • data.js + store.js → getAllSchools()
     • Leaflet (window.L) → loaded from the CDN *before* this file.
   Exposes initSchoolsMap(elementId) on window. main.js is NOT needed here. */

(function () {
  'use strict';

  /* Approximate country centroids. Seeded schools carry their own lat/lng;
     this table is only a fallback so a user-added school — which has no
     coordinates — still appears, dropped on the middle of its country. */
  const COUNTRY_CENTROIDS = {
    Austria:          [47.59, 14.14],
    Belgium:          [50.64,  4.66],
    Bulgaria:         [42.73, 25.49],
    Croatia:          [45.10, 15.52],
    Czechia:          [49.80, 15.47],
    Denmark:          [56.00,  9.50],
    Estonia:          [58.60, 25.01],
    Finland:          [62.50, 25.50],
    France:           [46.60,  2.21],
    Germany:          [51.20, 10.40],
    Greece:           [39.07, 22.00],
    Hungary:          [47.16, 19.50],
    Ireland:          [53.18, -8.14],
    Italy:            [42.80, 12.83],
    Latvia:           [56.88, 24.60],
    Lithuania:        [55.20, 23.88],
    Luxembourg:       [49.81,  6.13],
    Netherlands:      [52.13,  5.29],
    Norway:           [61.50,  8.50],
    Poland:           [52.07, 19.48],
    Portugal:         [39.56, -8.09],
    Romania:          [45.94, 24.97],
    Serbia:           [44.02, 21.01],
    Slovakia:         [48.70, 19.50],
    Slovenia:         [46.15, 14.99],
    Spain:            [40.20, -3.70],
    Sweden:           [62.20, 15.63],
    Switzerland:      [46.80,  8.23],
    Turkey:           [39.06, 35.17],
    Ukraine:          [48.38, 31.17],
    "United Kingdom": [54.00, -2.50]
  };

  function esc(value) {
    const d = document.createElement("div");
    d.textContent = String(value == null ? "" : value);
    return d.innerHTML;
  }

  /* Returns [lat, lng] for a school, or null if it can't be placed. */
  function coordsFor(school) {
    if (typeof school.lat === "number" && typeof school.lng === "number") {
      return [school.lat, school.lng];
    }
    const c = COUNTRY_CENTROIDS[school.country];
    return c ? [c[0], c[1]] : null;
  }

  function popupHtml(school) {
    const progs = (school.programmes || [])
      .map(function (p) { return '<span class="map-pop__badge">' + esc(p) + "</span>"; })
      .join("");
    return "" +
      '<div class="map-pop">' +
        '<div class="map-pop__name">' + esc(school.name) + "</div>" +
        '<div class="map-pop__where">' + esc(school.city) + ", " + esc(school.country) + "</div>" +
        (progs ? '<div class="map-pop__progs">' + progs + "</div>" : "") +
        '<div class="map-pop__meta">' + esc(school.type) +
          " &middot; IB since " + esc(school.yearAuthorized) + "</div>" +
      "</div>";
  }

  /* A small CSS-styled dot rather than the default blue Leaflet pin,
     so the map reads as part of the editorial design system. */
  function markerIcon(featured) {
    const size = featured ? 22 : 14;
    return L.divIcon({
      className: "school-pin",
      html: '<span class="school-pin__dot' +
            (featured ? " school-pin__dot--feature" : "") + '"></span>',
      iconSize:    [size, size],
      iconAnchor:  [size / 2, size / 2],
      popupAnchor: [0, -(size / 2) - 2]
    });
  }

  function initSchoolsMap(elementId) {
    const host = document.getElementById(elementId);
    if (!host) return;

    if (typeof L === "undefined" || typeof getAllSchools !== "function") {
      // Library or data missing — leave a readable note, not an empty box.
      host.innerHTML =
        '<p class="about-map__fallback">Map unavailable — the mapping library could not be loaded.</p>';
      return;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const map = L.map(host, {
      zoomControl:         true,
      scrollWheelZoom:     false,   // don't hijack the page scroll
      fadeAnimation:       !reduce,
      zoomAnimation:       !reduce,
      markerZoomAnimation: !reduce
    });

    L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
      subdomains: "abcd",
      maxZoom: 18,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> ' +
        'contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
    }).addTo(map);

    const points = [];
    getAllSchools().forEach(function (school) {
      const ll = coordsFor(school);
      if (!ll) return;
      L.marker(ll, {
        icon: markerIcon(school.featured),
        title: school.name,
        riseOnHover: true
      })
        .addTo(map)
        .bindPopup(popupHtml(school));
      points.push(ll);
    });

    if (points.length) {
      map.fitBounds(points, { padding: [42, 42], maxZoom: 6 });
    } else {
      map.setView([54, 12], 4);     // fallback: a view centred on Europe
    }

    /* Scroll-zoom stays off so the page keeps scrolling; we switch it on
       only once the user clicks into the map, and off again on mouse-out. */
    map.on("click",    function () { map.scrollWheelZoom.enable();  });
    map.on("mouseout", function () { map.scrollWheelZoom.disable(); });

    const countEl = document.getElementById("map-count");
    if (countEl) {
      countEl.textContent = points.length + (points.length === 1 ? " school mapped" : " schools mapped");
    }

    // Leaflet mis-measures if the container was sized after creation; nudge it.
    setTimeout(function () { map.invalidateSize(); }, 200);
  }

  window.initSchoolsMap = initSchoolsMap;
}());
