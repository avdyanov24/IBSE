/* auth.js
   Provides:
     IB_AUTH  — register / login / logout / changePassword (localStorage-backed)
     initAuthWidget()  — injects user icon into .nav on every page
   Also applies saved theme + language immediately on load.
*/

/* ── 0. Apply saved theme/lang ASAP (avoids flash) ──────── */
(function () {
  var t = localStorage.getItem('ib_theme') || 'light';
  document.documentElement.setAttribute('data-theme', t);
  var l = localStorage.getItem('ib_lang')  || 'en';
  document.documentElement.lang = l;
}());

/* ── 1. Auth store ───────────────────────────────────────── */
var IB_AUTH = (function () {
  var U_KEY = 'ib_users';
  var S_KEY = 'ib_session';

  function getUsers() {
    try { return JSON.parse(localStorage.getItem(U_KEY)) || []; } catch (e) { return []; }
  }
  function saveUsers(arr) { localStorage.setItem(U_KEY, JSON.stringify(arr)); }

  function getSession() {
    try { return JSON.parse(localStorage.getItem(S_KEY)) || null; } catch (e) { return null; }
  }
  function saveSession(s) {
    if (s) localStorage.setItem(S_KEY, JSON.stringify(s));
    else   localStorage.removeItem(S_KEY);
  }

  /* Encode password — simple base64 scramble; sufficient for a localStorage demo */
  function encode(pw) { try { return btoa(unescape(encodeURIComponent(pw))); } catch(e) { return btoa(pw); } }

  function register(username, email, password) {
    username = String(username || '').trim();
    email    = String(email    || '').trim().toLowerCase();
    password = String(password || '');
    if (username.length < 2)
      return { ok: false, msg: 'Username must be at least 2 characters.' };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return { ok: false, msg: 'Enter a valid email address.' };
    if (password.length < 6)
      return { ok: false, msg: 'Password must be at least 6 characters.' };
    var users = getUsers();
    for (var i = 0; i < users.length; i++) {
      if (users[i].email === email)
        return { ok: false, msg: 'An account with this email already exists.' };
    }
    var id = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    var user = { id: id, username: username, email: email, pw: encode(password) };
    users.push(user);
    saveUsers(users);
    var sess = { uid: user.id, username: user.username, email: user.email };
    saveSession(sess);
    return { ok: true, session: sess };
  }

  function login(email, password) {
    email    = String(email    || '').trim().toLowerCase();
    password = String(password || '');
    var users = getUsers();
    var user  = null;
    for (var i = 0; i < users.length; i++) {
      if (users[i].email === email) { user = users[i]; break; }
    }
    if (!user)                          return { ok: false, msg: 'No account found with that email.' };
    if (user.pw !== encode(password))   return { ok: false, msg: 'Incorrect password.' };
    var sess = { uid: user.id, username: user.username, email: user.email };
    saveSession(sess);
    return { ok: true, session: sess };
  }

  function logout() { saveSession(null); }

  function changePassword(currentPw, newPw) {
    var sess = getSession();
    if (!sess) return { ok: false, msg: 'Not signed in.' };
    var users = getUsers();
    var idx   = -1;
    for (var i = 0; i < users.length; i++) { if (users[i].id === sess.uid) { idx = i; break; } }
    if (idx === -1)                          return { ok: false, msg: 'Account not found.' };
    if (users[idx].pw !== encode(currentPw)) return { ok: false, msg: 'Current password is incorrect.' };
    if (!newPw || newPw.length < 6)          return { ok: false, msg: 'New password must be at least 6 characters.' };
    users[idx].pw = encode(newPw);
    saveUsers(users);
    return { ok: true };
  }

  return {
    getSession:     getSession,
    register:       register,
    login:          login,
    logout:         logout,
    changePassword: changePassword
  };
}());

/* ── 2. Nav widget ───────────────────────────────────────── */
(function () {

  function esc(v) {
    var d = document.createElement('div');
    d.textContent = String(v == null ? '' : v);
    return d.innerHTML;
  }

  /* Resolve path to login.html depending on current page depth */
  function loginUrl() {
    var href = window.location.href;
    var path = window.location.pathname;
    /* If the page is inside /pages/ dir, login.html is a sibling */
    var inPages = /\/pages\//i.test(path) || /\/pages\//i.test(href);
    return inPages ? 'login.html' : 'pages/login.html';
  }

  /* ---- build the widget HTML ----------------------------- */
  function buildWidget(session) {
    var el = document.createElement('div');
    el.className = 'authWidget';
    el.id        = 'auth-widget';

    if (!session) {
      /* Guest — plain icon link to login page */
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

    /* Logged in — avatar button + dropdown */
    var init = esc(session.username.charAt(0).toUpperCase());
    el.innerHTML =
      '<button class="authNavBtn authNavBtn--user" id="auth-nav-btn" ' +
              'aria-label="Account menu" aria-expanded="false" aria-haspopup="true">' +
        '<span class="authNavAvatar">' + init + '</span>' +
      '</button>' +

      '<div class="authDropdown" id="auth-dropdown" hidden>' +

        /* 1. Profile */
        '<div class="authDropProfile">' +
          '<span class="authDropAvatar">' + init + '</span>' +
          '<div>' +
            '<div class="authDropName">'  + esc(session.username) + '</div>' +
            '<div class="authDropEmail">' + esc(session.email)    + '</div>' +
          '</div>' +
        '</div>' +

        /* 2. Theme + Language */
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

        /* 3. Change password */
        '<div class="authDropSection">' +
          '<button class="authDropBtn" id="auth-pass-toggle">Change password</button>' +
          '<div class="authDropPassForm" id="auth-pass-form" hidden>' +
            '<input type="password" class="authDropPassInput" id="auth-pass-cur"' +
                   ' placeholder="Current password" autocomplete="current-password">' +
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

        /* 4. Sign out */
        '<div class="authDropSection">' +
          '<button class="authDropBtn authDropBtn--danger" id="auth-signout">Sign out</button>' +
        '</div>' +

      '</div>';

    return el;
  }

  /* ---- inject into drawer -------------------------------- */
  function injectDrawer(session) {
    var drawer = document.getElementById('nav-drawer');
    if (!drawer) return;
    var a = document.createElement('a');
    if (!session) {
      a.href        = loginUrl();
      a.textContent = 'Sign in';
    } else {
      a.href        = '#';
      a.textContent = 'Sign out';
      a.addEventListener('click', function (e) {
        e.preventDefault();
        IB_AUTH.logout();
        location.reload();
      });
    }
    drawer.appendChild(a);
  }

  /* ---- wire dropdown interactions ------------------------ */
  function wireDropdown(widgetEl) {
    var toggleBtn = widgetEl.querySelector('#auth-nav-btn');
    var dropdown  = widgetEl.querySelector('#auth-dropdown');
    if (!toggleBtn || !dropdown) return;

    /* open / close */
    function open() {
      dropdown.hidden = false;
      toggleBtn.setAttribute('aria-expanded', 'true');
      syncTheme();
      syncLang();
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

    /* theme pill */
    function syncTheme() {
      var cur = localStorage.getItem('ib_theme') || 'light';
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

    /* language select */
    function syncLang() {
      var sel = dropdown.querySelector('#auth-lang-sel');
      if (sel) sel.value = localStorage.getItem('ib_lang') || 'en';
    }
    var langSel = dropdown.querySelector('#auth-lang-sel');
    if (langSel) {
      langSel.addEventListener('change', function (e) {
        e.stopPropagation();
        document.documentElement.lang = langSel.value;
        localStorage.setItem('ib_lang', langSel.value);
      });
    }

    /* change password toggle */
    var passToggle = dropdown.querySelector('#auth-pass-toggle');
    var passForm   = dropdown.querySelector('#auth-pass-form');
    var passMsg    = dropdown.querySelector('#auth-pass-msg');

    function resetPassForm() {
      if (!passForm) return;
      passForm.hidden = true;
      if (passToggle) passToggle.textContent = 'Change password';
      if (passMsg)    { passMsg.textContent = ''; passMsg.className = 'authDropPassMsg'; }
      ['#auth-pass-cur','#auth-pass-new','#auth-pass-cfm'].forEach(function (id) {
        var el = dropdown.querySelector(id);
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

    var passCancel = dropdown.querySelector('#auth-pass-cancel');
    if (passCancel) {
      passCancel.addEventListener('click', function (e) {
        e.stopPropagation();
        resetPassForm();
      });
    }

    var passSave = dropdown.querySelector('#auth-pass-save');
    if (passSave) {
      passSave.addEventListener('click', function (e) {
        e.stopPropagation();
        var cur = (dropdown.querySelector('#auth-pass-cur') || {}).value || '';
        var nw  = (dropdown.querySelector('#auth-pass-new') || {}).value || '';
        var cfm = (dropdown.querySelector('#auth-pass-cfm') || {}).value || '';
        if (nw !== cfm) {
          passMsg.textContent = 'New passwords do not match.';
          passMsg.className   = 'authDropPassMsg';
          return;
        }
        var res = IB_AUTH.changePassword(cur, nw);
        if (!res.ok) {
          passMsg.textContent = res.msg;
          passMsg.className   = 'authDropPassMsg';
        } else {
          passMsg.textContent = 'Password updated!';
          passMsg.className   = 'authDropPassMsg authDropPassMsg--ok';
          setTimeout(function () { resetPassForm(); }, 1800);
        }
      });
    }

    /* sign out */
    var signout = dropdown.querySelector('#auth-signout');
    if (signout) {
      signout.addEventListener('click', function () {
        IB_AUTH.logout();
        location.reload();
      });
    }
  }

  /* ---- main init ----------------------------------------- */
  function init() {
    var nav = document.getElementById('nav');
    if (!nav) return;

    /* Don't inject a sign-in link on the login page itself */
    var onLoginPage = /login\.html/i.test(window.location.pathname) ||
                      /login\.html/i.test(window.location.href);

    var session = IB_AUTH.getSession();
    /* On the login page, only show the widget if already logged in */
    if (onLoginPage && !session) return;

    var widget  = buildWidget(session);

    /* Insert before the burger (keep burger last) */
    var burger = document.getElementById('nav-burger');
    if (burger) nav.insertBefore(widget, burger);
    else        nav.appendChild(widget);

    injectDrawer(session);

    if (session) wireDropdown(widget);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

}());
