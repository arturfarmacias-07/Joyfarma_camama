import React from 'react';
import { FileText } from 'lucide-react';
import { PHARMACY_INFO, type Language } from '../data/pharmacy';
import type { TranslationBundle } from '../i18n/translations';
import { buildPrescriptionMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface PrescriptionHelpSectionProps {
  lang: Language;
  t: TranslationBundle;
  onOpenPrescriptionModal: () => void;
}

export const PrescriptionHelpSection: React.FC<PrescriptionHelpSectionProps> = ({
  lang,
  t,
  onOpenPrescriptionModal,
}) => {
  const whatsappUrl = buildWhatsAppUrl(
    PHARMACY_INFO.whatsappMainDigits,
    buildPrescriptionMessage(lang)
  );

  return (
    <section className="bg-white py-10 sm:py-12 border-b border-slate-100">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-[22px] sm:text-[26px] font-bold text-[#073763] leading-snug">
              {t.prescriptionSection.titleLine1}{' '}
              <span className="text-[#079B4B]">{t.prescriptionSection.titleLine2}</span>
            </h2>
            <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#475569]">
              {t.prescriptionSection.description}
            </p>
            <p className="text-[13px] text-[#64748B]">{t.prescriptionSection.validationNote}</p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#079B4B] hover:bg-[#12A957] text-white font-semibold text-[15px] px-5 h-12 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#073763]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>{t.prescriptionSection.button}</span>
            </a>

            <button
              type="button"
              onClick={onOpenPrescriptionModal}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white border border-[#073763] text-[#073763] hover:bg-slate-50 font-semibold text-[15px] px-5 h-12 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#073763]"
            >
              <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.header.prescriptionBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
