import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import { useCountry } from '../hooks/useCountry';
import { ShoppingCart, Globe } from 'lucide-react';

type ViewTab = 'store' | 'converter' | 'about';

interface NavbarProps {
  activeView: ViewTab;
  onViewChange: (view: ViewTab) => void;
  onCartClick: () => void;
}

export default function Navbar({ activeView, onViewChange, onCartClick }: NavbarProps) {
  const { isAuthenticated, username, login, logout } = useAuth();
  const { cartItems } = useCart();
  const { selectedCountry } = useCountry();

  const tabs: { key: ViewTab; label: string }[] = [
    { key: 'store', label: 'Store' },
    { key: 'converter', label: 'Converter' },
    { key: 'about', label: 'About' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-xl border-b border-slate-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2">
          {/* Brand */}
          <button onClick={() => onViewChange('store')} className="flex items-center gap-2 shrink-0">
            <span className="text-lg font-bold bg-gradient-to-r from-orange-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">JDU Tech Hall</span>
          </button>

          {/* Desktop Tabs */}
          <div className="hidden md:flex items-center gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => onViewChange(tab.key)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                  activeView === tab.key
                    ? 'bg-orange-600/20 text-orange-400 border border-orange-500/30'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Right side: country, cart, auth */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => onViewChange('converter')}
              className="flex items-center gap-1 text-xs text-slate-400 hover:text-cyan-400 transition-colors"
              title={`${selectedCountry.name} (${selectedCountry.currency})`}
            >
              <Globe size={14} />
              <span className="hidden sm:inline">{selectedCountry.code}</span>
            </button>

            {/* Cart button — opens drawer via prop callback */}
            <button
              onClick={onCartClick}
              className="relative p-2 text-slate-300 hover:text-white transition-colors"
              aria-label="Cart"
            >
              <ShoppingCart size={20} />
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-orange-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center">
                  {cartItems.length > 9 ? '9+' : cartItems.length}
                </span>
              )}
            </button>

            {/* Unified Pi Auth Button */}
            {isAuthenticated ? (
              <button
                onClick={logout}
                className="px-3 py-1.5 rounded-md text-xs font-medium bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-600/30 transition-all"
              >
                {username ?? 'Connected'}
              </button>
            ) : (
              <button
                onClick={login}
                className="px-3 py-1.5 rounded-md text-xs font-medium bg-orange-600 text-white hover:bg-orange-700 transition-all shadow-lg shadow-orange-600/20"
              >
                Connect Pi
              </button>
            )}
          </div>
        </div>

        {/* Mobile tabs */}
        <div className="md:hidden flex gap-1 pb-2 overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => onViewChange(tab.key)}
              className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                activeView === tab.key
                  ? 'bg-orange-600/20 text-orange-400 border border-orange-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}