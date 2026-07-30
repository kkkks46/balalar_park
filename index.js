document.addEventListener('DOMContentLoaded', function () {

  /* ===== 1. Мобильное меню (бургер) ===== */
  var burger = document.querySelector('.burger');
  var navList = document.querySelector('nav ul');

  if (burger && navList) {
    burger.setAttribute('aria-expanded', 'false');

    function closeMenu() {
      navList.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    }

    burger.addEventListener('click', function () {
      var isOpen = navList.classList.toggle('open');
      burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // закрывать меню при клике на пункт меню
    navList.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    // закрывать меню при клике вне его
    document.addEventListener('click', function (e) {
      if (navList.classList.contains('open') &&
          !navList.contains(e.target) &&
          !burger.contains(e.target)) {
        closeMenu();
      }
    });

    // закрывать меню по Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* ===== 2. Плавное появление блоков при скролле ===== */
  var revealTargets = document.querySelectorAll(
    '.goal-card, .attr-card, .plan, .tf-panel, .discount-box, .benefits li'
  );

  revealTargets.forEach(function (el) {
    el.classList.add('reveal');
  });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry, i) {
      if (entry.isIntersecting) {
        setTimeout(function () {
          entry.target.classList.add('in-view');
        }, i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealTargets.forEach(function (el) {
    observer.observe(el);
  });

  /* ===== 3. Кнопка "наверх" ===== */
  var backToTop = document.createElement('button');
  backToTop.id = 'backToTop';
  backToTop.setAttribute('aria-label', 'Жоғарыға көтерілу');
  backToTop.innerHTML = '⬆️';
  document.body.appendChild(backToTop);

  window.addEventListener('scroll', function () {
    if (window.scrollY > 400) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  });

  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ===== 4. Подсветка активного пункта меню при скролле ===== */
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('nav ul a');

  window.addEventListener('scroll', function () {
    var scrollPos = window.scrollY + 120;
    sections.forEach(function (section) {
      var top = section.offsetTop;
      var bottom = top + section.offsetHeight;
      var id = section.getAttribute('id');
      var link = document.querySelector('nav ul a[href="#' + id + '"]');
      if (link) {
        if (scrollPos >= top && scrollPos < bottom) {
          navLinks.forEach(function (l) { l.style.background = ''; });
          link.style.background = 'var(--yellow)';
        }
      }
    });
  });

});