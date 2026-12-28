import { Zap } from 'lucide-react';

const deals = ['20% OFF', 'Free Shipping', 'Limited Time', 'Pi GCV Locked'];

export default function FlashDeals() {
  return (
    <div className="bg-gradient-to-r from-orange-900/30 via-cyan-900/20 to-indigo-900/30 backdrop-blur-md p-4 rounded-xl border border-orange-500/20 shadow-lg shadow-orange-500/5">
      <h4 className="text-base font-semibold mb-2 flex items-center gap-2 text-orange-300">
        <Zap size={16} />
        Flash Deals
      </h4>
      <div className="overflow-x-auto whitespace-nowrap pb-1">
        {deals.map((deal) => (
          <span key={deal} className="inline-block px-3 py-1 mr-2 bg-orange-500/15 border border-orange-500/30 rounded-full text-xs font-medium text-orange-200">
            {deal}
          </span>
        ))}
      </div>
    </div>
  );
}