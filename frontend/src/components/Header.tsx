import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenResume: () => void;
}

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export function Header({ onOpenResume }: HeaderProps) {
  const [activeSection, setActiveSection] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled((window.scrollY || 0) > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const sectionIds = ['home', ...NAV_ITEMS.map((n) => n.id)];
    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];

    if (!('IntersectionObserver' in window) || !elements.length) {
      return () => window.removeEventListener('scroll', onScroll);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            setActiveSection(en.target.id);
          }
        });
      },
      { rootMargin: '-32% 0px -52% 0px', threshold: 0 }
    );
    elements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-paper-bg/90 backdrop-blur-md border-b border-paper-line/80 transition-shadow ${
        scrolled ? 'is-scrolled' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <a href="#home" className="font-bold tracking-[-0.03em] text-base text-ink shrink-0">
          Abdulla AbdulRaoof
        </a>

        <div className="flex items-center gap-5">
          <nav className="hidden md:flex items-center gap-5 text-[13px] font-medium text-ink-muted">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link hover:text-ink transition-colors ${activeSection === item.id ? 'active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-ink text-paper-bg hover:opacity-90 transition-opacity"
          >
            <span>CV</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden p-1.5 rounded-full border border-paper-line text-ink"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-paper-line bg-paper-bg px-5 py-3 space-y-1 text-sm text-ink-muted">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMobileOpen(false)}
              className="block py-2 hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
