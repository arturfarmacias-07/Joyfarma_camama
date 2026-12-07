import React, { useEffect, useState } from 'react';
import { Check, Plus, X } from 'lucide-react';
import { CATEGORIES, PHARMACY_INFO, type Language, type Product } from '../data/pharmacy';
import type { TranslationBundle } from '../i18n/translations';
import { buildProductInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { ProductCropImage } from './ProductCropImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProductDetailModalProps {
  product: Product | null;
  lang: Language;
  t: TranslationBundle;
  onClose: () => void;
  onAddOrderItem: (name: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  lang,
  t,
  onClose,
  onAddOrderItem,
}) => {
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setAdded(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [product, onClose]);

  if (!product) return null;

  const category = CATEGORIES.find((c) => c.id === product.categoryId);
  const categoryName = category ? category.names[lang] : '';
  const productName = product.names[lang];
  const consultHref = buildWhatsAppUrl(
    PHARMACY_INFO.whatsappMainDigits,
    buildProductInquiryMessage(lang, productName)
  );

  const handleAdd = () => {
    onAddOrderItem(productName);
    setAdded(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#073763]/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-detail-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-xl bg-white border border-slate-200 shadow-xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-slate-100">
          <div className="space-y-0.5">
            <div className="text-[13px] font-semibold text-[#64748B]">
              {categoryName} <span aria-hidden="true">·</span> {product.brand}
            </div>
            <h2
              id="product-detail-title"
              className="text-[20px] sm:text-[22px] font-bold text-[#073763] leading-snug"
            >
              {productName}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.productDetail.closeBtn}
            className="p-1.5 rounded-md text-[#64748B] hover:text-[#073763] hover:bg-slate-100 cursor-pointer shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
          <div className="sm:col-span-5 rounded-lg border border-slate-200 bg-white p-3 aspect-square flex items-center justify-center">
            <ProductCropImage crop={product.crop} alt={productName} className="w-full h-full" />
          </div>

          <div className="sm:col-span-7 space-y-4">
            <div>
              <div className="text-[13px] font-bold text-[#073763]">
                {t.productDetail.presentationLabel}
              </div>
              <p className="text-[14px] sm:text-[15px] text-[#475569] mt-0.5 leading-relaxed">
                {product.presentation[lang]}
              </p>
            </div>

            <div>
              <div className="text-[13px] font-bold text-[#073763]">
                {t.productDetail.compositionLabel}
              </div>
              <p className="text-[14px] sm:text-[15px] text-[#475569] mt-0.5 leading-relaxed">
                {product.composition[lang]}
              </p>
            </div>

            <div>
              <div className="text-[13px] font-bold text-[#073763]">
                {t.productDetail.indicationLabel}
              </div>
              <p className="text-[14px] sm:text-[15px] text-[#475569] mt-0.5 leading-relaxed">
                {product.indication[lang]}
              </p>
            </div>

            <p className="text-[13px] text-[#64748B] pt-1 border-t border-slate-100">
              {t.productDetail.noPriceNotice}
            </p>
          </div>
        </div>

        <div className="px-6 py-4 bg-[#F4F7FA] border-t border-slate-200 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2.5">
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-lg border border-[#073763] bg-white text-[#073763] hover:bg-slate-50 font-semibold text-[14px] cursor-pointer"
          >
            {added ? (
              <>
                <Check className="h-4 w-4 text-[#079B4B]" aria-hidden="true" />
                <span>{t.productDetail.addedToOrderBtn}</span>
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>{t.productDetail.addToOrderBtn}</span>
              </>
            )}
          </button>

          <a
            href={consultHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-[#079B4B] hover:bg-[#12A957] text-white font-semibold text-[14px] transition-colors"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>{t.productDetail.consultWhatsAppBtn}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
