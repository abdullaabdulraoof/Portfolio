import { useCallback, useRef, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { ContactModal } from './components/ContactModal';
import { Experience } from './components/Experience';
import { GyroCursor } from './components/GyroCursor';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectModal } from './components/ProjectModal';
import { Projects } from './components/Projects';
import { ResumeModal } from './components/ResumeModal';
import { ScrollChrome, Toast, type ToastType } from './components/ScrollChrome';
import { Skills } from './components/Skills';
import { TerminalLoader } from './components/TerminalLoader';
import { useScrollChoreography } from './hooks/useScrollReveal';

export default function App() {
  useScrollChoreography();

  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const [toastMsg, setToastMsg] = useState('Copied');
  const [toastType, setToastType] = useState<ToastType>('success');
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string, type: ToastType = 'success') => {
    setToastMsg(msg);
    setToastType(type);
    setToastVisible(true);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastVisible(false), type === 'error' ? 3500 : 2600);
  }, []);

  const copyText = useCallback(
    (text: string) => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(() => showToast(`Copied: ${text}`))
          .catch(() => {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            try {
              document.execCommand('copy');
              showToast(`Copied: ${text}`);
            } catch {
              // ignore
            }
            document.body.removeChild(ta);
          });
      }
    },
    [showToast]
  );

  const downloadResumePdf = useCallback(() => {
    const a = document.createElement('a');
    a.href = '/Abdulla_Abdul_Raoof.pdf';
    a.download = 'Abdulla Abdul Raoof.pdf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast('Downloading resume PDF');
  }, [showToast]);

  return (
    <>
      <a href="#projects" className="skip-link">
        Skip to projects
      </a>

      <TerminalLoader />
      <ScrollChrome />
      <Toast message={toastMsg} visible={toastVisible} type={toastType} />
      <GyroCursor />

      <Header onOpenResume={() => setResumeOpen(true)} />

      <main>
        <Hero onOpenResume={() => setResumeOpen(true)} onShowToast={showToast} />
        <About />
        <Skills />
        <Projects onSelectProject={(id) => setSelectedProjectId(id)} />
        <Experience />
        <Contact
          onOpenContact={() => setContactOpen(true)}
          onCopy={copyText}
          onDownloadPdf={downloadResumePdf}
        />
      </main>

      <footer className="border-t border-paper-line py-7 text-xs text-ink-soft">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© 2026 Abdulla AbdulRaoof</span>
          <span className="font-mono">Abu Dhabi, United Arab Emirates</span>
        </div>
      </footer>

      <ProjectModal
        projectId={selectedProjectId}
        onClose={() => setSelectedProjectId(null)}
        onSelectProject={(id) => setSelectedProjectId(id)}
      />

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        onShowToast={showToast}
      />

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onDownloadPdf={downloadResumePdf}
        onShowToast={showToast}
      />
    </>
  );
}
