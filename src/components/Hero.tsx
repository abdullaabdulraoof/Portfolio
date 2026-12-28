import { useEffect, useRef, useState } from 'react';
import { ArrowDown, Download } from 'lucide-react';
import { SPRITE_FRAMES } from '../data/portfolio';

type HeroAnimKey = 'coffee' | 'thinking' | 'done' | 'standing';
type HeroMode = 'auto' | HeroAnimKey;

const HERO_ANIMS: Record<HeroAnimKey, { seq: number[]; fps: number; cycleDur: number }> = {
  standing: { seq: [0, 1, 2, 2, 3, 4, 5, 6, 7], fps: 4.5, cycleDur: 3.4 },
  coffee: { seq: [0, 1, 2, 3, 3, 4, 4, 5, 6, 6, 5, 0], fps: 4.5, cycleDur: 3.8 },
  thinking: { seq: [0, 1, 2, 3, 4, 5, 5, 5, 4, 1], fps: 4.2, cycleDur: 3.8 },
  done: { seq: [0, 1, 2, 3, 4, 5, 6, 7, 7, 7, 6, 7], fps: 5.0, cycleDur: 3.8 },
};

const CYCLE_ORDER: HeroAnimKey[] = ['coffee', 'thinking', 'done', 'standing'];

const PILLS: { mode: HeroMode; label: string }[] = [
  { mode: 'auto', label: '🔄 Auto' },
  { mode: 'coffee', label: '☕ Coffee' },
  { mode: 'thinking', label: '💡 Think' },
  { mode: 'done', label: '📄 Work Done' },
  { mode: 'standing', label: '🧍 Stand' },
];

interface HeroProps {
  onOpenResume: () => void;
  onShowToast: (msg: string) => void;
}

export function Hero({ onOpenResume, onShowToast }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modeRef = useRef<HeroMode>('auto');
  const cycleIdxRef = useRef(0);
  const currentAnimRef = useRef<HeroAnimKey>('coffee');
  const stepRef = useRef(0);
  const accumRef = useRef(0);
  const cycleTimerRef = useRef(HERO_ANIMS.coffee.cycleDur);

  const [mode, setMode] = useState<HeroMode>('auto');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const images: Record<HeroAnimKey, HTMLImageElement[]> = {
      standing: [],
      coffee: [],
      thinking: [],
      done: [],
    };

    let firstDrawn = false;
    const drawCurrent = () => {
      const anim = HERO_ANIMS[currentAnimRef.current];
      const frameIdx = anim.seq[stepRef.current % anim.seq.length];
      const img = images[currentAnimRef.current][frameIdx];
      if (!img || !img.complete || img.naturalWidth === 0) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    };

    (Object.keys(HERO_ANIMS) as HeroAnimKey[]).forEach((name) => {
      images[name] = SPRITE_FRAMES[name].map((src, idx) => {
        const img = new Image();
        img.onload = () => {
          if (!firstDrawn && name === 'coffee' && idx === 0) {
            firstDrawn = true;
            drawCurrent();
          }
        };
        img.src = src;
        return img;
      });
    });

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lastTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!reduced) {
        if (modeRef.current === 'auto') {
          cycleTimerRef.current -= dt;
          if (cycleTimerRef.current <= 0) {
            cycleIdxRef.current = (cycleIdxRef.current + 1) % CYCLE_ORDER.length;
            const next = CYCLE_ORDER[cycleIdxRef.current];
            currentAnimRef.current = next;
            stepRef.current = 0;
            accumRef.current = 0;
            cycleTimerRef.current = HERO_ANIMS[next].cycleDur;
            drawCurrent();
          }
        }

        const a = HERO_ANIMS[currentAnimRef.current];
        accumRef.current += dt * a.fps;
        if (accumRef.current >= 1) {
          stepRef.current = (stepRef.current + Math.floor(accumRef.current)) % a.seq.length;
          accumRef.current -= Math.floor(accumRef.current);
          drawCurrent();
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleSelectMode = (nextMode: HeroMode) => {
    modeRef.current = nextMode;
    setMode(nextMode);
    if (nextMode === 'auto') {
      cycleTimerRef.current = HERO_ANIMS[currentAnimRef.current].cycleDur;
    } else {
      currentAnimRef.current = nextMode;
      stepRef.current = 0;
      accumRef.current = 0;
      cycleTimerRef.current = HERO_ANIMS[nextMode].cycleDur;
    }
  };

  const handleCharacterClick = () => {
    cycleIdxRef.current = (cycleIdxRef.current + 1) % CYCLE_ORDER.length;
    const next = CYCLE_ORDER[cycleIdxRef.current];
    currentAnimRef.current = next;
    stepRef.current = 0;
    accumRef.current = 0;
    cycleTimerRef.current = HERO_ANIMS[next].cycleDur;

    if (modeRef.current !== 'auto') {
      modeRef.current = next;
      setMode(next);
    }

    if (next === 'done') onShowToast('Work is done! Check out the projects below.');
    else if (next === 'coffee') onShowToast('Taking a quick coffee break.');
    else if (next === 'thinking') onShowToast('Planning the next architecture...');
  };

  return (
    <section
      id="home"
      className="max-w-5xl mx-auto px-5 sm:px-8 pt-16 pb-20 sm:pt-24 sm:pb-24 text-center flex flex-col justify-center"
    >
      <div className="hero-in hd1 max-w-4xl mx-auto pt-2 pb-8 sm:pt-4 sm:pb-10">
        <h1 className="display-tight font-bold text-4xl sm:text-6xl lg:text-[4.3rem] text-ink leading-[1.15]">
          I engineer
          <span
            role="button"
            tabIndex={0}
            onClick={handleCharacterClick}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleCharacterClick();
              }
            }}
            className="inline-block w-[50px] h-[80px] sm:w-[68px] sm:h-[108px] cursor-pointer select-none -ml-0.5 sm:-ml-1 mr-0.5"
            style={{ verticalAlign: '-4px' }}
            title="Click to switch animation"
          >
            <canvas
              ref={canvasRef}
              width={160}
              height={256}
              className="w-full h-full block pointer-events-none"
              style={{ filter: 'drop-shadow(0 6px 10px rgba(28,27,25,0.14))' }}
            />
          </span>
          <span className="editorial-italic font-normal text-clay">intelligent</span>
          <br className="hidden sm:block" />
          web &amp; AI systems.
        </h1>
      </div>

      <div className="hero-in hd2 flex flex-wrap items-center justify-center gap-1.5 mb-2">
        {PILLS.map((pill) => {
          const active = mode === pill.mode;
          return (
            <button
              key={pill.mode}
              type="button"
              onClick={() => handleSelectMode(pill.mode)}
              className={
                active
                  ? 'px-3 py-1.5 rounded-full text-[11px] font-mono bg-ink text-paper-bg transition-colors'
                  : 'px-3 py-1.5 rounded-full text-[11px] font-mono border border-paper-line bg-paper-card text-ink-muted hover:text-ink transition-colors'
              }
            >
              {pill.label}
            </button>
          );
        })}
      </div>

      <p className="hero-in hd3 text-base sm:text-lg text-ink-muted max-w-2xl mx-auto mt-6 leading-relaxed">
        Software Developer &amp; AI Engineer with ~2 years of production experience across Angular, React/Next.js,
        Node.js, NestJS, AWS EC2, RAG pipelines, and <strong className="text-ink font-semibold">0101</strong>—a
        multi-tenant AI agent office platform.
      </p>

      <div className="hero-in hd4 flex flex-wrap items-center justify-center gap-3 mt-8">
        <a
          href="#projects"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ink text-paper-bg text-sm font-medium hover:opacity-90 transition-opacity shadow-sm"
        >
          <span>View Selected Work</span>
          <ArrowDown className="w-4 h-4" />
        </a>
        <button
          type="button"
          onClick={onOpenResume}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-paper-card border border-paper-line text-sm font-medium text-ink hover:border-ink/30 transition-colors"
        >
          <span>Download CV</span>
          <Download className="w-4 h-4" />
        </button>
      </div>

      <div className="hero-in hd5 mt-12 flex justify-center">
        <a href="#about" aria-label="Scroll to about" className="text-ink-soft hover:text-ink transition-colors">
          <ArrowDown className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
}
