(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.navbar-menu');

  if (toggle && nav) {
    function close() {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }

    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) close();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') close();
    });

    document.addEventListener('click', function (event) {
      if (!nav.classList.contains('open')) return;
      if (!nav.contains(event.target) && !toggle.contains(event.target)) close();
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 860) close();
    });
  }

  var search = document.getElementById('portal-search');
  var links = document.querySelectorAll('.portal-link');
  var status = document.getElementById('portal-search-status');
  if (!search || !status || !links.length) return;

  function normalize(value) {
    return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  }

  search.addEventListener('input', function () {
    var query = normalize(search.value.trim());
    var visible = 0;

    links.forEach(function (link) {
      var content = normalize(link.textContent + ' ' + link.dataset.search);
      var matches = !query || content.includes(query);
      link.hidden = !matches;
      if (matches) visible += 1;
    });

    if (!query) {
      status.textContent = '';
    } else if (visible === 0) {
      status.textContent = document.documentElement.lang === 'en'
        ? 'No shortcuts found.'
        : 'Nenhum atalho encontrado.';
    } else {
      status.textContent = document.documentElement.lang === 'en'
        ? visible + (visible === 1 ? ' shortcut found.' : ' shortcuts found.')
        : visible + (visible === 1 ? ' atalho encontrado.' : ' atalhos encontrados.');
    }
  });
})();
