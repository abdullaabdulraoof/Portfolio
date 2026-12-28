import { useEffect, useState, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { Loader2, X } from 'lucide-react';
import type { ToastType } from './ScrollChrome';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
  onShowToast: (msg: string, type?: ToastType) => void;
}

export function ContactModal({ open, onClose, onShowToast }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setError(null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !sending) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, sending, onClose]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setError('Please fill out all fields.');
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

    if (!serviceId || !templateId || !publicKey) {
      setError('Email is not configured. Add your EmailJS keys to .env and restart the dev server.');
      onShowToast('Message send failed — EmailJS not configured.', 'error');
      return;
    }

    setSending(true);
    setError(null);

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: cleanName,
          from_email: cleanEmail,
          message: cleanMessage,
        },
        { publicKey }
      );

      onShowToast(`Message sent! Thanks, ${cleanName}.`, 'success');
      setName('');
      setEmail('');
      setMessage('');
      onClose();
    } catch (err: unknown) {
      const status =
        typeof err === 'object' && err !== null && 'status' in err ? (err as { status?: number }).status : undefined;
      const text =
        typeof err === 'object' && err !== null && 'text' in err ? (err as { text?: string }).text : undefined;
      console.error('EmailJS send failed:', status, text, err);

      const isPrivateKeyErr = typeof text === 'string' && text.toLowerCase().includes('private key');
      const detail = isPrivateKeyErr
        ? 'Disable "Use Private Key (strict mode)" in EmailJS Dashboard → Account → Security for frontend-only apps.'
        : text || 'Unable to send your message. Please try again later.';

      setError(detail);
      onShowToast(`Message send failed${text ? `: ${text}` : '.'}`, 'error');
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      id="contact-modal"
      className={`modal-backdrop fixed inset-0 z-[75] flex items-center justify-center p-4 bg-ink/45 backdrop-blur-sm ${
        open ? 'is-open' : ''
      }`}
      onClick={(e) => {
        if (e.target === e.currentTarget && !sending) onClose();
      }}
    >
      <div className="modal-panel w-full max-w-lg rounded-2xl bg-paper-card border border-paper-line shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-paper-line">
          <h3 className="text-base font-semibold text-ink">Send a Message</h3>
          <button
            type="button"
            disabled={sending}
            onClick={onClose}
            aria-label="Close contact modal"
            className="w-8 h-8 rounded-full border border-paper-line flex items-center justify-center text-ink-muted hover:text-ink disabled:opacity-50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div
              role="alert"
              className="p-3 rounded-xl bg-clay-soft border border-clay/30 text-xs text-clay leading-relaxed"
            >
              {error}
            </div>
          )}

          <div>
            <label htmlFor="cf-name" className="block text-[11px] font-mono uppercase text-ink-soft mb-1.5">
              Full Name
            </label>
            <input
              id="cf-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              disabled={sending}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full px-3.5 py-2.5 rounded-xl bg-paper-bg border border-paper-line text-sm text-ink placeholder-ink-soft focus:outline-none focus:border-ink disabled:opacity-60"
            />
          </div>
          <div>
            <label htmlFor="cf-email" className="block text-[11px] font-mono uppercase text-ink-soft mb-1.5">
              Email
            </label>
            <input
              id="cf-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              disabled={sending}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full px-3.5 py-2.5 rounded-xl bg-paper-bg border border-paper-line text-sm text-ink placeholder-ink-soft focus:outline-none focus:border-ink disabled:opacity-60"
            />
          </div>
          <div>
            <label htmlFor="cf-message" className="block text-[11px] font-mono uppercase text-ink-soft mb-1.5">
              Message
            </label>
            <textarea
              id="cf-message"
              name="message"
              rows={4}
              required
              disabled={sending}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share role details or project scope..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-paper-bg border border-paper-line text-sm text-ink placeholder-ink-soft focus:outline-none focus:border-ink resize-none disabled:opacity-60"
            />
          </div>
          <button
            type="submit"
            disabled={sending}
            className="w-full py-2.5 rounded-full bg-ink text-paper-bg text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-60 inline-flex items-center justify-center gap-2"
          >
            {sending ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Sending…</span>
              </>
            ) : (
              <span>Send Message</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
