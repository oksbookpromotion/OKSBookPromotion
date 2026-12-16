/* =====================================================================
   MASTER JAVASCRIPT — OPALEYE KOREDE SUCCESS (All 6 Pages)
   ===================================================================== */
(function () {
  'use strict';

  // 1. Scroll Progress Bar
  var progressBar = document.getElementById('scrollProgressBar');
  if (progressBar) {
    window.addEventListener('scroll', function () {
      var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      var docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      var pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = pct + '%';
    }, { passive: true });
  }

  // 2. Mobile Navigation
  var mobileMenuBtn = document.getElementById('mobileMenuBtn');
  var mainNav = document.getElementById('mainNav');
  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', function () {
      mainNav.classList.toggle('nav-open');
    });
    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('nav-open');
      });
    });
  }

  // 3. Header Shadow on Scroll
  var siteHeader = document.getElementById('siteHeader');
  if (siteHeader) {
    window.addEventListener('scroll', function () {
      siteHeader.style.boxShadow = window.pageYOffset > 30
        ? '0 12px 30px rgba(0,0,0,0.45)'
        : 'none';
    }, { passive: true });
  }

  // 4. Smooth Anchor Scroll
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      var targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        var headerOffset = 100;
        var elementPosition = targetEl.getBoundingClientRect().top + window.pageYOffset;
        window.scrollTo({ top: elementPosition - headerOffset, behavior: 'smooth' });
      }
    });
  });

  // 5. Formspree AJAX Submission
  var formspreeForms = document.querySelectorAll('.js-formspree-form');
  formspreeForms.forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var statusMsg = form.querySelector('.form-status-msg') || form.parentElement.querySelector('.form-status-msg');
      var submitBtn = form.querySelector('button[type="submit"]');
      var originalBtnText = submitBtn ? submitBtn.innerHTML : '';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending...';
      }
      if (statusMsg) {
        statusMsg.style.display = 'block';
        statusMsg.style.color = 'var(--gold-300)';
        statusMsg.textContent = '⏳ Sending your request to Korede...';
      }

      var formData = new FormData(form);
      fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      })
        .then(function (response) {
          if (response.ok) {
            if (statusMsg) {
              statusMsg.style.color = 'var(--emerald-400)';
              statusMsg.textContent = '✅ Thank you! Your request has been received. Korede will respond within 24 hours.';
            }
            form.reset();
          } else {
            return response.json().then(function (data) {
              var msg = (data && data.errors) ? data.errors.map(function (x) { return x.message; }).join(', ') : 'Something went wrong. Please try again.';
              throw new Error(msg);
            });
          }
        })
        .catch(function (err) {
          if (statusMsg) {
            statusMsg.style.color = 'var(--crimson-500)';
            statusMsg.textContent = '❌ ' + (err.message || 'Submission failed. Please email info.koredeopaleyesuccessbooks@gmail.com directly.');
          }
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
          }
        });
    });
  });

  // 6. Scroll Reveal
  if ('IntersectionObserver' in window) {
    var revealTargets = document.querySelectorAll('.reveal');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealTargets.forEach(function (el) { observer.observe(el); });
  }

  // 7. FAQ Accordion + Search (if on FAQ page)
  var faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    item.style.cursor = 'pointer';
    item.addEventListener('click', function () {
      var ans = item.querySelector('.faq-answer');
      if (ans) {
        ans.style.display = ans.style.display === 'none' ? 'block' : 'none';
      }
    });
  });

  var faqSearch = document.getElementById('faqSearchInput');
  if (faqSearch) {
    faqSearch.addEventListener('input', function () {
      var q = this.value.toLowerCase().trim();
      document.querySelectorAll('.faq-item').forEach(function (item) {
        var text = item.textContent.toLowerCase();
        item.style.display = (!q || text.indexOf(q) !== -1) ? '' : 'none';
      });
    });
  }

  // 8. External Link Safety
  document.querySelectorAll('a[href^="http"]').forEach(function (link) {
    if (!link.getAttribute('target')) {
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    }
  });
})();