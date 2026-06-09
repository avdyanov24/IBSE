/* ---- nav scroll state (scroll-linked fade) ---- */
(function() {
  var nav = document.getElementById('nav');
  if (!nav) return;
  var hasHero   = document.querySelector('.hero, .pageHeroImg, .addHero');
  var FULL_AT   = 300;
  var MAX_ALPHA = 0.82;
  function update() {
    var y     = window.scrollY;
    var alpha = hasHero ? Math.min(y / FULL_AT, 1) * MAX_ALPHA : MAX_ALPHA;
    nav.style.background = 'rgba(22,22,22,' + alpha.toFixed(3) + ')';
    nav.classList.toggle('nav--scrolled', y > 80 || !hasHero);
  }
  update();
  window.addEventListener('scroll', update, { passive: true });
}());

/* ---- image panel: primary zone + 2x2 gallery slots ---- */
(function() {
  var MAX_BYTES = 2 * 1024 * 1024; /* 2 MB per image */

  /* FileReader helper -- calls cb(dataUrl) on success */
  function readFile(file, cb) {
    if (!file || !file.type.startsWith('image/')) return;
    if (file.size > MAX_BYTES) {
      alert('That image is larger than 2 MB and may exceed storage limits.\nPlease paste a URL instead, or choose a smaller file.');
      return;
    }
    var reader = new FileReader();
    reader.onload = function(e) { cb(e.target.result); };
    reader.readAsDataURL(file);
  }

  /* ---- PRIMARY ZONE ---- */
  var dropZone  = document.getElementById('drop-zone');
  var fileInput = document.getElementById('f-image-file');
  var urlInput  = document.getElementById('f-imageurl');
  var dataField = document.getElementById('f-imagedata'); /* hidden -- stores data URL */
  var preview   = document.getElementById('img-preview');
  var removeBtn = document.getElementById('img-remove');

  if (dropZone && fileInput && urlInput) {
    function applyPrimary(src) {
      preview.src = src;
      dropZone.classList.add('has-image');
      removeBtn.hidden = false;
    }
    function clearPrimary() {
      preview.src = '';
      dropZone.classList.remove('has-image');
      removeBtn.hidden = true;
      fileInput.value = '';
      urlInput.value  = '';
      if (dataField) dataField.value = '';
    }

    fileInput.addEventListener('change', function() {
      readFile(fileInput.files[0], function(src) {
        if (dataField) dataField.value = src;
        urlInput.value = '';
        applyPrimary(src);
      });
    });
    urlInput.addEventListener('input', function() {
      var val = urlInput.value.trim();
      if (dataField) dataField.value = '';
      if (val && /^https?:\/\//i.test(val)) { applyPrimary(val); }
      else if (!val) { clearPrimary(); }
    });
    preview.addEventListener('error', function() {
      if (!dataField || !dataField.value) {
        dropZone.classList.remove('has-image');
        removeBtn.hidden = true;
      }
    });
    removeBtn.addEventListener('click', clearPrimary);
    dropZone.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fileInput.click(); }
    });
    dropZone.addEventListener('dragover', function(e) {
      e.preventDefault(); dropZone.classList.add('drag-over');
    });
    ['dragleave', 'dragend'].forEach(function(ev) {
      dropZone.addEventListener(ev, function() { dropZone.classList.remove('drag-over'); });
    });
    dropZone.addEventListener('drop', function(e) {
      e.preventDefault(); dropZone.classList.remove('drag-over');
      readFile(e.dataTransfer.files[0], function(src) {
        if (dataField) dataField.value = src;
        urlInput.value = '';
        applyPrimary(src);
      });
    });
  }

  /* ---- GALLERY SLOTS (2x2 grid of small slots) ---- */
  document.querySelectorAll('.addGallerySlot').forEach(function(slot) {
    var input = slot.querySelector('.addGalleryInput');
    var img   = slot.querySelector('.addGalleryPreview');
    var rmBtn = slot.querySelector('.addGalleryRemove');

    function applySlot(src) {
      img.src = src;
      slot.classList.add('has-image');
      rmBtn.hidden = false;
      slot.dataset.src = src; /* read by validate() */
    }
    function clearSlot() {
      img.src = '';
      slot.classList.remove('has-image');
      rmBtn.hidden = true;
      if (input) input.value = '';
      delete slot.dataset.src;
    }

    if (input) {
      input.addEventListener('change', function() {
        readFile(input.files[0], applySlot);
      });
    }
    rmBtn.addEventListener('click', function(e) {
      e.stopPropagation(); /* don't re-trigger the file picker */
      clearSlot();
    });
    slot.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (input) input.click(); }
    });
    slot.addEventListener('dragover', function(e) {
      e.preventDefault(); slot.classList.add('drag-over');
    });
    ['dragleave', 'dragend'].forEach(function(ev) {
      slot.addEventListener(ev, function() { slot.classList.remove('drag-over'); });
    });
    slot.addEventListener('drop', function(e) {
      e.preventDefault(); slot.classList.remove('drag-over');
      readFile(e.dataTransfer.files[0], applySlot);
    });
  });
}());

/* ---- main form logic ---- */
(function() {
  var params    = new URLSearchParams(location.search);
  var editId    = params.get('id');
  var isEdit    = Boolean(editId && editId.trim());
  var TODAY     = new Date().getFullYear();
  var form      = document.getElementById('school-form');
  var statusEl  = document.getElementById('form-status');
  var submitBtn = document.getElementById('submit-btn');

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
  }

  /* ---- programme & type toggles ---------------------- */
  form.querySelectorAll('.addProgCard[data-prog]').forEach(function(btn) {
    btn.addEventListener('click', function() { btn.classList.toggle('active'); });
  });
  form.querySelectorAll('.addTypeBtn[data-type]').forEach(function(btn) {
    btn.addEventListener('click', function() {
      form.querySelectorAll('.addTypeBtn[data-type]').forEach(function(b) { b.classList.remove('active'); });
      btn.classList.add('active');
    });
  });

  /* ---- edit mode ------------------------------------- */
  if (isEdit) {
    var school = getSchoolById(editId);
    if (!school || !school.userAdded) {
      form.innerHTML = '<p class="fieldError" style="font-size:15px;padding-top:20px">Only schools you have added can be edited.</p><div style="margin-top:20px"><a href="../index.html" class="btnOutline">Back to directory</a></div>';
    } else {
      document.title = 'Edit School -- IB Schools of Europe';
      document.getElementById('form-eyebrow').textContent = 'Edit Entry - IB Schools of Europe';
      document.getElementById('form-heading').innerHTML = 'Revise this <em>institution.</em>';
      submitBtn.innerHTML = 'Save changes <span class="addSubmitArrow" aria-hidden="true">&#8594;</span>';

      document.getElementById('f-name').value        = school.name;
      document.getElementById('f-city').value        = school.city;
      document.getElementById('f-country').value     = school.country;
      document.getElementById('f-year').value        = school.yearAuthorized;
      document.getElementById('f-language').value    = school.language || '';
      document.getElementById('f-description').value = school.description || '';

      /* Restore existing cover image */
      if (school.imageUrl) {
        var urlEl  = document.getElementById('f-imageurl');
        var dataEl = document.getElementById('f-imagedata');
        var prev   = document.getElementById('img-preview');
        var zone   = document.getElementById('drop-zone');
        var rmBtn  = document.getElementById('img-remove');
        if (/^https?:\/\//i.test(school.imageUrl)) {
          if (urlEl) urlEl.value = school.imageUrl;
        } else if (/^data:image\//i.test(school.imageUrl)) {
          if (dataEl) dataEl.value = school.imageUrl;
        }
        if (prev && zone) { prev.src = school.imageUrl; zone.classList.add('has-image'); }
        if (rmBtn) rmBtn.hidden = false;
      }

      /* Restore additional gallery images */
      if (school.galleryImages && school.galleryImages.length) {
        var slots = document.querySelectorAll('.addGallerySlot');
        school.galleryImages.forEach(function(src, i) {
          if (!slots[i] || !src) return;
          var img   = slots[i].querySelector('.addGalleryPreview');
          var rmBtn = slots[i].querySelector('.addGalleryRemove');
          img.src = src;
          slots[i].classList.add('has-image');
          slots[i].dataset.src = src;
          if (rmBtn) rmBtn.hidden = false;
        });
      }

      form.querySelectorAll('.addProgCard[data-prog]').forEach(function(b) {
        b.classList.toggle('active', school.programmes.indexOf(b.dataset.prog) !== -1);
      });
      form.querySelectorAll('.addTypeBtn[data-type]').forEach(function(b) {
        b.classList.toggle('active', b.dataset.type === school.type);
      });
    }
  }

  /* ---- helpers --------------------------------------- */
  function setErr(id, msg) { var el = document.getElementById(id); if (el) el.textContent = msg; }
  function markInvalid(id, v) { var el = document.getElementById(id); if (el) el.classList.toggle('invalid', v); }
  function clearErrors() {
    /* fieldError spans may be inside the form OR in the aside panel */
    document.querySelectorAll('.fieldError').forEach(function(e) { e.textContent = ''; });
    document.querySelectorAll('.invalid').forEach(function(e) { e.classList.remove('invalid'); });
  }
  function showStatus(msg, err) {
    statusEl.textContent = msg;
    statusEl.className = 'formStatus show' + (err ? ' error' : '');
    statusEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  /* ---- validation ------------------------------------ */
  function validate() {
    clearErrors();
    var ok = true;
    var name     = document.getElementById('f-name').value.trim();
    var city     = document.getElementById('f-city').value.trim();
    var country  = document.getElementById('f-country').value.trim();
    var yearRaw  = document.getElementById('f-year').value.trim();
    var language = document.getElementById('f-language').value.trim();
    var desc     = document.getElementById('f-description').value.trim();

    /* Primary image: prefer file data URL, fall back to typed URL */
    var dataField = document.getElementById('f-imagedata');
    var imgData   = dataField ? dataField.value.trim() : '';
    var imgUrl    = document.getElementById('f-imageurl').value.trim();
    var primaryImg = imgData || imgUrl;

    /* Gallery images: collect non-empty data-src from each slot */
    var galleryImages = [];
    document.querySelectorAll('.addGallerySlot').forEach(function(slot) {
      if (slot.dataset.src) galleryImages.push(slot.dataset.src);
    });

    var progs = [];
    form.querySelectorAll('.addProgCard[data-prog].active').forEach(function(b) { progs.push(b.dataset.prog); });
    var typeBtn = form.querySelector('.addTypeBtn[data-type].active');
    var type    = typeBtn ? typeBtn.dataset.type : '';

    if (!name || name.length < 2) { setErr('err-name', 'Name is required (min 2 characters).'); markInvalid('f-name', true); ok = false; }
    if (!city)    { setErr('err-city',    'City is required.');    markInvalid('f-city',    true); ok = false; }
    if (!country) { setErr('err-country', 'Country is required.'); markInvalid('f-country', true); ok = false; }
    if (!language){ setErr('err-language','Language is required.'); markInvalid('f-language',true); ok = false; }
    var yearNum = parseInt(yearRaw, 10);
    if (!yearRaw || isNaN(yearNum) || yearNum < 1968 || yearNum > TODAY) {
      setErr('err-year', 'Enter a valid year between 1968 and ' + TODAY + '.'); markInvalid('f-year', true); ok = false;
    }
    if (progs.length === 0) { setErr('err-programmes', 'Select at least one programme.'); ok = false; }
    if (!type) { setErr('err-type', 'Select a school type.'); ok = false; }
    /* Only validate typed URL format; data URLs from FileReader are always valid */
    if (imgUrl && !imgData && !/^https?:\/\//i.test(imgUrl)) {
      setErr('err-imageurl', 'Must be a URL starting with https://');
      markInvalid('f-imageurl', true);
      ok = false;
    }
    if (!ok) return null;
    return {
      name: name, city: city, country: country, language: language,
      yearAuthorized: yearNum, programmes: progs, type: type,
      imageUrl: primaryImg,           /* primary cover -- used by school cards */
      galleryImages: galleryImages,   /* additional photos array */
      description: desc
    };
  }

  /* ---- submit ---------------------------------------- */
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    var data = validate();
    if (!data) { showStatus('Please fix the errors above.', true); return; }

    if (isEdit) {
      var ok = updateSchool(editId, data);
      if (!ok) { showStatus('Could not update -- school not found.', true); return; }
      showStatus('School updated successfully!', false);
      setTimeout(function() { location.href = '../index.html?added=1'; }, 1100);
    } else {
      addSchool(data);
      showStatus('School added to the directory!', false);
      setTimeout(function() { location.href = '../index.html?added=1'; }, 1100);
    }
  });
}());
