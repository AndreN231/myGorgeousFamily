/* =========================================================
   HAPPY HOLIDAYS · MOM & DAD
   Interactive Greeting Card Script
   ========================================================= */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Core DOM elements
  const body = document.body;
  const envelope = document.getElementById('envelope');
  const openGiftBtn = document.getElementById('openGiftBtn');
  const openingHint = document.getElementById('openingHint');
  const waxSeal = document.getElementById('waxSeal');
  const chapterDots = Array.from(document.querySelectorAll('.chapter-dot'));
  const sections = Array.from(document.querySelectorAll('main > section'));

  // Message / Typewriter elements
  const typedP1 = document.getElementById('typedP1');
  const typedP2 = document.getElementById('typedP2');
  const letterFrame = document.getElementById('letterFrame');
  const messageSignature = document.getElementById('messageSignature');
  const skipTypingBtn = document.getElementById('skipTypingBtn');
  const replayTypingBtn = document.getElementById('replayTypingBtn');

  // Exact required message paragraphs
  const MESSAGE_PARAGRAPHS = [
    'To my mom, thank you for being a wonderful parent and showing up for me in all the ways I needed.',
    'To my dad, thank you for giving me such a wonderful mom and for carrying me throughout 2026.'
  ];

  // Prayer elements
  const amenBtn = document.getElementById('amenBtn');
  const prayerBlessing = document.getElementById('prayerBlessing');

  // Ending elements
  const bigHeartBtn = document.getElementById('bigHeartBtn');
  const replayCardBtn = document.getElementById('replayCardBtn');

  // State
  let isOpened = false;
  let typingTimer = null;
  let typingStarted = false;
  let typingDone = false;

  /* ---------------------------------------------------------
     1. AMBIENT STARS & GOLDEN MOTES
     --------------------------------------------------------- */
  function createStars() {
    const layer = document.getElementById('starsLayer');
    if (!layer) return;
    const count = 48;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const star = document.createElement('span');
      star.className = 'star';
      const size = Math.random() * 2.6 + 1.2;
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 100}%`;
      star.style.setProperty('--twinkle-dur', `${3 + Math.random() * 4.5}s`);
      star.style.setProperty('--twinkle-delay', `${Math.random() * 5}s`);
      frag.appendChild(star);
    }
    layer.appendChild(frag);
  }

  function createPrayerMotes() {
    const container = document.getElementById('prayerMotes');
    if (!container) return;
    const count = 24;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const mote = document.createElement('span');
      mote.className = 'mote';
      const size = 3 + Math.random() * 5;
      mote.style.width = `${size}px`;
      mote.style.height = `${size}px`;
      mote.style.left = `${8 + Math.random() * 84}%`;
      mote.style.top = `${25 + Math.random() * 72}%`;
      mote.style.setProperty('--dur', `${8 + Math.random() * 9}s`);
      mote.style.setProperty('--delay', `${Math.random() * 9}s`);
      mote.style.setProperty('--drift', `${(Math.random() - 0.5) * 44}px`);
      frag.appendChild(mote);
    }
    container.appendChild(frag);
  }

  /* ---------------------------------------------------------
     2. SUBTLE FALLING SNOW CANVAS
     --------------------------------------------------------- */
  function initSnow() {
    const canvas = document.getElementById('snowCanvas');
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let flakes = [];
    let animId = null;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = Math.min(72, Math.max(32, Math.floor(width / 22)));
      flakes = Array.from({ length: targetCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.1 + 0.9,
        speedY: Math.random() * 0.65 + 0.25,
        speedX: (Math.random() - 0.5) * 0.35,
        wobble: Math.random() * Math.PI * 2,
        opacity: Math.random() * 0.55 + 0.2,
        isGold: Math.random() < 0.2
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      // Softly fade snow over the bright parchment gallery section
      const memEl = document.getElementById('memories');
      let snowAlpha = 1;
      if (memEl && !body.classList.contains('is-locked')) {
        const rect = memEl.getBoundingClientRect();
        const center = height * 0.5;
        if (rect.top < center && rect.bottom > center) {
          snowAlpha = 0.2;
        }
      }

      for (const f of flakes) {
        f.wobble += 0.012;
        f.y += f.speedY;
        f.x += f.speedX + Math.sin(f.wobble) * 0.25;

        if (f.y > height + 8) {
          f.y = -8;
          f.x = Math.random() * width;
        }
        if (f.x > width + 8) f.x = -8;
        if (f.x < -8) f.x = width + 8;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        const alpha = f.opacity * snowAlpha;
        ctx.fillStyle = f.isGold
          ? `rgba(245, 226, 178, ${alpha})`
          : `rgba(255, 252, 246, ${alpha})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('beforeunload', () => cancelAnimationFrame(animId));
  }

  /* ---------------------------------------------------------
     3. PARTICLE BURSTS (SPARKLES & HEARTS)
     --------------------------------------------------------- */
  function spawnSparkles(x, y, count = 22) {
    if (prefersReducedMotion) return;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('span');
      dot.className = 'sparkle-dot';
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 55 + Math.random() * 125;
      const size = 4 + Math.random() * 5;
      dot.style.left = `${x}px`;
      dot.style.top = `${y}px`;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
      dot.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);
      dot.style.setProperty('--dur', `${0.7 + Math.random() * 0.55}s`);
      frag.appendChild(dot);
      setTimeout(() => dot.remove(), 1350);
    }
    document.body.appendChild(frag);
  }

  function spawnHeartBurst(x, y, count = 18) {
    if (prefersReducedMotion) return;
    const symbols = ['❤️', '💖', '💕', '✨', '🤍'];
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'floating-mini-heart';
      el.textContent = symbols[i % symbols.length];
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.45;
      const dist = 90 + Math.random() * 170;
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.setProperty('--size', `${16 + Math.random() * 18}px`);
      el.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
      el.style.setProperty('--ty', `${Math.sin(angle) * dist - 40}px`);
      el.style.setProperty('--rot', `${(Math.random() - 0.5) * 60}deg`);
      el.style.setProperty('--dur', `${1.2 + Math.random() * 0.8}s`);
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 2100);
    }
  }

  /* ---------------------------------------------------------
     4. SECTION 1: OPENING THE ENVELOPE
     --------------------------------------------------------- */
  function openGift() {
    if (isOpened) return;
    isOpened = true;

    const sealRect = waxSeal.getBoundingClientRect();
    spawnSparkles(sealRect.left + sealRect.width / 2, sealRect.top + sealRect.height / 2, 26);

    envelope.parentElement.classList.add('is-opening');
    envelope.classList.add('is-open');
    openGiftBtn.classList.add('is-hidden');
    openingHint.classList.add('is-hidden');

    // Unlock the rest of the card
    setTimeout(() => {
      body.classList.remove('is-locked');
      observeReveals();
      updateChapterNav();
    }, 650);

    // Gently glide into Section 2 and begin the typewriter message
    setTimeout(() => {
      const messageSection = document.getElementById('message');
      if (messageSection) {
        messageSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
      setTimeout(() => {
        if (!typingStarted) startTypewriter();
      }, prefersReducedMotion ? 100 : 650);
    }, 1550);
  }

  openGiftBtn.addEventListener('click', openGift);
  envelope.addEventListener('click', openGift);
  envelope.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openGift();
    }
  });

  /* ---------------------------------------------------------
     5. SECTION 2: TYPEWRITER EFFECT
     --------------------------------------------------------- */
  function clearCursor() {
    document.querySelectorAll('.type-cursor').forEach((c) => c.remove());
  }

  function finishTypewriter() {
    clearTimeout(typingTimer);
    typingDone = true;
    typingStarted = true;
    typedP1.textContent = MESSAGE_PARAGRAPHS[0];
    typedP2.textContent = MESSAGE_PARAGRAPHS[1];
    clearCursor();
    messageSignature.classList.add('visible');
    skipTypingBtn.hidden = true;
    replayTypingBtn.hidden = false;
  }

  function startTypewriter() {
    clearTimeout(typingTimer);
    typingStarted = true;
    typingDone = false;
    typedP1.textContent = '';
    typedP2.textContent = '';
    messageSignature.classList.remove('visible');
    skipTypingBtn.hidden = false;
    replayTypingBtn.hidden = true;

    if (prefersReducedMotion) {
      finishTypewriter();
      return;
    }

    const cursor = document.createElement('span');
    cursor.className = 'type-cursor';
    cursor.setAttribute('aria-hidden', 'true');

    let pIndex = 0;
    let charIndex = 0;
    const targets = [typedP1, typedP2];

    function step() {
      const currentTarget = targets[pIndex];
      const currentText = MESSAGE_PARAGRAPHS[pIndex];

      if (charIndex < currentText.length) {
        const ch = currentText[charIndex];
        currentTarget.textContent = currentText.slice(0, charIndex + 1);
        currentTarget.appendChild(cursor);
        charIndex++;

        let delay = 36;
        if (ch === ',') delay = 190;
        else if (ch === '.') delay = 320;
        else if (ch === ' ') delay = 26;
        typingTimer = setTimeout(step, delay);
      } else if (pIndex < MESSAGE_PARAGRAPHS.length - 1) {
        pIndex++;
        charIndex = 0;
        typingTimer = setTimeout(step, 520);
      } else {
        typingDone = true;
        setTimeout(() => {
          cursor.remove();
          messageSignature.classList.add('visible');
          skipTypingBtn.hidden = true;
          replayTypingBtn.hidden = false;
        }, 420);
      }
    }

    step();
  }

  skipTypingBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    finishTypewriter();
  });

  replayTypingBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    startTypewriter();
  });

  letterFrame.addEventListener('click', () => {
    if (typingStarted && !typingDone) {
      finishTypewriter();
    }
  });

  /* ---------------------------------------------------------
     6. SECTION 3: POLAROID LIGHTBOX
     --------------------------------------------------------- */
  const polaroidEls = Array.from(document.querySelectorAll('.polaroid'));
  const lightbox = document.getElementById('lightbox');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  const galleryItems = polaroidEls.map((fig) => {
    const img = fig.querySelector('img');
    const cap = fig.querySelector('.polaroid-caption');
    return {
      src: img.getAttribute('src'),
      alt: img.getAttribute('alt'),
      caption: cap ? cap.textContent : ''
    };
  });

  let currentPhotoIdx = 0;
  let lastFocusedEl = null;

  function renderLightboxPhoto(index) {
    currentPhotoIdx = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentPhotoIdx];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.caption;
    lightboxCounter.textContent = `${currentPhotoIdx + 1} / ${galleryItems.length}`;
  }

  function openLightbox(index) {
    lastFocusedEl = document.activeElement;
    renderLightboxPhoto(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl) lastFocusedEl.focus();
  }

  polaroidEls.forEach((fig, idx) => {
    const btn = fig.querySelector('.polaroid-frame');
    btn.addEventListener('click', () => openLightbox(idx));
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxBackdrop.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', () => renderLightboxPhoto(currentPhotoIdx - 1));
  lightboxNext.addEventListener('click', () => renderLightboxPhoto(currentPhotoIdx + 1));

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') renderLightboxPhoto(currentPhotoIdx - 1);
    else if (e.key === 'ArrowRight') renderLightboxPhoto(currentPhotoIdx + 1);
  });

  // Touch swipe inside lightbox
  let touchStartX = 0;
  lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  lightbox.addEventListener('touchend', (e) => {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 48) {
      renderLightboxPhoto(diff > 0 ? currentPhotoIdx - 1 : currentPhotoIdx + 1);
    }
  }, { passive: true });

  /* ---------------------------------------------------------
     7. SECTION 4: PRAYER "AMEN" BLESSING
     --------------------------------------------------------- */
  amenBtn.addEventListener('click', () => {
    const rect = amenBtn.getBoundingClientRect();
    spawnSparkles(rect.left + rect.width / 2, rect.top + rect.height / 2, 24);
    amenBtn.classList.add('blessed');
    amenBtn.querySelector('span').textContent = 'Amen ✦';
    prayerBlessing.classList.add('visible');
  });

  /* ---------------------------------------------------------
     8. SECTION 5: BIG HEART BURST & REPLAY
     --------------------------------------------------------- */
  bigHeartBtn.addEventListener('click', () => {
    const rect = bigHeartBtn.getBoundingClientRect();
    spawnHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 22);
  });

  replayCardBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    setTimeout(() => {
      // Reset envelope & message so they can unwrap it all over again
      isOpened = false;
      typingStarted = false;
      typingDone = false;
      clearTimeout(typingTimer);
      clearCursor();
      typedP1.textContent = '';
      typedP2.textContent = '';
      messageSignature.classList.remove('visible');
      skipTypingBtn.hidden = false;
      replayTypingBtn.hidden = true;

      envelope.classList.remove('is-open');
      envelope.parentElement.classList.remove('is-opening');
      openGiftBtn.classList.remove('is-hidden');
      openingHint.classList.remove('is-hidden');

      amenBtn.classList.remove('blessed');
      amenBtn.querySelector('span').textContent = 'Amen';
      prayerBlessing.classList.remove('visible');

      document.querySelectorAll('.reveal, .reveal-card').forEach((el) => {
        el.classList.remove('in-view');
      });

      body.classList.add('is-locked');
    }, prefersReducedMotion ? 50 : 750);
  });

  /* ---------------------------------------------------------
     9. SCROLL REVEALS & CHAPTER NAVIGATION
     --------------------------------------------------------- */
  let observer = null;

  function observeReveals() {
    if (observer) observer.disconnect();
    const targets = document.querySelectorAll('.reveal, .reveal-card');

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('in-view'));
      if (!typingStarted) startTypewriter();
      return;
    }

    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          if (entry.target.closest('#message') && !typingStarted && isOpened) {
            startTypewriter();
          }
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });

    targets.forEach((el) => observer.observe(el));
  }

  function updateChapterNav() {
    if (body.classList.contains('is-locked')) return;
    const midY = window.scrollY + window.innerHeight * 0.48;
    let activeId = 'opening';

    for (const sec of sections) {
      if (sec.offsetTop <= midY) {
        activeId = sec.id;
      }
    }

    const onLight = activeId === 'memories';
    chapterDots.forEach((dot) => {
      dot.classList.toggle('active', dot.dataset.section === activeId);
      dot.classList.toggle('on-light', onLight);
    });
  }

  window.addEventListener('scroll', updateChapterNav, { passive: true });
  window.addEventListener('resize', updateChapterNav, { passive: true });

  /* ---------------------------------------------------------
     INITIALIZE
     --------------------------------------------------------- */
  createStars();
  createPrayerMotes();
  initSnow();

  // If someone visits directly with a section hash (e.g. #memories), unwrap cleanly
  const initialHash = window.location.hash.replace('#', '');
  if (initialHash && initialHash !== 'opening' && document.getElementById(initialHash)) {
    isOpened = true;
    envelope.parentElement.classList.add('is-opening');
    envelope.classList.add('is-open');
    openGiftBtn.classList.add('is-hidden');
    openingHint.classList.add('is-hidden');
    body.classList.remove('is-locked');
    observeReveals();
    // Jump straight to the target section once unlocked (overriding smooth scroll)
    const targetEl = document.getElementById(initialHash);
    if (targetEl) {
      window.scrollTo({ top: targetEl.offsetTop, behavior: 'instant' });
      // Ensure revealed state on direct hash jump
      targetEl.querySelectorAll('.reveal, .reveal-card').forEach((el) => el.classList.add('in-view'));
      if (targetEl.classList.contains('reveal')) targetEl.classList.add('in-view');
    }
    updateChapterNav();
    if (initialHash === 'message') {
      finishTypewriter();
    }
  }
})();
