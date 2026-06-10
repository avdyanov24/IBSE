/* ---- nav scroll state (scroll-linked fade) ---- */
(function() {
  const nav = document.getElementById('nav');
  if (!nav) return;
  const hasHero   = document.querySelector('.hero, .pageHeroImg');
  const FULL_AT   = 300;
  const MAX_ALPHA = 0.82;
  function update() {
    const y     = window.scrollY;
    const alpha = hasHero ? Math.min(y / FULL_AT, 1) * MAX_ALPHA : MAX_ALPHA;
    nav.style.background = 'rgba(22,22,22,' + alpha.toFixed(3) + ')';
    nav.classList.toggle('nav--scrolled', y > 80 || !hasHero);
  }
  update();
  window.addEventListener('scroll', update, { passive: true });
}());

(function() {
  /* ---- mobile nav ------------------------------------ */
  const burger = document.getElementById('nav-burger');
  const drawer = document.getElementById('nav-drawer');
  if (burger && drawer) {
    burger.addEventListener('click', function() {
      const open = drawer.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    drawer.querySelectorAll('a').forEach(function(a) {
      a.addEventListener('click', function() {
        drawer.classList.remove('open');
        burger.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---- helpers --------------------------------------- */
  /* Makes text safe to put inside HTML. Also defined in render.js, map.js and
     auth.js on purpose — each page only loads some of our JS files. */
  function esc(str) {
    const d = document.createElement('div');
    d.textContent = String(str == null ? '' : str);
    return d.innerHTML;
  }
  function showToast(text) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = text;
    el.className = 'toast show';
    clearTimeout(el._t);
    el._t = setTimeout(function() { el.className = 'toast'; }, 4000);
  }
  /* image path from pages/ needs ../ prefix for local images */
  function resolveImg(url) {
    if (!url) return '../images/school-00.jpg';
    if (/^https?:\/\//i.test(url)) return url;
    return '../' + url;
  }

  /* ---- programme metadata ----------------------------- */
  const PROG_INFO = {
    PYP: {
      full: 'Primary Years Programme',
      ages: 'Ages 3–12',
      desc: 'An inquiry-based framework that nurtures curiosity and develops foundational academic skills alongside social and emotional growth — designed for young learners across all cultures.'
    },
    MYP: {
      full: 'Middle Years Programme',
      ages: 'Ages 11–16',
      desc: 'Encourages students to make practical connections between their studies and the real world. Spans eight subject groups and builds critical, reflective thinking over five years.'
    },
    DP: {
      full: 'Diploma Programme',
      ages: 'Ages 16–19',
      desc: 'A rigorous pre-university course recognized by leading universities worldwide. Students study six subjects across groups, plus Theory of Knowledge, an Extended Essay, and CAS activities.'
    },
    CP: {
      full: 'Career-related Programme',
      ages: 'Ages 16–19',
      desc: 'Combines IB Diploma courses with career-related studies, developing practical skills alongside academic rigour — preparing students for further education, employment, and lifelong learning.'
    }
  };

  /* ---- load school ----------------------------------- */
  const params = new URLSearchParams(location.search);
  const id     = params.get('id') || '';
  const root   = document.getElementById('page-root');
  const school = id ? getSchoolById(id) : null;

  /* ---- not found ------------------------------------- */
  if (!school) {
    document.title = 'Not Found — IB Schools of Europe';
    root.innerHTML =
      '<section style="padding:clamp(120px,18vh,180px) clamp(24px,5vw,96px) 80px">' +
        '<p style="font-family:\'IBM Plex Mono\',monospace;font-size:11px;text-transform:uppercase;letter-spacing:.3em;color:#8b7e66;margin-bottom:14px">Not found</p>' +
        '<h1 style="font-family:\'Cormorant Garamond\',serif;font-size:clamp(32px,5vw,64px);line-height:1;margin-bottom:16px">School not found.</h1>' +
        '<p style="font-family:Inter,sans-serif;font-size:15px;color:rgba(20,20,20,.6);margin-bottom:28px">The school you\'re looking for doesn\'t exist or may have been deleted.</p>' +
        '<a href="../index.html" class="btnPrimary">Back to directory</a>' +
      '</section>';
    return;
  }

  /* ---- page title ------------------------------------ */
  document.title = school.name + ' — IB Schools of Europe';

  /* ---- programme list (header strip) ----------------- */
  const progStr = school.programmes.join(' &middot; ');
  const imgSrc  = resolveImg(school.imageUrl);

  /* ---- index among all schools ----------------------- */
  const allSchools = getAllSchools();
  const plateNum   = String(allSchools.findIndex(function(s) { return s.id === school.id; }) + 1).padStart(3, '0');

  /* ---- description ----------------------------------- */
  const descText = school.description ||
    (school.name + ' is an International Baccalaureate world school based in ' + school.city + ', ' + school.country +
     ', offering the ' + school.programmes.join(', ') + ' programme' + (school.programmes.length > 1 ? 's' : '') +
     '. Authorised in ' + school.yearAuthorized + '.');

  /* ---- user badge ------------------------------------ */
  const userBadge = school.userAdded ? '<span class="detailUserBadge">Added by you &middot; Unverified</span>' : '';

  /* ---- programme accordion HTML ---------------------- */
  const progCards = school.programmes.map(function(code) {
    const info = PROG_INFO[code] || { full: code, ages: '', desc: '' };
    return '<div class="detailProgItem" tabindex="0" role="button" aria-expanded="false">' +
      '<div class="detailProgItemHead">' +
        '<span class="detailProgItemCode">' + esc(code) + '</span>' +
        '<span class="detailProgItemFull">' + esc(info.full) + '</span>' +
        (info.ages ? '<span class="detailProgItemAges">' + esc(info.ages) + '</span>' : '') +
        '<span class="detailProgItemChevron" aria-hidden="true">+</span>' +
      '</div>' +
      '<div class="detailProgItemBody">' +
        '<p class="detailProgItemDesc">' + esc(info.desc) + '</p>' +
      '</div>' +
    '</div>';
  }).join('');

  /* ---- stat grid HTML -------------------------------- */
  const yearsSince = new Date().getFullYear() - school.yearAuthorized;
  const statGrid =
    '<div class="detailStatGrid">' +
      '<div class="detailStatCell">' +
        '<span class="detailStatValue">' + esc(school.yearAuthorized) + '</span>' +
        '<span class="detailStatLabel">IB since</span>' +
      '</div>' +
      '<div class="detailStatCell">' +
        '<span class="detailStatValue">' + (yearsSince === 0 ? 'New' : esc(yearsSince)) + '</span>' +
        '<span class="detailStatLabel">' + (yearsSince === 0 ? 'Just authorized' : 'Years authorized') + '</span>' +
      '</div>' +
      '<div class="detailStatCell">' +
        '<span class="detailStatValue">' + esc(school.type === 'public' ? 'Public' : 'Private') + '</span>' +
        '<span class="detailStatLabel">Type</span>' +
      '</div>' +
      '<div class="detailStatCell">' +
        '<span class="detailStatValue">' + esc(school.language || '—') + '</span>' +
        '<span class="detailStatLabel">Language</span>' +
      '</div>' +
    '</div>';

  /* ---- render ---------------------------------------- */
  root.innerHTML =
    '<section class="detailHero">' +
      '<img class="detailHeroImg" src="' + esc(imgSrc) + '" alt="' + esc(school.name) + '" onerror="this.src=\'../images/school-00.jpg\'">' +
      '<div class="detailHeroOverlay"></div>' +
      '<div class="detailHeroContent">' +
        '<p class="detailHeroMeta">' + esc(school.country) + ' &middot; ' + esc(school.city) + ' &middot; Auth. ' + esc(school.yearAuthorized) + '</p>' +
        '<h1 class="detailHeroName" id="detail-name">' + esc(school.name) + '</h1>' +
      '</div>' +
    '</section>' +

    '<div class="detailBackBar">' +
      '<a href="../index.html#schools" class="detailBackBtn">' +
        '<span class="detailBackBtn__arrow" aria-hidden="true">&larr;</span> Back to directory' +
      '</a>' +
    '</div>' +

    '<section class="detailMetaStrip" aria-label="School details">' +
      '<div><p class="detailMetaLabel">Type</p><p class="detailMetaValue">' + esc(school.type === 'public' ? 'Public / State' : 'Private') + '</p></div>' +
      '<div><p class="detailMetaLabel">Programmes</p><p class="detailMetaValue">' + progStr + '</p></div>' +
      '<div><p class="detailMetaLabel">Authorised</p><p class="detailMetaValue">' + esc(school.yearAuthorized) + '</p></div>' +
      '<div><p class="detailMetaLabel">Language</p><p class="detailMetaValue">' + esc(school.language || '—') + '</p></div>' +
    '</section>' +

    '<section class="detailBody">' +
      '<div class="detailSidebar">' +
        '<p class="detailPlate">Plate &#8470; ' + plateNum + '</p>' +
        userBadge +
        '<button class="detailFavBtn' + (school.favorite ? ' active' : '') + '" id="detail-fav" data-id="' + esc(school.id) + '" aria-pressed="' + school.favorite + '">' +
          (school.favorite ? '&#9733; Favorited' : '&#9734; Favorite') +
        '</button>' +
      '</div>' +
      '<div class="detailMain">' +
        '<h2>An institution in profile.</h2>' +
        '<p class="detailDesc">' + esc(descText) + '</p>' +

        '<div class="detailProgSection">' +
          '<p class="detailProgSectionTitle">Programmes offered</p>' +
          '<div class="detailProgList" role="list">' + progCards + '</div>' +
        '</div>' +

        statGrid +

        (school.userAdded
          ? '<div class="detailActions">' +
              '<a href="add.html?id=' + encodeURIComponent(school.id) + '" class="btnOutline">Edit school</a>' +
              '<button class="btnPrimary" id="detail-delete" data-id="' + esc(school.id) + '">Delete school</button>' +
            '</div>'
          : '') +
        '<a href="../index.html#schools" class="detailBackLink">&larr; Back to the index</a>' +
      '</div>' +
    '</section>' +

    '<section class="detailMapSection" aria-label="School location map">' +
      '<span class="detailMapLabel">Location</span>' +
      '<h2 class="detailMapTitle">' + esc(school.city) + ', ' + esc(school.country) + '</h2>' +
      '<div id="detail-map" class="mapFrame" role="application" aria-label="Map showing location of ' + esc(school.name) + '"></div>' +
    '</section>';

  /* ---- detail map ------------------------------------ */
  if (typeof initSingleSchoolMap === 'function') {
    initSingleSchoolMap('detail-map', school);
  }

  /* ---- programme accordion toggle ------------------- */
  root.querySelectorAll('.detailProgItem').forEach(function(item) {
    function toggle() {
      const isOpen = item.classList.toggle('open');
      item.setAttribute('aria-expanded', String(isOpen));
    }
    item.addEventListener('click', toggle);
    item.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });
  });

  /* ---- favorite toggle ------------------------------ */
  const favBtn = document.getElementById('detail-fav');
  if (favBtn) {
    favBtn.addEventListener('click', function() {
      const isFav = toggleFavorite(this.dataset.id);
      this.classList.toggle('active', isFav);
      this.setAttribute('aria-pressed', String(isFav));
      this.innerHTML = isFav ? '&#9733; Favorited' : '&#9734; Favorite';
      showToast(isFav ? 'Added to favorites.' : 'Removed from favorites.');
    });
  }

  /* ---- delete --------------------------------------- */
  const delBtn = document.getElementById('detail-delete');
  if (delBtn) {
    delBtn.addEventListener('click', function() {
      if (window.confirm('Delete "' + school.name + '"? This cannot be undone.')) {
        deleteSchool(this.dataset.id);
        location.href = '../index.html?deleted=1';
      }
    });
  }
}());
