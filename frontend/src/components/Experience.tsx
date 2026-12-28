import { useState, type CSSProperties } from 'react';
import { ChevronDown } from 'lucide-react';
import { SPRITE_FRAMES } from '../data/portfolio';
import { SpriteCanvas } from './SpriteCanvas';

const EXP_SEQ = [0, 1, 2, 3, 4, 5, 6, 7];

export function Experience() {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    carvingsoft: true,
    infosys: false,
  });

  const toggle = (key: string) => {
    setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section id="experience" className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 border-t border-paper-line">
      <div className="reveal mb-10 flex items-end gap-4">
        <SpriteCanvas
          frames={SPRITE_FRAMES.experience}
          sequence={EXP_SEQ}
          fps={7.5}
          width={85}
          height={140}
          ariaLabel="Abdulla walking with briefcase"
          className="char-shadow scroll-parallax h-20 sm:h-24 w-auto object-contain shrink-0 select-none block"
        />
        <div>
          <div className="text-xs font-mono uppercase tracking-[0.14em] text-ink-soft">
            04 · Experience &amp; Education
          </div>
          <h2 className="display-tight text-3xl sm:text-4xl font-bold text-ink mt-1">Where I've worked</h2>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 reveal">
        <div className="lg:col-span-7 space-y-4">
          <div
            className={`acc-item stagger-child paper-card rounded-2xl overflow-hidden ${
              openItems.carvingsoft ? 'open' : ''
            }`}
            style={{ '--stagger-delay': '0ms' } as CSSProperties}
          >
            <button
              type="button"
              onClick={() => toggle('carvingsoft')}
              className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-semibold text-ink">
                    Software Developer — CarvingSoft Technologies Ltd
                  </h3>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#588d45]/15 text-[#3e6b2e]">
                    Current
                  </span>
                </div>
                <div className="text-xs font-mono text-ink-soft mt-1">
                  May 2025 – Dec 2026 · Angular · Node.js · MongoDB · AWS EC2
                </div>
              </div>
              <ChevronDown className="acc-chev w-5 h-5 text-ink-soft shrink-0" />
            </button>
            <div className="acc-body">
              <div className="acc-inner">
                <div className="px-6 pb-5 pt-2 border-t border-paper-line text-sm text-ink-muted space-y-2">
                  <p>
                    Built and deployed enterprise ERP/CRM systems including{' '}
                    <strong className="text-ink">Coolpex</strong> and{' '}
                    <strong className="text-ink">Driver Management System</strong>.
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
                    <li>Developed Angular, TypeScript &amp; JavaScript frontend modules.</li>
                    <li>Built Node.js/Express REST APIs, MongoDB, JWT auth &amp; RBAC.</li>
                    <li>Engineered real-time communication using Socket.IO &amp; WebSockets.</li>
                    <li>Service management, inventory, quotations/billing &amp; attendance.</li>
                    <li>Hosted on AWS EC2 with Linux, Nginx, and PM2.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div
            className={`acc-item stagger-child paper-card rounded-2xl overflow-hidden ${
              openItems.infosys ? 'open' : ''
            }`}
            style={{ '--stagger-delay': '90ms' } as CSSProperties}
          >
            <button
              type="button"
              onClick={() => toggle('infosys')}
              className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
            >
              <div>
                <h3 className="text-base font-semibold text-ink">Intern — Infosys Springboard</h3>
                <div className="text-xs font-mono text-ink-soft mt-1">
                  Nov 2024 – Jan 2025 · Industry Software Development Program
                </div>
              </div>
              <ChevronDown className="acc-chev w-5 h-5 text-ink-soft shrink-0" />
            </button>
            <div className="acc-body">
              <div className="acc-inner">
                <div className="px-6 pb-5 pt-2 border-t border-paper-line text-xs sm:text-sm text-ink-muted">
                  Completed hands-on full-stack development training and collaborative engineering modules.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="paper-card rounded-2xl p-6 space-y-1.5">
            <div className="text-xs font-mono text-ink-soft">Sep 2021 – Jun 2025</div>
            <h3 className="font-semibold text-ink">B.Tech — Computer Science &amp; Engineering</h3>
            <p className="text-xs text-ink-muted">M.E.S. College of Engineering &amp; Technology, Kerala · CGPA 6.87</p>
          </div>
          <div className="paper-card rounded-2xl p-6 space-y-1.5">
            <div className="text-xs font-mono text-clay">2025 Certification</div>
            <h3 className="font-semibold text-ink">OCI Certified AI Foundations Associate</h3>
            <p className="text-xs text-ink-muted">Oracle Cloud Infrastructure</p>
          </div>
        </div>
      </div>
    </section>
  );
}
