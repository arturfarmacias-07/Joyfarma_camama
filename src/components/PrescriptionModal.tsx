import React, { useEffect, useState } from 'react';
import { FileText, X } from 'lucide-react';
import { PHARMACY_INFO, type Language } from '../data/pharmacy';
import type { TranslationBundle } from '../i18n/translations';
import { buildPrescriptionMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface PrescriptionModalProps {
  open: boolean;
  lang: Language;
  t: TranslationBundle;
  onClose: () => void;
}

export const PrescriptionModal: React.FC<PrescriptionModalProps> = ({
  open,
  lang,
  t,
  onClose,
}) => {
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  if (!open) return null;

  const whatsappUrl = buildWhatsAppUrl(
    PHARMACY_INFO.whatsappMainDigits,
    buildPrescriptionMessage(lang, note)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#073763]/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="prescription-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl bg-white border border-slate-200 shadow-xl p-6 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF2FA] text-[#073763]">
              <FileText className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2
                id="prescription-modal-title"
                className="text-[20px] font-bold text-[#073763]"
              >
                {t.prescriptionModal.title}
              </h2>
              <p className="text-[14px] text-[#64748B]">{t.prescriptionModal.subtitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.prescriptionModal.closeBtn}
            className="p-1.5 rounded-md text-[#64748B] hover:text-[#073763] hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="rounded-lg bg-[#F4F7FA] border border-slate-200/80 p-4 space-y-2">
          <h3 className="text-[14px] font-bold text-[#073763]">
            {t.prescriptionModal.stepsTitle}
          </h3>
          <ol className="list-decimal list-inside space-y-1.5 text-[14px] text-[#475569]">
            {t.prescriptionModal.steps.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ol>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="prescription-note-input"
            className="block text-[14px] font-semibold text-[#073763]"
          >
            {t.prescriptionModal.medicineNoteLabel}
          </label>
          <input
            id="prescription-note-input"
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={t.prescriptionModal.medicineNotePlaceholder}
            className="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-[15px] text-[#073763] focus:outline-none focus:ring-2 focus:ring-[#079B4B]"
          />
        </div>

        <p className="text-[13px] text-[#64748B]">{t.prescriptionModal.safetyNotice}</p>

        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="h-11 px-4 rounded-lg border border-slate-300 text-[#073763] font-semibold text-[14px] hover:bg-slate-50 cursor-pointer"
          >
            {t.prescriptionModal.closeBtn}
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-[#079B4B] hover:bg-[#12A957] text-white font-semibold text-[14px] transition-colors"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>{t.prescriptionModal.openWhatsAppBtn}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
