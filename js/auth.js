/* auth.js — Supabase-backed auth for IB Schools of Europe */

/* Apply the saved theme and language right away, before the page paints,
   so dark-mode users don't see a white flash */
(function () {
  // If the user hasn't picked a theme yet, follow their system setting
  let t = localStorage.getItem('ib_theme');
  if (!t) {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    t = prefersDark ? 'dark' : 'light';
  }
  document.documentElement.setAttribute('data-theme', t);
  const l = localStorage.getItem('ib_lang') || 'en';
  document.documentElement.lang = l;
}());

/* The Supabase connection — this key is the public one, safe to ship */
const _sb = window.supabase.createClient(
  'https://wedalbjxrdahiaiefslj.supabase.co',
  'sb_publishable_xlc5UcYRsfAozs55qUcwVA_LN8juGS_'
);

/* IB_AUTH wraps every auth action (login, register, sign out…) in one place
   so login.html and the nav widget never talk to Supabase directly */
const IB_AUTH = (function () {
  let _session = null;

  function init(cb) {
    _sb.auth.getSession().then(function (res) {
      _session = res.data.session;
      if (cb) cb(_session);
    });
  }

  function getSession() { return _session; }

  function register(username, email, password) {
    return _sb.auth.signUp({
      email: email,
      password: password,
      options: {
        data: { username: username },
        emailRedirectTo: 'https://avdyanov24.github.io/IBSE/index.html'
      }
    }).then(function (res) {
      if (res.error) return { ok: false, msg: res.error.message };
      return { ok: true, needsVerification: true };
    });
  }

  function login(email, password) {
    return _sb.auth.signInWithPassword({ email: email, password: password })
      .then(function (res) {
        if (res.error) return { ok: false, msg: res.error.message };
        _session = res.data.session;
        return { ok: true, session: res.data.session };
      });
  }

  function logout() {
    return _sb.auth.signOut().then(function () { _session = null; });
  }

  function changePassword(newPw) {
    return _sb.auth.updateUser({ password: newPw }).then(function (res) {
      if (res.error) return { ok: false, msg: res.error.message };
      return { ok: true };
    });
  }

  function resetPassword(email) {
    return _sb.auth.resetPasswordForEmail(email, {
      redirectTo: 'https://avdyanov24.github.io/IBSE/pages/login.html'
    }).then(function (res) {
      if (res.error) return { ok: false, msg: res.error.message };
      return { ok: true };
    });
  }

  function onAuthStateChange(cb) {
    return _sb.auth.onAuthStateChange(cb);
  }

  return {
    init:              init,
    getSession:        getSession,
    register:          register,
    login:             login,
    logout:            logout,
    changePassword:    changePassword,
    resetPassword:     resetPassword,
    onAuthStateChange: onAuthStateChange
  };
}());

/* The account icon / dropdown that appears in the nav on every page */
(function () {

  /* Makes text safe to put inside HTML. Also defined in render.js, map.js and
     details.js on purpose — each page only loads some of our JS files. */
  function esc(v) {
    const d = document.createElement('div');
    d.textContent = String(v == null ? '' : v);
    return d.innerHTML;
  }

  function loginUrl() {
    const inPages = /\/pages\//i.test(window.location.pathname);
    return inPages ? 'login.html' : 'pages/login.html';
  }

  function buildWidget(session) {
    const el = document.createElement('div');
    el.className = 'authWidget';
    el.id = 'auth-widget';

    if (!session) {
      el.innerHTML =
        '<a href="' + loginUrl() + '" class="authNavBtn" aria-label="Sign in">' +
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" ' +
               'stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
            '<circle cx="12" cy="8" r="4"/>' +
            '<path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>' +
          '</svg>' +
        '</a>';
      return el;
    }

    const username = (session.user.user_metadata && session.user.user_metadata.username)
                    || session.user.email.split('@')[0];
    const email    = session.user.email;
    const initial  = esc(username.charAt(0).toUpperCase());

    el.innerHTML =
      '<button class="authNavBtn authNavBtn--user" id="auth-nav-btn" ' +
              'aria-label="Account menu" aria-expanded="false" aria-haspopup="true">' +
        '<span class="authNavAvatar">' + initial + '</span>' +
      '</button>' +

      '<div class="authDropdown" id="auth-dropdown" hidden>' +

        '<div class="authDropProfile">' +
          '<span class="authDropAvatar">' + initial + '</span>' +
          '<div>' +
            '<div class="authDropName">'  + esc(username) + '</div>' +
            '<div class="authDropEmail">' + esc(email)    + '</div>' +
          '</div>' +
        '</div>' +

        '<div class="authDropSection">' +
          '<div class="authDropRow">' +
            '<span class="authDropRowLabel">Theme</span>' +
            '<div class="authThemePill">' +
              '<button class="authThemePillBtn" data-tv="light">Light</button>' +
              '<button class="authThemePillBtn" data-tv="dark">Dark</button>' +
            '</div>' +
          '</div>' +
          '<div class="authDropRow">' +
            '<span class="authDropRowLabel">Language</span>' +
            '<select class="authLangSelect" id="auth-lang-sel">' +
              '<option value="en">English</option>' +
              '<option value="bg">&#1041;&#1098;&#1083;&#1075;&#1072;&#1088;&#1089;&#1082;&#1080;</option>' +
            '</select>' +
          '</div>' +
        '</div>' +

        '<div class="authDropSection">' +
          '<button class="authDropBtn" id="auth-pass-toggle">Change password</button>' +
          '<div class="authDropPassForm" id="auth-pass-form" hidden>' +
            '<input type="password" class="authDropPassInput" id="auth-pass-new"' +
                   ' placeholder="New password (min 6 chars)" autocomplete="new-password">' +
            '<input type="password" class="authDropPassInput" id="auth-pass-cfm"' +
                   ' placeholder="Confirm new password" autocomplete="new-password">' +
            '<div class="authDropPassMsg" id="auth-pass-msg" role="alert"></div>' +
            '<div class="authDropPassActions">' +
              '<button class="authDropPassSave"   id="auth-pass-save">Save</button>' +
              '<button class="authDropPassCancel" id="auth-pass-cancel">Cancel</button>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="authDropSection">' +
          '<button class="authDropBtn authDropBtn--danger" id="auth-signout">Sign out</button>' +
        '</div>' +

      '</div>';

    return el;
  }

  function injectDrawer(session) {
    const drawer = document.getElementById('nav-drawer');
    if (!drawer) return;
    const a = document.createElement('a');
    if (!session) {
      a.href        = loginUrl();
      a.textContent = 'Sign in';
    } else {
      a.href        = '#';
      a.textContent = 'Sign out';
      a.addEventListener('click', function (e) {
        e.preventDefault();
        IB_AUTH.logout().then(function () { location.reload(); });
      });
    }
    drawer.appendChild(a);
  }

  function wireDropdown(widgetEl) {
    const toggleBtn = widgetEl.querySelector('#auth-nav-btn');
    const dropdown  = widgetEl.querySelector('#auth-dropdown');
    if (!toggleBtn || !dropdown) return;

    function open() {
      dropdown.hidden = false;
      toggleBtn.setAttribute('aria-expanded', 'true');
      syncTheme(); syncLang();
    }
    function close() {
      dropdown.hidden = true;
      toggleBtn.setAttribute('aria-expanded', 'false');
      resetPassForm();
    }

    toggleBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      dropdown.hidden ? open() : close();
    });
    document.addEventListener('click', function (e) {
      if (!widgetEl.contains(e.target)) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });

    function syncTheme() {
      const cur = localStorage.getItem('ib_theme') || 'light';
      dropdown.querySelectorAll('.authThemePillBtn').forEach(function (b) {
        b.classList.toggle('active', b.dataset.tv === cur);
      });
    }
    dropdown.querySelectorAll('.authThemePillBtn').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        document.documentElement.setAttribute('data-theme', b.dataset.tv);
        localStorage.setItem('ib_theme', b.dataset.tv);
        syncTheme();
      });
    });

    function syncLang() {
      const sel = dropdown.querySelector('#auth-lang-sel');
      if (sel) sel.value = localStorage.getItem('ib_lang') || 'en';
    }
    const langSel = dropdown.querySelector('#auth-lang-sel');
    if (langSel) {
      langSel.addEventListener('change', function (e) {
        e.stopPropagation();
        document.documentElement.lang = langSel.value;
        localStorage.setItem('ib_lang', langSel.value);
        // Swap every translated label on the page right away.
        // lang.js only loads on the main page, so check it exists first.
        if (typeof applyLanguage === 'function') applyLanguage(langSel.value);
        if (typeof refresh === 'function') refresh();
      });
    }

    const passToggle = dropdown.querySelector('#auth-pass-toggle');
    const passForm   = dropdown.querySelector('#auth-pass-form');
    const passMsg    = dropdown.querySelector('#auth-pass-msg');

    function resetPassForm() {
      if (!passForm) return;
      passForm.hidden = true;
      if (passToggle) passToggle.textContent = 'Change password';
      if (passMsg) { passMsg.textContent = ''; passMsg.className = 'authDropPassMsg'; }
      ['#auth-pass-new', '#auth-pass-cfm'].forEach(function (id) {
        const el = dropdown.querySelector(id);
        if (el) el.value = '';
      });
    }

    if (passToggle && passForm) {
      passToggle.addEventListener('click', function (e) {
        e.stopPropagation();
        passForm.hidden = !passForm.hidden;
        passToggle.textContent = passForm.hidden ? 'Change password' : 'Cancel';
      });
    }

    const passCancel = dropdown.querySelector('#auth-pass-cancel');
    if (passCancel) {
      passCancel.addEventListener('click', function (e) {
        e.stopPropagation();
        resetPassForm();
      });
    }

    const passSave = dropdown.querySelector('#auth-pass-save');
    if (passSave) {
      passSave.addEventListener('click', function (e) {
        e.stopPropagation();
        const nw  = (dropdown.querySelector('#auth-pass-new') || {}).value || '';
        const cfm = (dropdown.querySelector('#auth-pass-cfm') || {}).value || '';
        if (!nw || nw.length < 6) {
          passMsg.textContent = 'Password must be at least 6 characters.';
          passMsg.className   = 'authDropPassMsg';
          return;
        }
        if (nw !== cfm) {
          passMsg.textContent = 'Passwords do not match.';
          passMsg.className   = 'authDropPassMsg';
          return;
        }
        passSave.disabled   = true;
        passMsg.textContent = 'Saving…';
        IB_AUTH.changePassword(nw).then(function (res) {
          passSave.disabled = false;
          if (!res.ok) {
            passMsg.textContent = res.msg;
            passMsg.className   = 'authDropPassMsg';
          } else {
            passMsg.textContent = 'Password updated!';
            passMsg.className   = 'authDropPassMsg authDropPassMsg--ok';
            setTimeout(function () { resetPassForm(); }, 1800);
          }
        });
      });
    }

    const signout = dropdown.querySelector('#auth-signout');
    if (signout) {
      signout.addEventListener('click', function () {
        IB_AUTH.logout().then(function () { location.reload(); });
      });
    }
  }

  function initWidget() {
    const nav = document.getElementById('nav');
    if (!nav) return;

    const onLoginPage = /login\.html/i.test(window.location.pathname) ||
                      /login\.html/i.test(window.location.href);

    IB_AUTH.init(function (session) {
      if (onLoginPage && !session) return;

      const widget = buildWidget(session);
      const burger = document.getElementById('nav-burger');
      if (burger) nav.insertBefore(widget, burger);
      else        nav.appendChild(widget);

      injectDrawer(session);
      if (session) wireDropdown(widget);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWidget);
  } else {
    initWidget();
  }

}());
