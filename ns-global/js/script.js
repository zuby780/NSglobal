/* ============================================================
   NS GLOBAL CONSULTANCY — Enhanced Script v2
   Features: typing effect, parallax, counters, stagger
   animations, gallery filter, lightbox, smooth scrolling
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. NAVBAR scroll effect ── */
  const navbar = document.querySelector('.navbar');
  const scrollTopBtn = document.getElementById('scrollTop');

  const handleScroll = () => {
    const y = window.scrollY;
    navbar?.classList.toggle('scrolled', y > 60);
    scrollTopBtn?.classList.toggle('visible', y > 400);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ── 2. HAMBURGER / mobile menu ── */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu?.classList.toggle('open');
  });
  document.addEventListener('click', (e) => {
    if (!hamburger?.contains(e.target) && !mobileMenu?.contains(e.target)) {
      hamburger?.classList.remove('open');
      mobileMenu?.classList.remove('open');
    }
  });

  /* ── 3. ACTIVE nav link ── */
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });

  /* ── 4. SCROLL TO TOP ── */
  scrollTopBtn?.addEventListener('click', () =>
    window.scrollTo({ top: 0, behavior: 'smooth' })
  );

  /* ── 5. INTERSECTION OBSERVER for animations ── */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-up, .fade-left, .fade-right, .scale-in')
    .forEach(el => observer.observe(el));

  /* ── 6. COUNTER animation ── */
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target  = parseInt(el.dataset.count);
      const suffix  = el.dataset.suffix || '';
      const prefix  = el.dataset.prefix || '';
      const duration = 1800;
      const start = performance.now();
      const easeOut = t => 1 - Math.pow(1 - t, 3);

      const tick = (now) => {
        const elapsed = Math.min((now - start) / duration, 1);
        const value = Math.floor(easeOut(elapsed) * target);
        el.textContent = prefix + value + suffix;
        if (elapsed < 1) requestAnimationFrame(tick);
        else el.textContent = prefix + target + suffix;
      };
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

  /* ── 7. TYPING EFFECT (hero headline) ── */
  const typingEl = document.getElementById('typingText');
  if (typingEl) {
    const phrases = [
      'Global Education',
      'Better Opportunities',
      'Your Dream University',
      'International Success'
    ];
    let phraseIdx = 0, charIdx = 0, deleting = false;
    const typeSpeed = 85, deleteSpeed = 45, pauseMs = 2200;

    const type = () => {
      const current = phrases[phraseIdx];
      if (!deleting) {
        typingEl.textContent = current.slice(0, ++charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(type, pauseMs);
          return;
        }
      } else {
        typingEl.textContent = current.slice(0, --charIdx);
        if (charIdx === 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
        }
      }
      setTimeout(type, deleting ? deleteSpeed : typeSpeed);
    };
    setTimeout(type, 1000);
  }

  /* ── 8. PARALLAX on hero background ── */
  const heroBgImg = document.querySelector('.hero-bg-img');
  if (heroBgImg) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      heroBgImg.style.transform = `translateY(${y * 0.22}px) scale(1.06)`;
    }, { passive: true });
  }

  /* ── 9. GALLERY filter ── */
  const galBtns  = document.querySelectorAll('.gal-btn');
  const galItems = document.querySelectorAll('.gallery-item');

  galBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      galBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      galItems.forEach(item => {
        const show = filter === 'all' || item.dataset.cat === filter;
        item.style.opacity    = show ? '1' : '0';
        item.style.transform  = show ? 'scale(1)' : 'scale(0.95)';
        item.style.display    = show ? 'block' : 'none';
        // tiny re-appear
        if (show) {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.95)';
          requestAnimationFrame(() => {
            item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          });
        }
      });
    });
  });

  /* ── 10. LIGHTBOX ── */
  const lightbox = document.getElementById('lightbox');
  const lbImg    = document.getElementById('lbImg');

  document.querySelectorAll('.gallery-item img').forEach(img => {
    img.addEventListener('click', () => {
      if (!lightbox || !lbImg) return;
      lbImg.src = img.src;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });
  const closeLightbox = () => {
    lightbox?.classList.remove('open');
    document.body.style.overflow = '';
  };
  document.getElementById('lbClose')?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

  /* ── 11. CONTACT form ── */
  const form = document.getElementById('contactForm');
  form?.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    if (btn) { btn.textContent = 'Sending…'; btn.disabled = true; }
    setTimeout(() => {
      form.style.display = 'none';
      const success = document.getElementById('formSuccess');
      if (success) success.style.display = 'block';
    }, 1400);
  });

  /* ── 12. Stagger delay for grid children ── */
  document.querySelectorAll('.stagger').forEach(grid => {
    [...grid.children].forEach((child, i) => {
      child.style.transitionDelay = `${i * 0.1}s`;
    });
  });

  /* ── 13. Smooth reveal for nav logo image (if exists) ── */
  const logoImgs = document.querySelectorAll('.nav-logo img, .footer-logo img');
  logoImgs.forEach(img => {
    img.style.display = 'block';
    img.addEventListener('error', () => { img.style.display = 'none'; });
  });

});
