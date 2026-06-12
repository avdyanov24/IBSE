/* login.js — the login / register / forgot / reset forms on login.html.
   Talks to Supabase only through IB_AUTH, so auth.js must load first. */
(function () {

  /* ---- Nav burger ---- */
  const burger = document.getElementById('nav-burger');
  const drawer = document.getElementById('nav-drawer');
  if (burger && drawer) {
    burger.addEventListener('click', function () {
      const open = drawer.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        drawer.classList.remove('open');
        burger.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---- Sections ---- */
  const secLogin    = document.getElementById('section-login');
  const secRegister = document.getElementById('section-register');
  const secForgot   = document.getElementById('section-forgot');
  const secReset    = document.getElementById('section-reset');

  function showSection(which) {
    secLogin.hidden    = which !== 'login';
    secRegister.hidden = which !== 'register';
    secForgot.hidden   = which !== 'forgot';
    secReset.hidden    = which !== 'reset';
    clearAll();
  }

  /* ---- Helpers ---- */
  function setErr(id, msg) {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
  }
  function markInvalid(id, yes) {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('invalid', yes);
  }
  function clearAll() {
    document.querySelectorAll('.loginFieldErr').forEach(function (e) { e.textContent = ''; });
    document.querySelectorAll('.loginFieldInput').forEach(function (e) { e.classList.remove('invalid'); });
    document.querySelectorAll('.loginStatusMsg').forEach(function (e) {
      e.textContent = '';
      e.className   = 'loginStatusMsg';
    });
  }
  function setStatus(id, msg, ok) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = msg;
    el.className   = 'loginStatusMsg' + (ok ? ' loginStatusMsg--ok' : '');
  }
  function setLoading(id, on) {
    const el = document.getElementById(id);
    if (el) el.disabled = on;
  }

  function onSuccess() {
    const ref = document.referrer;
    if (ref && ref.indexOf(window.location.origin) === 0 && ref.indexOf('login.html') === -1) {
      location.href = ref;
    } else {
      location.href = '../index.html';
    }
  }

  /* ---- Listen for PASSWORD_RECOVERY event ---- */
  IB_AUTH.onAuthStateChange(function (event, session) {
    if (event === 'PASSWORD_RECOVERY') {
      showSection('reset');
    }
  });

  /* ---- Redirect if already signed in ---- */
  IB_AUTH.init(function (session) {
    if (session && secReset.hidden) onSuccess();
  });

  /* ---- Section toggles ---- */
  document.getElementById('btn-show-register').addEventListener('click', function () {
    showSection('register');
    document.getElementById('re-username').focus();
  });
  document.getElementById('btn-show-login').addEventListener('click', function () {
    showSection('login');
    document.getElementById('li-email').focus();
  });
  document.getElementById('btn-show-forgot').addEventListener('click', function () {
    showSection('forgot');
    document.getElementById('fp-email').focus();
  });
  document.getElementById('btn-back-to-login').addEventListener('click', function () {
    showSection('login');
    document.getElementById('li-email').focus();
  });

  /* ---- Login ---- */
  document.getElementById('btn-login').addEventListener('click', function () {
    clearAll();
    const email = document.getElementById('li-email').value.trim();
    const pw    = document.getElementById('li-password').value;
    let valid = true;
    if (!email) { setErr('li-err-email', t('login.emailRequired')); markInvalid('li-email', true); valid = false; }
    if (!pw)    { setErr('li-err-password', t('login.passwordRequired')); markInvalid('li-password', true); valid = false; }
    if (!valid) return;

    setLoading('btn-login', true);
    IB_AUTH.login(email, pw).then(function (res) {
      setLoading('btn-login', false);
      if (!res.ok) {
        setStatus('login-msg', res.msg, false);
      } else {
        setStatus('login-msg', t('login.signedIn'), true);
        setTimeout(onSuccess, 800);
      }
    });
  });

  ['li-email', 'li-password'].forEach(function (id) {
    document.getElementById(id).addEventListener('keydown', function (e) {
      if (e.key === 'Enter') document.getElementById('btn-login').click();
    });
  });

  /* ---- Register ---- */
  document.getElementById('btn-register').addEventListener('click', function () {
    clearAll();
    const username = document.getElementById('re-username').value.trim();
    const email    = document.getElementById('re-email').value.trim();
    const pw       = document.getElementById('re-password').value;
    const cfm      = document.getElementById('re-confirm').value;
    let valid = true;

    if (!username || username.length < 2) {
      setErr('re-err-username', t('login.usernameMin'));
      markInvalid('re-username', true); valid = false;
    }
    if (!email) {
      setErr('re-err-email', t('login.emailRequired'));
      markInvalid('re-email', true); valid = false;
    }
    if (!pw || pw.length < 6) {
      setErr('re-err-password', t('auth.passMin'));
      markInvalid('re-password', true); valid = false;
    }
    if (pw && cfm !== pw) {
      setErr('re-err-confirm', t('auth.passMismatch'));
      markInvalid('re-confirm', true); valid = false;
    }
    if (!valid) return;

    setLoading('btn-register', true);
    IB_AUTH.register(username, email, pw).then(function (res) {
      setLoading('btn-register', false);
      if (!res.ok) {
        setStatus('register-msg', res.msg, false);
      } else {
        setStatus('register-msg', t('login.accountCreated'), true);
      }
    });
  });

  ['re-username', 're-email', 're-password', 're-confirm'].forEach(function (id) {
    document.getElementById(id).addEventListener('keydown', function (e) {
      if (e.key === 'Enter') document.getElementById('btn-register').click();
    });
  });

  /* ---- Forgot password ---- */
  document.getElementById('btn-forgot').addEventListener('click', function () {
    clearAll();
    const email = document.getElementById('fp-email').value.trim();
    if (!email) {
      setErr('fp-err-email', t('login.emailRequired'));
      markInvalid('fp-email', true);
      return;
    }
    setLoading('btn-forgot', true);
    IB_AUTH.resetPassword(email).then(function (res) {
      setLoading('btn-forgot', false);
      if (!res.ok) {
        setStatus('forgot-msg', res.msg, false);
      } else {
        setStatus('forgot-msg', t('login.resetSent'), true);
      }
    });
  });

  document.getElementById('fp-email').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') document.getElementById('btn-forgot').click();
  });

  /* ---- Set new password (after clicking reset link) ---- */
  document.getElementById('btn-reset').addEventListener('click', function () {
    clearAll();
    const nw    = document.getElementById('rp-password').value;
    const cfm   = document.getElementById('rp-confirm').value;
    let valid = true;
    if (!nw || nw.length < 6) {
      setErr('rp-err-password', t('auth.passMin'));
      markInvalid('rp-password', true); valid = false;
    }
    if (nw && cfm !== nw) {
      setErr('rp-err-confirm', t('auth.passMismatch'));
      markInvalid('rp-confirm', true); valid = false;
    }
    if (!valid) return;

    setLoading('btn-reset', true);
    IB_AUTH.changePassword(nw).then(function (res) {
      setLoading('btn-reset', false);
      if (!res.ok) {
        setStatus('reset-msg', res.msg, false);
      } else {
        setStatus('reset-msg', t('login.passUpdated'), true);
        setTimeout(onSuccess, 1500);
      }
    });
  });

  ['rp-password', 'rp-confirm'].forEach(function (id) {
    document.getElementById(id).addEventListener('keydown', function (e) {
      if (e.key === 'Enter') document.getElementById('btn-reset').click();
    });
  });

}());
