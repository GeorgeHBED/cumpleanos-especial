/**
 * Lógica principal de la experiencia web de cumpleaños para Luz Yesenia Huaman.
 * Todas las interacciones están implementadas con foco en accesibilidad y fluidez.
 */
(function () {
  const cfg = window.CUMPLEANOS_CONFIG;
  if (!cfg) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const localPhotoOverrides = new Map();
  let currentLightboxIndex = 0;
  let lastFocusedTrigger = null;
  let toastTimer = null;

  // Utilidad para mensajes discretos
  const toastEl = document.getElementById('toast');
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 3000);
  }

  // Emblema SVG uniforme para espacios de fotografía sin imagen
  function createPlaceholderMarkup(item) {
    return `
      <div class="album-placeholder">
        <svg class="placeholder-emblem" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="24" cy="24" r="18" stroke="currentColor" stroke-width="0.9" opacity="0.55" />
          <path d="M24 11C24 18 19 22 12 24C19 26 24 30 24 37C24 30 29 26 36 24C29 22 24 18 24 11Z" stroke="currentColor" stroke-width="1" stroke-linejoin="round" />
        </svg>
        <span class="placeholder-roman">${item.roman}</span>
        <span class="placeholder-hint">Espacio para fotografía</span>
      </div>
    `;
  }

  function createMomentIcon(index) {
    const paths = [
      '<circle cx="14" cy="14" r="5" stroke="currentColor" stroke-width="1.15"/><path d="M14 3V5.8M14 22.2V25M3 14H5.8M22.2 14H25M6.2 6.2L8.2 8.2M19.8 19.8L21.8 21.8M21.8 6.2L19.8 8.2M8.2 19.8L6.2 21.8" stroke="currentColor" stroke-width="1.15" stroke-linecap="round"/>',
      '<path d="M14 3L16.6 10.6L24.5 14L16.6 17.4L14 25L11.4 17.4L3.5 14L11.4 10.6L14 3Z" stroke="currentColor" stroke-width="1.15" stroke-linejoin="round"/>',
      '<path d="M19.5 17.5C18.3 18 17 18.2 15.6 18.2C10.9 18.2 7.1 14.4 7.1 9.7C7.1 8 7.6 6.4 8.5 5.1C5.4 6.5 3.3 9.7 3.3 13.4C3.3 18.4 7.3 22.4 12.3 22.4C15.5 22.4 18.2 20.6 19.5 17.5Z" stroke="currentColor" stroke-width="1.15" stroke-linejoin="round"/><path d="M19.8 4.8L20.5 6.8L22.5 7.5L20.5 8.2L19.8 10.2L19.1 8.2L17.1 7.5L19.1 6.8L19.8 4.8Z" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/>',
    ];
    const svg = paths[index % paths.length];
    return `<svg class="moment-mark" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${svg}</svg>`;
  }

  // 1. Hidratar contenido desde config.js
  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && typeof value === 'string') el.textContent = value;
  }

  setText('brandMonogram', cfg.monogram);
  setText('brandName', cfg.recipientShort);
  setText('heroPreline', cfg.heroPreline);
  setText('heroGreeting', cfg.heroGreeting);
  setText('heroName', cfg.heroName);
  setText('heroPhrase', cfg.heroPhrase);
  setText('heroButtonLabel', cfg.heroButton);
  setText('heroSender', cfg.senderFull);
  setText('interludeQuote', cfg.interludeQuote);
  setText('envelopeRecipient', cfg.recipientFull);
  setText('waxMonogram', cfg.monogram);
  setText('letterSalutation', cfg.letter.salutation);
  setText('letterDate', cfg.letter.dateLabel);
  setText('letterClosing', cfg.letter.closing);
  setText('letterSender', cfg.senderFull);
  setText('wishQuote', `“${cfg.finalWish.quote}”`);
  setText('wishClosing', cfg.finalWish.closing);
  setText('wishSignature', cfg.senderFull);
  setText('footerRecipient', cfg.recipientFull);
  setText('footerSender', cfg.senderFull);

  // Párrafos de la carta
  const letterBody = document.getElementById('letterBody');
  if (letterBody) {
    letterBody.innerHTML = cfg.letter.paragraphs
      .map((p) => `<p class="letter-paragraph">${p}</p>`)
      .join('');
  }

  // Momentos especiales
  const momentsList = document.getElementById('momentsList');
  if (momentsList) {
    momentsList.innerHTML = cfg.moments
      .map(
        (m, idx) => `
          <article class="moment-row reveal">
            <div class="moment-heading-wrap">
              ${createMomentIcon(idx)}
              <h3 class="moment-title">${m.title}</h3>
            </div>
            <p class="moment-body">${m.body}</p>
          </article>
        `
      )
      .join('');
  }

  // 2. Renderizar galería editorial
  const albumGrid = document.getElementById('albumGrid');
  function getItemSrc(index) {
    const item = cfg.gallery[index];
    if (!item) return '';
    return localPhotoOverrides.get(item.id) || (item.src || '').trim();
  }

  function renderGallery() {
    if (!albumGrid) return;
    albumGrid.innerHTML = cfg.gallery
      .map((item, idx) => {
        const src = getItemSrc(idx);
        const media = src
          ? `<img class="album-photo" src="${src}" alt="${item.alt || item.title}" loading="lazy" />`
          : createPlaceholderMarkup(item);

        return `
          <div class="album-item reveal">
            <button
              type="button"
              class="album-card"
              data-gallery-index="${idx}"
              aria-label="Abrir ${item.roman}: ${item.title}"
            >
              <div class="album-mat album-mat--${item.aspect} album-mat--${item.tone}">
                ${media}
              </div>
              <div class="album-meta">
                <span class="album-title">${item.title}</span>
                <span class="album-action">Ver lámina</span>
              </div>
              <p class="album-caption">${item.caption}</p>
            </button>
          </div>
        `;
      })
      .join('');

    albumGrid.querySelectorAll('[data-gallery-index]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-gallery-index'));
        openLightbox(idx, btn);
      });
    });

    observeReveals();
  }

  // 3. Animación de sobre + sello de lacre + revelación de la carta
  const envelopeCover = document.getElementById('envelopeCover');
  const waxSealBtn = document.getElementById('waxSealBtn');
  const letterPaper = document.getElementById('letterPaper');
  const foldLetterBtn = document.getElementById('foldLetterBtn');
  let letterOpen = false;

  function openLetter(announce = false) {
    if (letterOpen || !envelopeCover || !letterPaper) return;
    letterOpen = true;
    waxSealBtn?.setAttribute('aria-expanded', 'true');

    if (prefersReduced) {
      envelopeCover.classList.add('is-hidden');
      letterPaper.classList.add('is-visible', 'is-revealed');
      if (announce) showToast('Carta abierta');
      return;
    }

    envelopeCover.classList.add('is-opening');
    window.setTimeout(() => {
      envelopeCover.classList.add('is-hidden');
      envelopeCover.classList.remove('is-opening');
      letterPaper.classList.add('is-visible');
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          letterPaper.classList.add('is-revealed');
        });
      });
      if (announce) showToast('Un detalle preparado con mucho cariño');
    }, 460);
  }

  function closeLetter() {
    if (!letterOpen || !envelopeCover || !letterPaper) return;
    letterOpen = false;
    waxSealBtn?.setAttribute('aria-expanded', 'false');
    letterPaper.classList.remove('is-revealed');

    window.setTimeout(() => {
      letterPaper.classList.remove('is-visible');
      envelopeCover.classList.remove('is-hidden');
      waxSealBtn?.focus();
    }, prefersReduced ? 0 : 280);
  }

  waxSealBtn?.addEventListener('click', () => openLetter(true));
  foldLetterBtn?.addEventListener('click', closeLetter);

  // Botón principal de la portada: "Abrir mi sorpresa"
  const openSurpriseBtn = document.getElementById('openSurpriseBtn');
  openSurpriseBtn?.addEventListener('click', () => {
    const letterSection = document.getElementById('carta');
    if (letterSection) {
      letterSection.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
    window.setTimeout(() => openLetter(true), prefersReduced ? 0 : 620);
  });

  // 4. Botón volver al inicio
  const backToTopBtn = document.getElementById('backToTopBtn');
  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  });

  // 5. Música ambiental opcional
  const musicToggle = document.getElementById('musicToggle');
  const musicToggleText = document.getElementById('musicToggleText');
  const musicController = window.AmbientMusicController
    ? new window.AmbientMusicController(cfg.musicUrl)
    : null;

  if (musicToggle && musicController) {
    musicToggle.addEventListener('click', async () => {
      const playing = await musicController.toggle();
      musicToggle.setAttribute('aria-pressed', String(playing));
      musicToggle.setAttribute(
        'aria-label',
        playing ? 'Pausar melodía ambiental' : 'Reproducir melodía ambiental'
      );
      if (musicToggleText) {
        musicToggleText.textContent = playing ? cfg.musicLabelPause : cfg.musicLabelPlay;
      }
      showToast(playing ? 'Melodía ambiental activada' : 'Melodía en pausa');
    });
  }

  // 6. Modal Lightbox accesible
  const lightbox = document.getElementById('lightbox');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxStage = document.getElementById('lightboxStage');
  const lightboxRoman = document.getElementById('lightboxRoman');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const lightboxFileInput = document.getElementById('lightboxFileInput');

  function updateLightboxContent() {
    const item = cfg.gallery[currentLightboxIndex];
    if (!item || !lightboxStage) return;

    const src = getItemSrc(currentLightboxIndex);
    lightboxRoman.textContent = item.roman;
    lightboxTitle.textContent = item.title;
    lightboxCaption.textContent = src
      ? `${item.caption}`
      : `${item.caption} (Puedes añadir tu foto en config.js o probar una vista previa local.)`;

    lightboxStage.innerHTML = src
      ? `<img src="${src}" alt="${item.alt || item.title}" />`
      : createPlaceholderMarkup(item);
  }

  function openLightbox(index, triggerEl) {
    if (!lightbox) return;
    currentLightboxIndex = index;
    lastFocusedTrigger = triggerEl || document.activeElement;
    updateLightboxContent();

    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lightboxClose?.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  function stepLightbox(delta) {
    const total = cfg.gallery.length;
    currentLightboxIndex = (currentLightboxIndex + delta + total) % total;
    updateLightboxContent();
  }

  lightboxClose?.addEventListener('click', closeLightbox);
  lightboxPrev?.addEventListener('click', () => stepLightbox(-1));
  lightboxNext?.addEventListener('click', () => stepLightbox(1));

  lightbox?.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (event) => {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeLightbox();
    } else if (event.key === 'ArrowLeft') {
      stepLightbox(-1);
    } else if (event.key === 'ArrowRight') {
      stepLightbox(1);
    }
  });

  // Vista previa local de fotografías (permanece en el navegador, no se sube)
  lightboxFileInput?.addEventListener('change', (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('Selecciona un archivo de imagen válido');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const item = cfg.gallery[currentLightboxIndex];
      if (!item) return;
      localPhotoOverrides.set(item.id, String(reader.result));
      renderGallery();
      updateLightboxContent();
      showToast('Vista previa local cargada en esta sesión');
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  });

  // 7. Revelaciones suaves al desplazarse
  let revealObserver = null;
  function observeReveals() {
    const nodes = document.querySelectorAll('.reveal:not(.is-in-view)');
    if (prefersReduced || !('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-in-view'));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-in-view');
            obs.unobserve(entry.target);
          });
        },
        { threshold: 0.14, rootMargin: '0px 0px -60px 0px' }
      );
    }

    nodes.forEach((n) => revealObserver.observe(n));
  }

  // 8. Estado del encabezado, progreso de lectura y navegación activa
  const siteHeader = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute('href')?.replace('#', '');
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);

  function updateOnScroll() {
    const y = window.scrollY;
    siteHeader?.classList.toggle('is-scrolled', y > 24);

    if (scrollProgress) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(Math.max(y / maxScroll, 0), 1) : 0;
      scrollProgress.style.transform = `scaleX(${ratio})`;
    }

    let activeId = '';
    const offset = y + window.innerHeight * 0.35;
    sections.forEach((sec) => {
      if (offset >= sec.offsetTop) activeId = sec.id;
    });

    navLinks.forEach((link) => {
      const match = link.getAttribute('href') === `#${activeId}`;
      link.classList.toggle('is-active', match);
    });
  }

  window.addEventListener('scroll', updateOnScroll, { passive: true });
  renderGallery();
  observeReveals();
  updateOnScroll();
})();
