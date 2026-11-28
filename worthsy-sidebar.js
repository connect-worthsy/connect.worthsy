/* WORTHSY universal sidebar controller — shared by every public page. */
(function () {
  'use strict';
  if (window.__worthsySidebarFinal) return;

  var root = document.documentElement;
  var body = document.body;
  var side = document.getElementById('worthsy-modern-sidebar');
  if (!side) return;

  window.__worthsySidebarFinal = true;

  var overlay = document.getElementById('wm-overlay');
  var collapseButton = document.getElementById('wm-collapse');
  var menuButton = document.getElementById('wm-menu');
  var themeButton = document.getElementById('wm-theme');
  var STATE_KEY = 'worthsy-sidebar-state';
  var THEME_KEY = 'worthsy-sidebar-theme';
  var mobileQuery = window.matchMedia('(max-width:800px)');

  function read(key) {
    try { return window.localStorage.getItem(key); }
    catch (error) { return null; }
  }

  function write(key, value) {
    try { window.localStorage.setItem(key, value); }
    catch (error) { /* Storage can be disabled; navigation still works. */ }
  }

  function isCollapsed() {
    return root.classList.contains('wm-collapsed');
  }

  function isOpen() {
    return body.classList.contains('wm-open');
  }

  function syncControls() {
    var mobile = mobileQuery.matches;
    if (collapseButton) {
      collapseButton.setAttribute('aria-expanded', String(mobile ? isOpen() : !isCollapsed()));
      collapseButton.setAttribute('aria-label', mobile
        ? (isOpen() ? 'Close menu' : 'Open menu')
        : (isCollapsed() ? 'Open sidebar' : 'Close sidebar'));
      collapseButton.title = collapseButton.getAttribute('aria-label');
    }
    if (menuButton) menuButton.setAttribute('aria-expanded', String(isOpen()));
    if (overlay) overlay.hidden = !mobile || !isOpen();
  }

  function setCollapsed(value, persist) {
    root.classList.toggle('wm-collapsed', !!value);
    body.classList.toggle('wm-collapsed', !!value);
    if (persist) write(STATE_KEY, value ? 'collapsed' : 'expanded');
    syncControls();
  }

  function setOpen(value) {
    body.classList.toggle('wm-open', !!value && mobileQuery.matches);
    syncControls();
  }

  function toggleSidebar(event) {
    if (event) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
    if (mobileQuery.matches) setOpen(!isOpen());
    else setCollapsed(!isCollapsed(), true);
  }

  if (collapseButton) collapseButton.addEventListener('click', toggleSidebar, true);
  if (menuButton) menuButton.addEventListener('click', toggleSidebar, true);
  if (overlay) overlay.addEventListener('click', function () { setOpen(false); });
  side.addEventListener('click', function (event) {
    if (mobileQuery.matches && event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') setOpen(false);
  });

  function applyLayout() {
    if (mobileQuery.matches) {
      root.classList.remove('wm-collapsed');
      body.classList.remove('wm-collapsed');
      setOpen(false);
    } else {
      setOpen(false);
      var saved = read(STATE_KEY);
      var collapsed = saved === 'collapsed' ? true
        : saved === 'expanded' ? false
        : window.innerWidth <= 1100;
      setCollapsed(collapsed, false);
    }
  }

  if (mobileQuery.addEventListener) mobileQuery.addEventListener('change', applyLayout);
  else if (mobileQuery.addListener) mobileQuery.addListener(applyLayout);
  window.addEventListener('resize', applyLayout);
  applyLayout();

  var currentPage = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  side.querySelectorAll('nav a').forEach(function (link) {
    if ((link.getAttribute('href') || '').toLowerCase() === currentPage) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  var savedTheme = read(THEME_KEY);
  if (savedTheme === 'dark') {
    root.setAttribute('data-wm-theme', 'dark');
    body.classList.add('wm-dark');
  } else if (savedTheme === 'light') {
    root.setAttribute('data-wm-theme', 'light');
    body.classList.remove('wm-dark');
  }

  if (themeButton) themeButton.addEventListener('click', function () {
    var dark = root.getAttribute('data-wm-theme') !== 'dark';
    root.setAttribute('data-wm-theme', dark ? 'dark' : 'light');
    body.classList.toggle('wm-dark', dark);
    write(THEME_KEY, dark ? 'dark' : 'light');
  });
})();
