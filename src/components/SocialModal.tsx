import React, { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';

interface SocialModalProps {
  open: boolean;
  t: TranslationBundle;
  onClose: () => void;
}

export const SocialModal: React.FC<SocialModalProps> = ({ open, t, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText('JOY FARMA');
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#073763]/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="social-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-xl bg-white border border-slate-200 shadow-xl p-6 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <h2 id="social-modal-title" className="text-[19px] font-bold text-[#073763]">
            {t.socialModal.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.socialModal.closeBtn}
            className="p-1.5 rounded-md text-[#64748B] hover:text-[#073763] hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="text-[15px] leading-relaxed text-[#475569]">{t.socialModal.body}</p>

        <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-[#079B4B] hover:bg-[#12A957] text-white text-[14px] font-semibold cursor-pointer"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? t.socialModal.copiedText : t.socialModal.copyNameBtn}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="h-10 px-4 rounded-lg border border-slate-300 text-[#073763] text-[14px] font-semibold hover:bg-slate-50 cursor-pointer"
          >
            {t.socialModal.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
