/* ============================================
   MIMPI BAIK — script.js
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ============================
     1. NAVBAR SCROLL EFFECT
  ============================ */
  const navbar = document.getElementById('navbar');

  const handleNavScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();


  /* ============================
     2. MOBILE NAV TOGGLE
  ============================ */
  const navToggle = document.getElementById('navToggle');
  const navMenu   = document.getElementById('navMenu');

  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });

  // Close on link click
  navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('open'));
  });


  /* ============================
     3. SMOOTH SCROLLING
  ============================ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });


  /* ============================
     4. REVEAL ON SCROLL
  ============================ */
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings inside same parent
        const siblings = [...entry.target.parentElement.querySelectorAll('.reveal')];
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, idx * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealEls.forEach(el => revealObserver.observe(el));


  /* ============================
     5. ANIMATED COUNTERS
  ============================ */
  const counterEls = document.querySelectorAll('.counter-num');
  let countersStarted = false;

  const easeOutQuart = t => 1 - Math.pow(1 - t, 4);

  const animateCounter = (el) => {
    const target  = parseInt(el.getAttribute('data-target'), 10);
    const suffix  = el.getAttribute('data-suffix') || '';
    const duration = 1800;
    const start   = performance.now();

    const step = (now) => {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = easeOutQuart(progress);
      const current  = Math.floor(eased * target);
      el.textContent = current + (progress === 1 ? suffix : '');
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const counterObserver = new IntersectionObserver((entries) => {
    if (entries.some(e => e.isIntersecting) && !countersStarted) {
      countersStarted = true;
      counterEls.forEach(el => animateCounter(el));
    }
  }, { threshold: 0.3 });

  const dampakSection = document.getElementById('dampak');
  if (dampakSection) counterObserver.observe(dampakSection);


  /* ============================
     6. ACTIVE NAV LINK
  ============================ */
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');

  const activeLinkObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === '#' + entry.target.id
          );
        });
      }
    });
  }, { rootMargin: '-50% 0px -50% 0px' });

  sections.forEach(s => activeLinkObserver.observe(s));


  /* ============================
     7. CONTACT FORM SUBMIT
  ============================ */
  const form = document.getElementById('kontakForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const orig = btn.textContent;

      btn.textContent = 'Mengirim…';
      btn.disabled = true;
      btn.style.opacity = '0.7';

      setTimeout(() => {
        btn.textContent = '✓ Pesan Terkirim!';
        btn.style.background = '#2E7D32';
        btn.style.opacity = '1';
        form.reset();

        setTimeout(() => {
          btn.textContent = orig;
          btn.style.background = '';
          btn.disabled = false;
        }, 3500);
      }, 1200);
    });
  }


  /* ============================
     8. PROGRAM CARD HOVER TILT
  ============================ */
  document.querySelectorAll('.program-card, .partner-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `translateY(-8px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });


  /* ============================
     9. TIMELINE STEP ANIMATION
  ============================ */
  const timelineSteps = document.querySelectorAll('.timeline-step');
  const tlObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const steps = entry.target.querySelectorAll('.timeline-step');
        steps.forEach((step, i) => {
          setTimeout(() => {
            step.style.opacity = '1';
            step.style.transform = 'translateY(0)';
          }, i * 150);
        });
        tlObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  const timelineWrapper = document.querySelector('.timeline-track');
  if (timelineWrapper) {
    timelineSteps.forEach(step => {
      step.style.opacity = '0';
      step.style.transform = 'translateY(20px)';
      step.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    tlObserver.observe(timelineWrapper);
  }


  /* ============================
     10. STAT CARD NUMBER PULSE
  ============================ */
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelector('.stat-card')?.classList.add('pulse');
      }
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('.stat-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      const num = card.querySelector('.stat-number');
      num.style.transform = 'scale(1.08)';
      num.style.transition = 'transform 0.2s ease';
    });
    card.addEventListener('mouseleave', () => {
      card.querySelector('.stat-number').style.transform = '';
    });
  });

});