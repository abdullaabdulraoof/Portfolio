import { useEffect, useRef, useState } from 'react';
import { OFFICE_BG_URI, SPRITE_FRAMES } from '../data/portfolio';

type OfficeMode = 'auto' | 'coffee' | 'thinking' | 'done' | 'standing';
type OfficeAnim = 'walk_left' | 'walk_right' | 'standing' | 'coffee' | 'thinking' | 'done';

const ANIMS: Record<OfficeAnim, { seq: number[]; fps: number }> = {
  walk_left: { seq: [0, 1, 2, 3, 4, 5, 6, 7], fps: 10.5 },
  walk_right: { seq: [0, 1, 2, 3, 4, 5, 6, 7], fps: 10.5 },
  standing: { seq: [0, 1, 2, 2, 3, 4, 5, 6, 7], fps: 4.5 },
  coffee: { seq: [0, 1, 2, 3, 3, 4, 4, 5, 6, 6, 5, 0], fps: 4.5 },
  thinking: { seq: [0, 1, 2, 3, 4, 5, 5, 5, 4, 1], fps: 4.0 },
  done: { seq: [0, 1, 2, 3, 4, 5, 6, 7, 7, 7, 6, 7], fps: 5.0 },
};

const STATUS_LABELS: Record<OfficeAnim, string> = {
  walk_left: '🚶 Walking to next station',
  walk_right: '🚶 Walking to next station',
  standing: '🧍 Pausing in aisle',
  coffee: '☕ Coffee break at pantry',
  thinking: '💡 Planning at whiteboard',
  done: '📄 Work is done!',
};

interface Waypoint {
  x: number;
  y: number;
  stop: OfficeAnim | null;
  dur?: number;
}

const ROUTE: Waypoint[] = [
  { x: 0.16, y: 0.42, stop: 'coffee', dur: 3.2 },
  { x: 0.21, y: 0.48, stop: null },
  { x: 0.21, y: 0.63, stop: null },
  { x: 0.5, y: 0.63, stop: 'done', dur: 3.2 },
  { x: 0.79, y: 0.63, stop: 'standing', dur: 2.2 },
  { x: 0.79, y: 0.43, stop: null },
  { x: 0.72, y: 0.36, stop: null },
  { x: 0.54, y: 0.36, stop: 'thinking', dur: 3.4 },
  { x: 0.29, y: 0.36, stop: null },
  { x: 0.21, y: 0.48, stop: 'standing', dur: 2.2 },
  { x: 0.21, y: 0.9, stop: null },
  { x: 0.5, y: 0.91, stop: null },
  { x: 0.79, y: 0.9, stop: null },
  { x: 0.79, y: 0.63, stop: null },
  { x: 0.5, y: 0.63, stop: null },
  { x: 0.21, y: 0.63, stop: null },
  { x: 0.21, y: 0.48, stop: null },
];

const OFFICE_PILLS: { mode: OfficeMode; label: string }[] = [
  { mode: 'auto', label: '🔄 Auto' },
  { mode: 'coffee', label: '☕ Coffee' },
  { mode: 'thinking', label: '💡 Plan' },
  { mode: 'done', label: '📄 Done' },
  { mode: 'standing', label: '🧍 Stand' },
];

export function OfficeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modeRef = useRef<OfficeMode>('auto');
  const [mode, setMode] = useState<OfficeMode>('auto');
  const [statusLabel, setStatusLabel] = useState<string>(STATUS_LABELS.coffee);

  const handleModeChange = (nextMode: OfficeMode) => {
    modeRef.current = nextMode;
    setMode(nextMode);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 768;
    const H = 768;

    const bgImg = new Image();
    bgImg.src = OFFICE_BG_URI;

    const keys: OfficeAnim[] = ['walk_left', 'walk_right', 'standing', 'coffee', 'thinking', 'done'];
    const sprites: Record<OfficeAnim, HTMLImageElement[]> = {} as Record<OfficeAnim, HTMLImageElement[]>;
    keys.forEach((k) => {
      sprites[k] = SPRITE_FRAMES[k].map((src) => {
        const im = new Image();
        im.src = src;
        return im;
      });
    });

    let segIdx = 0;
    let segT = 0;
    let curX = ROUTE[0].x;
    let curY = ROUTE[0].y;
    let curAnim: OfficeAnim = 'coffee';
    let lastMode: OfficeMode = modeRef.current;
    let pauseTimer = 2.8;
    let frameStep = 0;
    let frameAccum = 0;
    let lastTime = performance.now();
    let rafId = 0;
    let destroyed = false;

    const syncStatus = (anim: OfficeAnim) => {
      setStatusLabel(STATUS_LABELS[anim] || '');
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      if (bgImg.complete && bgImg.naturalWidth > 0) {
        ctx.drawImage(bgImg, 0, 0, W, H);
      }

      const list = sprites[curAnim];
      const a = ANIMS[curAnim];
      const fIdx = a.seq[frameStep % a.seq.length];
      const spr = list && list[fIdx];

      const drawX = curX * W;
      const drawY = curY * H;
      const targetH = 136;

      ctx.save();
      ctx.fillStyle = 'rgba(28, 27, 25, 0.22)';
      ctx.beginPath();
      ctx.ellipse(drawX, drawY + 5, 26, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (spr && spr.complete && spr.naturalWidth > 0) {
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        const scale = targetH / spr.naturalHeight;
        const dw = spr.naturalWidth * scale;
        const dh = spr.naturalHeight * scale;
        ctx.drawImage(spr, drawX - dw / 2, drawY - dh * 0.94, dw, dh);
      }
    };

    const tick = (now: number) => {
      if (destroyed) return;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (modeRef.current !== lastMode) {
        lastMode = modeRef.current;
        if (lastMode !== 'auto') {
          curAnim = lastMode;
          frameStep = 0;
          frameAccum = 0;
          if (lastMode === 'coffee') {
            curX = 0.16;
            curY = 0.42;
          } else if (lastMode === 'thinking') {
            curX = 0.54;
            curY = 0.36;
          } else if (lastMode === 'done') {
            curX = 0.5;
            curY = 0.63;
          } else if (lastMode === 'standing') {
            curX = 0.21;
            curY = 0.48;
          }
          syncStatus(curAnim);
        } else {
          pauseTimer = 0;
        }
      }

      if (modeRef.current === 'auto') {
        if (pauseTimer > 0) {
          pauseTimer -= dt;
          if (pauseTimer <= 0) {
            segIdx = (segIdx + 1) % ROUTE.length;
            segT = 0;
            curX = ROUTE[segIdx].x;
            curY = ROUTE[segIdx].y;
          }
        } else {
          const from = ROUTE[segIdx];
          const to = ROUTE[(segIdx + 1) % ROUTE.length];
          const dist = Math.hypot(to.x - from.x, to.y - from.y);
          const speed = 0.14;
          const step = dist > 0.005 ? (speed * dt) / dist : 1;
          segT = Math.min(1, segT + step);
          curX = from.x + (to.x - from.x) * segT;
          curY = from.y + (to.y - from.y) * segT;

          const dir: OfficeAnim = to.x < from.x - 0.005 ? 'walk_left' : 'walk_right';
          if (curAnim !== dir) {
            curAnim = dir;
            frameStep = 0;
            frameAccum = 0;
            syncStatus(curAnim);
          }

          if (segT >= 1) {
            if (to.stop) {
              curAnim = to.stop;
              frameStep = 0;
              frameAccum = 0;
              pauseTimer = to.dur || 2.8;
              syncStatus(curAnim);
            } else {
              segIdx = (segIdx + 1) % ROUTE.length;
              segT = 0;
            }
          }
        }
      }

      const a = ANIMS[curAnim];
      frameAccum += dt * a.fps;
      if (frameAccum >= 1) {
        frameStep = (frameStep + Math.floor(frameAccum)) % a.seq.length;
        frameAccum -= Math.floor(frameAccum);
      }

      draw();
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="w-full rounded-2xl overflow-hidden border border-black/10 bg-[#e9e5dc] shadow-sm">
      <div className="relative w-full aspect-square max-w-[420px] mx-auto">
        <canvas ref={canvasRef} width={768} height={768} className="w-full h-full block" />
        <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-ink/80 backdrop-blur text-[10px] font-mono text-paper-bg">
          {statusLabel}
        </span>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-1.5 px-3 py-2.5 bg-white/85 border-t border-black/5">
        {OFFICE_PILLS.map((pill) => {
          const active = mode === pill.mode;
          return (
            <button
              key={pill.mode}
              type="button"
              onClick={() => handleModeChange(pill.mode)}
              className={
                active
                  ? 'px-2.5 py-1 rounded-full text-[11px] font-mono bg-ink text-paper-bg transition-colors'
                  : 'px-2.5 py-1 rounded-full text-[11px] font-mono bg-paper-card text-ink-muted hover:text-ink border border-paper-line transition-colors'
              }
            >
              {pill.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
