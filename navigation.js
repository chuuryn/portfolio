var headerNav = document.querySelector('#header-nav');
var menuButton = headerNav && headerNav.querySelector('.mobile-menu-toggle');
var navLinks = headerNav && headerNav.querySelector('#nav-links');
var curtain = document.getElementById('curtain');
var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (headerNav && menuButton && navLinks) {
  function openMenu() {
    menuButton.setAttribute('aria-expanded', 'true');
    headerNav.classList.add('menu-open');
    headerNav.classList.add('menu-ready');

    if (curtain && !reduceMotion) {
      curtain.classList.add('menu-curtain');
      curtain.classList.remove('is-opening');
      curtain.classList.add('is-closing');
    }
  }

  function closeMenu(raiseCurtain) {
    menuButton.setAttribute('aria-expanded', 'false');
    headerNav.classList.remove('menu-ready', 'menu-open');

    if (!curtain || reduceMotion || !raiseCurtain) return;

    curtain.classList.remove('menu-curtain', 'is-closing');
    curtain.classList.add('is-opening');
  }

  menuButton.addEventListener('click', function () {
    if (menuButton.getAttribute('aria-expanded') === 'true') {
      closeMenu(true);
    } else {
      openMenu();
    }
  });

  navLinks.addEventListener('click', function (event) {
    if (event.target.closest('a')) closeMenu(false);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      closeMenu(true);
    }
  });
}
