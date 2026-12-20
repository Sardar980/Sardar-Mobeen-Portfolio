import { useEffect, useRef } from 'react';
import type { ThemeMode } from '../hooks/useTheme';

interface AmbientBackgroundProps {
  theme: ThemeMode;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

/**
 * Subtle, GPU-friendly animated ambient backdrop combining radial cobalt/violet
 * washes, a faint architectural grid, and gently drifting connected particles.
 * Respects `prefers-reduced-motion`.
 */
export function AmbientBackground({ theme }: AmbientBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;
    const pointer = { x: -9999, y: -9999 };

    const setSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setSize();

    const count = Math.min(48, Math.max(22, Math.floor((width * height) / 34000)));
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.24,
      vy: (Math.random() - 0.5) * 0.24,
      radius: Math.random() * 1.4 + 0.7,
      alpha: Math.random() * 0.4 + 0.22,
    }));

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };

    const onPointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    window.addEventListener('resize', setSize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);

    const isDark = theme === 'dark';
    const dotRgb = isDark ? '56, 189, 248' : '37, 99, 235';
    const linkRgb = isDark ? '99, 102, 241' : '59, 130, 246';

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${dotRgb}, ${isDark ? p.alpha : p.alpha * 0.45})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 19000) {
            const alpha = (1 - distSq / 19000) * (isDark ? 0.14 : 0.08);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${linkRgb}, ${alpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }

        const pdx = p.x - pointer.x;
        const pdy = p.y - pointer.y;
        const pDistSq = pdx * pdx + pdy * pdy;
        if (pDistSq < 26000) {
          const alpha = (1 - pDistSq / 26000) * (isDark ? 0.28 : 0.14);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(${dotRgb}, ${alpha})`;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', setSize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [theme]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Base ambient radial lighting */}
      <div
        className="absolute -top-48 left-1/2 h-[34rem] w-[62rem] -translate-x-1/2 rounded-full blur-[130px] transition-opacity duration-500"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(ellipse at center, rgba(37, 99, 235, 0.22), rgba(99, 102, 241, 0.08) 52%, transparent 74%)'
              : 'radial-gradient(ellipse at center, rgba(59, 130, 246, 0.16), rgba(99, 102, 241, 0.06) 52%, transparent 74%)',
        }}
      />
      <div
        className="absolute top-[42%] -right-40 h-[28rem] w-[36rem] rounded-full blur-[120px]"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(circle, rgba(99, 102, 241, 0.14), transparent 70%)'
              : 'radial-gradient(circle, rgba(99, 102, 241, 0.1), transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-[-12rem] -left-32 h-[26rem] w-[38rem] rounded-full blur-[120px]"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(circle, rgba(56, 189, 248, 0.12), transparent 70%)'
              : 'radial-gradient(circle, rgba(2, 132, 199, 0.08), transparent 70%)',
        }}
      />

      {/* Fine architectural grid fading smoothly near edges */}
      <div
        className="absolute inset-0 opacity-[0.38]"
        style={{
          backgroundImage:
            theme === 'dark'
              ? 'linear-gradient(to right, rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.06) 1px, transparent 1px)'
              : 'linear-gradient(to right, rgba(15,23,42,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.05) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage:
            'radial-gradient(ellipse 80% 60% at 50% 24%, black 20%, transparent 92%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 60% at 50% 24%, black 20%, transparent 92%)',
        }}
      />

      {/* Subtle tactile dot field */}
      <div className="noise-overlay absolute inset-0 opacity-35" />

      {/* Interactive drifting particles */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
