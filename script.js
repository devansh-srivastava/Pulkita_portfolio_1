/* ========================================
   Pulkita Kumar Portfolio — Script
   Scroll reveal, counters, subtle card
   glow, hero blob, navbar
   ======================================== */

(function () {
  'use strict';

  const isDesktop = window.matchMedia('(min-width: 768px) and (pointer: fine)').matches;

  // ─── Global Mouse Glow ───
  const glow = document.createElement('div');
  glow.className = 'mouse-glow';
  document.body.appendChild(glow);

  let glowX = window.innerWidth / 2, glowY = window.innerHeight / 2;
  let targetX = glowX, targetY = glowY;

  document.addEventListener('mousemove', e => {
    targetX = e.clientX;
    targetY = e.clientY;
    const overCard = e.target.closest('.bento-card');
    glow.classList.toggle('over-card', !!overCard);
  });

  (function animateGlow() {
    glowX += (targetX - glowX) * 0.14;
    glowY += (targetY - glowY) * 0.14;
    glow.style.left = glowX + 'px';
    glow.style.top  = glowY + 'px';
    requestAnimationFrame(animateGlow);
  })();

  // ─── Subtle Card Inner Glow (follows mouse) ───
  if (isDesktop) {
    const cards = document.querySelectorAll('.bento-card');

    cards.forEach(card => {
      const glowEl = document.createElement('div');
      glowEl.classList.add('card-glow');
      card.appendChild(glowEl);

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        glowEl.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(244,114,182,.08) 0%, transparent 55%)`;
      }, { passive: true });
    });
  }

  // ─── Navbar scroll effect ───
  const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  // ─── Mobile menu toggle ───
  const toggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // ─── Scroll Reveal ───
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  revealElements.forEach(el => revealObserver.observe(el));

  // ─── Counter Animation ───
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  statNumbers.forEach(el => counterObserver.observe(el));

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = 1800;
    const startTime = performance.now();

    function easeOut(t) {
      return 1 - Math.pow(1 - t, 4);
    }

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = Math.round(easeOut(progress) * target);

      el.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  // ─── Active nav link on scroll ───
  const sections = document.querySelectorAll('section[id]');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          document.querySelectorAll('.nav-links a').forEach(a => {
            a.classList.toggle('active', a.getAttribute('href') === '#' + id);
          });
        }
      });
    },
    { threshold: 0.3, rootMargin: '-64px 0px -40% 0px' }
  );

  sections.forEach(section => sectionObserver.observe(section));

  // ─── Hero blob gently follows mouse ───
  const heroBlob = document.querySelector('.hero-blob');

  if (heroBlob && isDesktop) {
    document.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      heroBlob.style.transform = `translate(${x}px, ${y}px)`;
    }, { passive: true });
  }

})();
