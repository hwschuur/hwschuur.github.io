(function () {
  var navigation = document.querySelector('.site-navigation');
  if (!navigation) return;
  var toggle = navigation.querySelector('.site-navigation__toggle');
  var links = navigation.querySelector('.site-navigation__links');
  var backdrop = document.querySelector('.navigation-backdrop');
  var mobile = window.matchMedia('(max-width: 767px)');

  function setOpen(open, restoreFocus) {
    navigation.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    links.hidden = mobile.matches && !open;
    backdrop.hidden = !open;
    if (restoreFocus) toggle.focus();
  }
  function syncLayout() {
    toggle.hidden = !mobile.matches;
    setOpen(false);
  }
  navigation.classList.add('is-enhanced');
  toggle.addEventListener('click', function () {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });
  backdrop.addEventListener('click', function () { setOpen(false, true); });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') setOpen(false, true);
  });
  document.addEventListener('focusin', function (event) {
    if (!navigation.contains(event.target)) setOpen(false);
  });
  links.addEventListener('click', function (event) {
    if (event.target.closest('a')) setOpen(false);
  });
  mobile.addEventListener('change', syncLayout);
  syncLayout();
})();
