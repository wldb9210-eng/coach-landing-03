// MAREA T3 — Main JS

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.matchMedia('(max-width: 768px)').matches;

  // ===========================
  // A. Scroll Fade-in (IntersectionObserver)
  // ===========================
  function initFadeIn() {
    const fadeEls = document.querySelectorAll('.fade-in');
    if (!fadeEls.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    fadeEls.forEach((el) => observer.observe(el));
  }

  // ===========================
  // B. Hero Word Stagger
  // ===========================
  function initWordReveal() {
    const headline = document.querySelector('[data-word-reveal]');
    if (!headline) return;

    const html = headline.innerHTML;
    const wrapped = html
      .replace(/<br\s*\/?>/gi, '|||BR|||')
      .replace(/<em>(.*?)<\/em>/gi, '|||EM_START|||$1|||EM_END|||')
      .split(/\s+/)
      .map((word) => {
        if (word === '|||BR|||') return '<br>';

        let result = word;
        let emStart = false;
        let emEnd = false;

        if (result.includes('|||EM_START|||')) {
          result = result.replace('|||EM_START|||', '');
          emStart = true;
        }
        if (result.includes('|||EM_END|||')) {
          result = result.replace('|||EM_END|||', '');
          emEnd = true;
        }
        if (result.includes('|||BR|||')) {
          const parts = result.split('|||BR|||');
          return parts
            .map((p) => (p ? `<span class="word">${p}</span>` : ''))
            .join('<br> ');
        }

        let out = `<span class="word">${result}</span>`;
        if (emStart) out = '<em>' + out;
        if (emEnd) out = out + '</em>';
        return out;
      })
      .join(' ');

    headline.innerHTML = wrapped;

    const words = headline.querySelectorAll('.word');
    words.forEach((word, i) => {
      setTimeout(() => word.classList.add('is-visible'), 300 + i * 120);
    });
  }

  // ===========================
  // C. Hero Ken Burns → Breathing
  // ===========================
  function initHeroBreathing() {
    const heroImg = document.querySelector('.hero__img');
    if (!heroImg || prefersReducedMotion) return;

    heroImg.addEventListener('animationend', () => {
      heroImg.classList.add('breathing');
    }, { once: true });
  }

  // ===========================
  // D. Parallax Sun Leak
  // ===========================
  function initParallaxSun() {
    const sunLeak = document.querySelector('.hero__sun-leak');
    if (!sunLeak || prefersReducedMotion || isMobile) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          sunLeak.style.transform = `translate(${scrollY * 0.05}px, ${scrollY * 0.3}px)`;
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  // ===========================
  // E. Cursor Light Trail
  // ===========================
  function initCursorGlow() {
    const glow = document.querySelector('.cursor-glow');
    if (!glow || isMobile || prefersReducedMotion) return;

    document.addEventListener('mousemove', (e) => {
      requestAnimationFrame(() => {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
      });
    }, { passive: true });
  }

  // ===========================
  // F. Floating Particles
  // ===========================
  function initParticles() {
    const container = document.querySelector('.particles');
    if (!container || isMobile || prefersReducedMotion) return;

    const count = 25;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'particle';

      const size = Math.random() * 3 + 1;
      const left = Math.random() * 100;
      const duration = Math.random() * 20 + 15;
      const delay = Math.random() * 20;
      const swing = (Math.random() - 0.5) * 80;

      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.left = left + '%';
      p.style.animationDuration = duration + 's';
      p.style.animationDelay = delay + 's';
      p.style.setProperty('--swing', swing + 'px');
      p.style.opacity = Math.random() * 0.3 + 0.1;

      container.appendChild(p);
    }
  }

  // ===========================
  // G. Ripple on CTA Click
  // ===========================
  function initRipple() {
    const buttons = document.querySelectorAll('.btn--yellow');
    buttons.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const rect = btn.getBoundingClientRect();
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = e.clientX - rect.left - size / 2 + 'px';
        ripple.style.top = e.clientY - rect.top - size / 2 + 'px';
        btn.appendChild(ripple);
        ripple.addEventListener('animationend', () => ripple.remove());
      });
    });
  }

  // ===========================
  // H. FAQ Accordion
  // ===========================
  function initFAQ() {
    const questions = document.querySelectorAll('.faq-question');
    questions.forEach((q) => {
      q.addEventListener('click', () => {
        const item = q.parentElement;
        const isOpen = item.classList.contains('open');

        // Close all
        document.querySelectorAll('.faq-item.open').forEach((i) => i.classList.remove('open'));

        // Toggle current
        if (!isOpen) item.classList.add('open');
      });
    });
  }

  // ===========================
  // I. Nav Scroll Detection
  // ===========================
  function initNavScroll() {
    const nav = document.querySelector('.nav');
    if (!nav) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (window.scrollY > 100) {
            nav.classList.add('nav--scrolled');
          } else {
            nav.classList.remove('nav--scrolled');
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  // ===========================
  // INIT
  // ===========================
  document.addEventListener('DOMContentLoaded', () => {
    initFadeIn();
    initWordReveal();
    initHeroBreathing();
    initParallaxSun();
    initCursorGlow();
    initParticles();
    initRipple();
    initFAQ();
    initNavScroll();
  });
})();
