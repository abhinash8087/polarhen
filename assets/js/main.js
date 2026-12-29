// PolarHen IT Studio Static Website Interactions (Vanilla JS)
(function () {
  // Mobile menu toggle
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
  }

  // Portfolio product category filter
  const tabButtons = document.querySelectorAll('.tab-btn[data-filter]');
  const appCards = document.querySelectorAll('.app-card[data-category]');
  if (tabButtons.length && appCards.length) {
    tabButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        tabButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        appCards.forEach((card) => {
          const cat = card.getAttribute('data-category');
          const visible = filter === 'all' || cat === filter;
          card.classList.toggle('hidden', !visible);
        });
      });
    });
  }

  // Contact form handler (static mailto draft + confirmation banner)
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('c-name')?.value || '').trim();
      const email = (document.getElementById('c-email')?.value || '').trim();
      const topic = (document.getElementById('c-topic')?.value || 'General').trim();
      const message = (document.getElementById('c-message')?.value || '').trim();

      const subject = encodeURIComponent(`[PolarHen ${topic}] Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      formStatus.textContent =
        'Prepared your email draft for wearefromhyd@gmail.com. Thank you for contacting PolarHen!';
      formStatus.classList.remove('hidden');
      window.location.href = `mailto:wearefromhyd@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  // Copy support email button
  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email') || 'wearefromhyd@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        const orig = copyBtn.textContent;
        copyBtn.textContent = 'Copied wearefromhyd@gmail.com';
        setTimeout(() => {
          copyBtn.textContent = orig;
        }, 2000);
      } catch (_) {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // Dynamic footer year
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
