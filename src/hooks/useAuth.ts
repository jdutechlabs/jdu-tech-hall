import { useState, useEffect } from 'react';
import { pi } from '../lib/pi';

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState<string | null>(null);

  const login = async () => {
    const auth = await pi.authenticate();
    if (auth) {
      // Assume Pi provides user info after auth; for demo we just set a placeholder
      setIsAuthenticated(true);
      setUsername('user123'); // placeholder
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUsername(null);
  };

  // Initialize
  useEffect(() => {
    const checkAuth = async () => {
      const auth = await pi.authenticate();
      setIsAuthenticated(auth);
      if (auth) {
        // Extract username from Pi user info (placeholder)
        setUsername('user123');
      }
    };
    checkAuth();
  }, []);

  return { isAuthenticated, username, login, logout };
};