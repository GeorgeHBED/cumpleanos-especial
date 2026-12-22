/**
 * Partículas ambientales sutiles de luz dorada y rosa empolvado.
 * Diseñadas con extrema moderación para evocación editorial.
 * Respeta prefers-reduced-motion y pausa cuando la pestaña está oculta.
 */
(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.getElementById('ambientCanvas');
  if (!canvas || prefersReduced) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let motes = [];
  let rafId = null;

  const PALETTE = [
    'rgba(179, 139, 77, ', // Oro antiguo
    'rgba(217, 192, 143, ', // Oro champagne
    'rgba(201, 149, 146, ', // Rosa empolvado
  ];

  function createMote(initial) {
    return {
      x: Math.random() * width,
      y: initial ? Math.random() * height : height + 20,
      radius: 1 + Math.random() * 2.1,
      speedY: 0.14 + Math.random() * 0.24,
      driftX: (Math.random() - 0.5) * 0.22,
      swayOffset: Math.random() * Math.PI * 2,
      alpha: 0.16 + Math.random() * 0.26,
      colorPrefix: PALETTE[Math.floor(Math.random() * PALETTE.length)],
    };
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = width < 700 ? 14 : 26;
    motes = Array.from({ length: targetCount }, () => createMote(true));
  }

  let tick = 0;
  function render() {
    tick += 0.008;
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < motes.length; i += 1) {
      const m = motes[i];
      m.y -= m.speedY;
      m.x += m.driftX + Math.sin(tick + m.swayOffset) * 0.14;

      if (m.y < -16) {
        motes[i] = createMote(false);
        continue;
      }

      const twinkle = 0.72 + Math.sin(tick * 2.1 + m.swayOffset) * 0.28;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
      ctx.fillStyle = `${m.colorPrefix}${(m.alpha * twinkle).toFixed(3)})`;
      ctx.fill();
    }

    rafId = window.requestAnimationFrame(render);
  }

  function handleVisibility() {
    if (document.hidden) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!rafId) {
      rafId = window.requestAnimationFrame(render);
    }
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', handleVisibility);
  rafId = window.requestAnimationFrame(render);
})();
