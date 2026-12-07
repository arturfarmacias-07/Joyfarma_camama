import React from 'react';
import { Clock, FileText, MapPin } from 'lucide-react';
import { PHARMACY_INFO, type Language } from '../data/pharmacy';
import type { TranslationBundle } from '../i18n/translations';
import { buildGeneralInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { BrandMark } from './BrandMark';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeaderBarProps {
  lang: Language;
  t: TranslationBundle;
  onGoHome: () => void;
  onOpenPrescription: () => void;
  onOpenContacts: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  lang,
  t,
  onGoHome,
  onOpenPrescription,
  onOpenContacts,
}) => {
  const consultHref = buildWhatsAppUrl(
    PHARMACY_INFO.whatsappMainDigits,
    buildGeneralInquiryMessage(lang)
  );

  return (
    <header className="bg-white border-b border-slate-200">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* A. Logótipo */}
          <button
            type="button"
            onClick={onGoHome}
            className="text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#073763] rounded-md cursor-pointer"
            aria-label={`${PHARMACY_INFO.brandName} — ${t.nav.home}`}
          >
            <BrandMark variant="header" subtitle={PHARMACY_INFO.brandSubtitle} />
          </button>

          {/* B. Horário + C. Localização */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            <div className="flex items-center gap-2.5">
              <Clock className="h-5 w-5 shrink-0 text-[#073763]" aria-hidden="true" />
              <div className="leading-snug">
                <div className="text-[14px] font-bold text-[#073763]">{t.header.hoursTitle}</div>
                <div className="text-[13px] text-[#64748B]">{t.header.hoursSubtitle}</div>
              </div>
            </div>

            <div className="h-8 w-px bg-slate-200" aria-hidden="true" />

            <button
              type="button"
              onClick={onOpenContacts}
              className="flex items-center gap-2.5 text-left hover:opacity-85 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#073763] rounded-md cursor-pointer"
            >
              <MapPin className="h-5 w-5 shrink-0 text-[#073763]" aria-hidden="true" />
              <div className="leading-snug">
                <div className="text-[14px] font-semibold text-[#073763]">
                  {PHARMACY_INFO.shortAddressLine1}
                </div>
                <div className="text-[13px] text-[#64748B]">{PHARMACY_INFO.shortAddressLine2}</div>
              </div>
            </button>
          </div>

          {/* D. Botões */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={consultHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#079B4B] hover:bg-[#12A957] text-white font-semibold text-[14px] px-4 h-11 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#073763]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>{t.header.consultBtn}</span>
            </a>

            <button
              type="button"
              onClick={onOpenPrescription}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white border border-[#073763] text-[#073763] hover:bg-[#F4F7FA] font-semibold text-[14px] px-4 h-11 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#073763]"
            >
              <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">{t.header.prescriptionBtn}</span>
              <span className="sm:hidden">{t.header.prescriptionBtn}</span>
            </button>
          </div>
        </div>

        {/* Compact mobile info strip for Hours & Location (never hidden from mobile users) */}
        <div className="mt-2.5 pt-2.5 border-t border-slate-100 flex md:hidden items-center justify-between gap-3 text-[13px] text-[#64748B]">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#073763]">
            <Clock className="h-3.5 w-3.5 text-[#079B4B] shrink-0" aria-hidden="true" />
            {t.header.hoursTitle} · {t.header.hoursSubtitle}
          </span>
          <button
            type="button"
            onClick={onOpenContacts}
            className="inline-flex items-center gap-1 text-[#073763] hover:underline truncate cursor-pointer"
          >
            <MapPin className="h-3.5 w-3.5 text-[#073763] shrink-0" aria-hidden="true" />
            <span className="truncate">Rotunda do Camama</span>
          </button>
        </div>
      </div>
    </header>
  );
};
