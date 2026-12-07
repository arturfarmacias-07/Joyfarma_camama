import React, { useState } from 'react';
import { ArrowRight, Info, Package } from 'lucide-react';
import {
  CATEGORIES,
  FEATURED_PRODUCT_SLOTS,
  PHARMACY_INFO,
  PRODUCT_CATEGORIES,
  REAL_PRODUCTS,
  type Language,
  type Product,
} from '../data/pharmacy';
import type { TranslationBundle } from '../i18n/translations';
import { getProductsByCategory } from '../utils/catalog';
import { buildProductInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { ProductCropImage } from './ProductCropImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FeaturedProductsSectionProps {
  lang: Language;
  t: TranslationBundle;
  onSelectProduct: (product: Product) => void;
  onViewAllCatalog: () => void;
}

export const FeaturedProductsSection: React.FC<FeaturedProductsSectionProps> = ({
  lang,
  t,
  onSelectProduct,
  onViewAllCatalog,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const visibleSlots =
    selectedFilter === 'all'
      ? FEATURED_PRODUCT_SLOTS
      : REAL_PRODUCTS.filter((p) => p.categoryId === selectedFilter).map((product, index) => ({
          slotNumber: index + 1,
          product,
        }));

  return (
    <section id="produtos-em-destaque" className="bg-[#F4F7FA] py-10 sm:py-12">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mb-5 sm:mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="inline-block h-[3px] w-7 bg-[#073763] shrink-0" aria-hidden="true" />
              <h2 className="text-[22px] sm:text-[28px] font-bold text-[#073763] tracking-tight">
                {t.featured.title}
              </h2>
            </div>
            <p className="mt-2 text-[15px] sm:text-[16px] text-[#64748B] max-w-3xl">
              {t.featured.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onViewAllCatalog}
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#079B4B] hover:text-[#073763] transition-colors shrink-0 cursor-pointer"
          >
            <span>
              {t.featured.viewAllCatalogBtn} ({REAL_PRODUCTS.length})
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Clean corporate category filter tabs */}
        <div
          className="mb-6 flex flex-wrap gap-1.5"
          role="group"
          aria-label={t.categoriesShowcase.title}
        >
          <button
            type="button"
            onClick={() => setSelectedFilter('all')}
            aria-pressed={selectedFilter === 'all'}
            className={`px-3 py-1.5 rounded-md text-[13px] font-semibold border transition-colors cursor-pointer ${
              selectedFilter === 'all'
                ? 'bg-[#073763] text-white border-[#073763]'
                : 'bg-white text-[#073763] border-slate-200 hover:border-[#079B4B] hover:text-[#079B4B]'
            }`}
          >
            {t.featured.filterAll} ({FEATURED_PRODUCT_SLOTS.length})
          </button>

          {PRODUCT_CATEGORIES.map((category) => {
            const count = getProductsByCategory(category.id).length;
            const active = selectedFilter === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedFilter(category.id)}
                aria-pressed={active}
                className={`px-3 py-1.5 rounded-md text-[13px] font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#073763] text-white border-[#073763]'
                    : 'bg-white text-[#073763] border-slate-200 hover:border-[#079B4B] hover:text-[#079B4B]'
                }`}
              >
                {category.names[lang]} ({count})
              </button>
            );
          })}
        </div>

        {/* Featured product cards: 5 columns x 2 rows on desktop when showing 10 curated highlights */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5"
          data-testid="featured-products-grid"
        >
          {visibleSlots.map((slot) => {
            const product = slot.product;
            const productName = product ? product.names[lang] : t.featured.reservedNameLabel;
            const category = product
              ? CATEGORIES.find((c) => c.id === product.categoryId)
              : undefined;
            const consultHref = buildWhatsAppUrl(
              PHARMACY_INFO.whatsappMainDigits,
              buildProductInquiryMessage(
                lang,
                product ? productName : `${t.featured.title} #${slot.slotNumber}`
              )
            );

            return (
              <article
                key={product ? product.id : slot.slotNumber}
                data-testid={`featured-slot-${slot.slotNumber}`}
                className="bg-white border border-slate-200/90 rounded-lg p-3.5 flex flex-col justify-between shadow-[0_1px_3px_rgba(7,55,99,0.05)] transition-shadow hover:shadow-[0_4px_14px_rgba(7,55,99,0.09)]"
              >
                {/* 1. Product packaging image (crisp & legible) */}
                {product ? (
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="aspect-[4/3] w-full rounded-md bg-white border border-slate-100 p-2 flex items-center justify-center overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#073763]"
                    aria-label={`${t.featured.viewDetailsBtn} — ${productName}`}
                  >
                    <ProductCropImage
                      crop={product.crop}
                      alt={productName}
                      className="w-full h-full"
                    />
                  </button>
                ) : (
                  <div className="aspect-[4/3] w-full rounded-md bg-[#F4F7FA] border border-slate-100 flex flex-col items-center justify-center p-3 text-center">
                    <Package
                      className="h-8 w-8 text-[#073763]/35 mb-1.5"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <span className="text-[12px] leading-tight text-[#64748B]">
                      {t.featured.reservedImageLabel}
                    </span>
                  </div>
                )}

                {/* 2. Product title, unboxed category/brand, form & clinical indication */}
                <div className="py-3 flex-1 flex flex-col justify-between gap-2">
                  <div className="space-y-1">
                    {product && (
                      <div className="text-[12px] font-medium text-[#64748B] truncate">
                        {category?.names[lang]} <span aria-hidden="true">·</span> {product.brand}
                      </div>
                    )}
                    <h3 className="text-[15px] font-bold text-[#073763] leading-snug">
                      {product ? (
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="text-left hover:text-[#079B4B] transition-colors cursor-pointer"
                        >
                          {productName}
                        </button>
                      ) : (
                        productName
                      )}
                    </h3>
                    {product && (
                      <div className="text-[12px] font-semibold text-[#079B4B] line-clamp-1">
                        {product.presentation[lang]}
                      </div>
                    )}
                  </div>

                  {product && (
                    <p className="text-[13px] leading-snug text-[#475569] line-clamp-2">
                      {product.indication[lang]}
                    </p>
                  )}
                </div>

                {/* 3. Actions: Ver ficha + Uniform green Consult button (no price shown) */}
                <div className="space-y-2 pt-1">
                  {product && (
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="inline-flex items-center justify-center gap-1.5 w-full h-9 rounded-md border border-slate-200 bg-[#F4F7FA] hover:border-[#073763] text-[#073763] font-semibold text-[13px] transition-colors cursor-pointer"
                    >
                      <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{t.featured.viewDetailsBtn}</span>
                    </button>
                  )}

                  <a
                    href={consultHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 w-full h-11 rounded-md bg-[#079B4B] hover:bg-[#12A957] text-white font-semibold text-[14px] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#073763]"
                    aria-label={`${t.featured.consultBtn} — ${productName}`}
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>{t.featured.consultBtn}</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-4 text-[13px] text-[#64748B]">{t.featured.noPriceNote}</p>
      </div>
    </section>
  );
};
