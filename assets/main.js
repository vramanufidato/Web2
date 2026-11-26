(() => {
  'use strict';

  const doc = document;

  /* Header state on scroll -------------------------------------------------- */
  const header = doc.querySelector('.site-header');
  if (header) {
    const updateHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 6);
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  /* Current year ------------------------------------------------------------ */
  doc.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  /* Mobile menu ------------------------------------------------------------- */
  const menuToggle = doc.querySelector('.menu-toggle');
  const mobileMenu = doc.getElementById('mobile-menu');

  if (menuToggle && mobileMenu) {
    const setMenu = (open, returnFocus) => {
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      mobileMenu.hidden = !open;
      doc.body.classList.toggle('menu-open', open);

      if (open) {
        const firstLink = mobileMenu.querySelector('a');
        if (firstLink) firstLink.focus();
      } else if (returnFocus) {
        menuToggle.focus();
      }
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenu(!isOpen);
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });

    doc.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false, true);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 920 && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
      }
    });
  }

  /* Scroll reveal ----------------------------------------------------------- */
  const revealItems = Array.from(doc.querySelectorAll('.reveal'));

  if ('IntersectionObserver' in window && revealItems.length) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-in'));
  }

  /* Waveforms --------------------------------------------------------------- */
  doc.querySelectorAll('[data-wave]').forEach((wave, index) => {
    const count = parseInt(wave.dataset.wave, 10) || 28;
    let seed = 17 + index * 101;

    for (let i = 0; i < count; i += 1) {
      seed = (seed * 9301 + 49297) % 233280;
      const random = seed / 233280;
      const bar = doc.createElement('span');
      bar.style.setProperty('--h', (0.2 + random * 0.8).toFixed(3));
      bar.style.setProperty('--d', (i * 0.045).toFixed(2) + 's');
      wave.appendChild(bar);
    }
  });

  /* Inquiry form ------------------------------------------------------------ */
  const form = doc.getElementById('pilot-form');

  if (form) {
    const status = doc.getElementById('form-status');
    const success = doc.getElementById('form-success');
    const submitButton = form.querySelector('button[type="submit"]');
    const originalButton = submitButton ? submitButton.innerHTML : '';

    const clearStatus = () => {
      if (status) status.textContent = '';
    };

    form.querySelectorAll('input, select, textarea').forEach((field) => {
      field.addEventListener('input', clearStatus);
    });

    form.addEventListener('submit', async (event) => {
      // Let the browser run native validation first.
      if (!form.checkValidity()) return;

      // On a local file preview there is no Netlify handler; keep the native
      // behaviour out of the way and explain what happened.
      if (window.location.protocol === 'file:') {
        event.preventDefault();
        if (status) {
          status.textContent = 'Form preview only — submissions are handled once deployed to Netlify.';
        }
        return;
      }

      event.preventDefault();
      if (status) status.textContent = '';

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = 'Sending…';
      }

      try {
        const payload = new URLSearchParams(new FormData(form)).toString();
        const response = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: payload
        });

        if (!response.ok) throw new Error('Submission failed');

        form.reset();
        form.hidden = true;
        if (success) {
          success.hidden = false;
          success.focus();
        }
      } catch (error) {
        if (status) {
          status.textContent = 'That didn’t send. Please try again in a moment.';
        }
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.innerHTML = originalButton;
        }
      }
    });
  }
})();
