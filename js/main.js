// Μενού: κουμπί για κινητά και υπομενού «Υπηρεσίες».
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  var subItems = Array.prototype.slice.call(document.querySelectorAll('.has-sub'));

  function setNav(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Κλείσιμο μενού' : 'Άνοιγμα μενού');
    nav.classList.toggle('is-open', open);
  }

  function setSub(item, open) {
    var btn = item.querySelector('.sub-toggle');
    btn.setAttribute('aria-expanded', String(open));
    item.classList.toggle('is-open', open);
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setNav(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        setNav(false);
        subItems.forEach(function (item) { setSub(item, false); });
      }
    });
  }

  subItems.forEach(function (item) {
    item.querySelector('.sub-toggle').addEventListener('click', function () {
      setSub(item, !item.classList.contains('is-open'));
    });
  });

  // Κλείνει το υπομενού με κλικ έξω από αυτό.
  document.addEventListener('click', function (e) {
    subItems.forEach(function (item) {
      if (item.classList.contains('is-open') && !item.contains(e.target)) setSub(item, false);
    });
  });

  // Esc κλείνει ό,τι είναι ανοιχτό.
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var openSub = subItems.filter(function (item) { return item.classList.contains('is-open'); });
    if (openSub.length) {
      openSub.forEach(function (item) { setSub(item, false); item.querySelector('.sub-toggle').focus(); });
    } else if (nav && nav.classList.contains('is-open')) {
      setNav(false);
      toggle.focus();
    }
  });
})();
