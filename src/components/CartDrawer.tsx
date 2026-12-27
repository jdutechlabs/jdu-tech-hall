import { useState } from 'react';

type CartItem = {
  id: string;
  name: string;
  priceUsd: number;
  qty: number;
};

type Props = {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onItemRemove: (id: string) => void;
};

export default function CartDrawer({ isOpen, items, onClose, onItemRemove }: Props) {
  const [visible, setVisible] = useState(isOpen);

  useEffect(() => {
    setVisible(isOpen);
  }, [isOpen]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-50 flex bg-white shadow-lg">
      <div className="w-96">
        <div className="flex justify-between items-center p-4 border-b">
          <h3 className="text-lg font-semibold">Your Cart</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            Close
          </button>
        </div>
        <div className="p-4">
          {items.length === 0 ? (
            <p className="text-gray-500">Your cart is empty.</p>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li key={item.id} className="flex justify-between items-center p-2 border-b">
                  <div>
                    <strong>{item.name}</strong>
                    <br />
                    <span className="text-sm text-gray-500">
                      {item.qty} x ${item.priceUsd}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <button
                      onClick={() => onItemRemove(item.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      Remove
                    </button>
                    <span className="ml-2 text-sm">{item.qty}</span>
                  </div>
                </li>
              ))}
              <div className="mt-4">
                <span className="text-lg font-semibold">
                  Total: {items.reduce((sum, item) => sum + item.priceUsd * item.qty, 0)} USD
                </span>
              </div>
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}