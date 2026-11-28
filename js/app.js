/**
 * AKHIL BISEN — INTERACTIVE PORTFOLIO ENGINE
 * Inspired by modern physical-digital craftsmanship
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* -------------------------------------------------------------
   * 1. LIVE TIME (IST)
   * ------------------------------------------------------------- */
  const clockElems = document.querySelectorAll('.live-clock-ist');
  function updateTime() {
    const now = new Date();
    const options = {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    };
    const timeStr = now.toLocaleTimeString('en-US', options) + ' IST';
    clockElems.forEach(el => el.textContent = timeStr);
  }
  updateTime();
  setInterval(updateTime, 1000);

  /* -------------------------------------------------------------
   * 2. HERO 3D TILT EFFECT (MOUSE, TOUCH & GYRO SUPPORT)
   * ------------------------------------------------------------- */
  const tiltCard = document.getElementById('hero-tilt-card');
  if (tiltCard && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const heroSection = document.getElementById('top');
    let isInteracting = false;
    let tiltAnimTimeout = null;

    function applyTilt(clientX, clientY) {
      const rect = tiltCard.getBoundingClientRect();
      const x = clientX - rect.left - rect.width / 2;
      const y = clientY - rect.top - rect.height / 2;
      
      const rotX = -(y / (rect.height / 2)) * 7.5;
      const rotY = (x / (rect.width / 2)) * 7.5;
      
      tiltCard.style.animation = 'none';
      tiltCard.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
    }

    function resetTilt() {
      tiltCard.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.45, 0.64, 1)';
      tiltCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
      clearTimeout(tiltAnimTimeout);
      tiltAnimTimeout = setTimeout(() => {
        tiltCard.style.transition = 'transform 0.15s ease-out';
        if (!isInteracting) {
          tiltCard.style.animation = 'cardSubtleFloat 7s ease-in-out infinite alternate';
        }
      }, 500);
    }

    // Mouse tracking (Desktop)
    heroSection.addEventListener('mousemove', (e) => {
      isInteracting = true;
      applyTilt(e.clientX, e.clientY);
    });

    heroSection.addEventListener('mouseleave', () => {
      isInteracting = false;
      resetTilt();
    });

    // Touch tracking (Mobile & Tablet)
    tiltCard.addEventListener('touchstart', (e) => {
      isInteracting = true;
      if (e.touches && e.touches.length > 0) {
        applyTilt(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: true });

    tiltCard.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches.length > 0) {
        applyTilt(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: true });

    tiltCard.addEventListener('touchend', () => {
      isInteracting = false;
      resetTilt();
    }, { passive: true });

    // Gyroscope orientation (Mobile tilt)
    if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission !== 'function') {
      window.addEventListener('deviceorientation', (e) => {
        if (!isInteracting && e.gamma !== null && e.beta !== null) {
          const rotY = Math.max(-7.5, Math.min(7.5, (e.gamma / 25) * 7.5));
          const rotX = Math.max(-7.5, Math.min(7.5, ((e.beta - 40) / 25) * 7.5));
          tiltCard.style.animation = 'none';
          tiltCard.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
        }
      }, { passive: true });
    }

    // Interactive tap wobble on the Lanyard Badge itself
    const lanyardBadge = document.querySelector('.lanyard-badge');
    if (lanyardBadge) {
      lanyardBadge.addEventListener('click', () => {
        lanyardBadge.classList.add('wobble');
        setTimeout(() => lanyardBadge.classList.remove('wobble'), 600);
      });
    }

    // Initial ambient motion
    tiltCard.style.animation = 'cardSubtleFloat 7s ease-in-out infinite alternate';
  }

  /* -------------------------------------------------------------
   * 3. SELECTED WORK ACCORDION STRIPS & CASE STUDY MODAL
   * ------------------------------------------------------------- */
  const projectStrips = document.querySelectorAll('.acc-strip');
  const modalOverlay = document.getElementById('case-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalTitle = document.getElementById('modal-title');
  const modalSubtitle = document.getElementById('modal-subtitle');
  const modalTags = document.getElementById('modal-tags');
  const modalBody = document.getElementById('modal-body');
  const modalLink = document.getElementById('modal-live-link');

  // Case study database
  const caseStudies = {
    sajilo: {
      title: 'Sajilo Life Delivery & Logistics Admin Platform',
      domain: 'Production Enterprise · Logistics & FinTech',
      tags: ['React 19', 'TypeScript', 'Redux Toolkit', 'Tailwind v4', 'Headless UI', 'Chart.js', 'D3.js', 'eSewa / Khalti'],
      liveUrl: '',
      summary: `
        <h4>The Challenge</h4>
        <p>A multi-region logistics ecosystem handling hundreds of daily parcel dispatches requires sub-second administrative oversight, fault-tolerant financial settlement, and flexible shipping fare calculations that adapt to mountainous terrain, municipality boundaries, and merchant volume tiers.</p>
        
        <h4>Payments & Finance Architecture</h4>
        <p>Architected payment gateway configuration modules supporting eSewa and Khalti integrations. Built automated Cash-on-Delivery (COD) reconciliation pipelines, audit logs, and batch payout approvals for delivery fleet riders.</p>
        
        <h4>Dynamic Shipping Rate Engine</h4>
        <p>Engineered an intelligent pricing calculator with municipality/ward tariff overrides, tiered distance-weight formulas, and merchant volume discount caps, with debounced package dimension validation.</p>
        
        <h4>UI Standardization</h4>
        <p>Standardized over 20+ administrative portal modules using Formik, Yup, Tailwind CSS v4, and Headless UI for zero-layout-shift performance.</p>
      `
    },
    goyatra: {
      title: 'GoYatra — Full-Stack Vehicle Booking Platform',
      domain: 'Production Platform · Mobility & Vehicle Rental',
      tags: ['React 19', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'ConnectIPS', 'Docker', 'GitLab CI/CD'],
      liveUrl: '',
      summary: `
        <h4>The Challenge</h4>
        <p>Building an end-to-end vehicle discovery and reservation platform with real-time availability checking, distance estimation, dynamic fare calculation, and encrypted payment gateway processing.</p>
        
        <h4>Full-Stack Architecture</h4>
        <p>Integrated Google Maps Places API for instant location autocomplete and route distance calculations. Built Mongoose schemas with compound indexes to handle high-frequency fleet availability queries.</p>
        
        <h4>DevOps & Continuous Deployment</h4>
        <p>Containerized the full stack with multi-stage Docker builds and Nginx reverse proxy. Configured an automated 4-stage GitLab CI/CD pipeline for static analysis, build verification, and deployment.</p>
      `
    },
    ecommerce: {
      title: 'Sajilo Life — Hyperlocal E-Commerce Platform',
      domain: 'Production Marketplace · Multi-Vendor Retail',
      tags: ['React 18', 'TypeScript', 'Redux Toolkit', 'Bootstrap 5', 'Evex Integration', 'Google Maps API'],
      liveUrl: '',
      summary: `
        <h4>Multi-Vendor Marketplace</h4>
        <p>Built responsive customer storefront and seller management portals in React 18 and TypeScript. Integrated cross-platform order handoff with Evex for synchronous logistics routing and fulfillment.</p>
        
        <h4>Geospatial Serviceability</h4>
        <p>Integrated Google Maps API for interactive address pickers and nearby store discovery. Connected delivery partner APIs for automated shipping rates and live parcel tracking.</p>
      `
    },
    quickdoc: {
      title: 'QuickDoc — Doctor Appointment Booking Web App',
      domain: 'Full-Stack Application · HealthTech',
      tags: ['React.js', 'Redux Toolkit', 'Node.js', 'Express.js', 'MongoDB', 'Ant Design'],
      liveUrl: 'https://doctorapp-9gqz.onrender.com/',
      summary: `
        <h4>Healthcare Accessibility</h4>
        <p>A full-stack medical appointment scheduling web app connecting patients with verified specialists. Features real-time slot checking, automated confirmation workflows, and practitioner administration portals.</p>
        
        <h4>Key Implementations</h4>
        <p>Engineered appointment booking calendars, practitioner slot schedules, protected doctor dashboards, and patient records with complete authentication guards.</p>
      `
    },
    buybuddy: {
      title: 'BuyBuddy — Modern E-Commerce Storefront',
      domain: 'Frontend Application · E-Commerce & Retail',
      tags: ['React.js', 'JavaScript (ES6+)', 'Styled Components', 'useReducer', 'Context API'],
      liveUrl: 'https://akhil-ecommerce.netlify.app',
      summary: `
        <h4>Dynamic Shopping Interface</h4>
        <p>A high-performance e-commerce user interface built with React.js and Styled Components. Features dynamic catalog filtration, real-time cart state management via custom reducers, and responsive checkout.</p>
        
        <h4>State Machine</h4>
        <p>Constructed a robust client-side shopping cart state machine using React's useReducer hook with localStorage persistence, fluid quantity controls, and discount calculations.</p>
      `
    },
    kyw: {
      title: 'KYW & HighBeats — APIs & Web Audio Player',
      domain: 'Web Applications · Weather & Audio Streaming',
      tags: ['HTML5', 'Bootstrap', 'JavaScript', 'OpenWeather API', 'Web Audio API'],
      liveUrl: 'https://akhil-weatherapp.netlify.app',
      summary: `
        <h4>KYW Weather App</h4>
        <p>Real-time atmospheric telemetry dashboard retrieving live meteorological data via OpenWeather API with geolocation search.</p>
        
        <h4>HighBeats Music Player</h4>
        <p>Interactive web audio player with streaming track buffering, scrubber controls, volume normalizer, and copyright-free acoustic audio playlist (<a href="https://akhil-music-app.netlify.app" target="_blank" rel="noopener noreferrer" style="color:var(--cyan);text-decoration:underline;">Demo</a>).</p>
      `
    }
  };

  // Accordion strip hover/click
  projectStrips.forEach(strip => {
    strip.addEventListener('mouseenter', () => {
      projectStrips.forEach(s => s.classList.remove('active'));
      strip.classList.add('active');
    });

    strip.addEventListener('click', (e) => {
      const projId = strip.getAttribute('data-project');
      const data = caseStudies[projId];
      if (!data) return;

      modalTitle.textContent = data.title;
      modalSubtitle.textContent = data.domain;
      modalTags.innerHTML = data.tags.map(t => `<span>${t}</span>`).join('');
      modalBody.innerHTML = data.summary;

      if (data.liveUrl) {
        modalLink.href = data.liveUrl;
        modalLink.style.display = 'inline-flex';
      } else {
        modalLink.style.display = 'none';
      }

      modalOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  if (modalCloseBtn && modalOverlay) {
    const closeModal = () => {
      modalOverlay.classList.remove('open');
      document.body.style.overflow = '';
    };

    modalCloseBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalOverlay.classList.contains('open')) closeModal();
    });
  }

  /* -------------------------------------------------------------
   * 4. CASSETTE TAPE INTERACTION ("OFF THE CLOCK")
   * ------------------------------------------------------------- */
  const cassetteBtn = document.getElementById('cassette-tape');
  const tapeStatus = document.getElementById('tape-status');
  let isPlaying = false;
  let audioContext = null;
  let oscillator = null;
  let gainNode = null;

  if (cassetteBtn) {
    cassetteBtn.addEventListener('click', () => {
      isPlaying = !isPlaying;
      cassetteBtn.classList.toggle('playing', isPlaying);

      if (isPlaying) {
        if (tapeStatus) tapeStatus.textContent = 'Now Playing · Lo-Fi Focus';
        // Play gentle lo-fi synth chord via Web Audio API (no external asset needed)
        try {
          if (!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();
          oscillator = audioContext.createOscillator();
          gainNode = audioContext.createGain();
          oscillator.type = 'sine';
          oscillator.frequency.setValueAtTime(220, audioContext.currentTime); // A3
          gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
          oscillator.connect(gainNode);
          gainNode.connect(audioContext.destination);
          oscillator.start();
        } catch (e) {
          // Silent fallback
        }
      } else {
        if (tapeStatus) tapeStatus.textContent = 'Tap to play tape';
        if (oscillator) {
          try {
            oscillator.stop();
            oscillator.disconnect();
          } catch (e) { }
        }
      }
    });
  }

  /* -------------------------------------------------------------
   * 5. "ASK AKHIL" AI ASSISTANT MODAL
   * ------------------------------------------------------------- */
  const askAiModal = document.getElementById('ai-modal');
  const openAiBtns = document.querySelectorAll('[data-open-ai]');
  const closeAiBtn = document.getElementById('ai-close-btn');
  const aiChatLog = document.getElementById('ai-chat-log');
  const aiPromptChips = document.querySelectorAll('.ai-chip');
  const aiInput = document.getElementById('ai-input');
  const aiForm = document.getElementById('ai-form');

  const knowledgeBase = {
    stack: "Akhil's primary stack is **React 19, TypeScript, Node.js, Express.js, MongoDB, and Redux Toolkit**. He also specializes in real-time WebSockets, Google Maps Platform, Docker, and GitLab CI/CD.",
    leetcode: "Akhil actively solves algorithmic and data structures challenges on **LeetCode**: [leetcode.com/u/Akhil_Bisen024/](https://leetcode.com/u/Akhil_Bisen024/). His problem-solving focus includes array transformations, binary search, graph traversal, and dynamic programming.",
    experience: "Akhil has **2+ years of production experience** at CodeFactory Global Softwares (May 2024 – Nov 2026), building 5+ enterprise platforms across logistics, e-commerce, vehicle rental, and edtech.",
    logistics: "In the **Sajilo Life Logistics Platform**, Akhil architected the dynamic shipping rate engine, rider finance reconciliation modules, and connectIPS payment integration across 20+ administrative modules.",
    websockets: "Akhil engineered a live GPS fleet tracking pipeline with WebSockets and Google Maps Platform, rendering animated rider markers, live route polylines, and dynamic ETA calculations.",
    availability: "Akhil is **currently open to full-time Software Engineer / Full-Stack Engineer (MERN)** roles and high-impact contract opportunities based in all over India or remote.",
    contact: "You can reach Akhil directly at **bisenakhil2001@gmail.com** or phone **+91 7066235755**. His resume PDF is also available for direct download on this site!"
  };

  const openAi = () => {
    if (askAiModal) {
      askAiModal.classList.add('open');
      document.body.style.overflow = 'hidden';
      aiInput?.focus();
    }
  };

  const closeAi = () => {
    if (askAiModal) {
      askAiModal.classList.remove('open');
      document.body.style.overflow = '';
    }
  };

  openAiBtns.forEach(btn => btn.addEventListener('click', openAi));
  if (closeAiBtn) closeAiBtn.addEventListener('click', closeAi);

  if (askAiModal) {
    askAiModal.addEventListener('click', (e) => {
      if (e.target === askAiModal) closeAi();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && askAiModal.classList.contains('open')) closeAi();
    });
  }

  function appendAiMessage(role, text) {
    if (!aiChatLog) return;
    const msgDiv = document.createElement('div');
    msgDiv.className = `ai-msg ${role}`;
    let formatted = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    formatted = formatted.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" style="color:var(--cyan);text-decoration:underline;">$1</a>');
    msgDiv.innerHTML = formatted;
    aiChatLog.appendChild(msgDiv);
    aiChatLog.scrollTop = aiChatLog.scrollHeight;
  }

  function handleAiQuery(query) {
    appendAiMessage('user', query);
    const q = query.toLowerCase();

    setTimeout(() => {
      let answer = knowledgeBase.stack;
      if (q.includes('stack') || q.includes('tech') || q.includes('skills')) {
        answer = knowledgeBase.stack;
      } else if (q.includes('leetcode') || q.includes('dsa') || q.includes('algorithm') || q.includes('problem')) {
        answer = knowledgeBase.leetcode;
      } else if (q.includes('exp') || q.includes('background') || q.includes('company')) {
        answer = knowledgeBase.experience;
      } else if (q.includes('logistics') || q.includes('sajilo') || q.includes('project')) {
        answer = knowledgeBase.logistics;
      } else if (q.includes('gps') || q.includes('map') || q.includes('websocket') || q.includes('realtime')) {
        answer = knowledgeBase.websockets;
      } else if (q.includes('hire') || q.includes('job') || q.includes('avail') || q.includes('role')) {
        answer = knowledgeBase.availability;
      } else if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('reach')) {
        answer = knowledgeBase.contact;
      } else {
        answer = `Akhil is a Full-Stack Software Engineer specializing in MERN, TypeScript, real-time WebSockets, and payment platforms. Feel free to explore his projects below or contact him at **bisenakhil2001@gmail.com**!`;
      }
      appendAiMessage('bot', answer);
    }, 400);
  }

  aiPromptChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const q = chip.textContent.trim();
      handleAiQuery(q);
    });
  });

  if (aiForm && aiInput) {
    aiForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = aiInput.value.trim();
      if (!val) return;
      aiInput.value = '';
      handleAiQuery(val);
    });
  }

  /* -------------------------------------------------------------
   * 6. COPY TO CLIPBOARD INTERACTION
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

  copyButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const textToCopy = btn.getAttribute('data-copy');
      if (!textToCopy) return;

      navigator.clipboard.writeText(textToCopy).then(
        () => showToast(`COPIED TO CLIPBOARD: ${textToCopy}`),
        () => showToast(`DIRECT ADDRESS: ${textToCopy}`)
      );
    });
  });

  /* -------------------------------------------------------------
   * 7. CONTACT FORM INTERACTION
   * ------------------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.querySelector('#sender-name')?.value.trim();
      const email = contactForm.querySelector('#sender-email')?.value.trim();
      const message = contactForm.querySelector('#sender-message')?.value.trim();

      if (!name || !email || !message) {
        if (formStatus) {
          formStatus.className = 'form-status error';
          formStatus.textContent = 'Please complete your name, email, and message.';
        }
        return;
      }

      const mailtoUrl = `mailto:bisenakhil2001@gmail.com?subject=${encodeURIComponent(
        `[Portfolio Inquiry] from ${name}`
      )}&body=${encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
      )}`;

      if (formStatus) {
        formStatus.className = 'form-status success';
        formStatus.textContent = 'Opening your email client to dispatch message...';
      }

      setTimeout(() => {
        window.location.href = mailtoUrl;
      }, 500);
    });
  }

  /* -------------------------------------------------------------
   * 8. SMOOTH SCROLL ANCHORS
   * ------------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetElem = document.querySelector(targetId);
      if (targetElem) {
        e.preventDefault();
        targetElem.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});
