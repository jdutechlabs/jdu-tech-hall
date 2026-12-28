import { useState } from 'react';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import FlashDeals from './components/FlashDeals';
import CategoryPills from './components/CategoryPills';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import CountryPrismGate from './components/CountryPrismGate';
import ConverterPage from './components/ConverterPage';
import AboutPage from './components/AboutPage';
import HeroBanner from './components/HeroBanner';
import ContactSection from './components/ContactSection';
import { products, type Product } from './data/products';
import { useCart } from './hooks/useCart';
import { ToastProvider } from './hooks/useToast';
import { CountryProvider } from './hooks/useCountry';

type ViewTab = 'store' | 'converter' | 'about';

export default function App() {
  const [activeView, setActiveView] = useState<ViewTab>('store');
  const [gateDone, setGateDone] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('jdu-country-gate-done') === 'true';
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const { cartItems, addItem, removeItem, updateQty } = useCart();

  const handleAddToCart = (product: Product) => {
    addItem({ id: product.id, name: product.name, priceUsd: product.priceUsd, imageUrl: product.imageUrl, condition: product.condition ?? 'Brand New' });
  };

  const handleHeroNavigate = (action: 'store' | 'converter' | 'contact') => {
    if (action === 'contact') {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      setActiveView(action);
    }
  };

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !activeCategory || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  if (!gateDone) {
    return (
      <CountryProvider>
        <ToastProvider>
          <CountryPrismGate onDone={() => setGateDone(true)} />
        </ToastProvider>
      </CountryProvider>
    );
  }

  return (
    <CountryProvider>
      <ToastProvider>
        <div className="min-h-screen bg-slate-950 text-white">
          <Navbar activeView={activeView} onViewChange={setActiveView} onCartClick={() => setCartOpen(true)} />

          {activeView === 'store' && (
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              {/* Hero banner FIRST above the fold */}
              <HeroBanner onNavigate={handleHeroNavigate} />

              <FlashDeals />
              <div className="mt-6">
                <SearchBar query={searchQuery} onSearch={setSearchQuery} />
                <CategoryPills activeCategory={activeCategory} onSelect={setActiveCategory} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
                ))}
              </div>

              {filteredProducts.length === 0 && (
                <p className="text-center text-slate-400 py-12">No products found matching your search.</p>
              )}

              {/* Contact / Service Inquiry section */}
              <ContactSection />
            </main>
          )}

          {activeView === 'converter' && <ConverterPage />}
          {activeView === 'about' && <AboutPage />}

          <footer className="border-t border-slate-800/50 mt-12 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-slate-400">
              <span>© 2026 JDU Tech Hall — Pi GCV Storefront</span>
              <div className="flex gap-4">
                <button onClick={() => setActiveView('store')} className="hover:text-cyan-400 transition-colors">Store</button>
                <button onClick={() => setActiveView('converter')} className="hover:text-cyan-400 transition-colors">Converter</button>
                <button onClick={() => setActiveView('about')} className="hover:text-cyan-400 transition-colors">About</button>
                <a href="#contact" className="hover:text-orange-400 transition-colors">Contact</a>
              </div>
            </div>
          </footer>

          <CartDrawer
            isOpen={cartOpen}
            items={cartItems}
            onClose={() => setCartOpen(false)}
            onItemRemove={removeItem}
            onUpdateQty={updateQty}
          />
        </div>
      </ToastProvider>
    </CountryProvider>
  );
}