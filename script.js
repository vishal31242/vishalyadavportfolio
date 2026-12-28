    /* ==========================================================================
       1. PAGE LOADER & DYNAMIC YEAR
       ========================================================================== */
    window.addEventListener('load', () => {
      const loader = document.getElementById('page-loader');
      if (loader) {
        setTimeout(() => loader.classList.add('hidden'), 450);
      }
    });
    document.getElementById('current-year').textContent = new Date().getFullYear();

    /* ==========================================================================
       2. TOAST NOTIFICATION HELPER (NO alert() USED)
       ========================================================================== */
    let toastTimer;
    function showToast(message) {
      const toast = document.getElementById('toast-notification');
      const msg = document.getElementById('toast-message');
      msg.textContent = message;
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 3600);
    }

    document.getElementById('resume-btn').addEventListener('click', () => {
      showToast('Resume file can be linked here (e.g., Vishal_Yadav_Resume.pdf).');
    });

    /* ==========================================================================
       3. TYPEWRITER EFFECT
       ========================================================================== */
    const roles = [
      'Full Stack Web Developer',
      'Software Engineer',
      'Python & Django Developer',
      'Frontend Enthusiast'
    ];
    let roleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    const typeEl = document.getElementById('typewriter');

    function typeLoop() {
      const current = roles[roleIdx];
      if (!isDeleting) {
        typeEl.textContent = current.substring(0, charIdx + 1);
        charIdx++;
        if (charIdx === current.length) {
          isDeleting = true;
          return setTimeout(typeLoop, 1700);
        }
      } else {
        typeEl.textContent = current.substring(0, charIdx - 1);
        charIdx--;
        if (charIdx === 0) {
          isDeleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
        }
      }
      setTimeout(typeLoop, isDeleting ? 45 : 85);
    }
    typeLoop();

    /* ==========================================================================
       4. LIGHTWEIGHT HERO PARTICLE CANVAS
       ========================================================================== */
    (function initParticles() {
      const canvas = document.getElementById('hero-particles');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      let width, height, particles;
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      function resize() {
        width = canvas.width = canvas.parentElement.offsetWidth;
        height = canvas.height = canvas.parentElement.offsetHeight;
      }

      function createParticles() {
        const count = Math.min(55, Math.floor((width * height) / 22000));
        particles = Array.from({ length: count }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.9 + 0.6,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          alpha: Math.random() * 0.5 + 0.2
        }));
      }

      function draw() {
        ctx.clearRect(0, 0, width, height);
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(253, 224, 71, ${p.alpha})`;
          ctx.fill();
        }
        if (!prefersReduced) requestAnimationFrame(draw);
      }

      resize();
      createParticles();
      draw();
      window.addEventListener('resize', () => {
        resize();
        createParticles();
      });
    })();

    /* ==========================================================================
       5. SCROLL PROGRESS, NAVBAR, ACTIVE LINK TRACKING & BACK-TO-TOP
       ========================================================================== */
    const progressBar = document.getElementById('scroll-progress');
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('back-to-top');
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-link-item');
    const mobileNavItems = document.querySelectorAll('.mobile-nav-link');

    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = `${(scrollTop / docHeight) * 100}%`;

      navbar.classList.toggle('scrolled', scrollTop > 40);
      backToTop.classList.toggle('show', scrollTop > 450);

      let currentId = 'home';
      sections.forEach(sec => {
        if (scrollTop >= sec.offsetTop - 160) {
          currentId = sec.id;
        }
      });

      navItems.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
      });
      mobileNavItems.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
      });
    }, { passive: true });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* ==========================================================================
       6. MOBILE DRAWER MENU
       ========================================================================== */
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('drawer-backdrop');

    function toggleDrawer(open) {
      drawer.classList.toggle('open', open);
      backdrop.classList.toggle('open', open);
    }
    document.getElementById('open-menu').addEventListener('click', () => toggleDrawer(true));
    document.getElementById('close-menu').addEventListener('click', () => toggleDrawer(false));
    backdrop.addEventListener('click', () => toggleDrawer(false));
    mobileNavItems.forEach(link => link.addEventListener('click', () => toggleDrawer(false)));

    /* ==========================================================================
       7. INTERSECTION OBSERVER SCROLL REVEALS
       ========================================================================== */
    const revealEls = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });

    revealEls.forEach(el => observer.observe(el));

    /* ==========================================================================
       8. SUBTLE 3D TILT EFFECT ON PROJECT CARDS
       ========================================================================== */
    const tiltCards = document.querySelectorAll('.tilt-card');
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (!isTouch) {
      tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const rotateX = ((y / rect.height) - 0.5) * -7;
          const rotateY = ((x / rect.width) - 0.5) * 7;
          card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
        });
      });
    }

    /* ==========================================================================
       9. CERTIFICATE MODAL POPULATION
       ========================================================================== */
    const certModal = document.getElementById('certModal');
    if (certModal) {
      certModal.addEventListener('show.bs.modal', (event) => {
        const btn = event.relatedTarget;
        document.getElementById('modal-cert-title').textContent = btn.getAttribute('data-cert-title');
        document.getElementById('modal-cert-issuer').textContent = btn.getAttribute('data-cert-issuer');
        document.getElementById('modal-cert-desc').textContent = btn.getAttribute('data-cert-desc');
      });
    }

    /* ==========================================================================
       10. CONTACT FORM VALIDATION (DJANGO-READY)
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const subject = document.getElementById('subject');
      const message = document.getElementById('message');

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      const checks = [
        [name.value.trim().length > 0, 'err-name'],
        [emailRegex.test(email.value.trim()), 'err-email'],
        [/^\d{10}$/.test(document.getElementById('phone').value), 'err-phone'],
        [subject.value.trim().length > 0, 'err-subject'],
        [message.value.trim().length >= 10, 'err-message']
      ];

      checks.forEach(([ok, errId]) => {
        document.getElementById(errId).classList.toggle('show', !ok);
        if (!ok) valid = false;
      });

      if (valid) {
        const key = '3d98470a-4e7a-4a17-849d-1c2ed62e89b9';
        if (key.startsWith('YOUR_')) { showToast('The contact form is not set up yet.'); return; }
        const data = new FormData(contactForm);
        data.append('access_key', key);
        data.set('phone', '+91 ' + data.get('phone'));
        data.append('from_name', 'Vishal Yadav Portfolio');
        const btn = contactForm.querySelector('[type="submit"]');
        btn.disabled = true;
        fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { Accept: 'application/json' }, body: data })
          .then((r) => r.json())
          .then((r) => {
            if (!r.success) throw new Error(r.message);
            showToast('Thank you! Your message has been sent.');
            contactForm.reset();
          })
          .catch(() => showToast('Sorry, your message was not sent. Please try again.'))
          .finally(() => { btn.disabled = false; });
      }
    });
  
;
document.getElementById('certModal').addEventListener('show.bs.modal',function(e){var c=e.relatedTarget&&e.relatedTarget.closest('.cert-card');if(c)document.getElementById('modal-cert-img').src=c.querySelector('img').src;});
