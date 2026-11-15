(function () {
  var SUPABASE_URL = 'https://byyxafeimbrnkapyakkl.supabase.co';
  var SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ5eXhhZmVpbWJybmthcHlha2tsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ0MDU4NjEsImV4cCI6MjEwOTk4MTg2MX0.nVblYtHRHhMYUJMhRu38y0NdkoQcVRWmth2wiPd9T_Q';
  var AVATAR_BUCKET = 'avatars';

  var body = document.body;
  var card = document.getElementById('authCard');
  if (!card) return;

  var t = function (k) { return window.i18n ? window.i18n.t(k) : k; };

  var gate = document.getElementById('auth-gate');
  var form = document.getElementById('authForm');
  var tabs = card.querySelectorAll('.auth-tabs button');
  var title = document.getElementById('authTitle');
  var sub = document.getElementById('authSub');
  var submitLabel = document.getElementById('authSubmitLabel');
  var googleLabel = document.getElementById('authGoogleLabel');
  var switchText = document.getElementById('authSwitchText');
  var switchBtn = document.getElementById('authSwitchBtn');
  var msg = document.getElementById('authMsg');
  var nameEl = document.getElementById('authName');
  var emailEl = document.getElementById('authEmail');
  var passEl = document.getElementById('authPass');
  var submitBtn = document.getElementById('authSubmit');
  var pwToggle = document.getElementById('authPwToggle');
  var googleBtn = document.getElementById('authGoogle');

  var profAvatar = document.getElementById('profAvatar');
  var profName = document.getElementById('profName');
  var profMail = document.getElementById('profMail');
  var logoutBtn = document.getElementById('profLogout');
  var avatarBtn = document.getElementById('profAvatarBtn');
  var photoBtn = document.getElementById('profPhotoBtn');
  var photoRemove = document.getElementById('profPhotoRemove');
  var fileEl = document.getElementById('profFile');
  var nameInput = document.getElementById('profNameInput');
  var toastEl = document.getElementById('toast');

  var redirectUrl = location.origin + location.pathname;
  var sb = null;
  try {
    if (window.supabase && window.supabase.createClient) {
      sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
    }
  } catch (e) { sb = null; }

  var currentUser = null;

  function texts() {
    return {
      login: {
        title: t('login_title'),
        sub: t('login_sub'),
        submit: t('login_submit'),
        google: t('login_google'),
        switchText: t('noacc'),
        switchBtn: t('go_register'),
        other: 'register'
      },
      register: {
        title: t('reg_title'),
        sub: t('reg_sub'),
        submit: t('reg_submit'),
        google: t('reg_google'),
        switchText: t('hasacc'),
        switchBtn: t('go_login'),
        other: 'login'
      }
    };
  }
  // Siteye girişte önce KAYIT ekranı açılır
  var mode = 'register';

  /* Kayıttan sonra profil ekranını açmak için küçük bir işaret */
  var WELCOME_KEY = 'nomiv_welcome';
  function setWelcome(on) {
    try {
      if (on) localStorage.setItem(WELCOME_KEY, '1');
      else localStorage.removeItem(WELCOME_KEY);
    } catch (e) {}
  }
  function hasWelcome() {
    try { return localStorage.getItem(WELCOME_KEY) === '1'; } catch (e) { return false; }
  }

  function say(text, ok) {
    msg.textContent = text || '';
    msg.className = 'auth-msg' + (ok ? ' ok' : '');
  }

  var toastTimer = null;
  function toast(text) {
    if (!toastEl) return;
    toastEl.textContent = text;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2600);
  }

  function tr(m) {
    var s = (m || '').toLowerCase();
    if (s.indexOf('invalid login') > -1) return t('e_invalid');
    if (s.indexOf('already') > -1) return t('e_exists');
    if (s.indexOf('not confirmed') > -1) return t('e_confirm');
    if (s.indexOf('rate') > -1 || s.indexOf('too many') > -1) return t('e_rate');
    if (s.indexOf('password') > -1 && s.indexOf('least') > -1) return t('e_short');
    if (s.indexOf('provider') > -1 && s.indexOf('enabled') > -1) return t('e_google');
    return t('e_generic') + m;
  }

  function renderTexts() {
    var x = texts()[mode];
    title.textContent = x.title;
    sub.textContent = x.sub;
    submitLabel.textContent = x.submit;
    googleLabel.textContent = x.google;
    switchText.textContent = x.switchText;
    switchBtn.textContent = x.switchBtn;
    var show = passEl.type !== 'password';
    pwToggle.setAttribute('aria-label', show ? t('hide_pw') : t('show_pw'));
  }

  function setMode(m) {
    mode = m;
    form.setAttribute('data-mode', m);
    tabs.forEach(function (b) {
      var on = b.getAttribute('data-mode') === m;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    renderTexts();
    passEl.setAttribute('autocomplete', m === 'login' ? 'current-password' : 'new-password');
    say('');
  }

  function loading(on) {
    submitBtn.classList.toggle('loading', on);
    submitBtn.disabled = on;
    googleBtn.disabled = on;
  }

  tabs.forEach(function (b) {
    b.addEventListener('click', function () { setMode(b.getAttribute('data-mode')); });
  });
  switchBtn.addEventListener('click', function () { setMode(texts()[mode].other); });

  pwToggle.addEventListener('click', function () {
    var show = passEl.type === 'password';
    passEl.type = show ? 'text' : 'password';
    pwToggle.classList.toggle('show', show);
    pwToggle.setAttribute('aria-label', show ? t('hide_pw') : t('show_pw'));
  });

  /* ---------- Session / UI state ---------- */
  function initials(name) {
    var parts = (name || '').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return '?';
    var s = parts[0].charAt(0) + (parts.length > 1 ? parts[1].charAt(0) : '');
    return s.toUpperCase();
  }

  function setAvatar(name, pic) {
    profAvatar.textContent = initials(name);
    if (pic) {
      var img = document.createElement('img');
      img.alt = '';
      img.referrerPolicy = 'no-referrer';
      img.onerror = function () { img.remove(); };
      img.src = pic;
      profAvatar.appendChild(img);
    }
  }

  function fillProfile(user) {
    currentUser = user;
    var meta = user.user_metadata || {};
    var email = user.email || '';
    var base = meta.full_name || meta.name || email.split('@')[0] || '';
    var name = base || t('user');
    profName.textContent = name;
    profMail.textContent = email;
    if (nameInput && document.activeElement !== nameInput) nameInput.value = base;
    // Kullanıcının yüklediği foto (custom_avatar_url) Google fotosundan önce gelir
    setAvatar(name, meta.custom_avatar_url || meta.avatar_url || meta.picture);
    if (photoRemove) photoRemove.hidden = !meta.custom_avatar_url;
  }

  function applySession(session) {
    body.classList.remove('checking');
    if (session && session.user) {
      var wasLocked = !body.classList.contains('unlocked');
      body.classList.add('unlocked');
      fillProfile(session.user);
      if (wasLocked && window.showView) {
        // Yeni kayıt olduysa iOS tarzı profil ekranı, değilse harita
        if (hasWelcome()) {
          setWelcome(false);
          window.showView('profile');
        } else {
          window.showView('map');
        }
      }
    } else {
      currentUser = null;
      body.classList.remove('unlocked');
      form.reset();
      setMode('register');
    }
  }

  if (!sb) {
    body.classList.remove('checking');
    say(t('e_server'));
  } else {
    sb.auth.getSession()
      .then(function (r) { applySession(r && r.data ? r.data.session : null); })
      .catch(function () { applySession(null); });
    sb.auth.onAuthStateChange(function (event, session) { applySession(session); });
  }

  /* ---------- Sign in / sign up ---------- */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!sb) { say(t('e_server2')); return; }
    var email = emailEl.value.trim();
    var name = nameEl.value.trim();
    var pass = passEl.value;
    if (mode === 'register' && name.length < 2) { say(t('e_name')); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { say(t('e_email')); return; }
    if (pass.length < 6) { say(t('e_pass')); return; }
    say('');
    loading(true);

    if (mode === 'register') setWelcome(true);

    var req = mode === 'login'
      ? sb.auth.signInWithPassword({ email: email, password: pass })
      : sb.auth.signUp({ email: email, password: pass, options: { data: { full_name: name }, emailRedirectTo: redirectUrl } });

    req.then(function (res) {
      loading(false);
      if (res.error) { setWelcome(false); say(tr(res.error.message)); return; }
      if (mode === 'register') {
        var u = res.data && res.data.user;
        if (u && u.identities && u.identities.length === 0) { setWelcome(false); say(t('e_exists')); return; }
        if (!res.data.session) {
          setMode('login');
          say(t('almost'), true);
        }
      }
    }).catch(function () {
      loading(false);
      setWelcome(false);
      say(t('e_noconn'));
    });
  });

  /* ---------- Google ---------- */
  googleBtn.addEventListener('click', function () {
    if (!sb) { say(t('e_server2')); return; }
    say('');
    if (mode === 'register') setWelcome(true);
    sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: redirectUrl } })
      .then(function (res) { if (res && res.error) { setWelcome(false); say(tr(res.error.message)); } })
      .catch(function () { setWelcome(false); say(t('e_google_start')); });
  });

  /* ---------- Profile ---------- */
  logoutBtn.addEventListener('click', function () {
    if (sb) sb.auth.signOut();
  });

  document.querySelectorAll('[data-goto]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (window.showView) window.showView(b.getAttribute('data-goto'));
    });
  });

  document.querySelectorAll('.ios-switch input[data-pref]').forEach(function (cb) {
    var key = 'nomiv_' + cb.getAttribute('data-pref');
    try { if (localStorage.getItem(key) === '1') cb.checked = true; } catch (e) {}
    cb.addEventListener('change', function () {
      try { localStorage.setItem(key, cb.checked ? '1' : '0'); } catch (e) {}
    });
  });

  /* ---------- Profile photo ---------- */
  function busy(on) {
    if (avatarBtn) {
      avatarBtn.classList.toggle('busy', on);
      avatarBtn.disabled = on;
    }
    if (photoBtn) photoBtn.disabled = on;
    if (photoRemove) photoRemove.disabled = on;
  }

  // Fotoğrafı ortadan kare kırpıp 384x384 JPEG'e küçültür (hızlı yükleme, az yer)
  function resizeToBlob(file, size) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(url);
        var s = Math.min(img.naturalWidth, img.naturalHeight);
        var sx = (img.naturalWidth - s) / 2;
        var sy = (img.naturalHeight - s) / 2;
        var c = document.createElement('canvas');
        c.width = size;
        c.height = size;
        var ctx = c.getContext('2d');
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, size, size);
        ctx.drawImage(img, sx, sy, s, s, 0, 0, size, size);
        c.toBlob(function (b) { b ? resolve(b) : reject(new Error('blob')); }, 'image/jpeg', 0.88);
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error('image')); };
      img.src = url;
    });
  }

  function pickPhoto() {
    if (!sb || !currentUser || !fileEl) return;
    fileEl.click();
  }
  if (avatarBtn) avatarBtn.addEventListener('click', pickPhoto);
  if (photoBtn) photoBtn.addEventListener('click', pickPhoto);

  if (fileEl) fileEl.addEventListener('change', function () {
    var f = fileEl.files && fileEl.files[0];
    fileEl.value = '';
    if (!f || !sb || !currentUser) return;
    if (!/^image\//.test(f.type)) { toast(t('photo_pick')); return; }
    if (f.size > 15 * 1024 * 1024) { toast(t('photo_big')); return; }
    busy(true);
    var path = currentUser.id + '/avatar.jpg';
    resizeToBlob(f, 384)
      .then(function (blob) {
        return sb.storage.from(AVATAR_BUCKET).upload(path, blob, { upsert: true, contentType: 'image/jpeg', cacheControl: '3600' });
      })
      .then(function (res) {
        if (res.error) throw res.error;
        var url = sb.storage.from(AVATAR_BUCKET).getPublicUrl(path).data.publicUrl + '?v=' + Date.now();
        return sb.auth.updateUser({ data: { custom_avatar_url: url } });
      })
      .then(function (res) {
        if (res.error) throw res.error;
        if (res.data && res.data.user) fillProfile(res.data.user);
        toast(t('photo_ok'));
      })
      .catch(function () { toast(t('photo_fail')); })
      .then(function () { busy(false); });
  });

  if (photoRemove) photoRemove.addEventListener('click', function () {
    if (!sb || !currentUser) return;
    busy(true);
    sb.storage.from(AVATAR_BUCKET).remove([currentUser.id + '/avatar.jpg'])
      .then(function () { return sb.auth.updateUser({ data: { custom_avatar_url: null } }); })
      .then(function (res) {
        if (res.error) throw res.error;
        if (res.data && res.data.user) fillProfile(res.data.user);
        toast(t('photo_removed'));
      })
      .catch(function () { toast(t('photo_fail')); })
      .then(function () { busy(false); });
  });

  /* ---------- Name ---------- */
  function saveName() {
    if (!sb || !currentUser) return;
    var meta = currentUser.user_metadata || {};
    var cur = meta.full_name || meta.name || (currentUser.email || '').split('@')[0] || '';
    var v = nameInput.value.trim();
    if (v.length < 2) { nameInput.value = cur; toast(t('e_name')); return; }
    if (v === cur) return;
    sb.auth.updateUser({ data: { full_name: v } })
      .then(function (res) {
        if (res.error) throw res.error;
        if (res.data && res.data.user) fillProfile(res.data.user);
        toast(t('name_ok'));
      })
      .catch(function () { toast(t('name_fail')); });
  }
  if (nameInput) {
    nameInput.addEventListener('change', saveName);
    nameInput.addEventListener('keydown', function (e) { if (e.key === 'Enter') nameInput.blur(); });
  }

  /* ---------- Language change ---------- */
  document.addEventListener('langchange', function () {
    renderTexts();
    say('');
    if (currentUser) fillProfile(currentUser);
  });

  /* ---------- 3D tilt on desktop ---------- */
  if (gate && window.matchMedia('(hover: hover)').matches) {
    gate.addEventListener('mousemove', function (e) {
      var r = card.getBoundingClientRect();
      var x = (e.clientX - r.left - r.width / 2) / (r.width / 2);
      var y = (e.clientY - r.top - r.height / 2) / (r.height / 2);
      x = Math.max(-1.5, Math.min(1.5, x));
      y = Math.max(-1.5, Math.min(1.5, y));
      card.style.transform = 'perspective(1000px) rotateX(' + (-y * 4) + 'deg) rotateY(' + (x * 4) + 'deg)';
    });
    gate.addEventListener('mouseleave', function () { card.style.transform = ''; });
  }

  setMode('register');
})();
