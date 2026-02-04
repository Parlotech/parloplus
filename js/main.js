// ParloPlus - Main JavaScript

(function () {
  'use strict';

  // === Header scroll effect ===
  const header = document.getElementById('header');

  function handleScroll() {
    if (window.scrollY > 10) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });

  // === Mobile navigation toggle ===
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      navMenu.classList.toggle('nav__menu--active');
      navToggle.classList.toggle('nav__toggle--active');

      // Toggle aria-expanded
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !expanded);
    });

    // Close menu when clicking a link
    const navLinks = navMenu.querySelectorAll('.nav__link');
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('nav__menu--active');
        navToggle.classList.remove('nav__toggle--active');
      });
    });
  }

  // === Pricing toggle ===
  const pricingToggle = document.getElementById('pricing-toggle');
  const monthlyLabel = document.getElementById('monthly-label');
  const annualLabel = document.getElementById('annual-label');

  if (pricingToggle) {
    let isAnnual = false;

    pricingToggle.addEventListener('click', function () {
      isAnnual = !isAnnual;
      pricingToggle.classList.toggle('pricing__switch--active', isAnnual);

      if (monthlyLabel && annualLabel) {
        monthlyLabel.classList.toggle('pricing__label--active', !isAnnual);
        annualLabel.classList.toggle('pricing__label--active', isAnnual);
      }

      // Update prices
      var priceElements = document.querySelectorAll('.price-amount');
      priceElements.forEach(function (el) {
        var monthly = el.getAttribute('data-monthly');
        var annual = el.getAttribute('data-annual');
        var amount = isAnnual ? annual : monthly;
        el.textContent = '$' + amount;
      });
    });
  }

  // === Smooth scroll for anchor links ===
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;

      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var headerHeight = header ? header.offsetHeight : 0;
        var targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // === Scroll-triggered animations ===
  function observeElements() {
    var animatedElements = document.querySelectorAll(
      '.feature-card, .step, .pricing-card, .testimonial-card, .integration-item'
    );

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('animate-in');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
      );

      animatedElements.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      // Fallback for browsers without IntersectionObserver
      animatedElements.forEach(function (el) {
        el.classList.add('animate-in');
      });
    }
  }

  observeElements();

  // === Contact form handling ===
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var submitBtn = contactForm.querySelector('button[type="submit"]');
      var originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;

      // Simulate form submission
      setTimeout(function () {
        submitBtn.textContent = 'Message Sent!';
        submitBtn.style.background = '#10b981';
        submitBtn.style.borderColor = '#10b981';
        contactForm.reset();

        setTimeout(function () {
          submitBtn.textContent = originalText;
          submitBtn.style.background = '';
          submitBtn.style.borderColor = '';
          submitBtn.disabled = false;
        }, 3000);
      }, 1000);
    });
  }

  // === Auth form handling ===
  var authForms = document.querySelectorAll('.auth-form');
  authForms.forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var submitBtn = form.querySelector('button[type="submit"]');
      var originalText = submitBtn.textContent;
      submitBtn.textContent = 'Processing...';
      submitBtn.disabled = true;

      setTimeout(function () {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        alert('This is a demo. Authentication is not implemented.');
      }, 1000);
    });
  });
})();
