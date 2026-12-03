/* nav.js — the phone menu (2026-12-02).
   On phones (≤640px) the four links fold behind a two-line burger at the
   right of the bar; tapping it opens a full-screen cream menu. Desktop is
   untouched. The links are COPIED from the page's own .nav__links, so the
   nav is still edited in one place per page, and without JS the old
   wrapped row simply stays (the burger only exists once this runs). */
(function () {
  var nav = document.querySelector('.nav');
  var links = nav && nav.querySelector('.nav__links');
  if (!links) return;

  document.documentElement.classList.add('has-menu');

  var btn = document.createElement('button');
  btn.className = 'nav__burger';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Open menu');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', 'site-menu');
  btn.innerHTML = '<span></span><span></span>';
  nav.appendChild(btn);

  /* the panel lives on <body>, not inside .nav: the bar's backdrop-filter
     would otherwise trap a fixed child inside the bar's own box */
  var menu = document.createElement('div');
  menu.className = 'menu';
  menu.id = 'site-menu';
  menu.setAttribute('aria-hidden', 'true');
  var list = document.createElement('nav');
  list.className = 'menu__links';
  list.setAttribute('aria-label', 'Menu');
  links.querySelectorAll('a').forEach(function (a, i) {
    var c = a.cloneNode(true);
    c.className = 'menu__link' + (a.classList.contains('nav__link--here') ? ' menu__link--here' : '');
    c.style.setProperty('--i', i);
    c.tabIndex = -1;
    list.appendChild(c);
  });
  menu.appendChild(list);
  document.body.appendChild(menu);

  var mq = window.matchMedia('(max-width: 640px)');

  function set(open) {
    document.body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.setAttribute('aria-hidden', open ? 'false' : 'true');
    list.querySelectorAll('a').forEach(function (a) { a.tabIndex = open ? 0 : -1; });
    if (open) { var first = list.querySelector('a'); if (first) first.focus({ preventScroll: true }); }
  }
  btn.addEventListener('click', function () {
    set(!document.body.classList.contains('menu-open'));
  });
  list.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { set(false); btn.focus(); }
  });
  /* rotating to landscape / widening past the phone layout closes it */
  (mq.addEventListener ? mq.addEventListener('change', function () { if (!mq.matches) set(false); })
                       : mq.addListener(function () { if (!mq.matches) set(false); }));
})();
