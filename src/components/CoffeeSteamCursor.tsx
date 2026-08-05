import React, { useEffect, useRef } from 'react';

interface SteamParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  maxScale: number;
  opacity: number;
  initialOpacity: number;
  life: number;
  maxLife: number; // Duration in frames (~36 to 54 for 600–900ms at 60fps)
  driftFreq: number;
  driftPhase: number;
}

export const CoffeeSteamCursor: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    // Disable effect on mobile and touch devices
    const isTouchDevice =
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia('(pointer: coarse)').matches;

    if (isTouchDevice) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrameId: number;
    const particles: SteamParticle[] = [];

    let mouseX = -100;
    let mouseY = -100;
    let lastSpawnX = -100;
    let lastSpawnY = -100;
    let lastSpawnTime = 0;
    let isHoveringInteractive = false;

    // Responsive Canvas dimensions
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    // Helper to identify interactive elements under mouse
    const checkInteractive = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) return false;
      return Boolean(
        target.closest(
          'button, a, [role="button"], input, select, textarea, video, .cursor-pointer, [data-interactive="true"]'
        )
      );
    };

    // Spawn a delicate steam particle
    const spawnParticle = (x: number, y: number, isInteractive: boolean) => {
      const maxAllowed = isInteractive ? 8 : 6;
      if (particles.length >= maxAllowed) {
        particles.shift(); // Maintain strict 6-8 particles limit
      }

      // Steam originates slightly above the cursor tip (~14px higher)
      const originX = x + (Math.random() - 0.5) * 6;
      const originY = y - 14 + (Math.random() - 0.5) * 4;

      // Lifespan 600ms to 900ms at 60fps (~36 to 54 frames)
      const maxLife = Math.floor(36 + Math.random() * 18);

      particles.push({
        x: originX,
        y: originY,
        vx: (Math.random() - 0.5) * 0.2,
        vy: -0.55 - Math.random() * 0.35, // Gentle upward rise
        size: isInteractive ? 10 + Math.random() * 8 : 8 + Math.random() * 6,
        maxScale: 1.4 + Math.random() * 0.35, // Subtle vapor dissipation expansion
        opacity: isInteractive ? 0.16 + Math.random() * 0.05 : 0.11 + Math.random() * 0.04,
        initialOpacity: isInteractive ? 0.16 + Math.random() * 0.05 : 0.11 + Math.random() * 0.04,
        life: 0,
        maxLife,
        driftFreq: 0.04 + Math.random() * 0.03,
        driftPhase: Math.random() * Math.PI * 2,
      });
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      isHoveringInteractive = checkInteractive(e.target);

      const now = performance.now();
      const dist = Math.hypot(mouseX - lastSpawnX, mouseY - lastSpawnY);
      const minDistance = isHoveringInteractive ? 8 : 14;
      const minTime = isHoveringInteractive ? 50 : 90;

      if (dist > minDistance || now - lastSpawnTime > minTime) {
        spawnParticle(mouseX, mouseY, isHoveringInteractive);
        lastSpawnX = mouseX;
        lastSpawnY = mouseY;
        lastSpawnTime = now;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // 60fps RAF animation loop
    const render = () => {
      animFrameId = requestAnimationFrame(render);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;

        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        // Gentle left/right drift
        const drift = Math.sin(p.life * p.driftFreq + p.driftPhase) * 0.22;
        p.x += p.vx + drift;
        p.y += p.vy;

        const progress = p.life / p.maxLife;

        // Smooth opacity fade out
        p.opacity = p.initialOpacity * (1 - progress);

        // Gentle size expansion as steam rises
        const currentRadius = p.size * (1 + (p.maxScale - 1) * progress);

        // Draw soft warm off-white (#F7F3EE) radial gradient particle
        const grad = ctx.createRadialGradient(
          p.x,
          p.y,
          0,
          p.x,
          p.y,
          currentRadius
        );
        grad.addColorStop(0, `rgba(247, 243, 238, ${p.opacity})`);
        grad.addColorStop(0.5, `rgba(247, 243, 238, ${p.opacity * 0.4})`);
        grad.addColorStop(1, 'rgba(247, 243, 238, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, currentRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    animFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      style={{ filter: 'blur(3px)' }}
    />
  );
};
