/**
 * PORTFOLIO APPLICATION LOGIC - AKHIL BISEN
 * Professional Full-Stack Software Engineer
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* -------------------------------------------------------------
   * 1. NAVIGATION & MOBILE DRAWER
   * ------------------------------------------------------------- */
  const hamburgerBtn = document.querySelector('.hamburger');
  const navDrawer = document.querySelector('.nav-list ul');
  const navLinks = document.querySelectorAll('.nav-list ul li a');
  const headerElem = document.querySelector('#header');

  if (hamburgerBtn && navDrawer) {
    const toggleMenu = () => {
      const isActive = hamburgerBtn.classList.toggle('active');
      navDrawer.classList.toggle('active');
      hamburgerBtn.setAttribute('aria-expanded', String(isActive));
      document.body.classList.toggle('nav-open', isActive);
    };

    hamburgerBtn.addEventListener('click', toggleMenu);

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (hamburgerBtn.classList.contains('active')) {
          toggleMenu();
        }
      });
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && hamburgerBtn.classList.contains('active')) {
        toggleMenu();
      }
    });
  }

  // Header background on scroll
  const handleScroll = () => {
    if (window.scrollY > 40) {
      headerElem.classList.add('scrolled');
    } else {
      headerElem.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* -------------------------------------------------------------
   * 2. ACTIVE NAVIGATION SPY
   * ------------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-list ul li a');

  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navItems.forEach((link) => {
            const href = link.getAttribute('href');
            if (href === `#${id}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    },
    { rootMargin: '-20% 0px -70% 0px' }
  );

  sections.forEach((sec) => spyObserver.observe(sec));

  /* -------------------------------------------------------------
   * 3. TECH STACK FILTERING
   * ------------------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.tech-filter-btn');
  const techCards = document.querySelectorAll('.tech-card');

  if (filterBtns.length > 0 && techCards.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.getAttribute('data-filter');

        techCards.forEach((card) => {
          const cardCat = card.getAttribute('data-category');
          if (category === 'all' || cardCat === category || (cardCat && cardCat.includes(category))) {
            card.classList.remove('hidden');
            card.style.display = 'flex';
          } else {
            card.classList.add('hidden');
            card.style.display = 'none';
          }
        });
      });
    });
  }

  /* -------------------------------------------------------------
   * 4. COPY TO CLIPBOARD INTERACTION (EMAIL & PHONE)
   * ------------------------------------------------------------- */
  const copyButtons = document.querySelectorAll('.copy-trigger');
  const toast = document.getElementById('toast-notification');

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('visible');
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => {
      toast.classList.remove('visible');
    }, 2800);
  }

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const textToCopy = btn.getAttribute('data-copy');
      if (!textToCopy) return;

      navigator.clipboard.writeText(textToCopy).then(
        () => {
          showToast(`COPIED TO CLIPBOARD: ${textToCopy}`);
          const originalText = btn.innerHTML;
          btn.classList.add('copied');
          setTimeout(() => {
            btn.classList.remove('copied');
          }, 2000);
        },
        () => {
          // Fallback
          showToast(`DIRECT ADDRESS: ${textToCopy}`);
        }
      );
    });
  });

  /* -------------------------------------------------------------
   * 5. CONTACT FORM INTERACTION
   * ------------------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.querySelector('#sender-name')?.value.trim();
      const email = contactForm.querySelector('#sender-email')?.value.trim();
      const subject = contactForm.querySelector('#sender-subject')?.value.trim() || 'Engineering Inquiry from Portfolio';
      const message = contactForm.querySelector('#sender-message')?.value.trim();

      if (!name || !email || !message) {
        if (formStatus) {
          formStatus.className = 'form-status error';
          formStatus.textContent = 'Please fill out all required fields (Name, Email, Message).';
        }
        return;
      }

      // Generate direct mailto link for fail-safe client communication
      const mailtoUrl = `mailto:bisenakhil2001@gmail.com?subject=${encodeURIComponent(
        `[Portfolio] ${subject} - from ${name}`
      )}&body=${encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
      )}`;

      if (formStatus) {
        formStatus.className = 'form-status success';
        formStatus.textContent = 'Preparing email dispatch... Opening your email client to send.';
      }

      setTimeout(() => {
        window.location.href = mailtoUrl;
        if (formStatus) {
          formStatus.textContent = 'Email client opened! You can also reach me directly at bisenakhil2001@gmail.com';
        }
      }, 600);
    });
  }

  /* -------------------------------------------------------------
   * 6. SYSTEM CLOCK / LIVE IST TIME
   * ------------------------------------------------------------- */
  const timeElem = document.getElementById('live-time-ist');
  function updateLiveTime() {
    if (!timeElem) return;
    const now = new Date();
    // India Standard Time (UTC+5:30)
    const options = {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    };
    timeElem.textContent = `${now.toLocaleTimeString('en-US', options)} IST`;
  }
  updateLiveTime();
  setInterval(updateLiveTime, 1000);

  /* -------------------------------------------------------------
   * 7. PROJECT TAB SWITCHING & EXPANSION
   * ------------------------------------------------------------- */
  const projectCards = document.querySelectorAll('.editorial-project-card');
  projectCards.forEach((card) => {
    const tabBtns = card.querySelectorAll('.card-tab-btn');
    const tabPanels = card.querySelectorAll('.card-tab-panel');

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab');
        tabBtns.forEach((b) => b.classList.remove('active'));
        tabPanels.forEach((p) => p.classList.remove('active'));

        btn.classList.add('active');
        const activePanel = card.querySelector(`.card-tab-panel[data-panel="${target}"]`);
        if (activePanel) activePanel.classList.add('active');
      });
    });
  });

  /* -------------------------------------------------------------
   * 8. SMOOTH ANCHOR SCROLL
   * ------------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetElem = document.querySelector(targetId);
      if (targetElem) {
        e.preventDefault();
        const headerOffset = 70;
        const elementPosition = targetElem.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
});
