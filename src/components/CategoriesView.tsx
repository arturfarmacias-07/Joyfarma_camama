import React from 'react';
import { ArrowLeft, FolderOpen, Info, Plus } from 'lucide-react';
import {
  CATEGORIES,
  PHARMACY_INFO,
  PRODUCT_CATEGORIES,
  type Language,
  type Product,
} from '../data/pharmacy';
import type { TranslationBundle } from '../i18n/translations';
import { getProductsByCategory } from '../utils/catalog';
import { buildProductInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { ProductCropImage } from './ProductCropImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface CategoriesViewProps {
  lang: Language;
  t: TranslationBundle;
  selectedCategoryId: string | null;
  onSelectCategory: (id: string) => void;
  onSelectProduct: (product: Product) => void;
  onBackHome: () => void;
  onAddOrderItem: (name: string) => void;
}

export const CategoriesView: React.FC<CategoriesViewProps> = ({
  lang,
  t,
  selectedCategoryId,
  onSelectCategory,
  onSelectProduct,
  onBackHome,
  onAddOrderItem,
}) => {
  const activeCategory =
    CATEGORIES.find((cat) => cat.id === selectedCategoryId) || CATEGORIES[0];
  const departmentCategories = CATEGORIES.filter((cat) => !cat.isFeaturedGroup);
  const products = getProductsByCategory(activeCategory.id);
  const consultHref = buildWhatsAppUrl(
    PHARMACY_INFO.whatsappMainDigits,
    buildProductInquiryMessage(lang, activeCategory.names[lang])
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
            <span>{t.categoriesPage.backHome}</span>
          </button>

          <h1 className="text-[26px] sm:text-[32px] font-bold text-[#073763]">
            {t.categoriesPage.title}
          </h1>
          <p className="text-[15px] sm:text-[16px] text-[#64748B] max-w-2xl">
            {t.categoriesPage.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Grouped category sidebar */}
          <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 p-4 space-y-4">
            <div className="space-y-1.5">
              <div className="px-2 text-[12px] font-bold uppercase tracking-wider text-[#079B4B]">
                {t.categoriesPage.specializedGroupTitle}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1">
                {PRODUCT_CATEGORIES.map((category) => {
                  const isSelected = category.id === activeCategory.id;
                  const count = getProductsByCategory(category.id).length;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => onSelectCategory(category.id)}
                      className={`w-full flex items-center justify-between gap-2 text-left px-3.5 py-2.5 rounded-lg text-[14px] font-semibold transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#073763] text-white'
                          : 'text-[#073763] hover:bg-[#F4F7FA]'
                      }`}
                    >
                      <span>{category.names[lang]}</span>
                      <span
                        className={`text-[13px] tabular-nums shrink-0 ${
                          isSelected ? 'text-white/85' : 'text-[#079B4B]'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 space-y-1.5">
              <div className="px-2 text-[12px] font-bold uppercase tracking-wider text-[#64748B]">
                {t.categoriesPage.departmentsGroupTitle}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1">
                {departmentCategories.map((category) => {
                  const isSelected = category.id === activeCategory.id;
                  const count = getProductsByCategory(category.id).length;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => onSelectCategory(category.id)}
                      className={`w-full flex items-center justify-between gap-2 text-left px-3.5 py-2 rounded-lg text-[14px] font-semibold transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#073763] text-white'
                          : 'text-[#073763] hover:bg-[#F4F7FA]'
                      }`}
                    >
                      <span>{category.names[lang]}</span>
                      {count > 0 && (
                        <span
                          className={`text-[13px] tabular-nums shrink-0 ${
                            isSelected ? 'text-white/85' : 'text-[#079B4B]'
                          }`}
                        >
                          {count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Selected category panel */}
          <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-6 space-y-5">
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-100">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF2FA] text-[#073763] shrink-0">
                  <FolderOpen className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="space-y-1">
                  <h2 className="text-[22px] font-bold text-[#073763]">
                    {activeCategory.names[lang]}
                  </h2>
                  {activeCategory.description && (
                    <p className="text-[14px] text-[#475569] leading-relaxed">
                      {activeCategory.description[lang]}
                    </p>
                  )}
                </div>
              </div>
              {products.length > 0 && (
                <span className="text-[14px] font-semibold text-[#64748B] tabular-nums shrink-0">
                  {products.length}
                </span>
              )}
            </div>

            {products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {products.map((product) => {
                  const productName = product.names[lang];
                  return (
                    <article
                      key={product.id}
                      className="rounded-lg border border-slate-200 bg-white p-4 flex flex-col justify-between gap-3"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="aspect-[4/3] w-full rounded-md bg-white border border-slate-100 p-2 flex items-center justify-center overflow-hidden cursor-pointer"
                        aria-label={`${t.featured.viewDetailsBtn} — ${productName}`}
                      >
                        <ProductCropImage
                          crop={product.crop}
                          alt={productName}
                          className="w-full h-full"
                        />
                      </button>

                      <div className="space-y-1.5 flex-1">
                        <div className="text-[12px] font-medium text-[#64748B]">
                          {product.brand} <span aria-hidden="true">·</span>{' '}
                          <span className="text-[#079B4B] font-semibold">
                            {product.presentation[lang]}
                          </span>
                        </div>
                        <h3 className="font-bold text-[16px] text-[#073763] leading-snug">
                          {productName}
                        </h3>
                        <p className="text-[12px] font-medium text-[#073763]/85 leading-snug">
                          {product.composition[lang]}
                        </p>
                        <p className="text-[13px] leading-relaxed text-[#475569]">
                          {product.indication[lang]}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="inline-flex items-center justify-center gap-1.5 h-10 rounded-md border border-slate-200 bg-[#F4F7FA] hover:border-[#073763] text-[#073763] font-semibold text-[13px] cursor-pointer"
                        >
                          <Info className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.featured.viewDetailsBtn}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onAddOrderItem(productName)}
                          className="inline-flex items-center justify-center gap-1.5 h-10 rounded-md border border-[#073763] text-[#073763] hover:bg-slate-50 font-semibold text-[13px] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.categoriesPage.addCategoryRequest}</span>
                        </button>
                      </div>

                      <a
                        href={buildWhatsAppUrl(
                          PHARMACY_INFO.whatsappMainDigits,
                          buildProductInquiryMessage(lang, productName)
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 h-11 rounded-md bg-[#079B4B] hover:bg-[#12A957] text-white font-semibold text-[14px] transition-colors"
                      >
                        <WhatsAppIcon className="h-4 w-4 shrink-0" />
                        <span>{t.featured.consultBtn}</span>
                      </a>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-lg bg-[#F4F7FA] border border-slate-200 p-5 space-y-4">
                <p className="text-[15px] leading-relaxed text-[#475569]">
                  {t.categoriesPage.catalogPending}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={consultHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#079B4B] hover:bg-[#12A957] text-white font-semibold text-[14px] px-4 h-11 transition-colors"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>{t.categoriesPage.consultCategory}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onAddOrderItem(activeCategory.names[lang])}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-[#073763] text-[#073763] hover:bg-slate-50 font-semibold text-[14px] px-4 h-11 transition-colors cursor-pointer"
                  >
                    <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.categoriesPage.addCategoryRequest}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
