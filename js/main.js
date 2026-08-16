(function () {
  'use strict';

  /* -- Mobile nav toggle --------------------------------------------------- */
  var toggle = document.querySelector('.nav-toggle');
  var mobileNav = document.getElementById('mobile-nav');

  if (toggle && mobileNav) {
    toggle.addEventListener('click', function () {
      var isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      mobileNav.classList.toggle('is-open', !isOpen);
      toggle.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
    });

    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
        mobileNav.classList.remove('is-open');
      });
    });
  }

  /* -- Header contact dropdown ------------------------------------------------ */
  var contactToggle = document.getElementById('contact-toggle');
  var contactMenu = document.getElementById('contact-menu');

  if (contactToggle && contactMenu) {
    var closeContactMenu = function () {
      contactToggle.setAttribute('aria-expanded', 'false');
      contactMenu.classList.remove('is-open');
    };

    contactToggle.addEventListener('click', function (event) {
      event.stopPropagation();
      var isOpen = contactToggle.getAttribute('aria-expanded') === 'true';
      contactToggle.setAttribute('aria-expanded', String(!isOpen));
      contactMenu.classList.toggle('is-open', !isOpen);
    });

    document.addEventListener('click', function (event) {
      if (!contactMenu.contains(event.target) && event.target !== contactToggle) {
        closeContactMenu();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { closeContactMenu(); }
    });
  }

  /* -- Scroll reveal --------------------------------------------------------- */
  var revealTargets = document.querySelectorAll('[data-reveal]');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealTargets.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    revealTargets.forEach(function (el) { observer.observe(el); });
  }

  /* -- Footer year -------------------------------------------------------------- */
  var yearEl = document.getElementById('year');
  if (yearEl) { yearEl.textContent = String(new Date().getFullYear()); }

  /* -- CTA click tracking hook ---------------------------------------------------
     Fires a custom event on every WhatsApp / call click, tagged with its data-cta
     name and the section it lives in. No analytics provider is wired — attach a
     listener for 'homigo:cta-click' from GA4, Meta Pixel, etc. when one is chosen. */
  document.querySelectorAll('[data-cta]').forEach(function (el) {
    el.addEventListener('click', function () {
      var detail = {
        cta: el.getAttribute('data-cta'),
        href: el.getAttribute('href'),
        section: (el.closest('section') && el.closest('section').id) || 'header'
      };
      document.dispatchEvent(new CustomEvent('homigo:cta-click', { detail: detail }));
      if (window.dataLayer) { window.dataLayer.push({ event: 'homigo_cta_click', ...detail }); }
    });
  });
})();
