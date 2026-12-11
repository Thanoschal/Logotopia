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

// Μενού που μένει πάνω: ημιδιάφανο φόντο μόλις αρχίσει το scroll.
(function () {
  var header = document.querySelector('.site-header');
  if (!header) return;
  function update() { header.classList.toggle('is-scrolled', window.scrollY > 8); }
  update();
  window.addEventListener('scroll', update, { passive: true });
})();

// Απαλή εμφάνιση ενοτήτων και καρτών καθώς κατεβαίνει ο επισκέπτης.
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;
  var selector = [
    '.hero__text', '.hero__visual', '.section-head', '.grid > *', '.steps > *', '.callout',
    '.team-photo', '.team-list > *', '.split__side', '.split__main > *',
    '.faq-group > h2', '.faq-item', '.contact-info', '.contact-form', '.cta'
  ].join(',');
  var items = Array.prototype.slice.call(document.querySelectorAll(selector));
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var el = entry.target;
        el.classList.add('is-visible');
        observer.unobserve(el);
        // Μετά την εμφάνιση, το στοιχείο γυρίζει στα κανονικά του εφέ (π.χ. hover στις κάρτες).
        setTimeout(function () {
          el.classList.remove('reveal', 'is-visible');
          el.style.transitionDelay = '';
        }, 1100);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach(function (el) {
    // Μικρή καθυστέρηση ανάμεσα σε διπλανά στοιχεία (π.χ. κάρτες), για να εμφανίζονται ένα-ένα.
    var siblings = Array.prototype.filter.call(el.parentNode.children, function (c) { return items.indexOf(c) !== -1; });
    var i = siblings.indexOf(el);
    if (i > 0) el.style.transitionDelay = Math.min(i, 5) * 80 + 'ms';
    el.classList.add('reveal');
    observer.observe(el);
  });
})();
