// ================================================
// EFFECTS.JS — Over-the-top 3D animation layer
// ================================================
(function () {
  'use strict';

  const IS_MOBILE = window.innerWidth <= 768;

  // ============================================
  // SCROLL PROGRESS BAR (all screens)
  // ============================================
  const progressBar = document.createElement('div');
  progressBar.id = 'scroll-progress';
  document.body.appendChild(progressBar);

  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = pct + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });


  // ============================================
  // ACTIVE SECTION NAV GLOW (all screens)
  // ============================================
  (function initNavGlow() {
    const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
    const sectionIds = Array.from(navAnchors)
      .map(a => a.getAttribute('href').slice(1))
      .filter(id => document.getElementById(id));
    const sectionEls = sectionIds.map(id => document.getElementById(id));

    const navObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navAnchors.forEach(a => {
            a.classList.toggle('nav-active', a.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { threshold: 0.35, rootMargin: '-10% 0px -55% 0px' });

    sectionEls.forEach(s => navObs.observe(s));
  })();


  // ============================================
  // STAGGERED LIST ANIMATION (all screens)
  // ============================================
  const staggerLists = document.querySelectorAll('.contact-perks, .footer-col, .transform-col ul');

  staggerLists.forEach(list => {
    const items = list.querySelectorAll('li, a');

    if (IS_MOBILE) {
      // On mobile just show immediately — no animation classes
      return;
    }

    items.forEach((item, i) => {
      item.classList.add('stagger-item');
      item.style.transitionDelay = `${i * 0.08}s`;
    });

    const staggerObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          items.forEach(item => item.classList.add('stagger-visible'));
          staggerObs.unobserve(list);
        }
      });
    }, { threshold: 0.2 });

    staggerObs.observe(list);
  });


  // ============================================
  // ANIMATED FILM GRAIN (all screens)
  // ============================================
  (function buildGrain() {
    const c = document.createElement('canvas');
    c.id = 'grain-overlay';
    document.body.appendChild(c);
    const gc = c.getContext('2d');

    function resizeGrain() {
      c.width  = window.innerWidth;
      c.height = window.innerHeight;
    }
    resizeGrain();
    window.addEventListener('resize', resizeGrain);

    function drawGrain() {
      const w = c.width, h = c.height;
      const img  = gc.createImageData(w, h);
      const data = img.data;
      for (let i = 0; i < data.length; i += 4) {
        const v = (Math.random() * 255) | 0;
        data[i] = data[i + 1] = data[i + 2] = v;
        data[i + 3] = 255;
      }
      gc.putImageData(img, 0, 0);
      setTimeout(() => requestAnimationFrame(drawGrain), 80);
    }
    drawGrain();
  })();


  // ---- DESKTOP-ONLY EFFECTS BELOW ----
  if (IS_MOBILE) return;


  // ============================================
  // FLOATING ORBS (desktop only)
  // ============================================
  const orbField = document.createElement('div');
  orbField.className = 'orb-field';
  document.body.appendChild(orbField);

  const ORB_CONFIG = [
    { w: 500, h: 400, left: '10%',  top: '5%',  color: '#F97316', opacity: 0.12, dur: 22, delay: 0,   dx: 80,  dy: -50 },
    { w: 350, h: 350, left: '70%',  top: '15%', color: '#fb923c', opacity: 0.10, dur: 17, delay: -5,  dx: -60, dy: 60  },
    { w: 280, h: 280, left: '50%',  top: '60%', color: '#F97316', opacity: 0.08, dur: 25, delay: -10, dx: 40,  dy: -80 },
    { w: 200, h: 200, left: '5%',   top: '70%', color: '#fed7aa', opacity: 0.14, dur: 19, delay: -3,  dx: 90,  dy: 30  },
    { w: 320, h: 280, left: '80%',  top: '75%', color: '#F97316', opacity: 0.09, dur: 28, delay: -8,  dx: -40, dy: -60 },
    { w: 180, h: 180, left: '35%',  top: '30%', color: '#fdba74', opacity: 0.11, dur: 15, delay: -12, dx: -70, dy: 50  },
  ];

  window.addEventListener('mousemove', e => {
    const mx = (e.clientX / window.innerWidth  - 0.5) * 60;
    const my = (e.clientY / window.innerHeight - 0.5) * 40;
    orbField.querySelectorAll('.orb').forEach((orb, i) => {
      const d = (i % 3 + 1) * 0.3;
      orb.style.transform = `translate(${mx * d}px, ${my * d}px)`;
    });
  });

  ORB_CONFIG.forEach(cfg => {
    const orb = document.createElement('div');
    orb.className = 'orb';
    orb.style.cssText = `
      width:${cfg.w}px; height:${cfg.h}px;
      left:${cfg.left}; top:${cfg.top};
      background: radial-gradient(circle, ${cfg.color} 0%, transparent 70%);
      --orb-opacity:${cfg.opacity}; --orb-dur:${cfg.dur}s;
      --orb-delay:${cfg.delay}s; --orb-dx:${cfg.dx}px; --orb-dy:${cfg.dy}px;
      transition: transform 1.2s cubic-bezier(0.22,1,0.36,1);
    `;
    orbField.appendChild(orb);
  });


  // ============================================
  // MAGNETIC BUTTONS (desktop only)
  // ============================================
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const dx   = (e.clientX - rect.left - rect.width  / 2) * 0.35;
      const dy   = (e.clientY - rect.top  - rect.height / 2) * 0.35;
      btn.style.transform  = `translate(${dx}px, ${dy}px) scale(1.04)`;
      btn.style.transition = 'transform 0.1s ease';
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform  = '';
      btn.style.transition = 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1)';
    });
  });


  // ============================================
  // 3D TEXT DEPTH — hero headline (desktop only)
  // ============================================
  const hero   = document.querySelector('.hero');
  const heroH1 = document.querySelector('.hero h1');
  if (hero && heroH1) {
    hero.addEventListener('mousemove', e => {
      const rect = hero.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width  / 2) / rect.width;
      const dy = (e.clientY - rect.top  - rect.height / 2) / rect.height;
      const layers = [
        { dist: 1, alpha: 0.5 }, { dist: 2, alpha: 0.35 },
        { dist: 4, alpha: 0.2 }, { dist: 7, alpha: 0.12 }, { dist: 11, alpha: 0.06 },
      ];
      heroH1.style.textShadow = layers
        .map(l => `${-dx * l.dist}px ${-dy * l.dist}px 0px rgba(249,115,22,${l.alpha})`)
        .join(', ');
    });
    hero.addEventListener('mouseleave', () => { heroH1.style.textShadow = ''; });
  }


  // ============================================
  // 3D SECTION TRANSITIONS (desktop only)
  // ============================================
  document.querySelectorAll('.section').forEach(section => {
    const inner = section.querySelector('.container');
    if (!inner) return;
    section.classList.add('section-3d');
    const wrapper = document.createElement('div');
    wrapper.className = 'section-3d-inner';
    while (inner.firstChild) wrapper.appendChild(inner.firstChild);
    inner.appendChild(wrapper);

    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { wrapper.classList.add('in-view'); obs.unobserve(section); }
      });
    }, { threshold: 0.08 });
    obs.observe(section);
  });


  // ============================================
  // SCROLL-DRIVEN CARD STACK (desktop only)
  // ============================================
  const featureCards = document.querySelectorAll('.feature-card');
  featureCards.forEach((card, i) => {
    card.classList.add('card-stack-item');
    card.style.transitionDelay = `${i * 0.1}s`;
  });

  const featSection = document.getElementById('features');
  if (featSection) {
    const stackObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          featureCards.forEach(card => card.classList.add('stack-visible'));
          stackObs.unobserve(featSection);
        }
      });
    }, { threshold: 0.15 });
    stackObs.observe(featSection);
  }


  // ============================================
  // SECTION ENTRY EXPLOSIONS (desktop only)
  // ============================================
  const explodeTargets = document.querySelectorAll(
    '.section-label, .section-header h2, .solution-content h2, .cta-container h2, .hero-badge'
  );
  explodeTargets.forEach((el, i) => {
    el.classList.add('explode-in');
    el.style.transitionDelay = `${i % 3 * 0.08}s`;
  });
  const explodeObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('exploded'); explodeObs.unobserve(entry.target); }
    });
  }, { threshold: 0.1 });
  explodeTargets.forEach(el => explodeObs.observe(el));


  // ============================================
  // SPOTLIGHT FOLLOW (desktop only)
  // ============================================
  document.querySelectorAll('.cta, .solution').forEach(sec => {
    sec.classList.add('spotlight-section');
    const cone = document.createElement('div');
    cone.className = 'spotlight-cone';
    cone.style.opacity = '0';
    cone.style.transition = 'left 0.12s ease, top 0.12s ease, opacity 0.4s ease';
    sec.appendChild(cone);
    sec.addEventListener('mousemove', e => {
      const rect = sec.getBoundingClientRect();
      cone.style.left    = (e.clientX - rect.left) + 'px';
      cone.style.top     = (e.clientY - rect.top)  + 'px';
      cone.style.opacity = '1';
    });
    sec.addEventListener('mouseleave', () => { cone.style.opacity = '0'; });
  });


  // ============================================
  // SECTION PARALLAX BACKGROUNDS (desktop only)
  // ============================================
  const parallaxSections = document.querySelectorAll('.problem, .features, .audience, .transformation');
  function updateParallaxBgs() {
    parallaxSections.forEach(sec => {
      const offset = sec.getBoundingClientRect().top * 0.18;
      sec.style.backgroundPosition = `center ${offset}px`;
    });
  }
  window.addEventListener('scroll', updateParallaxBgs, { passive: true });

})();
