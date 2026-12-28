import type { CSSProperties } from 'react';
import { PROJECTS, PROJECT_STACKS, SPRITE_FRAMES } from '../data/portfolio';
import { SpriteCanvas } from './SpriteCanvas';

const PROJECTS_SEQ = [0, 1, 2, 3, 4, 5, 6, 7, 6, 5, 4, 3, 2, 1];

interface ProjectsProps {
  onSelectProject: (projectId: string) => void;
}

export function Projects({ onSelectProject }: ProjectsProps) {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 border-t border-paper-line">
      <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div className="flex items-end gap-4">
          <SpriteCanvas
            frames={SPRITE_FRAMES.projects}
            sequence={PROJECTS_SEQ}
            fps={4.2}
            width={134}
            height={144}
            ariaLabel="Abdulla planning projects on whiteboard"
            className="char-shadow scroll-parallax h-20 sm:h-24 w-auto object-contain shrink-0 select-none block"
          />
          <div>
            <div className="text-xs font-mono uppercase tracking-[0.14em] text-ink-soft">03 · Selected Work</div>
            <h2 className="display-tight text-3xl sm:text-4xl font-bold text-ink mt-1">Projects I've built</h2>
            <p className="text-sm text-ink-muted mt-1.5">
              Hover any category stack to fan it open. Click a card for full details &amp; live preview.
            </p>
          </div>
        </div>
        <span className="text-[11px] font-mono text-ink-soft bg-paper-subtle border border-paper-line px-3 py-1.5 rounded-full w-fit">
          3 Stacks · 8 Builds
        </span>
      </div>

      <div className="reveal fh-grid" id="fh-grid">
        {PROJECT_STACKS.map((stack, stackIdx) => {
          const projs = stack.ids
            .map((id) => PROJECTS.find((p) => p.id === id))
            .filter((p): p is NonNullable<typeof p> => Boolean(p));
          const n = projs.length;

          return (
            <div
              key={stack.key}
              className="fh-stack-wrap stagger-child"
              style={{ '--stagger-delay': `${stackIdx * 90}ms` } as CSSProperties}
            >
              <div className="fh-deck">
                {projs.map((p, i) => {
                  const mid = (n - 1) / 2;
                  const off = i - mid;
                  const restX = (off * 6).toFixed(1);
                  const restY = (Math.abs(off) * 4).toFixed(1);
                  const restRot = (off * 4.5).toFixed(1);
                  const restZ = 10 - i;

                  const fanX = (off * (n === 2 ? 78 : 74)).toFixed(1);
                  const fanY = (Math.abs(off) * 14 - 8).toFixed(1);
                  const fanRot = (off * (n === 2 ? 10 : 12)).toFixed(1);

                  return (
                    <button
                      key={p.id}
                      type="button"
                      className="fh-card"
                      aria-label={`Open ${p.title}`}
                      onClick={() => onSelectProject(p.id)}
                      style={
                        {
                          '--fh-tint': p.palette.bg,
                          '--fh-ink': p.palette.ink,
                          '--rest-x': `${restX}px`,
                          '--rest-y': `${restY}px`,
                          '--rest-rot': `${restRot}deg`,
                          '--rest-z': restZ,
                          '--fan-x': `${fanX}px`,
                          '--fan-y': `${fanY}px`,
                          '--fan-rot': `${fanRot}deg`,
                        } as CSSProperties
                      }
                    >
                      <div className="fh-card-top">
                        <span>{p.num}</span>
                        <span>↗</span>
                      </div>
                      <div className={`fh-thumb ${p.isPortrait ? 'is-portrait' : ''}`}>
                        {p.img && <img src={p.img} alt={p.title} draggable={false} />}
                      </div>
                      <div className="fh-card-title">{p.title}</div>
                    </button>
                  );
                })}
              </div>

              <div className="fh-stack-meta">
                <span className="fh-stack-badge">
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: 99,
                      background: stack.dot,
                      display: 'inline-block',
                    }}
                  />
                  {stack.num} · {projs.length} builds
                </span>
                <h3 className="fh-stack-title">{stack.title}</h3>
                <p className="fh-stack-desc">{stack.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
