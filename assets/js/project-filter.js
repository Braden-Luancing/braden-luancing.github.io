/* Client-side filter for the Projects page. Hash (#game, #software) makes a view linkable. */
(function () {
  var buttons = document.querySelectorAll('.project-filters [data-filter]');
  var cards = document.querySelectorAll('.projects-grid .project-card');
  if (!buttons.length) return;

  function apply(filter) {
    var valid = false;
    buttons.forEach(function (b) { if (b.dataset.filter === filter) valid = true; });
    if (!valid) filter = 'all';

    buttons.forEach(function (b) {
      var active = b.dataset.filter === filter;
      b.classList.toggle('btn--primary', active);
      b.classList.toggle('btn--inverse', !active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    cards.forEach(function (c) {
      var types = (c.dataset.types || '').split(' ');
      c.hidden = filter !== 'all' && types.indexOf(filter) === -1;
    });
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.dataset.filter;
      history.replaceState(null, '', f === 'all' ? location.pathname : '#' + f);
      apply(f);
    });
  });

  window.addEventListener('hashchange', function () { apply(location.hash.slice(1)); });
  apply(location.hash.slice(1) || 'all');
})();
