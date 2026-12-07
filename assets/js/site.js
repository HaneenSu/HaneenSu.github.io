(function () {
  // Light / dark mode
  var root = document.documentElement;
  var toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  // Publication filters
  var filters = document.querySelectorAll('.filter');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var type = btn.getAttribute('data-filter');
      filters.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      document.querySelectorAll('.pub').forEach(function (p) {
        p.hidden = !(type === 'all' || p.getAttribute('data-type') === type);
      });
      document.querySelectorAll('.pub-year').forEach(function (y) {
        y.classList.toggle('is-empty', !y.querySelector('.pub:not([hidden])'));
      });
    });
  });

  // BibTeX show / copy
  document.querySelectorAll('.bib-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var pre = btn.closest('.pub').querySelector('.bibtex');
      var open = pre.hidden;
      pre.hidden = !open;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open && navigator.clipboard) {
        navigator.clipboard.writeText(pre.textContent).then(function () {
          var label = btn.textContent;
          btn.textContent = 'Copied';
          setTimeout(function () { btn.textContent = label; }, 1400);
        }, function () {});
      }
    });
  });

  // Highlight the tab for the section in view
  var links = Array.prototype.slice.call(document.querySelectorAll('.tabs a'));
  var sections = links.map(function (l) { return document.querySelector(l.getAttribute('href')); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (l) {
          l.classList.toggle('is-current', l.getAttribute('href') === '#' + e.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { if (s) io.observe(s); });
  }
})();
