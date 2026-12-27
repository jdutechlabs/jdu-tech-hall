import { products } from '../data/products';

export default function CategoryPills() {
  const categories = Array.from(new Set(products.map(p => p.id)));

  return (
    <div className="flex overflow-x-auto space-x-2 mb-6">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => {}} // placeholder for category filtering
          className="px-3 py-1 bg-gray-200 rounded text-sm text-gray-700 hover:bg-gray-300"
        >
          {category.charAt(0).toUpperCase() + category.slice(1)}
        </button>
      ))}
    </div>
  );
}