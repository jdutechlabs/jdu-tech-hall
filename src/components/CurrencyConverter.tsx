import { useState } from 'react';
import { convert, getRate } from '../lib/converter';

export default function CurrencyConverter() {
  const [isOpen, setIsOpen] = useState(false);
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('NGN');
  const [value, setValue] = useState(1);
  const [rate, setRate] = useState(1);
  const [convertedValue, setConvertedValue] = useState(0);
  const [loading, setLoading] = useState(false);

  const toggleOpen = () => setIsOpen(!isOpen);

  const calculate = async () => {
    setLoading(true);
    try {
      const fromRate = await getRate(from, 'USD');
      const toRate = await getRate(to, 'USD');
      const fromUsd = value * fromRate;
      const toUsd = convertedValue * toRate;
      const diff = toUsd - fromUsd;
      setRate(diff / fromUsd);
      setConvertedValue(toUsd);
    } catch (error) {
      console.error('Conversion error', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex bg-white shadow-lg">
      <div className="flex flex-col min-w-64">
        <div className="flex justify-between items-center p-4 border-b">
          <h3 className="text-lg font-semibold">Currency Converter</h3>
          <button
            onClick={toggleOpen}
            className="text-gray-500 hover:text-gray-700"
          >
            {isOpen ? 'Close' : 'Open'}
          </button>
        </div>
        <div className="p-4">
          <div className="flex items-center mb-4">
            <span className="mr-2">From</span>
            <select
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="border rounded p-2 flex-1"
            >
              <option value="USD">USD</option>
              <option value="NGN">NGN</option>
              <option value="Pi">Pi</option>
              <option value="EUR">EUR</option>
            </select>
          </div>
          <div className="flex items-center mb-4">
            <span className="mr-2">To</span>
            <select
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="border rounded p-2 flex-1"
            >
              <option value="USD">USD</option>
              <option value="NGN">NGN</option>
              <option value="Pi">Pi</option>
              <option value="EUR">EUR</option>
            </select>
          </div>
          <div className="flex items-center mb-4">
            <span className="mr-2">Value</span>
            <input
              type="number"
              value={value}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                setValue(isNaN(val) ? 0 : val);
              }}
              className="border rounded p-2 flex-1"
            />
          </div>
          <div className="flex items-center mb-4">
            <span className="mr-2">Converted</span>
            <input
              type="number"
              value={convertedValue}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                setConvertedValue(isNaN(val) ? 0 : val);
                calculate();
              }}
              className="border rounded p-2 flex-1"
            />
          </div>
          {loading && <p className="text-sm text-gray-500">Loading rates...</p>}
          <button
            onClick={calculate}
            disabled={loading}
            className="w-full py-2 mt-4 bg-orange-600 text-white rounded hover:bg-orange-700 disabled:opacity-50"
          >
            {loading ? 'Calculating...' : 'Calculate'}
          </button>
        </div>
      </div>
    </div>
  );
}