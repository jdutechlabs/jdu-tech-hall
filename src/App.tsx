import { useState, useEffect, useCallback } from 'react';
import {
  BrowserRouter, Routes, Route, useNavigate, useParams, useSearchParams, Navigate, useLocation,
} from 'react-router-dom';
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
import ProductDetailPage from './components/ProductDetailPage';
import CheckoutPage from './components/CheckoutPage';
import OrderConfirmationPage from './components/OrderConfirmationPage';
import { products, type Product } from './data/products';
import { useCart, CartProvider } from './hooks/useCart';
import { ToastProvider } from './hooks/useToast';
import { CountryProvider } from './hooks/useCountry';

export type ViewTab = 'store' | 'converter' | 'about';

/* ────────────────────────────────────────────────────────────────
   Store view — the storefront grid
   ──────────────────────────────────────────────────────────────── */
function StoreView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const [activeCategory, setActiveCategory] = useState<string | null>(categoryParam);
  const { addItem } = useCart();

  const handleAddToCart = useCallback(
    (product: Product) => {
      addItem({
        id: product.id,
        name: product.name,
        priceUsd: product.priceUsd,
        imageUrl: product.imageUrl,
        condition: product.condition,
      });
    },
    [addItem],
  );

  // Keep the category pill in sync with the ?category= query param
  useEffect(() => {
    setActiveCategory(categoryParam);
  }, [categoryParam]);

  const filteredProducts = products.filter((p) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q);
    const matchesCategory = !activeCategory || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCategory = (c: string | null) => {
    setActiveCategory(c);
    if (c) setSearchParams({ category: c });
    else setSearchParams({});
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero banner FIRST above the fold */}
      <HeroBanner
        onNavigate={(a) => {
          if (a === 'converter') window.location.assign('/converter');
          else if (a === 'contact') document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      <FlashDeals />
      <div className="mt-6">
        <SearchBar query={searchQuery} onSearch={setSearchQuery} />
        <CategoryPills activeCategory={activeCategory} onSelect={handleCategory} />
      </div>

      {activeCategory && (
        <div className="mt-6 flex items-center gap-2 text-xs text-slate-400">
          <span className="px-2.5 py-1 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-400 font-medium">
            {activeCategory}
          </span>
          <span>
            {filteredProducts.length} item{filteredProducts.length === 1 ? '' : 's'}
          </span>
          <button
            onClick={() => handleCategory(null)}
            className="ml-1 text-slate-500 hover:text-white transition-colors"
          >
            Clear filter
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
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
  );
}

/* ────────────────────────────────────────────────────────────────
   Product detail route
   ──────────────────────────────────────────────────────────────── */
function ProductRoute() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [id]);

  if (!product) {
    return (
      <main className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-xl font-bold text-white">Product not found</h1>
        <p className="mt-2 text-sm text-slate-400">That item may have been removed or renamed.</p>
        <button
          onClick={() => navigate('/')}
          className="mt-6 px-5 py-2.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold transition-colors"
        >
          Back to store
        </button>
      </main>
    );
  }

  const related = [
    ...products.filter((p) => p.id !== product.id && p.category === product.category),
    ...products.filter((p) => p.id !== product.id && p.category !== product.category),
  ];

  return (
    <ProductDetailPage
      product={product}
      related={related}
      onViewProduct={(pid) => navigate(`/product/${pid}`)}
    />
  );
}

/* ────────────────────────────────────────────────────────────────
   Shared shell — navbar + footer around every route
   ──────────────────────────────────────────────────────────────── */
function Shell({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [cartOpen, setCartOpen] = useState(false);
  const { cartItems, removeItem, updateQty } = useCart();

  const path = location.pathname;
  const activeView: ViewTab =
    path === '/converter' ? 'converter' : path === '/about' ? 'about' : 'store';

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar
        activeView={activeView}
        onViewChange={(v) => navigate(v === 'store' ? '/' : `/${v}`)}
        onCartClick={() => setCartOpen(true)}
      />

      {children}

      <footer className="border-t border-slate-800/50 mt-12 py-8 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-slate-400">
          <span>© 2026 JDU Tech Hall — Pi GCV Storefront</span>
          <div className="flex gap-4">
            <button onClick={() => navigate('/')} className="hover:text-cyan-400 transition-colors">Store</button>
            <button onClick={() => navigate('/converter')} className="hover:text-cyan-400 transition-colors">Converter</button>
            <button onClick={() => navigate('/about')} className="hover:text-cyan-400 transition-colors">About</button>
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
  );
}

/* ────────────────────────────────────────────────────────────────
   Country gate — must clear before the store renders
   ──────────────────────────────────────────────────────────────── */
function CountryGate() {
  const [gateDone, setGateDone] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('jdu-country-gate-done') === 'true';
  });

  if (!gateDone) {
    return <CountryPrismGate onDone={() => setGateDone(true)} />;
  }
  return null;
}

/* ────────────────────────────────────────────────────────────────
   Root
   ──────────────────────────────────────────────────────────────── */
export default function App() {
  return (
    <CountryProvider>
      <ToastProvider>
        <CartProvider>
          <BrowserRouter>
            <CountryGate />
            <Shell>
              <Routes>
                <Route path="/" element={<StoreView />} />
                <Route path="/product/:id" element={<ProductRoute />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/order-confirmed" element={<OrderConfirmationPage />} />
                <Route path="/converter" element={<ConverterPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Shell>
          </BrowserRouter>
        </CartProvider>
      </ToastProvider>
    </CountryProvider>
  );
}
