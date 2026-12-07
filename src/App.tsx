import { useEffect, useState } from 'react';
import type { Language, Product } from './data/pharmacy';
import { TRANSLATIONS } from './i18n/translations';
import type { OrderItem } from './utils/whatsapp';
import { AboutView } from './components/AboutView';
import { CategoriesShowcaseSection } from './components/CategoriesShowcaseSection';
import { CategoriesView } from './components/CategoriesView';
import { ContactsView } from './components/ContactsView';
import { DeliveryPickupView } from './components/DeliveryPickupView';
import { FeaturedProductsSection } from './components/FeaturedProductsSection';
import { Footer } from './components/Footer';
import { GoogleDriveView } from './components/GoogleDriveView';
import { HeaderBar } from './components/HeaderBar';
import { HeroSection } from './components/HeroSection';
import { Navbar, type ActivePage } from './components/Navbar';
import { PrescriptionHelpSection } from './components/PrescriptionHelpSection';
import { PrescriptionModal } from './components/PrescriptionModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SearchResultsPanel } from './components/SearchResultsPanel';
import { ServicesStrip } from './components/ServicesStrip';
import { SocialModal } from './components/SocialModal';

export default function App() {
  const [lang, setLang] = useState<Language>('pt');
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(
    'antibioticos'
  );
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [prescriptionModalOpen, setPrescriptionModalOpen] = useState(false);
  const [socialModalOpen, setSocialModalOpen] = useState(false);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handleNavigate = (page: ActivePage, categoryId?: string) => {
    setSearchQuery('');
    setActivePage(page);
    if (categoryId) {
      setSelectedCategoryId(categoryId);
    }
    window.scrollTo(0, 0);
  };

  const handleConsultProducts = () => {
    if (activePage !== 'home') {
      setActivePage('home');
      setTimeout(() => {
        document.getElementById('produtos-em-destaque')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById('produtos-em-destaque')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddOrderItem = (name: string, quantity = 1) => {
    const cleanName = name.trim();
    if (!cleanName) return;
    setOrderItems((prev) => {
      const existing = prev.find(
        (item) => item.name.toLowerCase() === cleanName.toLowerCase()
      );
      if (existing) {
        return prev.map((item) =>
          item.id === existing.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          name: cleanName,
          quantity,
        },
      ];
    });
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setOrderItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setOrderItems((prev) => prev.filter((item) => item.id !== id));
  };

  const totalOrderCount = orderItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#073763]">
      {/* 1. Cabeçalho institucional */}
      <HeaderBar
        lang={lang}
        t={t}
        onGoHome={() => handleNavigate('home')}
        onOpenPrescription={() => setPrescriptionModalOpen(true)}
        onOpenContacts={() => handleNavigate('contacts')}
      />

      {/* 2. Barra de navegação */}
      <Navbar
        lang={lang}
        t={t}
        activePage={activePage}
        searchQuery={searchQuery}
        orderCount={totalOrderCount}
        onNavigate={handleNavigate}
        onSearchChange={setSearchQuery}
      />

      {/* Live Search Results (real catalog products + categories) */}
      <SearchResultsPanel
        lang={lang}
        t={t}
        query={searchQuery}
        onClearSearch={() => setSearchQuery('')}
        onSelectCategory={(catId) => {
          setSearchQuery('');
          handleNavigate('categories', catId);
        }}
        onSelectProduct={(product) => setSelectedProduct(product)}
        onAddOrderItem={(name) => handleAddOrderItem(name, 1)}
        onGoToDelivery={() => {
          setSearchQuery('');
          handleNavigate('delivery');
        }}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <>
            {/* 3. Apresentação principal — HERO */}
            <HeroSection
              lang={lang}
              t={t}
              onConsultProducts={handleConsultProducts}
              onOpenPrescription={() => setPrescriptionModalOpen(true)}
            />

            {/* Categorias coerentes com os produtos reais publicados */}
            <CategoriesShowcaseSection
              lang={lang}
              t={t}
              onSelectCategory={(catId) => handleNavigate('categories', catId)}
              onViewAllCategories={() => handleNavigate('categories')}
            />

            {/* 4. Produtos em destaque — 10 produtos reais */}
            <FeaturedProductsSection
              lang={lang}
              t={t}
              onSelectProduct={(product) => setSelectedProduct(product)}
              onViewAllCatalog={() => handleNavigate('categories')}
            />

            {/* 5. Faixa de serviços e vantagens */}
            <ServicesStrip t={t} onOpenDelivery={() => handleNavigate('delivery')} />

            {/* Secção de medicamentos difíceis e envio de receitas */}
            <PrescriptionHelpSection
              lang={lang}
              t={t}
              onOpenPrescriptionModal={() => setPrescriptionModalOpen(true)}
            />
          </>
        )}

        {activePage === 'categories' && (
          <CategoriesView
            lang={lang}
            t={t}
            selectedCategoryId={selectedCategoryId}
            onSelectCategory={(id) => setSelectedCategoryId(id)}
            onSelectProduct={(product) => setSelectedProduct(product)}
            onBackHome={() => handleNavigate('home')}
            onAddOrderItem={(name) => {
              handleAddOrderItem(name, 1);
              handleNavigate('delivery');
            }}
          />
        )}

        {activePage === 'delivery' && (
          <DeliveryPickupView
            lang={lang}
            t={t}
            items={orderItems}
            onAddItem={handleAddOrderItem}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveItem}
            onBackHome={() => handleNavigate('home')}
          />
        )}

        {activePage === 'about' && (
          <AboutView t={t} onBackHome={() => handleNavigate('home')} />
        )}

        {activePage === 'contacts' && (
          <ContactsView lang={lang} t={t} onBackHome={() => handleNavigate('home')} />
        )}

        {activePage === 'drive' && (
          <GoogleDriveView
            lang={lang}
            t={t}
            onBackHome={() => handleNavigate('home')}
            onAddOrderItem={(name) => {
              handleAddOrderItem(name, 1);
              handleNavigate('delivery');
            }}
          />
        )}
      </main>

      {/* 6. Rodapé institucional + 7. Barra inferior do rodapé */}
      <Footer
        lang={lang}
        t={t}
        onChangeLang={setLang}
        onOpenAbout={() => handleNavigate('about')}
        onOpenFacebookModal={() => setSocialModalOpen(true)}
      />

      {/* Modals */}
      <ProductDetailModal
        product={selectedProduct}
        lang={lang}
        t={t}
        onClose={() => setSelectedProduct(null)}
        onAddOrderItem={(name) => handleAddOrderItem(name, 1)}
      />

      <PrescriptionModal
        open={prescriptionModalOpen}
        lang={lang}
        t={t}
        onClose={() => setPrescriptionModalOpen(false)}
      />

      <SocialModal
        open={socialModalOpen}
        t={t}
        onClose={() => setSocialModalOpen(false)}
      />
    </div>
  );
}
