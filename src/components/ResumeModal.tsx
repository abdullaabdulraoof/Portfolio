import { useEffect } from 'react';
import { Download, FileText, Printer, X } from 'lucide-react';
import { RESUME_TXT } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  onDownloadPdf: () => void;
  onShowToast: (msg: string) => void;
}

export function ResumeModal({ open, onClose, onDownloadPdf, onShowToast }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleDownloadTxt = () => {
    const blob = new Blob([RESUME_TXT], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Abdulla_AbdulRaoof_Resume.txt';
    a.click();
    URL.revokeObjectURL(url);
    onShowToast('Resume downloaded');
  };

  return (
    <div
      id="resume-modal"
      className={`modal-backdrop fixed inset-0 z-[80] flex items-center justify-center p-4 bg-ink/45 backdrop-blur-sm ${
        open ? 'is-open' : ''
      }`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-paper-card border border-paper-line shadow-2xl">
        <div className="no-print sticky top-0 flex flex-wrap items-center justify-between gap-2 px-6 py-3.5 bg-paper-card/95 backdrop-blur border-b border-paper-line">
          <span className="text-sm font-semibold text-ink">Resume — Abdulla AbdulRaoof</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onDownloadPdf}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-ink text-paper-bg hover:bg-clay transition-colors"
            >
              <Download className="w-3.5 h-3.5" /> PDF
            </button>
            <button
              type="button"
              onClick={handleDownloadTxt}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-paper-line text-ink hover:bg-paper-subtle"
            >
              <FileText className="w-3.5 h-3.5" /> .TXT
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-ink text-paper-bg hover:opacity-90"
            >
              <Printer className="w-3.5 h-3.5" /> Print / PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="w-8 h-8 rounded-full border border-paper-line flex items-center justify-center text-ink-muted hover:text-ink"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div id="resume-print-area" className="p-7 sm:p-10 text-sm leading-relaxed space-y-5 text-ink">
          <div className="border-b border-paper-line pb-4">
            <h2 className="text-2xl font-bold display-tight">Abdulla AbdulRaoof</h2>
            <p className="editorial-italic text-lg text-clay">Software Developer &amp; AI Engineer</p>
            <p className="text-xs text-ink-muted mt-1">
              Abu Dhabi, UAE · abdullaabdulraoof66@gmail.com · +971 50 968 7916 · github.com/abdullaabdulraoof
            </p>
          </div>

          <div>
            <h3 className="text-[11px] font-mono uppercase tracking-widest text-ink-soft mb-1">Summary</h3>
            <p className="text-xs text-ink-muted">
              Full Stack Software Developer (~2 yrs) specializing in Angular, React/Next.js, TypeScript, Node.js,
              NestJS, MongoDB, PostgreSQL, Socket.IO, AWS EC2, RAG (FAISS, Ollama, Gemini API), and multi-tenant AI
              agent architecture (0101).
            </p>
          </div>

          <div>
            <h3 className="text-[11px] font-mono uppercase tracking-widest text-ink-soft mb-1">Experience</h3>
            <p className="font-semibold text-xs sm:text-sm">
              Software Developer — Carvingsoft Technologies Pvt. Ltd. (May 2025 – Dec 2026)
            </p>
            <p className="text-xs text-ink-muted mt-1">
              Delivered Coolpex ERP/CRM and Driver Management System with Angular, Node.js, Express, MongoDB, JWT/RBAC,
              Socket.IO, hosted on AWS EC2 with Linux, Nginx, and PM2.
            </p>
            <p className="font-semibold text-xs sm:text-sm mt-2.5">
              Intern — Infosys Springboard (Nov 2024 – Jan 2025)
            </p>
          </div>

          <div>
            <h3 className="text-[11px] font-mono uppercase tracking-widest text-ink-soft mb-1">Projects</h3>
            <ul className="list-disc pl-5 text-xs space-y-1 text-ink-muted">
              <li>
                <strong className="text-ink">0101:</strong> Multi-tenant AI Agent Office Platform (Next.js, NestJS,
                PostgreSQL 17, Prisma, Docker, Gemini API; 38/38 unit &amp; 4/4 live PG tests; external task dispatch
                planned).
              </li>
              <li>
                <strong className="text-ink">Tekzo AI:</strong> MERN + FastAPI e-commerce assistant with RAG, FAISS,
                Ollama &amp; Razorpay.
              </li>
              <li>
                <strong className="text-ink">Coolpex ERP/CRM &amp; Driver Management System:</strong> Production client
                web apps.
              </li>
              <li>
                <strong className="text-ink">AI Pest Detection, Traffic Sign Detection &amp; Vision Aid:</strong>{' '}
                Python, YOLOv8, Raspberry Pi &amp; sensors.
              </li>
              <li>
                <strong className="text-ink">Gemini 2.5 Flash Python Agent:</strong> Pydantic structured outputs, tool
                allowlisting &amp; step limits.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-mono uppercase tracking-widest text-ink-soft mb-1">
              Education &amp; Certification
            </h3>
            <p className="text-xs text-ink-muted">
              B.Tech CSE — M.E.S. College of Engineering &amp; Technology, Kerala (2021–2025, CGPA 6.87) · OCI Certified
              AI Foundations Associate (2025)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
