import { useEffect, useRef } from 'react';

type Particle = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  warm: boolean;
};

/**
 * Lightweight Canvas2D volumetric inspection-bay atmosphere:
 * soft floating dust motes illuminated by warm amber light beams.
 * Pauses automatically off-screen and respects prefers-reduced-motion.
 */
export default function AmbientStudioCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 22 : 52;
    let width = 0;
    let height = 0;
    let rafId = 0;
    let visible = true;
    const pointer = { x: 0.65, y: 0.45, tx: 0.65, ty: 0.45 };

    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.7 + Math.random() * (isMobile ? 1.3 : 1.9),
      vx: (Math.random() - 0.5) * 0.00018,
      vy: -0.0001 - Math.random() * 0.00024,
      alpha: 0.14 + Math.random() * 0.42,
      warm: Math.random() > 0.35,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const onPointerMove = (e: PointerEvent) => {
      if (isMobile) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        pointer.tx = (e.clientX - rect.left) / rect.width;
        pointer.ty = (e.clientY - rect.top) / rect.height;
      }
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible && !rafId) {
          rafId = requestAnimationFrame(draw);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const draw = () => {
      if (!visible) {
        rafId = 0;
        return;
      }

      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      ctx.clearRect(0, 0, width, height);

      // Subtle moving amber studio light glow tied to pointer
      if (!isMobile) {
        const gx = pointer.x * width;
        const gy = pointer.y * height;
        const grad = ctx.createRadialGradient(gx, gy, 10, gx, gy, Math.max(width * 0.42, 320));
        grad.addColorStop(0, 'rgba(245, 158, 11, 0.11)');
        grad.addColorStop(0.45, 'rgba(234, 88, 12, 0.035)');
        grad.addColorStop(1, 'rgba(7, 8, 10, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // Floating illuminated studio dust motes
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -0.05) {
          p.y = 1.05;
          p.x = Math.random();
        }
        if (p.x < -0.05) p.x = 1.05;
        if (p.x > 1.05) p.x = -0.05;

        const px = p.x * width;
        const py = p.y * height;

        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.warm
          ? `rgba(251, 191, 36, ${p.alpha.toFixed(3)})`
          : `rgba(245, 244, 240, ${(p.alpha * 0.7).toFixed(3)})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
