import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, HardDrive, Home, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { CATEGORIES, PRODUCT_CATEGORIES, type Language } from '../data/pharmacy';
import type { TranslationBundle } from '../i18n/translations';
import { getProductsByCategory } from '../utils/catalog';

export type ActivePage = 'home' | 'categories' | 'delivery' | 'about' | 'contacts' | 'drive';

interface NavbarProps {
  lang: Language;
  t: TranslationBundle;
  activePage: ActivePage;
  searchQuery: string;
  orderCount: number;
  onNavigate: (page: ActivePage, categoryId?: string) => void;
  onSearchChange: (value: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  t,
  activePage,
  searchQuery,
  orderCount,
  onNavigate,
  onSearchChange,
}) => {
  const [catMenuOpen, setCatMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const catDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (catDropdownRef.current && !catDropdownRef.current.contains(event.target as Node)) {
        setCatMenuOpen(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setCatMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleLinkClick = (page: ActivePage, categoryId?: string) => {
    setCatMenuOpen(false);
    setMobileMenuOpen(false);
    onNavigate(page, categoryId);
  };

  return (
    <nav className="bg-[#073763] text-white relative z-30" aria-label="Navegação principal">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 py-2.5">
          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-md text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white cursor-pointer shrink-0"
            aria-expanded={mobileMenuOpen}
            aria-label={t.nav.menuToggle}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          {/* Desktop Navigation Items */}
          <div className="hidden lg:flex items-center gap-0.5 xl:gap-1.5">
            <button
              type="button"
              onClick={() => handleLinkClick('home')}
              className={`inline-flex items-center gap-2 px-3 py-2 rounded-md text-[15px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                activePage === 'home'
                  ? 'bg-white/15 text-white'
                  : 'text-white/90 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.nav.home}</span>
            </button>

            <div className="relative" ref={catDropdownRef}>
              <button
                type="button"
                onClick={() => setCatMenuOpen((prev) => !prev)}
                aria-expanded={catMenuOpen}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-[15px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                  activePage === 'categories' || catMenuOpen
                    ? 'bg-white/15 text-white'
                    : 'text-white/90 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span>{t.nav.categories}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-150 ${
                    catMenuOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {catMenuOpen && (
                <div
                  className="absolute left-0 top-full mt-2 w-[660px] max-h-[75vh] overflow-y-auto rounded-lg bg-white text-[#073763] shadow-lg border border-slate-200 p-4 z-40 space-y-3.5"
                  role="region"
                  aria-label={t.nav.categories}
                >
                  <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                    <span className="text-[14px] font-bold text-[#073763]">
                      {t.categoriesPage.specializedGroupTitle}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleLinkClick('categories')}
                      className="text-[13px] font-semibold text-[#079B4B] hover:underline cursor-pointer"
                    >
                      {t.categoriesShowcase.viewAllBtn}
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {PRODUCT_CATEGORIES.map((category) => {
                      const count = getProductsByCategory(category.id).length;
                      return (
                        <button
                          key={category.id}
                          type="button"
                          onClick={() => handleLinkClick('categories', category.id)}
                          className="flex items-center justify-between gap-2 text-left text-[13px] font-semibold text-[#073763] bg-[#F4F7FA] hover:bg-[#EAF2FA] hover:text-[#079B4B] rounded-md px-3 py-2 transition-colors cursor-pointer"
                        >
                          <span className="truncate">{category.names[lang]}</span>
                          <span className="text-[12px] text-[#079B4B] tabular-nums shrink-0">
                            {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-2 border-t border-slate-100">
                    <div className="text-[12px] font-bold text-[#64748B] mb-2">
                      {t.categoriesPage.departmentsGroupTitle}
                    </div>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                      {CATEGORIES.filter((cat) => !cat.isFeaturedGroup).map((category) => (
                        <button
                          key={category.id}
                          type="button"
                          onClick={() => handleLinkClick('categories', category.id)}
                          className="text-left text-[13px] text-[#073763] hover:bg-[#F4F7FA] hover:text-[#079B4B] rounded-md px-2.5 py-1 transition-colors cursor-pointer"
                        >
                          {category.names[lang]}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleLinkClick('delivery')}
              className={`inline-flex items-center gap-2 px-3 py-2 rounded-md text-[15px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                activePage === 'delivery'
                  ? 'bg-white/15 text-white'
                  : 'text-white/90 hover:bg-white/10 hover:text-white'
              }`}
            >
              <span>{t.nav.deliveryPickup}</span>
              {orderCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded bg-[#079B4B] text-white text-[12px] font-bold tabular-nums">
                  {orderCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('about')}
              className={`inline-flex items-center px-3 py-2 rounded-md text-[15px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                activePage === 'about'
                  ? 'bg-white/15 text-white'
                  : 'text-white/90 hover:bg-white/10 hover:text-white'
              }`}
            >
              <span>{t.nav.about}</span>
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('contacts')}
              className={`inline-flex items-center px-2.5 xl:px-3 py-2 rounded-md text-[14px] xl:text-[15px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                activePage === 'contacts'
                  ? 'bg-white/15 text-white'
                  : 'text-white/90 hover:bg-white/10 hover:text-white'
              }`}
            >
              <span>{t.nav.contacts}</span>
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('drive')}
              className={`inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-2 rounded-md text-[14px] xl:text-[15px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                activePage === 'drive'
                  ? 'bg-white/15 text-white'
                  : 'text-white/90 hover:bg-white/10 hover:text-white'
              }`}
            >
              <HardDrive className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.nav.drive}</span>
            </button>
          </div>

          {/* Search Field + Quick Order Badge on Mobile */}
          <div className="flex flex-1 lg:flex-initial items-center gap-2 justify-end">
            <div className="relative w-full lg:w-[220px] xl:w-[280px]">
              <label htmlFor="joyfarma-product-search" className="sr-only">
                {t.nav.searchLabel}
              </label>
              <input
                id="joyfarma-product-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t.nav.searchPlaceholder}
                className="w-full h-10 rounded-lg bg-white text-[#073763] placeholder:text-[#64748B] pl-3.5 pr-10 text-[14px] border border-transparent focus:outline-none focus:ring-2 focus:ring-[#12A957]"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label={t.nav.searchClear}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#073763] p-1 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : (
                <Search
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#073763]"
                  aria-hidden="true"
                />
              )}
            </div>

            {orderCount > 0 && (
              <button
                type="button"
                onClick={() => handleLinkClick('delivery')}
                className="lg:hidden inline-flex items-center gap-1.5 h-10 px-3 rounded-lg bg-[#079B4B] text-white text-[13px] font-semibold shrink-0 cursor-pointer"
                aria-label={`${t.header.orderListBtn} (${orderCount})`}
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span className="tabular-nums">{orderCount}</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Menu Panel */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-3 pt-1 border-t border-white/15 space-y-1">
            <button
              type="button"
              onClick={() => handleLinkClick('home')}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-md text-[15px] font-semibold text-left cursor-pointer ${
                activePage === 'home' ? 'bg-white/15 text-white' : 'text-white/90 hover:bg-white/10'
              }`}
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>{t.nav.home}</span>
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('categories')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-md text-[15px] font-semibold text-left cursor-pointer ${
                activePage === 'categories'
                  ? 'bg-white/15 text-white'
                  : 'text-white/90 hover:bg-white/10'
              }`}
            >
              <span>{t.nav.categories}</span>
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('delivery')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-md text-[15px] font-semibold text-left cursor-pointer ${
                activePage === 'delivery'
                  ? 'bg-white/15 text-white'
                  : 'text-white/90 hover:bg-white/10'
              }`}
            >
              <span>{t.nav.deliveryPickup}</span>
              {orderCount > 0 && (
                <span className="px-2 py-0.5 rounded bg-[#079B4B] text-white text-[12px] tabular-nums">
                  {orderCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('about')}
              className={`w-full flex items-center px-3 py-2.5 rounded-md text-[15px] font-semibold text-left cursor-pointer ${
                activePage === 'about'
                  ? 'bg-white/15 text-white'
                  : 'text-white/90 hover:bg-white/10'
              }`}
            >
              <span>{t.nav.about}</span>
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('contacts')}
              className={`w-full flex items-center px-3 py-2.5 rounded-md text-[15px] font-semibold text-left cursor-pointer ${
                activePage === 'contacts'
                  ? 'bg-white/15 text-white'
                  : 'text-white/90 hover:bg-white/10'
              }`}
            >
              <span>{t.nav.contacts}</span>
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('drive')}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-md text-[15px] font-semibold text-left cursor-pointer ${
                activePage === 'drive'
                  ? 'bg-white/15 text-white'
                  : 'text-white/90 hover:bg-white/10'
              }`}
            >
              <HardDrive className="h-4 w-4" aria-hidden="true" />
              <span>{t.nav.drive}</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};
