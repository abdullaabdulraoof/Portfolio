import type { CSSProperties } from 'react';
import { Award, Calendar, Layers, ShieldCheck } from 'lucide-react';
import { SPRITE_FRAMES } from '../data/portfolio';
import { SpriteCanvas } from './SpriteCanvas';

const ABOUT_SEQ = [0, 1, 2, 3, 4, 5, 6, 7, 6, 5, 4, 3, 2, 1];

const KPI_CARDS = [
  {
    icon: Calendar,
    iconWrap: 'bg-[#3c58a8]/12 text-[#3c58a8]',
    value: '~2 yrs',
    label: 'Full Stack Production Dev',
  },
  {
    icon: Layers,
    iconWrap: 'bg-[#d96343]/12 text-[#d96343]',
    value: '8',
    label: 'Web, AI & IoT Projects',
  },
  {
    icon: ShieldCheck,
    iconWrap: 'bg-[#588d45]/12 text-[#588d45]',
    value: '38 / 38',
    label: '0101 Unit Tests · 4/4 PG Tests',
  },
  {
    icon: Award,
    iconWrap: 'bg-[#e8b410]/20 text-[#9a7600]',
    value: 'OCI',
    label: 'AI Foundations Certified (2025)',
  },
];

export function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 border-t border-paper-line">
      <div className="grid lg:grid-cols-12 gap-10 items-center reveal">
        <div className="lg:col-span-6 space-y-5">
          <div className="flex items-end gap-4">
            <SpriteCanvas
              frames={SPRITE_FRAMES.about}
              sequence={ABOUT_SEQ}
              fps={4.4}
              width={92}
              height={140}
              ariaLabel="Abdulla waving hello"
              className="char-shadow scroll-parallax h-20 sm:h-24 w-auto object-contain shrink-0 select-none block"
            />
            <div className="text-xs font-mono uppercase tracking-[0.14em] text-ink-soft pb-2">01 · About</div>
          </div>

          <h2 className="display-tight text-3xl sm:text-4xl font-bold text-ink">
            Production engineering meets <span className="editorial-italic font-normal text-clay">practical AI.</span>
          </h2>

          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            I focus on end-to-end software delivery: Angular/React/Next.js frontends, Node.js/NestJS/FastAPI backends,
            PostgreSQL &amp; MongoDB schemas, JWT/RBAC security, Socket.IO real-time updates, and AWS EC2 hosting—paired
            with hands-on RAG, FAISS, Ollama, Gemini API, and agentic systems.
          </p>

          <div className="flex items-center gap-4 pt-2">
            <div className="text-xs text-ink-muted leading-relaxed">
              <span className="hand-note text-xl text-clay block leading-none mb-1">Currently building 0101</span>
              A multi-tenant digital office where businesses connect, monitor, and visualize AI agents.
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
          {KPI_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="paper-card stagger-child rounded-2xl p-6 space-y-1.5"
                style={{ '--stagger-delay': `${idx * 90}ms` } as CSSProperties}
              >
                <div className={`w-9 h-9 rounded-full flex items-center justify-center mb-2 ${card.iconWrap}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="text-3xl font-bold display-tight text-ink">{card.value}</div>
                <div className="text-xs text-ink-muted">{card.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
