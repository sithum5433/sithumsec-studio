/* ==========================================================================
   Hero Matrix Grid Canvas (Subtle Cyber Security Background)
   ========================================================================== */

export function initMatrixCanvas(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const chars = '01ABCDEF#$%';
  const fontSize = 14;
  let width = 0;
  let height = 0;
  let columns = 0;
  let drops = [];
  let rafId = 0;
  let lastDraw = 0;

  function resize() {
    const parent = canvas.parentElement;
    width = parent ? parent.clientWidth : window.innerWidth;
    height = parent ? parent.clientHeight : window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    columns = Math.max(1, Math.floor(width / fontSize));
    drops = Array.from({ length: columns }, () => Math.random() * (height / fontSize));
  }

  function drawStaticGrid() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = 'rgba(30, 242, 155, 0.12)';
    ctx.font = `${fontSize}px monospace`;
    for (let i = 0; i < columns; i += 2) {
      for (let y = fontSize * 2; y < height; y += fontSize * 3) {
        const ch = chars[(i + y) % chars.length];
        ctx.fillText(ch, i * fontSize, y);
      }
    }
  }

  function frame(now) {
    rafId = requestAnimationFrame(frame);
    if (now - lastDraw < 65) return;
    lastDraw = now;

    ctx.fillStyle = 'rgba(6, 9, 8, 0.16)';
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = 'rgba(30, 242, 155, 0.34)';
    ctx.font = `${fontSize}px monospace`;

    for (let i = 0; i < drops.length; i += 1) {
      const text = chars[Math.floor(Math.random() * chars.length)];
      const x = i * fontSize;
      const y = drops[i] * fontSize;
      ctx.fillText(text, x, y);

      if (y > height && Math.random() > 0.975) {
        drops[i] = 0;
      } else {
        drops[i] += 1;
      }
    }
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });

  if (prefersReduced) {
    drawStaticGrid();
    return;
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(rafId);
    } else {
      rafId = requestAnimationFrame(frame);
    }
  });

  rafId = requestAnimationFrame(frame);
}
