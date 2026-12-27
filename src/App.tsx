import { useState } from 'react';
import { useAuth } from './hooks/useAuth';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import FlashDeals from './components/FlashDeals';
import CategoryPills from './components/CategoryPills';
import CurrencyConverter from './components/CurrencyConverter';
import CartDrawer from './components/CartDrawer';
import { products } from './data/products';
import { useCart } from './hooks/useCart';
import Pi from './components/Pi';

export default function App() {
  const { login, logout, isAuthenticated, username } = useAuth();
  const { cartItems, addItem, removeItem } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [cartOpen, setCartOpen] = useState(false);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-slate-900">JDU Tech Hall</h1>
          <div className="flex gap-3 items-center">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-gray-600">{username}</span>
                <button onClick={logout} className="px-3 py-1 bg-red-500 text-white rounded text-sm">Logout</button>
              </>
            ) : (
              <button onClick={login} className="px-3 py-1 bg-orange-600 text-white rounded text-sm">Login with Pi</button>
            )}
            <button onClick={() => setCartOpen(true)} className="px-3 py-1 bg-slate-800 text-white rounded text-sm">
              Cart ({cartItems.length})
            </button>
          </div>
        </div>

        <SearchBar query={searchQuery} onSearch={handleSearch} />
        <FlashDeals />
        <CategoryPills />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
              <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
                <p className="text-sm text-gray-500 mb-2 line-clamp-2">{product.description}</p>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-bold text-slate-900">${product.priceUsd}</span>
                  <Pi price={product.priceUsd / 314159} />
                </div>
                <button
                  onClick={() => addItem({ id: product.id, name: product.name, priceUsd: product.priceUsd })}
                  className="w-full py-2 bg-orange-600 text-white rounded hover:bg-orange-700 text-sm font-medium"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      <CurrencyConverter />

      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onItemRemove={removeItem}
      />
    </div>
  );
}
