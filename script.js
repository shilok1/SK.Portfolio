/* =============================================
   SHILOK KUMAR PORTFOLIO — SCRIPT.JS
   GSAP + ScrollTrigger | Custom Cursor | Typed
   ============================================= */

/* ---- Wait for DOM ---- */
document.addEventListener('DOMContentLoaded', () => {

  /* ============================================
     1. GSAP SETUP
     ============================================ */
  gsap.registerPlugin(ScrollTrigger);

  /* ============================================
     2. CUSTOM CURSOR
     ============================================ */
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');

  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;

  if (dot && ring) {
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      gsap.to(dot, {
        x: mouseX, y: mouseY,
        duration: 0.1,
        ease: 'power2.out'
      });
    });

    /* Smooth ring follow */
    (function animateRing() {
      // ringX += (mouseX - ringX) * 0.12;
      // ringY += (mouseY - ringY) * 0.12;
      // ring.style.left = ringX + 'px';
      // ring.style.top  = ringY + 'px';
      requestAnimationFrame(animateRing);
    })();

    /* Cursor hover state */
    const hoverTargets = document.querySelectorAll(
      'a, button, .skill-card, .project-card, .stat-card, input, textarea, .social-btn'
    );

    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
      el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
    });

    /* Hide on leave / show on enter */
    document.addEventListener('mouseleave', () => {
      dot.style.opacity  = '0';
      ring.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
      dot.style.opacity  = '1';
      ring.style.opacity = '1';
    });
  }

  /* ============================================
     3. NAVBAR — Scroll + Active Highlight
     ============================================ */
  const navbar    = document.getElementById('navbar');
  const navLinks  = document.querySelectorAll('.nav-link');
  const sections  = document.querySelectorAll('section[id]');
  const hamburger = document.getElementById('hamburger');
  const navMenu   = document.getElementById('navLinks');

  /* Scrolled class */
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    updateActiveLink();
  });

  /* Active link on scroll */
  function updateActiveLink() {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 100;
      if (window.scrollY >= top) current = sec.id;
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }

  /* Hamburger toggle */
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const bars = hamburger.querySelectorAll('span');
      if (navMenu.classList.contains('open')) {
        bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        bars[1].style.opacity   = '0';
        bars[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        bars.forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
      }
    });

    /* Close menu on nav-link click */
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        const bars = hamburger.querySelectorAll('span');
        bars.forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
      });
    });
  }

  /* ============================================
     4. HERO — GSAP STAGGER ANIMATION
     ============================================ */
  const heroTl = gsap.timeline({ delay: 0.2 });

  /* Reveal name lines */
  heroTl.to('.reveal-line', {
    y: 0,
    duration: 0.9,
    ease: 'power4.out',
    stagger: 0.15
  });

  /* Fade in eyebrow */
  heroTl.to('.hero-eyebrow', {
    opacity: 1, y: 0,
    duration: 0.6,
    ease: 'power3.out'
  }, '-=0.7');

  /* Fade in role */
  heroTl.to('.hero-role', {
    opacity: 1,
    duration: 0.5,
    ease: 'power2.out'
  }, '-=0.4');

  /* Fade in description */
  heroTl.to('.hero-desc', {
    opacity: 1, y: 0,
    duration: 0.6,
    ease: 'power3.out'
  }, '-=0.3');

  /* Fade in CTA */
  heroTl.to('.hero-cta', {
    opacity: 1, y: 0,
    duration: 0.5,
    ease: 'power3.out'
  }, '-=0.3');

  /* Fade in scroll hint */
  heroTl.to('.hero-scroll-hint', {
    opacity: 1,
    duration: 0.5,
    ease: 'power2.out'
  }, '-=0.1');

  /* Fade in hero right (illustration) */
  heroTl.to('.hero-right', {
    opacity: 1,
    x: 0,
    duration: 1,
    ease: 'power3.out'
  }, '-=1.2');

  /* ============================================
     5. TYPED TEXT EFFECT
     ============================================ */
  const typedEl   = document.querySelector('.typed-text');
  const phrases   = [
    'Full Stack Developer',
    'PHP & MySQL Developer',
    'UI/UX Enthusiast',
    'Web App Builder'
  ];

  let phraseIdx = 0;
  let charIdx   = 0;
  let isDeleting = false;
  let typingSpeed = 90;

  function type() {
    const phrase = phrases[phraseIdx];

    if (!isDeleting) {
      typedEl.textContent = phrase.substring(0, charIdx + 1);
      charIdx++;
      if (charIdx === phrase.length) {
        isDeleting = true;
        typingSpeed = 2200; /* Pause before deleting */
      } else {
        typingSpeed = 90;
      }
    } else {
      typedEl.textContent = phrase.substring(0, charIdx - 1);
      charIdx--;
      typingSpeed = 50;
      if (charIdx === 0) {
        isDeleting = false;
        phraseIdx  = (phraseIdx + 1) % phrases.length;
        typingSpeed = 400;
      }
    }

    setTimeout(type, typingSpeed);
  }

  /* Start typing after hero animation */
  setTimeout(type, 1200);

  /* ============================================
     6. SCROLL REVEAL — GSAP ScrollTrigger
     ============================================ */
  /* Generic .reveal-up elements */
  gsap.utils.toArray('.reveal-up').forEach(el => {
    gsap.to(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none'
      },
      opacity: 1,
      y: 0,
      duration: 0.75,
      ease: 'power3.out'
    });
  });

  /* About section — stagger children */
  ScrollTrigger.create({
    trigger: '#about',
    start: 'top 80%',
    onEnter: () => {
      gsap.to('#about .reveal-up', {
        opacity: 1, y: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.15
      });
    }
  });

  /* Stat cards stagger */
  ScrollTrigger.create({
    trigger: '.about-stats',
    start: 'top 85%',
    onEnter: () => {
      gsap.to('.stat-card', {
        opacity: 1, y: 0,
        scale: 1,
        duration: 0.5,
        ease: 'back.out(1.4)',
        stagger: 0.1
      });
    }
  });

  /* Stat cards starting state */
  gsap.set('.stat-card', { opacity: 0, y: 20, scale: 0.95 });

  /* Skills stagger */
  ScrollTrigger.create({
    trigger: '#skills',
    start: 'top 75%',
    onEnter: () => {
      gsap.to('.skill-card', {
        opacity: 1, y: 0,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.1,
        onComplete: animateSkillBars
      });
    }
  });

  gsap.set('.skill-card', { opacity: 0, y: 40 });

  /* Animate skill progress bars */
  function animateSkillBars() {
    document.querySelectorAll('.skill-bar').forEach(bar => {
      const target = bar.getAttribute('data-width');
      gsap.to(bar, {
        width: target + '%',
        duration: 1.2,
        ease: 'power2.out',
        delay: 0.1
      });
    });
  }

  /* Projects stagger */
  ScrollTrigger.create({
    trigger: '#projects',
    start: 'top 75%',
    onEnter: () => {
      gsap.to('.project-card', {
        opacity: 1, y: 0,
        duration: 0.65,
        ease: 'power3.out',
        stagger: 0.12
      });
    }
  });

  gsap.set('.project-card', { opacity: 0, y: 50 });

  /* Contact section */
  ScrollTrigger.create({
    trigger: '#contact',
    start: 'top 80%',
    onEnter: () => {
      gsap.to('#contact .reveal-up', {
        opacity: 1, y: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.15
      });
    }
  });

  /* ============================================
     7. SUBTLE PARALLAX — Hero grid
     ============================================ */
  gsap.to('.hero-grid', {
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1
    },
    y: -60,
    ease: 'none'
  });

  gsap.to('.hero-bg-gradient', {
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1.5
    },
    y: -40,
    ease: 'none'
  });

  /* ============================================
     8. CONTACT FORM — Submit Handler
     ============================================ */
  const form = document.getElementById('contactForm');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const origText = btn.innerHTML;

      btn.innerHTML = 'Sending… ✓';
      btn.style.opacity = '0.7';
      btn.disabled = true;

      setTimeout(() => {
        btn.innerHTML = 'Message Sent! 🎉';
        btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        btn.style.boxShadow  = '0 0 24px rgba(16, 185, 129, 0.4)';
        form.reset();

        setTimeout(() => {
          btn.innerHTML = origText;
          btn.style.background = '';
          btn.style.boxShadow  = '';
          btn.style.opacity    = '1';
          btn.disabled = false;
        }, 3000);
      }, 1200);
    });
  }

  /* ============================================
     9. NAV LINKS — Smooth Click Scroll
     ============================================ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        gsap.to(window, {
          duration: 1.0,
          scrollTo: { y: target, offsetY: 70 },
          ease: 'power3.inOut'
        });
      }
    });
  });

  /* ScrollTo plugin fallback — native if GSAP plugin not loaded */
  if (!gsap.plugins || !gsap.plugins.scrollTo) {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  /* ============================================
     10. SECTION DIVIDER LINES — Fade on scroll
     ============================================ */
  gsap.utils.toArray('.label-line').forEach(line => {
    gsap.from(line, {
      scrollTrigger: {
        trigger: line,
        start: 'top 90%'
      },
      scaleX: 0,
      transformOrigin: 'left',
      duration: 0.8,
      ease: 'power3.out'
    });
  });

  /* ============================================
     11. FOOTER — Subtle fade
     ============================================ */
  gsap.from('.footer', {
    scrollTrigger: {
      trigger: '.footer',
      start: 'top 95%'
    },
    opacity: 0,
    y: 20,
    duration: 0.6,
    ease: 'power2.out'
  });

  /* ============================================
     12. PAGE LOAD — Body fade-in
     ============================================ */
  gsap.from('body', {
    opacity: 0,
    duration: 0.4,
    ease: 'power2.out'
  });

  /* ============================================
     13. SKILL CARDS — Hover tilt (desktop)
     ============================================ */
  if (window.innerWidth > 768) {
    document.querySelectorAll('.skill-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect   = card.getBoundingClientRect();
        const centerX = rect.left + rect.width  / 2;
        const centerY = rect.top  + rect.height / 2;
        const rotateX = ((e.clientY - centerY) / (rect.height / 2)) * -5;
        const rotateY = ((e.clientX - centerX) / (rect.width  / 2)) *  5;

        gsap.to(card, {
          rotateX, rotateY,
          transformPerspective: 600,
          duration: 0.4,
          ease: 'power2.out'
        });
      });

      card.addEventListener('mouseleave', () => {
        gsap.to(card, {
          rotateX: 0, rotateY: 0,
          duration: 0.5,
          ease: 'power3.out'
        });
      });
    });
  }

});
