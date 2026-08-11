import { useEffect, useRef } from "react";

interface ParticleTextProps {
  text: string;
  fontSize?: number;
  fontWeight?: number | string;
  color?: string;
  highlightColor?: string;
  particleSize?: number;
  density?: number;
  scatter?: number;
  gatherDuration?: number;
  stagger?: number;
  repelRadius?: number;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  startX: number;
  startY: number;
  delay: number;
  color: string;
}

const reduceMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function ParticleText({
  text,
  fontSize = 96,
  fontWeight = 800,
  color = "#ffffff",
  highlightColor = "#8b5cf6",
  particleSize = 2.2,
  density = 4,
  scatter = 190,
  gatherDuration = 1600,
  stagger = 420,
  repelRadius = 120,
  className = "",
}: ParticleTextProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let setupRafId: number;
    let cleanupDraw: (() => void) | undefined;
    let cancelled = false;

    const startDrawing = (width: number) => {
      const dpr = window.devicePixelRatio || 1;
      const height = fontSize * 1.6;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);

      const sample = document.createElement("canvas");
      sample.width = width;
      sample.height = height;
      const sctx = sample.getContext("2d")!;
      sctx.font = `${fontWeight} ${fontSize}px system-ui, sans-serif`;
      sctx.textAlign = "center";
      sctx.textBaseline = "middle";
      sctx.fillStyle = "#fff";
      sctx.fillText(text, width / 2, height / 2);

      const imageData = sctx.getImageData(0, 0, width, height).data;
      const particles: Particle[] = [];
      for (let y = 0; y < height; y += density) {
        for (let x = 0; x < width; x += density) {
          const alpha = imageData[(y * width + x) * 4 + 3];
          if (alpha > 128) {
            const angle = Math.random() * Math.PI * 2;
            const dist = scatter * (0.5 + Math.random() * 0.5);
            particles.push({
              x: x + Math.cos(angle) * dist,
              y: y + Math.sin(angle) * dist,
              startX: x + Math.cos(angle) * dist,
              startY: y + Math.sin(angle) * dist,
              targetX: x,
              targetY: y,
              delay: Math.random() * stagger,
              color: Math.random() > 0.7 ? highlightColor : color,
            });
          }
        }
      }

      let drawRafId: number;
      const drawStart = performance.now();

      const handlePointerMove = (e: PointerEvent) => {
        const rect = canvas.getBoundingClientRect();
        pointerRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      };
      const handlePointerLeave = () => {
        pointerRef.current = null;
      };
      canvas.addEventListener("pointermove", handlePointerMove);
      canvas.addEventListener("pointerleave", handlePointerLeave);

      const draw = (now: number) => {
        ctx.clearRect(0, 0, width, height);
        const elapsed = now - drawStart;

        for (const p of particles) {
          const localElapsed = reduceMotion
            ? gatherDuration
            : Math.min(Math.max(elapsed - p.delay, 0), gatherDuration);
          const progress = localElapsed / gatherDuration;
          const eased = 1 - Math.pow(1 - progress, 3);

          let gx = p.startX + (p.targetX - p.startX) * eased;
          let gy = p.startY + (p.targetY - p.startY) * eased;

          const pointer = pointerRef.current;
          if (pointer && progress >= 1) {
            const dx = gx - pointer.x;
            const dy = gy - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < repelRadius) {
              const force = (1 - dist / repelRadius) * 24;
              gx += (dx / (dist || 1)) * force;
              gy += (dy / (dist || 1)) * force;
            }
          }

          ctx.fillStyle = p.color;
          ctx.globalAlpha = 0.35 + 0.65 * progress;
          ctx.beginPath();
          ctx.arc(gx, gy, particleSize / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        drawRafId = requestAnimationFrame(draw);
      };
      drawRafId = requestAnimationFrame(draw);

      return () => {
        cancelAnimationFrame(drawRafId);
        canvas.removeEventListener("pointermove", handlePointerMove);
        canvas.removeEventListener("pointerleave", handlePointerLeave);
      };
    };

    const waitForLayout = () => {
      if (cancelled) return;
      const width = canvas.parentElement!.clientWidth;
      if (width === 0) {
        setupRafId = requestAnimationFrame(waitForLayout);
        return;
      }
      cleanupDraw = startDrawing(width);
    };
    setupRafId = requestAnimationFrame(waitForLayout);

    return () => {
      cancelled = true;
      cancelAnimationFrame(setupRafId);
      cleanupDraw?.();
    };
  }, [
    text,
    fontSize,
    fontWeight,
    color,
    highlightColor,
    particleSize,
    density,
    scatter,
    gatherDuration,
    stagger,
    repelRadius,
  ]);

  return (
    <div className={`particle-text ${className}`} style={{ width: "100%" }}>
      <canvas ref={canvasRef} />
    </div>
  );
}
