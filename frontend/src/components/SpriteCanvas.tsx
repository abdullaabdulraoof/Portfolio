import { useEffect, useRef } from 'react';

interface SpriteCanvasProps {
  frames: string[];
  sequence: number[];
  fps: number;
  width: number;
  height: number;
  ariaLabel: string;
  className?: string;
}

export function SpriteCanvas({
  frames,
  sequence,
  fps,
  width,
  height,
  ariaLabel,
  className = '',
}: SpriteCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const imgs = frames.map((src) => {
      const im = new Image();
      im.src = src;
      return im;
    });

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let idx = 0;
    let last = performance.now();
    let acc = 0;
    let rafId = 0;
    let mounted = true;

    const draw = (frameIdx: number) => {
      const im = imgs[frameIdx];
      if (!im || !im.complete || !im.naturalWidth) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(im, 0, 0, canvas.width, canvas.height);
    };

    const onFirstLoad = () => {
      if (mounted) draw(sequence[0] ?? 0);
    };
    if (imgs[0]) {
      imgs[0].addEventListener('load', onFirstLoad);
      if (imgs[0].complete) draw(sequence[0] ?? 0);
    }

    if (!reduced) {
      const tick = (now: number) => {
        if (!mounted) return;
        const dt = Math.min(0.1, (now - last) / 1000);
        last = now;
        acc += dt * fps;
        if (acc >= 1) {
          idx = (idx + Math.floor(acc)) % sequence.length;
          acc -= Math.floor(acc);
          draw(sequence[idx]);
        }
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      mounted = false;
      if (rafId) cancelAnimationFrame(rafId);
      if (imgs[0]) imgs[0].removeEventListener('load', onFirstLoad);
    };
  }, [frames, sequence, fps]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      aria-label={ariaLabel}
      className={className}
    />
  );
}
