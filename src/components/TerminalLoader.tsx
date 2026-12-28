import { useEffect, useRef, useState } from 'react';

interface ScriptStep {
  cmd: string;
  out: string[];
  delayAfter: number;
}

const SCRIPT: ScriptStep[] = [
  {
    cmd: 'whoami',
    out: ['<span class="term-cmd font-medium">Abdulla AbdulRaoof</span> <span class="term-muted">— Software Developer &amp; AI Engineer</span>'],
    delayAfter: 260,
  },
  {
    cmd: 'cat profile.json',
    out: [
      '<span class="term-muted">{</span>',
      '  <span class="term-key">"location"</span>: <span class="term-str">"Abu Dhabi, United Arab Emirates"</span>,',
      '  <span class="term-key">"role"</span>:     <span class="term-str">"Software Developer @ CarvingSoft"</span>,',
      '  <span class="term-key">"degree"</span>:   <span class="term-str">"B.Tech CSE (2025) · OCI AI Foundations"</span>,',
      '  <span class="term-key">"stack"</span>:    <span class="term-str">["Angular", "React", "Next.js", "Node.js", "Python", "YOLOv8"]</span>,',
      '  <span class="term-key">"focus"</span>:    <span class="term-str">["Full-Stack", "RAG", "Agentic AI", "Edge IoT"]</span>',
      '<span class="term-muted">}</span>',
    ],
    delayAfter: 300,
  },
  {
    cmd: 'ls ./projects --count',
    out: ['<span class="term-ok">8 projects loaded</span> <span class="term-muted">(0101, Tekzo AI, Coolpex, Pest-Control IoT, Driver Mgmt...)</span>'],
    delayAfter: 240,
  },
  {
    cmd: 'contact --all',
    out: [
      '<span class="term-key">email</span>    <span class="term-str">abdullaabdulraoof66@gmail.com</span>',
      '<span class="term-key">github</span>   <span class="term-str">github.com/abdullaabdulraoof</span>',
      '<span class="term-key">linkedin</span> <span class="term-str">linkedin.com/in/abdullaabdulraoof</span>',
    ],
    delayAfter: 280,
  },
];

interface RenderedLine {
  id: number;
  type: 'cmd' | 'out';
  html?: string;
  cmdText?: string;
  mt?: boolean;
}

export function TerminalLoader() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);
  const [ready, setReady] = useState(false);
  const [lines, setLines] = useState<RenderedLine[]>([]);
  const [status, setStatus] = useState('Initializing session...');

  const bodyRef = useRef<HTMLDivElement | null>(null);
  const finishedRef = useRef(false);
  const readyRef = useRef(false);
  const exitedRef = useRef(false);
  const lineIdRef = useRef(1);

  const scrollBottom = () => {
    requestAnimationFrame(() => {
      if (bodyRef.current) {
        bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
      }
    });
  };

  const exitLoader = () => {
    if (exitedRef.current) return;
    exitedRef.current = true;
    finishedRef.current = true;
    setExiting(true);
    document.documentElement.classList.remove('term-lock');
    document.body.classList.remove('term-open');
    window.setTimeout(() => setVisible(false), 560);
  };

  const renderInstant = () => {
    finishedRef.current = true;
    readyRef.current = true;
    const all: RenderedLine[] = [];
    SCRIPT.forEach((step, idx) => {
      all.push({ id: lineIdRef.current++, type: 'cmd', cmdText: step.cmd, mt: idx > 0 });
      step.out.forEach((html) => {
        all.push({ id: lineIdRef.current++, type: 'out', html });
      });
    });
    setLines(all);
    setReady(true);
    setStatus('Session complete · Ready to explore');
    scrollBottom();
  };

  useEffect(() => {
    document.documentElement.classList.add('term-lock');
    document.body.classList.add('term-open');

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

    const onKey = (e: KeyboardEvent) => {
      if (exitedRef.current) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        exitLoader();
        return;
      }
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (!readyRef.current) {
          renderInstant();
        } else {
          exitLoader();
        }
      }
    };

    window.addEventListener('keydown', onKey);

    let cancelled = false;
    async function runReplay() {
      if (reducedMotion) {
        renderInstant();
        return;
      }
      setStatus('Replaying session... (click or press Enter to skip ahead)');
      await sleep(220);

      for (let i = 0; i < SCRIPT.length; i++) {
        if (finishedRef.current || cancelled) return;
        const step = SCRIPT[i];
        const cmdId = lineIdRef.current++;
        setLines((prev) => [...prev, { id: cmdId, type: 'cmd', cmdText: '', mt: i > 0 }]);
        scrollBottom();

        for (let c = 1; c <= step.cmd.length; c++) {
          if (finishedRef.current || cancelled) return;
          const partial = step.cmd.slice(0, c);
          setLines((prev) => prev.map((l) => (l.id === cmdId ? { ...l, cmdText: partial } : l)));
          scrollBottom();
          await sleep(24 + Math.random() * 24);
        }

        await sleep(140);

        for (let j = 0; j < step.out.length; j++) {
          if (finishedRef.current || cancelled) return;
          const outHtml = step.out[j];
          setLines((prev) => [...prev, { id: lineIdRef.current++, type: 'out', html: outHtml }]);
          scrollBottom();
          await sleep(45);
        }

        await sleep(step.delayAfter);
      }

      if (!finishedRef.current && !cancelled) {
        finishedRef.current = true;
        readyRef.current = true;
        setReady(true);
        setStatus('Session complete · Ready to explore');
        scrollBottom();
      }
    }

    runReplay();

    return () => {
      cancelled = true;
      window.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('term-lock');
      document.body.classList.remove('term-open');
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      id="terminal-loader"
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio terminal intro"
      className={`${exiting ? 'is-exiting' : ''} ${ready ? 'is-ready' : ''}`}
    >
      <div
        className="term-window"
        id="term-window"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest('button')) return;
          if (!readyRef.current) renderInstant();
        }}
      >
        <div className="term-titlebar">
          <div className="term-dots" aria-hidden="true">
            <span className="term-dot" style={{ background: '#e56b5d' }} />
            <span className="term-dot" style={{ background: '#e8b34c' }} />
            <span className="term-dot" style={{ background: '#56b868' }} />
          </div>
          <div className="text-[11px] text-[#6c6861] truncate px-2">abdulla@abudhabi: ~/portfolio — zsh</div>
          <button
            type="button"
            onClick={exitLoader}
            className="text-[11px] text-[#6c6861] hover:text-[#1c1b19] transition-colors flex items-center gap-1.5"
          >
            <span>Skip</span>
            <kbd className="term-kbd">Esc</kbd>
          </button>
        </div>

        <div className="term-body" ref={bodyRef}>
          {lines.map((line, index) => {
            const isLastCmdTyping = !ready && index === lines.length - 1 && line.type === 'cmd';
            if (line.type === 'cmd') {
              return (
                <div key={line.id} className={`term-line ${line.mt ? 'mt-2.5' : ''}`}>
                  <span className="term-prompt">abdulla@abudhabi</span>{' '}
                  <span className="term-muted">~</span>{' '}
                  <span className="term-prompt">❯</span>{' '}
                  <span className="term-cmd">{line.cmdText}</span>
                  {isLastCmdTyping && <span className="term-cursor" />}
                </div>
              );
            }
            return (
              <div
                key={line.id}
                className="term-line"
                dangerouslySetInnerHTML={{ __html: line.html || '' }}
              />
            );
          })}

          {ready && (
            <>
              <div className="term-line mt-3 term-ok">✓ Portfolio ready.</div>
              <div className="term-line mt-1 term-ready-banner">
                <span className="term-prompt">➜</span>{' '}
                <button type="button" onClick={exitLoader} className="term-enter-link">
                  Enter into website →
                </button>{' '}
                <span className="term-muted text-[11px]">
                  or press <kbd className="term-kbd">Enter</kbd>
                </span>
                <span className="term-cursor" />
              </div>
            </>
          )}
        </div>

        <div className="term-footer">
          <span className="term-muted truncate">
            {ready ? (
              <>
                Session complete · <span className="text-[#1c1b19] font-medium">Ready to explore</span>
              </>
            ) : (
              status
            )}
          </span>
          <span className="text-[10.5px] font-mono text-[#8c877f] shrink-0">Abu Dhabi · UAE</span>
        </div>
      </div>
    </div>
  );
}
