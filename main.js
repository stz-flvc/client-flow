// ===================================
// CLIENTFLOW — INTERACTIONS & ANIMATIONS
// ===================================

(function () {
  'use strict';

  // ---- DOM refs ----
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  const hero = document.querySelector('.hero');

  // Hero entrance animations run via pure CSS (animation-fill-mode: both)
  // No JS class toggling needed — content always visible after delay

  // =============================================
  // 2. TYPEWRITER EFFECT — "Clarity and Control"
  // =============================================
  const h1 = document.querySelector('.hero h1');
  if (h1) {
    const gradSpan = h1.querySelector('.text-gradient');
    if (gradSpan) {
      const fullText = gradSpan.textContent;
      gradSpan.textContent = '';

      // Add cursor
      const cursor = document.createElement('span');
      cursor.className = 'typewriter-cursor';
      gradSpan.after(cursor);

      let i = 0;
      const TYPE_DELAY = 680; // ms after hero load before typing starts

      function typeChar() {
        if (i <= fullText.length) {
          gradSpan.textContent = fullText.slice(0, i);
          i++;
          const speed = 65 + Math.random() * 40;
          setTimeout(typeChar, speed);
        } else {
          // blink cursor for 1.5s then fade it out
          setTimeout(() => {
            cursor.style.transition = 'opacity 0.5s ease';
            cursor.style.opacity = '0';
            setTimeout(() => cursor.remove(), 600);
          }, 1800);
        }
      }

      setTimeout(typeChar, TYPE_DELAY);
    }
  }

  // =============================================
  // 3. NAVBAR — glass + scroll hide
  // =============================================
  let lastScroll = 0;
  function handleScroll() {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 10);
    lastScroll = y;
  }
  window.addEventListener('scroll', handleScroll, { passive: true });

  // =============================================
  // 4. MOBILE NAV TOGGLE
  // =============================================
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // =============================================
  // 5. SMOOTH SCROLL
  // =============================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // =============================================
  // 6. SCROLL REVEAL — enhanced stagger per group
  // =============================================
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    // Group siblings — assign per-group stagger delays
    const parentMap = new Map();
    reveals.forEach(el => {
      const parent = el.parentElement;
      if (!parentMap.has(parent)) parentMap.set(parent, []);
      parentMap.get(parent).push(el);
    });
    parentMap.forEach(siblings => {
      siblings.forEach((el, idx) => {
        el.style.transitionDelay = `${idx * 0.1}s`;
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach(el => observer.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('visible'));
  }

  // =============================================
  // 7. 3D TILT EFFECT — feature cards
  // =============================================
  const tiltCards = document.querySelectorAll('.feature-card, .audience-card');

  tiltCards.forEach(card => {
    function applyTilt(e) {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      const tiltX = dy * -8;
      const tiltY = dx * 8;
      card.style.transition = 'box-shadow 0.08s ease';
      card.style.transform = `perspective(600px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-4px)`;
      card.style.boxShadow = `${-tiltY * 2}px ${tiltX * 2}px 24px rgba(249,115,22,0.15)`;
    }

    card.addEventListener('mouseenter', applyTilt);
    card.addEventListener('mousemove', applyTilt);

    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
      card.style.transform = '';
      card.style.boxShadow = '';
    });
  });

  // =============================================
  // 9. BUTTON RIPPLE — all .btn elements
  // =============================================
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      ripple.className = 'btn-ripple';
      const rect = this.getBoundingClientRect();
      ripple.style.left = (e.clientX - rect.left) + 'px';
      ripple.style.top = (e.clientY - rect.top) + 'px';
      this.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });

  // =============================================
  // MOCKUP IFRAME SCALING — reliable at all sizes
  // =============================================
  function scaleMockups() {
    const pairs = [
      ['.hero-mockup-wrapper', '.hero-mockup'],
      ['.preview-mockup-wrapper', '.preview-mockup'],
    ];
    pairs.forEach(function (pair) {
      const wrapper = document.querySelector(pair[0]);
      const iframe = document.querySelector(pair[1]);
      if (!wrapper || !iframe) return;

      const w = wrapper.clientWidth;
      if (!w) return;
      const scale = w / 1280;
      const h = Math.round(w * (720 / 1280));

      iframe.style.width = '1280px';
      iframe.style.height = '720px';
      iframe.style.transform = 'scale(' + scale + ')';
      iframe.style.transformOrigin = 'top left';
      iframe.style.display = 'block';
      wrapper.style.height = h + 'px';
      wrapper.style.overflow = 'hidden';
      wrapper.style.position = 'relative';
    });
  }

  // Run after layout settles
  requestAnimationFrame(function () {
    requestAnimationFrame(scaleMockups);
  });
  window.addEventListener('resize', scaleMockups, { passive: true });

  // =============================================
  // 10. COUNTER IN DASHBOARD IFRAME
  //     Post message to trigger dashboard counters
  // =============================================
  const dashFrames = document.querySelectorAll('.hero-mockup, .preview-mockup');
  dashFrames.forEach(frame => {
    frame.addEventListener('load', () => {
      try {
        frame.contentWindow.postMessage('startCounters', '*');
      } catch (_) { }
    });
  });



})();
