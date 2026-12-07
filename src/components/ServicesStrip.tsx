import React from 'react';
import { CreditCard, Phone, Store, Truck } from 'lucide-react';
import { PHARMACY_INFO } from '../data/pharmacy';
import type { TranslationBundle } from '../i18n/translations';

interface ServicesStripProps {
  t: TranslationBundle;
  onOpenDelivery: () => void;
}

export const ServicesStrip: React.FC<ServicesStripProps> = ({ t, onOpenDelivery }) => {
  return (
    <section className="bg-[#EAF2FA] border-y border-[#D4E3F3]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-0 lg:divide-x lg:divide-[#C6DAEE]">
          {/* Area 1: Entregas ao domicílio */}
          <div className="lg:pr-8 flex items-start gap-4">
            <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white border border-[#D4E3F3] text-[#073763]">
              <Truck className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-[18px] sm:text-[19px] font-bold text-[#073763]">
                {t.services.deliveryTitle}
              </h2>
              <p className="text-[15px] leading-relaxed text-[#475569]">
                {t.services.deliveryText}
              </p>
              <p className="text-[14px] font-semibold text-[#079B4B]">
                {t.services.deliveryFreeNote}
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <a
                  href={`tel:+${PHARMACY_INFO.deliveryPhoneDigits}`}
                  className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#073763] hover:text-[#079B4B] tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {t.services.deliveryPhoneLabel} {PHARMACY_INFO.deliveryPhoneDisplay}
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Area 2: Levantamento na farmácia */}
          <div className="lg:px-8 pt-6 lg:pt-0 border-t lg:border-t-0 border-[#C6DAEE] flex items-start gap-4">
            <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white border border-[#D4E3F3] text-[#073763]">
              <Store className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-[18px] sm:text-[19px] font-bold text-[#073763]">
                {t.services.pickupTitle}
              </h2>
              <p className="text-[15px] leading-relaxed text-[#475569]">
                {t.services.pickupText}
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={onOpenDelivery}
                  className="text-[14px] font-semibold text-[#073763] hover:text-[#079B4B] underline underline-offset-4 cursor-pointer"
                >
                  {t.nav.deliveryPickup} →
                </button>
              </div>
            </div>
          </div>

          {/* Area 3: Vantagem Plus */}
          <div className="lg:pl-8 pt-6 lg:pt-0 border-t lg:border-t-0 border-[#C6DAEE] flex items-start gap-4">
            <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white border border-[#D4E3F3] text-[#073763]">
              <CreditCard className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-[18px] sm:text-[19px] font-bold text-[#073763]">
                {t.services.vantagemTitle}
              </h2>
              <p className="text-[15px] leading-relaxed text-[#475569]">
                {t.services.vantagemText}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
