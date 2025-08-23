(function () {
  function select(selector, scope) {
    return (scope || document).querySelector(selector);
  }
  function selectAll(selector, scope) {
    return Array.prototype.slice.call((scope || document).querySelectorAll(selector));
  }

  document.addEventListener('DOMContentLoaded', function () {
    var toggle = select('[data-menu-toggle]');
    var nav = select('[data-nav]');

    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        var isOpen = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(isOpen));
      });

      selectAll('a', nav).forEach(function (link) {
        link.addEventListener('click', function () {
          if (nav.classList.contains('open')) {
            nav.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
          }
        });
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Tab') {
        document.documentElement.classList.add('user-is-tabbing');
      }
    });
    document.addEventListener('mousedown', function () {
      document.documentElement.classList.remove('user-is-tabbing');
    });

    selectAll('.faq[data-single="true"]').forEach(function (faq) {
      var detailsList = selectAll('details', faq);
      detailsList.forEach(function (detailsEl) {
        detailsEl.addEventListener('toggle', function () {
          if (detailsEl.open) {
            detailsList.forEach(function (other) {
              if (other !== detailsEl) other.removeAttribute('open');
            });
          }
        });
      });
    });
  });
})();