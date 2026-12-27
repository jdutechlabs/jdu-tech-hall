import { useState, useEffect } from 'react';
import { pi } from '../lib/pi';
import { useAuth } from '../hooks/useAuth';

export default function Navbar() {
  const { isAuthenticated, username } = useAuth();
  const [piConnected, setPiConnected] = useState(false);

  // Detect Pi connection status
  useEffect(() => {
    const checkPi = async () => {
      const auth = await pi.authenticate();
      setPiConnected(auth);
    };
    checkPi();
  }, []);

  const handleConnectPi = async () => {
    const auth = await pi.authenticate();
    if (auth) {
      setPiConnected(true);
    } else {
      alert('Please connect using Pi Browser to continue.');
    }
  };

  return (
    <nav className="bg-white shadow-md py-4">
      <div className="container mx-auto px-6 flex items-center justify-between flex-wrap">
        <div className="flex items-center flex-shrink-0 text-white mr-6">
          <span className="font-semibold text-xl tracking-tight">JDU Tech Hall</span>
        </div>
        <div className="w-full block flex-grow lg:flex lg:items-center lg:w-auto">
          <div className="text-sm lg:flex-grow">
            <a href="/" className="block mt-4 lg:inline-block lg:mt-0 text-teal-200 hover:text-white mr-4">
              Home
            </a>
          </div>
          <div className="flex items-center">
            <button
              onClick={handleConnectPi}
              className={`px-4 py-2 rounded-md border border-transparent text-sm font-medium text-white ${
                piConnected ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-600 hover:bg-gray-700'
              }`}
            >
              {piConnected ? `Connect as ${username}` : 'Connect Pi Wallet'}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}