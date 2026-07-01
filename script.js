/* ================================================================
   JOSEPHCUTZ BARBER - Main JavaScript
   All interactive functionality for the premium barber website
   ================================================================ */

// ===== LOADING SCREEN =====
document.addEventListener('DOMContentLoaded', () => {
  const loader = document.getElementById('loader');

  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = 'visible';
  }, 2200);

  /* ==============================================================
     YEAR (Footer copyright)
     ============================================================== */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ==============================================================
     MOBILE NAV TOGGLE
     ============================================================== */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  navToggle.addEventListener('click', () => {
    const isActive = navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', isActive);
    document.body.style.overflow = isActive ? 'hidden' : '';
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  /* ==============================================================
     STICKY HEADER / NAVIGATION
     ============================================================== */
  const header = document.getElementById('header');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  });

  /* ==============================================================
     BACK TO TOP BUTTON
     ============================================================== */
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 500);
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ==============================================================
     ANIMATED COUNTERS
     ============================================================== */
  function initCounters() {
    const counters = document.querySelectorAll('.about-stat-number');

    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-count'));
      const duration = 2000;
      const step = Math.max(1, Math.floor(target / (duration / 16)));
      let current = 0;

      const updateCounter = () => {
        current += step;
        if (current >= target) {
          counter.textContent = target.toLocaleString();
          return;
        }
        counter.textContent = current.toLocaleString();
        requestAnimationFrame(updateCounter);
      };

      updateCounter();
    });
  }

  /* ==============================================================
     SCROLL REVEAL (Intersection Observer)
     ============================================================== */
  function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  }

  /* ==============================================================
     COUNTER TRIGGER (only when about stats are visible)
     ============================================================== */
  function initCounterTrigger() {
    const statsSection = document.querySelector('.about-stats');
    if (!statsSection) return;

    let countersStarted = false;

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countersStarted) {
          countersStarted = true;
          initCounters();
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counterObserver.observe(statsSection);
  }

  /* ==============================================================
     LIGHTBOX (Gallery)
     ============================================================== */
  function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    const zoomButtons = document.querySelectorAll('.gallery-zoom');

    const galleryItems = document.querySelectorAll('.gallery-item');
    let currentIndex = 0;

    const galleryData = [
      { title: 'Executive Cut', subtitle: 'Precision Style' },
      { title: 'Skin Fade', subtitle: 'Flawless Blend' },
      { title: 'Beard Sculpt', subtitle: 'Master Craft' },
      { title: 'VIP Grooming', subtitle: 'Royal Treatment' },
      { title: 'Color Design', subtitle: 'Artistic Touch' },
      { title: 'Celebrity Style', subtitle: 'Red Carpet Ready' },
      { title: 'Executive Look', subtitle: 'Power Style' },
      { title: 'Modern Fade', subtitle: 'Contemporary Edge' }
    ];

    function openLightbox(index) {
      currentIndex = index;
      const data = galleryData[currentIndex];
      lightboxCaption.textContent = `${data.title} — ${data.subtitle}`;
      lightboxImage.innerHTML = `<i class="fas fa-cut"></i>`;
      lightbox.classList.add('active');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      lightbox.classList.remove('active');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    function prevImage() {
      currentIndex = (currentIndex - 1 + galleryData.length) % galleryData.length;
      const data = galleryData[currentIndex];
      lightboxCaption.textContent = `${data.title} — ${data.subtitle}`;
    }

    function nextImage() {
      currentIndex = (currentIndex + 1) % galleryData.length;
      const data = galleryData[currentIndex];
      lightboxCaption.textContent = `${data.title} — ${data.subtitle}`;
    }

    zoomButtons.forEach((btn, i) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openLightbox(i);
      });
    });

    galleryItems.forEach((item, i) => {
      item.addEventListener('click', () => openLightbox(i));
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', prevImage);
    lightboxNext.addEventListener('click', nextImage);

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'ArrowRight') nextImage();
    });

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  /* ==============================================================
     SMOOTH ANCHOR SCROLLING (fallback for older browsers)
     ============================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* ==============================================================
     PARALLAX & HERO MOUSE MOVE
     ============================================================== */
  const heroSection = document.querySelector('.hero');
  if (heroSection) {
    heroSection.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      const pattern = heroSection.querySelector('.hero-pattern');
      if (pattern) {
        pattern.style.transform = `translate(${x * 0.5}px, ${y * 0.5}px)`;
      }
    });
  }

  /* ==============================================================
     INIT ALL FEATURES
     ============================================================== */
  initScrollReveal();
  initCounterTrigger();
  initLightbox();

  /* ==============================================================
     SERVICE WORKER / OFFLINE (optional) - placeholder
     ============================================================== */
  // if ('serviceWorker' in navigator) {
  //   navigator.serviceWorker.register('/sw.js');
  // }
});
