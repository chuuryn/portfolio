// Curtain transition for page loading and internal navigation.
(function () {
  var curtain = document.getElementById('curtain');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var openingTimer;

  function open() {
    if (!curtain || reduceMotion) return;
    clearTimeout(openingTimer);
    openingTimer = setTimeout(function () {
      curtain.classList.add('is-opening');
    }, 500);
  }

  // Wait for the page and its dependent resources, then leave a brief pause before opening.
  window.addEventListener('load', open);

  // Drops the curtain, then calls done(). Falls back to a timer so it can never get stuck.
  function close(done) {
    if (!curtain || reduceMotion) { done(); return; }
    clearTimeout(openingTimer);
    curtain.classList.remove('is-opening');
    var finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      done();
    }
    curtain.classList.add('is-closing');
    curtain.addEventListener('animationend', finish, { once: true });
    setTimeout(finish, 1200);
  }

  // Internal links: drop the curtain, then go.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target && a.target !== '_self') return;
    if (a.hasAttribute('download')) return;

    var url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;                          // external / mailto
    if (url.pathname === location.pathname && url.hash) return;          // same-page anchor

    e.preventDefault();
    close(function () { location.href = url.href; });
  });

  // coming back with the browser's Back button can restore the page with the curtain still down
  window.addEventListener('pageshow', function (e) {
    if (e.persisted && curtain) {
      curtain.classList.remove('is-closing');
      curtain.classList.remove('is-opening');
      curtain.style.animation = 'none';
      void curtain.offsetWidth;          // restart the opening animation
      curtain.style.animation = '';
      open();
    }
  });
})();
