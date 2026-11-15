(function () {
  var KEY = 'nomiv_lang';
  var NAMES = { ru: 'Русский', ky: 'Кыргызча', en: 'English' };

  var D = {
    ru: {
      title: 'Nomiv — транспорт Бишкека на карте',
      search_ph: 'Куда поедем? Номер или остановка',
      locate: 'Моё местоположение',
      routes: 'Маршруты',
      demo: 'демо',
      demo_note: 'Данные пока демонстрационные.',
      routes_err: 'Не удалось загрузить маршруты.',
      jobs: 'Работа',
      jobs_sub: 'Вакансии для водителей и кондукторов',
      soon: 'Скоро',
      saved: 'Избранное',
      saved_sub: 'Сохранённые маршруты и остановки',
      chats: 'Чаты',
      chats_sub: 'Сообщения и уведомления',
      profile: 'Профиль',
      map: 'Карта',
      nav_main: 'Основная навигация',
      notif: 'Уведомления',
      geo: 'Геолокация',
      lang: 'Язык',
      about: 'О приложении',
      logout: 'Выйти',
      name: 'Имя',
      change_photo: 'Изменить фото',
      remove_photo: 'Удалить фото',
      auth_aria: 'Вход в Nomiv',
      tab_login: 'Вход',
      tab_register: 'Регистрация',
      ph_name: 'Имя',
      ph_email: 'Email',
      ph_pass: 'Пароль',
      show_pw: 'Показать пароль',
      hide_pw: 'Скрыть пароль',
      or: 'или',
      login_title: 'С возвращением',
      login_sub: 'Войдите, чтобы продолжить в Nomiv',
      login_submit: 'Войти',
      login_google: 'Войти через Google',
      noacc: 'Нет аккаунта?',
      go_register: 'Зарегистрироваться',
      reg_title: 'Создать аккаунт',
      reg_sub: 'Маршруты и работа в одном месте — присоединяйтесь к Nomiv',
      reg_submit: 'Зарегистрироваться',
      reg_google: 'Регистрация через Google',
      hasacc: 'Уже есть аккаунт?',
      go_login: 'Войти',
      e_invalid: 'Неверный email или пароль',
      e_exists: 'Этот email уже зарегистрирован',
      e_confirm: 'Подтвердите email — проверьте почту',
      e_rate: 'Слишком много попыток. Попробуйте позже',
      e_short: 'Пароль слишком короткий',
      e_google: 'Вход через Google пока не включён',
      e_generic: 'Ошибка: ',
      e_server: 'Не удалось подключиться к серверу. Проверьте интернет и обновите страницу.',
      e_server2: 'Сервер недоступен. Обновите страницу.',
      e_name: 'Введите имя',
      e_email: 'Введите корректный email',
      e_pass: 'Пароль — минимум 6 символов',
      e_noconn: 'Нет связи с сервером. Попробуйте ещё раз.',
      e_google_start: 'Не удалось начать вход через Google.',
      almost: 'Почти готово! Мы отправили письмо — подтвердите email, затем войдите.',
      user: 'Пользователь',
      photo_ok: 'Фото обновлено',
      photo_removed: 'Фото удалено',
      photo_fail: 'Не удалось загрузить фото',
      photo_pick: 'Выберите изображение',
      photo_big: 'Файл слишком большой',
      name_ok: 'Имя сохранено',
      name_fail: 'Не удалось сохранить имя'
    },
    ky: {
      title: 'Nomiv — Бишкектин транспорту картада',
      search_ph: 'Кайда барабыз? Номери же аялдама',
      locate: 'Менин жайгашкан жерим',
      routes: 'Маршруттар',
      demo: 'демо',
      demo_note: 'Берилиштер азырынча демо түрүндө.',
      routes_err: 'Маршруттарды жүктөө мүмкүн болгон жок.',
      jobs: 'Жумуш',
      jobs_sub: 'Айдоочулар жана кондукторлор үчүн вакансиялар',
      soon: 'Жакында',
      saved: 'Тандалмалар',
      saved_sub: 'Сакталган маршруттар жана аялдамалар',
      chats: 'Чаттар',
      chats_sub: 'Билдирүүлөр жана эскертмелер',
      profile: 'Профиль',
      map: 'Карта',
      nav_main: 'Негизги навигация',
      notif: 'Эскертмелер',
      geo: 'Геолокация',
      lang: 'Тил',
      about: 'Колдонмо жөнүндө',
      logout: 'Чыгуу',
      name: 'Аты',
      change_photo: 'Сүрөттү өзгөртүү',
      remove_photo: 'Сүрөттү өчүрүү',
      auth_aria: "Nomiv'ге кирүү",
      tab_login: 'Кирүү',
      tab_register: 'Катталуу',
      ph_name: 'Аты',
      ph_email: 'Email',
      ph_pass: 'Сыр сөз',
      show_pw: 'Сыр сөздү көрсөтүү',
      hide_pw: 'Сыр сөздү жашыруу',
      or: 'же',
      login_title: 'Кайра кош келиңиз',
      login_sub: "Nomiv'ди улантуу үчүн кириңиз",
      login_submit: 'Кирүү',
      login_google: 'Google аркылуу кирүү',
      noacc: 'Аккаунт жокпу?',
      go_register: 'Катталуу',
      reg_title: 'Аккаунт түзүү',
      reg_sub: "Маршруттар жана жумуш бир жерде — Nomiv'ге кошулуңуз",
      reg_submit: 'Катталуу',
      reg_google: 'Google аркылуу катталуу',
      hasacc: 'Аккаунт бар беле?',
      go_login: 'Кирүү',
      e_invalid: 'Email же сыр сөз туура эмес',
      e_exists: 'Бул email мурунтан катталган',
      e_confirm: "Email'ди ырастаңыз — почтаңызды текшериңиз",
      e_rate: 'Өтө көп аракет. Кийинчерээк кайталаңыз',
      e_short: 'Сыр сөз өтө кыска',
      e_google: 'Google аркылуу кирүү азырынча иштебейт',
      e_generic: 'Ката: ',
      e_server: 'Серверге туташуу мүмкүн болгон жок. Интернетти текшерип, баракты жаңыртыңыз.',
      e_server2: 'Сервер жеткиликсиз. Баракты жаңыртыңыз.',
      e_name: 'Атыңызды жазыңыз',
      e_email: 'Туура email жазыңыз',
      e_pass: 'Сыр сөз — кеминде 6 символ',
      e_noconn: 'Сервер менен байланыш жок. Кайра аракет кылыңыз.',
      e_google_start: 'Google аркылуу кирүүнү баштоо мүмкүн болгон жок.',
      almost: "Дээрлик даяр! Каттоо каты жөнөтүлдү — email'ди ырастап, андан кийин кириңиз.",
      user: 'Колдонуучу',
      photo_ok: 'Сүрөт жаңыртылды',
      photo_removed: 'Сүрөт өчүрүлдү',
      photo_fail: 'Сүрөттү жүктөө мүмкүн болгон жок',
      photo_pick: 'Сүрөттү тандаңыз',
      photo_big: 'Файл өтө чоң',
      name_ok: 'Аты сакталды',
      name_fail: 'Атын сактоо мүмкүн болгон жок'
    },
    en: {
      title: 'Nomiv — Bishkek transport on the map',
      search_ph: 'Where to? Route number or stop',
      locate: 'My location',
      routes: 'Routes',
      demo: 'demo',
      demo_note: 'Data is for demonstration only.',
      routes_err: 'Could not load routes.',
      jobs: 'Jobs',
      jobs_sub: 'Openings for drivers and conductors',
      soon: 'Coming soon',
      saved: 'Saved',
      saved_sub: 'Saved routes and stops',
      chats: 'Chats',
      chats_sub: 'Messages and notifications',
      profile: 'Profile',
      map: 'Map',
      nav_main: 'Main navigation',
      notif: 'Notifications',
      geo: 'Location',
      lang: 'Language',
      about: 'About',
      logout: 'Log out',
      name: 'Name',
      change_photo: 'Change photo',
      remove_photo: 'Remove photo',
      auth_aria: 'Sign in to Nomiv',
      tab_login: 'Sign in',
      tab_register: 'Sign up',
      ph_name: 'Name',
      ph_email: 'Email',
      ph_pass: 'Password',
      show_pw: 'Show password',
      hide_pw: 'Hide password',
      or: 'or',
      login_title: 'Welcome back',
      login_sub: 'Sign in to continue to Nomiv',
      login_submit: 'Sign in',
      login_google: 'Sign in with Google',
      noacc: "Don't have an account?",
      go_register: 'Sign up',
      reg_title: 'Create account',
      reg_sub: 'Routes and jobs in one place — join Nomiv',
      reg_submit: 'Sign up',
      reg_google: 'Sign up with Google',
      hasacc: 'Already have an account?',
      go_login: 'Sign in',
      e_invalid: 'Incorrect email or password',
      e_exists: 'This email is already registered',
      e_confirm: 'Confirm your email — check your inbox',
      e_rate: 'Too many attempts. Try again later',
      e_short: 'Password is too short',
      e_google: 'Google sign-in is not enabled yet',
      e_generic: 'Error: ',
      e_server: 'Could not connect to the server. Check your internet and refresh the page.',
      e_server2: 'Server unavailable. Refresh the page.',
      e_name: 'Enter your name',
      e_email: 'Enter a valid email',
      e_pass: 'Password must be at least 6 characters',
      e_noconn: 'No connection to the server. Please try again.',
      e_google_start: 'Could not start Google sign-in.',
      almost: 'Almost there! We sent you an email — confirm it, then sign in.',
      user: 'User',
      photo_ok: 'Photo updated',
      photo_removed: 'Photo removed',
      photo_fail: 'Could not upload the photo',
      photo_pick: 'Please choose an image',
      photo_big: 'File is too large',
      name_ok: 'Name saved',
      name_fail: 'Could not save the name'
    }
  };

  function detect() {
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    if (saved && D[saved]) return saved;
    var n = (navigator.language || 'ru').toLowerCase().slice(0, 2);
    if (n === 'ky') return 'ky';
    if (n === 'en') return 'en';
    return 'ru';
  }

  var lang = detect();

  function t(key) {
    return (D[lang] && D[lang][key]) || D.ru[key] || key;
  }

  function apply() {
    document.documentElement.lang = lang;
    document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph')));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    document.querySelectorAll('[data-lang-name]').forEach(function (el) {
      el.textContent = NAMES[lang];
    });
    document.querySelectorAll('select[data-lang-select]').forEach(function (s) {
      s.value = lang;
    });
    document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }

  function setLang(l) {
    if (!D[l] || l === lang) return;
    lang = l;
    try { localStorage.setItem(KEY, l); } catch (e) {}
    apply();
  }

  document.addEventListener('change', function (e) {
    var el = e.target;
    if (el && el.matches && el.matches('select[data-lang-select]')) setLang(el.value);
  });

  window.i18n = { t: t, setLang: setLang, apply: apply, get lang() { return lang; } };
  apply();
})();
