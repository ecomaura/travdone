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
      var text = 'Hello TMS Group, I would like to enquire about ' + d.get('service') + '.\n\n' +
        'Name: ' + d.get('name') + '\nPhone: ' + d.get('phone') +
        (d.get('email') ? '\nEmail: ' + d.get('email') : '') +
        (d.get('message') ? '\n\n' + d.get('message') : '');
      window.open('https://wa.me/' + form.dataset.waNumber + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
  }
})();
