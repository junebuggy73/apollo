(function () {
  'use strict';

  var hamburger = document.querySelector('.hamburger');
  var sidebar = document.querySelector('.sidebar');
  var overlay = document.querySelector('.overlay');

  function openSidebar() {
    sidebar.classList.add('open');
    overlay.classList.add('visible');
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('visible');
  }

  if (hamburger) {
    hamburger.addEventListener('click', function () {
      if (sidebar.classList.contains('open')) {
        closeSidebar();
      } else {
        openSidebar();
      }
    });
  }

  if (overlay) {
    overlay.addEventListener('click', closeSidebar);
  }

  // Active nav state fallback: match current filename to sidebar hrefs
  var currentPage = location.pathname.split('/').pop() || 'index.html';
  var links = document.querySelectorAll('.sidebar a');
  var hasActive = false;

  links.forEach(function (link) {
    if (link.classList.contains('active')) hasActive = true;
  });

  if (!hasActive) {
    links.forEach(function (link) {
      var href = link.getAttribute('href');
      if (href === currentPage || (currentPage === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });
  }
})();
