import React from 'react';
import { ArrowLeft, Building2, Clock, Info, MapPin } from 'lucide-react';
import { PHARMACY_INFO } from '../data/pharmacy';
import type { TranslationBundle } from '../i18n/translations';

interface AboutViewProps {
  t: TranslationBundle;
  onBackHome: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ t, onBackHome }) => {
  return (
    <section className="bg-[#F4F7FA] py-8 sm:py-10">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="space-y-2">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#073763] hover:text-[#079B4B] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.aboutPage.backHome}</span>
          </button>

          <h1 className="text-[26px] sm:text-[32px] font-bold text-[#073763]">
            {t.aboutPage.title}
          </h1>
          <p className="text-[15px] sm:text-[16px] text-[#64748B] max-w-3xl">
            {t.aboutPage.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 space-y-6">
            <div className="space-y-2">
              <h2 className="text-[20px] font-bold text-[#073763]">
                {t.aboutPage.whoWeAreTitle}
              </h2>
              <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#475569]">
                {t.aboutPage.whoWeAreText}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-start gap-3">
              <Clock className="h-5 w-5 text-[#079B4B] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="text-[16px] font-bold text-[#073763]">{t.aboutPage.hoursTitle}</h3>
                <p className="text-[15px] text-[#475569]">{t.aboutPage.hoursText}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-start gap-3">
              <Building2 className="h-5 w-5 text-[#073763] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <h3 className="text-[16px] font-bold text-[#073763]">{t.aboutPage.legalTitle}</h3>
                <p className="text-[15px] text-[#475569]">
                  <strong className="text-[#073763]">{t.aboutPage.entityLabel}</strong>{' '}
                  {PHARMACY_INFO.legalEntity}
                </p>
                <p className="text-[15px] text-[#475569] tabular-nums">
                  <strong className="text-[#073763]">{t.aboutPage.nifLabel}</strong>{' '}
                  {PHARMACY_INFO.nif}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-start gap-3">
              <MapPin className="h-5 w-5 text-[#073763] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1.5">
                <h3 className="text-[16px] font-bold text-[#073763]">
                  {t.aboutPage.locationsTitle}
                </h3>
                <p className="text-[15px] text-[#475569]">
                  <strong className="text-[#073763]">{t.aboutPage.primaryLocationLabel}</strong>{' '}
                  {PHARMACY_INFO.mainAddress}
                </p>
                <p className="text-[15px] text-[#475569]">
                  <strong className="text-[#073763]">{t.aboutPage.secondaryLocationLabel}</strong>{' '}
                  {PHARMACY_INFO.secondaryAddress}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <div className="aspect-[10/9] w-full overflow-hidden rounded-lg bg-[#F4F7FA]">
                <img
                  src={PHARMACY_INFO.heroPhotoPath}
                  alt={t.hero.photoAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-w-none -translate-y-[11.5%]"
                />
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
              <div className="flex items-center gap-2 text-[#073763]">
                <Info className="h-5 w-5 shrink-0" aria-hidden="true" />
                <h3 className="text-[16px] font-bold">{t.aboutPage.pendingTitle}</h3>
              </div>
              <ul className="list-disc list-inside space-y-1.5 text-[14px] text-[#475569]">
                {t.aboutPage.pendingItems.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
