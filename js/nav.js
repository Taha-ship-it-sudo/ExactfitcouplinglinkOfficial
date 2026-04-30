(function () {
  var btn = document.getElementById('navToggle');
  var nav = document.getElementById('mainNav');
  if (!btn || !nav) return;
  function closeNav() {
    nav.classList.remove('nav-open');
    btn.setAttribute('aria-expanded', 'false');
  }
  btn.addEventListener('click', function () {
    nav.classList.toggle('nav-open');
    btn.setAttribute('aria-expanded', nav.classList.contains('nav-open'));
  });
  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeNav);
  });
  document.addEventListener('click', function (e) {
    if (nav.classList.contains('nav-open') && !nav.contains(e.target) && !btn.contains(e.target)) {
      closeNav();
    }
  });
})();
