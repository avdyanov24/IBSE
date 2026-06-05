(function() {
  /* ---- mobile nav ------------------------------------ */
  var burger = document.getElementById('nav-burger');
  var drawer = document.getElementById('nav-drawer');
  if (burger && drawer) {
    burger.addEventListener('click', function() {
      var open = drawer.classList.toggle('open');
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
  function esc(str) {
    var d = document.createElement('div');
    d.textContent = String(str == null ? '' : str);
    return d.innerHTML;
  }
  function showToast(text) {
    var el = document.getElementById('toast');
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

  /* ---- load school ----------------------------------- */
  var params = new URLSearchParams(location.search);
  var id     = params.get('id') || '';
  var root   = document.getElementById('page-root');
  var school = id ? getSchoolById(id) : null;

  /* ---- not found ------------------------------------- */
  if (!school) {
    document.title = 'Not Found — IB Schools of Europe';
    root.innerHTML =
      '<section style="padding:clamp(120px,18vh,180px) clamp(24px,5vw,96px) 80px">' +
        '<p style="font-family:\'JetBrains Mono\',monospace;font-size:11px;text-transform:uppercase;letter-spacing:.3em;color:#8b7e66;margin-bottom:14px">Not found</p>' +
        '<h1 style="font-family:\'Cormorant Garamond\',serif;font-size:clamp(32px,5vw,64px);line-height:1;margin-bottom:16px">School not found.</h1>' +
        '<p style="font-family:Inter,sans-serif;font-size:15px;color:rgba(20,20,20,.6);margin-bottom:28px">The school you\'re looking for doesn\'t exist or may have been deleted.</p>' +
        '<a href="../index.html" class="btnPrimary">Back to directory</a>' +
      '</section>';
    return;
  }

  /* ---- page title ------------------------------------ */
  document.title = school.name + ' — IB Schools of Europe';

  /* ---- programme list -------------------------------- */
  var progStr = school.programmes.join(' &middot; ');
  var imgSrc  = resolveImg(school.imageUrl);

  /* ---- index among all schools ----------------------- */
  var allSchools = getAllSchools();
  var plateNum   = String(allSchools.findIndex(function(s) { return s.id === school.id; }) + 1).padStart(3, '0');

  /* ---- description ----------------------------------- */
  var descText = school.description ||
    (school.name + ' is an International Baccalaureate world school based in ' + school.city + ', ' + school.country +
     ', offering the ' + school.programmes.join(', ') + ' programme' + (school.programmes.length > 1 ? 's' : '') +
     '. Authorised in ' + school.yearAuthorized + '.');

  /* ---- user badge ------------------------------------ */
  var userBadge = school.userAdded ? '<span class="detailUserBadge">Added by you</span>' : '';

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
        '<dl class="detailDl">' +
          '<div><dt class="detailDt">Country</dt><dd class="detailDd">' + esc(school.country) + '</dd></div>' +
          '<div><dt class="detailDt">City</dt><dd class="detailDd">' + esc(school.city) + '</dd></div>' +
          '<div><dt class="detailDt">Type</dt><dd class="detailDd">' + esc(school.type === 'public' ? 'Public' : 'Private') + '</dd></div>' +
          '<div><dt class="detailDt">Authorised</dt><dd class="detailDd">' + esc(school.yearAuthorized) + '</dd></div>' +
        '</dl>' +
        (school.userAdded
          ? '<div class="detailActions">' +
              '<a href="add.html?id=' + encodeURIComponent(school.id) + '" class="btnOutline">Edit school</a>' +
              '<button class="btnPrimary" id="detail-delete" data-id="' + esc(school.id) + '">Delete school</button>' +
            '</div>'
          : '') +
        '<a href="../index.html#schools" class="detailBackLink">&larr; Back to the index</a>' +
      '</div>' +
    '</section>';

  /* ---- favorite toggle ------------------------------ */
  var favBtn = document.getElementById('detail-fav');
  if (favBtn) {
    favBtn.addEventListener('click', function() {
      var isFav = toggleFavorite(this.dataset.id);
      this.classList.toggle('active', isFav);
      this.setAttribute('aria-pressed', String(isFav));
      this.innerHTML = isFav ? '&#9733; Favorited' : '&#9734; Favorite';
      showToast(isFav ? 'Added to favorites.' : 'Removed from favorites.');
    });
  }

  /* ---- delete --------------------------------------- */
  var delBtn = document.getElementById('detail-delete');
  if (delBtn) {
    delBtn.addEventListener('click', function() {
      if (window.confirm('Delete "' + school.name + '"? This cannot be undone.')) {
        deleteSchool(this.dataset.id);
        location.href = '../index.html?deleted=1';
      }
    });
  }
}());
