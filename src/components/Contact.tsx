import { ArrowUpRight, FileDown, Globe, Mail, Phone } from 'lucide-react';
import { SPRITE_FRAMES } from '../data/portfolio';
import { SpriteCanvas } from './SpriteCanvas';

const PHONE_SEQ = [0, 0, 1, 2, 3, 4, 3, 4, 5, 6, 7, 7, 6, 5, 4, 3, 2, 1];

interface ContactProps {
  onOpenContact: () => void;
  onCopy: (text: string) => void;
  onDownloadPdf: () => void;
}

export function Contact({ onOpenContact, onCopy, onDownloadPdf }: ContactProps) {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 border-t border-paper-line">
      <div className="grid md:grid-cols-12 gap-8 items-center reveal">
        <div className="md:col-span-5 space-y-4">
          <div className="text-xs font-mono uppercase tracking-[0.14em] text-ink-soft">05 · Contact</div>
          <h2 className="display-tight text-3xl sm:text-4xl font-bold text-ink">
            Have a role or project? <span className="editorial-italic font-normal text-clay">Let's talk.</span>
          </h2>
          <p className="text-sm text-ink-muted leading-relaxed">
            Based in Abu Dhabi, UAE. Open to Full Stack Developer, AI Integration, and Backend opportunities.
          </p>
          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink text-paper-bg text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <span>Send a Message</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <div className="md:col-span-4 paper-card rounded-2xl p-5 flex items-center gap-4">
          <SpriteCanvas
            frames={SPRITE_FRAMES.phone}
            sequence={PHONE_SEQ}
            fps={4.6}
            width={129}
            height={186}
            ariaLabel="Abdulla 2D character answering a phone call"
            className="char-shadow scroll-parallax w-24 h-24 sm:w-28 sm:h-28 object-contain shrink-0 select-none block"
          />
          <p className="editorial-italic text-lg leading-snug text-ink">
            “Grab a coffee and let's build something useful.”
          </p>
        </div>

        <div className="md:col-span-3 space-y-2.5 text-xs">
          <button
            type="button"
            onClick={() => onCopy('abdullaabdulraoof66@gmail.com')}
            title="Copy email"
            className="group w-full flex items-center gap-2.5 p-2 rounded-xl bg-paper-card border border-paper-line hover:border-clay/50 text-ink hover:text-clay transition-all text-left font-medium shadow-sm"
          >
            <span className="w-8 h-8 rounded-lg bg-clay-soft text-clay flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4" />
            </span>
            <span className="truncate">abdullaabdulraoof66@gmail.com</span>
          </button>

          <button
            type="button"
            onClick={() => onCopy('+971 50 968 7916')}
            title="Copy phone number"
            className="group w-full flex items-center gap-2.5 p-2 rounded-xl bg-paper-card border border-paper-line hover:border-clay/50 text-ink hover:text-clay transition-all text-left font-medium shadow-sm"
          >
            <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4" />
            </span>
            <span>+971 50 968 7916</span>
          </button>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <a
              href="https://www.linkedin.com/in/abdullaabdulraoof/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="w-9 h-9 rounded-full bg-paper-card border border-paper-line flex items-center justify-center text-[#0a66c2] hover:border-[#0a66c2]/50 hover:bg-[#0a66c2]/5 transition-colors shadow-sm"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
            <a
              href="https://github.com/abdullaabdulraoof"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="w-9 h-9 rounded-full bg-paper-card border border-paper-line flex items-center justify-center text-ink hover:border-ink/40 hover:bg-paper-subtle transition-colors shadow-sm"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
              </svg>
            </a>
            <a
              href="https://abdullaabdulraoof.github.io/portfolio/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Portfolio website"
              title="Portfolio"
              className="w-9 h-9 rounded-full bg-paper-card border border-paper-line flex items-center justify-center text-ink hover:border-clay/50 hover:text-clay transition-colors shadow-sm"
            >
              <Globe className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={onDownloadPdf}
              aria-label="Download Resume PDF"
              title="Download Resume (PDF)"
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-ink text-paper-bg hover:bg-clay text-[11px] font-medium transition-colors shadow-sm"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Resume PDF</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
