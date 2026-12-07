import React from 'react';
import { ArrowRight, LayoutGrid } from 'lucide-react';
import { PRODUCT_CATEGORIES, REAL_PRODUCTS, type Language } from '../data/pharmacy';
import type { TranslationBundle } from '../i18n/translations';
import { getProductsByCategory } from '../utils/catalog';
import { ProductCropImage } from './ProductCropImage';

interface CategoriesShowcaseSectionProps {
  lang: Language;
  t: TranslationBundle;
  onSelectCategory: (categoryId: string) => void;
  onViewAllCategories: () => void;
}

export const CategoriesShowcaseSection: React.FC<CategoriesShowcaseSectionProps> = ({
  lang,
  t,
  onSelectCategory,
  onViewAllCategories,
}) => {
  return (
    <section
      id="categorias-em-destaque"
      className="bg-white border-t border-b border-slate-200/80 py-10 sm:py-12"
      aria-labelledby="categories-showcase-heading"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <div className="flex items-center gap-3">
              <span className="inline-block h-[3px] w-7 bg-[#073763] shrink-0" aria-hidden="true" />
              <h2
                id="categories-showcase-heading"
                className="text-[22px] sm:text-[28px] font-bold text-[#073763] tracking-tight"
              >
                {t.categoriesShowcase.title}
              </h2>
            </div>
            <p className="mt-2 text-[15px] sm:text-[16px] text-[#64748B] max-w-3xl">
              {t.categoriesShowcase.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onViewAllCategories}
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#079B4B] hover:text-[#073763] transition-colors shrink-0 cursor-pointer"
          >
            <span>{t.categoriesShowcase.viewAllBtn}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* 29 populated clinical categories + 1 full-directory summary card = balanced 5x6 desktop grid (30 cards) */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3"
          data-testid="home-categories-grid"
        >
          {PRODUCT_CATEGORIES.map((category) => {
            const products = getProductsByCategory(category.id);
            const coverProduct = products[0];
            const countLabel =
              products.length === 1
                ? t.categoriesShowcase.productCountSingular
                : t.categoriesShowcase.productCountPlural;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                data-testid={`home-category-card-${category.id}`}
                className="group text-left bg-[#F4F7FA] hover:bg-white border border-slate-200 hover:border-[#079B4B] rounded-lg p-3 flex flex-col justify-between gap-2.5 transition-all shadow-[0_1px_2px_rgba(7,55,99,0.04)] hover:shadow-[0_4px_12px_rgba(7,55,99,0.08)] cursor-pointer"
              >
                <div className="flex items-start gap-2.5">
                  {coverProduct && (
                    <div className="w-12 h-12 shrink-0 rounded-md bg-white border border-slate-200/80 p-1 flex items-center justify-center overflow-hidden">
                      <ProductCropImage
                        crop={coverProduct.crop}
                        alt={category.names[lang]}
                        className="w-full h-full"
                      />
                    </div>
                  )}

                  <div className="min-w-0 space-y-0.5 flex-1">
                    <div className="text-[11px] font-bold text-[#079B4B] tabular-nums">
                      {products.length} {countLabel}
                    </div>
                    <h3 className="text-[13px] sm:text-[14px] font-bold text-[#073763] group-hover:text-[#079B4B] leading-snug transition-colors">
                      {category.names[lang]}
                    </h3>
                  </div>
                </div>

                {category.description && (
                  <p className="text-[12px] leading-snug text-[#475569] line-clamp-2">
                    {category.description[lang]}
                  </p>
                )}

                <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#073763] group-hover:text-[#079B4B] pt-2 border-t border-slate-200/80">
                  <span>{t.categoriesShowcase.exploreBtn}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}

          {/* 30th card: Direct access to all pharmacy departments & full 145-product catalog */}
          <button
            type="button"
            onClick={onViewAllCategories}
            className="group text-left bg-[#073763] hover:bg-[#0A4780] text-white rounded-lg p-3 flex flex-col justify-between gap-2.5 transition-colors cursor-pointer"
          >
            <div className="flex items-start gap-2.5">
              <div className="w-12 h-12 shrink-0 rounded-md bg-white/10 flex items-center justify-center">
                <LayoutGrid className="h-5 w-5 text-white" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <div className="text-[12px] font-bold text-[#6EE7B7] tabular-nums">
                  {REAL_PRODUCTS.length} {t.categoriesShowcase.productCountPlural}
                </div>
                <h3 className="text-[14px] sm:text-[15px] font-bold leading-snug">
                  {t.categoriesShowcase.viewAllBtn}
                </h3>
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-white/95 pt-2 border-t border-white/15">
              <span>{t.categoriesShowcase.exploreBtn}</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};
