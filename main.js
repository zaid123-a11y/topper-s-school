// Topper's School — shared behaviour
document.addEventListener('DOMContentLoaded', function () {

  // Sticky header shadow on scroll + back-to-top button
  var header = document.querySelector('.site-header');
  var backTop = document.querySelector('.back-top');
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 8);
    if (backTop) backTop.classList.toggle('show', y > 500);
  });
  if (backTop) backTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Mobile nav toggle
  var menuToggle = document.querySelector('.menu-toggle');
  var mainNav = document.querySelector('.main-nav');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', function () {
      var isOpen = mainNav.classList.toggle('open');
      menuToggle.classList.toggle('active', isOpen);
      menuToggle.setAttribute('aria-expanded', isOpen);
    });
    mainNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        mainNav.classList.remove('open');
        menuToggle.classList.remove('active');
      });
    });
  }

  // Search toggle
  var searchToggle = document.querySelector('.search-toggle');
  var searchBar = document.querySelector('.search-bar');
  if (searchToggle && searchBar) {
    searchToggle.addEventListener('click', function () {
      var open = searchBar.classList.toggle('open');
      if (open) searchBar.querySelector('input').focus();
    });
  }

  // Site search — simple client-side keyword router across known pages
  var searchForm = document.querySelector('.search-bar form');
  if (searchForm) {
    var index = [
      { k: ['admission', 'apply', 'inquiry', 'enroll', 'fee', 'fees'], href: 'admissions.html' },
      { k: ['academic', 'subject', 'curriculum', 'exam', 'class', 'syllabus'], href: 'academics.html' },
      { k: ['about', 'mission', 'vision', 'principal', 'history'], href: 'about.html' },
      { k: ['faculty', 'teacher', 'staff'], href: 'faculty.html' },
      { k: ['campus', 'facility', 'facilities', 'lab', 'library', 'gallery', 'transport', 'cafeteria', 'sports'], href: 'campus.html' },
      { k: ['event', 'news', 'sports day', 'annual function', 'trip'], href: 'events.html' },
      { k: ['contact', 'address', 'phone', 'email', 'map'], href: 'contact.html' },
      { k: ['home'], href: 'index.html' }
    ];
    searchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = searchForm.querySelector('input').value.trim().toLowerCase();
      if (!q) return;
      var match = index.find(function (row) {
        return row.k.some(function (word) { return q.indexOf(word) !== -1; });
      });
      window.location.href = match ? match.href : 'contact.html?q=' + encodeURIComponent(q);
    });
  }

  // Accordion (used in Academics / Admissions FAQs)
  document.querySelectorAll('.accordion-item .accordion-head').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.accordion-item');
      var wasOpen = item.classList.contains('open');
      item.parentElement.querySelectorAll('.accordion-item').forEach(function (i) { i.classList.remove('open'); });
      if (!wasOpen) item.classList.add('open');
    });
  });

  // Tabs (used in Academics)
  document.querySelectorAll('.tabs').forEach(function (tabGroup) {
    var panelWrap = document.querySelector(tabGroup.dataset.target);
    tabGroup.querySelectorAll('.tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        tabGroup.querySelectorAll('.tab-btn').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        if (panelWrap) {
          panelWrap.querySelectorAll('.tab-panel').forEach(function (p) { p.classList.remove('active'); });
          var target = panelWrap.querySelector('[data-panel="' + btn.dataset.tab + '"]');
          if (target) target.classList.add('active');
        }
      });
    });
  });

  // Gallery lightbox
  var lightbox = document.querySelector('.lightbox');
  if (lightbox) {
    var lbImg = lightbox.querySelector('img');
    document.querySelectorAll('.gallery-grid a').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        lbImg.src = a.href;
        lbImg.alt = a.querySelector('img').alt || '';
        lightbox.classList.add('open');
      });
    });
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox || e.target.classList.contains('lightbox-close')) {
        lightbox.classList.remove('open');
        lbImg.src = '';
      }
    });
  }

  // Generic form "submit" — validates then shows success message (no backend in this demo)
  document.querySelectorAll('form[data-demo-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var success = form.parentElement.querySelector('.form-success') || form.querySelector('.form-success');
      form.reset();
      if (success) {
        success.classList.add('show');
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(function () { success.classList.remove('show'); }, 6000);
      } else {
        alert('Thank you! Your submission has been received.');
      }
    });
  });

  // Scroll reveal
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  // Footer year
  document.querySelectorAll('.js-year').forEach(function (el) { el.textContent = new Date().getFullYear(); });
});
