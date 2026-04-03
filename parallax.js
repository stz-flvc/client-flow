/**
 * ClientFlow — 3D Parallax Engine
 * Scroll-driven depth layers using rAF + CSS transforms.
 * No dependencies. Respects prefers-reduced-motion.
 */
(function () {
  'use strict';

  /* ---------- Skip if reduced motion or touch-only mobile ---------- */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isSmallScreen  = window.innerWidth <= 768;
  if (prefersReduced || isSmallScreen) return;

  /* ---------- State ---------- */
  let scrollY      = 0;
  let targetY      = 0;
  let rafId        = null;
  let ticking      = false;

  /* ---------- Elements ---------- */
  const hero          = document.querySelector('.hero');
  const shapes        = document.querySelectorAll('.pshape[data-depth]');
  const mockupWrapper = document.querySelector('.hero-mockup-wrapper');
  const sections      = document.querySelectorAll('.section');

  /* ---------- Listen for scroll ---------- */
  window.addEventListener('scroll', () => {
    targetY = window.scrollY;
    if (!ticking) {
      ticking = true;
      rafId = requestAnimationFrame(onFrame);
    }
  }, { passive: true });

  /* ---------- Main animation frame ---------- */
  function onFrame() {
    ticking = false;

    /* Lerp for smoothness */
    scrollY += (targetY - scrollY) * 0.10;

    moveFloatingShapes();
    tiltDashboard();
    depthSections();

    if (Math.abs(targetY - scrollY) > 0.5) {
      ticking = true;
      rafId = requestAnimationFrame(onFrame);
    }
  }

  /* ---------- 1. Floating shapes in hero ---------- */
  function moveFloatingShapes() {
    if (!hero) return;
    const heroH = hero.offsetHeight;

    /* Only animate while hero is in view */
    const progress = Math.min(scrollY / heroH, 1);

    shapes.forEach(shape => {
      const depth = parseFloat(shape.dataset.depth) || 0.2;
      const dy    = scrollY * depth * -1;          /* further = slower */
      const dz    = depth * 60 * progress;         /* mild Z push as you scroll */
      const scale = 1 - depth * 0.15 * progress;  /* slight shrink creates depth */

      shape.style.transform =
        `translate3d(0, ${dy}px, 0) scale(${scale})`;
    });
  }

  /* ---------- 2. Dashboard card 3D tilt on scroll ---------- */
  function tiltDashboard() {
    if (!mockupWrapper || !hero) return;
    const heroH    = hero.offsetHeight;
    const progress = Math.min(scrollY / heroH, 1); /* 0 → 1 as hero exits */

    /* Tilt back gently as user scrolls, then fade perspective */
    const rotateX  = progress * -12;   /* up to -12deg tilt */
    const translateZ = progress * -30; /* push back into screen */
    const opacity  = 1 - progress * 0.35;

    mockupWrapper.style.transform =
      `perspective(1000px) rotateX(${rotateX}deg) translateZ(${translateZ}px)`;
    mockupWrapper.style.opacity = opacity;
  }

  /* ---------- 3. Subtle background depth on all sections ---------- */
  function depthSections() {
    if (!sections.length) return;

    sections.forEach(section => {
      const rect     = section.getBoundingClientRect();
      const vh       = window.innerHeight;

      /* Only animate when section is near viewport */
      if (rect.bottom < -vh || rect.top > vh * 2) return;

      /* How far section centre is from viewport centre */
      const sectionMid = rect.top + rect.height / 2;
      const offset     = (vh / 2 - sectionMid) * 0.06;

      /* Move background at 60% of content speed for parallax feel */
      const bg = section.querySelector('.section-bg-parallax');
      if (bg) {
        bg.style.transform = `translateY(${offset * -0.4}px)`;
      }

      /* Subtle section content drift */
      const inner = section.querySelector('.container');
      if (inner) {
        inner.style.transform = `translateY(${offset * 0.08}px)`;
      }
    });
  }

  /* ---------- Cleanup on unload ---------- */
  window.addEventListener('beforeunload', () => {
    if (rafId) cancelAnimationFrame(rafId);
  });

})();
