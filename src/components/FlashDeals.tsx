export default function FlashDeals() {
  return (
    <div className="bg-orange-100 p-4 rounded-lg shadow-sm">
      <h4 className="text-lg font-semibold mb-2">Flash Deals</h4>
      <div className="overflow-x-auto whitespace-nowrap">
        <div className="inline-block px-2 py-1 bg-orange-200 rounded">
          20% OFF
        </div>
        <div className="inline-block px-2 py-1 bg-orange-200 rounded">
          Free Shipping
        </div>
        <div className="inline-block px-2 py-1 bg-orange-200 rounded">
          Limited Time
        </div>
      </div>
    </div>
  );
}