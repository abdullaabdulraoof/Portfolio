import type { CSSProperties } from 'react';
import { SKILL_COLUMNS, SPRITE_FRAMES } from '../data/portfolio';
import { SpriteCanvas } from './SpriteCanvas';

const SKILLS_SEQ = [0, 1, 2, 3, 4, 5, 6, 7];

export function Skills() {
  return (
    <section id="skills" className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 border-t border-paper-line">
      <div className="reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
        <div className="flex items-end gap-4">
          <SpriteCanvas
            frames={SPRITE_FRAMES.skills}
            sequence={SKILLS_SEQ}
            fps={6.2}
            width={114}
            height={140}
            ariaLabel="Abdulla coding at desk"
            className="char-shadow scroll-parallax h-20 sm:h-24 w-auto object-contain shrink-0 select-none block"
          />
          <div>
            <div className="text-xs font-mono uppercase tracking-[0.14em] text-ink-soft">02 · Skills</div>
            <h2 className="display-tight text-3xl sm:text-4xl font-bold text-ink mt-1">Technical strengths</h2>
          </div>
        </div>
        <p className="text-xs text-ink-muted max-w-sm">
          Qualitative evidence levels from shipped work, 0101, and prototypes—not formal test scores.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-x-10 gap-y-6 reveal">
        {SKILL_COLUMNS.map((col, colIdx) => (
          <div
            key={colIdx}
            className="space-y-5 stagger-child"
            style={{ '--stagger-delay': `${colIdx * 90}ms` } as CSSProperties}
          >
            {col.map((skill) => (
              <div key={skill.label}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium text-ink">{skill.label}</span>
                  <span className="text-[11px] font-mono text-ink-soft">{skill.level}</span>
                </div>
                <div className="h-1.5 rounded-full bg-paper-line overflow-hidden">
                  <div
                    className={`skill-fill h-full rounded-full ${skill.colorClass}`}
                    style={{ '--target-w': skill.targetWidth } as CSSProperties}
                  />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      <p className="reveal text-xs text-ink-muted mt-8">
        Currently exploring <span className="font-mono text-ink">LangGraph</span> and{' '}
        <span className="font-mono text-ink">MCP</span> concepts (listed strictly as learning, not production
        expertise).
      </p>
    </section>
  );
}
