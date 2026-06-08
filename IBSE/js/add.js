(function() {
  var params   = new URLSearchParams(location.search);
  var editId   = params.get('id');
  var isEdit   = Boolean(editId && editId.trim());
  var TODAY    = new Date().getFullYear();
  var form     = document.getElementById('school-form');
  var statusEl = document.getElementById('form-status');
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

  /* ---- toggle buttons -------------------------------- */
  form.querySelectorAll('.toggleBtn[data-prog]').forEach(function(btn) {
    btn.addEventListener('click', function() { btn.classList.toggle('active'); });
  });
  form.querySelectorAll('.toggleBtn[data-type]').forEach(function(btn) {
    btn.addEventListener('click', function() {
      form.querySelectorAll('.toggleBtn[data-type]').forEach(function(b) { b.classList.remove('active'); });
      btn.classList.add('active');
    });
  });

  /* ---- edit mode ------------------------------------- */
  if (isEdit) {
    var school = getSchoolById(editId);
    if (!school || !school.userAdded) {
      form.innerHTML = '<p class="fieldError" style="font-size:15px;padding-top:20px">Only schools you have added can be edited.</p><div style="margin-top:20px"><a href="../index.html" class="btnOutline">Back to directory</a></div>';
    } else {
      document.title = 'Edit School — IB Schools of Europe';
      document.getElementById('form-eyebrow').textContent = 'Edit entry';
      document.getElementById('form-heading').textContent = 'Revise this institution.';
      submitBtn.textContent = 'Save changes';

      document.getElementById('f-name').value     = school.name;
      document.getElementById('f-city').value     = school.city;
      document.getElementById('f-country').value  = school.country;
      document.getElementById('f-year').value     = school.yearAuthorized;
      document.getElementById('f-language').value = school.language || '';
      document.getElementById('f-description').value = school.description || '';
      if (school.imageUrl && /^https?:\/\//i.test(school.imageUrl)) {
        document.getElementById('f-imageurl').value = school.imageUrl;
      }
      form.querySelectorAll('.toggleBtn[data-prog]').forEach(function(b) {
        b.classList.toggle('active', school.programmes.indexOf(b.dataset.prog) !== -1);
      });
      form.querySelectorAll('.toggleBtn[data-type]').forEach(function(b) {
        b.classList.toggle('active', b.dataset.type === school.type);
      });
    }
  }

  /* ---- helpers --------------------------------------- */
  function setErr(id, msg) { var el = document.getElementById(id); if (el) el.textContent = msg; }
  function markInvalid(id, v) { var el = document.getElementById(id); if (el) el.classList.toggle('invalid', v); }
  function clearErrors() {
    form.querySelectorAll('.fieldError').forEach(function(e) { e.textContent = ''; });
    form.querySelectorAll('.invalid').forEach(function(e) { e.classList.remove('invalid'); });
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
    var imgUrl   = document.getElementById('f-imageurl').value.trim();
    var desc     = document.getElementById('f-description').value.trim();
    var progs    = [];
    form.querySelectorAll('.toggleBtn[data-prog].active').forEach(function(b) { progs.push(b.dataset.prog); });
    var typeBtn  = form.querySelector('.toggleBtn[data-type].active');
    var type     = typeBtn ? typeBtn.dataset.type : '';

    if (!name || name.length < 2) { setErr('err-name', 'Name is required (min 2 characters).'); markInvalid('f-name', true); ok = false; }
    if (!city) { setErr('err-city', 'City is required.'); markInvalid('f-city', true); ok = false; }
    if (!country) { setErr('err-country', 'Country is required.'); markInvalid('f-country', true); ok = false; }
    if (!language) { setErr('err-language', 'Language is required.'); markInvalid('f-language', true); ok = false; }
    var yearNum = parseInt(yearRaw, 10);
    if (!yearRaw || isNaN(yearNum) || yearNum < 1968 || yearNum > TODAY) {
      setErr('err-year', 'Enter a valid year between 1968 and ' + TODAY + '.'); markInvalid('f-year', true); ok = false;
    }
    if (progs.length === 0) { setErr('err-programmes', 'Select at least one programme.'); ok = false; }
    if (!type) { setErr('err-type', 'Select a school type.'); ok = false; }
    if (imgUrl && !/^https?:\/\//i.test(imgUrl)) { setErr('err-imageurl', 'Must be a URL (https://…) or empty.'); markInvalid('f-imageurl', true); ok = false; }
    if (!ok) return null;
    return { name: name, city: city, country: country, language: language,
             yearAuthorized: yearNum, programmes: progs, type: type,
             imageUrl: imgUrl, description: desc };
  }

  /* ---- submit ---------------------------------------- */
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    var data = validate();
    if (!data) { showStatus('Please fix the errors above.', true); return; }

    if (isEdit) {
      var ok = updateSchool(editId, data);
      if (!ok) { showStatus('Could not update — school not found.', true); return; }
      showStatus('School updated successfully!', false);
      setTimeout(function() { location.href = 'details.html?id=' + encodeURIComponent(editId); }, 1100);
    } else {
      addSchool(data);
      showStatus('School added to the directory!', false);
      setTimeout(function() { location.href = '../index.html?added=1'; }, 1100);
    }
  });
}());
