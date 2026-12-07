import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { PHARMACY_INFO, type Language } from '../data/pharmacy';
import type { TranslationBundle } from '../i18n/translations';
import { buildGeneralInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { BrandMark } from './BrandMark';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  lang: Language;
  t: TranslationBundle;
  onChangeLang: (lang: Language) => void;
  onOpenAbout: () => void;
  onOpenFacebookModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  t,
  onChangeLang,
  onOpenAbout,
  onOpenFacebookModal,
}) => {
  const whatsappHref = buildWhatsAppUrl(
    PHARMACY_INFO.whatsappMainDigits,
    buildGeneralInquiryMessage(lang)
  );

  return (
    <footer className="mt-auto">
      {/* Main Institutional Navy Footer */}
      <div className="bg-[#0B315C] text-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-white/15">
            {/* Column 1: Sobre a Joyfarma */}
            <div className="lg:pr-7 space-y-3">
              <h2 className="text-[18px] font-bold text-white">{t.footer.aboutTitle}</h2>
              <p className="text-[14px] sm:text-[15px] leading-relaxed text-white/85">
                {t.footer.aboutText}
              </p>
              <div>
                <button
                  type="button"
                  onClick={onOpenAbout}
                  className="inline-flex items-center text-[14px] font-semibold text-[#12A957] hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white rounded"
                >
                  {t.footer.learnMore}
                </button>
              </div>
            </div>

            {/* Column 2: Localização */}
            <div className="lg:px-7 pt-6 md:pt-0 border-t md:border-t-0 border-white/15 space-y-3">
              <h2 className="text-[18px] font-bold text-white">{t.footer.locationTitle}</h2>
              <div className="flex items-start gap-2.5">
                <MapPin className="h-5 w-5 text-[#12A957] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-2 text-[14px] leading-relaxed text-white/85">
                  <p>{PHARMACY_INFO.mainAddress}</p>
                  <p className="text-white/75">
                    <span className="font-semibold text-white">{t.footer.alsoAt}</span>{' '}
                    {PHARMACY_INFO.secondaryAddress}
                  </p>
                </div>
              </div>
              <div className="pt-1">
                <a
                  href={PHARMACY_INFO.googleMapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/10 hover:bg-white/20 text-white font-semibold text-[13px] px-3.5 py-2 transition-colors focus-visible:outline-2 focus-visible:outline-white"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#12A957]" aria-hidden="true" />
                  <span>{t.footer.googleMapsBtn}</span>
                </a>
              </div>
            </div>

            {/* Column 3: Contactos */}
            <div className="lg:px-7 pt-6 lg:pt-0 border-t lg:border-t-0 border-white/15 space-y-3">
              <h2 className="text-[18px] font-bold text-white">{t.footer.contactsTitle}</h2>
              <ul className="space-y-2.5 text-[14px]">
                <li>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white/90 hover:text-[#12A957] transition-colors"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#12A957] shrink-0" />
                    <span>
                      {t.footer.whatsappLabel}{' '}
                      <strong className="tabular-nums font-semibold">
                        {PHARMACY_INFO.whatsappMainDisplay}
                      </strong>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:+${PHARMACY_INFO.deliveryPhoneDigits}`}
                    className="inline-flex items-center gap-2 text-white/90 hover:text-[#12A957] transition-colors"
                  >
                    <Phone className="h-4 w-4 text-[#12A957] shrink-0" aria-hidden="true" />
                    <span>
                      {t.footer.deliveriesLabel}{' '}
                      <strong className="tabular-nums font-semibold">
                        {PHARMACY_INFO.deliveryPhoneDisplay}
                      </strong>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:+${PHARMACY_INFO.secondaryPhoneDigits}`}
                    className="inline-flex items-center gap-2 text-white/90 hover:text-[#12A957] transition-colors"
                  >
                    <Phone className="h-4 w-4 text-[#12A957] shrink-0" aria-hidden="true" />
                    <span>
                      {t.footer.secondaryLabel}{' '}
                      <strong className="tabular-nums font-semibold">
                        {PHARMACY_INFO.secondaryPhoneDisplay}
                      </strong>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${PHARMACY_INFO.email}`}
                    className="inline-flex items-center gap-2 text-white/90 hover:text-[#12A957] transition-colors break-all"
                  >
                    <Mail className="h-4 w-4 text-[#12A957] shrink-0" aria-hidden="true" />
                    <span>
                      {t.footer.emailLabel}{' '}
                      <strong className="font-semibold">{PHARMACY_INFO.email}</strong>
                    </span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Siga-nos */}
            <div className="lg:pl-7 pt-6 lg:pt-0 border-t lg:border-t-0 border-white/15 space-y-3">
              <h2 className="text-[18px] font-bold text-white">{t.footer.followUsTitle}</h2>
              <button
                type="button"
                onClick={onOpenFacebookModal}
                className="inline-flex items-center gap-3 rounded-lg border border-white/20 bg-white/5 hover:bg-white/15 px-3.5 py-2.5 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              >
                <span
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#1877F2] text-white shrink-0"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                    <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.7v3h2.5V21h3.3z" />
                  </svg>
                </span>
                <div className="leading-tight">
                  <div className="text-[14px] font-semibold text-white">
                    {PHARMACY_INFO.facebookLabel}
                  </div>
                  <div className="text-[12px] text-white/70">{t.footer.facebookPending}</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Green Bar */}
      <div className="bg-[#079B4B] text-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <BrandMark variant="footer" subtitle={t.footer.bottomSubLabel} />

            <p className="text-[14px] font-medium text-white/95 max-w-xl">
              {t.footer.bottomTagline}
            </p>

            <div className="flex items-center gap-2 text-[14px] font-semibold shrink-0" role="group" aria-label="Idioma">
              <button
                type="button"
                onClick={() => onChangeLang('pt')}
                className={`px-1.5 py-1 rounded cursor-pointer transition-opacity ${
                  lang === 'pt' ? 'underline underline-offset-4 text-white' : 'text-white/80 hover:text-white'
                }`}
                aria-pressed={lang === 'pt'}
              >
                Português
              </button>
              <span aria-hidden="true" className="text-white/60">
                |
              </span>
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`px-1.5 py-1 rounded cursor-pointer transition-opacity ${
                  lang === 'en' ? 'underline underline-offset-4 text-white' : 'text-white/80 hover:text-white'
                }`}
                aria-pressed={lang === 'en'}
              >
                English
              </button>
              <span aria-hidden="true" className="text-white/60">
                |
              </span>
              <button
                type="button"
                onClick={() => onChangeLang('fr')}
                className={`px-1.5 py-1 rounded cursor-pointer transition-opacity ${
                  lang === 'fr' ? 'underline underline-offset-4 text-white' : 'text-white/80 hover:text-white'
                }`}
                aria-pressed={lang === 'fr'}
              >
                Français
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
