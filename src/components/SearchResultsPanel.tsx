import React, { useState } from 'react';
import { ArrowRight, Info, Plus, X } from 'lucide-react';
import { CATEGORIES, PHARMACY_INFO, type Language, type Product } from '../data/pharmacy';
import type { TranslationBundle } from '../i18n/translations';
import { searchCatalog } from '../utils/catalog';
import { buildProductInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { ProductCropImage } from './ProductCropImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface SearchResultsPanelProps {
  lang: Language;
  t: TranslationBundle;
  query: string;
  onClearSearch: () => void;
  onSelectCategory: (categoryId: string) => void;
  onSelectProduct: (product: Product) => void;
  onAddOrderItem: (name: string) => void;
  onGoToDelivery: () => void;
}

export const SearchResultsPanel: React.FC<SearchResultsPanelProps> = ({
  lang,
  t,
  query,
  onClearSearch,
  onSelectCategory,
  onSelectProduct,
  onAddOrderItem,
  onGoToDelivery,
}) => {
  const [addedItem, setAddedItem] = useState(false);
  const results = searchCatalog(query, lang);

  if (!results.query) {
    return null;
  }

  const directWhatsAppUrl = buildWhatsAppUrl(
    PHARMACY_INFO.whatsappMainDigits,
    buildProductInquiryMessage(lang, results.query)
  );

  const handleAdd = (nameToAdd: string) => {
    onAddOrderItem(nameToAdd);
    setAddedItem(true);
    setTimeout(() => setAddedItem(false), 3000);
  };

  return (
    <section
      className="bg-white border-b border-slate-200 py-6"
      aria-live="polite"
      data-testid="search-results-panel"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <h2 className="text-[18px] sm:text-[20px] font-bold text-[#073763]">
            {t.searchResults.heading}{' '}
            <span className="text-[#079B4B]">“{results.query}”</span>
          </h2>
          <button
            type="button"
            onClick={onClearSearch}
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#64748B] hover:text-[#073763] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span>{t.searchResults.clearSearch}</span>
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {results.categories.length > 0 && (
            <div className="lg:col-span-4 space-y-2.5">
              <h3 className="text-[14px] font-bold text-[#073763]">
                {t.searchResults.matchingCategories}
              </h3>
              <div className="flex flex-wrap gap-2">
                {results.categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-[#F4F7FA] hover:border-[#079B4B] hover:text-[#079B4B] px-3 py-2 text-[14px] font-semibold text-[#073763] transition-colors cursor-pointer"
                  >
                    <span>{cat.names[lang]}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className={results.categories.length > 0 ? 'lg:col-span-8' : 'lg:col-span-12'}>
            {results.products.length > 0 ? (
              <div className="space-y-3">
                <h3 className="text-[14px] font-bold text-[#073763]">
                  {t.searchResults.matchingProducts} ({results.products.length})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {results.products.map((prod) => {
                    const cat = CATEGORIES.find((c) => c.id === prod.categoryId);
                    const prodName = prod.names[lang];
                    return (
                      <div
                        key={prod.id}
                        className="rounded-lg border border-slate-200 bg-white p-3.5 flex gap-3.5 items-start"
                      >
                        <button
                          type="button"
                          onClick={() => onSelectProduct(prod)}
                          className="w-20 h-20 shrink-0 rounded-md border border-slate-100 bg-white p-1 flex items-center justify-center overflow-hidden cursor-pointer"
                          aria-label={`${t.featured.viewDetailsBtn} — ${prodName}`}
                        >
                          <ProductCropImage
                            crop={prod.crop}
                            alt={prodName}
                            className="w-full h-full"
                          />
                        </button>

                        <div className="flex-1 min-w-0 space-y-1.5">
                          <div className="text-[12px] text-[#64748B] truncate">
                            {cat?.names[lang]} <span aria-hidden="true">·</span> {prod.brand}
                          </div>
                          <div className="font-bold text-[15px] text-[#073763] leading-snug">
                            {prodName}
                          </div>
                          <p className="text-[13px] text-[#475569] line-clamp-2">
                            {prod.indication[lang]}
                          </p>
                          <div className="pt-1 flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => onSelectProduct(prod)}
                              className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-[#F4F7FA] px-2.5 py-1.5 text-[12px] font-semibold text-[#073763] hover:border-[#073763] cursor-pointer"
                            >
                              <Info className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{t.featured.viewDetailsBtn}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleAdd(prodName)}
                              className="inline-flex items-center gap-1 rounded-md border border-[#073763] px-2.5 py-1.5 text-[12px] font-semibold text-[#073763] hover:bg-slate-50 cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{t.searchResults.addToOrderBtn}</span>
                            </button>

                            <a
                              href={buildWhatsAppUrl(
                                PHARMACY_INFO.whatsappMainDigits,
                                buildProductInquiryMessage(lang, prodName)
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-md bg-[#079B4B] hover:bg-[#12A957] text-white px-2.5 py-1.5 text-[12px] font-semibold"
                            >
                              <WhatsAppIcon className="h-3.5 w-3.5" />
                              <span>{t.featured.consultBtn}</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {addedItem && (
                  <button
                    type="button"
                    onClick={onGoToDelivery}
                    className="text-[14px] font-semibold text-[#079B4B] hover:underline cursor-pointer"
                  >
                    {t.searchResults.addedNotice} ({t.nav.deliveryPickup} →)
                  </button>
                )}
              </div>
            ) : (
              <div className="rounded-lg border border-slate-200 bg-[#F4F7FA] p-4 sm:p-5 space-y-3">
                <p className="text-[15px] text-[#475569]">{t.searchResults.noProductsYet}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#079B4B] hover:bg-[#12A957] text-white font-semibold text-[14px] px-4 h-11 transition-colors"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>{t.searchResults.directConsultBtn}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleAdd(results.query)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-[#073763] text-[#073763] hover:bg-slate-50 font-semibold text-[14px] px-4 h-11 transition-colors cursor-pointer"
                  >
                    <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.searchResults.addToOrderBtn}</span>
                  </button>

                  {addedItem && (
                    <button
                      type="button"
                      onClick={onGoToDelivery}
                      className="text-[14px] font-semibold text-[#079B4B] hover:underline cursor-pointer"
                    >
                      {t.searchResults.addedNotice} ({t.nav.deliveryPickup} →)
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
