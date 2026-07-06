document.addEventListener('DOMContentLoaded', () => {
  // --- PAGE LOADER ---
  const loader = document.getElementById('page-loader');
  if (loader) {
    loader.classList.add('fade-out');
    setTimeout(() => { loader.style.display = 'none'; }, 400);
  }

  // --- STICKY NAVBAR ---
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });
  }

  // --- MOBILE MENU ---
  const navToggle = document.querySelector('.nav-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileClose = document.querySelector('.mobile-menu-close');

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      mobileMenu.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  }
  if (mobileClose && mobileMenu) {
    mobileClose.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  // --- GSAP ANIMATIONS & COUNTERS ---
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Animate elements with data-anim attribute
    document.querySelectorAll('[data-anim]').forEach(el => {
      const delay = el.getAttribute('data-delay') ? parseInt(el.getAttribute('data-delay')) / 1000 * 0.7 : 0;
      const anim = el.getAttribute('data-anim') || 'fade-up';
      let fromVars = { opacity: 0 };
      if (anim === 'fade-up') fromVars.y = 40;
      else if (anim === 'fade-left') fromVars.x = -40;
      else if (anim === 'fade-right') fromVars.x = 40;
      else if (anim === 'fade-scale') { fromVars.scale = 0.95; fromVars.y = 20; }

      gsap.fromTo(el, fromVars, {
        opacity: 1, x: 0, y: 0, scale: 1,
        duration: 0.35, delay,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none none' }
      });
    });

    // Hero background parallax
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
      gsap.to(heroBg, {
        yPercent: 30, ease: 'none',
        scrollTrigger: { trigger: '.hero-section', start: 'top top', end: 'bottom top', scrub: true }
      });
    }

    // Hero content subtle parallax
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
      gsap.to(heroContent, {
        y: 60, opacity: 0.3, ease: 'none',
        scrollTrigger: { trigger: '.hero-section', start: 'top top', end: '60% top', scrub: 1 }
      });
    }

    // Floating shapes
    gsap.utils.toArray('.floating-shape').forEach((shape, i) => {
      gsap.to(shape, {
        x: i % 2 === 0 ? 20 : -20,
        y: i % 2 === 0 ? -15 : 15,
        duration: 7 + i,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true
      });
    });

    // Hero widgets float
    if (document.querySelector('.hero-widgets')) {
      gsap.to('.hero-widgets', { y: -12, duration: 7, ease: 'sine.inOut', repeat: -1, yoyo: true });
    }

    // Stat counters (ticker)
    const counters = document.querySelectorAll('.stat-counter');
    if (counters.length > 0) {
      ScrollTrigger.create({
        trigger: '.h-status-bar', start: 'top 95%', once: true,
        onEnter: () => {
          counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const suffix = counter.getAttribute('data-suffix') || '';
            let obj = { val: 0 };
            gsap.to(obj, {
              val: target, duration: 2.5, ease: 'power2.out',
              onUpdate: () => { counter.innerHTML = Math.floor(obj.val).toLocaleString() + suffix; }
            });
          });
        }
      });
    }

    // Staggered card reveals
    const cardSelectors = [
      '.services-grid .service-card',
      '.news-grid .news-card',
      '.steps-container .step-box',
      '.testimonials-grid .testimonial-card',
      '.departments-section .dept-logo-item',
      '.about-spotlights .spotlight-card',
      '.feature-grid .feature-card',
      '.downloads-grid .download-card',
      '.kpi-grid .kpi-card',
      '.stats-grid .stat-item',
      '.office-grid .office-card',
      '.contact-stats .stat-card',
    ];

    cardSelectors.forEach(selector => {
      const cards = document.querySelectorAll(selector);
      if (cards.length > 0) {
        gsap.fromTo(cards,
          { opacity: 0, y: 30, scale: 0.96 },
          {
            opacity: 1, y: 0, scale: 1,
            duration: 0.4, stagger: 0.05, ease: 'power3.out',
            scrollTrigger: {
              trigger: cards[0].closest('section') || cards[0].parentElement,
              start: 'top 85%', toggleActions: 'play none none none'
            }
          }
        );
      }
    });

    // Section header word-by-word reveal
    document.querySelectorAll('.section-header').forEach(header => {
      const h2 = header.querySelector('h2');
      const p = header.querySelector('p');
      if (h2) gsap.fromTo(h2, { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out', scrollTrigger: { trigger: header, start: 'top 88%', toggleActions: 'play none none none' } });
      if (p) gsap.fromTo(p, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.4, delay: 0.1, ease: 'power3.out', scrollTrigger: { trigger: header, start: 'top 88%', toggleActions: 'play none none none' } });
    });

    // Image parallax on media sections
    document.querySelectorAll('.about-media-image').forEach(el => {
      gsap.to(el, {
        yPercent: -6, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1.5 }
      });
    });

    // Timeline items slide in
    document.querySelectorAll('.about .glass-panel, [data-anim] + div > div').forEach((item, i) => {
      if (!item.hasAttribute('data-anim')) {
        gsap.fromTo(item,
          { opacity: 0, x: -30 },
          { opacity: 1, x: 0, duration: 0.4, delay: i * 0.05, ease: 'power3.out',
            scrollTrigger: { trigger: item, start: 'top 87%', toggleActions: 'play none none none' }
          }
        );
      }
    });

    // Safety fallback: ensure animated elements are visible after timeout
    setTimeout(() => {
      document.querySelectorAll('[data-anim]').forEach(el => {
        if (gsap.getProperty(el, 'opacity') === 0) {
          gsap.set(el, { opacity: 1, x: 0, y: 0, scale: 1 });
        }
      });
    }, 2500);
  } else {
    // GSAP fallback
    document.querySelectorAll('[data-anim="fade-up"]').forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
      el.style.transition = 'all 0.5s ease';
    });
  }

  // --- FAQ ACCORDION ---
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const faqItem = btn.parentElement;
      const answer = faqItem.querySelector('.faq-answer');
      document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== faqItem && item.classList.contains('active')) {
          item.classList.remove('active');
          item.querySelector('.faq-answer').style.maxHeight = '0';
        }
      });
      faqItem.classList.toggle('active');
      answer.style.maxHeight = faqItem.classList.contains('active') ? answer.scrollHeight + 'px' : '0';
    });
  });

  // --- TOAST NOTIFICATIONS ---
  let toastContainer = document.querySelector('.toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  window.showToast = function(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icons = {
      success: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>',
      error:   '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>',
      info:    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>'
    };
    toast.innerHTML = `${icons[type] || icons.info} <span>${message}</span>`;
    toastContainer.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 400); }, 3000);
  };

  document.querySelectorAll('a[href="#"]').forEach(btn => {
    btn.addEventListener('click', e => { e.preventDefault(); window.showToast('This feature is coming soon!', 'info'); });
  });

  // --- PAGE TRANSITIONS ---
  const overlay = document.createElement('div');
  overlay.className = 'page-transition-overlay';
  document.body.appendChild(overlay);

  document.querySelectorAll('a').forEach(link => {
    const href = link.getAttribute('href');
    // Skip links that are dashboard SPA nav items (they use data-target for tab switching)
    // Skip hash-only links and links with data-target attributes
    if (href && !href.startsWith('#') && !link.hasAttribute('data-target') && link.getAttribute('target') !== '_blank') {
      // For file:// protocol, hostname is empty, so check pathname instead
      const isSameOrigin = link.hostname === window.location.hostname || 
        (window.location.protocol === 'file:' && link.protocol === 'file:');
      if (isSameOrigin) {
        link.addEventListener('click', e => {
          e.preventDefault();
          overlay.classList.add('active');
          setTimeout(() => { window.location.href = link.href; }, 150);
        });
      }
    }
  });

  window.addEventListener('pageshow', () => overlay.classList.remove('active'));

  // --- TRACKING PAGE RESULT ---
  window.showResult = function() {
    const area = document.getElementById('result-area');
    if (!area) return;
    area.classList.add('active');
    if (typeof gsap !== 'undefined') {
      gsap.fromTo(area, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' });
    }
  };

  // --- FORM VALIDATION ANIMATIONS ---
  document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', e => {
      if (form.hasAttribute('data-custom-validation')) return;
      let hasError = false;
      form.querySelectorAll('input[required], select[required]').forEach(input => {
        if (!input.value.trim()) {
          hasError = true;
          input.classList.remove('input-error');
          void input.offsetWidth;
          input.classList.add('input-error');
        } else {
          input.classList.remove('input-error');
        }
      });
      if (hasError) {
        e.preventDefault();
        window.showToast('Please fill out all required fields.', 'error');
      } else if (!form.action || form.action.includes('#')) {
        e.preventDefault();
        window.showToast('Form submitted successfully!', 'success');
      }
    });
  });

  // ==========================================================================
  // ADVANCED ANIMATION SYSTEM
  // ==========================================================================

  // --- SCROLL PROGRESS BAR ---
  const progressBar = document.createElement('div');
  progressBar.id = 'scroll-progress';
  document.body.prepend(progressBar);

  window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    progressBar.style.width = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 + '%' : '0%';
  }, { passive: true });

  // --- 3D CARD TILT ON MOUSE MOVE ---
  const tiltCards = document.querySelectorAll(
    '.service-card, .news-card, .glass-panel, .feature-card, .spotlight-card, .kpi-card, .step-box'
  );

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotX = ((y - cy) / cy) * -5;
      const rotY = ((x - cx) / cx) * 5;
      card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
      card.style.transition = 'transform 0.05s ease';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
    });
  });

  // --- MAGNETIC BUTTON EFFECT ---
  document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px) translateY(-2px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });

  // --- FLOATING PARTICLES IN HERO SECTION ---
  const heroSection = document.querySelector('.hero-section');
  if (heroSection) {
    const field = document.createElement('div');
    field.className = 'particle-field';
    heroSection.appendChild(field);
    const colors = ['rgba(99,102,241,0.7)', 'rgba(52,211,153,0.6)', 'rgba(59,130,246,0.5)', 'rgba(245,158,11,0.4)'];
    for (let i = 0; i < 22; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      const size = Math.random() * 4 + 2;
      p.style.cssText = `
        width:${size}px; height:${size}px;
        left:${Math.random() * 100}%;
        top:${Math.random() * 100}%;
        background:${colors[Math.floor(Math.random() * colors.length)]};
        --dur:${5 + Math.random() * 9}s;
        --delay:${-Math.random() * 8}s;
        --tx:${(Math.random() - 0.5) * 90}px;
        --ty:${(Math.random() - 0.5) * 70}px;
        --tx2:${(Math.random() - 0.5) * 60}px;
        --ty2:${(Math.random() - 0.5) * 45}px;
      `;
      field.appendChild(p);
    }
  }

  // --- AMBIENT CURSOR GLOW ---
  const cursorGlow = document.createElement('div');
  cursorGlow.style.cssText = `
    position:fixed; width:320px; height:320px; border-radius:50%;
    background:radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%);
    pointer-events:none; z-index:0;
    transform:translate(-50%,-50%); top:-300px; left:-300px;
    transition: opacity 0.3s ease;
  `;
  document.body.appendChild(cursorGlow);
  document.addEventListener('mousemove', e => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
  }, { passive: true });

  // --- SMOOTH IMAGE REVEAL ON SCROLL ---
  const imgRevealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'scale(1) translateY(0)';
        imgRevealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.about-media-image img, .video-inner img, .contact-form img').forEach(img => {
    img.style.opacity = '0';
    img.style.transform = 'scale(0.96) translateY(15px)';
    img.style.transition = 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.4,0,0.2,1)';
    imgRevealObserver.observe(img);
  });

  // Wrap about-media images for hover effect
  document.querySelectorAll('.about-media-image, .video-inner').forEach(wrap => {
    if (!wrap.classList.contains('img-reveal-wrap')) {
      wrap.classList.add('img-reveal-wrap');
    }
  });

  // --- COUNTER ANIMATION FOR STAT NUMBERS ---
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        entry.target.dataset.counted = 'true';
        const text = entry.target.textContent;
        const match = text.match(/[\d.]+/);
        if (match) {
          const numVal = parseFloat(match[0]);
          const suffix = text.slice(text.indexOf(match[0]) + match[0].length);
          const decimals = numVal % 1 !== 0 ? 1 : 0;
          const startTime = performance.now();
          const duration = 1800;
          function updateCount(now) {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            entry.target.textContent = (numVal * eased).toFixed(decimals) + suffix;
            if (progress < 1) requestAnimationFrame(updateCount);
          }
          requestAnimationFrame(updateCount);
        }
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stat-item h3, .about .stat-card h3').forEach(el => statObserver.observe(el));

  // --- SHIMMER ON UNLOADED IMAGES ---
  document.querySelectorAll('img').forEach(img => {
    if (!img.complete) {
      img.closest('div')?.classList.add('img-shimmer');
      img.addEventListener('load', () => img.closest('div')?.classList.remove('img-shimmer'));
    }
  });
});
