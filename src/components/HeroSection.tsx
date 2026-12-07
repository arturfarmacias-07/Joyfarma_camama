import React from 'react';
import { FileText, Search } from 'lucide-react';
import { PHARMACY_INFO, type Language } from '../data/pharmacy';
import type { TranslationBundle } from '../i18n/translations';
import { buildGeneralInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroSectionProps {
  lang: Language;
  t: TranslationBundle;
  onConsultProducts: () => void;
  onOpenPrescription: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  t,
  onConsultProducts,
  onOpenPrescription,
}) => {
  const whatsappUrl = buildWhatsAppUrl(
    PHARMACY_INFO.whatsappMainDigits,
    buildGeneralInquiryMessage(lang)
  );

  return (
    <section className="bg-white border-b border-slate-100">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left column: Headline, description, 3 CTAs */}
          <div className="lg:col-span-6 space-y-5">
            <h1 className="text-[30px] sm:text-[36px] lg:text-[44px] font-bold leading-[1.16] tracking-[-0.01em] text-[#073763] text-balance">
              {t.hero.titleBefore}
              <span className="text-[#079B4B]">{t.hero.titleHighlight}</span>
              {t.hero.titleAfter}
            </h1>

            <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#64748B] max-w-xl">
              {t.hero.description}
            </p>

            <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={onConsultProducts}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#079B4B] hover:bg-[#12A957] text-white font-semibold text-[15px] px-5 h-12 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#073763]"
              >
                <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.hero.ctaProducts}</span>
              </button>

              <button
                type="button"
                onClick={onOpenPrescription}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white border-2 border-[#079B4B] text-[#079B4B] hover:bg-[#F4F7FA] font-semibold text-[15px] px-5 h-12 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#073763]"
              >
                <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.hero.ctaPrescription}</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#079B4B] hover:bg-[#12A957] text-white font-semibold text-[15px] px-5 h-12 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#073763]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>{t.hero.ctaWhatsApp}</span>
              </a>
            </div>
          </div>

          {/* Right column: Real interior photograph of Farmácia JOYFARMA cleanly framed */}
          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[10/9] sm:aspect-[6/5] lg:aspect-[11/10] overflow-hidden rounded-xl border border-slate-200 bg-[#F4F7FA]">
              <img
                src={PHARMACY_INFO.heroPhotoPath}
                alt={t.hero.photoAlt}
                referrerPolicy="no-referrer"
                className="w-full h-auto max-w-none -translate-y-[11.5%] select-none"
                width={576}
                height={1280}
                loading="eager"
              />
              <div
                className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white/30 to-transparent hidden lg:block"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
