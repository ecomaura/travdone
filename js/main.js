(function () {
  var header = document.querySelector('.site-header');
  var btn = document.querySelector('.menu-btn');
  var links = document.getElementById('nav-links');
  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 8); }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  if (btn && links) {
    btn.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
      btn.querySelector('use').setAttribute('href', open ? '#i-x' : '#i-menu');
    });
  }
  // Contact form -> WhatsApp
  var form = document.getElementById('enquiry-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var text = 'Hello Travdone, I would like to enquire about ' + d.get('service') + '.\n\n' +
        'Name: ' + d.get('name') + '\nPhone: ' + d.get('phone') +
        (d.get('email') ? '\nEmail: ' + d.get('email') : '') +
        (d.get('message') ? '\n\n' + d.get('message') : '');
      window.open('https://wa.me/' + form.dataset.waNumber + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
  }

  // ===== Premium effects =====
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  // Scroll progress bar
  var bar = document.createElement('div'); bar.className = 'progress'; document.body.appendChild(bar);
  function progress() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(window.scrollY / h, 1) : 0) + ')';
  }
  progress(); window.addEventListener('scroll', progress, { passive: true });

  // Reveal on scroll (auto-tagged, staggered inside grids)
  var groups = '.grid,.steps,.chips,.stats ul,.faq,.foot-grid,.split';
  var singles = '.section-head,.split>*,.cta,.faq details,.person,.info-list li,.form,.map,.checks li';
  document.querySelectorAll(singles).forEach(function (el) { if (!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', ''); });
  document.querySelectorAll('.grid>*,.steps>li,.chips>*,.stats li').forEach(function (el, i) {
    el.setAttribute('data-reveal', el.closest('.stats') ? 'zoom' : '');
    var idx = Array.prototype.indexOf.call(el.parentNode.children, el);
    el.style.setProperty('--d', (idx % 6) * 0.09 + 's');
  });
  var els = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else { els.forEach(function (el) { el.classList.add('in'); }); }

  // Count-up numbers in stats
  function countUp(el) {
    var m = el.textContent.match(/^([\d,]+)(.*)$/); if (!m) return;
    var end = parseInt(m[1].replace(/,/g, ''), 10), suffix = m[2], useComma = m[1].indexOf(',') > -1, t0 = null;
    function step(t) {
      t0 = t0 || t; var p = Math.min((t - t0) / 1600, 1), v = Math.round(end * (1 - Math.pow(1 - p, 4)));
      el.textContent = (useComma ? v.toLocaleString('en-US') : v) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var nums = document.querySelectorAll('.stats strong');
  if ('IntersectionObserver' in window && !reduce && nums.length) {
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { countUp(e.target); io2.unobserve(e.target); } });
    }, { threshold: 0.6 });
    nums.forEach(function (n) { io2.observe(n); });
  }

  // Hero parallax
  var hero = document.querySelector('.hero,.page-hero');
  if (hero && !reduce) {
    window.addEventListener('scroll', function () {
      if (window.scrollY < 900) hero.style.backgroundPosition = 'center calc(50% + ' + (window.scrollY * 0.25) + 'px)';
    }, { passive: true });
  }

  // Soft 3D tilt on cards (pointer devices only)
  if (!reduce && window.matchMedia('(hover:hover)').matches) {
    document.querySelectorAll('.svc,.vehicle').forEach(function (c) {
      c.addEventListener('mousemove', function (e) {
        var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.transform = 'translateY(-8px) perspective(900px) rotateX(' + (-y * 4) + 'deg) rotateY(' + (x * 5) + 'deg)';
      });
      c.addEventListener('mouseleave', function () { c.style.transform = ''; });
    });
  }

  // Page fade-out on internal navigation
  document.querySelectorAll('a[href]').forEach(function (a) {
    var h = a.getAttribute('href');
    if (!h || /^(#|mailto:|tel:|https?:)/.test(h) || a.target === '_blank') return;
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || reduce) return;
      e.preventDefault(); document.body.classList.add('leaving');
      setTimeout(function () { window.location.href = h; }, 220);
    });
  });
  window.addEventListener('pageshow', function (e) { if (e.persisted) document.body.classList.remove('leaving'); });
})();
