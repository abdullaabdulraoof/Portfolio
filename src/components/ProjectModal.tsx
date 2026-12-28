import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { OfficeCanvas } from './OfficeCanvas';

interface ProjectModalProps {
  projectId: string | null;
  onClose: () => void;
  onSelectProject: (id: string) => void;
}

export function ProjectModal({ projectId, onClose, onSelectProject }: ProjectModalProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const currentIdx = projectId ? PROJECTS.findIndex((p) => p.id === projectId) : -1;
  const project = currentIdx >= 0 ? PROJECTS[currentIdx] : null;

  useEffect(() => {
    if (!project) {
      document.documentElement.classList.remove('modal-lock');
      return;
    }

    document.documentElement.classList.add('modal-lock');
    if (panelRef.current) panelRef.current.scrollTop = 0;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
        onSelectProject(prev.id);
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const next = PROJECTS[(currentIdx + 1) % PROJECTS.length];
        onSelectProject(next.id);
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('modal-lock');
    };
  }, [project, currentIdx, onClose, onSelectProject]);

  const isOpen = Boolean(project);
  const counterText = project
    ? `${String(currentIdx + 1).padStart(2, '0')} / ${String(PROJECTS.length).padStart(2, '0')}`
    : '';

  return (
    <div
      id="project-modal"
      className={`modal-backdrop fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-ink/45 backdrop-blur-sm ${
        isOpen ? 'is-open' : ''
      }`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        className="modal-panel w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-paper-card border border-paper-line shadow-2xl"
      >
        {project && (
          <div className="grid lg:grid-cols-12 min-h-[480px]">
            <div
              className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-8"
              style={{ background: project.palette.bg, color: project.palette.ink }}
            >
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.12em] opacity-80">
                <span>
                  {project.num} · {project.tag}
                </span>
                <span>{counterText}</span>
              </div>

              <div className="my-5">
                {project.id === 'p0101' ? (
                  <OfficeCanvas />
                ) : project.img ? (
                  <div className="w-full rounded-2xl overflow-hidden border border-black/10 bg-white shadow-sm">
                    <img
                      src={project.img}
                      alt={project.title}
                      className="w-full h-auto max-h-[420px] object-contain block mx-auto"
                    />
                  </div>
                ) : null}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full bg-white/85 border border-black/5 text-[11.5px] font-mono"
                    style={{ color: project.palette.ink }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 bg-paper-card border-t lg:border-t-0 lg:border-l border-paper-line">
              <div>
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-paper-line">
                  <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-clay">{project.tag}</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-mono text-ink-soft mr-1">Project {project.num}</span>
                    <button
                      type="button"
                      className="pm-nav-btn"
                      aria-label="Previous project"
                      onClick={() =>
                        onSelectProject(PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length].id)
                      }
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      className="pm-nav-btn"
                      aria-label="Next project"
                      onClick={() => onSelectProject(PROJECTS[(currentIdx + 1) % PROJECTS.length].id)}
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="ml-0.5 w-8 h-8 rounded-full border border-paper-line flex items-center justify-center text-ink-muted hover:text-ink hover:bg-paper-subtle transition-colors"
                      aria-label="Close modal"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-ink tracking-tight mt-5 leading-tight">{project.title}</h3>
                <p className="text-[13.5px] text-ink-muted leading-relaxed mt-3 pb-5 border-b border-paper-line">
                  {project.desc}
                </p>

                <div className="mt-5 text-[13px] text-ink-muted leading-relaxed">
                  {project.id === 'p0101' ? (
                    <div className="space-y-2.5 text-left">
                      <div className="grid grid-cols-[88px_1fr] gap-2 items-baseline text-[12.5px] leading-relaxed">
                        <span className="font-mono text-[10.5px] uppercase tracking-wider text-ink-soft">Built</span>
                        <span className="text-ink-muted">{project.builtSummary}</span>
                      </div>
                      <div className="grid grid-cols-[88px_1fr] gap-2 items-baseline text-[12.5px] leading-relaxed">
                        <span className="font-mono text-[10.5px] uppercase tracking-wider text-ink-soft">
                          Verified
                        </span>
                        <span className="text-ink font-medium">{project.verifiedSummary}</span>
                      </div>
                      <div className="p-3 rounded-xl bg-clay-soft border border-clay/25 text-clay text-[11.5px] leading-snug">
                        <strong className="font-semibold">Honest distinction:</strong> {project.honestNote}
                      </div>
                    </div>
                  ) : (
                    <p>{project.detailsText}</p>
                  )}
                </div>
              </div>

              <div className="pt-5 mt-6 border-t border-paper-line flex flex-wrap gap-1.5">
                {project.tags.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-full bg-paper-bg border border-paper-line text-[11px] font-mono text-ink-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
