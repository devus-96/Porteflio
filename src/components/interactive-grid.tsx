import { useEffect, useRef, type ReactNode } from "react";

type Props = {
  children?: ReactNode;
  className?: string;
  cellSize?: number;
  radius?: number;      // taille de la zone creusée
  depth?: number;       // profondeur, entre 0 et 0.9
  lineColor?: string;
};

export function InteractiveGrid({
  children,
  className = "",
  cellSize = 60,
  radius = 160,
  depth = 0.5,
  lineColor = "rgba(255,255,255,0.07)",
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: 0, y: 0, active: false };
    const current = { x: 0, y: 0, strength: 0 };
    let width = 0;
    let height = 0;
    let frame = 0;

    // Déplace un point vers le centre du creux
    const warp = (x: number, y: number): [number, number] => {
      const dx = current.x - x;
      const dy = current.y - y;
      const d = Math.hypot(dx, dy);
      if (d >= radius) return [x, y];
      const f = (1 - d / radius) ** 2 * depth * current.strength;
      return [x + dx * f, y + dy * f];
    };

    const line = (x1: number, y1: number, x2: number, y2: number) => {
      const steps = Math.ceil(Math.hypot(x2 - x1, y2 - y1) / 6);
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const [x, y] = warp(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Ombre au fond du creux
      if (current.strength > 0) {
        const g = ctx.createRadialGradient(
          current.x, current.y, 0, current.x, current.y, radius,
        );
        g.addColorStop(0, `rgba(94,26,26,${0.6 * current.strength})`);
        g.addColorStop(1, "rgba(94,26,26,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      }

      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1;
      for (let x = 0.5; x <= width; x += cellSize) line(x, 0, x, height);
      for (let y = 0.5; y <= height; y += cellSize) line(0, y, width, y);

      ctx.beginPath();
      for (let x = 0.5; x <= width; x += cellSize) {
        for (let y = 0.5; y <= height; y += cellSize) {
          const [warpedX, warpedY] = warp(x, y);
          ctx.moveTo(warpedX + 1.5, warpedY);
          ctx.arc(warpedX, warpedY, 1.5, 0, Math.PI * 2);
        }
      }
      ctx.fillStyle = lineColor;
      ctx.fill();
    };

    const tick = () => {
      const rect = canvas.getBoundingClientRect();
      const x = mouse.x - rect.left;
      const y = mouse.y - rect.top;
      const inside =
        mouse.active && x >= 0 && y >= 0 && x <= width && y <= height;
      const target = inside ? 1 : 0;

      if (inside) {
        if (current.strength === 0) Object.assign(current, { x, y });
        current.x += (x - current.x) * 0.15;
        current.y += (y - current.y) * 0.15;
      }
      current.strength += (target - current.strength) * 0.1;
      if (Math.abs(target - current.strength) < 0.005) current.strength = target;

      draw();

      // La boucle s'arrête quand plus rien ne bouge
      const moving =
        current.strength !== target ||
        (inside && Math.hypot(x - current.x, y - current.y) > 0.5);
      frame = moving ? requestAnimationFrame(tick) : 0;
    };

    const wake = () => {
      if (!frame && !reduced) frame = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      Object.assign(mouse, { x: e.clientX, y: e.clientY, active: true });
      wake();
    };
    const onLeave = () => {
      mouse.active = false;
      wake();
    };
    const onEnd = (e: PointerEvent) => {
      if (e.pointerType === "touch") onLeave();
    };

    const observer = new ResizeObserver(() => {
      const dpr = window.devicePixelRatio || 1;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    });
    observer.observe(canvas);

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onEnd);
    window.addEventListener("pointercancel", onEnd);
    window.addEventListener("scroll", wake, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onEnd);
      window.removeEventListener("pointercancel", onEnd);
      window.removeEventListener("scroll", wake);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [cellSize, radius, depth, lineColor]);

  return (
    <div className={`relative isolate ${className}`}>
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
      />
      {children}
    </div>
  );
}