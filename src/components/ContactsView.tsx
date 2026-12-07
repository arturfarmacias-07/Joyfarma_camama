import React from 'react';
import { ArrowLeft, Mail, MapPin, Phone } from 'lucide-react';
import { PHARMACY_INFO, type Language } from '../data/pharmacy';
import type { TranslationBundle } from '../i18n/translations';
import { buildGeneralInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ContactsViewProps {
  lang: Language;
  t: TranslationBundle;
  onBackHome: () => void;
}

export const ContactsView: React.FC<ContactsViewProps> = ({ lang, t, onBackHome }) => {
  const whatsappUrl = buildWhatsAppUrl(
    PHARMACY_INFO.whatsappMainDigits,
    buildGeneralInquiryMessage(lang)
  );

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
            <span>{t.contactsPage.backHome}</span>
          </button>

          <h1 className="text-[26px] sm:text-[32px] font-bold text-[#073763]">
            {t.contactsPage.title}
          </h1>
          <p className="text-[15px] sm:text-[16px] text-[#64748B] max-w-2xl">
            {t.contactsPage.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Contact Channels */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 space-y-4">
            <h2 className="text-[20px] font-bold text-[#073763]">
              {t.contactsPage.channelsTitle}
            </h2>

            <div className="divide-y divide-slate-100">
              <div className="py-3.5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-[13px] font-semibold text-[#64748B]">
                    {t.contactsPage.whatsappMainLabel}
                  </div>
                  <div className="text-[17px] font-bold text-[#073763] tabular-nums">
                    {PHARMACY_INFO.whatsappMainDisplay}
                  </div>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#079B4B] hover:bg-[#12A957] text-white font-semibold text-[14px] px-4 h-10 transition-colors"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>{t.header.consultBtn}</span>
                </a>
              </div>

              <div className="py-3.5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-[13px] font-semibold text-[#64748B]">
                    {t.contactsPage.deliveryLineLabel}
                  </div>
                  <div className="text-[17px] font-bold text-[#073763] tabular-nums">
                    {PHARMACY_INFO.deliveryPhoneDisplay}
                  </div>
                </div>
                <a
                  href={`tel:+${PHARMACY_INFO.deliveryPhoneDigits}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#073763] text-[#073763] hover:bg-[#F4F7FA] font-semibold text-[14px] px-4 h-10 transition-colors"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{PHARMACY_INFO.deliveryPhoneDisplay}</span>
                </a>
              </div>

              <div className="py-3.5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-[13px] font-semibold text-[#64748B]">
                    {t.contactsPage.secondaryLineLabel}
                  </div>
                  <div className="text-[17px] font-bold text-[#073763] tabular-nums">
                    {PHARMACY_INFO.secondaryPhoneDisplay}
                  </div>
                </div>
                <a
                  href={`tel:+${PHARMACY_INFO.secondaryPhoneDigits}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#073763] text-[#073763] hover:bg-[#F4F7FA] font-semibold text-[14px] px-4 h-10 transition-colors"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{PHARMACY_INFO.secondaryPhoneDisplay}</span>
                </a>
              </div>

              <div className="py-3.5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-[13px] font-semibold text-[#64748B]">
                    {t.contactsPage.emailLabel}
                  </div>
                  <div className="text-[16px] font-bold text-[#073763]">{PHARMACY_INFO.email}</div>
                </div>
                <a
                  href={`mailto:${PHARMACY_INFO.email}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#073763] text-[#073763] hover:bg-[#F4F7FA] font-semibold text-[14px] px-4 h-10 transition-colors"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{PHARMACY_INFO.email}</span>
                </a>
              </div>

              <div className="pt-3.5">
                <div className="text-[13px] font-semibold text-[#64748B]">
                  {t.contactsPage.facebookLabel}
                </div>
                <div className="text-[15px] font-semibold text-[#073763] mt-0.5">
                  {t.contactsPage.facebookPendingNote}
                </div>
              </div>
            </div>
          </div>

          {/* Location Card */}
          <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center gap-2.5 text-[#073763]">
              <MapPin className="h-5 w-5 text-[#079B4B]" aria-hidden="true" />
              <h2 className="text-[20px] font-bold">{t.contactsPage.locationTitle}</h2>
            </div>

            <div className="space-y-3 text-[15px] text-[#475569]">
              <p className="font-semibold text-[#073763]">{PHARMACY_INFO.mainAddress}</p>
              <p>
                <strong className="text-[#073763]">{t.footer.alsoAt}</strong>{' '}
                {PHARMACY_INFO.secondaryAddress}
              </p>
            </div>

            <div className="pt-2 space-y-2">
              <a
                href={PHARMACY_INFO.googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full h-11 rounded-lg bg-[#073763] hover:bg-[#0B315C] text-white font-semibold text-[14px] transition-colors"
              >
                <MapPin className="h-4 w-4 text-[#12A957]" aria-hidden="true" />
                <span>{t.contactsPage.openMapsBtn}</span>
              </a>
              <p className="text-[13px] text-[#64748B]">{t.contactsPage.mapsNote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
