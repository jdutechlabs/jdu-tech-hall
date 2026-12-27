import { useState } from 'react';
import { getRate } from '../lib/converter';

export default function CurrencyConverter() {
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('NGN');
  const [value, setValue] = useState(1);
  const [convertedValue, setConvertedValue] = useState(0);
  const [loading, setLoading] = useState(false);

  const calculate = async () => {
    setLoading(true);
    try {
      const rate = await getRate(from, to);
      setConvertedValue(value * rate);
    } catch (error) {
      console.error('Conversion error', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 bg-white shadow-lg rounded-lg p-4 min-w-64">
      <h3 className="text-lg font-semibold mb-3">Currency Converter</h3>
      <div className="flex items-center mb-3">
        <span className="mr-2 w-16">From</span>
        <select value={from} onChange={(e) => setFrom(e.target.value)} className="border rounded p-2 flex-1">
          <option value="USD">USD</option>
          <option value="NGN">NGN</option>
          <option value="Pi">Pi</option>
          <option value="EUR">EUR</option>
        </select>
      </div>
      <div className="flex items-center mb-3">
        <span className="mr-2 w-16">To</span>
        <select value={to} onChange={(e) => setTo(e.target.value)} className="border rounded p-2 flex-1">
          <option value="USD">USD</option>
          <option value="NGN">NGN</option>
          <option value="Pi">Pi</option>
          <option value="EUR">EUR</option>
        </select>
      </div>
      <div className="flex items-center mb-3">
        <span className="mr-2 w-16">Value</span>
        <input type="number" value={value} onChange={(e) => setValue(parseFloat(e.target.value) || 0)} className="border rounded p-2 flex-1" />
      </div>
      <div className="flex items-center mb-3">
        <span className="mr-2 w-16">Result</span>
        <input type="number" value={convertedValue} readOnly className="border rounded p-2 flex-1 bg-gray-50" />
      </div>
      {loading && <p className="text-sm text-gray-500 mb-2">Loading rates...</p>}
      <button onClick={calculate} disabled={loading} className="w-full py-2 bg-orange-600 text-white rounded hover:bg-orange-700 disabled:opacity-50 text-sm font-medium">
        {loading ? 'Calculating...' : 'Convert'}
      </button>
    </div>
  );
}
