import { useEffect, useRef } from 'react';

const PALETTES = {
  light: {
    nodes: ['rgba(15, 69, 57, 0.34)', 'rgba(14, 84, 132, 0.30)', 'rgba(180, 106, 42, 0.24)'],
    line: (alpha) => `rgba(15, 69, 57, ${alpha * 0.16})`,
    cursorLine: (alpha) => `rgba(14, 84, 132, ${alpha * 0.26})`,
    cursorGlow: 'rgba(15, 69, 57, 0.08)',
  },
  dark: {
    nodes: ['rgba(52, 211, 153, 0.45)', 'rgba(88, 166, 214, 0.40)', 'rgba(226, 164, 92, 0.28)'],
    line: (alpha) => `rgba(52, 211, 153, ${alpha * 0.2})`,
    cursorLine: (alpha) => `rgba(88, 166, 214, ${alpha * 0.32})`,
    cursorGlow: 'rgba(52, 211, 153, 0.11)',
  },
};

export default function AmbientCanvas({ theme }) {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = [];
    let rafId = null;

    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false };

    const getParticleCount = (w) => {
      if (w < 520) return 26;
      if (w < 960) return 44;
      return 68;
    };

    const createParticle = () => {
      const speed = 0.18 + Math.random() * 0.34;
      const angle = Math.random() * Math.PI * 2;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        baseRadius: 1.4 + Math.random() * 2.2,
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.015 + Math.random() * 0.025,
        colorIndex: Math.floor(Math.random() * 3),
        depth: 0.45 + Math.random() * 0.75,
      };
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getParticleCount(width);
      if (particles.length === 0) {
        particles = Array.from({ length: targetCount }, createParticle);
      } else if (particles.length < targetCount) {
        while (particles.length < targetCount) particles.push(createParticle());
      } else if (particles.length > targetCount) {
        particles.length = targetCount;
      }
    };

    const drawFrame = () => {
      const palette = PALETTES[themeRef.current] || PALETTES.light;
      ctx.clearRect(0, 0, width, height);

      // Smoothly ease pointer coordinates
      if (pointer.active) {
        pointer.x += (pointer.tx - pointer.x) * 0.12;
        pointer.y += (pointer.ty - pointer.y) * 0.12;

        const glow = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          240
        );
        glow.addColorStop(0, palette.cursorGlow);
        glow.addColorStop(1, 'transparent');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 240, 0, Math.PI * 2);
        ctx.fill();
      }

      const maxDist = width < 640 ? 105 : 138;
      const cursorDist = 175;

      // Update positions & draw nodes
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (!prefersReduced) {
          p.x += p.vx * p.depth;
          p.y += p.vy * p.depth;
          p.pulsePhase += p.pulseSpeed;

          // Subtle cursor push/swirl
          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const d = Math.hypot(dx, dy);
            if (d > 10 && d < 120) {
              const force = (1 - d / 120) * 0.018;
              p.vx += (dx / d) * force;
              p.vy += (dy / d) * force;
            }
          }

          // Gentle velocity damping so speeds stay calm
          const speed = Math.hypot(p.vx, p.vy);
          if (speed > 0.65) {
            p.vx = (p.vx / speed) * 0.65;
            p.vy = (p.vy / speed) * 0.65;
          }

          // Soft wrap-around bounds
          if (p.x < -30) p.x = width + 30;
          if (p.x > width + 30) p.x = -30;
          if (p.y < -30) p.y = height + 30;
          if (p.y > height + 30) p.y = -30;
        }

        const r = p.baseRadius + Math.sin(p.pulsePhase) * 0.65;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.8, r), 0, Math.PI * 2);
        ctx.fillStyle = palette.nodes[p.colorIndex];
        ctx.fill();
      }

      // Draw constellation connections
      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = 1 - dist / maxDist;
            ctx.strokeStyle = palette.line(alpha);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Draw cursor tether lines
        if (pointer.active) {
          const dist = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (dist < cursorDist) {
            const alpha = 1 - dist / cursorDist;
            ctx.strokeStyle = palette.cursorLine(alpha);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const onMouseMove = (e) => {
      if (!pointer.active) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
      }
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
      pointer.active = true;
    };

    const onMouseLeave = () => {
      pointer.active = false;
    };

    const onTouchMove = (e) => {
      const touch = e.touches[0];
      if (!touch) return;
      if (!pointer.active) {
        pointer.x = touch.clientX;
        pointer.y = touch.clientY;
      }
      pointer.tx = touch.clientX;
      pointer.ty = touch.clientY;
      pointer.active = true;
    };

    const onTouchEnd = () => {
      pointer.active = false;
    };

    resize();
    drawFrame();

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, []);

  return <canvas ref={canvasRef} className="ambient-canvas" aria-hidden="true" />;
}

