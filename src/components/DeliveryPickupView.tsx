import React, { useState } from 'react';
import { ArrowLeft, Minus, Plus, Store, Trash2, Truck } from 'lucide-react';
import type { Language } from '../data/pharmacy';
import type { TranslationBundle } from '../i18n/translations';
import {
  buildOrderMessage,
  buildWhatsAppUrl,
  getOrderWhatsAppTarget,
  validateOrderParams,
  type FulfillmentMode,
  type OrderItem,
} from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface DeliveryPickupViewProps {
  lang: Language;
  t: TranslationBundle;
  items: OrderItem[];
  onAddItem: (name: string, quantity: number) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onBackHome: () => void;
}

export const DeliveryPickupView: React.FC<DeliveryPickupViewProps> = ({
  lang,
  t,
  items,
  onAddItem,
  onUpdateQty,
  onRemoveItem,
  onBackHome,
}) => {
  const [itemName, setItemName] = useState('');
  const [itemQty, setItemQty] = useState(1);
  const [itemError, setItemError] = useState<string | null>(null);
  const [mode, setMode] = useState<FulfillmentMode>('delivery');
  const [address, setAddress] = useState('');
  const [submitAttempted, setSubmitAttempted] = useState(false);

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = itemName.trim();
    if (!trimmed) {
      setItemError(t.deliveryPage.validationEmptyItemName);
      return;
    }
    onAddItem(trimmed, Math.max(1, itemQty));
    setItemName('');
    setItemQty(1);
    setItemError(null);
    setSubmitAttempted(false);
  };

  const validationError = validateOrderParams({ lang, mode, items, address });
  const messagePreview =
    items.length > 0 ? buildOrderMessage({ lang, mode, items, address }) : '';
  const whatsappUrl =
    validationError === null
      ? buildWhatsAppUrl(getOrderWhatsAppTarget(mode), messagePreview)
      : '#';

  const activeErrorMessage =
    submitAttempted && validationError === 'EMPTY_LIST'
      ? t.deliveryPage.validationEmptyList
      : submitAttempted && validationError === 'MISSING_ADDRESS'
        ? t.deliveryPage.validationNoAddress
        : null;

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
            <span>{t.deliveryPage.backHome}</span>
          </button>

          <h1 className="text-[26px] sm:text-[32px] font-bold text-[#073763]">
            {t.deliveryPage.title}
          </h1>
          <p className="text-[15px] sm:text-[16px] text-[#64748B] max-w-3xl">
            {t.deliveryPage.subtitle}
          </p>
        </div>

        {/* Fulfillment Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-start gap-4">
            <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#EAF2FA] text-[#073763]">
              <Truck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h2 className="text-[18px] font-bold text-[#073763]">
                {t.deliveryPage.modeDeliveryTitle}
              </h2>
              <p className="text-[14px] text-[#475569]">{t.deliveryPage.modeDeliveryDesc}</p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-start gap-4">
            <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#EAF2FA] text-[#073763]">
              <Store className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h2 className="text-[18px] font-bold text-[#073763]">
                {t.deliveryPage.modePickupTitle}
              </h2>
              <p className="text-[14px] text-[#475569]">{t.deliveryPage.modePickupDesc}</p>
            </div>
          </div>
        </div>

        {/* Interactive Order List Builder (strictly zero prices) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 space-y-6">
            <div>
              <h2 className="text-[20px] font-bold text-[#073763]">
                {t.deliveryPage.builderTitle}
              </h2>
              <p className="text-[14px] text-[#64748B] mt-1">{t.deliveryPage.builderSubtitle}</p>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-3" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className="sm:col-span-8">
                  <label
                    htmlFor="order-item-name"
                    className="block text-[14px] font-semibold text-[#073763] mb-1"
                  >
                    {t.deliveryPage.itemNameLabel}
                  </label>
                  <input
                    id="order-item-name"
                    type="text"
                    value={itemName}
                    onChange={(e) => {
                      setItemName(e.target.value);
                      if (itemError) setItemError(null);
                    }}
                    placeholder={t.deliveryPage.itemNamePlaceholder}
                    className="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-[15px] text-[#073763] focus:outline-none focus:ring-2 focus:ring-[#079B4B]"
                  />
                </div>

                <div className="sm:col-span-4">
                  <label
                    htmlFor="order-item-qty"
                    className="block text-[14px] font-semibold text-[#073763] mb-1"
                  >
                    {t.deliveryPage.itemQtyLabel}
                  </label>
                  <input
                    id="order-item-qty"
                    type="number"
                    min={1}
                    max={99}
                    value={itemQty}
                    onChange={(e) => setItemQty(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-[15px] text-[#073763] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#079B4B]"
                  />
                </div>
              </div>

              {itemError && (
                <p className="text-[14px] font-semibold text-red-700" role="alert">
                  {itemError}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-[#073763] hover:bg-[#0B315C] text-white font-semibold text-[14px] px-4 h-11 transition-colors cursor-pointer"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>{t.deliveryPage.addItemBtn}</span>
              </button>
            </form>

            {/* Current Items List */}
            <div className="border-t border-slate-100 pt-4">
              {items.length === 0 ? (
                <p className="text-[14px] text-[#64748B] py-3" data-testid="empty-order-list">
                  {t.deliveryPage.emptyList}
                </p>
              ) : (
                <ul className="divide-y divide-slate-100" data-testid="order-items-list">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="py-3 flex flex-wrap items-center justify-between gap-3"
                    >
                      <span className="font-semibold text-[15px] text-[#073763]">
                        {item.name}
                      </span>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`${t.deliveryPage.itemQtyLabel} - ${item.name}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-300 text-[#073763] hover:bg-slate-50 cursor-pointer"
                        >
                          <Minus className="h-4 w-4" />
                        </button>

                        <span className="min-w-[28px] text-center font-bold text-[15px] text-[#073763] tabular-nums">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`${t.deliveryPage.itemQtyLabel} + ${item.name}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-300 text-[#073763] hover:bg-slate-50 cursor-pointer"
                        >
                          <Plus className="h-4 w-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`${t.deliveryPage.removeItem} ${item.name}`}
                          className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-md text-[#64748B] hover:text-red-700 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Fulfillment Selector */}
            <div className="border-t border-slate-100 pt-5 space-y-4">
              <fieldset className="space-y-2.5">
                <legend className="text-[15px] font-bold text-[#073763]">
                  {t.deliveryPage.fulfillmentLabel}
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setMode('delivery');
                      setSubmitAttempted(false);
                    }}
                    aria-pressed={mode === 'delivery'}
                    className={`flex items-center gap-2.5 rounded-lg border p-3.5 text-left font-semibold text-[14px] transition-colors cursor-pointer ${
                      mode === 'delivery'
                        ? 'border-[#079B4B] bg-[#079B4B]/5 text-[#073763]'
                        : 'border-slate-200 text-[#475569] hover:border-slate-300'
                    }`}
                  >
                    <Truck
                      className={`h-5 w-5 shrink-0 ${
                        mode === 'delivery' ? 'text-[#079B4B]' : 'text-[#64748B]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{t.deliveryPage.fulfillmentDelivery}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setMode('pickup');
                      setSubmitAttempted(false);
                    }}
                    aria-pressed={mode === 'pickup'}
                    className={`flex items-center gap-2.5 rounded-lg border p-3.5 text-left font-semibold text-[14px] transition-colors cursor-pointer ${
                      mode === 'pickup'
                        ? 'border-[#079B4B] bg-[#079B4B]/5 text-[#073763]'
                        : 'border-slate-200 text-[#475569] hover:border-slate-300'
                    }`}
                  >
                    <Store
                      className={`h-5 w-5 shrink-0 ${
                        mode === 'pickup' ? 'text-[#079B4B]' : 'text-[#64748B]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{t.deliveryPage.fulfillmentPickup}</span>
                  </button>
                </div>
              </fieldset>

              {mode === 'delivery' && (
                <div className="space-y-1.5">
                  <label
                    htmlFor="delivery-address-input"
                    className="block text-[14px] font-semibold text-[#073763]"
                  >
                    {t.deliveryPage.addressLabel}
                  </label>
                  <input
                    id="delivery-address-input"
                    type="text"
                    value={address}
                    onChange={(e) => {
                      setAddress(e.target.value);
                      if (submitAttempted) setSubmitAttempted(false);
                    }}
                    placeholder={t.deliveryPage.addressPlaceholder}
                    className="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-[15px] text-[#073763] focus:outline-none focus:ring-2 focus:ring-[#079B4B]"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Live WhatsApp Message Preview & Submit */}
          <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 space-y-4">
            <h2 className="text-[18px] font-bold text-[#073763]">
              {t.deliveryPage.previewTitle}
            </h2>

            <div className="rounded-lg bg-[#F4F7FA] border border-slate-200 p-4 min-h-[140px]">
              {messagePreview ? (
                <pre
                  data-testid="whatsapp-order-preview"
                  className="whitespace-pre-wrap font-sans text-[14px] leading-relaxed text-[#073763]"
                >
                  {messagePreview}
                </pre>
              ) : (
                <p className="text-[14px] text-[#64748B]">{t.deliveryPage.emptyList}</p>
              )}
            </div>

            <div className="space-y-1.5 text-[13px] text-[#64748B]">
              <p>{t.deliveryPage.noPricesNotice}</p>
              <p className="font-medium text-[#073763]">{t.deliveryPage.confirmationNotice}</p>
            </div>

            {activeErrorMessage && (
              <p
                className="text-[14px] font-semibold text-red-700"
                role="alert"
                data-testid="order-validation-error"
              >
                {activeErrorMessage}
              </p>
            )}

            {validationError === null ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="send-order-whatsapp-link"
                className="inline-flex items-center justify-center gap-2 w-full h-12 rounded-lg bg-[#079B4B] hover:bg-[#12A957] text-white font-semibold text-[15px] transition-colors"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>{t.deliveryPage.sendWhatsAppBtn}</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setSubmitAttempted(true)}
                data-testid="send-order-whatsapp-validate"
                className="inline-flex items-center justify-center gap-2 w-full h-12 rounded-lg bg-[#079B4B] hover:bg-[#12A957] text-white font-semibold text-[15px] transition-colors cursor-pointer"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>{t.deliveryPage.sendWhatsAppBtn}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
